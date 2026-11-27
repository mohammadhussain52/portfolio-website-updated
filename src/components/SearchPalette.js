import React, { useEffect, useMemo, useRef, useState } from "react";
import { FiSearch, FiX, FiHome, FiFileText, FiCornerDownLeft, FiArrowUpRight, FiCopy } from "react-icons/fi";
import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiCode, FiTool, FiLayers } from "react-icons/fi";
import { navLinks } from "./Navbar";
import { projects, socials, profile } from "../data";
import { scrollToId } from "../hooks";

const socialIcons = { linkedin: FaLinkedinIn, github: FaGithub, whatsapp: FaWhatsapp, email: FiMail };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const SearchPalette = ({ open, onClose, onResume }) => {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const items = useMemo(
    () => [
      { group: "Navigation", label: "Home", icon: FiHome, run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
      ...navLinks.map((l) => ({ group: "Navigation", label: l.label, icon: l.icon, run: () => scrollToId(l.id) })),
      { group: "Navigation", label: "Skills & Tools", icon: FiTool, keywords: "stack react wordpress shopify", run: () => scrollToId("skills") },
      { group: "Navigation", label: "How I Work", icon: FiLayers, keywords: "process", run: () => scrollToId("process") },
      { group: "Actions", label: "View / Download Resume", icon: FiFileText, keywords: "cv resume download", run: onResume },
      {
        group: "Actions",
        label: "Copy Email Address",
        icon: FiCopy,
        keywords: profile.email,
        run: () => navigator.clipboard?.writeText(profile.email),
      },
      ...projects.map((p) => ({
        group: "Projects",
        label: p.name,
        hint: p.key === "custom" ? "Custom" : p.key === "shopify" ? "Shopify" : "WordPress",
        icon: FiCode,
        keywords: p.key,
        external: true,
        run: () => window.open(p.link, "_blank", "noopener"),
      })),
      ...socials.map((s) => ({
        group: "Social Links",
        label: s.name,
        icon: socialIcons[s.icon],
        external: true,
        run: () => window.open(s.url, "_blank", "noopener"),
      })),
    ],
    [onResume]
  );

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return items.filter((i) => i.group !== "Projects");
    return items.filter((i) => `${i.label} ${i.group} ${i.hint || ""} ${i.keywords || ""}`.toLowerCase().includes(term));
  }, [q, items]);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  useEffect(() => setSel(0), [q]);

  useEffect(() => {
    listRef.current?.querySelector(".cmd-item.sel")?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  if (!open) return null;

  const run = (item) => {
    if (!item) return;
    onClose();
    setTimeout(item.run, 60);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[sel]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  let lastGroup = null;
  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="cmd" role="dialog" aria-modal="true" aria-label="Search" onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKeyDown}>
        <div className="cmd-head">
          <span className="cmd-title">
            Quick Search <i className="dot" />
          </span>
          <span className="kbd">ESC</span>
          <button className="icon-btn" onClick={onClose} aria-label="Close search"><FiX /></button>
        </div>
        <div className="cmd-input">
          <FiSearch />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sections, projects, links…"
            aria-label="Search"
          />
          {q && <button className="icon-btn sm" onClick={() => setQ("")} aria-label="Clear"><FiX /></button>}
        </div>

        <div className="cmd-list" ref={listRef}>
          {results.length === 0 && <p className="cmd-empty">No results for “{q}”.</p>}
          {results.map((item, idx) => {
            const Icon = item.icon;
            const header = item.group !== lastGroup ? <div className="cmd-group" key={`g-${item.group}`}>{item.group}</div> : null;
            lastGroup = item.group;
            return (
              <React.Fragment key={`${item.group}-${slug(item.label)}`}>
                {header}
                <button className={`cmd-item ${idx === sel ? "sel" : ""}`} onMouseEnter={() => setSel(idx)} onClick={() => run(item)}>
                  <Icon className="cmd-ico" />
                  <span className="cmd-label">{item.label}</span>
                  {item.hint && <span className="cmd-hint">{item.hint}</span>}
                  {item.external ? <FiArrowUpRight className="cmd-end" /> : idx === sel && <FiCornerDownLeft className="cmd-end" />}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        <div className="cmd-foot">
          <span><span className="kbd">↑</span><span className="kbd">↓</span> navigate</span>
          <span><span className="kbd">↵</span> select</span>
          <span className="push"><span className="kbd">Ctrl</span><span className="kbd">K</span> to open</span>
        </div>
      </div>
    </div>
  );
};

export default SearchPalette;
