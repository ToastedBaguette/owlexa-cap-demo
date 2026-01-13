"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import SelectComponent from "@/app/components/Select";
import LineChart from "@/app/components/LineChart";
import { simulatorData } from "@/mocks/simulatorData";
import Image from "next/image";

function Page() {
  const options = [
    {
      label: "Natural Resource",
      value: "natural",
    },
    {
      label: "BFSI",
      value: "bfsi",
    },
    {
      label: "ICT",
      value: "ict",
    },
    {
      label: "Technology",
      value: "technology",
    },
    {
      label: "Manufaktur",
      value: "manufaktur",
    },
  ];

  return (
    <>
      <div className="flex w-full justify-between p-5">
        <div className="flex justify-between">
          <h1 className="text-lg font-semibold">Simulator</h1>
        </div>
      </div>
      <Card className="mb-5">
        <CardContent className="w-full py-5">
          <div className="flex gap-10">
            <div className="w-1/2">
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium">
                  Vertical Sector
                </div>
                <SelectComponent
                  options={options}
                  defaultValue="technology"
                  borderLess={false}
                />
              </div>

              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium">
                  Total Employee
                </div>
                <div className="w-[150px]">
                  <Input placeholder="250" className="text-right" />
                </div>
              </div>

              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium">
                  Ratio Member per Employee
                </div>
                <div className="w-[150px]">
                  <Input placeholder="3" className="text-right" />
                </div>
              </div>

              <h3 className="font-semibold mt-4 mb-2 text-sky-500">
                Demography Profile - Employee
              </h3>
              <h4 className="font-semibold text-sm mt-6 border-b border-b-gray-300 pb-2 mb-2">
                Age Group Composition
              </h4>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  &lt; 20 yrs
                </div>
                <div className="w-[150px]">
                  <Input placeholder="2%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  20 - 35 yrs
                </div>
                <div className="w-[150px]">
                  <Input placeholder="65%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  &gt; 35 yrs
                </div>
                <div className="w-[150px]">
                  <Input placeholder="33%" className="text-right" />
                </div>
              </div>
              <h4 className="font-semibold text-sm mt-6 border-b border-b-gray-300 pb-2 mb-2">
                Gender Composition
              </h4>
              <div className="flex py-2 justify-between items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Male
                </div>
                <div className="w-[150px]">
                  <Input placeholder="75%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Female
                </div>
                <div className="w-[150px]">
                  <Input placeholder="25%" className="text-right" />
                </div>
              </div>
              <h3 className="font-semibold mt-4 mb-2 text-sky-500">
                Employment Profile
              </h3>
              <h4 className="font-semibold text-sm mt-6 border-b border-b-gray-300 pb-2 mb-2">
                Join Date
              </h4>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  &lt; 1th
                </div>
                <div className="w-[150px]">
                  <Input placeholder="12%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  2-4th
                </div>
                <div className="w-[150px]">
                  <Input placeholder="37%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  &gt; 4th
                </div>
                <div className="w-[150px]">
                  <Input placeholder="51%" className="text-right" />
                </div>
              </div>
              <h4 className="font-semibold text-sm mt-6 border-b border-b-gray-300 pb-2 mb-2">
                Division Group
              </h4>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Operasional
                </div>
                <div className="w-[150px]">
                  <Input placeholder="40%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Sales & Marketing
                </div>
                <div className="w-[150px]">
                  <Input placeholder="25%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Support
                </div>
                <div className="w-[150px]">
                  <Input placeholder="33%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Top Management
                </div>
                <div className="w-[150px]">
                  <Input placeholder="2%" className="text-right" />
                </div>
              </div>
              <h4 className="font-semibold text-sm mt-6 border-b border-b-gray-300 pb-2 mb-2">
                Location Distribution
              </h4>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Jabotabek
                </div>
                <div className="w-[150px]">
                  <Input placeholder="70%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Bandung and the greater
                </div>
                <div className="w-[150px]">
                  <Input placeholder="10%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Semarang and the greater
                </div>
                <div className="w-[150px]">
                  <Input placeholder="7%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Yogyakarta and the greater
                </div>
                <div className="w-[150px]">
                  <Input placeholder="6%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Surabaya and the greater
                </div>
                <div className="w-[150px]">
                  <Input placeholder="4%" className="text-right" />
                </div>
              </div>
              <div className="flex justify-between py-2 items-center gap-5">
                <div className="w-[300px] text-sm font-medium pl-2 text-gray-600">
                  Other City in Java
                </div>
                <div className="w-[150px]">
                  <Input placeholder="3%" className="text-right" />
                </div>
              </div>
            </div>
            <div className="w-1/2">
              <div className="bg-sky-100 p-10 w-full rounded">
                <h3 className="font-semibold text-lg mb-2">
                  Estimated Claim Expenses per Year (Rp.)
                </h3>
                <div className="flex justify-between py-2 border-b border-b-sky-400">
                  <div>Inpatient</div>
                  <div>745,000,000</div>
                </div>
                <div className="flex justify-between py-2 border-b border-b-sky-400">
                  <div>Outpatient</div>
                  <div>400,000,000</div>
                </div>
                <div className="flex justify-between py-2">
                  <div className="font-semibold">Total</div>
                  <div className="font-semibold">1.145,000,000</div>
                </div>
                <div className="font-semibold text-red-600">
                  Standard Deviation : 15%
                </div>
              </div>
              <div className="w-full h-[400px] px-10 pt-10">
                <h2 className="font-semibold">Estimated Claim Distribution</h2>
                <Image
                  src={require("../../../../public/static-chart.png")}
                  alt=""
                />
                {/*<LineChart*/}
                {/*  data={simulatorData}*/}
                {/*  yScaleMin={0}*/}
                {/*  yScaleMax={160000000}*/}
                {/*  axisBottomString={true}*/}
                {/*  margin={{ top: 50, right: 40, bottom: 80, left: 40 }}*/}
                {/*/>*/}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

export default Page;
