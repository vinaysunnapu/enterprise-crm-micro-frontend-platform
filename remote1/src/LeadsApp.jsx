import { Link, Route, Routes } from "react-router-dom";
import LeadsHome from "./pages/LeadsHome.jsx";
import LeadsList from "./pages/LeadsList.jsx";
import LeadDetails from "./pages/LeadDetails.jsx";
import AddLead from "./pages/AddLead.jsx";
import EditLead from "./pages/EditLead.jsx";
import PipelineBoard from "./pages/PipelineBoard.jsx";

export default function LeadsApp({ runningInsideHost = false, user }) {
  return (
    <div className="remote-shell">
      <header className="remote-header">
        <div>
          <p className="eyebrow">Leads Management</p>
          <h1>Enterprise CRM Lead Operations</h1>
          <p className="muted">Manage pipeline, review opportunities, and convert customers.</p>
        </div>
        <nav className="remote-nav">
          <Link to="">Overview</Link>
          <Link to="leads">Leads</Link>
          <Link to="new">Add Lead</Link>
          <Link to="pipeline">Pipeline</Link>
        </nav>
      </header>

      <div className="remote-content">
        <Routes>
          <Route index element={<LeadsHome runningInsideHost={runningInsideHost} user={user} />} />
          <Route path="leads" element={<LeadsList runningInsideHost={runningInsideHost} user={user} />} />
          <Route path="new" element={<AddLead runningInsideHost={runningInsideHost} user={user} />} />
          <Route path=":leadId" element={<LeadDetails runningInsideHost={runningInsideHost} user={user} />} />
          <Route path=":leadId/edit" element={<EditLead runningInsideHost={runningInsideHost} user={user} />} />
          <Route path="pipeline" element={<PipelineBoard runningInsideHost={runningInsideHost} user={user} />} />
        </Routes>
      </div>
    </div>
  );
}
