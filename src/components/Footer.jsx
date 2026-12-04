import {
  Linkedin,
  Mail,
  ArrowUp,
} from "lucide-react";

import {
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa";

import { useContent } from "../hooks/useContent.js";

export default function Footer() {
  const t = useContent();

  return (
    <footer className="footer">

      <div className="footer-socials">

        <a
          href="https://github.com/slimandiv-prog/"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub className="github-icon" />
        </a>

        <a
          href="https://linkedin.com/in/sulaiman-daudi-04599a422"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin className="linkedin-icon" />
        </a>
        <a
          href="mailto:sulaiman.j.daudi@gmail.com"
          aria-label="Email"
        >
          <Mail className="email-icon" />
        </a>

        <a
          href="https://wa.me/5511975161996"
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
        >
          <FaWhatsapp className="whatsapp-icon" />
        </a>

      </div>

      <a
        href="#home"
        className="back-to-top"
        aria-label="Back to top"
      >
        <ArrowUp />
      </a>
<div className="footer-bottom">
  <p>© 2026 Sulaiman Daudi. {t.copyright}</p>
</div>

    </footer>
  );
}
