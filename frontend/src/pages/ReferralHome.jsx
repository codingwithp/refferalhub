import { Link } from "react-router-dom";
import { FaArrowRight, FaGift, FaLink, FaUserPlus } from "react-icons/fa6";
import ProgramLayout from "../components/ProgramLayout";

const steps = [
  {
    title: "Share your link",
    description: "Send your unique referral link to a friend by WhatsApp, email, or social media.",
    Icon: FaLink,
  },
  {
    title: "Your friend joins",
    description: "They use your link to connect with Weight Loss Factory and enroll in a wellness program.",
    Icon: FaUserPlus,
  },
  {
    title: "Earn a reward",
    description: "Track your referrals and rewards in your dashboard as friends join.",
    Icon: FaGift,
  },
];

export default function ReferralHome() {
  return (
    <ProgramLayout nav={
      <div className="program-nav-links">
        <a className="program-link" href="#how">How It Works</a>
        <Link className="program-button program-button-outline" to="/login">Sign In</Link>
      </div>
    }>
      <section className="program-hero">
        <div>
          <p className="program-label">Refer &amp; Earn</p>
          <h1>Give health.<br /><em>Get rewarded.</em></h1>
          <p>
            Share Weight Loss Factory with friends who could use support with their wellness goals.
            Earn rewards when eligible referrals join.
          </p>
          <div className="program-actions">
            <Link className="program-button" to="/login">
              Start Referring <FaArrowRight aria-hidden="true" />
            </Link>
            <Link className="program-link" to="/rules">Rules &amp; Benefits</Link>
          </div>
        </div>
        <aside className="program-spotlight">
          <span className="program-icon"><FaGift aria-hidden="true" /></span>
          <p className="program-label">Referral reward</p>
          <strong>₹500</strong>
          <p>Amazon gift voucher for each qualifying referral.</p>
          <Link className="program-link" to="/rules">See eligibility <FaArrowRight aria-hidden="true" /></Link>
        </aside>
      </section>

      <section id="how" className="program-section">
        <h2>How It Works</h2>
        <ol className="program-grid program-grid-three program-steps">
          {steps.map(({ title, description, Icon }) => (
            <li className="program-card" key={title}>
              <span className="program-icon"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="program-banner">
        <div>
          <h2>Ready to Start Referring?</h2>
          <p>Sign in to find your personal referral link and track your rewards.</p>
        </div>
        <Link className="program-button program-button-light" to="/login">
          Sign In <FaArrowRight aria-hidden="true" />
        </Link>
      </section>
    </ProgramLayout>
  );
}
