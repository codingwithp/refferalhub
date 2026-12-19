import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import API from "../services/api";
import ProgramLayout from "../components/ProgramLayout";

const statuses = [
  ["pending", "Pending"],
  ["scheduled", "Scheduled"],
  ["consulted", "Consulted"],
  ["converted", "Converted"],
  ["negative", "Negative"],
  ["rewardsent", "Reward Sent"],
];

export default function CoachDashboard() {
  const navigate = useNavigate();
  const [user] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [referrals, setReferrals] = useState(null);
  const [pipelineError, setPipelineError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!user) return;
    API.get("/coach/pipeline")
      .then(({ data }) => setReferrals(data))
      .catch(() => setPipelineError("Couldn’t load referrals. Refresh the page to try again."));
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;

  const coachLink = `${window.location.origin}/register/${user.coachCode}`;

  function signOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(coachLink);
      setCopyMessage("Invitation link copied.");
    } catch {
      setCopyMessage("Select the invitation link to copy it manually.");
    }
  }

  async function updateStatus(id, status) {
    setPipelineError("");
    setUpdating(true);

    try {
      await API.put(`/coach/referrals/${id}`, { status });
      setReferrals((items) => items.map((item) => item._id === id ? { ...item, status } : item));
      const { data } = await API.get("/coach/pipeline");
      setReferrals(data);
    } catch {
      setPipelineError("Couldn’t refresh the referral status. Check the current status before trying again.");
    } finally {
      setUpdating(false);
    }
  }

  return (
    <ProgramLayout nav={<button className="program-button program-button-outline" onClick={signOut}>Sign Out</button>}>
      <div className="program-dashboard">
        <h1>Coach Dashboard</h1>
        <p>Invite clients and manage consultation bookings and referral leads.</p>
        <div className="program-stack">
          <div className="program-grid program-grid-two">
            <section className="program-card">
              <h2>Invite a Client</h2>
              <label className="program-field">
                <span>Coach invitation link</span>
                <input value={coachLink} readOnly />
              </label>
              <div className="program-actions">
                <button className="program-button" onClick={copyLink}>Copy Invitation Link</button>
                <p role="status">{copyMessage}</p>
              </div>
            </section>
            <section className="program-card">
              <h2>Total Referrals</h2>
              <p className="program-stat">{referrals?.length ?? "—"}</p>
            </section>
          </div>

          <section className="program-card">
            <h2>Referral Pipeline</h2>
            {pipelineError && <p className="program-notice program-notice-error" role="alert">{pipelineError}</p>}
            {!referrals && !pipelineError && <p role="status">Loading referrals…</p>}
            {referrals?.length === 0 && <p>No referrals yet.</p>}
            {referrals?.length > 0 && (
              <div className="program-table-wrap" tabIndex={0} role="region" aria-label="Referral pipeline table">
                <table className="program-table">
                  <thead>
                    <tr>
                      <th>Lead Name</th><th>Phone</th><th>Email</th><th>Goal</th><th>Referred By</th><th>Referrer Email</th><th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {referrals.map((item) => (
                      <tr key={item._id}>
                        <td>{item.leadName}</td>
                        <td>{item.leadPhone}</td>
                        <td>{item.leadEmail}</td>
                        <td>{item.leadGoal}</td>
                        <td>{item.clientName}</td>
                        <td>{item.clientEmail}</td>
                        <td>
                          <select aria-label={`Status for ${item.leadName}`} value={item.status} disabled={updating} onChange={(event) => updateStatus(item._id, event.target.value)}>
                            {statuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </ProgramLayout>
  );
}
