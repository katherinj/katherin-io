import React, { useState } from "react";
import { BADGE_TOOLS, LINKS, NOW } from "src/content";
import "./Hero.css";

const RING_LENGTH = 2 * Math.PI * 46; // circumference of the badge text path
const MAX_CHARS = 36; // roughly what fits around the ring at this font size

/** Shuffle the tool list and take as many as fit around the badge, e.g. "JAVA · REACT · SQL · PLAYWRIGHT · ". */
function pickBadgeText() {
  const pool = [...BADGE_TOOLS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  let text = "";
  let count = 0;
  for (const tool of pool) {
    const piece = `${tool.toUpperCase()} · `;
    if (text.length + piece.length > MAX_CHARS) continue;
    text += piece;
    if (++count === 5) break;
  }
  return text;
}

export default function Hero() {
  const [badgeText] = useState(pickBadgeText);

  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="sticker">software engineer · nyc</span>
            <h1>
              Katherin
              <br />
              <span className="last">
                Jimenez
                <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 14 C 60 4, 120 18, 180 9 S 270 6, 296 12" />
                </svg>
              </span>
            </h1>
            <p className="intro">
              <b>Full-stack developer</b> in New York. I build web apps end to end, from Java / Spring
              Boot services to React front ends, and lately I&rsquo;ve been deep in{" "}
              <b>AI-assisted automation</b> that takes whole categories of manual work off a
              team&rsquo;s plate.
            </p>
            <div className="hero-btns">
              <a className="btn primary" href="#projects">
                see my work ↓
              </a>
              <a className="btn" href={LINKS.resume} target="_blank" rel="noopener noreferrer">
                résumé ↗
              </a>
            </div>
          </div>

          <div className="portrait">
            <div className="portrait-block" />
            <div className="portrait-frame">
              <img src="/profile.jpg" alt="Katherin Jimenez" />
            </div>
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <circle cx="60" cy="60" r="58" fill="var(--card)" stroke="var(--ink)" strokeWidth="2" />
                <text fontFamily="Space Mono, monospace" fontSize="10.5" fontWeight="700" fill="var(--ink)" letterSpacing="2">
                  {/* textLength spreads any length of text evenly so the loop always closes */}
                  <textPath href="#badge-circle" textLength={RING_LENGTH - 4} lengthAdjust="spacing">
                    {badgeText}
                  </textPath>
                </text>
              </svg>
              <div className="badge-core">✿</div>
            </div>
            <div className="note hand">
              hi, that&rsquo;s me!
              <svg width="70" height="40" viewBox="0 0 70 40" aria-hidden="true">
                <path
                  d="M4 6 C 20 30, 40 34, 64 26 M56 18 L65 26 L54 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="ticket">
          <div className="ticket-label">NOW</div>
          <div>
            <small>
              <span className="live-dot" />
              {NOW.title}
            </small>
            <ul className="now-list">
              {NOW.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <small>current projects</small>
            <p className="now-blurb">{NOW.projectsBlurb}</p>
            <a className="chip" href="#in-progress" style={{ "--c": "var(--pink)" }}>
              learn more ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
