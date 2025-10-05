import React from "react";
import CandidateCard from "./CandidateCard";

export default function CandidateGrid({ candidates, onMove, onEdit, onDelete }) {
  if (!candidates.length) return <div className="empty">No candidates found.</div>;
  return (
    <div className="grid">
      {candidates.map((c) => (
        <CandidateCard key={c.id} c={c} onMove={onMove} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
