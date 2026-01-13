"use client";
import React from "react";
import CardComponent from "../../components/CardComponent";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import WidgetWrapper from "../../components/WidgetWrapper";
import { TooltipInfo } from "@/components/ui/tooltip";

function Page() {
  return (
    <>
      <div className="flex gap-4 h-96 mb-4">
        <div className="w-1/3 h-full z-0">
          <CardComponent
            title="Deposit"
            subTitle="Latest Top Up : "
            type="balance"
            page="dashboard"
            widget="deposit-on-use"
            tooltipContent={
              <div>
                <p>Summary of your deposit health. The chart on the left functions as an indicator of how safe your balance is for this month:
                </p>
                <ul>
                  <li><b>Green:</b> Your balance is very safe.</li>
                  <li><b>Yellow:</b>  Your balance is moderately safe.</li>
                  <li><b>Red:</b>  A top-up is required.</li>
                </ul>
                <p>
                  The pie chart illustrates your total deposit, showing how much has been used and how much remaining balance is still available for use.
                </p>
              </div>
            }
          />
        </div>
        <div className="w-2/3 h-full">
          <CardComponent
            title="Top Up Vs Claim"
            // subTitle="(Rp Mio)"
            type="combo"
            page="dashboard"
            widget="top-up-claim"
            paddingBottom={100}
            tooltipContent={
              <div>
                <p>This widget provides a summary of your deposit transaction activity for the current month.</p>
                <ul>
                  <li><b>Grey Bars (Top-Up):</b> The amount of balance you have been added on specific dates.</li>
                  <li><b>Blue Line (Claims):</b> Represents the daily usage of your balance.</li>
                  <li><b>Red Line (Forecast):</b> The estimated balance usage for the upcoming days based on previous usage history.</li>
                </ul>
              </div>
            }
          />
        </div>
      </div>

      <div className="flex gap-4 h-80 mb-4">
        <div className="w-1/3 h-full">
          <CardComponent
            title="Claim Response"
            type="combo"
            page="dashboard"
            widget="claim-response"
            tooltipContent={
              <div>
                <p>This chart helps you compare the total amount of reviewed claims with their rejection rates:</p>
                <ul>
                  <li><b>Blue Bars (Total Claims):</b> The total amount of claims submitted in that month.</li>
                  <li><b>Green Line (Partially Rejected):</b> The percentage of claims amount that were partially approved.</li>
                  <li><b>Grey Line (Fully Rejected):</b> The percentage of claims amount that were fully rejected.</li>
                </ul>
              </div>
            }
          />
        </div>
        <div className="w-1/3 h-full">
          <CardComponent
            title="Claim Expenses"
            type="combo"
            page="dashboard"
            widget="claim-expense"
            tooltipContent={
              <div>
                <p>This widget shows the performance and efficiency of your claim process each month.</p>
                <ul>
                  <li><b>Grey Line (Submitted):</b> Represents the percentage of claim charge amount that is still pending.</li>
                  <li><b>Green Line (Approved):</b> Represents the percentage of claim approved amount that has already been approved.</li>
                  <li><b>Blue Bars (Ratio):</b> hows the ratio of claim counts that have reached the approval stage compared to the total submitted claims for that month.</li>
                </ul>
              </div>
            }
          />
        </div>
        <div className="w-1/3 h-full">
          <CardComponent
            title="Average Claim Payout"
            type="combo"
            page="dashboard"
            widget="payout-or-claim"
            tooltipContent={
              <p>
                The average payment amount for each claim that has been successfully processed and approved on each month.
              </p>
            }
          />
        </div>
      </div>

      <div className="w-full h-96">
        <Card className="mb-5 h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-x-2">Claim Profile Breakdown (%)
              <TooltipInfo content={<p>
                Detailed profiles of all claims count submitted in the last 12 months, broken down into four main categories. Each chart shows the percentage for each category.
              </p>} />
            </CardTitle>
            <CardDescription>For Last 12 Months</CardDescription>
          </CardHeader>
          <CardContent className="w-full h-80">
            <div className="grid grid-cols-4 h-full">
              <WidgetWrapper
                title="Claim Type"
                page="dashboard"
                widget="claim-profile-type"
                margin={{ top: 20, right: 40, bottom: 40, left: 40 }}
                type="pie"
                // column={4}
              />

              <WidgetWrapper
                title="Diagnosis Status"
                page="dashboard"
                widget="claim-profile-status"
                margin={{ top: 20, right: 40, bottom: 40, left: 40 }}
                type="pie"
                // column={4}
              />

              <WidgetWrapper
                title="Claim Benefits"
                page="dashboard"
                widget="claim-profile-benefit"
                margin={{ top: 20, right: 40, bottom: 40, left: 40 }}
                type="pie"
                // column={4}
              />

              <WidgetWrapper
                title="Member Division"
                page="dashboard"
                widget="claim-profile-division"
                margin={{ top: 20, right: 40, bottom: 40, left: 40 }}
                type="pie"
                // column={4}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="w-full h-[420px] flex gap-4 mt-5">
        <div className="w-1/2">
          <CardComponent
            title="Top 10 Diagnoses"
            subTitle="For Last 12 Months"
            type="tags"
            page="dashboard"
            widget="top-diagnosis"
            tooltipContent={
              <p>
                The top 10 most common disease diagnoses in the last 12 months. The size of each diagnosis label represents how frequently it appears in the claim data.
              </p>
            }
          />
        </div>
        <div className="w-1/2">
          <CardComponent
            title="Top 10 Providers"
            subTitle="For Last 12 Months"
            type="table"
            page="dashboard"
            widget="top-ten-provider"
            tooltipContent={
              <p>
                The top 10 most frequently claimed hospitals in the last 12 months.
              </p>
            }
          />
        </div>
      </div>
    </>
  );
}

export default Page;
