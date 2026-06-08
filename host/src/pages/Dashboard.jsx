import { ArrowRight, BarChart3, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const kpis = [
  { label: "Total Leads", value: "1,248", growth: "+8.4%" },
  { label: "Qualified Leads", value: "582", growth: "+6.2%" },
  { label: "Revenue Pipeline", value: "$1.9M", growth: "+12.8%" },
  { label: "Conversion Rate", value: "24%", growth: "+1.6%" },
];

const recentLeads = [
  { name: "Aarav Patel", company: "BrightBridge", status: "Qualified", value: "$42k" },
  { name: "Mina Shah", company: "NovaGrid", status: "Proposal", value: "$35k" },
  { name: "Daniel Lee", company: "PeakPoint", status: "Contacted", value: "$14k" },
  { name: "Priya Singh", company: "Titan Software", status: "Won", value: "$92k" },
];

const timeline = [
  { time: "09:00", detail: "New lead added from LinkedIn" },
  { time: "10:30", detail: "Proposal sent to BrightBridge" },
  { time: "13:00", detail: "Revenue dashboard updated" },
  { time: "15:30", detail: "Pipeline review scheduled" },
];

export default function Dashboard({ user }) {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1>Hi {user?.name}, review your CRM performance.</h1>
          <p className="muted">Your sales platform is up to date and ready for action.</p>
        </div>
      </div>

      <section className="kpi-grid">
        {kpis.map((item) => (
          <div className="kpi-card" key={item.label}>
            <div className="kpi-card-top">
              <span>{item.label}</span>
              <div className="kpi-icon">
                <TrendingUp size={18} />
              </div>
            </div>
            <h2>{item.value}</h2>
            <p className="muted">{item.growth} vs last month</p>
          </div>
        ))}
      </section>

      <section className="grid-two">
        <div className="card">
          <div className="section-title">
            <div>
              <span className="eyebrow">Sales summary</span>
              <h2>Revenue & pipeline overview</h2>
            </div>
            <button className="secondary-button" onClick={() => navigate("/analytics")}>View Analytics</button>
          </div>

          <div className="stats-row">
            <div>
              <span className="muted">Open opportunities</span>
              <h3>$1.2M</h3>
            </div>
            <div>
              <span className="muted">Expected close</span>
              <h3>32 days</h3>
            </div>
          </div>
        </div>

        <div className="card action-card">
          <span className="eyebrow">Quick actions</span>
          <div className="action-grid">
            <button className="secondary-button" onClick={() => navigate("/leads")}>View Leads</button>
            <button className="primary-button" onClick={() => navigate("/leads/pipeline")}>Open Pipeline</button>
            <button className="secondary-button" onClick={() => navigate("/analytics/revenue")}>Open Analytics</button>
          </div>
        </div>
      </section>

      <div className="grid-two">
        <div className="card table-card">
          <div className="section-title">
            <div>
              <span className="eyebrow">Recent activity</span>
              <h2>Recent leads</h2>
            </div>
            <button className="secondary-button" onClick={() => navigate("/leads")}>Manage Leads</button>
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
                {recentLeads.map((lead) => (
                  <tr key={lead.name}>
                    <td>{lead.name}</td>
                    <td>{lead.company}</td>
                    <td>{lead.status}</td>
                    <td>{lead.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card timeline-card">
          <div className="section-title">
            <div>
              <span className="eyebrow">Activity timeline</span>
              <h2>Today</h2>
            </div>
          </div>
          <ul className="timeline-list">
            {timeline.map((item) => (
              <li key={item.time}>
                <strong>{item.time}</strong>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
