import React from "react";
import { ResponsiveLine } from "@nivo/line";
import { configs } from "@/app/configs";
import dayjs from "dayjs";

interface Props {
  data: any;
  yScaleMin?: number | "auto";
  yScaleMax?: number | "auto";
  axisBottomString?: boolean;
  margin?: any;
  metric?: string;
}

function LineChart({
  data,
  yScaleMin = "auto",
  yScaleMax = "auto",
  axisBottomString = false,
  margin = { top: 50, right: 0, bottom: 80, left: 60 },
  metric,
}: Props) {
  const xAxisValues = data.lineData[0]?.data?.map((val) => val.x);
  let legendSkip = Math.round((data.lineData[0]?.data?.length / 30) * 2);

  const DashedSolidLine = ({ series, lineGenerator, xScale, yScale }) => {
    return series.map(({ id, data, color }, index) => (
      <path
        key={id}
        d={lineGenerator(
          data.map((d) => ({
            x: xScale(d.data.x),
            y: yScale(d.data.y),
          })),
        )}
        fill="none"
        stroke={color}
        style={{
          strokeDasharray: "3, 6",
          strokeWidth: 3,
        }}
      />
    ));
  };

  return (
    <ResponsiveLine
      data={data.lineData}
      margin={margin}
      xScale={{ type: "point" }}
      yScale={{
        type: "linear",
        min: yScaleMin,
        max: yScaleMax,
        stacked: true,
        reverse: false,
      }}
      enableSlices="x"
      yFormat=" >-.2f"
      curve="natural"
      axisTop={null}
      axisRight={null}
      theme={configs.chartTheme}
      axisBottom={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legendOffset: 36,
        legendPosition: "middle",
        truncateTickAt: 0,
        format: (value) =>
          axisBottomString ? value : dayjs(value).format("MMM YY"),
        tickValues: axisBottomString
          ? xAxisValues
          : xAxisValues?.filter((index) => index % legendSkip === 0),
      }}
      axisLeft={{
        tickValues: 5,
        format: function (value) {
          function nFormatter(num: number, digits: number) {
            const lookup = [
              { value: 1, symbol: "" },
              { value: 1e3, symbol: "k" },
              { value: 1e6, symbol: "M" },
              { value: 1e9, symbol: "B" },
            ];
            const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
            var item = lookup
              .slice()
              .reverse()
              .find(function (item) {
                return num >= item.value;
              });
            return item
              ? (num / item.value).toFixed(digits).replace(rx, "$1") +
                  item.symbol
              : "0";
          }
          return nFormatter(value, 1);
        },
      }}
      colors={["#F26D5B"]}
      enableGridX={false}
      pointSize={5}
      pointColor="#F26D5B"
      pointBorderWidth={2}
      pointBorderColor="#F26D5B"
      pointLabelYOffset={-12}
      useMesh={true}
      layers={[
        "grid",
        "markers",
        "axes",
        "areas",
        "crosshair",

        "slices",
        "points",
        "mesh",
        "legends",
        DashedSolidLine,
      ]}
      legends={[
        {
          anchor: "bottom-right",
          direction: "column",
          justify: false,
          translateX: 100,
          translateY: 0,
          itemsSpacing: 0,
          itemDirection: "left-to-right",
          itemWidth: 80,
          itemHeight: 20,
          itemOpacity: 0.75,
          symbolSize: 12,
          symbolShape: "circle",
          symbolBorderColor: "rgba(0, 0, 0, .5)",
          effects: [
            {
              on: "hover",
              style: {
                itemBackground: "rgba(0, 0, 0, .03)",
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
      sliceTooltip={({ slice }) => {
        return (
          <div className="bg-white p-2 flex flex-col text-xs border border-gray-200 rounded">
            <strong>{dayjs(slice.points[0].data.x).format("MMM YYYY")}</strong>
            <div className="text-xs">
              {metric === "expenses" ? "Expenses" : "Transaction"} :{" "}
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
  );
}

export default LineChart;
