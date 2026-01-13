import React from "react";
import { useQuery } from "@tanstack/react-query";
import queryService from "@/app/services/query";
import NoDataComponent from "@/app/components/NoDataComponent";
import LoadingComponent from "@/app/components/LoadingComponent";
import PieWrapper from "@/app/components/PieWrapper";
import NumberWidget from "@/app/components/NumberWidget";
import { cn, transformData, getDynamicUniqueKeys } from "@/lib/utils";
import BarChart from "@/app/components/BarChart";
import DynamicGrid from "@/app/components/DynamicGrid";
import LineChart from "@/app/components/LineChart";
import Pagination from "@/app/components/Pagination";
import useAppStateStore from "@/app/store";
import { useStore } from "zustand";

interface Props {
  title: string;
  margin?: any;
  page: string;
  widget: string;
  type?: string;
  parameter?: string;
  column?: number;
  optionalMetric?: string;
  onSelectMetric?: (value: string) => void;
  nextPage?: () => void;
  previousPage?: () => void;
  currentPage?: number;
  pageTo?: (value: number) => void;
  keys?: string[] | null;
  indexBy?: string;
  horizontal?: boolean;
  handleSubmitDimension?: (value: any) => void;
  params?: any;
  alignLeftLabel?: boolean
}
function WidgetWrapper({
  page,
  widget,
  margin,
  title,
  type,
  parameter,
  column,
  optionalMetric,
  onSelectMetric,
  nextPage,
  previousPage,
  currentPage,
  pageTo,
  keys,
  indexBy,
  horizontal = false,
  handleSubmitDimension,
  params,
  alignLeftLabel = false
}: Props) {
  const stateStore = useStore(useAppStateStore);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["query", widget, parameter, stateStore.groupId],
    queryFn: async () => {
      return await queryService.FetchDataByMetric(
        page,
        widget,
        parameter,
        stateStore.isOverview,
        stateStore.groupId,
      );
    },
  });

  return (
    <div
      className={cn(
        "h-full flex justify-center items-center relative",
        column ? "w-full" : `w-1/${column}`,
      )}
    >
      {isError ? (
        <NoDataComponent error />
      ) : (
        <>
          {isLoading ? (
            <LoadingComponent />
          ) : (
            <>
              {data?.data?.data === null || data?.data.data.length === 0 ? (
                <>
                  {type === "pie" ? (
                    <PieWrapper
                      data={data}
                      title={title}
                      widget={widget}
                      margin={margin}
                      noData
                    />
                  ) : (
                    <NoDataComponent />
                  )}
                </>
              ) : (
                <>
                  {type === "pie" && (
                    <PieWrapper
                      data={data}
                      title={title}
                      widget={widget}
                      margin={margin}
                    />
                  )}
                  {type === "number" && (
                    <NumberWidget data={data} label="Members" />
                  )}
                  {type === "bar" && (
                    <div className="flex flex-col w-full h-full justify-center items-center">
                      <div className="w-full flex justify-center">
                        <h3 className="font-semibold text-sm">{title}</h3>
                      </div>

                      <BarChart
                        data={transformData(widget, data)}
                        keys={
                          keys === null
                            ? getDynamicUniqueKeys(data)
                            : keys
                              ? keys
                              : ["value"]
                        }
                        indexBy={indexBy ? indexBy : "label"}
                        showLegend={false}
                        horizontal={horizontal}
                        margin={margin}
                        alignLeftLabel={alignLeftLabel}
                      />
                    </div>
                  )}
                  {type === "dynamic" && (
                    <div className="flex flex-col w-full h-full">
                      <DynamicGrid
                        data={transformData(widget, data)}
                        metric={optionalMetric}
                        onSelectMetric={onSelectMetric}
                        handleSubmitDimension={(val) =>
                          handleSubmitDimension && handleSubmitDimension(val)
                        }
                        params={params}
                      />
                      <Pagination
                        totalPage={data?.data.meta?.totalPage}
                        currentPage={currentPage!}
                        nextPage={nextPage!}
                        previousPage={previousPage!}
                        pageTo={(value) => pageTo && pageTo(value)}
                      />
                    </div>
                  )}
                  {type === "line" && (
                    <LineChart
                      data={transformData(widget, data)}
                      metric={parameter?.split("=")[1]}
                    />
                  )}
                </>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default WidgetWrapper;
