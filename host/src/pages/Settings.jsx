export default function Settings() {
  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Settings</span>
          <h1>Platform configuration</h1>
          <p className="muted">Manage application settings and workspace preferences.</p>
        </div>
      </div>

      <div className="card settings-card">
        <div className="input-group">
          <span>Notifications</span>
          <label className="switch">
            <input type="checkbox" defaultChecked />
            <span className="slider" />
          </label>
        </div>

        <div className="input-group">
          <span>Dark mode</span>
          <label className="switch">
            <input type="checkbox" />
            <span className="slider" />
          </label>
        </div>

        <div className="input-group">
          <span>Data sync</span>
          <p className="muted">Auto-sync analytics data from local storage.</p>
        </div>

        <button className="primary-button">Save preferences</button>
      </div>
    </div>
  );
}
