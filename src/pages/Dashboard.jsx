// src/pages/Dashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Topbar */}
      <header className="flex justify-between items-center px-6 py-4 bg-white shadow-sm border-b">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Enterprise Activities Tracker</h1>
          <p className="text-sm text-gray-500">Faculty & Event Management System</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          ⬇ Export Report
        </button>
      </header>

      {/* Tab Navigation */}
      <nav className="flex space-x-6 px-6 border-b bg-white text-sm font-medium text-gray-600">
        <Link to="/dashboard" className="py-3 border-b-2 border-blue-600 text-blue-600">
          Dashboard
        </Link>
        <Link to="/faculty-activities" className="py-3 hover:text-blue-600">
          Faculty Activities
        </Link>
        <Link to="/events" className="py-3 hover:text-blue-600">
          Events & Workshops
        </Link>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Faculty Activities"
            count="156"
            growth="+12% from last month"
            icon="👥"
            color="blue"
          />
          <StatCard
            title="Events Organized"
            count="43"
            growth="+8% from last month"
            icon="📅"
            color="green"
          />
          <StatCard
            title="Certificates Uploaded"
            count="89"
            growth="+15% from last month"
            icon="🎓"
            color="purple"
          />
          <StatCard
            title="Publications"
            count="67"
            growth="+23% from last month"
            icon="📖"
            color="orange"
          />
        </div>

        {/* Activities Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white p-5 rounded shadow">
            <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
            <Activity
              type="FDP"
              title="Machine Learning Workshop"
              person="Dr. Sarah Johnson"
              date="2025-01-10"
              status="Completed"
              color="green"
            />
            <Activity
              type="Conference"
              title="IEEE International Conference on AI"
              person="Prof. Michael Chen"
              date="2025-01-08"
              status="Attended"
              color="blue"
            />
            <Activity
              type="Workshop"
              title="Cybersecurity Awareness"
              person="Dr. Emily Davis"
              date="2025-01-05"
              status="Organized"
              color="orange"
            />
          </div>

          {/* Upcoming Events */}
          <div className="bg-white p-5 rounded shadow">
            <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>
            <UpcomingEvent
              title="Data Science Symposium"
              dept="Computer Science • Symposium"
              date="2025-01-20"
            />
            <UpcomingEvent
              title="Industry Connect Session"
              dept="Electronics • Guest Lecture"
              date="2025-01-25"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

// StatCard Component
const StatCard = ({ title, count, growth, icon, color }) => {
  const colorMap = {
    blue: "text-blue-600 bg-blue-100",
    green: "text-green-600 bg-green-100",
    purple: "text-purple-600 bg-purple-100",
    orange: "text-orange-600 bg-orange-100",
  };

  return (
    <div className="bg-white p-5 rounded shadow flex items-center justify-between">
      <div>
        <h4 className="text-sm text-gray-500">{title}</h4>
        <p className="text-2xl font-bold">{count}</p>
        <p className="text-xs text-green-600 mt-1">{growth}</p>
      </div>
      <div className={`w-10 h-10 flex items-center justify-center rounded-full ${colorMap[color]}`}>
        <span className="text-xl">{icon}</span>
      </div>
    </div>
  );
};

// Activity Component
const Activity = ({ type, title, person, date, status, color }) => {
  const statusColors = {
    green: "bg-green-100 text-green-700",
    blue: "bg-blue-100 text-blue-700",
    orange: "bg-orange-100 text-orange-700",
  };

  return (
    <div className="flex justify-between items-center py-3 border-b">
      <div>
        <span className="text-xs font-medium bg-gray-200 text-gray-700 px-2 py-0.5 rounded mr-2">
          {type}
        </span>
        <span className="font-medium">{title}</span>
        <p className="text-sm text-gray-500">{person}</p>
      </div>
      <div className="text-right">
        <p className="text-sm text-gray-500">{date}</p>
        <span className={`text-xs px-2 py-0.5 rounded ${statusColors[color]}`}>{status}</span>
      </div>
    </div>
  );
};

// UpcomingEvent Component
const UpcomingEvent = ({ title, dept, date }) => (
  <div className="flex justify-between items-center py-3 border-b">
    <div>
      <h4 className="font-medium text-gray-800">{title}</h4>
      <p className="text-sm text-gray-500">{dept}</p>
    </div>
    <span className="text-sm text-blue-600 font-semibold">{date}</span>
  </div>
);

export default Dashboard;
