import React from "react";
import { STATUSES } from "../App";

export default function CandidateCard({ c, onMove, onEdit, onDelete }) {
  return (
    <div className="card">
      <div className="card-head">
        <div>
          <h3>{c.name}</h3>
          <div className="muted small">{c.role} • {c.email}</div>
        </div>
        <div className="score">{c.score}</div>
      </div>
      <div className="card-body">
        <div className="status">Status: <strong>{c.status}</strong></div>
        <div className="actions">
          <select value={c.status} onChange={(e) => onMove(c.id, e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <button onClick={() => onEdit(c)}>Edit</button>
          <button onClick={() => onDelete(c.id)} className="danger">Delete</button>
        </div>
      </div>
    </div>
  );
}
