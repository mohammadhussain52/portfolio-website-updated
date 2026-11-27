import React from "react";
import { FaWordpress, FaShopify } from "react-icons/fa";
import { FiCode, FiArrowUpRight } from "react-icons/fi";
import { services } from "../data";
import { scrollToId } from "../hooks";

const icons = { wordpress: FaWordpress, shopify: FaShopify, code: FiCode };
const tints = ["#eef2ff", "#fff3e8", "#eafaf0"];

const Services = () => (
  <section id="services" className="section container">
    <div className="section-head" data-reveal>
      <h2 className="section-title">Ways to Work Together</h2>
      <p className="section-sub">Different needs, one developer who sees them through.</p>
    </div>
    <div className="svc-grid">
      {services.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <article className="card svc-card" key={s.title} data-reveal style={{ "--delay": `${i * 0.1}s` }}>
            <span className="svc-ico" style={{ background: tints[i] }}><Icon /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="svc-foot">
              <span className="svc-price">{s.price}</span>
              <button className="svc-go" onClick={() => scrollToId("contact")} aria-label={`Contact me about ${s.title}`}>
                <FiArrowUpRight />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

export default Services;
