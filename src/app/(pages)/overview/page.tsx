"use client";
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import CardComponent from "@/app/components/CardComponent";
import WidgetWrapper from "@/app/components/WidgetWrapper";
import { useStore } from "zustand";
import useAppStateStore from "@/app/store";
import { TooltipInfo } from "@/components/ui/tooltip";

function Page() {
  const stateStore = useStore(useAppStateStore);
  return (
    <>
      <div className="w-full h-96 flex gap-4 mt-5">
        <div className="w-1/3">
          <CardComponent
            title="Deposit by Member Group"
            type="overviewBalance"
            page="overview"
            widget="deposit-member"
            tooltipContent={
              <div>
                <p>
                  Summary for the deposit health of each company. The color indicator shows how safe the remaining balance is for this month:
                </p>
                <ul>
                  <li><b>Green:</b> Your balance is very safe.</li>
                  <li><b>Yellow:</b>  Your balance is moderately safe.</li>
                  <li><b>Red:</b>  A top-up is required.</li>
                </ul>
              </div>
            }
          />
        </div>
        <div className="w-2/3">
          <CardComponent
            title="Top Up Pattern by Member Group"
            type="bar"
            page="overview"
            widget="top-up"
            indexBy="date"
            keys={stateStore.companyList}
            margin={{ top: 50, right: 20, bottom: 100, left: 20 }}
            tooltipContent={
              <p>
                Historical chart of which companies made deposits and how much they deposited over the past month.
              </p>
            }
          />
        </div>
      </div>
      <div className="w-full h-96 flex gap-4 mt-5">
        <div className="w-full">
          <CardComponent
            title="Daily Claim by Member Group"
            type="combo"
            page="overview"
            widget="daily-claim"
            paddingBottom={60}
            tooltipContent={
              <p>
                The historical claims approved by Owlexa for each company over the past month. It also includes a forecast to predict each company’s balance usage for the upcoming days based on past usage patterns.
              </p>
            }
          />
        </div>
      </div>
      <div className="w-full h-[520px] grid grid-cols-2 gap-4 mt-5 mb-5">
        <div>
          <CardComponent
            title="Ratio Claim Approved vs Claim Submitted"
            subTitle="Claim for Last 3 Months"
            type="bar"
            page="overview"
            widget="ratio-claim"
            keys={null}
            indexBy="company"
            horizontal
            height={96}
            margin={{ top: 10, right: 120, bottom: 90, left: 80 }}
            alignLeftLabel
            tooltipContent={
              <div>
                <p>
                  A comparison between the approved claim amounts and the submitted claim amounts over the past three months for the selected entity.
                </p>
                <p>
                  The horizontal bar combines the total claims for each month, with each color segment representing one month:
                </p>
                <ul>
                  <li><b>Dark Blue:</b> Approval ratio of total claims from two months ago.</li>
                  <li><b>Light Blue:</b> Approval ratio of total claims from last month.</li>
                  <li><b>Grey:</b> Approval ratio of total claims for the current month.</li>
                </ul>
              </div>
            }
          />
        </div>
        <div>
          <CardComponent
            title="Average Payout / Claim"
            subTitle="Claim for Last 3 Months"
            type="bar"
            page="overview"
            widget="payout-claim"
            keys={null}
            indexBy="company"
            horizontal
            height={96}
            margin={{ top: 10, right: 120, bottom: 90, left: 80 }}
            alignLeftLabel
            tooltipContent={
              <p>
                The average payment amount for each claim that has been successfully processed and approved each month.
              </p>
            }
          />
        </div>
      </div>

      <Card className="mb-5">
        <CardHeader>
          <CardTitle className="flex items-center gap-x-2">Claim Profile Breakdown
            <TooltipInfo content={<p>
              Detailed profiles of all claims submitted over the past 12 months, broken down into three categories. Each chart shows the percentage of each category for every company.
            </p>} />
          </CardTitle>
          <CardDescription>Claim for Last 12 Months</CardDescription>
        </CardHeader>
        <CardContent className="w-full">
          <div className="flex justify-between">
            <div className="w-1/3 h-96 ">
              <WidgetWrapper
                title="By Type"
                page="overview"
                type="bar"
                widget="claim-profile-type"
                column={1}
                keys={["cashless", "reimbursement"]}
                indexBy="company"
                horizontal
                margin={{ top: 10, right: 30, bottom: 90, left: 80 }}
                alignLeftLabel
              />
            </div>
            <div className="w-1/3 h-96 ">
              <WidgetWrapper
                title="By Benefit"
                page="overview"
                type="bar"
                widget="claim-profile-benefit"
                column={1}
                keys={null}
                indexBy="company"
                horizontal
                margin={{ top: 10, right: 30, bottom: 90, left: 80 }}
                alignLeftLabel
              />
            </div>
            <div className="w-1/3 h-96 ">
              <WidgetWrapper
                title="By Status"
                page="overview"
                type="bar"
                widget="claim-profile-status"
                column={1}
                keys={["acute", "chronic", "others"]}
                indexBy="company"
                horizontal
                margin={{ top: 10, right: 30, bottom: 90, left: 80 }}
                alignLeftLabel
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="w-full h-[450px] flex gap-4 mt-5">
        <div className="w-1/2">
          <CardComponent
            title="Top 5 Diagnosis by Member Group"
            subTitle="Claim for Last 12 Months"
            type="company-table"
            page="overview"
            widget="top-diagnosis"
            column="Top Diagnostics"
            height={96}
            tooltipContent={
              <p>
                Summary of the top 5 most frequently claimed diagnoses over the past 12 months. The size of each diagnosis label represents how often it appears in the claim data. The summary is based on data from companies that are still actively subscribed.
              </p>
            }
          />
        </div>
        <div className="w-1/2">
          <CardComponent
            title="Top 10 Providers by Member Group"
            subTitle="Claim for Last 12 Months"
            type="company-table"
            page="overview"
            widget="top-provider"
            column="Top Providers"
            height={96}
            tooltipContent={
              <p>
                Summary of the 10 most frequently claimed hospitals over the past 12 months. The summary is based on data from companies that are still actively subscribed.
              </p>
            }
          />
        </div>
      </div>
      <div className="h-2 w-2 mt-4" />
    </>
  );
}

export default Page;
