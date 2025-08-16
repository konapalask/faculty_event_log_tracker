// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import FormPage from "./pages/FormPage";
import FacultyActivities from "./pages/FacultyActivities";
import EventsPage from "./pages/EventsPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="/faculty-activities" element={<FacultyActivities />} />
        <Route path="/events" element={<EventsPage />} />
      </Routes>
    </Router>
  );
}
