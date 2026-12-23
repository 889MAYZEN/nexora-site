
import {
  Download as DownloadIcon,
  Monitor,
  ShieldCheck,
  Clock,
  HardDrive,
  Cpu,
  Code2,
  Sparkles,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Download() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const requirements = [
    {
      icon: <Monitor size={23} />,
      title: isFrench ? "Plateforme" : "Platform",
      description: isFrench
        ? "Une version pour ordinateur est prévue."
        : "A desktop version is planned."
    },
    {
      icon: <Cpu size={23} />,
      title: isFrench ? "Configuration" : "Requirements",
      description: isFrench
        ? "Configuration minimale à confirmer."
        : "Minimum system requirements to be confirmed."
    },
    {
      icon: <HardDrive size={23} />,
      title: isFrench ? "Installation" : "Installation",
      description: isFrench
        ? "Un guide d'installation sera disponible."
        : "An installation guide will be available."
    },
    {
      icon: <ShieldCheck size={23} />,
      title: isFrench ? "Sécurité" : "Security",
      description: isFrench
        ? "Le fichier officiel sera hébergé ou référencé depuis ce site."
        : "The official file will be hosted or linked from this website."
    }
  ];

  const updates = [
    {
      version: "—",
      title: isFrench ? "Première version" : "First release",
      description: isFrench
        ? "Les premières fonctionnalités de NEXORA seront présentées ici."
        : "The first NEXORA features will be presented here.",
      status: isFrench ? "À VENIR" : "COMING SOON"
    },
    {
      version: "—",
      title: isFrench ? "Améliorations" : "Improvements",
      description: isFrench
        ? "Les améliorations et corrections seront détaillées ici."
        : "Improvements and fixes will be detailed here.",
      status: isFrench ? "À VENIR" : "COMING SOON"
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
            {isFrench ? "TÉLÉCHARGE NEXORA." : "GET NEXORA."}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "Prépare-toi à découvrir une nouvelle façon de vivre ton univers gaming. Toutes les informations de téléchargement seront réunies ici."
              : "Get ready to discover a new way to experience your gaming world. Everything you need to download NEXORA will be right here."}
          </p>
        </div>
      </section>

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "TÉLÉCHARGEMENT OFFICIEL" : "OFFICIAL DOWNLOAD"}
        </div>

        <div className="download-status">
          <span className="status-dot"></span>
          {isFrench ? "EN DÉVELOPPEMENT" : "IN DEVELOPMENT"}
        </div>

        <h2>
          {isFrench ? "NEXORA arrive bientôt." : "NEXORA is coming soon."}
        </h2>

        <p>
          {isFrench
            ? "Le logiciel est actuellement en développement. Le téléchargement officiel sera disponible ici dès que la première version sera prête."
            : "The software is currently in development. The official download will be available here as soon as the first version is ready."}
        </p>

        <button className="download-main-button" disabled>
          <DownloadIcon size={19} />
          {isFrench ? "Bientôt disponible" : "Coming soon"}
        </button>

        <div className="download-version">
          <span>{isFrench ? "Version actuelle" : "Current version"}</span>
          <strong>—</strong>
          <span>{isFrench ? "Pas encore publiée" : "Not released yet"}</span>
        </div>
      </section>

      <section className="home-features download-requirements">
        <div className="features-heading">
          <div className="section-tag">
            <Monitor size={16} />
            {isFrench ? "INFORMATIONS TECHNIQUES" : "TECHNICAL INFORMATION"}
          </div>

          <h2>
            {isFrench ? "Tout savoir avant l'installation." : "Everything before installation."}
          </h2>

          <p>
            {isFrench
              ? "Retrouve ici les informations essentielles pour préparer l'arrivée de NEXORA."
              : "Find all the essential information to prepare for NEXORA."}
          </p>
        </div>

        <div className="feature-grid">
          {requirements.map((item) => (
            <div className="feature-card" key={item.title}>
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="feature-card-line"></div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-features">
        <div className="features-heading">
          <div className="section-tag">
            <Code2 size={16} />
            {isFrench ? "SUIVI DU LOGICIEL" : "SOFTWARE UPDATES"}
          </div>

          <h2>
            {isFrench ? "Les nouveautés NEXORA." : "What's new in NEXORA."}
          </h2>

          <p>
            {isFrench
              ? "Les versions, nouvelles fonctionnalités et corrections seront annoncées dans cette section."
              : "Versions, new features and fixes will be announced in this section."}
          </p>
        </div>

        <div className="update-list">
          {updates.map((update, index) => (
            <div className="update-card" key={index}>
              <div className="update-icon">
                <CheckCircle2 size={21} />
              </div>

              <div className="update-content">
                <div className="update-meta">
                  <span>{update.version}</span>
                  <span>{update.status}</span>
                </div>

                <h3>{update.title}</h3>
                <p>{update.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "EN ATTENDANT" : "IN THE MEANTIME"}
        </div>

        <h2>
          {isFrench
            ? "Découvre ce que NEXORA prépare."
            : "Discover what NEXORA is building."}
        </h2>

        <p>
          {isFrench
            ? "Explore les fonctionnalités imaginées pour rassembler les joueurs."
            : "Explore the features designed to bring gamers together."}
        </p>

        <Link to="/features" className="button-primary">
          {isFrench ? "Découvrir les fonctionnalités" : "Explore features"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Download;
