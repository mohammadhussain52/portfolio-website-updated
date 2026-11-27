import React, { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data";

const tabs = [
  { key: "all", label: "All" },
  { key: "wordpress", label: "WordPress" },
  { key: "shopify", label: "Shopify" },
  { key: "custom", label: "Custom" },
];
const PAGE = 9;

const Projects = () => {
  const [tab, setTab] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const filtered = tab === "all" ? projects : projects.filter((p) => p.key === tab);
  const visible = showAll ? filtered : filtered.slice(0, PAGE);

  return (
    <section id="projects" className="section container">
      <div className="section-head" data-reveal>
        <h2 className="section-title">Recent Projects</h2>
        <p className="section-sub">Websites and stores I've built for clients around the world.</p>
      </div>

      <div className="tabs" data-reveal>
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab ${tab === t.key ? "active" : ""}`}
            onClick={() => {
              setTab(t.key);
              setShowAll(false);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="proj-grid" key={tab}>
        {visible.map((p, i) => (
          <a
            className="proj-card"
            id={`project-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            key={p.name}
            style={{ "--i": i }}
          >
            <div className="proj-img">
              <img src={p.img} alt={p.name} loading="lazy" />
            </div>
            <div className="proj-info">
              <div>
                <h3>{p.name}</h3>
                <span>{p.key === "custom" ? "Custom build" : p.key === "shopify" ? "Shopify" : "WordPress"}</span>
              </div>
              <span className="proj-arrow"><FiArrowUpRight /></span>
            </div>
          </a>
        ))}
      </div>

      {filtered.length > PAGE && (
        <div className="center" data-reveal>
          <button className="btn btn-light" onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show Less" : `View All ${filtered.length} Projects`}
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;
