import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../hooks/useContent.js";

const ids = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
];
function Navbar() {
  const { theme, language, setLanguage, toggleTheme } = useApp();
  const t = useContent();
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">

      <a className="brand" href="#home">
        Sulaiman
      </a>

      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav-links open" : "nav-links"}>
        {t.nav.map((n, i) => (
          <a
            key={n}
            href={`#${ids[i]}`}
            onClick={() => setOpen(false)}
          >
            {n}
          </a>
        ))}
      </nav>

      <div className="nav-actions">

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en">EN</option>
          <option value="pt">PT</option>
        </select>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {theme === "light" ? <Moon /> : <Sun />}
        </button>

      </div>
    </header>
  );
}
export default Navbar;