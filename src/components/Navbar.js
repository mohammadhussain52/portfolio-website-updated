import React, { useState } from "react";
import { FiBriefcase, FiGrid, FiLayers, FiMail, FiSearch, FiFileText, FiMenu, FiX } from "react-icons/fi";
import { useActiveSection, scrollToId } from "../hooks";

export const navLinks = [
  { id: "experience", label: "Experience", icon: FiBriefcase },
  { id: "projects", label: "Projects", icon: FiGrid },
  { id: "services", label: "Services", icon: FiLayers },
  { id: "contact", label: "Contact", icon: FiMail },
];
const ids = navLinks.map((l) => l.id);

const Navbar = ({ onSearch, onResume }) => {
  const active = useActiveSection(ids);
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (id) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <button className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
          Mohammad<span>.</span>
        </button>

        <div className="nav-pill">
          {navLinks.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-link ${active === id ? "active" : ""}`} onClick={() => go(id)}>
              <Icon /> {label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button className="nav-search" onClick={onSearch} aria-label="Search (Ctrl+K)" title="Search (Ctrl+K)">
            <FiSearch />
          </button>
          <button className="nav-resume" onClick={onResume}>
            <FiFileText /> <span>Resume</span>
          </button>
          <button className="nav-burger" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu" aria-expanded={menuOpen}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <div className={`nav-mobile ${menuOpen ? "open" : ""}`}>
        {navLinks.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-link ${active === id ? "active" : ""}`} onClick={() => go(id)}>
            <Icon /> {label}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
