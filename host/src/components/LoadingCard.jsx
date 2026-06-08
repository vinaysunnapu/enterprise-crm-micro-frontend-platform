import React from "react";

export default function LoadingCard({ title = "Loading" }) {
  return (
    <div className="card loading-card">
      <div className="loading-indicator" aria-hidden="true" />
      <div>
        <p className="muted">{title}</p>
        <p className="muted">Initializing module and preparing workspace.</p>
      </div>
    </div>
  );
}
