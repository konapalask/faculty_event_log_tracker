// src/pages/EventsList.jsx
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function EventsList() {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    const snapshot = await getDocs(collection(db, "events"));
    setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">All Events/Workshops</h2>
      <div className="grid gap-4">
        {events.map(event => (
          <div key={event.id} className="border p-4 rounded bg-white shadow">
            <h3 className="font-semibold text-lg">{event.title}</h3>
            <p>{event.description}</p>
            <p><strong>Type:</strong> {event.type}</p>
            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Submitted by:</strong> {event.user}</p>
            <a href={event.certificateUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">View Certificate</a>
          </div>
        ))}
      </div>
    </div>
  );
}
