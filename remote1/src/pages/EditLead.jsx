import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { findLeadById, updateLead } from "../utils/leadsStorage.js";
import LeadForm from "../components/LeadForm.jsx";

export default function EditLead() {
  const { leadId } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);

  useEffect(() => {
    setLead(findLeadById(leadId));
  }, [leadId]);

  if (!lead) {
    return (
      <div className="page-card">
        <div className="card">
          <h2>Lead not found</h2>
          <p>The requested lead cannot be edited because it does not exist.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = (updatedLead) => {
    updateLead({ ...lead, ...updatedLead });
    navigate(`/leads/${lead.id}`, { replace: true });
  };

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Edit lead</span>
          <h1>Update lead information</h1>
          <p className="muted">Adjust details and save changes for the CRM workflow.</p>
        </div>
      </div>

      <div className="card">
        <LeadForm
          initial={lead}
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/leads/${lead.id}`)}
        />
      </div>
    </div>
  );
}
