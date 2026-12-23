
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
  Rocket,
  Layers,
  CheckCircle2,
  Terminal
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function DownloadPage() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const requirements = [
    {
      icon: <Monitor size={22} />,
      title: isFrench ? "Système" : "Operating System",
      value: "Windows",
      description: isFrench
        ? "Configuration définitive à confirmer."
        : "Final requirements to be confirmed."
    },
    {
      icon: <Cpu size={22} />,
      title: isFrench ? "Processeur" : "Processor",
      value: isFrench ? "À confirmer" : "To be confirmed",
      description: isFrench
        ? "Les besoins seront précisés avant la sortie."
        : "Requirements will be announced before release."
    },
    {
      icon: <HardDrive size={22} />,
      title: isFrench ? "Stockage" : "Storage",
      value: isFrench ? "À confirmer" : "To be confirmed",
      description: isFrench
        ? "La taille de l'installation sera communiquée plus tard."
        : "Installation size will be announced later."
    },
    {
      icon: <Code2 size={22} />,
      title: isFrench ? "Version" : "Version",
      value: "0.1.0 — Planned",
      description: isFrench
        ? "Première version publique à venir."
        : "First public release planned."
    }
  ];

  const updates = [
    {
      number: "01",
      title: isFrench ? "Développement" : "Development",
      description: isFrench
        ? "Construction des premières fonctionnalités."
        : "Building the first features."
    },
    {
      number: "02",
      title: isFrench ? "Tests et optimisation" : "Testing and optimization",
      description: isFrench
        ? "Vérifications et améliorations avant la sortie."
        : "Checks and improvements before release."
    },
    {
      number: "03",
      title: isFrench ? "Lancement" : "Launch",
      description: isFrench
        ? "Mise à disposition de la première version."
        : "Making the first version available."
    }
  ];

  return (
    <main className="download-v2">

      {/* HERO */}

      <section className="download-v2-hero">
        <div className="download-v2-grid"></div>
        <div className="download-v2-glow"></div>

        <div className="download-v2-hero-inner">
          <div className="download-v2-hero-content">
            <div className="download-v2-eyebrow">
              <span className="download-v2-dot"></span>
              {isFrench ? "CENTRE DE TÉLÉCHARGEMENT" : "DOWNLOAD CENTER"}
            </div>

            <h1>
              {isFrench ? (
                <>
                  PRÊT POUR
                  <br />
                  <span>LA SUITE ?</span>
                </>
              ) : (
                <>
                  READY FOR
                  <br />
                  <span>WHAT'S NEXT?</span>
                </>
              )}
            </h1>

            <p>
              {isFrench
                ? "Tout ce qu'il faut savoir sur le téléchargement, les prérequis et les prochaines versions de NEXORA."
                : "Everything you need to know about downloading NEXORA, its requirements and upcoming releases."}
            </p>

            <div className="download-v2-actions">
              <a href="#release" className="download-v2-primary">
                {isFrench ? "Voir la disponibilité" : "Check availability"}
                <ArrowRight size={18} />
              </a>

              <Link to="/features" className="download-v2-secondary">
                {isFrench ? "Explorer les fonctionnalités" : "Explore features"}
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="download-v2-note">
              <ShieldCheck size={16} />
              {isFrench
                ? "SOURCE OFFICIELLE · INFORMATIONS VÉRIFIÉES"
                : "OFFICIAL SOURCE · VERIFIED INFORMATION"}
            </div>
          </div>

          <div className="download-v2-visual">
            <div className="download-v2-orbit download-v2-orbit-one"></div>
            <div className="download-v2-orbit download-v2-orbit-two"></div>
            <div className="download-v2-orbit download-v2-orbit-three"></div>

            <div className="download-v2-visual-glow"></div>

            <div className="download-v2-software-card">
              <div className="download-v2-card-top">
                <div className="download-v2-app-icon">
                  <Package size={28} />
                </div>
                <span> NEXORA SOFTWARE </span>
                <span className="download-v2-card-menu">•••</span>
              </div>

              <div className="download-v2-app-preview">
                <div className="download-v2-preview-icon">
                  <Layers size={38} />
                </div>
                <span className="download-v2-preview-label">
                  DESIGNED FOR YOUR EXPERIENCE
                </span>
                <strong>NEXORA</strong>
                <span className="download-v2-preview-version">VERSION 0.1.0</span>
              </div>

              <div className="download-v2-card-bottom">
                <div>
                  <span>{isFrench ? "Disponibilité" : "Availability"}</span>
                  <strong>{isFrench ? "En préparation" : "In preparation"}</strong>
                </div>
                <div className="download-v2-card-status">
                  <span></span>
                </div>
              </div>
            </div>

            <div className="download-v2-floating download-v2-floating-top">
              <Sparkles size={17} />
              <span> NEXORA </span>
            </div>

            <div className="download-v2-floating download-v2-floating-bottom">
              <Terminal size={17} />
              <span> BUILD 0.1.0 </span>
            </div>
          </div>
        </div>

        <div className="download-v2-scroll">
          <span></span>
          {isFrench ? "DÉCOUVRIR" : "DISCOVER"}
        </div>
      </section>

      {/* RELEASE */}

      <section className="download-v2-release" id="release">
        <div className="download-v2-release-glow"></div>

        <div className="download-v2-release-panel">
          <div className="download-v2-release-top">
            <div className="download-v2-release-icon">
              <Package size={26} />
            </div>

            <div className="download-v2-release-badge">
              <span></span>
              {isFrench ? "EN DÉVELOPPEMENT" : "IN DEVELOPMENT"}
            </div>
          </div>

          <div className="download-v2-release-content">
            <div className="download-v2-tag">
              <Rocket size={16} />
              NEXORA SOFTWARE
            </div>

            <h2>
              {isFrench
                ? <>Le début d'une nouvelle <span>expérience.</span></>
                : <>The beginning of a new <span>experience.</span></>}
            </h2>

            <p>
              {isFrench
                ? "Le logiciel n'est pas encore disponible. Nous travaillons sur les prochaines étapes afin de préparer une première version publique."
                : "The software is not available yet. We are working on the next stages to prepare the first public release."}
            </p>

            <button className="download-v2-disabled" disabled>
              <Download size={19} />
              {isFrench ? "Bientôt disponible" : "Coming soon"}
            </button>

            <div className="download-v2-release-foot">
              <span>
                <Clock size={15} />
                {isFrench ? "Date de sortie non annoncée" : "Release date not announced"}
              </span>
              <span>
                <Code2 size={15} />
                VERSION 0.1.0
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* REQUIREMENTS */}

      <section className="download-v2-requirements">
        <div className="download-v2-heading">
          <div className="download-v2-tag">
            <Monitor size={16} />
            {isFrench ? "INFORMATIONS TECHNIQUES" : "TECHNICAL INFORMATION"}
          </div>

          <h2>
            {isFrench
              ? <>Prépare ton <span>environnement.</span></>
              : <>Prepare your <span>setup.</span></>}
          </h2>

          <p>
            {isFrench
              ? "Retrouve les premières informations concernant la configuration nécessaire."
              : "Find the first details about the required system configuration."}
          </p>
        </div>

        <div className="download-v2-requirement-grid">
          {requirements.map((item, index) => (
            <article className="download-v2-requirement-card" key={item.title}>
              <div className="download-v2-requirement-top">
                <div className="download-v2-requirement-icon">
                  {item.icon}
                </div>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <h3>{item.title}</h3>
              <strong>{item.value}</strong>
              <p>{item.description}</p>

              <div className="download-v2-card-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* ROADMAP */}

      <section className="download-v2-roadmap">
        <div className="download-v2-heading">
          <div className="download-v2-tag">
            <Clock size={16} />
            {isFrench ? "LES PROCHAINES ÉTAPES" : "WHAT'S COMING NEXT"}
          </div>

          <h2>
            {isFrench
              ? <>Le chemin vers le <span>lancement.</span></>
              : <>The road to <span>launch.</span></>}
          </h2>

          <p>
            {isFrench
              ? "Les grandes étapes prévues pour préparer la première version de NEXORA."
              : "The main stages planned for the first NEXORA release."}
          </p>
        </div>

        <div className="download-v2-roadmap-list">
          {updates.map((item) => (
            <article className="download-v2-roadmap-item" key={item.number}>
              <div className="download-v2-roadmap-number">{item.number}</div>

              <div className="download-v2-roadmap-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="download-v2-roadmap-status">
                <span></span>
                {isFrench ? "À VENIR" : "UPCOMING"}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECURITY */}

      <section className="download-v2-security">
        <div className="download-v2-security-icon">
          <ShieldCheck size={30} />
        </div>

        <div className="download-v2-security-content">
          <div className="download-v2-tag">
            {isFrench ? "TÉLÉCHARGEMENT OFFICIEL" : "OFFICIAL DOWNLOAD"}
          </div>

          <h2>
            {isFrench
              ? <>La sécurité avant <span>tout.</span></>
              : <>Security comes <span>first.</span></>}
          </h2>

          <p>
            {isFrench
              ? "Lorsque NEXORA sera disponible, les fichiers seront proposés depuis une source officielle afin de limiter les risques liés aux téléchargements non vérifiés."
              : "When NEXORA becomes available, files will be provided through an official source to reduce the risks associated with unverified downloads."}
          </p>
        </div>

        <div className="download-v2-security-check">
          <CheckCircle2 size={25} />
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="download-v2-final">
        <div className="download-v2-final-glow"></div>

        <div className="download-v2-tag">
          <Sparkles size={16} />
          {isFrench ? "DÉCOUVRIR NEXORA" : "DISCOVER NEXORA"}
        </div>

        <h2>
          {isFrench
            ? <>Un projet pensé pour <span>aller plus loin.</span></>
            : <>A project designed to <span>go further.</span></>}
        </h2>

        <p>
          {isFrench
            ? "Découvre les idées, les ambitions et les fonctionnalités qui donnent vie au projet."
            : "Explore the ideas, ambitions and features that bring this project to life."}
        </p>

        <Link to="/about" className="download-v2-final-button">
          {isFrench ? "À propos de NEXORA" : "About NEXORA"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default DownloadPage;
