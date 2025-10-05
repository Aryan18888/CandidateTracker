import React, { useState } from "react";
import { STATUSES } from "../App";

export default function CandidateForm({ initial = {}, onCancel, onSave }) {
  const [name, setName] = useState(initial.name || "");
  const [role, setRole] = useState(initial.role || "");
  const [email, setEmail] = useState(initial.email || "");
  const [score, setScore] = useState(initial.score ?? 60);
  const [status, setStatus] = useState(initial.status || "Applied");

  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return alert("Name and email required");
    onSave({ ...initial, name: name.trim(), role: role.trim(), email: email.trim(), score: Number(score), status });
  }

  return (
    <form onSubmit={submit} className="form">
      <label>Name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label>Role<input value={role} onChange={(e) => setRole(e.target.value)} /></label>
      <label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Score (0-100)<input type="number" min="0" max="100" value={score} onChange={(e) => setScore(e.target.value)} /></label>
      <label>Status<select value={status} onChange={(e) => setStatus(e.target.value)}>
        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
      </select></label>
      <div className="form-actions">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit" className="primary">Save</button>
      </div>
    </form>
  );
}
