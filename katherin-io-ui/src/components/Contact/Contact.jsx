import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { LINKS } from "src/content";
import "./Contact.css";

const EMAILJS = {
  service: "service_bi44eqo",
  template: "template_wslic96",
  publicKey: "RoCUV7dkt-TDx_Yg1",
};

const BUTTON_TEXT = {
  idle: "mail it →",
  sending: "sending…",
  sent: "mailed! talk soon ✓",
  error: "didn't send, try again",
};

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    emailjs.sendForm(EMAILJS.service, EMAILJS.template, form, EMAILJS.publicKey).then(
      () => {
        setStatus("sent");
        form.reset();
      },
      () => setStatus("error"),
    );
  };

  return (
    <section className="s contact" id="contact">
      <div className="wrap">
        <div className="s-head">
          <h2>Say hi</h2>
          <span className="hand">send me a postcard</span>
        </div>

        <div className="postcard">
          <form className="pc-left" onSubmit={handleSubmit}>
            <p className="pc-hi">Hi Katherin,</p>
            <textarea name="message" aria-label="Message" placeholder="I saw your site and…" required />
            <div className="pc-sig">
              <label>
                <input name="name" placeholder="your name" required />
                <span>from</span>
              </label>
              <label>
                <input name="email" type="email" placeholder="your email" required />
                <span>reply to</span>
              </label>
            </div>
            <button className="btn primary" type="submit" disabled={status === "sending"}>
              {BUTTON_TEXT[status]}
            </button>
          </form>

          <div className="pc-right">
            <div className="postmark" aria-hidden="true">
              NEW YORK
              <br />
              NY
              <br />· {new Date().getFullYear()} ·
            </div>
            <div className="stamp" aria-hidden="true">
              <div>
                <b>kj</b>
                <small>FIRST CLASS</small>
              </div>
            </div>
            <div className="address">
              <p>Katherin Jimenez</p>
              <p>
                <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              </p>
              <p>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                  linkedin ↗
                </a>
              </p>
              <p>
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                  github ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
