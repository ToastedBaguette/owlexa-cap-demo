import React, { useEffect, useState } from "react";
import { ChevronLeft } from "lucide-react";
import PieChart from "@/app/components/PieChart";
import { cn, nFormatter } from "@/lib/utils";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { useQuery } from "@tanstack/react-query";
import queryService from "@/app/services/query";

interface Props {
  data: any;
}
function BalanceStatus({ data }: Props) {
  const stateStore = useStore(useAppStateStore);
  const [totalBalance, setTotalBalance] = useState(0);

  const { data: thresholdData } = useQuery({
    queryKey: ["threshold"],
    queryFn: async () => {
      return await queryService.FetchDataByMetric(
        "dashboard",
        "balance-status",
        undefined,
        null,
        stateStore.groupId,
      );
    },
  });

  useEffect(() => {
    setTotalBalance(parseInt(data[0].value) + parseInt(data[1].value));
  }, [data]);

  useEffect(() => {
    if (totalBalance !== 0) {
      stateStore.setRemainingBalance(totalBalance);
    }
  }, [totalBalance]);

  return (
    <div className="flex">
      <div className="w-1/3 ml-3">
        <h2 className="text-sm font-medium mb-5">Balance Status</h2>
        <div className="w-3/4 h-full pb-20">
          <div className="w-1/2 h-full flex flex-col relative">
            <div
              className={cn(
                "font-semibold text-xs left-1/2 bg-white py-1 px-2 absolute rounded-full w-[130px] shadow flex gap-1 items-center z-20",
                thresholdData?.data.data.currentBalance === 0
                  ? "bottom-0"
                  : thresholdData?.data.data.currentBalance <
                      thresholdData?.data.data.firstTreshold
                    ? "top-44"
                    : thresholdData?.data.data.currentBalance ===
                        thresholdData?.data.data.firstTreshold
                      ? "top-36"
                      : thresholdData?.data.data.currentBalance <
                          thresholdData?.data.data.secondTreshold
                        ? "top-24"
                        : thresholdData?.data.data.currentBalance ===
                            thresholdData?.data.data.secondTreshold
                          ? "top-16"
                          : thresholdData?.data.data.currentBalance <
                              thresholdData?.data.data.thridTreshold
                            ? "top-5"
                            : "top-0",
              )}
            >
              <ChevronLeft size={15} />
              Current Balance
            </div>
            <div className="w-full h-1/3 relative">
              <div className="bg-green-500 h-full w-3/4 absolute right-0"></div>
              <div>
                <span className="text-xs text-gray-600 absolute top-0 -left-4">
                  {nFormatter(thresholdData?.data.data.thridTreshold, 0)}
                </span>
                <div className="h-full w-full border-t border-t-gray-400 bottom-0 absolute"></div>
              </div>
              <div>
                <span className="text-xs text-gray-600 absolute bottom-0 -left-4">
                  {nFormatter(thresholdData?.data.data.secondTreshold, 0)}
                </span>
                <div className="h-full w-full border-b border-b-gray-400 bottom-0 absolute"></div>
              </div>
            </div>
            <div className="w-full h-1/3 relative">
              <div className="bg-yellow-200 h-full w-3/4 absolute right-0"></div>
              <div>
                <span className="text-xs text-gray-600 absolute bottom-0 -left-4">
                  {nFormatter(thresholdData?.data.data.firstTreshold, 0)}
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
        </div>
      </div>
      <div className="w-2/3">
        <h2 className="text-sm font-medium flex w-full justify-center">
          Deposit On Use
        </h2>
        <div className="flex h-72 justify-center items-center relative">
          <div className="absolute pt-100 text-center">
            <h3 className="text-xs font-semibold">Total Deposit</h3>
            <h3 className="text-2xl font-semibold">
              {nFormatter(totalBalance, 1)}
            </h3>
          </div>
          <PieChart
            margin={{ top: 20, right: 40, bottom: 40, left: 40 }}
            data={data}
            enableArcLabels={false}
          />
        </div>
      </div>
    </div>
  );
}

export default BalanceStatus;
