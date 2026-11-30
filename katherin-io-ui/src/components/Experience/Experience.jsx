import React from "react";
import { EXPERIENCE } from "src/content";
import "./Experience.css";

export default function Experience() {
  return (
    <section className="s" id="experience">
      <div className="wrap">
        <div className="s-head">
          <h2>Experience</h2>
          <span className="hand">newest first ↓</span>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((job) => (
            <article
              key={job.company + job.when}
              className={`job ${job.current ? "is-current" : ""}`}
              style={{ "--c": `var(--${job.color})` }}
            >
              <span className="job-node" />
              <div className="job-card">
                <div className="job-tab">
                  <h3>{job.company}</h3>
                  <span className="job-when">{job.when}</span>
                </div>
                <div className="job-body">
                  <p className="job-role">{job.role}</p>
                  <p className="job-where">{job.where}</p>
                  {job.lede && <p className="job-lede">{job.lede}</p>}
                  <ul>
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="job-stack">
                    {job.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
