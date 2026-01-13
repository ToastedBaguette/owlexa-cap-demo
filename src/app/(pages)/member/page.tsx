"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { configs } from "@/app/configs";
import SelectComponent from "@/app/components/Select";
import CardComponent from "@/app/components/CardComponent";
import WidgetWrapper from "@/app/components/WidgetWrapper";
import dayjs from "dayjs";
import { useQuery } from "@tanstack/react-query";
import queryService from "@/app/services/query";
import { TooltipInfo } from "@/components/ui/tooltip";

type MemberKeys = keyof typeof configs["keys"]

function Page() {
  const [selectedDate, setSelectedDate] = useState("");
  const [memberBy, setMemberBy] = useState<MemberKeys>("gender");

  const { data: monthOption, isLoading } = useQuery({
    queryKey: ["monthList"],
    queryFn: async () => {
      const months = await queryService.fetchAvailableMonth();
      const monthOption = (months?.data.data || []).map((month: string) => {
        return {
          label: dayjs(month).format("MMMM, YYYY"),
          value: dayjs(month).format("YYYYMM"),
        };
      })
        .filter(item => Number(item.value) <= Number(dayjs().subtract(1, "day").format("YYYYMM"))) // Delay H-2
      setSelectedDate(monthOption[0].value);
      return monthOption;
    },
  });

  const handleSelectDate = (value: string) => {
    setSelectedDate(value);
  };

  return (
    <>
      <div className="flex w-full justify-between p-5">
        <div className="flex justify-between">
          <h1 className="text-lg font-semibold">Member Analytics</h1>
        </div>

        <div className="flex gap-2">
          <SelectComponent
            options={monthOption ? monthOption : []}
            value={selectedDate}
            onSelect={handleSelectDate}
          />
        </div>
      </div>

      <div className="flex justify-between gap-4">
        <div className="w-1/4">
          <Card className="mb-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-x-2">Total Member
                <TooltipInfo content={<p>
                  Total number of active members in the selected month. A member is considered active if their status is effective and has not yet reached the expiration date.
                </p>} />
              </CardTitle>
              <CardDescription>For Selected Month</CardDescription>
            </CardHeader>
            <CardContent className="w-full h-64 flex justify-center items-center flex-col">
              {selectedDate !== "" && (
                <WidgetWrapper
                  title="Total Number"
                  page="member"
                  widget="total-member"
                  parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  type="number"
                />
              )}
            </CardContent>
          </Card>
        </div>

        <div className="w-3/4">
          <Card className="mb-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-x-2">Member Profile (%)
                <TooltipInfo content={<p>
                  Detailed profiles of all active members in the selected month, broken down into five main categories. Each chart shows the percentage for each category. The join date chart applies only to employees.
                </p>} />
              </CardTitle>
              <CardDescription>For Selected Month</CardDescription>
            </CardHeader>
            <CardContent className="w-full h-64">
              {selectedDate !== "" && (
                <div className="grid grid-cols-5 justify-center items-center w-full h-full">
                  <WidgetWrapper
                    title="Type"
                    page="member"
                    widget="current-member-type"
                    margin={{ top: 20, right: 20, bottom: 40, left: 20 }}
                    type="pie"
                    // column={5}
                    parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  />
                  <WidgetWrapper
                    title="Gender"
                    page="member"
                    widget="current-member-gender"
                    margin={{ top: 20, right: 20, bottom: 40, left: 20 }}
                    type="pie"
                    // column={5}
                    parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  />
                  <WidgetWrapper
                    title="Age"
                    page="member"
                    widget="current-member-age"
                    margin={{ top: 20, right: 20, bottom: 40, left: 20 }}
                    type="pie"
                    // column={5}
                    parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  />
                  <WidgetWrapper
                    title="Join Date"
                    page="member"
                    widget="current-member-join-date"
                    margin={{ top: 20, right: 20, bottom: 40, left: 20 }}
                    type="pie"
                    // column={5}
                    parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  />
                  <WidgetWrapper
                    title="Division"
                    page="member"
                    widget="current-member-division"
                    margin={{ top: 20, right: 20, bottom: 40, left: 20 }}
                    type="pie"
                    // column={5}
                    parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {selectedDate !== "" && (
        <>
          <CardComponent
            title="Member Performs Claim (Unique Person)"
            subTitle="Breakdown by Type Membership"
            type="bar"
            page="member"
            widget="member-platform-membership"
            height={96}
            keys={["Employee", "Dependent"]}
            parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
            tooltipContent={
              <>
                <p>
                  This widget shows the number of unique persons (members) who made at least one claim each month.
                </p>
                <p><b>Unique persons</b> means that if the same member submits multiple claims within a month, they are still counted as one person for that month.
                </p>
              </>}
          />

          <CardComponent
            title="Member Performs Claim (Unique Person)"
            subTitle="Breakdown by Demography"
            type="bar"
            page="member"
            widget="member-platform-demography"
            height={96}
            keys={configs.keys[memberBy]}
            parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}&demography=${memberBy}`}
            dimension={{
              options: configs.options.ageGender,
              defaultValue: "gender",
              value: memberBy,
            }}
            dimensionHandler={(value) => {
              setMemberBy(value as MemberKeys);
            }}
            tooltipContent={
              <>
                <p>
                  This widget shows the number of unique individuals (members) who made at least one claim each month.
                </p>
                <p><b>Unique persons</b> means that if the same member submits multiple claims within a month, they are still counted as one person for that month.
                </p>
              </>
            }
          />

          <CardComponent
            title="Member Performs Claim (Unique Person)"
            subTitle="Breakdown by Employee Join Date"
            type="bar"
            page="member"
            widget="member-platform-employee-profile"
            height={96}
            keys={configs.keys.joinDate}
            parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
            tooltipContent={
              <>
                <p>
                  This widget shows the number of unique individuals with Employee status who made at least one claim each month.
                </p>
                <p><b>Unique persons</b> means that if the same member submits multiple claims within a month, they are still counted as one person for that month.
                </p>
              </>
            }
          />
        </>
      )}

      <Card className="mb-5">
        <CardHeader>
          <CardTitle className="flex items-center gap-x-2">Profile Member Performs Claims (%)
            <TooltipInfo content={
              <>
                <p>
                  This widget provides detailed profiles of all unique persons who submitted claims in the last 12 months from the selected month.
                </p>
                <p><b>Unique persons</b> means that if the same member submits multiple claims within a month, they are still counted as one person for that month.
                </p>
              </>
            }
            />
          </CardTitle>
          <CardDescription>Over the 12 Months Prior to Selected Month</CardDescription>
        </CardHeader>
        <CardContent className="w-full h-[400px]">
          {selectedDate !== "" && (
            <div className="grid grid-cols-3 justify-between">
              <div className="h-96 w-full">
                <WidgetWrapper
                  title="Division"
                  page="member"
                  widget="profile-member-division"
                  type="pie"
                  parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                />
              </div>
              <div className="h-96 w-full">
                <WidgetWrapper
                  title="Join Date"
                  page="member"
                  widget="profile-member-join-date"
                  type="pie"
                  parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                />
              </div>
              <div className="h-96 w-full">
                <WidgetWrapper
                  title="Member Type"
                  page="member"
                  widget="profile-member-type"
                  type="pie"
                  parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="mb-5">
        <CardHeader>
          <CardTitle className="flex items-center gap-x-2">Ratio Unique Member Perform Claim (%)
            <TooltipInfo content={
              <>
                <p>
                  This widget shows the percentage of active members who made at least one claim in the selected month. This ratio is calculated by comparing the number of unique members who submitted claims to the total number of active members during that month.
                </p>
                <p>For example, if the value for 'Employee' is 8%, it means that 8% of all active employees submitted a claim.</p>
              </>
            }
            />
          </CardTitle>
          <CardDescription>For Selected Month</CardDescription>
        </CardHeader>
        <CardContent className="w-full h-96">
          {selectedDate !== "" && (
            <div className="flex justify-between">
              <div className="w-1/3 h-96 ">
                <WidgetWrapper
                  title="Division"
                  page="member"
                  type="bar"
                  widget="ratio-member-division"
                  parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  column={1}
                />
              </div>
              <div className="w-1/3 h-96 ">
                <WidgetWrapper
                  title="Join Date"
                  page="member"
                  type="bar"
                  widget="ratio-member-join-date"
                  parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  column={1}
                />
              </div>
              <div className="w-1/3 h-96 ">
                <WidgetWrapper
                  title="Member Type"
                  page="member"
                  type="bar"
                  widget="ratio-member-type"
                  parameter={`date=${dayjs(selectedDate).format("MM-YYYY")}`}
                  column={1}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}

export default Page;
