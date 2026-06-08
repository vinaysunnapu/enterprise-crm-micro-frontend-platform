export default function PipelineColumn({ title, leads }) {
  return (
    <div className="pipeline-column">
      <h3>{title}</h3>
      <div className="pipeline-list">
        {leads.map((lead) => (
          <div key={lead.id} className="pipeline-card">
            <div className="pipeline-card-title">
              <strong>{lead.name}</strong>
              <span>${lead.dealValue.toLocaleString()}</span>
            </div>
            <p>{lead.company}</p>
            <small>{lead.assignedTo}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
