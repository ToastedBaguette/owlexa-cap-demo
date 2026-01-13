"use client"
import React, { useEffect, useRef, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import ConversationComponent from "@/app/components/ConversationComponent";
import QuestionWrapper from "@/app/components/QuestionWrapper";
import conversationService from "@/app/services/conversation";
import { Layers3, MessageSquareText } from "lucide-react";
import { newQuestionList } from "@/app/configs";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface Answers {
  message: string;
  visualization: any | null;
  query: string | null;
  related: [];
  isDone: boolean;
}
interface Conversations {
  agent: string;
  question: string;
  answers: Answers;
}

interface Props {
  handleFirstQuestion: () => void;
}

function MainWrapper({ handleFirstQuestion }: Props) {
  const [conversationList, setConversationList] = useState<Conversations[]>([]);
  const [response, setResponse] = useState<Answers>({
    message: "",
    visualization: null,
    related: [],
    query: null,
    isDone: false,
  });
  const responseRef = useRef("");
  const contentEndRef = useRef<null | HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);

  const fetchToken = async () => {
    const response = await conversationService.getToken();

    const reader = response?.body?.getReader();
    const decoder = new TextDecoder("utf-8");

    while (true) {
      const chunk = await reader!.read();
      const { done, value } = chunk;

      const decodedChunk = decoder?.decode(value);
      return JSON.parse(decodedChunk);

      if (done) {
        break;
      }
    }
  };

  useEffect(() => {
    fetchToken().then((res) => {
      if (res) {
        sessionStorage.setItem("token", res.access_token);
      }
    });
  }, []);

  useEffect(() => {
    if (streaming && !isLoading) {
      contentEndRef?.current?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [streaming, isLoading]);

  const handleConversation = async (
    conversations: Conversations,
    prevQuestion?: any,
  ) => {
    responseRef.current = "";
    setResponse({
      message: "",
      visualization: null,
      related: [],
      query: null,
      isDone: false,
    });
    setConversationList((prevState) => {
      let prevArray = [...prevState];
      if (prevArray.length > 0) {
        prevArray[prevArray.length - 1]["answers"] = prevQuestion;
      }

      return [
        ...prevArray,
        {
          ...conversations,
        },
      ];
    });

    setIsLoading(true);
    setStreaming(true);
    const response = await conversationService.askQuestion(
      conversations.question,
    );

    const reader = response?.body?.getReader();
    const decoder = new TextDecoder("utf-8");

    while (true) {
      const chunk = await reader!.read();
      const { done, value } = chunk;

      const decodedChunk = decoder.decode(value);
      const lines = decodedChunk.split("\n");
      const parseLines = lines
        .map((line) => line.replace(/^data: /, "").trim())
        .filter((line) => line !== "" || line === undefined)
        .map((line) => JSON.parse(line));

      for (const parseLine of parseLines) {
        const { event, answer, data, questions } = parseLine;
        contentEndRef?.current?.scrollIntoView({
          behavior: "smooth",
        });

        if (event === "process") {
          setIsLoading(false);
          const clean = answer;
          responseRef.current = responseRef.current + clean;

          setResponse((prevState) => {
            return {
              ...prevState,
              message: responseRef.current,
            };
          });
        }

        if (event === "message") {
          setIsLoading(false);

          if (
            responseRef.current.includes(
              "The necessary data for your request is being retrieved and analyzed.",
            )
          ) {
            // remove previous message since it is a process message
            responseRef.current = "";
            responseRef.current = responseRef.current + answer;
          } else {
            responseRef.current = responseRef.current + answer;
          }

          setResponse((prevState) => {
            return {
              ...prevState,
              message: responseRef.current,
            };
          });
        }

        if (event === "visualization") {
          setResponse((prevState) => {
            return {
              ...prevState,
              visualization: data,
            };
          });
        }

        if (event === "query") {
          setResponse((prevState) => {
            return {
              ...prevState,
              query: answer,
            };
          });
        }

        if (event === "related_questions") {
          setResponse((prevState) => {
            return {
              ...prevState,
              related: questions,
            };
          });
        }

        contentEndRef?.current?.scrollIntoView({
          behavior: "smooth",
        });
      }

      if (done) {
        setResponse((prevState) => {
          return {
            ...prevState,
            isDone: true,
          };
        });
        contentEndRef?.current?.scrollIntoView({
          behavior: "smooth",
        });
        setStreaming(false);
        break;
      }
    }
  };

  useEffect(() => {
    if (conversationList.length > 0) {
      handleFirstQuestion();
    }
  }, [conversationList]);

  return (
    <div className="w-full h-full flex flex-col px-1">
      <div className="w-full flex-1">
        {conversationList && conversationList.length > 0 && (
          <ScrollArea className={cn("h-full w-full px-4 pt-4")}>
            <div className="w-full h-1 p-4">
              {conversationList?.map((conversation: Conversations, index) => {
                return (
                  <ConversationComponent
                    key={index}
                    question={conversation.question}
                    answers={
                      index === conversationList.length - 1
                        ? response
                        : conversation.answers
                    }
                    onHandleQuestion={(value, answers) => {
                      handleConversation(value, answers);
                    }}
                    loading={
                      index === conversationList.length - 1 ? isLoading : false
                    }
                    showRelateQuestions={index === conversationList.length - 1}
                  />
                );
              })}
              <div ref={contentEndRef}>
                {streaming && !isLoading && (
                  <div className="w-full h-4 flex justify-center items-center mt-8">
                    <Image
                      className="w-7"
                      src={require("../../../public/loader.gif")}
                      alt=""
                      unoptimized
                    />
                  </div>
                )}
              </div>
            </div>
          </ScrollArea>
        )}
      </div>
      {conversationList.length === 0 && (
        <div className="flex justify-between text-xs p-4 gap-x-4 mt-28">
          {newQuestionList.map((question) => {
            return (
              <div
                key={question}
                className=" flex-1 text-center text-slate-500 bg-slate-50 font-semibold flex justify-center flex-col items-center cursor-pointer border border-slate-300 rounded-md px-6 py-4 hover:bg-[#3067b8] hover:text-white"
                onClick={() => {
                  handleConversation({
                    question: question,
                    agent: "",
                    answers: {
                      message: "",
                      visualization: null,
                      related: [],
                      query: null,
                      isDone: false,
                    },
                  });
                }}
              >
                <MessageSquareText className=" hover:text-white mb-1" />
                {question}
              </div>
            );
          })}
        </div>
      )}
      <QuestionWrapper
        streaming={streaming}
        disable={isLoading}
        onHandleQuestion={(value) => {
          conversationList.length > 0
            ? handleConversation(value, response)
            : handleConversation(value);
        }}
      />
    </div>
  );
}

export default MainWrapper;
