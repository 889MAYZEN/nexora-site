
import {
  Play,
  Monitor,
  Sparkles,
  Layers,
  Zap,
  ArrowRight,
  Eye,
  Gamepad2,
  ShieldCheck,
  CirclePlay,
  Check
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Demo() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const highlights = [
    {
      icon: <Monitor size={23} />,
      number: "01",
      title: isFrench ? "Une interface moderne" : "A Modern Interface",
      description: isFrench
        ? "Une expérience visuelle claire, intuitive et agréable à utiliser."
        : "A clear, intuitive and enjoyable visual experience."
    },
    {
      icon: <Layers size={23} />,
      number: "02",
      title: isFrench ? "Un univers connecté" : "A Connected Universe",
      description: isFrench
        ? "Les différentes facettes du gaming réunies dans un même projet."
        : "Different aspects of gaming brought together in one project."
    },
    {
      icon: <Zap size={23} />,
      number: "03",
      title: isFrench ? "Une vision ambitieuse" : "An Ambitious Vision",
      description: isFrench
        ? "Un projet pensé pour évoluer progressivement avec de nouvelles idées."
        : "A project designed to evolve with new ideas over time."
    }
  ];

  const steps = [
    {
      number: "01",
      title: isFrench ? "Découvrir" : "Discover",
      description: isFrench
        ? "Explore l'univers et les possibilités imaginées pour NEXORA."
        : "Explore the world and possibilities envisioned for NEXORA."
    },
    {
      number: "02",
      title: isFrench ? "Explorer" : "Explore",
      description: isFrench
        ? "Découvre les fonctionnalités et les différents espaces du projet."
        : "Discover the features and different areas of the project."
    },
    {
      number: "03",
      title: isFrench ? "Participer" : "Take Part",
      description: isFrench
        ? "Suis l'évolution du projet et rejoins son aventure."
        : "Follow the project's progress and become part of its journey."
    }
  ];

  return (
    <main className="nexora-pages-v2 demo-v2">

      <section className="nexora-pages-hero demo-v2-hero">
        <div className="nexora-pages-grid" />
        <div className="nexora-pages-glow" />

        <div className="nexora-pages-hero-inner">
          <div className="nexora-pages-hero-content">
            <div className="nexora-pages-eyebrow">
              <span className="nexora-pages-dot" />
              {isFrench ? "PRÉSENTATION NEXORA" : "NEXORA PRESENTATION"}
            </div>

            <h1>
              {isFrench ? "DÉCOUVRE" : "DISCOVER"}
              <br />
              <span>{isFrench ? "L'EXPÉRIENCE." : "THE EXPERIENCE."}</span>
            </h1>

            <p>
              {isFrench
                ? "Entre dans l'univers de NEXORA. Découvre sa vision, ses ambitions et les possibilités que le projet souhaite offrir aux joueurs."
                : "Step into the world of NEXORA. Discover its vision, ambitions and the possibilities it aims to bring to gamers."}
            </p>

            <div className="nexora-pages-actions">
              <a href="#demo-preview" className="nexora-pages-primary">
                {isFrench ? "Voir l'aperçu" : "View Preview"}
                <Play size={17} />
              </a>

              <Link to="/features" className="nexora-pages-secondary">
                {isFrench ? "Fonctionnalités" : "Features"}
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="nexora-pages-note">
              <span className="nexora-pages-dot" />
              {isFrench
                ? "NEXORA est actuellement en développement."
                : "NEXORA is currently in development."}
            </div>
          </div>

          <div className="nexora-pages-visual demo-v2-visual">
            <div className="nexora-pages-orbit orbit-one" />
            <div className="nexora-pages-orbit orbit-two" />
            <div className="nexora-pages-orbit orbit-three" />

            <div className="demo-v2-preview-card">
              <div className="demo-v2-preview-top">
                <div className="demo-v2-logo">N</div>
                <div>
                  <strong>NEXORA</strong>
                  <span>{isFrench ? "APERÇU DU PROJET" : "PROJECT PREVIEW"}</span>
                </div>
                <div className="demo-v2-online">
                  <span />
                </div>
              </div>

              <div className="demo-v2-preview-main">
                <div className="demo-v2-preview-symbol">
                  <Sparkles size={32} />
                </div>
                <span>THE NEXT GAMING EXPERIENCE</span>
                <strong>NEXORA</strong>
                <p>
                  {isFrench
                    ? "Un nouvel univers commence."
                    : "A new universe begins."}
                </p>
              </div>

              <div className="demo-v2-preview-bottom">
                <div>
                  <span>{isFrench ? "STATUT DU PROJET" : "PROJECT STATUS"}</span>
                  <strong>{isFrench ? "En développement" : "In development"}</strong>
                </div>
                <ShieldCheck size={23} />
              </div>
            </div>

            <div className="nexora-pages-floating demo-v2-floating-top">
              <Sparkles size={17} />
              <span>NEW EXPERIENCE</span>
            </div>

            <div className="nexora-pages-floating demo-v2-floating-bottom">
              <Gamepad2 size={17} />
              <span>GAMING UNIVERSE</span>
            </div>
          </div>
        </div>

        <div className="nexora-pages-scroll">
          <span />
          {isFrench ? "DÉFILER POUR EXPLORER" : "SCROLL TO EXPLORE"}
        </div>
      </section>

      <section className="nexora-pages-section demo-v2-preview" id="demo-preview">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Eye size={16} />
            {isFrench ? "APERÇU DU PROJET" : "PROJECT OVERVIEW"}
          </div>

          <h2>
            {isFrench
              ? <>Un premier aperçu de <span>NEXORA.</span></>
              : <>Your first look at <span>NEXORA.</span></>}
          </h2>

          <p>
            {isFrench
              ? "La démonstration complète sera présentée ici lorsque l'interface du logiciel sera prête."
              : "The complete demonstration will be presented here once the software interface is ready."}
          </p>
        </div>

        <div className="demo-v2-screen">
          <div className="demo-v2-screen-top">
            <div className="demo-v2-window-dots">
              <span />
              <span />
              <span />
            </div>
            <span>NEXORA / PREVIEW</span>
            <span className="demo-v2-screen-label">
              {isFrench ? "APERÇU" : "PREVIEW"}
            </span>
          </div>

          <div className="demo-v2-screen-content">
            <div className="demo-v2-screen-icon">
              <CirclePlay size={40} />
            </div>

            <span className="nexora-pages-tag">
              {isFrench ? "DÉMONSTRATION EN PRÉPARATION" : "DEMO IN PREPARATION"}
            </span>

            <h3>
              {isFrench
                ? "L'expérience NEXORA arrive."
                : "The NEXORA experience is coming."}
            </h3>

            <p>
              {isFrench
                ? "Retrouve prochainement un aperçu de l'interface et des possibilités du logiciel."
                : "Get a first look at the interface and software capabilities soon."}
            </p>
          </div>

          <div className="demo-v2-screen-footer">
            <span><span className="nexora-pages-dot" /> {isFrench ? "Projet en développement" : "Project in development"}</span>
            <span>VERSION 0.1.0</span>
          </div>
        </div>

        <div className="demo-v2-coming">
          <Sparkles size={17} />
          {isFrench
            ? "La présentation vidéo sera disponible prochainement."
            : "The video presentation will be available soon."}
        </div>
      </section>

      <section className="nexora-pages-section demo-v2-highlights">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Sparkles size={16} />
            {isFrench ? "L'EXPÉRIENCE NEXORA" : "THE NEXORA EXPERIENCE"}
          </div>

          <h2>
            {isFrench
              ? <>Une vision tournée vers <span>l'avenir.</span></>
              : <>A vision looking <span>forward.</span></>}
          </h2>

          <p>
            {isFrench
              ? "Trois grandes orientations qui définissent l'identité du projet."
              : "Three main directions that define the project's identity."}
          </p>
        </div>

        <div className="nexora-pages-card-grid">
          {highlights.map((item) => (
            <article className="nexora-pages-card" key={item.number}>
              <div className="nexora-pages-card-top">
                <div className="nexora-pages-card-icon">{item.icon}</div>
                <span>{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="nexora-pages-card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="nexora-pages-section demo-v2-steps">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Gamepad2 size={16} />
            {isFrench ? "L'AVENTURE NEXORA" : "THE NEXORA JOURNEY"}
          </div>

          <h2>
            {isFrench
              ? <>Une expérience qui se construit <span>ensemble.</span></>
              : <>An experience built <span>together.</span></>}
          </h2>
        </div>

        <div className="demo-v2-steps-list">
          {steps.map((step) => (
            <div className="demo-v2-step" key={step.number}>
              <div className="demo-v2-step-number">{step.number}</div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <Check size={20} />
            </div>
          ))}
        </div>
      </section>

      <section className="nexora-pages-final">
        <div className="nexora-pages-final-glow" />
        <div className="nexora-pages-tag">
          <Sparkles size={16} />
          {isFrench ? "CONTINUE L'EXPLORATION" : "KEEP EXPLORING"}
        </div>

        <h2>
          {isFrench
            ? <>Découvre les ambitions de <span>NEXORA.</span></>
            : <>Discover the ambitions behind <span>NEXORA.</span></>}
        </h2>

        <p>
          {isFrench
            ? "Apprends-en davantage sur la mission et les objectifs du projet."
            : "Learn more about the mission and goals behind the project."}
        </p>

        <Link to="/about" className="nexora-pages-primary">
          {isFrench ? "À propos de NEXORA" : "About NEXORA"}
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Demo;
