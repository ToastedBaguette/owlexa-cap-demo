import React from "react";
import { ResponsiveLine } from "@nivo/line";
import { configs } from "@/app/configs";

interface Props {
  data: any;
}

function LineVisualization({ data }: Props) {
  const chartData = [
    {
      id: "japan",
      color: "hsl(313, 70%, 50%)",
      data: data.x_axis_label_items.map((label: string, index: number) => {
        return {
          x: label,
          y: data.data_points[index],
        };
      }),
    },
  ];
  return (
    <>
      <h5 className="text-xs font-semibold text-center">{data.title}</h5>
      <ResponsiveLine
        data={chartData}
        margin={{ top: 20, right: 20, bottom: 40, left: 50 }}
        theme={configs.chartTheme}
        xScale={{ type: "point" }}
        yScale={{
          type: "linear",
          min: "auto",
          max: "auto",
          stacked: true,
          reverse: false,
        }}
        curve="monotoneX"
        yFormat=" >-.2f"
        enableGridY={false}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          //legend: data.x_axis_label_title,
          legendOffset: 36,
          legendPosition: "middle",
          truncateTickAt: 0,
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          //legend: data.y_axis_label_title,
          legendOffset: -40,
          legendPosition: "middle",
          truncateTickAt: 0,
        }}
        pointSize={8}
        colors={["#4b94ce"]}
        pointColor={["#FFFFFF"]}
        pointBorderWidth={3}
        pointBorderColor={["#4b94ce"]}
        pointLabel="data.yFormatted"
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        enableSlices="x"
        sliceTooltip={({ slice }) => {
          return (
            <div className="bg-white p-2 flex flex-col text-xs border border-gray-200 rounded">
              <strong>{String(slice.points[0].data.x)}</strong>
              <div className="text-xs">
                {data.x_axis_label_title} :{" "}
                <strong>
                  {`${Number(slice.points[0].data.y).toLocaleString("id-ID", {
                    minimumFractionDigits: 0,
                  })}`}
                </strong>
              </div>
            </div>
          );
        }}
      />
    </>
  );
}

export default LineVisualization;
