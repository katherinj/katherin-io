import React from "react";
import { IN_PROGRESS, STAGES } from "src/content";
import "./InProgress.css";

function StageTrack({ stage }) {
  return (
    <ol className="stages" aria-label={`Stage: ${STAGES[stage]}`}>
      {STAGES.map((label, i) => (
        <li
          key={label}
          className={[i <= stage && "is-done", i === stage && "is-current"].filter(Boolean).join(" ")}
        >
          {label}
        </li>
      ))}
    </ol>
  );
}

export default function InProgress() {
  return (
    <section className="s" id="in-progress">
      <div className="wrap">
        <div className="s-head">
          <h2>Under development</h2>
          <span className="hand">what I&rsquo;m building right now</span>
        </div>

        <div className="wip-grid">
          {IN_PROGRESS.map((p) => (
            <article key={p.name} className="wip" style={{ "--c": `var(--${p.color})` }}>
              <div className="wip-win">
                <div className="win-chrome">
                  <i />
                  <i />
                  <i />
                  <span className="win-url">{p.url}</span>
                </div>
                <div className="win-shot">
                  <img src={p.image} alt={`${p.name} demo`} loading="lazy" />
                </div>
              </div>
              <h3>{p.name}</h3>
              <span className="tape">{p.tag}</span>
              <p className="wip-concept">{p.concept}</p>
              <StageTrack stage={p.stage} />
              <p className="wip-status">
                <b>Where I&rsquo;m at:</b> {p.status}
              </p>
              <div className="wip-foot">
                <div className="stack-line">{p.stack.join(" · ")}</div>
                <a className="chip ghost" href={p.code} target="_blank" rel="noopener noreferrer">
                  code ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
