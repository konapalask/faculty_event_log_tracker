// src/pages/EventTracker.jsx
const events = [
  { id: 1, name: "Dr. Smith", event: "AI Workshop", date: "2025-08-05" },
  { id: 2, name: "Dr. Jones", event: "IoT Seminar", date: "2025-08-03" },
];

export default function EventTracker() {
  return (
    <div className="bg-white p-6 shadow rounded-xl">
      <h2 className="text-2xl font-bold mb-4">📅 Event Tracker</h2>
      <table className="w-full text-left border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Faculty</th>
            <th className="p-2 border">Event</th>
            <th className="p-2 border">Date</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.id}>
              <td className="p-2 border">{e.name}</td>
              <td className="p-2 border">{e.event}</td>
              <td className="p-2 border">{e.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
