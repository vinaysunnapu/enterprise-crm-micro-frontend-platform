const HOST_URL = "http://localhost:3000";
const LEADS_URL = "http://localhost:3001";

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

export function navigateToLeadsStandalone(path) {
  const leadPath = path.replace(/^\/leads/, "");
  window.location.href = `${LEADS_URL}${leadPath}`;
}

export function navigateToHostDashboard(runningInsideHost) {
  navigateToGlobalPath("/dashboard", runningInsideHost);
}
