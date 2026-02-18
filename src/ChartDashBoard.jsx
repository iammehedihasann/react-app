import React, { useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

import {
  Bar,
  Line,
  Pie,
  Doughnut,
  Bubble,
  PolarArea,
  Radar,
  Scatter,
} from "react-chartjs-2";

export default function ChartsDashboard() {
  const [selectedChart, setSelectedChart] = useState("bar");

  const labels = useMemo(
    () => [
      "Mango",
      "Jackfruit",
      "Banana",
      "Guava",
      "Pineapple",
      "Watermelon",
      "Litchi",
      "Boroi",
      "Papaya",
      "Jambura",
    ],
    [],
  );
  const values = useMemo(
    () => [187, 102, 406, 266, 150, 198, 230, 300, 140, 350],
    [],
  );

  const scatterData = {
    datasets: [
      {
        label: "Scatter Points",
        data: [
          { x: 5, y: 10 },
          { x: 10, y: 7 },
          { x: 15, y: 15 },
          { x: 20, y: 12 },
        ],
        backgroundColor: ["rgb(255, 144, 14)"],
      },
    ],
  };

  const bubbleData = {
    datasets: [
      {
        label: "Bubble Points",
        data: [
          { x: 5, y: 10, r: 8 },
          { x: 10, y: 7, r: 12 },
          { x: 15, y: 15, r: 6 },
          { x: 20, y: 12, r: 10 },
        ],
        backgroundColor: [
          "rgb(255, 99, 132)",
          "rgb(35, 112, 28)",
          "rgb(255, 144, 14)",
        ],
      },
    ],
  };
  const commonData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: "Weekly Users",
          data: values,
          borderWidth: 2,
          backgroundColor: [
            "rgb(255, 159, 64)", // Mango
            "rgb(139, 195, 74)", // Jackfruit
            "rgb(255, 235, 59)", // Banana
            "rgb(76, 175, 80)", // Guava
            "rgb(255, 193, 7)", // Pineapple
            "rgb(231, 76, 60)", // Watermelon
            "rgb(215, 38, 61)", // Litchi
            "rgb(164, 196, 0)", // Boroi
            "rgb(250, 179, 0)", // Papaya
            "rgb(165, 186, 100)",
          ],
        },
      ],
    }),
    [labels, values],
  );

  const dataMap = {
    bar: commonData,
    line: commonData,
    pie: commonData,
    doughnut: commonData,
    polarArea: commonData,
    radar: commonData,
    scatter: scatterData,
    bubble: bubbleData,
  };

  const chartMap = useMemo(
    () => ({
      bar: Bar,
      line: Line,
      pie: Pie,
      doughnut: Doughnut,
      bubble: Bubble,
      polarArea: PolarArea,
      radar: Radar,
      scatter: Scatter,
    }),
    [],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true },
        tooltip: { enabled: true },
      },
    }),
    [],
  );

  const xyOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true },
      tooltip: { enabled: true },
    },
    scales: {
      x: { type: "linear", position: "bottom" },
      y: { type: "linear" },
    },
  };

  const optionsMap = {
    bar: options,
    line: options,
    pie: options,
    doughnut: options,
    polarArea: options,
    radar: options,
    scatter: xyOptions,
    bubble: xyOptions,
  };

  const SelectedChartComponent = chartMap[selectedChart] ?? Bar;
  const selectedData = dataMap[selectedChart] ?? commonData;
  const selectedOptions = optionsMap[selectedChart] ?? options;

  return (
    <div className=" max-h-screen min-h-screen bg-gray-50 p-4 md:p-8">
      <h1 className=" text-center dark:text-sky-800 text-4xl mb-10 ">
        Types of Chart From<br></br>
        <span className="text-blue-600"> Chart.js</span>
      </h1>
      <div className="mx-auto max-w-6xl space-y-6 ">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="w-full md:flex-1 text-3xl font-semibold text-gray-900 text-center md:text-left">
            Charts Dashboard
          </h1>
          <div className="flex items-center gap-2 justify-center md:justify-end">
            <label className="text-sm text-gray-700 uppercase">
              Select Chart:
            </label>
            <select
              value={selectedChart}
              onChange={(e) => setSelectedChart(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring bg-green-400 uppercase"
            >
              <option value="bar">Bar</option>
              <option value="line">Line</option>
              <option value="pie">Pie</option>
              <option value="doughnut">Doughnut</option>
              <option value="bubble">Bubble</option>
              <option value="polarArea">PolarArea</option>
              <option value="radar">Radar</option>
              <option value="scatter">Scatter</option>
            </select>
          </div>
        </div>
        <div className="w-full h-full flex justify-center px-4">
          <div className="w-full max-w-4xl rounded-2xl bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-medium text-gray-800 uppercase bg-pink-300 rounded p-1 text-center">
                Selected Chart
              </h2>
              <span className="text-xs text-white uppercase bg-green-500 rounded p-1">
                {selectedChart}
              </span>
            </div>

            <div className="h-64 md:h-72 w-full">
              <SelectedChartComponent
                data={selectedData}
                options={selectedOptions}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
