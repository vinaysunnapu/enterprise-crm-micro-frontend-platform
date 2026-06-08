import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import LeadsTable from "../components/LeadsTable.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { deleteLead, loadLeads } from "../utils/leadsStorage.js";

const statuses = ["All", "New", "Contacted", "Qualified", "Proposal", "Won", "Lost"];
const sources = ["All", "Website", "LinkedIn", "Referral", "Cold Email", "Webinar"];

export default function LeadsList({ runningInsideHost }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("desc");
  const [leads, setLeads] = useState(() => loadLeads());

  const filteredLeads = useMemo(() => {
    return leads
      .filter((lead) => {
        const query = search.toLowerCase();
        const matchesSearch =
          lead.name.toLowerCase().includes(query) ||
          lead.company.toLowerCase().includes(query) ||
          lead.email.toLowerCase().includes(query);
        const matchesStatus = statusFilter === "All" || lead.status === statusFilter;
        const matchesSource = sourceFilter === "All" || lead.source === sourceFilter;
        return matchesSearch && matchesStatus && matchesSource;
      })
      .sort((a, b) => {
        if (sortOrder === "asc") return a.dealValue - b.dealValue;
        return b.dealValue - a.dealValue;
      });
  }, [leads, search, statusFilter, sourceFilter, sortOrder]);

  const handleDelete = (id) => {
    const next = deleteLead(id);
    setLeads(next);
  };

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Leads list</span>
          <h1>Lead pipeline explorer</h1>
          <p className="muted">Search, filter and qualify leads before sending them to analytics.</p>
        </div>
      </div>

      <div className="filter-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, company or email"
        />
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          {statuses.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <select value={sourceFilter} onChange={(event) => setSourceFilter(event.target.value)}>
          {sources.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <button className="secondary-button" onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>Sort by deal value</button>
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
              <th>Value</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead) => (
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
                  <button className="danger-button" onClick={() => handleDelete(lead.id)}>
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
