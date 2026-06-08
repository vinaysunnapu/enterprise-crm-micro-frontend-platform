import React from "react";

export default function LeadForm({ initial, onSubmit, onCancel }) {
  const [formState, setFormState] = React.useState({
    name: initial.name || "",
    company: initial.company || "",
    email: initial.email || "",
    phone: initial.phone || "",
    status: initial.status || "New",
    source: initial.source || "Website",
    assignedTo: initial.assignedTo || "Sai Kumar",
    dealValue: initial.dealValue || 0,
    notes: initial.notes || "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ ...initial, ...formState, dealValue: Number(formState.dealValue) });
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label className="input-group">
        <span>Name</span>
        <input name="name" value={formState.name} onChange={handleChange} required />
      </label>

      <label className="input-group">
        <span>Company</span>
        <input name="company" value={formState.company} onChange={handleChange} required />
      </label>

      <label className="input-group">
        <span>Email</span>
        <input name="email" type="email" value={formState.email} onChange={handleChange} required />
      </label>

      <label className="input-group">
        <span>Phone</span>
        <input name="phone" value={formState.phone} onChange={handleChange} required />
      </label>

      <label className="input-group">
        <span>Source</span>
        <select name="source" value={formState.source} onChange={handleChange}>
          <option>Website</option>
          <option>LinkedIn</option>
          <option>Referral</option>
          <option>Cold Email</option>
          <option>Webinar</option>
        </select>
      </label>

      <label className="input-group">
        <span>Status</span>
        <select name="status" value={formState.status} onChange={handleChange}>
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
          <option>Proposal</option>
          <option>Won</option>
          <option>Lost</option>
        </select>
      </label>

      <label className="input-group">
        <span>Assigned to</span>
        <input name="assignedTo" value={formState.assignedTo} onChange={handleChange} />
      </label>

      <label className="input-group">
        <span>Deal value</span>
        <input name="dealValue" type="number" value={formState.dealValue} onChange={handleChange} required />
      </label>

      <label className="input-group full-span">
        <span>Notes</span>
        <textarea name="notes" value={formState.notes} onChange={handleChange} rows="5" />
      </label>

      <div className="form-actions full-span">
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="primary-button">
          Save Lead
        </button>
      </div>
    </form>
  );
}
