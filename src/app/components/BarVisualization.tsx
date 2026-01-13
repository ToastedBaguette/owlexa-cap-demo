import React from "react";
import { ResponsiveBar } from "@nivo/bar";
import { configs } from "@/app/configs";
import { nFormatter } from "@/lib/utils";

interface Props {
  data: any;
}
function BarVisualization({ data }: Props) {
  let chartData = data.x_axis_label_items.map(
    (label: string, index: number) => {
      return {
        label: label,
        value: data.data_points[index],
      };
    },
  );

  // Find the maximum value
  const maxValue = Math.max(...data.data_points);

  return (
    <>
      <h5 className="text-xs font-semibold text-center">{data.title}</h5>
      <ResponsiveBar
        data={chartData ? chartData : []}
        keys={["value"]}
        indexBy="label"
        margin={{ top: 20, right: 10, bottom: 40, left: 50 }}
        padding={0.3}
        valueScale={{ type: "linear" }}
        indexScale={{ type: "band", round: true }}
        colors={({ data }) => (data.value === maxValue ? "#ff964f" : "#4b94ce")} // Custom color function
        theme={configs.chartTheme}
        borderRadius={5} // Adjust the bar corner radius
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          //legend: data.x_axis_label_title,
          tickRotation: data.x_axis_label_items.some(
            (label: string) => label.length > 10,
          )
            ? 15
            : 0, // Adjust tickRotation based on label length

          legendPosition: "middle",
          legendOffset: 32,
          truncateTickAt: 0,
        }}
        axisLeft={{
          tickValues: 5,
          tickSize: 5,
          tickPadding: 5,
          //legend: data.y_axis_label_title,
          legendPosition: "middle",
          legendOffset: -40,
          truncateTickAt: 0,
          format: function (value) {
            return nFormatter(value, 1);
          },
        }}
        valueFormat={(value) =>
          `${Number(value).toLocaleString("id-ID", {
            minimumFractionDigits: 0,
          })}`
        }
        labelSkipWidth={12}
        labelSkipHeight={12}
        labelTextColor="#FFFFFF"
        legends={[
          {
            dataFrom: "keys",
            anchor: "bottom-right",
            direction: "column",
            justify: false,
            translateX: 120,
            translateY: 0,
            itemsSpacing: 2,
            itemWidth: 100,
            itemHeight: 20,
            itemDirection: "left-to-right",
            itemOpacity: 0.85,
            symbolSize: 20,
            effects: [
              {
                on: "hover",
                style: {
                  itemOpacity: 1,
                },
              },
            ],
          },
        ]}
        tooltip={({ id, value, color }) => {
          return (
            <div className="bg-white p-2 flex justify-center items-center text-xs border border-gray-200 rounded">
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: color,
                  marginRight: "8px",
                  marginBottom: "4px",
                  marginTop: "4px",
                }}
              ></div>
              <span>
                {data.y_axis_label_title} :{" "}
                <strong>{`${Number(value).toLocaleString("id-ID", {
                  minimumFractionDigits: 0,
                })}`}</strong>
              </span>
            </div>
          );
        }}
      />
    </>
  );
}

export default BarVisualization;
