import React, { useEffect, useRef, useState } from "react";
import { FaWordpress, FaShopify, FaReact, FaWhatsapp, FaPhp, FaShoppingBag, FaJs } from "react-icons/fa";
import { FiMonitor } from "react-icons/fi";
import { profile } from "../data";

// Icons shown either side of each role, in the same order as profile.roles.
const roleIcons = [
  [FaWordpress, FaPhp], // WordPress Developer
  [FaShopify, FaShoppingBag], // Shopify Developer
  [FaReact, FaJs], // Front-end Developer
];

// A pair of eyes whose pupils follow the cursor.
const Eyes = () => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 400);
      setOffset({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
    };
    window.addEventListener("mousemove", onMove);
    const t = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 4200);
    return () => {
      window.removeEventListener("mousemove", onMove);
      clearInterval(t);
    };
  }, []);

  const pupil = { transform: `translate(${offset.x * 28}%, ${offset.y * 28}%)` };
  return (
    <div className="eyes" ref={ref} aria-hidden="true">
      {["left", "right"].map((side) => (
        <div key={side} className={`eye eye-${side} ${blink ? "blink" : ""}`}>
          <div className="pupil" style={pupil}>
            <span className="glint" />
          </div>
        </div>
      ))}
    </div>
  );
};

const Hero = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  const [Prev, Next] = roleIcons[i];

  return (
    <section id="home" className="hero container">
      <p className="hero-greet hero-in" style={{ "--d": "0.9s" }}>
        <span className="wave">👋</span> Hello
      </p>
      <h1 className="hero-title hero-in" style={{ "--d": "1s" }}>
        I'm <strong>{profile.name}</strong>
      </h1>

      <div className="hero-roles hero-in" style={{ "--d": "1.1s" }}>
        <span className="role-side" key={`p${i}`}><Prev /></span>
        <span className="role-chip" key={`r${i}`}>
          <span className="role-spark">✦</span> {profile.roles[i]}
        </span>
        <span className="role-side right" key={`n${i}`}><Next /></span>
      </div>

      <p className="hero-sub hero-in" style={{ "--d": "1.2s" }}>
        {profile.tagline} <b>{profile.taglineBold}</b> <FiMonitor className="inline-ico" />
      </p>

      <a className="btn btn-dark hero-in" style={{ "--d": "1.3s" }} href={profile.whatsapp} target="_blank" rel="noreferrer">
        <FaWhatsapp className="btn-ico-green" /> Let's Talk About Your Project
      </a>

      <div className="hero-in" style={{ "--d": "1.4s" }}>
        <Eyes />
      </div>
    </section>
  );
};

export default Hero;
