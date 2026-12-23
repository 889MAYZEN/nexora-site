
import { NavLink, Routes, Route } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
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
  const { t, i18n } = useTranslation();

  const isFrench = i18n.resolvedLanguage === "fr";

  const closeMenu = () => setMenuOpen(false);

  const changeLanguage = (event) => {
    const language = event.target.value;
    i18n.changeLanguage(language);
    localStorage.setItem("nexora-language", language);
  };

  return (
    <div className="site">
      <header className="navbar">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <div className="brand-icon">N</div>
          <span>NEXORA<span className="brand-dot">.</span></span>
        </NavLink>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={closeMenu}>
            {isFrench ? "Accueil" : "Home"}
          </NavLink>

          <NavLink to="/features" onClick={closeMenu}>
            {isFrench ? "Fonctionnalités" : "Features"}
          </NavLink>

          <NavLink to="/demo" onClick={closeMenu}>
            {isFrench ? "Démonstration" : "Demo"}
          </NavLink>

          <NavLink to="/download" onClick={closeMenu}>
            {isFrench ? "Télécharger" : "Download"}
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            {isFrench ? "À propos" : "About"}
          </NavLink>

          <NavLink to="/community" onClick={closeMenu}>
            {isFrench ? "Communauté" : "Community"}
          </NavLink>
        </nav>

        <div className="nav-actions">
          <select
            className="language-select"
            value={i18n.resolvedLanguage || i18n.language}
            onChange={changeLanguage}
            aria-label="Choose language"
          >
            <option value="en">EN</option>
            <option value="fr">FR</option>
          </select>

          <NavLink to="/download" className="nav-cta">
            {isFrench ? "Télécharger" : "Download"}
            <ArrowUpRight size={16} />
          </NavLink>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/download" element={<Download />} />
        <Route path="/about" element={<About />} />
        <Route path="/community" element={<Community />} />
      </Routes>

      <footer className="footer">
        <NavLink to="/" className="brand">
          <div className="brand-icon">N</div>
          <span>NEXORA<span className="brand-dot">.</span></span>
        </NavLink>

        <span className="footer-copy">
          {t("footer.copyright")}
        </span>

        <NavLink to="/" className="back-top">
          {t("footer.backTop")}
        </NavLink>
      </footer>
    </div>
  );
}

export default App;
