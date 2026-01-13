import React from "react";
import BarVisualization from "@/app/components/BarVisualization";
import LineVisualization from "@/app/components/LineVisualization";
import PieComponent from "@/app/components/PieComponent";

interface Props {
  data: any;
}
function Visualization({ data }: Props) {
  return (
    <>
      {data?.chart_type && (
        <div className="w-full h-[200px] my-8">
          {data?.chart_type === "Bar Chart" && (
            <BarVisualization data={data.chart_json} />
          )}
          {data?.chart_type === "Line Chart" && (
            <LineVisualization data={data.chart_json} />
          )}
          {data?.chart_type === "Pie Chart" && (
            <PieComponent data={data.chart_json} />
          )}
        </div>
      )}
    </>
  );
}

export default Visualization;
