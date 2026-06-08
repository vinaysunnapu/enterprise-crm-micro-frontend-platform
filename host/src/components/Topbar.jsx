import React from "react";
import { Bell, Search } from "lucide-react";

export default function Topbar({ user }) {
  return (
    <div className="topbar">
      <div className="topbar-search">
        <Search size={18} className="topbar-icon" />
        <input type="text" placeholder="Search leads, analytics, reports" />
      </div>

      <div className="topbar-actions">
        <button type="button" className="icon-button">
          <Bell size={20} />
        </button>

        <div className="topbar-profile">
          <div className="avatar">{user?.avatar || "SK"}</div>
          <div>
            <span>{user?.name || "Sai Kumar"}</span>
            <small>{user?.role || "Sales Manager"}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
