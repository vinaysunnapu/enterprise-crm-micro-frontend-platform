import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Activity,
  BarChart3,
  FileText,
  LayoutDashboard,
  Settings,
  ShoppingBag,
  User,
  Users,
  LogOut,
} from "lucide-react";
import { logout } from "../utils/auth.js";

export default function Sidebar({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    isActive ? "sidebar-link active" : "sidebar-link";

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">CRM</div>
        <div>
          <h1>Enterprise CRM</h1>
          <p>Microfrontend platform</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={linkClass}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <NavLink to="/leads" className={linkClass}>
          <ShoppingBag size={18} /> Leads
        </NavLink>
        <NavLink to="/leads/pipeline" className={linkClass}>
          <Activity size={18} /> Pipeline
        </NavLink>
        <NavLink to="/analytics" className={linkClass}>
          <BarChart3 size={18} /> Analytics
        </NavLink>
        <NavLink to="/analytics/revenue" className={linkClass}>
          <FileText size={18} /> Reports
        </NavLink>
        <NavLink to="/profile" className={linkClass}>
          <User size={18} /> Profile
        </NavLink>
        <NavLink to="/settings" className={linkClass}>
          <Settings size={18} /> Settings
        </NavLink>
      </nav>

      <button type="button" className="sidebar-logout" onClick={handleLogout}>
        <LogOut size={18} /> Logout
      </button>

      <div className="sidebar-footer">
        <p>{user?.name}</p>
        <small>{user?.role}</small>
      </div>
    </aside>
  );
}
