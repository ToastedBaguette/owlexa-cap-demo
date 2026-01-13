"use client";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { BotIcon, UserIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useQuery } from "@tanstack/react-query";
import queryService from "@/app/services/query";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { getTokenSession } from "@/lib/utils";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "../../markdown.module.css";
import { TooltipInfo } from "@/components/ui/tooltip";
import LoadingComponent from "../../../../public/spin-loader.gif";

function Page() {
  const stateStore = useStore(useAppStateStore);

  const [list, setList] = useState<
    { question: string; answer: string; id: number }[]
  >([]);
  const [question, setQuestion] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const inputContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { data: token } = useQuery({
    queryKey: ["diagnosis-token"],
    queryFn: getTokenSession,
  });

  const { isLoading: isLoadingAsk, refetch } = useQuery({
    queryKey: ["qna-polis", stateStore.groupId, question, token],
    queryFn: () =>
      queryService.fetchAskQuestionPolis(token!, question, stateStore.groupId!),
    enabled: Boolean(token && question && stateStore.groupId),
  });

  const handleAskQuestion = () => {
    if (!question.trim()) return;
    setList((prev) => [
      ...prev,
      {
        id: (prev.at(-1)?.id || 0) + 1,
        question,
        answer: "",
      },
    ]);

    refetch().then((result) => {
      setList((prev) =>
        prev.map((item, i) =>
          i === prev.length - 1
            ? {
              ...item,
              answer: result.data?.data?.data?.answer || "",
            }
            : item,
        ),
      );
      setQuestion("");
      setTimeout(() => inputRef.current?.focus(), 100);
    });
  };

  return (
    <div className="h-full mb-4">
      <CardTitle className="flex items-center gap-x-2">QNA Polis
        <TooltipInfo content={
          <p>This widget functions as a Q&A tool for the company policy used by Owlexa as the basis for processing claims.</p>
        } />
      </CardTitle>
      <Card className="w-full mx-auto h-full my-4 py-4">
        <div
          ref={containerRef}
          className="flex flex-col max-w-[960px] justify-between mx-auto h-full"
        >
          <ScrollArea
            style={{
              height:
                (containerRef.current?.clientHeight || 0) -
                (inputRef.current?.clientHeight || 0),
            }}
          >
            <div className={"flex flex-col gap-4"}>
              {list.map((item, i) => (
                <>
                  <div
                    className={"w-full grid grid-cols-10 gap-2"}
                    key={`question-${i}-${item.question}`}
                  >
                    <div className="flex-1 col-span-8 col-start-2">
                      <div
                        className={
                          "w-auto min-h-10 rounded-lg p-3 bg-slate-50 border border-[#325fa6] "
                        }
                      >
                        {item.question}
                      </div>
                    </div>
                    <div className={"justify-self-start"}>
                      <div className="rounded-full border border-[#325fa6] size-8 grid place-content-center">
                        <UserIcon className="size-6 text-[#325fa6]" />
                      </div>
                    </div>
                  </div>
                  <div
                    className="w-full grid grid-cols-10 gap-2"
                    key={`answer-${i}-${item.answer}`}
                  >
                    <div className="justify-self-end">
                      <div
                        className={
                          "bg-[#325fa6] rounded-full size-8 grid place-content-center"
                        }
                      >
                        <BotIcon className="size-6 text-white" />
                      </div>
                    </div>
                    <div className="col-span-8">
                      <div
                        className={
                          "w-auto min-h-10 rounded-lg p-3 bg-slate-300"
                        }
                      >
                        {isLoadingAsk && i === list.length - 1 ? (
                          <Image
                            width={100}
                            height={100}
                            src={LoadingComponent}
                            alt="loading"
                            className={"mx-auto"}
                            priority
                          />
                        ) : (
                          <ReactMarkdown
                            className={styles.markdown}
                            remarkPlugins={[remarkGfm]}
                          >
                            {item.answer}
                          </ReactMarkdown>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              ))}
            </div>
          </ScrollArea>
          <div ref={inputContainerRef} className="grid grid-cols-10 gap-2 pt-2">
            <div
              className={
                "col-span-8 col-start-2 flex flex-col items-stretch border border-slate-200 rounded-xl p-4"
              }
            >
              <Textarea
                placeholder="Ask question here"
                className="p-0 border-0 focus-visible:ring-0 shadow-none appearance-none resize-none overflow-auto"
                style={{
                  scrollbarWidth: "none",
                }}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAskQuestion()}
                disabled={isLoadingAsk}
                ref={inputRef}
              />
              <div className={"self-end"}>
                <Button
                  className="bg-[#325fa6] hover:bg-[#325fa6]/90"
                  onClick={handleAskQuestion}
                  disabled={!question.trim() || isLoadingAsk}
                >
                  Ask Question
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Page;
