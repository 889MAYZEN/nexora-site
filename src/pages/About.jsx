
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
  ShieldCheck,
  Globe,
  Star,
  Check
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function About() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const values = [
    {
      icon: <Users size={24} />,
      number: "01",
      title: isFrench ? "Connexion" : "Connection",
      description: isFrench
        ? "Créer des liens entre les joueurs et rapprocher les communautés."
        : "Creating connections between players and bringing communities closer."
    },
    {
      icon: <Lightbulb size={24} />,
      number: "02",
      title: isFrench ? "Innovation" : "Innovation",
      description: isFrench
        ? "Imaginer de nouvelles façons de vivre et de partager le gaming."
        : "Imagining new ways to experience and share gaming."
    },
    {
      icon: <ShieldCheck size={24} />,
      number: "03",
      title: isFrench ? "Confiance" : "Trust",
      description: isFrench
        ? "Construire un environnement accueillant et agréable pour tous."
        : "Building a welcoming and enjoyable environment for everyone."
    },
    {
      icon: <Rocket size={24} />,
      number: "04",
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
    <main className="nexora-pages-v2 about-v2">

      <section className="nexora-pages-hero about-v2-hero">
        <div className="nexora-pages-grid" />
        <div className="nexora-pages-glow" />

        <div className="nexora-pages-hero-inner">
          <div className="nexora-pages-hero-content">
            <div className="nexora-pages-eyebrow">
              <span className="nexora-pages-dot" />
              {isFrench ? "À PROPOS DE NEXORA" : "ABOUT NEXORA"}
            </div>

            <h1>
              {isFrench ? "UNE VISION." : "ONE VISION."}
              <br />
              <span>{isFrench ? "UN NOUVEL UNIVERS." : "A NEW UNIVERSE."}</span>
            </h1>

            <p>
              {isFrench
                ? "NEXORA est un projet né d'une ambition : imaginer une nouvelle manière de connecter les joueurs et de réunir leurs expériences gaming."
                : "NEXORA is a project born from one ambition: to imagine a new way to connect players and bring their gaming experiences together."}
            </p>

            <div className="nexora-pages-actions">
              <a href="#about-mission" className="nexora-pages-primary">
                {isFrench ? "Notre mission" : "Our Mission"}
                <ArrowRight size={18} />
              </a>

              <Link to="/features" className="nexora-pages-secondary">
                {isFrench ? "Découvrir le projet" : "Explore the Project"}
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="nexora-pages-note">
              <Sparkles size={16} />
              {isFrench ? "Un projet imaginé pour les joueurs." : "A project imagined for gamers."}
            </div>
          </div>

          <div className="nexora-pages-visual about-v2-visual">
            <div className="nexora-pages-orbit orbit-one" />
            <div className="nexora-pages-orbit orbit-two" />
            <div className="nexora-pages-orbit orbit-three" />

            <div className="about-v2-emblem">
              <div className="about-v2-emblem-glow" />
              <div className="about-v2-emblem-inner">
                <span>N</span>
                <small>NEXORA</small>
              </div>
            </div>

            <div className="nexora-pages-floating about-v2-floating-top">
              <Target size={17} />
              <span>OUR VISION</span>
            </div>

            <div className="nexora-pages-floating about-v2-floating-bottom">
              <Star size={17} />
              <span>OUR AMBITION</span>
            </div>
          </div>
        </div>

        <div className="nexora-pages-scroll">
          <span />
          {isFrench ? "DÉFILER POUR EXPLORER" : "SCROLL TO EXPLORE"}
        </div>
      </section>

      <section className="nexora-pages-section about-v2-intro" id="about-mission">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Sparkles size={16} />
            {isFrench ? "L'ORIGINE DU PROJET" : "THE IDEA BEHIND IT"}
          </div>

          <h2>
            {isFrench
              ? <>Le gaming est plus qu'un <span>jeu.</span></>
              : <>Gaming is more than just a <span>game.</span></>}
          </h2>

          <p>
            {isFrench
              ? "Derrière chaque partie, il y a des rencontres, des équipes, des communautés et des souvenirs. NEXORA souhaite réunir ces différentes expériences dans un environnement pensé pour les joueurs."
              : "Behind every game are connections, teams, communities and memories. NEXORA aims to bring these experiences together in an environment designed for players."}
          </p>
        </div>

        <div className="about-v2-intro-panel">
          <div className="about-v2-intro-icon">
            <Globe size={30} />
          </div>
          <div>
            <span>{isFrench ? "L'UNIVERS NEXORA" : "THE NEXORA UNIVERSE"}</span>
            <h3>{isFrench ? "Une nouvelle façon de se connecter." : "A new way to connect."}</h3>
            <p>
              {isFrench
                ? "Une vision qui place les joueurs, les échanges et les expériences partagées au centre du projet."
                : "A vision that puts gamers, communication and shared experiences at the heart of the project."}
            </p>
          </div>
          <div className="about-v2-intro-symbol">N.</div>
        </div>
      </section>

      <section className="nexora-pages-section about-v2-pillars">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Compass size={16} />
            {isFrench ? "NOS FONDATIONS" : "OUR FOUNDATIONS"}
          </div>

          <h2>
            {isFrench
              ? <>Ce qui guide <span>NEXORA.</span></>
              : <>What drives <span>NEXORA.</span></>}
          </h2>

          <p>
            {isFrench
              ? "Trois principes qui orientent le développement du projet."
              : "Three principles guiding the project's development."}
          </p>
        </div>

        <div className="nexora-pages-card-grid">
          <article className="nexora-pages-card">
            <div className="nexora-pages-card-top">
              <div className="nexora-pages-card-icon"><Target size={23} /></div>
              <span>01</span>
            </div>
            <h3>{isFrench ? "Notre mission" : "Our Mission"}</h3>
            <p>
              {isFrench
                ? "Créer un espace qui facilite les connexions entre joueurs et communautés."
                : "Create a space that makes connections between players and communities easier."}
            </p>
            <div className="nexora-pages-card-line" />
          </article>

          <article className="nexora-pages-card">
            <div className="nexora-pages-card-top">
              <div className="nexora-pages-card-icon"><Eye size={23} /></div>
              <span>02</span>
            </div>
            <h3>{isFrench ? "Notre vision" : "Our Vision"}</h3>
            <p>
              {isFrench
                ? "Imaginer un univers gaming dans lequel chacun peut trouver sa place."
                : "Imagine a gaming universe where everyone can find their place."}
            </p>
            <div className="nexora-pages-card-line" />
          </article>

          <article className="nexora-pages-card">
            <div className="nexora-pages-card-top">
              <div className="nexora-pages-card-icon"><Rocket size={23} /></div>
              <span>03</span>
            </div>
            <h3>{isFrench ? "Notre ambition" : "Our Ambition"}</h3>
            <p>
              {isFrench
                ? "Faire évoluer NEXORA progressivement pour construire une expérience solide."
                : "Grow NEXORA step by step and build a solid experience."}
            </p>
            <div className="nexora-pages-card-line" />
          </article>
        </div>
      </section>

      <section className="nexora-pages-section about-v2-values">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Heart size={16} />
            {isFrench ? "NOS VALEURS" : "OUR VALUES"}
          </div>

          <h2>
            {isFrench
              ? <>Les principes derrière chaque <span>idée.</span></>
              : <>The principles behind every <span>idea.</span></>}
          </h2>

          <p>
            {isFrench
              ? "L'identité que nous souhaitons donner à NEXORA."
              : "The identity we want NEXORA to represent."}
          </p>
        </div>

        <div className="nexora-pages-card-grid about-v2-values-grid">
          {values.map((value) => (
            <article className="nexora-pages-card" key={value.number}>
              <div className="nexora-pages-card-top">
                <div className="nexora-pages-card-icon">{value.icon}</div>
                <span>{value.number}</span>
              </div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
              <div className="nexora-pages-card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="nexora-pages-section about-v2-goals">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Gamepad2 size={16} />
            {isFrench ? "NOS OBJECTIFS" : "OUR GOALS"}
          </div>

          <h2>
            {isFrench
              ? <>Construire <span>étape par étape.</span></>
              : <>Building <span>step by step.</span></>}
          </h2>
        </div>

        <div className="about-v2-goals-list">
          {goals.map((goal) => (
            <div className="about-v2-goal" key={goal.number}>
              <div className="about-v2-goal-number">{goal.number}</div>
              <div className="about-v2-goal-content">
                <h3>{goal.title}</h3>
                <p>{goal.description}</p>
              </div>
              <span className="about-v2-goal-status">
                <Check size={14} />
                {isFrench ? "OBJECTIF" : "GOAL"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="nexora-pages-final">
        <div className="nexora-pages-final-glow" />
        <div className="nexora-pages-tag">
          <Trophy size={16} />
          {isFrench ? "L'AVENTURE CONTINUE" : "THE JOURNEY CONTINUES"}
        </div>

        <h2>
          {isFrench
            ? <>Découvre la suite de <span>NEXORA.</span></>
            : <>Discover what's next for <span>NEXORA.</span></>}
        </h2>

        <p>
          {isFrench
            ? "Explore les fonctionnalités imaginées pour donner vie à cette vision."
            : "Explore the features envisioned to bring this vision to life."}
        </p>

        <Link to="/features" className="nexora-pages-primary">
          {isFrench ? "Explorer les fonctionnalités" : "Explore Features"}
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default About;
