
import {
  Play,
  Monitor,
  Sparkles,
  Layers,
  Zap,
  ArrowRight,
  Eye,
  Gamepad2
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Demo() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const highlights = [
    {
      icon: <Monitor size={25} />,
      title: isFrench ? "Interface" : "Interface",
      description: isFrench
        ? "Découvre le design, l'organisation et la navigation du logiciel."
        : "Explore the software design, layout and navigation."
    },
    {
      icon: <Layers size={25} />,
      title: isFrench ? "Fonctionnalités" : "Features",
      description: isFrench
        ? "Explore les différents outils qui composent l'expérience NEXORA."
        : "Explore the different tools that make up the NEXORA experience."
    },
    {
      icon: <Zap size={25} />,
      title: isFrench ? "Expérience" : "Experience",
      description: isFrench
        ? "Découvre comment NEXORA rassemble les joueurs dans un seul environnement."
        : "Discover how NEXORA brings players together in one environment."
    }
  ];

  return (
    <main className="feature-page">
      <section className="premium-hero">
        <div className="hero-glow"></div>
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            NEXORA SOFTWARE
          </div>

          <h1>
            {isFrench
              ? "DÉCOUVRE NEXORA."
              : "DISCOVER NEXORA."}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "Entre dans l'univers NEXORA et découvre le logiciel à travers une présentation immersive de son interface et de ses fonctionnalités."
              : "Step into the NEXORA universe and discover the software through an immersive presentation of its interface and features."}
          </p>
        </div>
      </section>

      <section className="home-demo">
        <div className="demo-content">
          <div className="section-tag">
            <Sparkles size={16} />
            {isFrench ? "PRÉSENTATION DU LOGICIEL" : "SOFTWARE PRESENTATION"}
          </div>

          <h2>
            {isFrench
              ? "Tout commence ici."
              : "It all starts here."}
          </h2>

          <p>
            {isFrench
              ? "Une première découverte de NEXORA, de son interface et de l'expérience imaginée pour les joueurs."
              : "An introduction to NEXORA, its interface and the experience designed for gamers."}
          </p>

          <div className="demo-screen">
            <div className="demo-screen-content">
              <div className="mini-logo">N</div>

              <div className="demo-coming-icon">
                <Play size={26} />
              </div>

              <h3>
                {isFrench
                  ? "La présentation arrive bientôt"
                  : "Presentation coming soon"}
              </h3>

              <span>
                {isFrench
                  ? "LA VIDÉO SERA DISPONIBLE ICI"
                  : "THE VIDEO WILL BE AVAILABLE HERE"}
              </span>
            </div>
          </div>

          <div className="demo-video-note">
            <Eye size={17} />
            <span>
              {isFrench
                ? "Une démonstration complète du logiciel sera ajoutée prochainement."
                : "A complete software demonstration will be added soon."}
            </span>
          </div>
        </div>
      </section>

      <section className="home-features">
        <div className="features-heading">
          <div className="section-tag">
            <Gamepad2 size={16} />
            {isFrench ? "À DÉCOUVRIR" : "WHAT TO EXPECT"}
          </div>

          <h2>
            {isFrench
              ? "Explore l'univers NEXORA."
              : "Explore the NEXORA universe."}
          </h2>

          <p>
            {isFrench
              ? "La démonstration te permettra de découvrir les principaux aspects du logiciel."
              : "The demonstration will introduce you to the main aspects of the software."}
          </p>
        </div>

        <div className="demo-details">
          {highlights.map((item) => (
            <div className="feature-card" key={item.title}>
              <div className="feature-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="feature-card-line"></div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "ENVIE D'EN SAVOIR PLUS ?" : "WANT TO KNOW MORE?"}
        </div>

        <h2>
          {isFrench
            ? "Découvre toutes les fonctionnalités."
            : "Discover all the features."}
        </h2>

        <p>
          {isFrench
            ? "Explore tout ce que NEXORA prépare pour les joueurs."
            : "Explore everything NEXORA has planned for gamers."}
        </p>

        <Link to="/features" className="button-primary">
          {isFrench ? "Explorer les fonctionnalités" : "Explore features"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Demo;
