import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";

ChartJS.register(ArcElement, Tooltip);

const CircleScoreChart = ({ score }) => {
  const data = {
    labels: ["Match Score", "Remaining"],
    datasets: [
      {
        data: [score, 100 - score],
        backgroundColor: ["#0b5cff", "#e5e7eb"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "70%", // donut thickness
    plugins: {
      tooltip: { enabled: false },
    },
  };

  return (
    <div style={{ width: "180px", margin: "auto", position: "relative" }}>
      <Doughnut data={data} options={options} />

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "22px",
          fontWeight: "bold",
          color: "#0b5cff",
        }}
      >
        {score}%
      </div>
    </div>
  );
};

export default CircleScoreChart;
