"use client";
import { useState } from "react";

export default function Submit() {
  const [category, setCategory] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [severity, setSeverity] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("category", category);
    formData.append("department", department);
    formData.append("location", location);
    formData.append("severity", severity);
    formData.append("anonymous", anonymous.toString());
    if (file) formData.append("file", file);

    const res = await fetch("http://localhost:5000/api/cases", {
      method: "POST",
      body: formData,
    });
    if (res.ok) {
      const data = await res.json();
      alert(`Case submitted! Tracking ID: ${data.trackingId}`);
      setCategory("");
      setDepartment("");
      setLocation("");
      setSeverity("");
      setAnonymous(false);
      setFile(null);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Submit Complaint</h1>
      <form onSubmit={handleSubmit}>
        <label>Category:</label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <br />
        <label>Department:</label>
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />
        <br />
        <label>Location:</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <br />
        <label>Severity:</label>
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          required
        >
          <option value="">Select</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <br />
        <label>
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
          />
          Anonymous
        </label>
        <br />
        <label>File:</label>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
