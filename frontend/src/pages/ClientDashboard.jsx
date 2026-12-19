import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa6";
import API from "../services/api";
import ProgramLayout from "../components/ProgramLayout";

export default function ClientDashboard() {
  const navigate = useNavigate();
  const [user] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [copyMessage, setCopyMessage] = useState("");
  const [referrals, setReferrals] = useState(null);
  const [rewardCount, setRewardCount] = useState(null);
  const [referralsError, setReferralsError] = useState(false);
  const [rewardsError, setRewardsError] = useState(false);

  useEffect(() => {
    if (!user) return;
    API.get("/client/referrals")
      .then(({ data }) => setReferrals(data))
      .catch(() => setReferralsError(true));
    API.get("/client/reward-count")
      .then(({ data }) => setRewardCount(data.rewardCount))
      .catch(() => setRewardsError(true));
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;

  const referralLink = `${window.location.origin}/ref/${user.referralCode}`;

  function signOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopyMessage("Referral link copied.");
    } catch {
      setCopyMessage("Select the referral link to copy it manually.");
    }
  }

  return (
    <ProgramLayout nav={<button className="program-button program-button-outline" onClick={signOut}>Sign Out</button>}>
      <div className="program-dashboard">
        <h1>Welcome, {user.name}</h1>
        <p>Share your referral link and track your referrals and rewards.</p>
        <div className="program-stack">
          <section className="program-card">
            <h2>Your Referral Link</h2>
            <label className="program-field">
              <span>Share this link with friends</span>
              <input value={referralLink} readOnly />
            </label>
            <div className="program-actions">
              <button className="program-button" onClick={copyLink}>Copy Referral Link</button>
              <p role="status">{copyMessage}</p>
            </div>
          </section>

          <div className="program-grid program-grid-two">
            <section className="program-card">
              <h2>Referral Code</h2>
              <p className="program-stat">{user.referralCode}</p>
            </section>
            <section className="program-card">
              <h2>Referral Rewards Earned</h2>
              {rewardsError ? <p role="alert">Couldn’t load rewards.</p> : <p className="program-stat">{rewardCount ?? "…"}</p>}
            </section>
          </div>

          <section className="program-card">
            <h2>My Referrals</h2>
            {referralsError && <p role="alert">Couldn’t load referrals. Refresh the page to try again.</p>}
            {!referralsError && !referrals && <p role="status">Loading referrals…</p>}
            {referrals?.length === 0 && <p>No referrals yet.</p>}
            {referrals?.length > 0 && (
              <div className="program-table-wrap" tabIndex={0} role="region" aria-label="My referrals table">
                <table className="program-table">
                  <thead><tr><th>Name</th><th>Email</th><th>Status</th></tr></thead>
                  <tbody>
                    {referrals.map((item) => (
                      <tr key={item._id}><td>{item.leadName}</td><td>{item.leadEmail}</td><td>{item.status}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="program-card">
            <h2>Referral Resources</h2>
            <div className="program-actions">
              <Link className="program-link" to="/rules" state={{ fromDashboard: true }}>Rules &amp; Benefits</Link>
              <a className="program-link" href="https://whatsapp.com/channel/0029Va5brUbKbYMPxtNJfO3G" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" /> Join Our WhatsApp Channel
              </a>
            </div>
          </section>
        </div>
      </div>
    </ProgramLayout>
  );
}
