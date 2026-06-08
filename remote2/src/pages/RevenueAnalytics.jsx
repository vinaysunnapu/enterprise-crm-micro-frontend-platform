import { useMemo } from "react";
import { getLeadsData, getMonthlyRevenue, getSourceDistribution } from "../utils/analyticsCalculations.js";
import RevenueChart from "../components/RevenueChart.jsx";
import SourceBarChart from "../components/SourceBarChart.jsx";

export default function RevenueAnalytics() {
  const leads = getLeadsData();
  const revenueData = useMemo(() => getMonthlyRevenue(leads), [leads]);
  const sourceData = useMemo(() => getSourceDistribution(leads), [leads]);
  const topDeals = useMemo(
    () => leads.slice().sort((a, b) => b.dealValue - a.dealValue).slice(0, 5),
    [leads]
  );

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Revenue</span>
          <h1>Revenue analytics dashboard</h1>
          <p className="muted">Track monthly trends and deal performance.</p>
        </div>
      </div>

      <div className="grid-two">
        <div className="card">
          <span className="eyebrow">Monthly revenue</span>
          <RevenueChart data={revenueData} />
        </div>
        <div className="card">
          <span className="eyebrow">Revenue by source</span>
          <SourceBarChart data={sourceData} />
        </div>
      </div>

      <div className="card">
        <div className="section-title">
          <div>
            <span className="eyebrow">Top deals</span>
            <h2>Largest opportunities</h2>
          </div>
        </div>
        <div className="table-container">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Lead</th>
                <th>Company</th>
                <th>Status</th>
                <th>Deal</th>
              </tr>
            </thead>
            <tbody>
              {topDeals.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.company}</td>
                  <td>{lead.status}</td>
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
