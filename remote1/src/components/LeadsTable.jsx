import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

export default function LeadsTable({ leads, onDelete, runningInsideHost }) {
  const navigate = useNavigate();

  const rows = useMemo(() => leads, [leads]);

  return (
    <div className="table-card">
      <div className="section-title">
        <div>
          <span className="eyebrow">Leads list</span>
          <h2>Active pipeline</h2>
        </div>
        <Link to="new" className="primary-button">
          Add Lead
        </Link>
      </div>
      <div className="table-container">
        <table className="crm-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Company</th>
              <th>Status</th>
              <th>Source</th>
              <th>Assigned</th>
              <th>Deal value</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((lead) => (
              <tr key={lead.id}>
                <td>{lead.name}</td>
                <td>{lead.company}</td>
                <td><StatusBadge status={lead.status} /></td>
                <td>{lead.source}</td>
                <td>{lead.assignedTo}</td>
                <td>${lead.dealValue.toLocaleString()}</td>
                <td className="table-actions">
                  <button className="secondary-button" onClick={() => navigate(lead.id)}>
                    View
                  </button>
                  <button className="secondary-button" onClick={() => navigate(`${lead.id}/edit`)}>
                    Edit
                  </button>
                  <button className="danger-button" onClick={() => onDelete(lead.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
