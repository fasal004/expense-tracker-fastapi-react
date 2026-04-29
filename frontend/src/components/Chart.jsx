import { useState } from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function Chart({ transactions }) {
  const [type, setType] = useState("expense");

  // ---------------- PIE CHART (CATEGORY) ----------------

  const categoryMap = {};

  transactions
    .filter((t) => t.type === type)
    .forEach((t) => {
      if (!categoryMap[t.category]) {
        categoryMap[t.category] = 0;
      }
      categoryMap[t.category] += t.amount;
    });

  const pieData = {
    labels: Object.keys(categoryMap),
    datasets: [
      {
        data: Object.values(categoryMap),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4CAF50",
          "#9966FF",
          "#FF9F40",
        ],
      },
    ],
  };

  // ---------------- BAR CHART (MONTHLY) ----------------

  const monthMap = {};

  transactions
    .filter((t) => t.type === type)
    .forEach((t) => {
      const month = new Date(t.date).toLocaleString("default", {
        month: "short",
      });

      if (!monthMap[month]) {
        monthMap[month] = 0;
      }
      monthMap[month] += t.amount;
    });

  const barData = {
    labels: Object.keys(monthMap),
    datasets: [
      {
        label: type === "expense" ? "Expenses" : "Income",
        data: Object.values(monthMap),
        backgroundColor: "#36A2EB",
      },
    ],
  };

  return (
    <div>
      <h3>Analytics</h3>

      {/* Toggle */}
      <div className="type-toggle">
        <button
          className={type === "expense" ? "active" : ""}
          onClick={() => setType("expense")}
        >
          Expense
        </button>

        <button
          className={type === "income" ? "active" : ""}
          onClick={() => setType("income")}
        >
          Income
        </button>
      </div>

      {/* Pie Chart */}
      <div style={{ maxWidth: "400px", margin: "20px auto" }}>
        <h4>By Category</h4>
        {Object.keys(categoryMap).length > 0 ? (
          <Pie data={pieData} />
        ) : (
          <p>No data available</p>
        )}
      </div>

      {/* Bar Chart */}
      <div style={{ maxWidth: "600px", margin: "20px auto" }}>
        <h4>Monthly Trend</h4>
        {Object.keys(monthMap).length > 0 ? (
          <Bar data={barData} />
        ) : (
          <p>No data available</p>
        )}
      </div>
    </div>
  );
}

export default Chart;