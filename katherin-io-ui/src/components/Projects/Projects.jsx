import React from "react";
import { PROJECTS } from "src/content";
import "./Projects.css";

export default function Projects() {
  return (
    <section className="s projects" id="projects">
      <div className="wrap">
        <div className="s-head">
          <h2>Projects</h2>
          <span className="hand">things I made outside of work</span>
        </div>

        <div className="p-grid">
          {PROJECTS.map((p) => (
            <article key={p.title} className="win" style={{ "--c": `var(--${p.color})` }}>
              <div className="win-chrome">
                <i />
                <i />
                <i />
                <span className="win-url">{p.url}</span>
              </div>
              <div className="win-shot">
                <img src={p.image} alt={`${p.title} demo`} loading="lazy" />
              </div>
              <div className="win-info">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="stack-line">{p.stack.join(" · ")}</div>
                <div className="win-links">
                  <a className="chip" href={p.live.href} target="_blank" rel="noopener noreferrer">
                    {p.live.label} ↗
                  </a>
                  <a className="chip ghost" href={p.code} target="_blank" rel="noopener noreferrer">
                    code ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
