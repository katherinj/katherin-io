import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { LINKS } from "src/content";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-wave" aria-hidden="true">
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
      </div>
      <div className="footer-icons">
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ "--c": "var(--blue)" }}>
          <FaLinkedin />
        </a>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" style={{ "--c": "var(--lav)" }}>
          <FaGithub />
        </a>
        <a href={`mailto:${LINKS.email}`} aria-label="Email" style={{ "--c": "var(--pink)" }}>
          <FaEnvelope />
        </a>
      </div>
      <p className="footer-copy">&copy; {new Date().getFullYear()} Katherin Jimenez</p>
      <p className="footer-made">
        designed &amp; built with <span className="footer-heart">♥</span>
      </p>
    </footer>
  );
}
