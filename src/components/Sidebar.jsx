import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="bg-white dark:bg-gray-900 h-screen w-64 shadow-md p-4">
      <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Faculty Tracker</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/dashboard" className="text-gray-700 dark:text-gray-200 hover:underline">Dashboard</Link>
        <Link to="/faculty-activities" className="text-gray-700 dark:text-gray-200 hover:underline">Faculty Activities</Link>
        <Link to="/events" className="text-gray-700 dark:text-gray-200 hover:underline">Events & Workshops</Link>
      </nav>
    </div>
  );
}
