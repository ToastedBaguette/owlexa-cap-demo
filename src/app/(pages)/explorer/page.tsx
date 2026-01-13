"use client";
import React, { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import WidgetWrapper from "@/app/components/WidgetWrapper";
import { fetchLabelValue } from "@/lib/utils";
import { TooltipInfo } from "@/components/ui/tooltip";

function Page() {
  const [metric, setMetric] = useState("expenses");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  const [type, setType] = useState(false);
  const [join, setJoin] = useState(false);
  const [division, setDivision] = useState(false);

  const handleSelectMetric = (value: string) => {
    setMetric(value);
  };

  const handleNextPage = () => {
    setPage((prevState) => {
      return prevState + 1;
    });
  };

  const handlePreviousPage = () => {
    setPage((prevState) => {
      return prevState - 1;
    });
  };

  const handlePageTo = (page: number) => {
    setPage(page);
  };

  const handleSubmitDimension = (val: any) => {
    setType(val.type);
    setJoin(val.joinDate);
    setDivision(val.division);
  };

  return (
    <>
      <div className="flex w-full justify-between p-5">
        <div className="flex justify-between">
          <h1 className="text-lg font-semibold">Explorer</h1>
        </div>
      </div>

      <Card className="mb-5">
        <CardHeader>
          <CardTitle className="font-semibold flex items-center gap-x-2">
            Daily Trendline by {fetchLabelValue("metricOption", metric)}
            <TooltipInfo content={
              <>
                <p>
                  The monthly trend of total approved claim costs (not a forecast). Each bold dot on the chart represents the total approved claim cost for the respective month (in millions of Rupiah).
                </p>
                <p>The chart is also designed to extend a few months beyond the latest available data. If there are no recorded claim costs for those future months, the values will automatically be shown as zero.
                </p>
              </>
            } />
          </CardTitle>
        </CardHeader>
        <CardContent className="w-full">
          <div className="w-full h-96">
            <WidgetWrapper
              title=""
              type="line"
              page="explorer"
              widget="trendline"
              parameter={`transactionType=${metric}`}
            />
          </div>

          <WidgetWrapper
            title=""
            type="dynamic"
            page="explorer"
            widget="providers"
            parameter={`page=${page}&limit=${limit}&memberType=${type}&joinDate=${join}&division=${division}`}
            optionalMetric={metric}
            onSelectMetric={handleSelectMetric}
            nextPage={handleNextPage}
            previousPage={handlePreviousPage}
            currentPage={page}
            pageTo={(value) => handlePageTo(value)}
            handleSubmitDimension={handleSubmitDimension}
            params={{
              joinDate: join,
              type: type,
              division: division,
            }}
          />
        </CardContent>
      </Card >
    </>
  );
}

export default Page;
