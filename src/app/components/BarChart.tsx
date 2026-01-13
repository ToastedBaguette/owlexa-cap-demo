"use client";
import React from "react";
import { ResponsiveBar } from "@nivo/bar";
import { configs } from "@/app/configs";
import { nFormatter } from "@/lib/utils";

interface Props {
  data: any[];
  keys: string[] | any[] | undefined;
  indexBy?: string;
  showLegend?: boolean;
  grouped?: boolean;
  margin?: any;
  horizontal?: boolean;
  enableGridY?: boolean
  barColors?: string[];
  isCustomLabel?: boolean
  alignLeftLabel?: boolean
}
function BarChart({
  data = [],
  keys,
  showLegend = true,
  indexBy = "date",
  grouped,
  margin = { top: 50, right: showLegend ? 130 : 20, bottom: 50, left: 60 },
  horizontal,
  enableGridY = true,
  barColors = configs.barColor,
  isCustomLabel = false,
  alignLeftLabel = false
}: Props) {
  const rotationLabel = data?.length > 15;
  return (
    <ResponsiveBar
      data={data}
      keys={keys}
      indexBy={indexBy}
      margin={margin}
      padding={0.3}
      valueScale={{ type: "linear" }}
      indexScale={{ type: "band", round: true }}
      colors={barColors}
      borderWidth={1}
      borderColor="white"
      theme={configs.chartTheme}
      axisTop={null}
      axisRight={null}
      axisBottom={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: rotationLabel ? 30 : 0,
        legendPosition: "middle",
        legendOffset: 32,
        truncateTickAt: 0,
      }}
      axisLeft={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legendPosition: "middle",
        legendOffset: -40,
        format: function (value) {
          return horizontal ? value : nFormatter(value, 1);
        },
        renderTick: tick => (
          alignLeftLabel ? <g transform={`translate(0,${tick.y})`}>
            <title>{tick.value}</title>
            <text
              x={-80}
              textAnchor={"start"}
              style={{ fontSize: 12 }}
            >
              {tick.value.length > 10 ? `${tick.value.substring(0, 10)}...` : tick.value}
            </text>
          </g> : <g transform={`translate(${tick.x},${tick.y})`}>
            <title>{tick.value}</title>
            <text
              x={-10}
              textAnchor={"end"}
              style={{ fontSize: 12 }}
            >
              {horizontal ? tick.value : nFormatter(tick.value, 1)}
            </text>
          </g>
        )
      }}
      valueFormat={(value) =>
        `${Number(value).toLocaleString("id-ID", {
          minimumFractionDigits: 0,
        })}`
      }
      enableLabel={false}
      labelSkipWidth={12}
      labelSkipHeight={12}
      labelTextColor={{
        from: "color",
        modifiers: [["brighter", 1.6]],
      }}
      enableGridY={enableGridY}
      innerPadding={grouped ? 4 : 0}
      groupMode={grouped ? "grouped" : undefined}
      layout={!!horizontal ? "horizontal" : "vertical"}
      legends={
        showLegend
          ? [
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
          ]
          : []
      }
      role="application"
      barAriaLabel={(e) =>
        e.id + ": " + e.formattedValue + " in country: " + e.indexValue
      }
      tooltip={({ id, value, color, data }) => {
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
              {isCustomLabel ? data[`${id}Key`] : id} :{" "}
              <strong>{`${Number(value).toLocaleString("id-ID", {
                minimumFractionDigits: 0,
              })}`}</strong>
            </span>
          </div>
        );
      }}
    />
  );
}

export default BarChart;
