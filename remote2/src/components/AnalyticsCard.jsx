export default function AnalyticsCard({ label, value, detail }) {
  return (
    <div className="analytics-card">
      <span className="eyebrow">{label}</span>
      <h2>{value}</h2>
      <p className="muted">{detail}</p>
    </div>
  );
}
