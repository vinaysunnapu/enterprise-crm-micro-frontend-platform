import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-card notfound-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">404</span>
          <h1>Page not found</h1>
          <p className="muted">The route you requested does not exist in the CRM shell.</p>
        </div>
      </div>
      <div className="card">
        <p>Return to the host dashboard to continue.</p>
        <Link to="/dashboard" className="secondary-button">Go to Dashboard</Link>
      </div>
    </div>
  );
}
