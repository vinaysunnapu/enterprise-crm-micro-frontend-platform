import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Route, Routes } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import AnalyticsOverview from "./pages/AnalyticsOverview.jsx";
import RevenueAnalytics from "./pages/RevenueAnalytics.jsx";
import ConversionFunnel from "./pages/ConversionFunnel.jsx";
import TeamPerformance from "./pages/TeamPerformance.jsx";
import Reports from "./pages/Reports.jsx";
import { toggleTheme } from "./store/themeSlice.js";

export default function AnalyticsApp({ runningInsideHost = false, user }) {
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
          <p className="eyebrow">Sales Analytics</p>
          <h1>Enterprise CRM Reporting</h1>
          <p className="muted">Track revenue, conversion, and team performance in one view.</p>
        </div>
        <div className="remote-header-right">
          <button type="button" className="icon-button" onClick={() => dispatch(toggleTheme())}>
            {themeMode === "light" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <nav className="remote-nav">
            <Link to="">Overview</Link>
            <Link to="revenue">Revenue</Link>
            <Link to="conversion">Conversion</Link>
            <Link to="team">Team</Link>
            <Link to="reports">Reports</Link>
          </nav>
        </div>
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
