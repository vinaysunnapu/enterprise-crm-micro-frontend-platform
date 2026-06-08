import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { findLeadById } from "../utils/leadsStorage.js";
import { navigateToAnalyticsStandalone, navigateToGlobalPath, navigateToHostDashboard } from "../utils/navigation.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function LeadDetails({ runningInsideHost }) {
  const { leadId } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);

  useEffect(() => {
    setLead(findLeadById(leadId));
  }, [leadId]);

  if (!lead) {
    return (
      <div className="card">
        <h2>Lead not found</h2>
        <p>The selected lead ID does not exist.</p>
      </div>
    );
  }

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

  const goDashboard = () => navigateToHostDashboard(runningInsideHost);

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Lead details</span>
          <h1>{lead.name}</h1>
          <p className="muted">Review lead data, status, and next steps.</p>
        </div>
        <button className="secondary-button" onClick={() => navigate(`${lead.id}/edit`)}>
          Edit Lead
        </button>
      </div>

      <div className="grid-two">
        <div className="card">
          <div className="section-title">
            <div>
              <span className="eyebrow">Lead summary</span>
              <h2>{lead.company}</h2>
            </div>
            <StatusBadge status={lead.status} />
          </div>
          <div className="profile-details">
            <div>
              <h3>Deal value</h3>
              <p>${lead.dealValue.toLocaleString()}</p>
            </div>
            <div>
              <h3>Source</h3>
              <p>{lead.source}</p>
            </div>
            <div>
              <h3>Assigned to</h3>
              <p>{lead.assignedTo}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="section-title">
            <div>
              <span className="eyebrow">Contacts</span>
              <h2>Communication details</h2>
            </div>
          </div>
          <div className="profile-details">
            <div>
              <h3>Email</h3>
              <p>{lead.email}</p>
            </div>
            <div>
              <h3>Phone</h3>
              <p>{lead.phone}</p>
            </div>
            <div>
              <h3>Last contacted</h3>
              <p>{lead.lastContacted}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-title">
          <div>
            <span className="eyebrow">Notes</span>
            <h2>Working notes</h2>
          </div>
        </div>
        <p>{lead.notes}</p>
      </div>

      <div className="card action-card">
        <div className="section-title">
          <div>
            <span className="eyebrow">Cross navigation</span>
            <h2>Insights and next steps</h2>
          </div>
        </div>
        <div className="action-grid">
          <button className="secondary-button" onClick={() => navigate("/leads")}>Back to leads</button>
          <button className="secondary-button" onClick={openAnalytics}>Open Analytics</button>
          <button className="secondary-button" onClick={openRevenue}>View Revenue Dashboard</button>
          <button className="primary-button" onClick={goDashboard}>Back to Host Dashboard</button>
        </div>
      </div>
    </div>
  );
}
