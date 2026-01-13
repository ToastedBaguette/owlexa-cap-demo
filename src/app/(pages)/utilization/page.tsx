"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import healthService from "@/app/services/health";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import Pagination from "@/app/components/Pagination";
import { getTokenSession } from "@/lib/utils";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { TooltipInfo } from "@/components/ui/tooltip";

function Page() {
  const [page, setPage] = useState(1);
  const stateStore = useStore(useAppStateStore);

  const { data: healths } = useQuery({
    queryKey: ["healths", page],
    queryFn: async () => {
      const healthList = await healthService.fetchMonthlyHealth(
        page,
        stateStore.groupId,
      );
      return healthList?.data;
    },
  });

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

  const handleDownload = async (url: string) => {
    try {
      const token = await getTokenSession();
      const fullUrl = `${process.env.NEXT_PUBLIC_FILE_SERVER_URL}/${url}`;

      const response = await fetch(fullUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response);

      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      window.open(downloadUrl, "_blank");
      // Clean up the blob URL after a delay to ensure it's loaded in the new tab
      setTimeout(() => window.URL.revokeObjectURL(downloadUrl), 1000);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  return (
    <>
      <div className="flex items-center gap-x-2">
        <h1 className="text-lg font-semibold">Monthly Health Insight</h1>
        <TooltipInfo content={
          <>
            <p>This feature allows you to download the Monthly Health Insight report in PDF format.</p>
            <p>The report provides a comprehensive summary of claim activities for a single month or across multiple past periods.</p>
          </>
        } />
      </div>

      <Card className="my-5 h-[100vh]">
        <CardContent className="w-full h-full p-10">
          <Table className="mb-2">
            <TableHeader>
              <TableRow>
                <TableHead className="font-semibold">Month</TableHead>
                <TableHead className="font-semibold">Created at</TableHead>
                <TableHead className="text-right font-semibold">
                  Download
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {healths?.data.map((row: any) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">
                    {row.monthSelected}
                  </TableCell>
                  <TableCell className="font-medium">{row.date}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      className="bg-sky-700 text-white hover:bg-sky-800"
                      onClick={() => handleDownload(row.url)}
                    >
                      <div className="flex justify-end items-center gap-x-1">
                        <ArrowDownToLine size={15} /> PDF
                      </div>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination
            totalPage={healths?.meta?.totalPage}
            currentPage={page!}
            nextPage={handleNextPage}
            previousPage={handlePreviousPage}
            pageTo={(value) => handlePageTo && handlePageTo(value)}
          />
        </CardContent>
      </Card>
    </>
  );
}

export default Page;
