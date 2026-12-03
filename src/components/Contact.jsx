import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { useContent } from "../hooks/useContent.js";

const ACCESS_KEY = "f4692a1d-ea4c-48ba-9d78-b30df2cfa54c";

export default function Contact() {
  const t = useContent();
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      console.log("RESPONSE:", json);

      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <section className="contact wrap" id="contact">
      <div className="contact-header">
        <p className="eyebrow">CONTACT</p>
        <h2>{t.contact}</h2>
        <p className="muted">{t.contactText}</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="contact-item">
            <Mail />
            <div>
              <h3>{t.emailLabel}</h3>
              <p>sulaiman.j.daudi@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <MapPin />
            <div>
              <h3>{t.locationLabel}</h3>
              <p>Brazil</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder={t.namePlaceholder}
              required
            />
            <input
              type="email"
              name="email"
              placeholder={t.emailPlaceholder}
              required
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder={t.titlePlaceholder}
            required
          />

          <textarea
            name="message"
            placeholder={t.messagePlaceholder}
            required
          />

          <input
            type="checkbox"
            name="botcheck"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : t.sendMessage}
            <Send size={17} />
          </button>

          {status === "success" && (
            <p className="form-msg success">Message sent successfully!</p>
          )}
          {status === "error" && (
            <p className="form-msg error">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}