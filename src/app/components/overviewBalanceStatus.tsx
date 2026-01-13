import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import { cloneDeep } from "lodash";

interface Props {
  data: any;
}

function OverviewBalanceStatus({ data }: Props) {
  const totalPages = Math.ceil(data.length / 3);
  const listPages = cloneDeep(data);
  const [currentPage, setCurrentPage] = useState(0);
  const [pages, setPages] = useState<any[]>(cloneDeep(data).splice(0, 3));

  const handleSelectPage = (page: number) => {
    const pages = cloneDeep(listPages.splice(page * 3, 3));
    setPages((prevState) => {
      return [...pages];
    });
    setCurrentPage(page);
  };

  return (
    <div className="flex flex-col h-[73%]">
      <div className="flex-1">
        <div className="flex h-[180px] justify-between px-15 gap-x-4 ml-4 relative">
          {pages.map((group: any, indexCompany: number) => {
            return (
              <div key={indexCompany} className="w-1/3 h-full">
                <div className="w-3/4 h-full">
                  <div className="w-1/2 h-full flex flex-col relative peer">
                    <div
                      className={cn(
                        "font-semibold text-xs left-1/2 bg-white py-1 px-2 absolute rounded-full w-[80px] shadow flex gap-x-0.5 items-center z-10 group",
                        group.balance === 0
                          ? "bottom-0"
                          : group.balance < group?.firstTreshold
                            ? "top-36"
                            : group.balance === group?.firstTreshold
                              ? "top-28"
                              : group.balance < group?.secondTreshold
                                ? "top-20"
                                : group.balance === group?.secondTreshold
                                  ? "top-12"
                                  : group.balance < group?.thirdTreshold
                                    ? "top-5"
                                    : "top-0",
                      )}
                    >
                      <ChevronLeft size={16} />
                      <p className="group-hover:hidden m-0">Balance</p>
                      <p className="group-hover:block m-0 hidden">{group.balance}</p>
                    </div>
                    <div className="w-full h-1/3 relative">
                      <div className="bg-green-500 h-full w-3/4 absolute right-0"></div>
                      <div>
                        <span className="text-xs text-gray-600 absolute top-0 -left-4">
                          {group?.thirdTreshold}
                        </span>
                        <div className="h-full w-full border-t border-t-gray-400 bottom-0 absolute"></div>
                      </div>
                      <div>
                        <span className="text-xs text-gray-600 absolute bottom-0 -left-4">
                          {group?.secondTreshold}
                        </span>
                        <div className="h-full w-full border-b border-b-gray-400 bottom-0 absolute"></div>
                      </div>
                    </div>
                    <div className="w-full h-1/3 relative">
                      <div className="bg-yellow-200 h-full w-3/4 absolute right-0"></div>
                      <div>
                        <span className="text-xs text-gray-600 absolute bottom-0 -left-4">
                          {group?.firstTreshold}
                        </span>
                        <div className="h-full w-full border-b border-b-gray-400 bottom-0 absolute"></div>
                      </div>
                    </div>
                    <div className="w-full h-1/3 relative">
                      <div className="bg-red-500 h-full w-3/4 absolute right-0"></div>
                      <div>
                        <span className="text-xs text-gray-600 absolute bottom-0 -left-4">
                          0
                        </span>
                        <div className="h-full w-full border-b border-b-gray-400 bottom-0 absolute"></div>
                      </div>
                    </div>
                  </div>
                  <p className="font-semibold text-xs my-2 line-clamp-3 peer-hover:line-clamp-none" title={group.company}>
                    {group.company}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="h-8 w-full">
        <div className="flex h-full gap-x-2 justify-center items-center">
          {[...Array(totalPages)].map((page, index) => {
            return (
              <div
                key={index}
                className={cn(
                  "w-8 h-1 bg-sky-200 cursor-pointer",
                  index === currentPage && "bg-sky-600 pointer-events-none",
                )}
                onClick={() => handleSelectPage(index)}
              ></div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default OverviewBalanceStatus;
