// src/pages/FacultyActivities.jsx
import { useEffect, useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";
import { Pie } from "react-chartjs-2";
import {
  FaSearch,
  FaPlus,
  FaDownload,
  FaEye,
  FaTrash,
  FaSortAmountDown,
  FaSortAmountUp
} from "react-icons/fa";

ChartJS.register(Title, Tooltip, Legend, ArcElement);

const LOCAL_KEY = "faculty_activities_v1";

export default function FacultyActivities() {
  // state
  const [activities, setActivities] = useState([]);
  const [filterType, setFilterType] = useState("All");
  const [search, setSearch] = useState("");
  const [sortNewest, setSortNewest] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState(null); // activity to view
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    faculty: "",
    title: "",
    type: "FDP",
    domain: "",
    date: "",
    organizer: "",
    status: "Pending",
    description: ""
  });

  // load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) setActivities(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load activities from localStorage", e);
    }
  }, []);

  // save to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(activities));
  }, [activities]);

  // derived filters
  const filtered = useMemo(() => {
    const q = activities.filter((a) => {
      const matchesType = filterType === "All" || a.type === filterType;
      const qLower = search.trim().toLowerCase();
      const matchesSearch =
        qLower === "" ||
        a.faculty.toLowerCase().includes(qLower) ||
        a.title.toLowerCase().includes(qLower) ||
        (a.domain || "").toLowerCase().includes(qLower);
      return matchesType && matchesSearch;
    });

    return q.sort((a, b) => {
      if (!a.date && !b.date) return 0;
      if (!a.date) return 1;
      if (!b.date) return -1;
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return sortNewest ? db - da : da - db;
    });
  }, [activities, filterType, search, sortNewest]);

  // chart data small
  const chartData = useMemo(() => {
    const counts = { FDP: 0, Publication: 0, Conference: 0, Other: 0 };
    activities.forEach((a) => {
      if (a.type === "FDP") counts.FDP++;
      else if (a.type === "Publication") counts.Publication++;
      else if (a.type === "Conference") counts.Conference++;
      else counts.Other++;
    });
    return {
      labels: ["FDP", "Publication", "Conference", "Other"],
      datasets: [
        {
          data: [counts.FDP, counts.Publication, counts.Conference, counts.Other],
          backgroundColor: ["#6366F1", "#F59E0B", "#10B981", "#A78BFA"]
        }
      ]
    };
  }, [activities]);

  const totals = useMemo(() => {
    return {
      total: activities.length,
      fdp: activities.filter((a) => a.type === "FDP").length,
      pub: activities.filter((a) => a.type === "Publication").length,
      conf: activities.filter((a) => a.type === "Conference").length
    };
  }, [activities]);

  // form handlers
  const startAdd = () => {
    setEditId(null);
    setForm({
      faculty: "",
      title: "",
      type: "FDP",
      domain: "",
      date: "",
      organizer: "",
      status: "Pending",
      description: ""
    });
    setModalOpen(true);
  };

  const startEdit = (activity) => {
    setEditId(activity.id);
    setForm({ ...activity });
    setModalOpen(true);
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!form.title || !form.faculty) {
      alert("Please fill Title and Faculty");
      return;
    }
    if (editId) {
      setActivities((prev) => prev.map((p) => (p.id === editId ? { ...form, id: editId } : p)));
    } else {
      setActivities((prev) => [{ ...form, id: Date.now().toString() }, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (!confirm("Delete this activity?")) return;
    setActivities((prev) => prev.filter((p) => p.id !== id));
  };

  // Export full report to PDF (simple listing)
  const exportPDF = () => {
    const doc = new jsPDF({ unit: "pt" });
    const left = 40;
    let y = 40;
    doc.setFontSize(16);
    doc.text("Faculty Activities Report", left, y);
    y += 24;
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, left, y);
    y += 18;

    if (filtered.length === 0) {
      doc.text("No activities matching current filters.", left, y);
      doc.save("FacultyActivities.pdf");
      return;
    }

    filtered.forEach((a, i) => {
      if (y > 720) {
        doc.addPage();
        y = 40;
      }
      doc.setFontSize(12);
      doc.text(`${i + 1}. ${a.title}`, left, y);
      y += 14;
      doc.setFontSize(10);
      doc.text(`   Faculty: ${a.faculty}`, left, y);
      y += 12;
      doc.text(`   Type: ${a.type} | Domain: ${a.domain || "-"}`, left, y);
      y += 12;
      doc.text(`   Date: ${a.date || "-"} | Organizer: ${a.organizer || "-"}`, left, y);
      y += 12;
      doc.text(`   Status: ${a.status || "-"}`, left, y);
      y += 12;
      if (a.description) {
        const lines = doc.splitTextToSize(`   ${a.description}`, 500);
        doc.text(lines, left, y);
        y += lines.length * 12;
      }
      y += 8;
    });

    doc.save("FacultyActivities.pdf");
  };

  // Export Excel (SheetJS)
  const exportExcel = () => {
    const rows = filtered.map((a) => ({
      Faculty: a.faculty,
      Title: a.title,
      Type: a.type,
      Domain: a.domain,
      Date: a.date,
      Organizer: a.organizer,
      Status: a.status,
      Description: a.description
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Activities");
    XLSX.writeFile(wb, `FacultyActivities_${new Date().toISOString().slice(0,10)}.xlsx`);
  };

  // Download single row PDF
  const downloadRowPDF = (a) => {
    const doc = new jsPDF({ unit: "pt" });
    let y = 40;
    doc.setFontSize(16);
    doc.text(a.title, 40, y);
    y += 20;
    doc.setFontSize(11);
    doc.text(`Faculty: ${a.faculty}`, 40, y);
    y += 16;
    doc.text(`Type: ${a.type}    Domain: ${a.domain || "-"}`, 40, y);
    y += 16;
    doc.text(`Date: ${a.date || "-"}    Organizer: ${a.organizer || "-"}`, 40, y);
    y += 16;
    doc.text(`Status: ${a.status || "-"}`, 40, y);
    y += 18;
    if (a.description) {
      const lines = doc.splitTextToSize(a.description, 500);
      doc.text(lines, 40, y);
      y += lines.length * 12;
    }
    doc.save(`${a.title.replace(/\s+/g,'_')}.pdf`);
  };

  // small helper for badge classes
  const statusBadge = (s) => {
    if (!s) return "bg-gray-100 text-gray-700";
    if (s.toLowerCase() === "verified") return "bg-green-100 text-green-700";
    if (s.toLowerCase() === "pending") return "bg-yellow-100 text-yellow-700";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Faculty Participation Log</h1>
          <p className="text-sm text-slate-500">Track FDPs, Publications, and Conferences</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportPDF}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
          >
            <FaDownload /> Export Report
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div className="col-span-2 flex gap-3 items-center">
          <div className="flex items-center bg-white border rounded px-3 py-2 w-full">
            <FaSearch className="text-slate-400 mr-2" />
            <input
              placeholder="Search faculty, program, or domain..."
              className="flex-1 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-white border rounded px-3 py-2"
          >
            <option value="All">All Types</option>
            <option value="FDP">FDP</option>
            <option value="Publication">Publication</option>
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
          </select>

          <button
            onClick={() => setSortNewest((s) => !s)}
            className="bg-white border rounded px-3 py-2 flex items-center gap-2"
            title="Toggle newest / oldest"
          >
            {sortNewest ? <FaSortAmountDown /> : <FaSortAmountUp />}
            {sortNewest ? "Newest" : "Oldest"}
          </button>
        </div>

        <div className="flex justify-end">
          <button
            onClick={startAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
          >
            <FaPlus /> Add Activity
          </button>
        </div>
      </div>

      {/* Main content: table + analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table area (span 2 columns) */}
        <div className="lg:col-span-2 bg-white rounded shadow border">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-slate-700">Faculty & Program</h3>
          </div>

          <div className="p-4">
            {filtered.length === 0 ? (
              <p className="text-slate-500">No activities to display.</p>
            ) : (
              <div className="divide-y">
                {filtered.map((a) => (
                  <div key={a.id} className="py-4 flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-slate-800 font-medium">{a.faculty}</div>
                          <div className="text-slate-500 text-sm">{a.title}</div>
                        </div>
                        <div className="hidden md:block text-right">
                          <div className="text-sm text-slate-600">{a.date || "-"}</div>
                          <div className="text-sm text-slate-600">{a.organizer || "-"}</div>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-3 flex-wrap">
                        <span className="inline-block text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded">
                          {a.type}
                        </span>
                        <span className="text-sm text-slate-600">{a.domain}</span>
                        <span className={`ml-2 text-xs px-2 py-1 rounded ${statusBadge(a.status)}`}>
                          {a.status}
                        </span>
                      </div>

                      {a.description && <p className="mt-3 text-sm text-slate-700">{a.description}</p>}
                    </div>

                    <div className="flex-shrink-0 flex flex-col items-center gap-2">
                      <button
                        title="View"
                        onClick={() => setViewModal(a)}
                        className="text-slate-500 hover:text-slate-700"
                      >
                        <FaEye />
                      </button>
                      <button
                        title="Download row PDF"
                        onClick={() => downloadRowPDF(a)}
                        className="text-slate-500 hover:text-slate-700"
                      >
                        <FaDownload />
                      </button>
                      <button
                        title="Edit"
                        onClick={() => startEdit(a)}
                        className="text-yellow-500 font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        title="Delete"
                        onClick={() => handleDelete(a.id)}
                        className="text-red-500"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Analytics small panel */}
        <div className="bg-white rounded shadow border p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-slate-700">📈 Activity Analytics</h4>
            <div className="text-sm text-slate-500">{totals.total} total</div>
          </div>

          <div className="flex gap-3 items-center">
            <div style={{ width: 160 }}>
              <Pie data={chartData} width={160} height={160} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
            </div>

            <div className="flex-1">
              <div className="grid grid-cols-1 gap-2">
                <div className="text-sm text-slate-600">FDPs <span className="font-semibold text-slate-800 ml-2">{totals.fdp}</span></div>
                <div className="text-sm text-slate-600">Publications <span className="font-semibold text-slate-800 ml-2">{totals.pub}</span></div>
                <div className="text-sm text-slate-600">Conferences <span className="font-semibold text-slate-800 ml-2">{totals.conf}</span></div>
              </div>
            </div>
          </div>

          <div className="mt-auto flex gap-2">
            <button onClick={exportExcel} className="flex-1 bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 flex items-center justify-center gap-2">
              <FaDownload /> Excel
            </button>
            <button onClick={exportPDF} className="flex-1 bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2">
              <FaDownload /> PDF
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24">
          <div className="absolute inset-0 bg-black/40" onClick={() => setModalOpen(false)} />
          <form
            onSubmit={handleSubmit}
            className="relative bg-white rounded shadow-lg w-full max-w-2xl p-6 z-10"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{editId ? "Edit Activity" : "Add Activity"}</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-500">Close</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input required name="faculty" value={form.faculty} onChange={handleFormChange} placeholder="Faculty name" className="border px-3 py-2 rounded" />
              <input required name="title" value={form.title} onChange={handleFormChange} placeholder="Activity title/program" className="border px-3 py-2 rounded" />
              <select name="type" value={form.type} onChange={handleFormChange} className="border px-3 py-2 rounded">
                <option>FDP</option>
                <option>Publication</option>
                <option>Conference</option>
                <option>Workshop</option>
              </select>
              <input name="date" type="date" value={form.date} onChange={handleFormChange} className="border px-3 py-2 rounded" />
              <input name="domain" value={form.domain} onChange={handleFormChange} placeholder="Domain (e.g. Machine Learning)" className="border px-3 py-2 rounded md:col-span-2" />
              <input name="organizer" value={form.organizer} onChange={handleFormChange} placeholder="Organizer (Institute/Club)" className="border px-3 py-2 rounded" />
              <select name="status" value={form.status} onChange={handleFormChange} className="border px-3 py-2 rounded">
                <option>Pending</option>
                <option>Verified</option>
                <option>Rejected</option>
              </select>
              <textarea name="description" value={form.description} onChange={handleFormChange} placeholder="Short description / outcome" className="border px-3 py-2 rounded md:col-span-2" />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{editId ? "Update" : "Add"}</button>
            </div>
          </form>
        </div>
      )}

      {/* View Modal */}
      {viewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setViewModal(null)} />
          <div className="relative bg-white rounded shadow-lg w-full max-w-lg p-6 z-10">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">{viewModal.title}</h3>
                <div className="text-sm text-slate-600">{viewModal.faculty} • {viewModal.type}</div>
              </div>
              <button className="text-slate-500" onClick={() => setViewModal(null)}>Close</button>
            </div>

            <div className="mt-4 text-sm text-slate-700">
              <p><strong>Domain:</strong> {viewModal.domain || "-"}</p>
              <p><strong>Date:</strong> {viewModal.date || "-"}</p>
              <p><strong>Organizer:</strong> {viewModal.organizer || "-"}</p>
              <p><strong>Status:</strong> <span className={`px-2 py-1 rounded ${statusBadge(viewModal.status)}`}>{viewModal.status}</span></p>
              {viewModal.description && <p className="mt-3"><strong>Description:</strong> {viewModal.description}</p>}
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button className="px-3 py-1 bg-gray-200 rounded" onClick={() => downloadRowPDF(viewModal)}>Download PDF</button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={() => { navigator.clipboard.writeText(JSON.stringify(viewModal)); alert("Copied JSON to clipboard"); }}>Copy JSON</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
