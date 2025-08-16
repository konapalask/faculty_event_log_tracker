import { useState } from "react";

export default function EventForm() {
  const [formData, setFormData] = useState({
    eventName: "",
    department: "",
    domain: "",
    type: "",
    date: "",
    organizedBy: "",
    students: "",
    outcome: "",
    proof: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Event submitted! 🚀 (Save to DB in future step)");
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 max-w-2xl">
      <input type="text" name="eventName" placeholder="Event Name" onChange={handleChange} className="input" required />
      <input type="text" name="department" placeholder="Department" onChange={handleChange} className="input" required />
      <input type="text" name="domain" placeholder="Domain (AI, ML, Cybersecurity...)" onChange={handleChange} className="input" />
      <select name="type" onChange={handleChange} className="input" required>
        <option value="">Select Type</option>
        <option value="Seminar">Seminar</option>
        <option value="Guest Lecture">Guest Lecture</option>
        <option value="FDP">FDP</option>
        <option value="Hackathon">Hackathon</option>
      </select>
      <input type="date" name="date" onChange={handleChange} className="input" required />
      <input type="text" name="organizedBy" placeholder="Organized By" onChange={handleChange} className="input" />
      <input type="number" name="students" placeholder="No. of Students Participated" onChange={handleChange} className="input" />
      <input type="text" name="outcome" placeholder="Outcome (POC, Certs, etc.)" onChange={handleChange} className="input" />
      <label className="block">Upload Proof: <input type="file" name="proof" onChange={handleChange} /></label>
      <button type="submit" className="bg-green-700 text-white py-2 px-4 rounded hover:bg-green-900">
        Submit
      </button>
    </form>
  );
}
