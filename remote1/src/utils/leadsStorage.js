import { initialLeads } from "../data/leadsData.js";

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

export function saveLeads(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

export function findLeadById(leadId) {
  const leads = loadLeads();
  return leads.find((lead) => lead.id === leadId);
}

export function addLead(lead) {
  const leads = loadLeads();
  const nextLeads = [lead, ...leads];
  saveLeads(nextLeads);
  return nextLeads;
}

export function updateLead(updated) {
  const leads = loadLeads();
  const nextLeads = leads.map((lead) => (lead.id === updated.id ? updated : lead));
  saveLeads(nextLeads);
  return nextLeads;
}

export function deleteLead(leadId) {
  const leads = loadLeads();
  const nextLeads = leads.filter((lead) => lead.id !== leadId);
  saveLeads(nextLeads);
  return nextLeads;
}
