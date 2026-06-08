import { useMemo } from "react";
import { getLeadsData, getTeamPerformance } from "../utils/analyticsCalculations.js";

export default function TeamPerformance() {
  const leads = getLeadsData();
  const team = useMemo(() => getTeamPerformance(leads), [leads]);

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Team</span>
          <h1>Sales team performance</h1>
          <p className="muted">Compare contributions, revenue, and conversion metrics.</p>
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Salesperson</th>
                <th>Assigned leads</th>
                <th>Won deals</th>
                <th>Lost deals</th>
                <th>Revenue</th>
                <th>Conversion</th>
              </tr>
            </thead>
            <tbody>
              {team.map((member) => (
                <tr key={member.name}>
                  <td>{member.name}</td>
                  <td>{member.assignedLeads}</td>
                  <td>{member.wonDeals}</td>
                  <td>{member.lostDeals}</td>
                  <td>${member.revenue.toLocaleString()}</td>
                  <td>{member.conversionRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
