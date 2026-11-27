import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiSend } from "react-icons/fi";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm("service_w7bjvnv", "template_8ugc6ws", form.current, { publicKey: "yTkQ5nrDNvPNAr84e" })
      .then(
        () => {
          setStatus("sent");
          e.target.reset();
        },
        (err) => {
          console.error("EmailJS error:", err?.status, err?.text || err);
          setStatus("error");
        }
      );
  };

  return (
    <section id="contact" className="section section-gray">
      <div className="container contact-wrap">
        <div className="section-head left" data-reveal>
          <h2 className="section-title">Let's build something</h2>
          <p className="section-sub">
            Looking for a developer for your next website or store? Send me a message and I'll get back to you within a day.
          </p>
        </div>

        <form className="card contact-form" ref={form} onSubmit={sendEmail} data-reveal>
          <div className="row2">
            <input type="text" name="user_name" placeholder="Your name" required />
            <input type="email" name="user_email" placeholder="Your email" required />
          </div>
          <input type="text" name="your_subject" placeholder="What would you like to discuss?" />
          <textarea name="message" rows={5} placeholder="Tell me about your project" required />
          <button type="submit" className="btn btn-dark" disabled={status === "sending"}>
            <FiSend /> {status === "sending" ? "Sending…" : "Send Message"}
          </button>
          {status === "sent" && <p className="form-note ok">Thanks — your message was sent!</p>}
          {status === "error" && <p className="form-note err">Something went wrong. Please try WhatsApp or email instead.</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
