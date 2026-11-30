import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} Katherin Jimenez</span>
        <span>designed &amp; coded by me in New York</span>
      </div>
    </footer>
  );
}
