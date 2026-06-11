import React, { Suspense, useEffect } from "react";
import { useSelector } from "react-redux";
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import "./App.css";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import LoadingCard from "./components/LoadingCard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { getUser } from "./utils/auth.js";
import { NavigationEventListener } from "./utils/navigationEvents.js";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import Settings from "./pages/Settings.jsx";
import NotFound from "./pages/NotFound.jsx";

const Remote1App = React.lazy(() => import("remote1/Remote1App"));
const Remote2App = React.lazy(() => import("remote2/Remote2App"));

function Remote1Wrapper({ user }) {
  return (
    <ErrorBoundary title="Leads Management">
      <Suspense fallback={<LoadingCard title="Loading Leads Management" />}>
        <Remote1App runningInsideHost={true} user={user} />
      </Suspense>
    </ErrorBoundary>
  );
}

function Remote2Wrapper({ user }) {
  return (
    <ErrorBoundary title="Sales Analytics">
      <Suspense fallback={<LoadingCard title="Loading Sales Analytics" />}>
        <Remote2App runningInsideHost={true} user={user} />
      </Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  const user = getUser();
  const themeMode = useSelector((state) => state.theme.mode);

  useEffect(() => {
    document.body.classList.toggle("theme-light", themeMode === "light");
    document.body.classList.toggle("theme-dark", themeMode === "dark");
  }, [themeMode]);

  return (
    <div className={`app-shell theme-${themeMode}`}>
      <NavigationEventListener />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout user={user} />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard user={user} />} />
            <Route path="leads/*" element={<Remote1Wrapper user={user} />} />
            <Route path="analytics/*" element={<Remote2Wrapper user={user} />} />
            <Route path="profile" element={<Profile user={user} />} />
            <Route path="settings" element={<Settings user={user} />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}
