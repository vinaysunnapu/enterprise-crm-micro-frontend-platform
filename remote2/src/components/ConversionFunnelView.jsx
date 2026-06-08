export default function ConversionFunnelView({ stages }) {
  return (
    <div className="funnel-card">
      {stages.map((stage) => (
        <div key={stage.status} className="funnel-stage">
          <div>
            <strong>{stage.status}</strong>
            <p className="muted">{stage.count} leads</p>
          </div>
          <div className="funnel-bar">
            <div className="funnel-fill" style={{ width: `${stage.percent}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
