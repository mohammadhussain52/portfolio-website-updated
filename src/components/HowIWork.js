import React from "react";
import { FiZap, FiCode, FiTrendingUp } from "react-icons/fi";
import { workSteps } from "../data";

const icons = { bulb: FiZap, code: FiCode, rocket: FiTrendingUp };

const HowIWork = () => (
  <section id="process" className="section section-gray">
    <div className="container">
      <div className="section-head" data-reveal>
        <h2 className="section-title">How I Work</h2>
        <p className="section-sub">A simple process from first idea to launch.</p>
      </div>
      <div className="process-grid">
        {workSteps.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <article className="process-card" key={s.title} data-reveal style={{ "--delay": `${i * 0.1}s` }}>
              <span className="process-num">0{i + 1}</span>
              <span className="process-ico"><Icon /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default HowIWork;
