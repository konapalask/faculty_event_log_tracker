// src/pages/FacultyLog.jsx
import { useState } from "react";

export default function FacultyLog() {
  const [form, setForm] = useState({
    name: "",
    department: "",
    event: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Submitted successfully!");
    console.log(form);
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 shadow rounded-xl">
      <h2 className="text-2xl font-bold mb-6">📝 Faculty Event Log</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Faculty Name"
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="event"
          value={form.event}
          onChange={handleChange}
          placeholder="Event Title"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
