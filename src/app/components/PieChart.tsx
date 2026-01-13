import React from "react";
import { ResponsivePie } from "@nivo/pie";
import { configs } from "@/app/configs";

interface Props {
  margin?: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  data: any[];
  enableArcLinkLabels?: boolean;
  enableArcLabels?: boolean;
  noData?: boolean;
}
function PieChart({
  data,
  enableArcLinkLabels = false,
  enableArcLabels = true,
  margin = { top: 30, right: 30, bottom: 50, left: 30 },
  noData,
}: Props) {
  return (
    <ResponsivePie
      data={data}
      margin={margin}
      innerRadius={0.65}
      padAngle={0.7}
      cornerRadius={0}
      activeOuterRadiusOffset={8}
      colors={noData ? "#EFEFEF" : configs.charColor}
      borderWidth={1}
      borderColor={{
        from: "color",
        modifiers: [["darker", 0.2]],
      }}
      theme={configs.chartTheme}
      valueFormat={(value) =>
        `${Number(value).toLocaleString("id-ID", {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        })}`
      }
      enableArcLabels={enableArcLabels}
      enableArcLinkLabels={enableArcLinkLabels}
      arcLinkLabelsSkipAngle={10}
      arcLinkLabelsTextColor="#333333"
      arcLinkLabelsThickness={2}
      arcLinkLabelsColor={{ from: "color" }}
      arcLabelsSkipAngle={10}
      arcLabelsTextColor={{
        from: "color",
        modifiers: [["brighter", 2]],
      }}
    />
  );
}

export default PieChart;
