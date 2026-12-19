import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import "../Program.css";

export default function ProgramLayout({ children, nav }) {
  return (
    <div className="program">
      <header className="program-header">
        <nav className="program-wrap program-nav" aria-label="Page navigation">
          <Link to="/" className="program-brand">
            <img src="/logo.jpeg" alt="" width="44" height="44" />
            <span>Weight Loss Factory</span>
          </Link>
          {nav}
        </nav>
      </header>
      <main className="program-wrap program-main">{children}</main>
      <footer className="program-footer">
        <div className="program-wrap">
          <span>© 2026 Weight Loss Factory</span>
          <a href="/#contact">Contact Us</a>
        </div>
      </footer>
    </div>
  );
}

export function ProgramBack({ to, children }) {
  return (
    <Link to={to} className="program-link program-back">
      <FaArrowLeft aria-hidden="true" /> {children}
    </Link>
  );
}

export function ProgramForm({ title, description, children }) {
  return (
    <div className="program-form-layout">
      <div className="program-form-intro">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      <div className="program-card program-form-card">{children}</div>
    </div>
  );
}
