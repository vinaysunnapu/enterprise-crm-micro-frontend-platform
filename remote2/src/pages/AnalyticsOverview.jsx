import AnalyticsCard from "../components/AnalyticsCard.jsx";
import { getLeadsData, getRevenueSummary } from "../utils/analyticsCalculations.js";

export default function AnalyticsOverview({ user }) {
  const leads = getLeadsData();
  const summary = getRevenueSummary(leads);

  const cards = [
    { label: "Total Revenue", value: `$${summary.totalRevenue.toLocaleString()}`, detail: "Based on active pipeline" },
    { label: "Monthly Revenue", value: `$${summary.monthlyRevenue.toLocaleString()}`, detail: "Projected monthly run rate" },
    { label: "Conversion Rate", value: `${summary.conversionRate}%`, detail: "Leads converted to won" },
    { label: "Won Deals", value: summary.wonDeals, detail: "Closed successfully" },
    { label: "Lost Deals", value: summary.lostDeals, detail: "Competitive losses" },
    { label: "Average Deal", value: `$${Math.round(summary.averageDealSize).toLocaleString()}`, detail: "Average deal size" },
  ];

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Overview</span>
          <h1>{user?.name || "Sales Leader"}, review analytics insights.</h1>
          <p className="muted">A quick view of revenue and pipeline health.</p>
        </div>
      </div>

      <div className="kpi-grid">
        {cards.map((card) => (
          <AnalyticsCard key={card.label} {...card} />
        ))}
      </div>
    </div>
  );
}
