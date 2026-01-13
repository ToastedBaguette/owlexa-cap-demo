import React, { ReactNode, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useStore } from "zustand";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import ComboChart from "@/app/components/ComboChart";
import NoDataComponent from "@/app/components/NoDataComponent";
import LoadingComponent from "@/app/components/LoadingComponent";
import BalanceStatus from "@/app/components/BalanceStatus";
import TableComponent from "@/app/components/TableComponent";
// @ts-ignore
import { TagCloud } from "react-tagcloud";

import queryService from "@/app/services/query";

import { cn, getDynamicUniqueKeys, transformData } from "@/lib/utils";
import BarChart from "@/app/components/BarChart";
import SelectComponent from "@/app/components/Select";
import MapComponent from "@/app/components/MapComponent";
import useAppStateStore from "@/app/store";
import OverviewBalanceStatus from "@/app/components/overviewBalanceStatus";
import CompanyTable from "@/app/components/CompanyTable";
import { TooltipInfo } from "@/components/ui/tooltip";

interface Props {
  title?: string;
  subTitle?: string;
  type:
  | "combo"
  | "bar"
  | "balance"
  | "tags"
  | "table"
  | "tableDynamic"
  | "company-table"
  | "map"
  | "overviewBalance";
  column?: string;
  page: string;
  widget: string;
  paddingBottom?: number;
  height?: number;
  keys?: string[] | any[] | null;
  parameter?: string;
  dimension?: any;
  dimensionHandler?: (value: string) => void;
  granularity?: any;
  granularityHandler?: (value: string) => void;
  noHeader?: boolean;
  indexBy?: string;
  margin?: any;
  grouped?: boolean;
  horizontal?: boolean;
  tooltipContent?: ReactNode
  alignLeftLabel?: boolean
}

function CardComponent({
  title,
  type,
  page,
  widget,
  subTitle,
  paddingBottom,
  height,
  keys,
  parameter,
  dimension,
  dimensionHandler,
  granularity,
  granularityHandler,
  noHeader,
  indexBy,
  margin,
  column,
  grouped,
  horizontal,
  tooltipContent,
  alignLeftLabel
}: Props) {
  const stateStore = useStore(useAppStateStore);
  const [granularityValue, setGranularityValue] = useState("monthly");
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

  const handleGranularity = (value: string) => {
    setGranularityValue(value);
    if (granularityHandler) {
      granularityHandler(value);
    }
  };

  return (
    <Card className="mb-5 h-full overflow-clip">
      {!noHeader && (
        <CardHeader>
          <div className="flex justify-between items-center">
            <div className="flex gap-5 items-center">
              <div>
                <CardTitle className="flex items-center gap-x-2">{title}
                  {tooltipContent ? (
                    <TooltipInfo content={tooltipContent} />
                  ) : null}
                </CardTitle>
                {subTitle && (
                  <CardDescription>
                    {subTitle}{" "}
                    {(type === "balance" || type === "overviewBalance") &&
                      data?.data?.data.lastTopUp}
                  </CardDescription>
                )}
              </div>

              {dimension && (
                <SelectComponent
                  options={dimension.options}
                  value={dimension.value}
                  onSelect={dimensionHandler ? dimensionHandler : () => { }}
                />
              )}
            </div>
            {granularity && (
              <SelectComponent
                options={granularity.options}
                value={granularityValue}
                onSelect={handleGranularity}
                borderLess
              />
            )}
          </div>
        </CardHeader>
      )}

      <CardContent className={cn("w-full", height ? `h-${height}` : "h-full")}>
        {isError ? (
          <NoDataComponent error />
        ) : (
          <>
            {isLoading ? (
              <LoadingComponent />
            ) : (
              <>
                {data?.data?.data === null || data?.data.data.length === 0 ? (
                  <NoDataComponent />
                ) : (
                  <>
                    {type === "combo" && (
                      <ComboChart
                        data={transformData(widget, data)}
                        paddingBottom={
                          paddingBottom ? paddingBottom : undefined
                        }
                      />
                    )}
                    {type === "balance" && (
                      <BalanceStatus data={transformData(widget, data)} />
                    )}
                    {type === "overviewBalance" && (
                      <OverviewBalanceStatus
                        data={transformData(widget, data)}
                      />
                    )}
                    {type === "tags" && (
                      <TagCloud
                        minSize={15}
                        maxSize={27}
                        tags={transformData(widget, data)}
                        style={{
                          textAlign: "center",
                          marginTop: 30,
                          color: "#325fa6",
                        }}
                        disableRandomColor
                      />
                    )}
                    {(type === "table" || type === "tableDynamic") && (
                      <TableComponent
                        data={transformData(widget, data)}
                        dynamic={type === "tableDynamic"}
                      />
                    )}
                    {type === "company-table" && (
                      <CompanyTable
                        data={transformData(widget, data)}
                        column={column}
                      />
                    )}
                    {type === "bar" && (
                      <BarChart
                        data={transformData(widget, data)}
                        keys={keys === null ? getDynamicUniqueKeys(data) : keys}
                        indexBy={indexBy}
                        margin={margin && margin}
                        grouped={grouped}
                        horizontal={horizontal}
                        alignLeftLabel={alignLeftLabel}
                      />
                    )}
                    {type === "map" && (
                      <MapComponent
                        API_KEY="AIzaSyCZNEdgzcPhb_8mI0Xr9VrUUQB6df3WwAQ"
                        longitude={120.2134012}
                        latitude={-1.8764287}
                        zoom={5}
                        data={transformData(widget, data)}
                      />
                    )}
                  </>
                )}
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default CardComponent;
