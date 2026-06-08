import { useMemo, useState } from "react";
import { getLeadsData } from "../utils/analyticsCalculations.js";

const statuses = ["All", "New", "Contacted", "Qualified", "Proposal", "Won", "Lost"];
const sources = ["All", "Website", "LinkedIn", "Referral", "Cold Email", "Webinar"];

export default function Reports() {
  const leads = getLeadsData();
  const [dateRange, setDateRange] = useState("30");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const statusMatch = statusFilter === "All" || lead.status === statusFilter;
      const sourceMatch = sourceFilter === "All" || lead.source === sourceFilter;
      return statusMatch && sourceMatch;
    });
  }, [leads, statusFilter, sourceFilter]);

  const generateCsv = () => {
    const rows = ["Name,Company,Email,Phone,Status,Source,Assigned To,Deal Value,Created At,Last Contacted"];
    filtered.forEach((lead) => {
      rows.push(
        [lead.name, lead.company, lead.email, lead.phone, lead.status, lead.source, lead.assignedTo, lead.dealValue, lead.createdAt, lead.lastContacted].join(",")
      );
    });
    const csv = rows.join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "crm_leads_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Reports</span>
          <h1>Generate lead analytics reports</h1>
          <p className="muted">Filter and export CSV files for CRM review meetings.</p>
        </div>
      </div>

      <div className="card">
        <div className="filter-row">
          <select value={dateRange} onChange={(event) => setDateRange(event.target.value)}>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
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
          <button className="primary-button" onClick={generateCsv} type="button">
            Export CSV
          </button>
        </div>
        <div className="table-container">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Lead</th>
                <th>Company</th>
                <th>Status</th>
                <th>Source</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 8).map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.company}</td>
                  <td>{lead.status}</td>
                  <td>{lead.source}</td>
                  <td>${lead.dealValue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
