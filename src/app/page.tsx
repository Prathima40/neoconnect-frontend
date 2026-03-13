"use client";
import { useEffect, useState } from "react";

interface Case {
  _id: string;
  trackingId: string;
  department: string;
  status: string;
  // Add other fields if needed
}

export default function Home() {
  const [cases, setCases] = useState<Case[]>([]);

  const fetchCases = () => {
    fetch("http://localhost:5000/api/cases")
      .then((res) => res.json())
      .then((data) => setCases(data));
  };

  useEffect(() => {
    fetchCases();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    const res = await fetch(`http://localhost:5000/api/cases/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      fetchCases(); // Refetch to update UI
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>NeoConnect Dashboard</h1>

      <h2>Cases</h2>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Tracking ID</th>
            <th>Department</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>

        <tbody>
          {cases.map((c: Case) => (
            <tr key={c._id}>
              <td>{c.trackingId}</td>
              <td>{c.department}</td>
              <td>{c.status}</td>
              <td>
                <select
                  value={c.status}
                  onChange={(e) => updateStatus(c._id, e.target.value)}
                >
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Pending">Pending</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
