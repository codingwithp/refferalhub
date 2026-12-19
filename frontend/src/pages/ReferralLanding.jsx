import { useState } from "react";
import { useParams } from "react-router-dom";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import API from "../services/api";
import ProgramLayout, { ProgramForm } from "../components/ProgramLayout";

const scheduleUrl = "https://weight-loss-factory.dayschedule.com/30-minutes-one-on-one-weight-lossgain-call";
const goals = [
  "🎯 Weight Loss", "💪 Weight Gain", "⚡ Energy & Fitness", "🌱 Healthy Lifestyle", "🧴 Skin Health",
];

export default function ReferralLanding() {
  const { code } = useParams();
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  async function handleBooking(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    window.open(scheduleUrl, "_blank", "noopener,noreferrer");

    setSubmitting(true);
    setNotice(null);
    try {
      await API.post("/bookings", { referralCode: code, ...fields });
      form.reset();
      setNotice({ text: "We received your details. Choose a time in the scheduling tab to finish booking." });
    } catch (error) {
      setNotice({ error: true, text: error.response?.data?.message || "We couldn’t save your referral details. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ProgramLayout>
      <ProgramForm title="Free Wellness Consultation" description="Meet one-on-one with a coach for guidance on nutrition, weight management, fitness, and healthy habits.">
        <form className="program-fields" onSubmit={handleBooking}>
          <label className="program-field">
            <span>Full name</span>
            <input name="leadName" autoComplete="name" required />
          </label>
          <div className="program-grid program-grid-two">
            <label className="program-field">
              <span>Phone number</span>
              <input name="leadPhone" type="tel" autoComplete="tel" required />
            </label>
            <label className="program-field">
              <span>Email address</span>
              <input name="leadEmail" type="email" autoComplete="email" required />
            </label>
          </div>
          <label className="program-field">
            <span>Your wellness goal</span>
            <select name="leadGoal" defaultValue="" required>
              <option value="" disabled>Select your goal</option>
              {goals.map((goal) => <option key={goal}>{goal}</option>)}
            </select>
          </label>
          {notice && (
            <p className={notice.error ? "program-notice program-notice-error" : "program-notice"} role={notice.error ? "alert" : "status"}>
              {notice.text}
            </p>
          )}
          <button className="program-button" type="submit" disabled={submitting}>
            {submitting ? "Saving your details…" : "Continue to Scheduling"} <FaArrowUpRightFromSquare aria-hidden="true" />
          </button>
        </form>
      </ProgramForm>
    </ProgramLayout>
  );
}
