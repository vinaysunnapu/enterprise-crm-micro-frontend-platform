import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { loadLeads } from "../utils/leadsStorage.js";
import PipelineColumn from "../components/PipelineColumn.jsx";
import { navigateToAnalyticsStandalone, navigateToGlobalPath, navigateToHostDashboard } from "../utils/navigation.js";

const statuses = ["New", "Contacted", "Qualified", "Proposal", "Won", "Lost"];

export default function PipelineBoard({ runningInsideHost }) {
  const leads = loadLeads();

  const columns = useMemo(() => {
    return statuses.map((status) => ({
      status,
      leads: leads.filter((lead) => lead.status === status),
    }));
  }, [leads]);

  const openAnalytics = () => {
    if (runningInsideHost) {
      navigateToGlobalPath("/analytics", true);
    } else {
      navigateToAnalyticsStandalone("/analytics");
    }
  };

  const openLeads = () => {
    if (runningInsideHost) {
      window.dispatchEvent(new CustomEvent("mfe:navigate", { detail: { path: "/leads" } }));
    } else {
      window.location.href = "http://localhost:3001/leads";
    }
  };

  const goDashboard = () => navigateToHostDashboard(runningInsideHost);

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Pipeline</span>
          <h1>Kanban board</h1>
          <p className="muted">Visualize lead progression across stages.</p>
        </div>
        <button className="secondary-button" onClick={openAnalytics}>
          View revenue dashboard
        </button>
      </div>

      <div className="pipeline-board">
        {columns.map((column) => (
          <PipelineColumn key={column.status} title={column.status} leads={column.leads} />
        ))}
      </div>

      <div className="section-title">
        <div>
          <span className="eyebrow">Host actions</span>
          <h2>Switch context</h2>
        </div>
      </div>
      <div className="action-grid">
        <button className="secondary-button" onClick={openLeads}>Back to leads</button>
        <button className="primary-button" onClick={goDashboard}>Back to host dashboard</button>
      </div>
    </div>
  );
}
