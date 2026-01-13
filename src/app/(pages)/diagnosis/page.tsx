"use client";
import React, { ChangeEvent, useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { useQuery } from "@tanstack/react-query";
import keycloakService from "@/app/services/keycloak";
import queryService from "@/app/services/query";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Pagination from "@/app/components/Pagination";
import { getDynamicUniqueKeys, getMemberGroupId, getTokenSession, sortObject } from "@/lib/utils";
import SelectComponent from "@/app/components/Select";
import dayjs from "dayjs";
import BarChart from "@/app/components/BarChart";
import LoadingComponent from "@/app/components/LoadingComponent";
import NoDataComponent from "@/app/components/NoDataComponent";
import { Input } from "@/components/ui/input";
import { TooltipInfo } from "@/components/ui/tooltip";

type DistributionType = 'type' | 'gender'

const distributionOption = [
  { value: 'type', label: 'Member Type' },
  { value: 'gender', label: 'Member Gender' },
]

const transformData = (data: Record<string, number>[], indexBy: string) => {
  // Get all unique value keys (food items) across all countries
  const allKeys = [
    ...new Set(
      data.flatMap((item) =>
        Object.keys(item).filter((key) => key !== indexBy)
      )
    ),
  ];

  // Transform each country's data
  return data.map((item) => {
    // Separate "others" from other keys
    const valueKeys = allKeys.filter((key) => (key !== "Others"));
    // Sort non-"others" keys by value in descending order (use 0 for missing values)
    const sortedValues = valueKeys
      .map((key) => ({ key, value: item[key] !== undefined ? item[key] : 0 }))
      .sort((a, b) => b.value - a.value);
    // Add "others" to the end if it exists
    if (allKeys.includes("Others")) {
      sortedValues.push({
        key: "Others",
        value: item["Others"] !== undefined ? item["Others"] : 0,
      });
    }

    // Create new data object with generic keys (value1, value2, ...)
    const newItem = { [indexBy]: item[indexBy] };
    sortedValues.forEach((sv, index) => {
      newItem[`value${index + 1}`] = sv.value;
      newItem[`value${index + 1}Key`] = sv.key as unknown as number;
    });

    return newItem;
  });
};

// Function to get all generic keys (value1, value2, ...)
const getGenericKeys = (data: Record<string, number>[], indexBy: string) => {
  const maxKeys = Math.max(
    ...data.map(
      (item) => Object.keys(item).filter((key) => (key !== indexBy)).length
    )
  );
  return Array.from({ length: maxKeys }, (_, i) => `value${i + 1}`);
};

function Page() {
  const stateStore = useStore(useAppStateStore);
  const [page, setPage] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedType, setSelectedType] = useState<DistributionType>("type");
  const [keyword, setKeyword] = useState("");

  const indexBy = selectedType === "type" ? "member_type" : "gender"

  const handleNextPage = () => {
    setPage(page + 1);
  };

  const handlePreviousPage = () => {
    setPage(page - 1);
  };

  const { data: memberGroupId, isLoading: isLoadingMemberGroup } = useQuery({
    queryKey: ["member-group-id", stateStore.groupId],
    // queryFn: ()=>1000001 
    queryFn: () => {
      return stateStore.groupId
    },
  });

  const { data: monthOption, isLoading: isLoadingMonthList } = useQuery({
    queryKey: ["monthList"],
    queryFn: async () => {
      const months = await queryService.fetchAvailableMonth();
      const monthOption = (months?.data.data || []).map((month: string) => {
        return {
          label: dayjs(month).format("MMMM, YYYY"),
          value: dayjs(month).format("YYYYMM"),
        };
      }).filter(item => Number(item.value) <= Number(dayjs().subtract(1, "day").format("YYYYMM"))) // Delay H-2;

      setSelectedDate(monthOption[0].value);
      return monthOption;
    },
  });

  const { data: token, isLoading: isLoadingToken } = useQuery({
    queryKey: ["diagnosis-token"],
    queryFn: getTokenSession
  });

  const isLoadingInit = isLoadingMonthList || isLoadingToken || isLoadingMemberGroup

  const { data: distribution, isError: isErrorDistribution, isLoading: isLoadingDistribution } = useQuery({
    queryKey: ["diagnosis-distribution", selectedType, selectedDate, memberGroupId],
    queryFn: async () => {
      const date = dayjs(selectedDate).format("MM-YYYY")
      const res = await queryService.fetchDiagnosisDistribution(token!, selectedType, `date=${date}`, memberGroupId!);
      const final = res?.data?.data?.map(item => {
        const { Others, member_type, gender, ...rest } = item
        return {
          [indexBy]: item[indexBy],
          ...sortObject(rest),
          Others
        }
      })
      return {
        ...res,
        data: {
          ...res?.data,
          data: final
        }
      }
    },
    enabled: Boolean(token && selectedDate),
  });

  const { data: claims, isError: isErrorClaims, isLoading: isLoadingClaims } = useQuery({
    queryKey: ["diagnosis-claim", page, selectedDate, keyword, memberGroupId],
    queryFn: async () => {
      const date = dayjs(selectedDate).format("MM-YYYY")
      return await queryService.fetchDiagnosisClaim(token!, `date=${date}&page=${page}&limit=10&search=${keyword}`, memberGroupId as number);
    },
    enabled: Boolean(token && selectedDate),
  });

  const transformedData = transformData(distribution?.data.data || [], indexBy)
  const genericKeys = getGenericKeys(distribution?.data.data || [], indexBy)

  const onHandleSearchChange = (event: any) => {
    setKeyword(event.target.value);
  };

  return (
    <>
      <div className="flex w-full justify-between p-5">
        <div className="flex justify-between">
          <h1 className="text-lg font-semibold">Diagnosis</h1>
        </div>
        <div className="flex gap-2">
          <SelectComponent
            options={monthOption ? monthOption : []}
            value={selectedDate}
            onSelect={setSelectedDate}
          />
        </div>
      </div>
      <Card className="mb-5 h-full">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div className="flex gap-5 items-center">
              <div>
                <CardTitle className="flex items-center gap-x-2">Top 10 Diagnosis Distribution Ratio (%)
                  <TooltipInfo content={<p>
                    This widget compares the percentage distribution of disease diagnoses across different demographic groups in the selected month. Each horizontal bar represents 100% of the total claims for that group. Each colored segment within the bar shows the percentage of a specific diagnosis, allowing you to see which diagnoses are more dominant in each group.
                  </p>} />
                </CardTitle>
                <CardDescription>
                  Breakdown by Demography
                </CardDescription>
              </div>
              <SelectComponent
                options={distributionOption}
                value={selectedType}
                onSelect={(value: unknown) => setSelectedType(value as unknown as DistributionType)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="h-96">
          {isErrorDistribution ? (
            <NoDataComponent error />
          ) : Boolean(isLoadingInit || isLoadingDistribution) ? (
            <LoadingComponent />
          ) : (
            <BarChart
              isCustomLabel
              data={transformedData || []}
              keys={genericKeys}
              indexBy={indexBy}
              horizontal
              margin={{ top: 0, right: 50, bottom: 50, left: 80 }}
              showLegend={false}
              // label={(d) => d[`${d.id}Key`] || ""}
              barColors={[
                '#636efb',
                '#ef553b',
                '#00d198',
                '#ac63fa',
                '#ffa15b',
                '#ff6692',
                '#b5e87f',
                '#7c86fa',
                '#00cd95',
                '#ac63fb',
                '#616cfb',
                '#b97cfa',
                '#f0553a',
                '#ad63fb'
              ]}
            />
          )}
        </CardContent>
      </Card>
      <Card className="mb-5">
        <CardContent className="w-full pt-5 flex flex-col min-h-48">
          <div>
            <Input
              onChange={onHandleSearchChange}
              value={keyword}
              className="py-1 text-sm max-w-[200px]"
              placeholder="Search Diagnoses here"
            />
          </div>
          {isErrorClaims ? (
            <NoDataComponent error />
          ) : Boolean(isLoadingInit || isLoadingClaims) ? (
            <LoadingComponent />
          ) : claims?.data.data.length === 0 ? (
            <NoDataComponent />
          ) : (
            <>
              <Table className="mt-1">
                <TableHeader className="bg-blue-700 pointer-events-none">
                  <TableRow>
                    <TableHead className="text-white font-bold">
                      Diagnosis Name
                    </TableHead>
                    <TableHead className="text-white font-bold">
                      Illness Status
                    </TableHead>
                    <TableHead className="text-white font-bold">
                      Expenses
                    </TableHead>
                    <TableHead className="text-white font-bold">
                      Transaction
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(claims?.data.data || []).map((row: any, index: number) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.diagnosisName}</TableCell>
                        <TableCell className="font-medium">
                          {row.illnessStatusName}
                        </TableCell>
                        <TableCell className="font-medium">{row.totalClaimExpenses.toLocaleString("id-ID", {
                          minimumFractionDigits: 0,
                        })}</TableCell>
                        <TableCell className="font-medium">
                          {row.transactions}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
              {claims?.data.data.length > 0 ?
                <Pagination
                  totalPage={claims?.data.meta.totalPage}
                  currentPage={page!}
                  nextPage={handleNextPage}
                  previousPage={handlePreviousPage}
                  pageTo={setPage}
                />
                : null}
            </>
          )}
        </CardContent>
      </Card>
    </>
  );
}

export default Page;
