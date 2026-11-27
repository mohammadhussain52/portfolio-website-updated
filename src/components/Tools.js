import React from "react";
import { tools } from "../data";

const Tools = () => (
  <section id="skills" className="section section-gray">
    <div className="container section-head" data-reveal>
      <h2 className="section-title">Tools & Capabilities</h2>
      <p className="section-sub">The stack I use to design, build and ship.</p>
    </div>
    <div className="marquee" data-reveal>
      <div className="marquee-track">
        {[...tools, ...tools].map((t, i) => (
          <div className="tool-chip" key={i} aria-hidden={i >= tools.length}>
            <img src={t.img} alt="" />
            <span>{t.name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Tools;
