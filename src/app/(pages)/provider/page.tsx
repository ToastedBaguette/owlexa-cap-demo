"use client";
import React, { useState } from "react";
import SelectComponent from "@/app/components/Select";
import { configs } from "@/app/configs";
import CardComponent from "@/app/components/CardComponent";
import { useQuery } from "@tanstack/react-query";
import queryService from "@/app/services/query";
import { lowerCase } from "lodash";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";

function Page() {
  const stateStore = useStore(useAppStateStore);
  const [careCategory, setCareCategory] = useState("total");
  const [claimType, setClaimType] = useState("total");
  const [transaction, setTransaction] = useState("expenses");

  const handleSelectCareCategory = (value: string) => {
    setCareCategory(value);
  };

  const handleSelectClaimType = (value: string) => {
    setClaimType(value);
  };

  const handleSelectTransaction = (value: string) => {
    setTransaction(value);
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
          <h1 className="text-lg font-semibold">Provider Analytics</h1>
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
        subTitle="Breakdown by Provider Classes"
        type="bar"
        page="provider"
        widget="monthly-trend"
        height={96}
        keys={[
          "Class A",
          "Class B",
          "Class C",
          "Class D",
          "Class D Pratama",
          "Class Unknown",
        ]}
        parameter={`dateType=monthly&careCategory=${careCategory}&claimType=${claimType}&transactionType=${transaction}`}
        tooltipContent={
          <div>
            <p>This widget shows the total cost or number of approved claims each month based on provider class. The data is displayed according to the active filters at the top-right section of the page. You can view it by filtering:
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
        title="POI Providers"
        type="map"
        page="provider"
        widget="locations"
        height={600}
        tooltipContent={
          <div>
            <p>This widget displays a geographic map of hospitals (providers) where your members have submitted claims. The displayed providers are the top 50 based on the total approved claim value over the past 12 months.
            </p>
            <p>Each dot represents a hospital location. You can click on a dot to view details such as the hospital name, total approved claim value, and the number of unique members who have submitted claims at that location.</p>
          </div>
        }
      />
    </>
  );
}

export default Page;
