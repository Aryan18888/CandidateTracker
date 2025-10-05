import React from "react";
import { STATUSES } from "../App";

export default function Controls({ onAdd, query, setQuery, statusFilter, setStatusFilter, sortBy, setSortBy }) {
  return (
    <div className="controls">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, role or email" />
      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="recent">Sort: Recent</option>
        <option value="score_desc">Score: High → Low</option>
        <option value="score_asc">Score: Low → High</option>
        <option value="name">Name</option>
      </select>
      <button className="primary" onClick={onAdd}>Add Candidate</button>
    </div>
  );
}
