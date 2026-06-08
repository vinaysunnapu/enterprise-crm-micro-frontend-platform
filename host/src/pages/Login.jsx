import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { login, isAuthenticated } from "../utils/auth.js";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("admin@crm.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const fromPath = location.state?.from || "/dashboard";

  useEffect(() => {
    if (isAuthenticated()) {
      navigate(fromPath, { replace: true });
    }
  }, [fromPath, navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login({ email, password });
    if (result.success) {
      navigate(fromPath, { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <span className="auth-badge">Enterprise CRM</span>
        <h1>Sign in to your dashboard</h1>
        <p className="muted">Use admin@crm.com / admin123 to continue.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="input-group">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label className="input-group">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          {error && <div className="alert-text">{error}</div>}

          <button type="submit" className="primary-button full-width">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
