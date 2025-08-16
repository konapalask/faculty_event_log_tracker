import { useState } from "react";

export default function FacultyForm() {
  const [formData, setFormData] = useState({
    facultyName: "",
    programName: "",
    type: "",
    date: "",
    organizer: "",
    domain: "",
    certificate: null,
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
    alert("Form submitted! 🚀 (Save to DB in future step)");
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 max-w-2xl">
      <input type="text" name="facultyName" placeholder="Faculty Name" onChange={handleChange} className="input" required />
      <input type="text" name="programName" placeholder="Program Name" onChange={handleChange} className="input" required />
      <select name="type" onChange={handleChange} className="input" required>
        <option value="">Select Type</option>
        <option value="FDP">FDP</option>
        <option value="Workshop">Workshop</option>
        <option value="Conference">Conference</option>
        <option value="Seminar">Seminar</option>
      </select>
      <input type="date" name="date" onChange={handleChange} className="input" required />
      <input type="text" name="organizer" placeholder="Organizer" onChange={handleChange} className="input" />
      <input type="text" name="domain" placeholder="Domain (AI, ML...)" onChange={handleChange} className="input" />
      <label className="block">Certificate: <input type="file" name="certificate" onChange={handleChange} /></label>
      <label className="block">Other Proof: <input type="file" name="proof" onChange={handleChange} /></label>
      <button type="submit" className="bg-blue-700 text-white py-2 px-4 rounded hover:bg-blue-900">
        Submit
      </button>
    </form>
  );
}
