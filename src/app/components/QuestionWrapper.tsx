import React, { useState } from "react";
import { agents } from "@/app/configs";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  onHandleQuestion: (conversation: any) => void;
  disable: boolean;
  streaming: boolean;
}

function QuestionWrapper({ onHandleQuestion, disable, streaming }: Props) {
  const [showWorkFlow, setWorkFlow] = useState(false);
  const [question, setQuestion] = useState("");

  const handleSelectAgent = (agent: string) => {
    setQuestion(agent);
    setWorkFlow(false);
  };

  const handleQuestionChange = (event: any) => {
    if (event.target.value.charAt(0) !== "@") {
      setWorkFlow(false);
    }
    setQuestion(event.target.value);
  };

  const handleKeyDown = async (event: any) => {
    if (event.key === "Enter") {
      if (question !== "") {
        await handleAskToAgent();
      }
    }
    if (event.key === "@") {
      if (question.length === 0) {
        setWorkFlow(true);
      }
    }
  };

  const handleAskToAgent = () => {
    const agent = question.substring(0, question.indexOf(" "));
    const isAgentSelected = question.includes("@");
    const questionString = isAgentSelected
      ? question.substring(question.indexOf(" ") + 1)
      : question;

    onHandleQuestion({
      question: questionString,
      agent: isAgentSelected ? agent : process.env.NEXT_PUBLIC_DEFAULT_AGENT,
    });
    setQuestion("");
  };

  return (
    <div className="w-full h-[80px] flex justify-between items-center px-2 relative border-t border-t-gray-300">
      {showWorkFlow && (
        <div className="rounded bg-white border border-gray-300 w-[200px] absolute shadow -top-36 p-3">
          <h5 className="text-sm font-semibold mb-2">Select Agent</h5>
          {agents.map((agent) => {
            return (
              <div
                onClick={() => handleSelectAgent(`@${agent.name} `)}
                className="text-sm py-1 cursor-pointer hover:text-sky-700 hover:font-medium"
              >
                {agent.label}
              </div>
            );
          })}
        </div>
      )}
      <div className=" flex w-full border border-slate-300 p-2 px-3 mx-2 rounded-md">
        <div className="flex items-center flex-1">
          <Input
            className="flex-1 shadow-none border-none focus-visible:ring-0"
            placeholder="Ask Anything..."
            onChange={handleQuestionChange}
            value={question}
            onKeyDown={handleKeyDown}
            disabled={disable}
          />
        </div>
        <div
          onClick={handleAskToAgent}
          className={cn(
            "cursor-pointer bg-sky-700 hover:bg-sky-500 w-11 h-11 rounded flex justify-center items-center text-white",
            (question === "" || disable) && "pointer-events-none opacity-40",
          )}
        >
          <ChevronRight strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}

export default QuestionWrapper;
