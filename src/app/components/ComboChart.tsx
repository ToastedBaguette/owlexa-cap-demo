import {
  BarController,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";

ChartJS.register(
  LinearScale,
  CategoryScale,
  BarElement,
  PointElement,
  LineElement,
  Legend,
  LineController,
  BarController,
  ChartDataLabels,
  Tooltip,
);

interface Props {
  hideXAxis?: boolean;
  hideYAxis?: boolean;
  paddingBottom?: number;
  data: any;
  hideLegend?: boolean;
  hideLabel?: boolean;
  limitLabel?: number;
  horizontal?: boolean;
}

function ComboChart({
  hideXAxis = false,
  hideYAxis = true,
  paddingBottom = 70,
  data,
  hideLegend = true,
  hideLabel = true,
  limitLabel,
  horizontal = false,
}: Props) {
  return (
    <Chart
      type="bar"
      data={data}
      options={{
        indexAxis: horizontal ? "y" : "x",
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false,
        },
        plugins: {
          tooltip: {
            titleColor: "#515151",
            borderColor: "#CCCCCC",
            borderWidth: 1,
            bodyColor: "#515151",
            boxPadding: 8,
            backgroundColor: "#FFFFFF",
          },
          legend: {
            display: hideLegend,
            position: "bottom",
            align: "center",
            labels: {
              usePointStyle: true,
              padding: 12,
            },
          },
          datalabels: {
            display: !hideLabel,
            anchor: "end",
            color: "#325fa6",
            align: "top",
            font: {
              weight: "normal",
              size: 11,
            },
          },
        },
        layout: {
          padding: {
            left: 0,
            right: 0,
            top: 0,
            bottom: paddingBottom,
          },
        },
        scales: {
          x: {
            display: !hideXAxis,
            grid: {
              display: false,
            },
            ticks: {
              callback(tickValue) {
                const label = this.getLabelForValue(tickValue as number);
                return limitLabel && label.length > limitLabel
                  ? `${label.slice(0, limitLabel)}...`
                  : label;
              },
            },
          },
          y: {
            ticks: {
              stepSize: 5,
            },
            display: !hideYAxis,
            grid: {
              display: false,
            },
          },
        },
      }}
    />
  );
}

export default ComboChart;
