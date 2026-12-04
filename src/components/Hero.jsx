import {
  ArrowUpRight,
  Linkedin,
  Mail,
} from "lucide-react";

import {
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa";

import { useContent } from "../hooks/useContent.js";

export default function Hero() {
  const t = useContent();

  return (
    <section className="hero wrap" id="home">
      <div>
        <p className="eyebrow">{t.greeting}</p>

        <h1>
          Sulaiman<span></span>
        </h1>

        <h2>{t.role}</h2>

        <p className="muted">{t.intro}</p>

        <div className="actions">
          <a className="btn orange" href="#projects">
            {t.viewProjects}
            <ArrowUpRight />
          </a>

       
        </div>

        <div className="social">
          <a
            href="https://github.com/slimandiv-prog"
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
            aria-label="Linkedin"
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
      </div>

      <div className="hero-art">
        

        <div className="avatar">
         
          
<img
  src={`${import.meta.env.BASE_URL}profile.png`}
  alt="Sulaiman Daudi"
/>       </div>
      </div>

    </section>
  );
}
