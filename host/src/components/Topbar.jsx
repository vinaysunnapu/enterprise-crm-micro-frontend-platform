import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bell, Search, Moon, Sun } from "lucide-react";
import { toggleTheme } from "../store/themeSlice.js";

export default function Topbar({ user }) {
  const themeMode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <div className="topbar">
      <div className="topbar-search">
        <Search size={18} className="topbar-icon" />
        <input type="text" placeholder="Search leads, analytics, reports" />
      </div>

      <div className="topbar-actions">
        <button type="button" className="icon-button" onClick={() => dispatch(toggleTheme())}>
          {themeMode === "light" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button type="button" className="icon-button">
          <Bell size={20} />
        </button>

        <div className="topbar-profile">
          <div className="avatar">{user?.avatar || "SK"}</div>
          <div>
            <span>{user?.name || "Vinay"}</span>
            <small>{user?.role || "Sales Manager"}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
