export default function Profile({ user }) {
  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Profile</span>
          <h1>Sales manager account</h1>
          <p className="muted">Review your profile details and team access below.</p>
        </div>
      </div>

      <div className="card profile-card">
        <div className="profile-summary">
          <div className="avatar-large">{user?.avatar || "SK"}</div>
          <div>
            <h2>{user?.name}</h2>
            <p>{user?.role}</p>
            <small>{user?.email}</small>
          </div>
        </div>

        <div className="profile-details">
          <div>
            <h3>Team access</h3>
            <p>Sales leadership, pipeline management, customer relationships.</p>
          </div>
          <div>
            <h3>Account status</h3>
            <p>Active</p>
          </div>
          <div>
            <h3>Location</h3>
            <p>Bengaluru, India</p>
          </div>
        </div>
      </div>
    </div>
  );
}
