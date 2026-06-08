import { initialLeads } from "../data/analyticsData.js";

const STORAGE_KEY = "crm_leads";

export function loadLeads() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialLeads));
    return initialLeads;
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialLeads));
    return initialLeads;
  }
}
