
import {
  Download,
  Monitor,
  ShieldCheck,
  HardDrive,
  Cpu,
  Code2,
  Sparkles,
  ArrowRight,
  Clock,
  Package,
  Rocket
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function DownloadPage() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const requirements = [
    {
      icon: <Monitor size={21} />,
      title: isFrench ? "SystÃ¨me" : "Operating System",
      value: "Windows",
      description: isFrench
        ? "Configuration dÃ©finitive Ã  confirmer."
        : "Final requirements to be confirmed."
    },
    {
      icon: <Cpu size={21} />,
      title: isFrench ? "Processeur" : "Processor",
      value: isFrench ? "Ã€ confirmer" : "To be confirmed",
      description: isFrench
        ? "Les besoins seront prÃ©cisÃ©s avant la sortie."
        : "Requirements will be announced before release."
    },
    {
      icon: <HardDrive size={21} />,
      title: isFrench ? "Stockage" : "Storage",
      value: isFrench ? "Ã€ confirmer" : "To be confirmed",
      description: isFrench
        ? "La taille de l'installation sera communiquÃ©e plus tard."
        : "Installation size will be announced later."
    },
    {
      icon: <Code2 size={21} />,
      title: isFrench ? "Version" : "Version",
      value: "0.1.0 â€” Planned",
      description: isFrench
        ? "PremiÃ¨re version publique Ã  venir."
        : "First public release planned."
    }
  ];

  const updates = [
    {
      number: "01",
      title: isFrench ? "DÃ©veloppement" : "Development",
      description: isFrench
        ? "Construction des premiÃ¨res fonctionnalitÃ©s."
        : "Building the first features."
    },
    {
      number: "02",
      title: isFrench ? "Tests" : "Testing",
      description: isFrench
        ? "VÃ©rifications et amÃ©liorations avant la sortie."
        : "Checks and improvements before release."
    },
    {
      number: "03",
      title: isFrench ? "Lancement" : "Launch",
      description: isFrench
        ? "Mise Ã  disposition de la premiÃ¨re version."
        : "Making the first version available."
    }
  ];

  return (
    <main className="download-page">
      {/* HERO */}

      <section className="premium-hero">
        <div className="hero-glow"></div>
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            {isFrench ? "CENTRE DE TÃ‰LÃ‰CHARGEMENT" : "DOWNLOAD CENTER"}
          </div>

          <h1>
            {isFrench ? (
              <>
                PRÃŠT POUR
                <br />
                <span className="gradient-text">LA SUITE ?</span>
              </>
            ) : (
              <>
                READY FOR
                <br />
                <span className="gradient-text">WHAT'S NEXT?</span>
              </>
            )}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "Retrouve ici les informations officielles concernant le tÃ©lÃ©chargement et les futures versions de NEXORA."
              : "Find official information about downloading NEXORA and its upcoming releases here."}
          </p>

          <div className="hero-actions">
            <a href="#release" className="button-primary">
              {isFrench ? "Ã‰tat du projet" : "Project Status"}
              <ArrowRight size={18} />
            </a>

            <Link to="/features" className="button-secondary">
              {isFrench ? "FonctionnalitÃ©s" : "Features"}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* RELEASE STATUS */}

      <section className="download-section" id="release">
        <div className="download-panel">
          <div className="download-panel-top">
            <div className="feature-icon">
              <Package size={25} />
            </div>

            <span className="development-status">
              <span className="status-dot"></span>
              {isFrench ? "EN DÃ‰VELOPPEMENT" : "IN DEVELOPMENT"}
            </span>
          </div>

          <div className="download-panel-content">
            <div className="section-tag">
              <Rocket size={16} />
              NEXORA SOFTWARE
            </div>

            <h2>
              {isFrench
                ? "Le tÃ©lÃ©chargement arrive bientÃ´t."
                : "Downloads are coming soon."}
            </h2>

            <p>
              {isFrench
                ? "Le logiciel n'est pas encore disponible. Nous prÃ©parons actuellement les prochaines Ã©tapes de son dÃ©veloppement."
                : "The software is not available yet. We are currently preparing the next stages of development."}
            </p>

            <button className="button-primary download-disabled" disabled>
              <Download size={18} />
              {isFrench ? "BientÃ´t disponible" : "Coming Soon"}
            </button>

            <span className="download-version">
              {isFrench
                ? "Aucune version publique disponible pour le moment."
                : "No public version available yet."}
            </span>
          </div>
        </div>
      </section>

      {/* REQUIREMENTS */}

      <section className="download-requirements">
        <div className="features-heading">
          <div className="section-tag">
            <Monitor size={16} />
            {isFrench ? "INFORMATIONS TECHNIQUES" : "TECHNICAL INFORMATION"}
          </div>

          <h2>
            {isFrench
              ? "PrÃ©pare ton environnement."
              : "Prepare your setup."}
          </h2>

          <p>
            {isFrench
              ? "Les informations dÃ©finitives seront communiquÃ©es avant la sortie."
              : "Final technical information will be shared before release."}
          </p>
        </div>

        <div className="feature-grid">
          {requirements.map((item, index) => (
            <article className="feature-card" key={item.title}>
              <div className="feature-card-top">
                <div className="feature-icon">{item.icon}</div>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <h3>{item.title}</h3>
              <p className="requirement-value">{item.value}</p>
              <p>{item.description}</p>

              <div className="feature-card-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* ROADMAP */}

      <section className="download-updates">
        <div className="features-heading">
          <div className="section-tag">
            <Clock size={16} />
            {isFrench ? "LES PROCHAINES Ã‰TAPES" : "WHAT'S COMING NEXT"}
          </div>

          <h2>
            {isFrench
              ? "Le chemin vers le lancement."
              : "The road to launch."}
          </h2>

          <p>
            {isFrench
              ? "Les grandes Ã©tapes prÃ©vues pour prÃ©parer la premiÃ¨re version."
              : "The main stages planned for the first release."}
          </p>
        </div>

        <div className="roadmap-list">
          {updates.map((item, index) => (
            <div className="roadmap-item" key={item.number}>
              <div className="roadmap-number">{item.number}</div>

              <div className="roadmap-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="roadmap-status">
                {index === 0
                  ? isFrench ? "EN COURS" : "IN PROGRESS"
                  : isFrench ? "Ã€ VENIR" : "UPCOMING"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SECURITY */}

      <section className="home-intro">
        <div className="section-tag">
          <ShieldCheck size={16} />
          {isFrench ? "TÃ‰LÃ‰CHARGEMENT OFFICIEL" : "OFFICIAL DOWNLOAD"}
        </div>

        <h2>
          {isFrench
            ? "La sÃ©curitÃ© avant tout."
            : "Security comes first."}
        </h2>

        <p>
          {isFrench
            ? "Lorsque NEXORA sera disponible, les fichiers seront proposÃ©s depuis une source officielle afin de limiter les risques liÃ©s aux tÃ©lÃ©chargements non vÃ©rifiÃ©s."
            : "When NEXORA becomes available, files will be provided through an official source to reduce the risks associated with unverified downloads."}
        </p>
      </section>

      {/* CTA */}

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "EN SAVOIR PLUS" : "LEARN MORE"}
        </div>

        <h2>
          {isFrench
            ? "DÃ©couvre l'univers NEXORA."
            : "Explore the world of NEXORA."}
        </h2>

        <p>
          {isFrench
            ? "DÃ©couvre les idÃ©es et les fonctionnalitÃ©s qui donnent vie au projet."
            : "Explore the ideas and features behind the project."}
        </p>

        <Link to="/about" className="button-primary">
          {isFrench ? "Ã€ propos de NEXORA" : "About NEXORA"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default DownloadPage;
