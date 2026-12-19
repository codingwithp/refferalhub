import { useState } from "react";
import ProgramLayout, { ProgramBack, ProgramForm } from "../components/ProgramLayout";
import API from "../services/api";

const fields = [
  { name: "fullName", label: "Full name", autoComplete: "name", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", required: true },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", required: true },
  { name: "age", label: "Age", inputMode: "numeric" },
  { name: "city", label: "City", autoComplete: "address-level2" },
];
const occupations = [
  "Student", "Working Professional", "Homemaker", "Business", "Fitness Enthusiast", "Retired", "Other",
];

export default function CareerApply() {
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitting(true);
    setNotice(null);
    try {
      await API.post("/career/apply", Object.fromEntries(new FormData(form)));
      form.reset();
      setNotice({ text: "Application received. Our team will contact you." });
    } catch {
      setNotice({ error: true, text: "We couldn’t submit your application. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ProgramLayout>
      <ProgramBack to="/career">Career &amp; Franchise</ProgramBack>
      <ProgramForm title="Apply Now" description="Tell us a little about yourself. Our team will contact you about the Wellness Career & Nutrition Club Franchise Program.">
        <form className="program-fields" onSubmit={handleSubmit}>
          <div className="program-grid program-grid-two">
            {fields.map(({ label, ...field }) => (
              <label className="program-field" key={field.name}>
                <span>{label}{!field.required && " (optional)"}</span>
                <input {...field} />
              </label>
            ))}
            <label className="program-field">
              <span>Occupation (optional)</span>
              <select name="occupation" defaultValue="">
                <option value="">Select occupation</option>
                {occupations.map((occupation) => <option key={occupation}>{occupation}</option>)}
              </select>
            </label>
          </div>
          <label className="program-field">
            <span>Why do you want to join? (optional)</span>
            <textarea name="reason" rows={4} />
          </label>
          {notice && (
            <p className={notice.error ? "program-notice program-notice-error" : "program-notice"} role={notice.error ? "alert" : "status"}>
              {notice.text}
            </p>
          )}
          <button type="submit" className="program-button" disabled={submitting}>
            {submitting ? "Submitting…" : "Submit Application"}
          </button>
        </form>
      </ProgramForm>
    </ProgramLayout>
  );
}
