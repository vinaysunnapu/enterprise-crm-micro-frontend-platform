import { loadLeads } from "./analyticsStorage.js";

export function getLeadsData() {
  return loadLeads();
}

export function getRevenueSummary(leads) {
  const totalRevenue = leads.reduce((sum, lead) => sum + lead.dealValue, 0);
  const wonDeals = leads.filter((lead) => lead.status === "Won");
  const lostDeals = leads.filter((lead) => lead.status === "Lost");
  const averageDeal = leads.length ? totalRevenue / leads.length : 0;
  const conversionRate = leads.length
    ? Math.round((wonDeals.length / leads.length) * 100)
    : 0;

  return {
    totalRevenue,
    monthlyRevenue: totalRevenue * 0.12,
    conversionRate,
    wonDeals: wonDeals.length,
    lostDeals: lostDeals.length,
    averageDealSize: averageDeal,
  };
}

export function getMonthlyRevenue(leads) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthly = months.map((month) => ({ month, revenue: Math.round(Math.random() * 80000 + 120000) }));
  return monthly;
}

export function getSourceDistribution(leads) {
  const counts = leads.reduce((acc, lead) => {
    acc[lead.source] = (acc[lead.source] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([source, value]) => ({ name: source, value }));
}

export function getStatusDistribution(leads) {
  const counts = leads.reduce((acc, lead) => {
    acc[lead.status] = (acc[lead.status] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
}

export function getFunnelStages(leads) {
  const stages = ["New", "Contacted", "Qualified", "Proposal", "Won"];
  const counts = stages.map((status) => ({
    status,
    count: leads.filter((lead) => lead.status === status).length,
  }));
  const max = Math.max(...counts.map((item) => item.count), 1);
  return counts.map((item) => ({
    ...item,
    percent: Math.round((item.count / max) * 100),
  }));
}

export function getTeamPerformance(leads) {
  const people = leads.reduce((acc, lead) => {
    const person = lead.assignedTo;
    const entry = acc[person] || { assigned: 0, won: 0, lost: 0, revenue: 0 };
    entry.assigned += 1;
    if (lead.status === "Won") {
      entry.won += 1;
      entry.revenue += lead.dealValue;
    }
    if (lead.status === "Lost") {
      entry.lost += 1;
    }
    acc[person] = entry;
    return acc;
  }, {});

  return Object.entries(people).map(([name, stats]) => ({
    name,
    assignedLeads: stats.assigned,
    wonDeals: stats.won,
    lostDeals: stats.lost,
    revenue: stats.revenue,
    conversionRate: stats.assigned ? Math.round((stats.won / stats.assigned) * 100) : 0,
  }));
}
