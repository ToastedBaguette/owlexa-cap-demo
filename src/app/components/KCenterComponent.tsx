"use client";

import React, { useState } from "react";
import { LogOut, MessageSquareText } from "lucide-react";
import MainWrapper from "@/app/components/MainWrapper";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { parse, serialize } from "cookie";
import { useRouter } from "next/navigation";

function KCenterComponent() {
  const [emptyState, setEmptyState] = useState(true);
  const router = useRouter();

  const handleFirstQuestion = () => {
    setEmptyState(false);
  };

  const handleLogout = () => {
    document.cookie = serialize("user", "", { maxAge: -1 });
    router.push("/login");
  };

  return (
    <div>
      <div className="w-full h-[calc(100vh-190px)] flex justify-center items-center pb-5 pt-12 flex-col">
        <div
          className={cn(
            "bg-white w-[800px] border border-gray-300 border-b-4 border-b-sky-800 rounded-xl relative",
            emptyState ? "h-fit" : "h-full",
          )}
        >
          <div className="pt-6 w-full flex flex-col absolute items-center">
            {emptyState && (
              <>
                <h2 className="font-semibold mt-3 text-xl">Knowledge Center</h2>
                <h3 className="text-sm">
                  Enable Real Time Data Analysis Conversation
                </h3>
              </>
            )}
          </div>

          <MainWrapper handleFirstQuestion={handleFirstQuestion} />
        </div>
      </div>
    </div>
  );
}

export default KCenterComponent;
