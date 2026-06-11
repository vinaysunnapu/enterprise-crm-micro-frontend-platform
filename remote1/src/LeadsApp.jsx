import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Route, Routes } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import LeadsHome from "./pages/LeadsHome.jsx";
import LeadsList from "./pages/LeadsList.jsx";
import LeadDetails from "./pages/LeadDetails.jsx";
import AddLead from "./pages/AddLead.jsx";
import EditLead from "./pages/EditLead.jsx";
import PipelineBoard from "./pages/PipelineBoard.jsx";
import { toggleTheme } from "./store/themeSlice.js";

export default function LeadsApp({ runningInsideHost = false, user }) {
  const themeMode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  useEffect(() => {
    document.body.classList.toggle("theme-light", themeMode === "light");
    document.body.classList.toggle("theme-dark", themeMode === "dark");
  }, [themeMode]);

  return (
    <div className={`remote-shell theme-${themeMode}`}>
      <header className="remote-header">
        <div>
          <p className="eyebrow">Leads Management</p>
          <h1>Enterprise CRM Lead Operations</h1>
          <p className="muted">Manage pipeline, review opportunities, and convert customers.</p>
        </div>
        <div className="remote-header-right">
          <button type="button" className="icon-button" onClick={() => dispatch(toggleTheme())}>
            {themeMode === "light" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <nav className="remote-nav">
            <Link to="">Overview</Link>
            <Link to="leads">Leads</Link>
            <Link to="new">Add Lead</Link>
            <Link to="pipeline">Pipeline</Link>
          </nav>
        </div>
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
