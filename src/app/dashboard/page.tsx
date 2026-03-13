"use client";

import { useEffect, useState } from "react";

interface Case {
  _id: string;
  trackingId: string;
  department: string;
  status: string;
}

export default function Dashboard() {
  const [cases, setCases] = useState<Case[]>([]);

  // Fetch cases from backend
  const fetchCases = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cases");
      const data = await res.json();
      setCases(data);
    } catch (error) {
      console.error("Error fetching cases:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCases();
  }, []);

  // Update case status
  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/cases/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        fetchCases(); // refresh cases
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">NeoConnect Dashboard</h1>

      <table className="w-full border border-gray-600 text-left">
        <thead className="bg-gray-800">
          <tr>
            <th className="p-3">Tracking ID</th>
            <th className="p-3">Department</th>
            <th className="p-3">Status</th>
            <th className="p-3">Update Status</th>
          </tr>
        </thead>

        <tbody>
          {cases.map((c) => (
            <tr key={c._id} className="border-t border-gray-700">
              <td className="p-3">{c.trackingId}</td>
              <td className="p-3">{c.department}</td>
              <td className="p-3">{c.status}</td>

              <td className="p-3">
                <select
                  className="bg-gray-900 border border-gray-700 p-2"
                  value={c.status}
                  onChange={(e) => updateStatus(c._id, e.target.value)}
                >
                  <option value="New">New</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Pending">Pending</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Escalated">Escalated</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
