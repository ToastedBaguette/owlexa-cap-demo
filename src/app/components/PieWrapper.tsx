import React from "react";
import PieChart from "@/app/components/PieChart";
import { cn, transformData } from "@/lib/utils";

interface Props {
  margin: any;
  title: string;
  data: any;
  widget: string;
  noData?: boolean;
}
function PieWrapper({ margin, title, data, widget, noData }: Props) {
  const dummyData = [
    {
      id: "Data",
      label: "Dat",
      value: 100,
    },
  ];
  return (
    <div
      className={cn(
        "w-full h-full flex justify-center items-center",
        noData ? "opacity-60 pointer-events-none" : "",
      )}
    >
      <div className="absolute text-center -mt-6">
        <h3 className="text-sm font-medium">{title}</h3>
      </div>
      <PieChart
        margin={margin}
        data={noData ? dummyData : transformData(widget, data)}
        noData={noData}
      />
    </div>
  );
}

export default PieWrapper;
