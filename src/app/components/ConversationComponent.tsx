import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Answers } from "@/app/components/MainWrapper";
import Visualization from "@/app/components/Visualization";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ChevronDown,
  ChevronRight,
  Mail,
  FileQuestion,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import conversationService from "@/app/services/conversation";
import { cn } from "@/lib/utils";
import styles from "../markdown.module.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Props {
  question: string;
  answers: Answers;
  onHandleQuestion: (value: any, answers?: any) => void;
  loading: boolean;
  showRelateQuestions: boolean;
}
function ConversationComponent({
  question,
  answers,
  onHandleQuestion,
  loading,
  showRelateQuestions,
}: Props) {
  const [showRelevantQuestions, setShowRelevantQuestions] = useState(true);
  const [showQueries, setShowQueries] = useState(false);

  useEffect(() => {
    setShowRelevantQuestions(showRelateQuestions);
  }, [showRelateQuestions]);

  const sendEmail = async (content: string) => {
    const response = await conversationService.sendEmail(content);
  };
  return (
    <div>
      <div className="w-full pt-2 gap-x-2 flex justify-end my-4 group text-slate-100 mb-6">
        <div className="flex-1 flex justify-end gap-x-2 text-end">
          <div className="bg-[#234881] shadow-md rounded-md ">
            <h4 className="flex-1 m-2 text-[13px]">{question}</h4>
          </div>
        </div>
        <Image
          className="w-8 h-8 rounded-full"
          src={require("../../../public/dummy-profile-pic.jpg")}
          alt=""
        />
      </div>

      <div className="w-full gap-x-2 flex justify-between  text-slate-700 pr-10 mb-2">
        <Image
          className="w-8 h-8"
          src={require("../../../public/owlexa-icon.png")}
          alt="Agent"
        />
        <div className="flex-1 bg-slate-100 shadow-md rounded-md p-4">
          {loading ? (
            <Image
              src={require("../../../public/pulse_loader.gif")}
              alt=""
              className="w-6 h-6 mt-1"
              unoptimized
            />
          ) : (
            <>
              {answers?.message && (
                <div className="flex-1 text-left tracking-wide text-[13px] ">
                  <ReactMarkdown
                    className={styles.markdown}
                    remarkPlugins={[remarkGfm]}
                  >
                    {answers?.message}
                  </ReactMarkdown>
                </div>
              )}
            </>
          )}

          {answers?.visualization !== null && (
            <Visualization data={answers?.visualization} />
          )}

          {answers?.isDone && (
            <>
              <hr className="my-4 border-gray-300" />

              <div className="w-full flex justify-between">
                <div className="flex">
                  <Button size={"sm"} variant={"ghost"}>
                    <ThumbsUp size={16} />
                  </Button>
                  <Button size={"sm"} variant={"ghost"}>
                    <ThumbsDown size={16} />
                  </Button>
                  <Button
                    size={"sm"}
                    variant={"ghost"}
                    onClick={() => sendEmail(answers?.message)}
                  >
                    <Mail size={16} />
                  </Button>
                </div>
                {answers?.query !== null && (
                  <Button
                    className="hover:bg-[#4B94CE] hover:text-white"
                    variant={"outline"}
                    size={"sm"}
                    onClick={() => setShowQueries(!showQueries)}
                  >
                    {showQueries ? (
                      <ChevronDown size={16} className="mr-1" />
                    ) : (
                      <ChevronRight size={16} className="mr-1" />
                    )}
                    Analytics Query
                  </Button>
                )}
              </div>
            </>
          )}

          {showQueries && (
            <Card className="mt-4">
              <CardContent className="m-0 p-4">
                <div className=" border rounded-md p-4 bg-slate-50 text-sm text-slate-600">
                  <code>{answers.query}</code>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {showRelevantQuestions && answers?.related.length > 0 && (
        <div className="py-3">
          <div className=" py-3 mx-10 text-[#234881] bg-white border border-slate-300 shadow rounded-sm p-4">
            <h4 className="font-semibold text-[13px] flex items-center gap-x-2">
              <FileQuestion size={17} />
              Another relevant questions
            </h4>
            <ul>
              {answers?.related.map((question, index) => {
                return (
                  <li
                    key={index}
                    onClick={() =>
                      onHandleQuestion(
                        {
                          question: question,
                          agent: process.env.NEXT_PUBLIC_DEFAULT_AGENT,
                        },
                        answers,
                      )
                    }
                    className={cn(
                      "py-1 text-[12px] flex-1 mt-1 text-left text-[#3463b5] hover:text-[#234881] font-medium cursor-pointer",
                      index < answers?.related.length - 1 &&
                        "border-b border-b-gray-300 ",
                    )}
                  >
                    {question}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default ConversationComponent;
