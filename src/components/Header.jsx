import React from "react";

export default function Header({ total }) {
  return (
    <header className="ct-header">
      <h1>CandidateTracker</h1>
      <p className="muted">Manage applicants — simple, fast, presentable</p>
      <div className="stats">Total: <strong>{total}</strong></div>
    </header>
  );
}
