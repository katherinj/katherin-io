import React from "react";
import { FEATURED } from "src/content";
import "./Featured.css";

/** The headline side project, with its launch progress. */
export default function Featured() {
  const f = FEATURED;
  return (
    <section className="s featured" id="double-dat">
      <div className="wrap">
        <div className="s-head">
          <h2>{f.name}</h2>
          <span className="hand">{f.note}</span>
        </div>

        <div className="feat-grid">
          <a
            className="feat-win"
            href={f.site.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${f.site.label}`}
          >
            <div className="win-chrome">
              <i />
              <i />
              <i />
              <span className="win-url">{f.site.label}</span>
            </div>
            <img src={f.image} alt={f.imageAlt} width="1280" height="800" />
          </a>

          <div>
            <p className="feat-pitch">{f.pitch}</p>
            <ul className="feat-points">
              {f.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="stack-line">{f.stack.join(" · ")}</div>
            <div className="feat-links">
              <a className="btn primary" href={f.site.href} target="_blank" rel="noopener noreferrer">
                visit {f.site.label} ↗
              </a>
              <a className="btn" href={f.code} target="_blank" rel="noopener noreferrer">
                code ↗
              </a>
            </div>
          </div>
        </div>

        <ol className="feat-track" aria-label="Launch progress">
          {f.milestones.map((m) => (
            <li key={m.label} className={m.done ? "is-done" : ""}>
              <small>{m.when}</small>
              <b>{m.label}</b>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
