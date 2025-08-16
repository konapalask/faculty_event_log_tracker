// src/pages/EventsPage.jsx
import { useState } from "react";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaTrophy
} from "react-icons/fa";

export default function EventsPage() {
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [events, setEvents] = useState([
    {
      title: "AI & Machine Learning Symposium",
      type: "Seminar",
      status: "Upcoming",
      department: "Computer Science",
      date: "2025-01-15",
      participants: 150,
      domain: "Artificial Intelligence",
      organizer: "CS Department",
      outcome: "Certificates awarded, Industry connections made"
    },
    {
      title: "Cybersecurity Workshop",
      type: "Workshop",
      status: "Completed",
      department: "Information Technology",
      date: "2025-01-12",
      participants: 85,
      domain: "Cybersecurity",
      organizer: "IT Club",
      outcome: "Hands-on training, Security tools demo"
    },
    {
      title: "Industry Expert Talk on Blockchain",
      type: "Guest Lecture",
      status: "Upcoming",
      department: "Electronics",
      date: "2025-01-18",
      participants: 120,
      domain: "Blockchain Technology",
      organizer: "ECE Department",
      outcome: "Industry insights, Internship opportunities"
    }
  ]);

  const [newEvent, setNewEvent] = useState({
    title: "",
    type: "Seminar",
    status: "Upcoming",
    department: "",
    date: "",
    participants: "",
    domain: "",
    organizer: "",
    outcome: ""
  });

  const stats = [
    {
      label: "Total Events",
      value: events.length,
      icon: <FaCalendarAlt className="text-blue-500" />
    },
    {
      label: "Upcoming",
      value: events.filter((e) => e.status === "Upcoming").length,
      icon: <FaMapMarkerAlt className="text-orange-500" />
    },
    {
      label: "Total Participants",
      value: events.reduce((sum, e) => sum + Number(e.participants), 0),
      icon: <FaUsers className="text-green-500" />
    },
    {
      label: "Completed",
      value: events.filter((e) => e.status === "Completed").length,
      icon: <FaTrophy className="text-purple-500" />
    }
  ];

  const filteredEvents = events.filter((event) => {
    const matchesStatus =
      statusFilter === "All Status" || event.status === statusFilter;
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.domain.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleAddEvent = () => {
    if (!newEvent.title || !newEvent.department) return alert("Please fill all required fields");
    setEvents([...events, { ...newEvent, participants: Number(newEvent.participants) }]);
    setNewEvent({
      title: "",
      type: "Seminar",
      status: "Upcoming",
      department: "",
      date: "",
      participants: "",
      domain: "",
      organizer: "",
      outcome: ""
    });
    setIsModalOpen(false);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Event & Workshop Tracker</h1>
          <p className="text-gray-600">
            Manage department and college-level events
          </p>
        </div>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={() => setIsModalOpen(true)}
        >
          + Add Event
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow flex items-center space-x-4"
          >
            <div className="text-2xl">{stat.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-lg font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search events, department, or domain..."
          className="border p-2 rounded flex-1"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All Status</option>
          <option>Upcoming</option>
          <option>Ongoing</option>
          <option>Completed</option>
        </select>
      </div>

      {/* Events */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredEvents.map((event, index) => (
          <div key={index} className="bg-white p-4 rounded shadow">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-2">
              <span
                className={`px-2 py-1 text-xs rounded ${
                  event.type === "Seminar"
                    ? "bg-purple-100 text-purple-800"
                    : event.type === "Workshop"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {event.type}
              </span>
              <span
                className={`px-2 py-1 text-xs rounded ${
                  event.status === "Upcoming"
                    ? "bg-blue-100 text-blue-800"
                    : event.status === "Completed"
                    ? "bg-green-100 text-green-800"
                    : "bg-orange-100 text-orange-800"
                }`}
              >
                {event.status}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-lg font-bold mb-2">{event.title}</h2>

            {/* Details */}
            <p className="text-sm text-gray-600">{event.department}</p>
            <p className="text-sm text-gray-600">
              {new Date(event.date).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-600">
              {event.participants} participants
            </p>

            <hr className="my-2" />

            <p className="text-sm">
              <strong>Domain:</strong> {event.domain}
            </p>
            <p className="text-sm">
              <strong>Organized by:</strong> {event.organizer}
            </p>
            <p className="text-sm">
              <strong>Outcome:</strong> {event.outcome}
            </p>

            <button className="mt-4 text-blue-500 hover:underline">
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Add New Event</h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                className="border p-2 rounded col-span-2"
                placeholder="Event Title"
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
              />
              <select
                className="border p-2 rounded"
                value={newEvent.type}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, type: e.target.value })
                }
              >
                <option>Seminar</option>
                <option>Workshop</option>
                <option>Guest Lecture</option>
              </select>
              <select
                className="border p-2 rounded"
                value={newEvent.status}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, status: e.target.value })
                }
              >
                <option>Upcoming</option>
                <option>Ongoing</option>
                <option>Completed</option>
              </select>
              <input
                className="border p-2 rounded col-span-2"
                placeholder="Department"
                value={newEvent.department}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, department: e.target.value })
                }
              />
              <input
                type="date"
                className="border p-2 rounded"
                value={newEvent.date}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, date: e.target.value })
                }
              />
              <input
                type="number"
                className="border p-2 rounded"
                placeholder="Participants"
                value={newEvent.participants}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, participants: e.target.value })
                }
              />
              <input
                className="border p-2 rounded col-span-2"
                placeholder="Domain"
                value={newEvent.domain}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, domain: e.target.value })
                }
              />
              <input
                className="border p-2 rounded col-span-2"
                placeholder="Organized By"
                value={newEvent.organizer}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, organizer: e.target.value })
                }
              />
              <textarea
                className="border p-2 rounded col-span-2"
                placeholder="Outcome"
                value={newEvent.outcome}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, outcome: e.target.value })
                }
              />
            </div>

            <div className="flex justify-end mt-4 gap-2">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={handleAddEvent}
              >
                Add Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
