// src/pages/FormPage.jsx
import { useState } from "react";
import { db, storage, auth } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function FormPage() {
  const [form, setForm] = useState({
    title: "",
    type: "",
    description: "",
    date: "",
    certificate: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fileRef = ref(storage, `certificates/${form.certificate.name}`);
      await uploadBytes(fileRef, form.certificate);
      const certURL = await getDownloadURL(fileRef);

      await addDoc(collection(db, "events"), {
        ...form,
        certificateUrl: certURL,
        user: auth.currentUser.email,
        createdAt: Timestamp.now(),
      });

      alert("Event submitted successfully!");
      setForm({ title: "", type: "", description: "", date: "", certificate: null });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Submit Event/Workshop</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="title" placeholder="Event Title" className="input" value={form.title} onChange={handleChange} required />
        <input type="text" name="type" placeholder="Event Type (FDP, Seminar...)" className="input" value={form.type} onChange={handleChange} required />
        <input type="date" name="date" className="input" value={form.date} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" className="input" value={form.description} onChange={handleChange} />
        <input type="file" name="certificate" accept="image/*,application/pdf" className="input" onChange={handleChange} required />
        <button className="bg-blue-500 px-4 py-2 text-white rounded" type="submit">Submit</button>
      </form>
    </div>
  );
}
