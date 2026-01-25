import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie, Bar, Line } from "react-chartjs-2"; // ✅ Line added
import "../styles/Analytics.css";

import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  LineElement,     // ✅ required for line chart
  PointElement,   // ✅ required for line chart
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const Analytics = () => {
  const [data, setData] = useState(null);
  const [weeklyData, setWeeklyData] = useState(null); // ✅ ADDED STATE

  const userId = JSON.parse(localStorage.getItem("user"))?._id;

useEffect(() => {
  async function loadAnalytics() {
    try {
      const analyticsRes = await axios.get(
        `http://localhost:5000/api/analytics/${userId}`
      );
      setData(analyticsRes.data);

      const weeklyRes = await axios.get(
        `http://localhost:5000/api/analytics/weekly/${userId}`
      );
      setWeeklyData(weeklyRes.data.weeklyData);
    } catch (err) {
      console.error("Analytics error:", err);
    }
  }

  loadAnalytics();
}, [userId]);




  if (!data) return <p className="loading">Loading analytics...</p>;

  return (
    <div className="analytics-wrapper">

      <h2 className="analytics-title">Expense Analytics</h2>

      <div className="summary-box">
        <h3>Total Spent: ₹{data.totalSpent}</h3>
      </div>

      <div className="charts-container">

        {/* Pie Chart */}
        <div className="chart-card">
          <h3>Category Breakdown</h3>
          <Pie
            data={{
              labels: Object.keys(data.categoryData),
              datasets: [
                {
                  data: Object.values(data.categoryData),
                  backgroundColor: [
                    "#3b82f6", "#10b981", "#f43f5e", "#f59e0b", "#6366f1"
                  ],
                },
              ],
            }}
          />
        </div>

        {/* Bar Chart */}
        <div className="chart-card">
          <h3>Month-wise Expense</h3>
          <Bar
            data={{
              labels: Object.keys(data.monthData),
              datasets: [
                {
                  data: Object.values(data.monthData),
                  backgroundColor: "#06b6d4",
                },
              ],
            }}
          />
        </div>

        {/* ✅ Weekly Line Chart */}
        {weeklyData && (
          <div className="chart-card">
            <h3>Weekly Expense Trend</h3>
            <Line
              data={{
                labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
                datasets: [
                  {
                    label: "Weekly Expenses (₹)",
                    data: Object.values(weeklyData),
                    borderColor: "#8b5cf6",
                    tension: 0.4,
                    fill: false,
                  },
                ],
              }}
            />
          </div>
        )}

      </div>
    </div>
  );
};

export default Analytics;
