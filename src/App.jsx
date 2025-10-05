import React, { useState } from "react";

export default function App() {
  const [candidates, setCandidates] = useState([
    { id: 1, name: "Asha Verma", role: "Frontend Dev", email: "asha@example.com", score: 75, status: "Applied" },
    { id: 2, name: "Rahul Jain", role: "Backend Dev", email: "rahul@example.com", score: 82, status: "Interviewing" },
    { id: 3, name: "Mira Singh", role: "QA Engineer", email: "mira@example.com", score: 88, status: "Offered" },
  ]);

  const [newCandidate, setNewCandidate] = useState({ name: "", role: "", email: "", score: "", status: "Applied" });
  const [search, setSearch] = useState("");

  // Add Candidate
  const handleAdd = () => {
    if (!newCandidate.name || !newCandidate.role || !newCandidate.email) return;
    setCandidates([...candidates, { ...newCandidate, id: Date.now() }]);
    setNewCandidate({ name: "", role: "", email: "", score: "", status: "Applied" });
  };

  // Delete Candidate
  const handleDelete = (id) => {
    setCandidates(candidates.filter((c) => c.id !== id));
  };

  // Edit Candidate (simple: change status for now)
  const handleStatusChange = (id, status) => {
    setCandidates(candidates.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  // Filter candidates
  const filtered = candidates.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-600">CandidateTracker</h1>
        <p className="text-gray-600">Manage applicants — simple, fast, presentable</p>
      </header>

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-6">
        {/* Search + Add form */}
        <div className="flex justify-between items-center mb-6">
          <input
            type="text"
            placeholder="Search by name, role or email"
            className="border rounded-lg px-3 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Add Candidate Form */}
        <div className="mb-6 border rounded-lg p-4 bg-gray-50">
          <h2 className="font-semibold mb-3">Add Candidate</h2>
          <div className="grid grid-cols-5 gap-3">
            <input
              type="text"
              placeholder="Name"
              className="border px-3 py-2 rounded-lg"
              value={newCandidate.name}
              onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Role"
              className="border px-3 py-2 rounded-lg"
              value={newCandidate.role}
              onChange={(e) => setNewCandidate({ ...newCandidate, role: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              className="border px-3 py-2 rounded-lg"
              value={newCandidate.email}
              onChange={(e) => setNewCandidate({ ...newCandidate, email: e.target.value })}
            />
            <input
              type="number"
              placeholder="Score"
              className="border px-3 py-2 rounded-lg"
              value={newCandidate.score}
              onChange={(e) => setNewCandidate({ ...newCandidate, score: e.target.value })}
            />
            <button
              onClick={handleAdd}
              className="bg-blue-500 text-white rounded-lg hover:bg-blue-600 px-4 py-2"
            >
              + Add
            </button>
          </div>
        </div>

        {/* Candidate List */}
        <div className="space-y-4">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="border rounded-lg p-4 shadow-sm flex justify-between items-center"
            >
              <div>
                <h2 className="text-lg font-semibold">{c.name}</h2>
                <p className="text-gray-600">{c.role} • {c.email}</p>
                <p className="text-gray-500 text-sm">Score: {c.score}</p>
                <span className="text-blue-600 font-bold">Status: {c.status}</span>
              </div>

              <div className="flex gap-2 items-center">
                <select
                  value={c.status}
                  onChange={(e) => handleStatusChange(c.id, e.target.value)}
                  className="border rounded px-2 py-1"
                >
                  <option>Applied</option>
                  <option>Interviewing</option>
                  <option>Offered</option>
                  <option>Rejected</option>
                </select>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && <p className="text-center text-gray-500">No candidates found</p>}
        </div>
      </div>
    </div>
  );
}
