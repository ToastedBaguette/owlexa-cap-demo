import React from "react";
import { ResponsivePie } from "@nivo/pie";
import { configs } from "@/app/configs";

interface Props {
  data: any;
}
function PieComponent({ data }: Props) {
  const charData = data.labels.map((label: string, index: number) => {
    return {
      id: label,
      label: label,
      value: data.data_points[label],
    };
  });
  return (
    <>
      <h5 className="text-xs font-semibold text-center">{data.title}</h5>
      <ResponsivePie
        data={charData}
        margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        innerRadius={0.5}
        padAngle={0.7}
        theme={configs.chartTheme}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
        borderWidth={1}
        borderColor={{
          from: "color",
          modifiers: [["darker", 0.2]],
        }}
        valueFormat={(value) =>
          `${Number(value).toLocaleString("id-ID", {
            minimumFractionDigits: 0,
          })}`
        }
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor="#333333"
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: "color" }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{
          from: "color",
          modifiers: [["darker", 2]],
        }}
      />
    </>
  );
}

export default PieComponent;
