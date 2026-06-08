const HOST_URL = "http://localhost:3000";
const ANALYTICS_URL = "http://localhost:3002";

export function navigateToGlobalPath(path, runningInsideHost) {
  if (runningInsideHost) {
    window.dispatchEvent(
      new CustomEvent("mfe:navigate", {
        detail: { path },
      })
    );
    return;
  }

  window.location.href = `${HOST_URL}${path}`;
}

export function navigateToAnalyticsStandalone(path) {
  const analyticsPath = path.replace(/^\/analytics/, "");
  window.location.href = `${ANALYTICS_URL}${analyticsPath}`;
}

export function navigateToHostDashboard(runningInsideHost) {
  navigateToGlobalPath("/dashboard", runningInsideHost);
}
