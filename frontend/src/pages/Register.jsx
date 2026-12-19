import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import ProgramLayout, { ProgramForm } from "../components/ProgramLayout";
import ProgramPassword from "../components/ProgramPassword";

export default function Register() {
  const { coachCode } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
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
      const { data } = await API.post("/auth/register", { ...form, coachCode });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/client-dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ProgramLayout>
      <ProgramForm title="Create Your Account" description="Use your coach’s invitation to join Refer & Earn and get your own referral link.">
        <form className="program-fields" onSubmit={handleSubmit}>
          <label className="program-field">
            <span>Full name</span>
            <input name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
          </label>
          <label className="program-field">
            <span>Email address</span>
            <input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
          </label>
          <label className="program-field">
            <span>Phone number (optional)</span>
            <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} />
          </label>
          <ProgramPassword value={form.password} onChange={handleChange} autoComplete="new-password" />
          {error && <p className="program-notice program-notice-error" role="alert">{error}</p>}
          <button className="program-button" type="submit" disabled={submitting}>
            {submitting ? "Creating account…" : "Create Account"}
          </button>
        </form>
        <p className="program-form-footer">Already have an account? <Link className="program-link" to="/login">Sign In</Link></p>
      </ProgramForm>
    </ProgramLayout>
  );
}
