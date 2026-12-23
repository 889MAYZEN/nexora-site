
import { useState } from "react";
import { NavLink, Routes, Route, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  Menu,
  X,
  Globe,
  ChevronDown
} from "lucide-react";
import { useTranslation } from "react-i18next";

import Home from "./pages/Home";
import Features from "./pages/Features";
import Demo from "./pages/Demo";
import Download from "./pages/Download";
import Community from "./pages/Community";
import About from "./pages/About";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { i18n } = useTranslation();
  const location = useLocation();

  const isFrench = i18n.resolvedLanguage === "fr";

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    localStorage.setItem("nexora-language", language);
  };

  const closeMenu = () => setMenuOpen(false);

  const links = [
    { to: "/", label: isFrench ? "Accueil" : "Home" },
    { to: "/features", label: isFrench ? "Fonctionnalités" : "Features" },
    { to: "/demo", label: isFrench ? "Démonstration" : "Demo" },
    { to: "/about", label: isFrench ? "À propos" : "About" },
    { to: "/community", label: isFrench ? "Communauté" : "Community" }
  ];

  return (
    <div className="site">
      <header className="navbar">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <div className="brand-icon">N</div>
          <span>
            NEXORA<span className="brand-dot">.</span>
          </span>
        </NavLink>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="language-wrapper">
            <Globe size={15} />

            <select
              className="language-select"
              value={isFrench ? "fr" : "en"}
              onChange={(event) => changeLanguage(event.target.value)}
              aria-label="Choose language"
            >
              <option value="en">EN</option>
              <option value="fr">FR</option>
            </select>

            <ChevronDown size={13} />
          </div>

          <NavLink to="/download" className="nav-cta">
            {isFrench ? "Téléchargement" : "Download"}
            <ArrowUpRight size={16} />
          </NavLink>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>

      <div key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/download" element={<Download />} />
          <Route path="/about" element={<About />} />
          <Route path="/community" element={<Community />} />
        </Routes>
      </div>

      <footer className="footer">
        <div className="footer-main">
          <NavLink to="/" className="brand" onClick={closeMenu}>
            <div className="brand-icon">N</div>
            <span>
              NEXORA<span className="brand-dot">.</span>
            </span>
          </NavLink>

          <p>
            {isFrench
              ? "Un univers gaming. Une expérience connectée."
              : "One gaming universe. One connected experience."}
          </p>

          <NavLink to="/download" className="footer-download">
            {isFrench ? "Découvrir NEXORA" : "Discover NEXORA"}
            <ArrowUpRight size={16} />
          </NavLink>
        </div>

        <div className="footer-bottom">
          <span>
            {isFrench
              ? "© 2026 NEXORA. TOUS DROITS RÉSERVÉS."
              : "© 2026 NEXORA. ALL RIGHTS RESERVED."}
          </span>

          <NavLink to="/" className="back-top">
            {isFrench ? "RETOUR EN HAUT ↑" : "BACK TO TOP ↑"}
          </NavLink>
        </div>
      </footer>
    </div>
  );
}

export default App;
