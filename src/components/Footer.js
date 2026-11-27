import React, { useState } from "react";
import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiCopy, FiCheck } from "react-icons/fi";
import { profile, socials, keywords } from "../data";
import { scrollToId } from "../hooks";
// Black & white cutout portrait (transparent PNG).
import portrait from "../assets/portrait.png";

const socialIcons = { linkedin: FaLinkedinIn, github: FaGithub, whatsapp: FaWhatsapp, email: FiMail };

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = profile.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="footer">
      <div className="marquee keywords">
        <div className="marquee-track slow">
          {[...keywords, ...keywords, ...keywords, ...keywords].map((k, i) => (
            <span key={i} aria-hidden={i >= keywords.length}>
              {k} <em>+</em>
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="footer-card" data-reveal>
          <h2>Have an idea? Let's make it real.</h2>
          <p>Big project or small fix — I'm happy to hear about it.</p>
          <div className="footer-btns">
            <button className="btn btn-white" onClick={() => scrollToId("contact")}>Let's Connect</button>
            <button className="btn btn-ghost" onClick={copyEmail}>
              {copied ? <FiCheck /> : <FiCopy />} {copied ? "Email Copied!" : "Copy Email"}
            </button>
          </div>
          <div className="footer-socials">
            {socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name}>
                  <Icon />
                </a>
              );
            })}
          </div>

          <img className="footer-portrait" src={portrait} alt={profile.fullName} />
          <div className="footer-bottom">
            <span className="footer-sign">{profile.fullName}</span>
            <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
