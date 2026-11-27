import React, { useEffect, useState } from "react";
import { FiDownload, FiX, FiExternalLink, FiFileText } from "react-icons/fi";
import { profile } from "../data";

const ResumeModal = ({ open, onClose }) => {
  const [available, setAvailable] = useState(null); // null = checking

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    // Check that the PDF really exists (the dev server returns index.html for missing files).
    fetch(profile.resumeUrl, { method: "HEAD" })
      .then((r) => setAvailable(r.ok && (r.headers.get("content-type") || "").includes("pdf")))
      .catch(() => setAvailable(false));

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="resume-modal" role="dialog" aria-modal="true" aria-label="Resume" onMouseDown={(e) => e.stopPropagation()}>
        <div className="resume-head">
          <span className="cmd-title"><FiFileText /> {profile.fullName} — Resume</span>
          <div className="resume-actions">
            {available && (
              <>
                <a className="btn btn-light sm" href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <FiExternalLink /> <span>Open</span>
                </a>
                <a className="btn btn-dark sm" href={profile.resumeUrl} download={profile.resumeFileName}>
                  <FiDownload /> <span>Download</span>
                </a>
              </>
            )}
            <button className="icon-btn" onClick={onClose} aria-label="Close resume"><FiX /></button>
          </div>
        </div>

        <div className="resume-body">
          {available === null && <p className="resume-empty">Loading…</p>}
          {available === false && (
            <div className="resume-empty">
              <FiFileText size={40} />
              <h3>Resume coming soon</h3>
              <p>The CV hasn't been uploaded yet. In the meantime, feel free to get in touch.</p>
              <a className="btn btn-dark" href={profile.whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp</a>
            </div>
          )}
          {available && <iframe title="Resume" src={`${profile.resumeUrl}#view=FitH`} />}
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
