import { useLocation } from "react-router-dom";
import ProgramLayout, { ProgramBack } from "../components/ProgramLayout";

const rewardSummary = [
  ["Successful Referral Conversion", "₹500 Amazon Voucher"],
  ["Duplicate Referral", "No Reward"],
  ["Weekly Wellness Classes", "Minimum 2 Classes"],
  ["Monthly Mega Event", "Mandatory Once Per Month"],
  ["Fake / Invalid Referral", "Disqualified"],
];

export default function RulesPage() {
  const { state } = useLocation();

  return (
    <ProgramLayout>
      <ProgramBack to={state?.fromDashboard ? "/client-dashboard" : "/referral"}>
        {state?.fromDashboard ? "My Dashboard" : "Refer & Earn"}
      </ProgramBack>
      <div className="program-rules program-stack">
        <div className="program-dashboard">
          <h1>Rules &amp; Benefits</h1>
          <p>Referral Factory</p>
        </div>

        <section className="program-card">
          <h2>Referral Reward</h2>
          <div className="program-rules-note">
            <h3>₹500 Amazon Gift Voucher</h3>
            <p>Refer a friend, family member, colleague, or acquaintance to our Wellness Program and earn rewards when they successfully join.</p>
          </div>
          <h4>The voucher will be issued only after the referred person:</h4>
          <ul>
            <li>Attends the consultation/session</li>
            <li>Joins any of our wellness programs</li>
            <li>Completes the registration/payment process</li>
            <li>Remains active in the program for the required period</li>
          </ul>
        </section>

        <section className="program-card">
          <h2>Referral Eligibility Rules</h2>
          <div className="program-rule">
            <h3>1. Successful Conversion Required</h3>
            <p>A referral is considered successful only when the referred person enrolls in our wellness program. Only successful conversions qualify for referral rewards.</p>
          </div>
          <div className="program-rule">
            <h3>2. Duplicate Referral Policy</h3>
            <p>If multiple people refer the same individual, the reward will be issued only to the first referral recorded in our system.</p>
            <div className="program-rules-note">
              <h3>Example</h3>
              <p>June 1: Person A refers Ravi. June 3: Person B refers Ravi.</p>
              <p>If Ravi joins, Person A receives the reward.</p>
            </div>
          </div>
          <div className="program-rule">
            <h3>3. Referral Must Be Genuine</h3>
            <ul>
              <li>Be genuinely interested in improving health and wellness</li>
              <li>Provide correct contact details</li>
              <li>Be willing to attend wellness sessions and consultations</li>
            </ul>
            <p className="program-notice program-notice-error">Fake, incorrect, or self-generated referrals will not qualify.</p>
          </div>
        </section>

        <section className="program-card">
          <h2>Community Participation Requirements</h2>
          <div className="program-grid program-grid-two">
            <div className="program-rules-note">
              <h3>Weekly Wellness Classes</h3>
              <p>Attend at least <strong>2 Wellness Classes</strong> every week.</p>
            </div>
            <div className="program-rules-note">
              <h3>Monthly Mega Event</h3>
              <p>Attend our <strong>Big Wellness Event</strong> once every month.</p>
              <ul>
                <li>Success stories</li>
                <li>Health education</li>
                <li>Recognition &amp; rewards</li>
                <li>Community networking</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="program-card">
          <h2>Referral Factory Mission</h2>
          <ul>
            <li>Lose weight healthily</li>
            <li>Gain healthy weight</li>
            <li>Improve energy levels</li>
            <li>Build healthy habits</li>
            <li>Join a supportive community</li>
          </ul>
        </section>

        <section className="program-card">
          <h2>Reward Summary</h2>
          <div className="program-table-wrap" tabIndex={0} role="region" aria-label="Reward summary table">
            <table className="program-table">
              <thead><tr><th>Activity</th><th>Reward / Requirement</th></tr></thead>
              <tbody>
                {rewardSummary.map(([activity, requirement]) => (
                  <tr key={activity}><td>{activity}</td><td>{requirement}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </ProgramLayout>
  );
}
