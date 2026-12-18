import React, { useState } from "react";
import "./Navbar.css";

const LINKS = [
  ["double dat", "#double-dat"],
  ["experience", "#experience"],
  ["projects", "#projects"],
  ["in progress", "#in-progress"],
  ["toolbox", "#toolbox"],
  ["say hi", "#contact"],
];

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="logo" href="#top" aria-label="Back to top">
          kj
        </a>

        <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Sections">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className={`switch ${dark ? "is-dark" : ""}`}
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={dark}
          />
          <button
            className="menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? "close" : "menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
