import { useNavigate } from "react-router-dom";
import { addLead } from "../utils/leadsStorage.js";
import LeadForm from "../components/LeadForm.jsx";

export default function AddLead({ runningInsideHost }) {
  const navigate = useNavigate();

  const handleSubmit = (lead) => {
    const id = `L-${Date.now()}`;
    addLead({ ...lead, id, createdAt: new Date().toISOString().split("T")[0], lastContacted: new Date().toISOString().split("T")[0] });
    navigate("/leads", { replace: true });
  };

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">New lead</span>
          <h1>Add a new lead</h1>
          <p className="muted">Collect lead details and save directly to the CRM dataset.</p>
        </div>
      </div>

      <div className="card">
        <LeadForm
          initial={{}}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/leads")}
        />
      </div>
    </div>
  );
}
