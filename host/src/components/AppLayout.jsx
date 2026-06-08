import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

export default function AppLayout({ user }) {
  return (
    <div className="layout-shell">
      <Sidebar user={user} />
      <div className="layout-main">
        <Topbar user={user} />
        <main className="page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
