import { Link } from "react-router-dom";
import { FaArrowRight, FaCheck, FaGraduationCap } from "react-icons/fa6";
import ProgramLayout from "../components/ProgramLayout";

const applicants = [
  "Fresh graduates", "Homemakers", "Working professionals", "Fitness enthusiasts",
  "People looking for a second income", "Aspiring entrepreneurs",
];
const curriculum = [
  "Nutrition & wellness education", "Client consultation & customer service",
  "Business development", "Lead generation", "Marketing & branding",
  "Sales & communication skills", "Online & offline business operations",
];
const benefits = [
  "₹3,500 monthly stipend + performance incentives", "Complimentary healthy breakfast",
  "Lifestyle Day seminar pass", "Practical business training", "Personal mentorship",
  "Build your own customer base", "Proven online & offline business system",
];
const growth = [
  "Wellness trainee", "Independent wellness coach", "25–30 active customers",
  "Nutrition Club franchise owner", "Business leader",
];
const support = [
  "Proven business model", "Marketing support", "Personal mentorship",
  "Customer acquisition system", "Flexible work options", "Low-investment business",
];

function Checklist({ items }) {
  return (
    <ul className="program-checklist">
      {items.map((item) => (
        <li key={item}><FaCheck aria-hidden="true" /> {item}</li>
      ))}
    </ul>
  );
}

export default function Career() {
  return (
    <ProgramLayout nav={<Link to="/career-apply" className="program-button program-button-outline">Apply Now</Link>}>
      <section className="program-hero">
        <div>
          <p className="program-label">Career &amp; Franchise</p>
          <h1>Build a career <em>in wellness.</em></h1>
          <p>
            Learn how to run a wellness business, earn while you train, and work toward
            owning an independent Nutrition Club.
          </p>
          <div className="program-actions">
            <Link to="/career-apply" className="program-button">
              Apply Now <FaArrowRight aria-hidden="true" />
            </Link>
            <a className="program-link" href="#training">Explore Training</a>
          </div>
        </div>
        <aside className="program-spotlight">
          <span className="program-icon"><FaGraduationCap aria-hidden="true" /></span>
          <h2>Training Details</h2>
          <dl className="program-details">
            <div><dt>Duration</dt><dd>3 months, performance based</dd></div>
            <div><dt>Hours</dt><dd>7:30 AM–10:30 AM</dd></div>
            <div><dt>Format</dt><dd>In-person Nutrition Club training</dd></div>
          </dl>
        </aside>
      </section>

      <section className="program-section" id="training">
        <h2>What the Program Offers</h2>
        <div className="program-grid program-grid-two">
          <article className="program-card"><h3>What You’ll Learn</h3><Checklist items={curriculum} /></article>
          <article className="program-card"><h3>Training Benefits</h3><Checklist items={benefits} /></article>
          <article className="program-card"><h3>Who Can Apply?</h3><Checklist items={applicants} /></article>
          <article className="program-card"><h3>Why Choose Us?</h3><Checklist items={support} /></article>
        </div>
      </section>

      <section className="program-section program-grid program-grid-two">
        <article className="program-card">
          <h2>Career Growth Path</h2>
          <ol className="program-timeline">
            {growth.map((stage) => <li key={stage}>{stage}</li>)}
          </ol>
        </article>
        <article className="program-card program-income">
          <h2>Income Potential</h2>
          <strong>₹50,000 – ₹1,00,000+</strong>
          <p>Income depends on consistency, customer acquisition, leadership, and business performance.</p>
        </article>
      </section>

      <section className="program-banner">
        <h2>Apply for the Wellness Career Program</h2>
        <Link to="/career-apply" className="program-button program-button-light">
          Apply Now <FaArrowRight aria-hidden="true" />
        </Link>
      </section>
    </ProgramLayout>
  );
}
