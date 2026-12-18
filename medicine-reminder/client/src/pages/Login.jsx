import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import AuthLayout from "../components/AuthLayout.jsx";
import InputField from "../components/InputField.jsx";
import { MailIcon, LockIcon, ArrowRightIcon, AlertIcon } from "../components/Icons.jsx";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const { token, login } = useAuth();
  const navigate = useNavigate();

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Email and password are required");
      return;
    }

    setSaving(true);
    try {
      const data = await apiRequest("/auth/login", "POST", formData);
      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to see today's medicines.">
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <p className="alert alert-error">
            <AlertIcon size={18} /> {error}
          </p>
        )}

        <InputField
          name="email"
          label="Email address"
          type="email"
          icon={<MailIcon size={18} />}
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
        />

        <InputField
          name="password"
          label="Password"
          type="password"
          icon={<LockIcon size={18} />}
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          autoComplete="current-password"
        />

        <button className="btn btn-block" type="submit" disabled={saving}>
          {saving ? "Signing in..." : "Sign in"} {!saving && <ArrowRightIcon size={18} />}
        </button>
      </form>

      <p className="auth-switch">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
