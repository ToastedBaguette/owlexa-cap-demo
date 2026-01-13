"use client";
import React, { ReactNode, useState } from "react";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { useQuery } from "@tanstack/react-query";
import keycloakService from "@/app/services/keycloak";
import queryService from "@/app/services/query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Pagination from "@/app/components/Pagination";
import { getMemberGroupId, maskName } from "@/lib/utils";
import dayjs from "dayjs";
import ComboChart from "@/app/components/ComboChart";
import { TagCloud } from "react-tagcloud";
import NoDataComponent from "@/app/components/NoDataComponent";
import LoadingComponent from "@/app/components/LoadingComponent";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TooltipInfo } from "@/components/ui/tooltip";

const RenderWidget = ({ isError, isLoading, isEmptyData, children }: { isError: boolean, isLoading: boolean, isEmptyData: boolean, children: ReactNode }): ReactNode => {
  return isError ? (
    <NoDataComponent error />
  ) : isLoading ? (
    <LoadingComponent />
  ) : isEmptyData ? (
    <NoDataComponent />
  ) : (
    children
  )
}

function Page() {
  const stateStore = useStore(useAppStateStore);
  const [page, setPage] = useState(1);

  const handleNextPage = () => {
    setPage(page + 1);
  };

  const handlePreviousPage = () => {
    setPage(page - 1);
  };

  const { isLoading: isLoadingSubscription } = useQuery(
    {
      queryKey: ["sdSubscription"],
      queryFn: async () => {
        const subscription = await queryService.fetchSDSubscription();
        stateStore.setSDSubscriptionStatus(
          subscription?.data.data.subscription_status === "ACTIVE",
        );
        if (subscription?.data.data.subscription_status === "ACTIVE") {
          stateStore.setSubscriptionDetail({
            client_id: subscription?.data.data.clientId,
            client_secret: subscription?.data.data.clientSecret,
          });
        }

        return [];
      },
      enabled: !Boolean(stateStore.subscriptionDetail?.client_id && stateStore.subscriptionDetail?.client_secret)
    },

  );

  const { data: token, isFetched: isTokenReady, isLoading: isLoadingToken } = useQuery({
    queryKey: ["sdServiceToken"],
    queryFn: async () => {
      return await keycloakService.getSDServiceToken(
        stateStore.subscriptionDetail.client_id,
        stateStore.subscriptionDetail.client_secret,
      );
    },
  });

  const { data: memberGroupId, isLoading: isLoadingMemberGroup } = useQuery({
    queryKey: ["member-group-id", stateStore.groupId],
    // queryFn: ()=>1000001 
    queryFn: () => {
      return stateStore.groupId || getMemberGroupId()
    },
  });

  const isLoadingBase = Boolean(isLoadingSubscription || isLoadingToken || isLoadingMemberGroup)


  const { data: logs, isLoading: isLoadingLogs, isError: isErrorLogs } = useQuery({
    queryKey: ["logs", page, memberGroupId, isTokenReady, token],
    queryFn: async () => {
      const parameter = `?page=${page}&perPage=10`
      return await queryService.fetchSuspiciousLog(token?.data.access_token, parameter, memberGroupId!);
    },
    enabled: Boolean(isTokenReady && memberGroupId && token),
  });

  const { data: eliminatedYTD, isLoading: isLoadingEliminatedYTD, isError: isErrorEliminatedYTD } = useQuery({
    queryKey: ["eliminated-ytd", memberGroupId],
    queryFn: async () => {
      return await queryService.fetchSuspiciousEliminatedYTD(token?.data.access_token, memberGroupId!);
    },
    enabled: Boolean(isTokenReady && memberGroupId),
  });

  const { data: eliminatedMonthly, isLoading: isLoadingEliminatedMonthly, isError: isErrorEliminatedMonthly } = useQuery({
    queryKey: ["eliminated-monthly", memberGroupId],
    queryFn: async () => {
      const res = await queryService.fetchSuspiciousEliminatedMonthly(token?.data.access_token, memberGroupId!);
      if (res?.data) {
        return {
          labels: res?.data.data?.labels,
          datasets: [
            {
              type: "bar" as const,
              label: "Eliminated Suspicious",
              backgroundColor: "#5697f5",
              data: res?.data.data.data,
              borderColor: "white",
              borderWidth: 0,
            },
          ],
        }
      };
      return {
        labels: [],
        datasets: []
      }
    },
    enabled: Boolean(isTokenReady && memberGroupId),
  });

  const { data: transactionTypeData, isLoading: isLoadingTransactionTypeData, isError: isErrorTransactionTypeData } = useQuery({
    queryKey: ["transaction-type", memberGroupId],
    queryFn: async () => {
      const res = await queryService.fetchSuspiciousTransactionType(token?.data.access_token, memberGroupId!);
      if (res?.data) {
        return {
          labels: res?.data.data?.labels,
          datasets: [
            {
              axis: 'y',
              type: "bar" as const,
              label: "Total Transaction",
              backgroundColor: "#5697f5",
              data: res?.data.data.data,
              borderColor: "white",
              borderWidth: 0,
            },
          ],
        }
      }
      return {
        labels: [],
        datasets: []
      }
    },
    enabled: Boolean(isTokenReady && memberGroupId),
  });

  const { data: topProviders, isLoading: isLoadingTopProviders, isError: isErrorTopProviders } = useQuery({
    queryKey: ["top-provider", memberGroupId],
    queryFn: async () => {
      return await queryService.fetchSuspiciousTopProviders(token?.data.access_token, memberGroupId!);
    },
    enabled: Boolean(isTokenReady && memberGroupId),
  });

  const { data: topDiagnosis, isLoading: isLoadingTopDiagnosis, isError: isErrorTopDiagnosis } = useQuery({
    queryKey: ["top-diagnosis", memberGroupId],
    queryFn: async () => {
      const res = await queryService.fetchSuspiciousTopDiagnosis(token?.data.access_token, memberGroupId!);
      if (res?.data) {
        return res.data.data.map((item: Record<string, string | number>) => {
          const [value, count] = Object.keys(item)
          return {
            count: item[count],
            value: item[value]
          }
        }).slice(0, 10)
      }
      return []
    },
    enabled: Boolean(isTokenReady && memberGroupId),
  });


  return (
    <>
      <div className="flex w-full justify-between p-5">
        <div className="flex justify-between">
          <h1 className="text-lg font-semibold">Suspicious Activity</h1>
        </div>
      </div>
      <Card className="mb-5">
        <CardContent className="w-full pt-5 grid grid-cols-3 gap-x-4">
          <div className="flex flex-col">
            <CardTitle className="flex items-center gap-x-2">Eliminated Suspicious Activity - YTD
              <TooltipInfo content={
                <>
                  <p>
                    Summary of the Suspicious Detection system in eliminating suspicious activities throughout the current year (Year-to-Date).
                    The information presented includes:
                  </p>
                  <ul>
                    <li>Total claim value secured from suspicious transactions</li>
                    <li>Total number of transactions flagged as suspicious</li>
                    <li>Percentage of suspicious claim value compared to the overall submitted claims</li>
                  </ul>
                  <p>The bar chart shows the monthly trend of detected suspicious activity value, making it easier to monitor and analyze activity patterns over time.</p>
                </>
              } />
            </CardTitle>
            <RenderWidget isLoading={isLoadingBase || isLoadingEliminatedYTD} isError={isErrorEliminatedYTD} isEmptyData={!eliminatedYTD}>
              <div className="flex h-[200px] gap-3 text-sky-800 mt-2">
                <div className="w-1/2 flex flex-col gap-4">
                  <div className="h-1/2 bg-sky-50 w-full rounded-xl flex justify-center items-center font-semibold text-2xl border border-sky-300">{eliminatedYTD?.data?.data?.total_claim_rejected_value.toLocaleString("id-ID", {
                    minimumFractionDigits: 0,
                  })} (Rp)</div>
                  <div className="h-1/2 bg-sky-50 w-full rounded-xl flex flex-col justify-center items-center border border-sky-300">
                    <div className="font-semibold text-2xl">{Math.floor(eliminatedYTD?.data?.data?.total_claim_percentage * 100)}%</div>
                    <div className="font-semibold">(of total claim)</div>
                  </div>
                </div>
                <div className="w-1/2 bg-sky-50 h-full rounded-xl flex justify-center items-center flex-col border border-sky-300">
                  <div className="text-5xl font-semibold">{eliminatedYTD?.data?.data?.total_suspicious_transaction}</div>
                  <div className="font-semibold">Transaction</div>
                </div>
              </div>
            </RenderWidget>
          </div>
          <div className="flex flex-col h-56 col-span-2 place-content-end">
            <RenderWidget isLoading={isLoadingBase || isLoadingEliminatedMonthly} isError={isErrorEliminatedMonthly} isEmptyData={eliminatedMonthly?.labels?.length! === 0}>
              <ComboChart
                data={eliminatedMonthly}
                paddingBottom={0}
                hideLegend={false}
              />
            </RenderWidget>
          </div>

        </CardContent>
      </Card>
      <Card className="mb-5 h-96">
        <CardContent className="w-full pt-5 grid grid-cols-3 gap-x-4">
          <div className="flex flex-col">
            <CardTitle className="flex items-center gap-x-2">Suspicious Activity Transaction
              <TooltipInfo content={
                <p>Details of the number of suspicious transactions grouped by item or treatment category throughout the current year.</p>
              } />
            </CardTitle>
            <CardDescription>Breakdown by Item Category</CardDescription>
            <div className="h-[260px]">
              <RenderWidget isLoading={isLoadingBase || isLoadingTransactionTypeData} isError={isErrorTransactionTypeData} isEmptyData={transactionTypeData?.labels?.length! === 0}>
                <ComboChart
                  data={transactionTypeData}
                  paddingBottom={0}
                  horizontal
                  hideYAxis={false}
                  hideLegend={false}
                />
              </RenderWidget>
            </div>
          </div>
          <div className="flex flex-col">
            <CardTitle className="flex items-center gap-x-2">Top 10 Providers
              <TooltipInfo content={
                <p>Top 10 list of providers ranked by the highest total amount of detected suspicious spending throughout the current year.</p>
              } />
            </CardTitle>
            <CardDescription>Breakdown by Suspicious Expenses</CardDescription>
            <div className="min-h-[200px]">
              <RenderWidget isLoading={isLoadingBase || isLoadingTopProviders} isError={isErrorTopProviders} isEmptyData={topProviders?.data.data.length! === 0}>
                <ScrollArea className="w-full h-[260px]">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-gray-900 font-bold">
                          Provider
                        </TableHead>
                        <TableHead className="text-gray-900 font-bold">
                          Expenses
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {topProviders?.data.data.map((item, index: number) => {
                        return (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.provider_name}</TableCell>
                            <TableCell className="font-medium">{item.total_suspicious_claim_amount.toLocaleString("id-ID", {
                              minimumFractionDigits: 0,
                            })}</TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </RenderWidget>
            </div>
          </div>
          <div className="flex flex-col">
            <CardTitle className="flex items-center gap-x-2">Top 10 Diagnosis
              <TooltipInfo content={
                <p>Top 10 diagnoses ranked by the highest total amount of detected suspicious spending throughout the current year.</p>
              } />
            </CardTitle>
            <CardDescription>Breakdown by Suspicious Expenses</CardDescription>
            <div className="h-[260px]">
              <RenderWidget isLoading={isLoadingBase || isLoadingTopDiagnosis} isError={isErrorTopDiagnosis} isEmptyData={topDiagnosis?.length === 0}>
                <TagCloud
                  minSize={12}
                  maxSize={24}
                  tags={topDiagnosis}
                  style={{
                    textAlign: "center",
                    marginTop: 16,
                    color: "#325fa6",
                  }}
                  disableRandomColor
                />
              </RenderWidget>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="mb-5">
        <CardContent className="w-full pt-5 min-h-[200px]">
          <RenderWidget isLoading={isLoadingBase || isLoadingLogs} isError={isErrorLogs} isEmptyData={logs?.data.data.length === 0}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-900 font-bold">
                    No
                  </TableHead>
                  <TableHead className="text-gray-900 font-bold">
                    Customer Number
                  </TableHead>
                  <TableHead className="text-gray-900 font-bold">
                    Member Name
                  </TableHead>
                  <TableHead className="text-gray-900 font-bold">
                    Relationship
                  </TableHead>
                  <TableHead className="text-gray-900 font-bold">
                    Diagnosis
                  </TableHead>
                  <TableHead className="text-gray-900 font-bold">
                    Provider
                  </TableHead>
                  <TableHead className="text-gray-900 font-bold">
                    Total Claim Charge
                  </TableHead>
                  <TableHead className="text-gray-900 font-bold">
                    Total Claim Approved
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs?.data.data.map((row, index: number) => {
                  return (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{(index + 1) + (10 * (page - 1))}</TableCell>
                      <TableCell className="font-medium">
                        {row.memberCardNumber || "-"}
                      </TableCell>
                      <TableCell className="font-medium">{maskName(row.memberName)}</TableCell>
                      <TableCell className="font-medium">{row.memberType}</TableCell>
                      <TableCell className="font-medium">
                        {row.diagnosis}
                      </TableCell>
                      <TableCell className="font-medium">
                        {row.provider}
                      </TableCell>
                      <TableCell className="font-medium">
                        {row.totalClaimCharge.toLocaleString("id-ID", {
                          minimumFractionDigits: 0,
                        })}
                      </TableCell>
                      <TableCell className="font-medium">
                        {row.totalClaimChargeApproved.toLocaleString("id-ID", {
                          minimumFractionDigits: 0,
                        })}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <div className="pt-4">
              <Pagination
                totalPage={logs?.data.meta.totalPage || 0}
                currentPage={page!}
                nextPage={handleNextPage}
                previousPage={handlePreviousPage}
                pageTo={setPage}
              />
            </div>
          </RenderWidget>
        </CardContent>
      </Card>
    </>
  );
}

export default Page;
