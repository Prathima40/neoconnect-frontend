"use client";
import { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
);

interface Case {
  id: string;
  department: string;
  status: string;
  // Add other fields if needed
}

export default function Analytics() {
  const [cases, setCases] = useState<Case[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/cases")
      .then((res) => res.json())
      .then((data) => setCases(data));
  }, []);

  const deptCount: { [key: string]: number } = {};
  const statusCount: { [key: string]: number } = {};

  cases.forEach((c) => {
    deptCount[c.department] = (deptCount[c.department] || 0) + 1;
    statusCount[c.status] = (statusCount[c.status] || 0) + 1;
  });

  const deptLabels = Object.keys(deptCount);
  const deptData = Object.values(deptCount);

  const statusLabels = Object.keys(statusCount);
  const statusData = Object.values(statusCount);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Analytics</h1>

      <h2>Cases per Department</h2>
      <Bar
        data={{
          labels: deptLabels,
          datasets: [
            {
              label: "Cases",
              data: deptData,
              backgroundColor: "rgba(54, 162, 235, 0.6)",
            },
          ],
        }}
      />

      <h2>Cases per Status</h2>
      <Pie
        data={{
          labels: statusLabels,
          datasets: [
            {
              label: "Cases",
              data: statusData,
              backgroundColor: [
                "rgba(255, 99, 132, 0.6)",
                "rgba(54, 162, 235, 0.6)",
                "rgba(255, 205, 86, 0.6)",
              ],
            },
          ],
        }}
      />

      <h2>Hotspot Departments</h2>
      <ul>
        {deptLabels
          .sort((a, b) => deptCount[b] - deptCount[a])
          .map((dept) => (
            <li key={dept}>
              {dept} → {deptCount[dept]} cases
            </li>
          ))}
      </ul>
    </div>
  );
}
