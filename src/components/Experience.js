import React, { useState } from "react";
import { FiCalendar, FiBriefcase, FiMapPin, FiBookOpen } from "react-icons/fi";
import { experience, education } from "../data";

const tabs = ["All", "WordPress", "Shopify"];

const Experience = () => {
  const [tab, setTab] = useState("All");
  const items = tab === "All" ? experience : experience.filter((e) => e.tag === tab);

  return (
    <section id="experience" className="section container">
      <div className="section-head" data-reveal>
        <h2 className="section-title">Career Experience</h2>
        <p className="section-sub">Where I've worked and what I've built.</p>
      </div>

      <div className="tabs" data-reveal>
        {tabs.map((t) => (
          <button
            key={t}
            className={`tab ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
            aria-pressed={tab === t}
          >
            {t}
            <span className="tab-count">
              {t === "All" ? experience.length : experience.filter((e) => e.tag === t).length}
            </span>
          </button>
        ))}
      </div>

      {/* The grid stays mounted for the scroll reveal; cards re-animate on every tab change. */}
      <div data-reveal>
      <div className="exp-grid" key={tab}>
        {items.map((e, i) => (
          <article className="card exp-card exp-anim" key={e.company} style={{ "--i": i }}>
            <div className="exp-logo">{e.company.charAt(0)}</div>
            <h3 className="exp-role">{e.role}</h3>
            <div className="exp-meta">
              <span><FiBriefcase /> {e.company}</span>
              <span><FiCalendar /> {e.period}</span>
              {e.location && <span><FiMapPin /> {e.location}</span>}
            </div>
            <p className="exp-desc">{e.description}</p>
            <span className="pill-tag">{e.tag}</span>
          </article>
        ))}
      </div>
      </div>

      <div className="section-head edu-head" data-reveal>
        <h2 className="section-title">Academic Journey</h2>
        <p className="section-sub">The foundation behind how I learn and build.</p>
      </div>
      <div className="edu-grid">
        {education.map((ed, i) => (
          <div className="edu-item" key={ed.degree} data-reveal style={{ "--delay": `${i * 0.1}s` }}>
            <span className="edu-ico"><FiBookOpen /></span>
            <h3>{ed.school}</h3>
            <p>{ed.degree}</p>
            <span className="pill-tag">{ed.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
