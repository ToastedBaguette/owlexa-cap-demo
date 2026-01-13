"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import BarChart from "@/app/components/BarChart";
import SelectComponent from "@/app/components/Select";
import { configs } from "@/app/configs";
import { claimData } from "@/mocks/claim";
import dayjs from "dayjs";
import queryService from "@/app/services/query";
import CardComponent from "@/app/components/CardComponent";
import { useQuery } from "@tanstack/react-query";
import { lowerCase } from "lodash";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";

function Page() {
  const stateStore = useStore(useAppStateStore);
  const [careCategory, setCareCategory] = useState("total");
  const [claimType, setClaimType] = useState("total");
  const [transaction, setTransaction] = useState("expenses");
  const [expenseTypeGranularity, setExpenseTypeGranularity] =
    useState("monthly");
  const [expenseDemographyGranularity, setExpenseDemographyGranularity] =
    useState("monthly");
  const [expenseAverageGranularity, setExpenseAverageGranularity] =
    useState("monthly");

  const handleSelectCareCategory = (value: string) => {
    setCareCategory(value);
  };

  const handleSelectClaimType = (value: string) => {
    setClaimType(value);
  };

  const handleSelectTransaction = (value: string) => {
    setTransaction(value);
  };

  const handleGranularity = (value: string, type: string) => {
    switch (type) {
      case "expenseType":
        return setExpenseTypeGranularity(value);
      case "expenseDemography":
        return setExpenseDemographyGranularity(value);
      case "expenseAverage":
        return setExpenseAverageGranularity(value);
    }
  };

  const { data, isLoading } = useQuery({
    queryKey: ["careCategory", stateStore.groupId],
    queryFn: async () => {
      const response = await queryService.fetchCareCategoryList(
        stateStore.groupId,
      );
      return response?.data.data.map((option: any) => {
        return {
          label: option,
          value: lowerCase(option),
        };
      });
    },
  });

  return (
    <>
      <div className="flex w-full justify-between p-5">
        <div className="flex justify-between">
          <h1 className="text-lg font-semibold">Claim Analytics</h1>
        </div>

        <div className="flex gap-2">
          {!isLoading && (
            <SelectComponent
              options={data}
              value={careCategory}
              onSelect={handleSelectCareCategory}
            />
          )}

          <SelectComponent
            options={configs.options.claimType}
            value={claimType}
            onSelect={handleSelectClaimType}
          />
          <SelectComponent
            options={configs.options.metrics}
            value={transaction}
            onSelect={handleSelectTransaction}
          />
        </div>
      </div>
      <CardComponent
        title="Claim Expense"
        subTitle="Breakdown By Type Membership"
        type="bar"
        page="claim"
        widget="expense-type"
        height={96}
        keys={configs.keys["expenseType"]}
        parameter={`dateType=${expenseTypeGranularity}&careCategory=${careCategory}&claimType=${claimType}&transactionType=${transaction}`}
        granularity={{
          options: configs.options.granularity,
          defaultValue: "monthly",
        }}
        granularityHandler={(val) => handleGranularity(val, "expenseType")}
        tooltipContent={
          <div>
            <p>This widget shows the total cost or number of claims that have been approved each month based on membership. The data is displayed according to the active filters at the top-right section of the page. You can view it by filtering:
            </p>
            <ul>
              <li>Benefit Segment</li>
              <li>Claim Type (Cashless / Reimbursement)</li>
              <li>Transaction Type (Expenses / Transaction)</li>
              <li>Monthly or Daily</li>
            </ul>
          </div>
        }
      />

      <CardComponent
        title="Claim Expense"
        subTitle="Breakdown By Demography"
        type="bar"
        page="claim"
        widget="expense-demography"
        height={96}
        keys={configs.keys["gender"]}
        parameter={`dateType=${expenseDemographyGranularity}&careCategory=${careCategory}&claimType=${claimType}&transactionType=${transaction}&demography=gender`}
        granularity={{
          options: configs.options.granularity,
          defaultValue: "monthly",
        }}
        granularityHandler={(val) =>
          handleGranularity(val, "expenseDemography")
        }
        tooltipContent={
          <div>
            <p>This widget shows the total cost or number of claims that have been approved each month based on member’s demography. The data is displayed according to the active filters at the top-right section of the page. You can view it by filtering:
            </p>
            <ul>
              <li>Benefit Segment</li>
              <li>Claim Type (Cashless / Reimbursement)</li>
              <li>Transaction Type (Expenses / Transaction)</li>
              <li>Monthly or Daily</li>
            </ul>
          </div>
        }
      />

      <CardComponent
        title="Average Expense / Claim"
        subTitle="Breakdown By Employee Join Date"
        type="bar"
        page="claim"
        widget="expense-average"
        height={96}
        keys={configs.keys["joinDate"]}
        parameter={`dateType=${expenseAverageGranularity}&careCategory=${careCategory}&claimType=${claimType}&transactionType=${transaction}`}
        granularity={{
          options: configs.options.granularity,
          defaultValue: "monthly",
        }}
        granularityHandler={(val) => handleGranularity(val, "expenseAverage")}
        tooltipContent={
          <div>
            <p>This widget shows the average cost or average number of approved claims each month based on employee membership duration and is specific to the employee segment. The data is displayed according to the active filters at the top-right section of the page. You can view it by filtering:
            </p>
            <ul>
              <li>Benefit Segment</li>
              <li>Claim Type (Cashless / Reimbursement)</li>
              <li>Transaction Type (Expenses / Transaction)</li>
              <li>Monthly or Daily</li>
            </ul>
          </div>
        }
      />
    </>
  );
}

export default Page;
