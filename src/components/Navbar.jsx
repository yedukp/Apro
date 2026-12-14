import { useState } from "react";

const links = ["Products", "Resources", "Pricing", "Blog"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="logo">
        <span className="logo-dot" />
        <span className="logo-dot half" />
        <span className="logo-text">apro</span>
      </div>

      <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link}>
              <a href="#">{link}</a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a href="#" className="login">Log in</a>
          <button className="btn btn-outline">Request a demo</button>
          <button className="btn btn-dark">Apply now</button>
        </div>
      </div>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen((o) => !o)}
        aria-expanded={menuOpen}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </nav>
  );
}