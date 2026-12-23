
import {
  Sparkles,
  Target,
  Eye,
  Rocket,
  Heart,
  Users,
  Gamepad2,
  Trophy,
  ArrowRight,
  Lightbulb,
  Compass,
  ShieldCheck
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function About() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const values = [
    {
      icon: <Users size={24} />,
      title: isFrench ? "Connexion" : "Connection",
      description: isFrench
        ? "Créer des liens entre les joueurs et rapprocher les communautés."
        : "Creating connections between players and bringing communities closer."
    },
    {
      icon: <Lightbulb size={24} />,
      title: isFrench ? "Innovation" : "Innovation",
      description: isFrench
        ? "Imaginer de nouvelles façons de vivre et de partager le gaming."
        : "Imagining new ways to experience and share gaming."
    },
    {
      icon: <ShieldCheck size={24} />,
      title: isFrench ? "Confiance" : "Trust",
      description: isFrench
        ? "Construire un environnement accueillant et agréable pour tous."
        : "Building a welcoming and enjoyable environment for everyone."
    },
    {
      icon: <Rocket size={24} />,
      title: isFrench ? "Ambition" : "Ambition",
      description: isFrench
        ? "Faire évoluer le projet étape après étape."
        : "Growing the project one step at a time."
    }
  ];

  const goals = [
    {
      number: "01",
      title: isFrench ? "Rassembler" : "Bring Together",
      description: isFrench
        ? "Réunir les joueurs autour d'un espace commun."
        : "Bring players together in one shared space."
    },
    {
      number: "02",
      title: isFrench ? "Connecter" : "Connect",
      description: isFrench
        ? "Faciliter les rencontres et les échanges."
        : "Make it easier to meet and interact."
    },
    {
      number: "03",
      title: isFrench ? "Développer" : "Develop",
      description: isFrench
        ? "Faire grandir une expérience gaming complète."
        : "Build a complete gaming experience."
    }
  ];

  return (
    <main className="about-page">
      {/* HERO */}

      <section className="premium-hero">
        <div className="hero-glow"></div>
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            {isFrench ? "À PROPOS DE NEXORA" : "ABOUT NEXORA"}
          </div>

          <h1>
            {isFrench ? (
              <>
                UNE VISION.
                <br />
                <span className="gradient-text">UN NOUVEL UNIVERS.</span>
              </>
            ) : (
              <>
                ONE VISION.
                <br />
                <span className="gradient-text">A NEW UNIVERSE.</span>
              </>
            )}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "NEXORA est un projet né d'une ambition : imaginer une nouvelle manière de connecter les joueurs et de réunir leurs expériences gaming."
              : "NEXORA is a project born from one ambition: to imagine a new way to connect players and bring their gaming experiences together."}
          </p>

          <div className="hero-actions">
            <a href="#mission" className="button-primary">
              {isFrench ? "Notre mission" : "Our Mission"}
              <ArrowRight size={18} />
            </a>

            <Link to="/features" className="button-secondary">
              {isFrench ? "Découvrir le projet" : "Explore the Project"}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="home-intro" id="mission">
        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "L'ORIGINE DU PROJET" : "THE IDEA BEHIND IT"}
        </div>

        <h2>
          {isFrench
            ? "Le gaming est plus qu'un jeu."
            : "Gaming is more than just a game."}
        </h2>

        <p>
          {isFrench
            ? "Derrière chaque partie, il y a des rencontres, des équipes, des communautés et des souvenirs. NEXORA souhaite réunir ces différentes expériences dans un environnement pensé pour les joueurs."
            : "Behind every game are connections, teams, communities and memories. NEXORA aims to bring these experiences together in an environment designed for players."}
        </p>

        <div className="intro-decoration">
          <div className="intro-symbol">N.</div>
        </div>
      </section>

      {/* MISSION / VISION / AMBITION */}

      <section className="about-pillars">
        <div className="features-heading">
          <div className="section-tag">
            <Compass size={16} />
            {isFrench ? "NOS FONDATIONS" : "OUR FOUNDATIONS"}
          </div>

          <h2>
            {isFrench
              ? "Ce qui guide NEXORA."
              : "What drives NEXORA."}
          </h2>

          <p>
            {isFrench
              ? "Trois principes qui orientent le développement du projet."
              : "Three principles guiding the project's development."}
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-card-top">
              <div className="feature-icon">
                <Target size={23} />
              </div>
              <span>01</span>
            </div>

            <h3>{isFrench ? "Notre mission" : "Our Mission"}</h3>

            <p>
              {isFrench
                ? "Créer un espace qui facilite les connexions entre joueurs et communautés."
                : "Create a space that makes connections between players and communities easier."}
            </p>

            <div className="feature-card-line"></div>
          </article>

          <article className="feature-card">
            <div className="feature-card-top">
              <div className="feature-icon">
                <Eye size={23} />
              </div>
              <span>02</span>
            </div>

            <h3>{isFrench ? "Notre vision" : "Our Vision"}</h3>

            <p>
              {isFrench
                ? "Imaginer un univers gaming dans lequel chacun peut trouver sa place."
                : "Imagine a gaming universe where everyone can find their place."}
            </p>

            <div className="feature-card-line"></div>
          </article>

          <article className="feature-card">
            <div className="feature-card-top">
              <div className="feature-icon">
                <Rocket size={23} />
              </div>
              <span>03</span>
            </div>

            <h3>{isFrench ? "Notre ambition" : "Our Ambition"}</h3>

            <p>
              {isFrench
                ? "Faire évoluer NEXORA progressivement pour construire une expérience solide."
                : "Grow NEXORA step by step and build a solid experience."}
            </p>

            <div className="feature-card-line"></div>
          </article>
        </div>
      </section>

      {/* VALUES */}

      <section className="about-values">
        <div className="features-heading">
          <div className="section-tag">
            <Heart size={16} />
            {isFrench ? "NOS VALEURS" : "OUR VALUES"}
          </div>

          <h2>
            {isFrench
              ? "Les principes derrière chaque idée."
              : "The principles behind every idea."}
          </h2>

          <p>
            {isFrench
              ? "L'identité que nous souhaitons donner à NEXORA."
              : "The identity we want NEXORA to represent."}
          </p>
        </div>

        <div className="feature-grid">
          {values.map((value, index) => (
            <article className="feature-card" key={value.title}>
              <div className="feature-card-top">
                <div className="feature-icon">{value.icon}</div>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <h3>{value.title}</h3>
              <p>{value.description}</p>

              <div className="feature-card-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* GOALS */}

      <section className="about-goals">
        <div className="features-heading">
          <div className="section-tag">
            <Gamepad2 size={16} />
            {isFrench ? "NOS OBJECTIFS" : "OUR GOALS"}
          </div>

          <h2>
            {isFrench
              ? "Construire étape par étape."
              : "Building step by step."}
          </h2>
        </div>

        <div className="roadmap-list">
          {goals.map((goal) => (
            <div className="roadmap-item" key={goal.number}>
              <div className="roadmap-number">{goal.number}</div>

              <div className="roadmap-content">
                <h3>{goal.title}</h3>
                <p>{goal.description}</p>
              </div>

              <span className="roadmap-status">
                {isFrench ? "OBJECTIF" : "GOAL"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Trophy size={16} />
          {isFrench ? "L'AVENTURE CONTINUE" : "THE JOURNEY CONTINUES"}
        </div>

        <h2>
          {isFrench
            ? "Découvre la suite de NEXORA."
            : "Discover what's next for NEXORA."}
        </h2>

        <p>
          {isFrench
            ? "Explore les fonctionnalités imaginées pour donner vie à cette vision."
            : "Explore the features envisioned to bring this vision to life."}
        </p>

        <Link to="/features" className="button-primary">
          {isFrench ? "Explorer les fonctionnalités" : "Explore Features"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default About;
