import React, { useEffect, useRef, useState } from "react";
import { EDUCATION, TOOLBOX } from "src/content";
import "./Toolbox.css";

const ALL_KEYS = TOOLBOX.flatMap((row) => row.keys.map(([name, note]) => ({ name, note })));

/** Click a keycap (or type its first letter) to "run" it on the little screen. */
function Keyboard() {
  const [active, setActive] = useState(null);
  const [typed, setTyped] = useState("");
  const [pressed, setPressed] = useState(null);
  const cycle = useRef({});

  const press = (key) => {
    setActive(key);
    setPressed(key.name);
    setTimeout(() => setPressed((p) => (p === key.name ? null : p)), 140);
  };

  // type the command out one character at a time
  useEffect(() => {
    if (!active) return;
    const word = active.name.toLowerCase().replace(/\s+/g, "-");
    let i = 0;
    setTyped("");
    const id = setInterval(() => {
      i += 1;
      setTyped(word.slice(0, i));
      if (i >= word.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, [active]);

  // letter shortcuts; repeat a letter to cycle (J → Java, JavaScript, JUnit)
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      const letter = e.key.toLowerCase();
      const matches = ALL_KEYS.filter((k) => k.name[0].toLowerCase() === letter);
      if (!matches.length) return;
      cycle.current[letter] = ((cycle.current[letter] ?? -1) + 1) % matches.length;
      press(matches[cycle.current[letter]]);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const done = active && typed.length >= active.name.length;

  return (
    <div className="kb">
      <div className="screen" aria-live="polite">
        <span className="screen-prompt">katherin@toolbox:~$</span>{" "}
        <span className="screen-cmd">{active ? typed : "press any key"}</span>
        <span className="screen-caret" />
        <div className="screen-out">
          {active ? (done ? `→ ${active.note}` : " ") : "each key shows where I’ve actually used it."}
        </div>
      </div>

      {TOOLBOX.map((row) => (
        <div className="kb-row" key={row.label} style={{ "--c": `var(--${row.tint})` }}>
          <span className="kb-label">{row.label}</span>
          <div className="keys">
            {row.keys.map(([name, note]) => (
              <button
                key={name}
                type="button"
                className={[
                  "key",
                  active?.name === name && "is-on",
                  pressed === name && "is-pressed",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => press({ name, note })}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Toolbox() {
  return (
    <section className="s" id="toolbox">
      <div className="wrap">
        <div className="s-head">
          <h2>Toolbox</h2>
          <span className="hand">go ahead, press a key</span>
        </div>

        <Keyboard />

        <div className="idcard">
          <div className="idcard-side">
            <div>
              <small>GO</small>
              <div className="idcard-big">NJIT</div>
              <div className="idcard-mascot">Highlanders</div>
              <small>CLASS OF 2025</small>
            </div>
          </div>
          <div className="idcard-main">
            <h3>{EDUCATION.school}</h3>
            <p className="idcard-degree">{EDUCATION.degree}</p>
            <p className="idcard-course">{EDUCATION.coursework}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
