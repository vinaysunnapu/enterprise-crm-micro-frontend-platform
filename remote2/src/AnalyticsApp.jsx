import { Link, Route, Routes } from "react-router-dom";
import AnalyticsOverview from "./pages/AnalyticsOverview.jsx";
import RevenueAnalytics from "./pages/RevenueAnalytics.jsx";
import ConversionFunnel from "./pages/ConversionFunnel.jsx";
import TeamPerformance from "./pages/TeamPerformance.jsx";
import Reports from "./pages/Reports.jsx";

export default function AnalyticsApp({ runningInsideHost = false, user }) {
  return (
    <div className="remote-shell">
      <header className="remote-header">
        <div>
          <p className="eyebrow">Sales Analytics</p>
          <h1>Enterprise CRM Reporting</h1>
          <p className="muted">Track revenue, conversion, and team performance in one view.</p>
        </div>
        <nav className="remote-nav">
          <Link to="">Overview</Link>
          <Link to="revenue">Revenue</Link>
          <Link to="conversion">Conversion</Link>
          <Link to="team">Team</Link>
          <Link to="reports">Reports</Link>
        </nav>
      </header>

      <div className="remote-content">
        <Routes>
          <Route index element={<AnalyticsOverview runningInsideHost={runningInsideHost} user={user} />} />
          <Route path="revenue" element={<RevenueAnalytics runningInsideHost={runningInsideHost} />} />
          <Route path="conversion" element={<ConversionFunnel runningInsideHost={runningInsideHost} />} />
          <Route path="team" element={<TeamPerformance runningInsideHost={runningInsideHost} />} />
          <Route path="reports" element={<Reports runningInsideHost={runningInsideHost} />} />
        </Routes>
      </div>
    </div>
  );
}
