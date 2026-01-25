import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { getWeeklyExpenses } from "../api/expenseAPI";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const WeeklyExpenseChart = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await getWeeklyExpenses();
      const data = res.data.weeklyData;

      setChartData({
        labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        datasets: [
          {
            label: "Weekly Expenses (₹)",
            data: Object.values(data),
            tension: 0.4,
            fill: false
          }
        ]
      });
    }

    fetchData();
  }, []);

  if (!chartData) return <p>Loading weekly expenses...</p>;

  return (
    <div className="chart-box">
      <h3>Weekly Expense Trend</h3>
      <Line data={chartData} />
    </div>
  );
};

export default WeeklyExpenseChart;
