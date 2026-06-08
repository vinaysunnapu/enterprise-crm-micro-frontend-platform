import { ArrowRight, Sparkles, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { loadLeads } from "../utils/leadsStorage.js";
import { navigateToAnalyticsStandalone, navigateToGlobalPath, navigateToHostDashboard } from "../utils/navigation.js";

const summary = [
  { title: "Total Leads", value: 1248, label: "Across pipeline" },
  { title: "Qualified", value: 582, label: "Ready for outreach" },
  { title: "Pipeline", value: "$1.9M", label: "Expected revenue" },
  { title: "Conversion", value: "24%", label: "Current rate" },
];

export default function LeadsHome({ runningInsideHost, user }) {
  const navigate = useNavigate();
  const leads = loadLeads();

  const openAnalytics = () => {
    if (runningInsideHost) {
      navigateToGlobalPath("/analytics", true);
    } else {
      navigateToAnalyticsStandalone("/analytics");
    }
  };

  const openRevenue = () => {
    if (runningInsideHost) {
      navigateToGlobalPath("/analytics/revenue", true);
    } else {
      navigateToAnalyticsStandalone("/analytics/revenue");
    }
  };

  const onBack = () => navigateToHostDashboard(runningInsideHost);

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Leads Management</span>
          <h1>Welcome back, {user?.name || "Sales Manager"}</h1>
          <p className="muted">Manage leads, pipeline stages, and conversions from one place.</p>
        </div>
      </div>

      <div className="kpi-grid">
        {summary.map((item) => (
          <div className="kpi-card" key={item.title}>
            <div className="kpi-card-top">
              <span>{item.title}</span>
              <div className="kpi-icon">
                <Sparkles size={16} />
              </div>
            </div>
            <h2>{item.value}</h2>
            <p className="muted">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="grid-two">
        <div className="card">
          <div className="section-title">
            <div>
              <span className="eyebrow">Overview</span>
              <h2>Lead performance snapshot</h2>
            </div>
          </div>
          <p className="muted">There are currently {leads.length} active leads in the CRM pipeline.</p>
        </div>

        <div className="card action-card">
          <span className="eyebrow">Cross navigation</span>
          <div className="action-grid">
            <button className="secondary-button" onClick={() => navigate("/leads")}>View Leads</button>
            <button className="primary-button" onClick={() => navigate("/leads/pipeline")}>Open Pipeline</button>
            <button className="secondary-button" onClick={openAnalytics}>Open Analytics</button>
          </div>
        </div>
      </div>

      <div className="card go-home-card">
        <div className="section-title">
          <div>
            <span className="eyebrow">Host navigation</span>
            <h2>Return to host dashboard</h2>
          </div>
          <button className="secondary-button" onClick={onBack}>
            <ArrowRight size={16} /> Back to Dashboard
          </button>
        </div>
        <div className="stats-row">
          <div>
            <h3>Analytics access</h3>
            <p className="muted">Use analytics insights to guide your next lead conversations.</p>
          </div>
          <div>
            <h3>Revenue planning</h3>
            <p className="muted">Send your top opportunities to the sales analytics team.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
