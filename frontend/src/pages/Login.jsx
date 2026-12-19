import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import ProgramLayout, { ProgramBack, ProgramForm } from "../components/ProgramLayout";
import ProgramPassword from "../components/ProgramPassword";

const dashboards = { superadmin: "/superadmin", coach: "/dashboard" };

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await API.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate(dashboards[data.user.role] ?? "/client-dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Invalid credentials");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ProgramLayout>
      <ProgramBack to="/referral">Refer &amp; Earn</ProgramBack>
      <ProgramForm title="Sign In" description="Access your account and manage your referrals.">
        <form className="program-fields" onSubmit={handleSubmit}>
          <label className="program-field">
            <span>Email address</span>
            <input name="email" type="email" autoComplete="username" value={form.email} onChange={handleChange} required />
          </label>
          <ProgramPassword value={form.password} onChange={handleChange} autoComplete="current-password" />
          {error && <p className="program-notice program-notice-error" role="alert">{error}</p>}
          <button className="program-button" type="submit" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </ProgramForm>
    </ProgramLayout>
  );
}
