
import {
  Play,
  Monitor,
  Sparkles,
  Layers,
  Zap,
  ArrowRight,
  Eye,
  Gamepad2,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Demo() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const highlights = [
    {
      icon: <Monitor size={23} />,
      title: isFrench ? "Une interface moderne" : "A Modern Interface",
      description: isFrench
        ? "Une expÃƒÂ©rience visuelle pensÃƒÂ©e pour ÃƒÂªtre claire et agrÃƒÂ©able."
        : "A visual experience designed to feel clean and intuitive."
    },
    {
      icon: <Layers size={23} />,
      title: isFrench ? "Un univers connectÃƒÂ©" : "A Connected Universe",
      description: isFrench
        ? "Les diffÃƒÂ©rentes facettes du gaming rÃƒÂ©unies dans un mÃƒÂªme projet."
        : "Different aspects of gaming brought together in one project."
    },
    {
      icon: <Zap size={23} />,
      title: isFrench ? "Une vision ambitieuse" : "An Ambitious Vision",
      description: isFrench
        ? "Un projet qui ÃƒÂ©voluera progressivement avec de nouvelles idÃƒÂ©es."
        : "A project that will evolve over time with new ideas."
    }
  ];

  return (
    <main className="demo-page">
      <section className="premium-hero">
        <div className="hero-glow"></div>
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            {isFrench ? "PRÃƒâ€°SENTATION NEXORA" : "NEXORA PRESENTATION"}
          </div>

          <h1>
            {isFrench ? (
              <>
                DÃƒâ€°COUVRE
                <br />
                <span className="gradient-text">L'EXPÃƒâ€°RIENCE.</span>
              </>
            ) : (
              <>
                DISCOVER
                <br />
                <span className="gradient-text">THE EXPERIENCE.</span>
              </>
            )}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "DÃƒÂ©couvre l'univers de NEXORA, sa vision et les possibilitÃƒÂ©s que le projet souhaite apporter aux joueurs."
              : "Discover the world of NEXORA, its vision and the possibilities it aims to bring to gamers."}
          </p>

          <div className="hero-actions">
            <a href="#presentation" className="button-primary">
              {isFrench ? "Voir la prÃƒÂ©sentation" : "View Presentation"}
              <Play size={17} />
            </a>

            <Link to="/features" className="button-secondary">
              {isFrench ? "Les fonctionnalitÃƒÂ©s" : "Features"}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* PRESENTATION AREA */}

      <section className="home-demo" id="presentation">
        <div className="demo-content">
          <div className="section-tag">
            <Eye size={16} />
            {isFrench ? "APERÃƒâ€¡U DU PROJET" : "PROJECT OVERVIEW"}
          </div>

          <h2>
            {isFrench
              ? "Un premier aperÃƒÂ§u de NEXORA."
              : "Your first look at NEXORA."}
          </h2>

          <p>
            {isFrench
              ? "La dÃƒÂ©monstration complÃƒÂ¨te sera ajoutÃƒÂ©e ici lorsque l'interface du logiciel sera prÃƒÂªte."
              : "The complete demonstration will be added here once the software interface is ready."}
          </p>

          <div className="demo-screen">
            <div className="demo-screen-content">
              <div className="mini-logo">N</div>

              <span>NEXORA</span>

              <div className="demo-play">
                <Play size={27} />
              </div>

              <span className="demo-caption">
                {isFrench
                  ? "DÃƒâ€°MONSTRATION EN PRÃƒâ€°PARATION"
                  : "DEMO IN PREPARATION"}
              </span>
            </div>
          </div>

          <div className="demo-status">
            <span className="status-dot"></span>
            {isFrench
              ? "La prÃƒÂ©sentation vidÃƒÂ©o arrive prochainement."
              : "Video presentation coming soon."}
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}

      <section className="home-features">
        <div className="features-heading">
          <div className="section-tag">
            <Sparkles size={16} />
            {isFrench ? "L'EXPÃƒâ€°RIENCE NEXORA" : "THE NEXORA EXPERIENCE"}
          </div>

          <h2>
            {isFrench
              ? "Une vision construite autour des joueurs."
              : "A vision built around gamers."}
          </h2>

          <p>
            {isFrench
              ? "Trois grandes orientations qui dÃƒÂ©finissent l'identitÃƒÂ© du projet."
              : "Three main directions that define the project's identity."}
          </p>
        </div>

        <div className="feature-grid">
          {highlights.map((item, index) => (
            <article className="feature-card" key={item.title}>
              <div className="feature-card-top">
                <div className="feature-icon">{item.icon}</div>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="feature-card-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECT VISION */}

      <section className="home-intro">
        <div className="section-tag">
          <Gamepad2 size={16} />
          {isFrench ? "PENSÃƒâ€° POUR LE GAMING" : "MADE FOR GAMING"}
        </div>

        <h2>
          {isFrench
            ? "Le projet ne fait que commencer."
            : "This is only the beginning."}
        </h2>

        <p>
          {isFrench
            ? "NEXORA est encore en dÃƒÂ©veloppement. Chaque ÃƒÂ©tape permettra de construire progressivement l'expÃƒÂ©rience que nous souhaitons proposer."
            : "NEXORA is still in development. Every step will help shape the experience we want to deliver."}
        </p>
      </section>

      {/* CTA */}

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "CONTINUE L'EXPLORATION" : "KEEP EXPLORING"}
        </div>

        <h2>
          {isFrench
            ? "DÃƒÂ©couvre les ambitions de NEXORA."
            : "Discover the ambitions behind NEXORA."}
        </h2>

        <p>
          {isFrench
            ? "Apprends-en davantage sur la mission et les objectifs du projet."
            : "Learn more about the mission and goals behind the project."}
        </p>

        <Link to="/about" className="button-primary">
          {isFrench ? "Ãƒâ‚¬ propos de NEXORA" : "About NEXORA"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Demo;
