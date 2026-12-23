
import {
  Sparkles,
  Target,
  Eye,
  Rocket,
  Heart,
  Users,
  Gamepad2,
  Trophy,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function About() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const values = [
    {
      icon: <Users size={25} />,
      title: isFrench ? "Connexion" : "Connection",
      description: isFrench
        ? "Rapprocher les joueurs et faciliter les rencontres autour des jeux."
        : "Bringing gamers closer and making it easier to connect through games."
    },
    {
      icon: <Gamepad2 size={25} />,
      title: isFrench ? "Communauté" : "Community",
      description: isFrench
        ? "Créer un environnement où chacun peut échanger, partager et jouer ensemble."
        : "Creating an environment where everyone can interact, share and play together."
    },
    {
      icon: <Trophy size={25} />,
      title: isFrench ? "Progression" : "Progress",
      description: isFrench
        ? "Encourager les joueurs à évoluer, relever des défis et atteindre leurs objectifs."
        : "Encouraging players to improve, take on challenges and reach their goals."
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
            ABOUT NEXORA
          </div>

          <h1>
            {isFrench
              ? "BIENVENUE DANS NEXORA."
              : "WELCOME TO NEXORA."}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "Un projet imaginé avec une ambition : rapprocher les joueurs et réunir leur univers gaming dans un seul environnement."
              : "A project built around one ambition: bringing gamers closer and uniting their gaming world in one environment."}
          </p>
        </div>
      </section>

      <section className="home-intro">
        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "L'ORIGINE DU PROJET" : "THE IDEA BEHIND IT"}
        </div>

        <h2>
          {isFrench
            ? "Une idée. Un univers. Une ambition."
            : "One idea. One universe. One ambition."}
        </h2>

        <p>
          {isFrench
            ? "NEXORA part d'une idée simple : les joueurs utilisent différents outils pour communiquer, trouver des coéquipiers, suivre leurs performances et faire vivre leurs communautés. Pourquoi ne pas réunir tout cela au même endroit ?"
            : "NEXORA starts with a simple idea: gamers use different tools to communicate, find teammates, track their performance and build communities. Why not bring it all together in one place?"}
        </p>

        <div className="intro-decoration">
          <div className="intro-symbol">N.</div>
        </div>
      </section>

      <section className="home-features">
        <div className="features-heading">
          <div className="section-tag">
            <Target size={16} />
            {isFrench ? "NOTRE OBJECTIF" : "OUR PURPOSE"}
          </div>

          <h2>
            {isFrench
              ? "Pourquoi NEXORA existe."
              : "Why NEXORA exists."}
          </h2>

          <p>
            {isFrench
              ? "Construire une expérience pensée autour des joueurs et de leurs besoins."
              : "Building an experience designed around gamers and their needs."}
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Target size={25} />
            </div>

            <h3>{isFrench ? "Notre mission" : "Our Mission"}</h3>

            <p>
              {isFrench
                ? "Faciliter les rencontres entre joueurs, encourager le jeu en équipe et donner aux communautés les outils pour se développer."
                : "Make it easier for gamers to connect, encourage teamwork and give communities the tools to grow."}
            </p>

            <div className="feature-card-line"></div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Eye size={25} />
            </div>

            <h3>{isFrench ? "Notre vision" : "Our Vision"}</h3>

            <p>
              {isFrench
                ? "Faire de NEXORA un environnement complet où chaque joueur peut trouver sa place, rencontrer d'autres passionnés et progresser."
                : "Make NEXORA a complete environment where every gamer can find their place, meet other enthusiasts and improve."}
            </p>

            <div className="feature-card-line"></div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Rocket size={25} />
            </div>

            <h3>{isFrench ? "Notre ambition" : "Our Ambition"}</h3>

            <p>
              {isFrench
                ? "Faire évoluer le projet étape par étape, améliorer l'expérience et construire quelque chose de durable."
                : "Develop the project step by step, improve the experience and build something that lasts."}
            </p>

            <div className="feature-card-line"></div>
          </div>
        </div>
      </section>

      <section className="home-features">
        <div className="features-heading">
          <div className="section-tag">
            <Heart size={16} />
            {isFrench ? "NOS VALEURS" : "OUR VALUES"}
          </div>

          <h2>
            {isFrench
              ? "Au cœur de NEXORA."
              : "At the heart of NEXORA."}
          </h2>

          <p>
            {isFrench
              ? "Trois idées fondamentales guident le développement du projet."
              : "Three fundamental ideas guide the development of this project."}
          </p>
        </div>

        <div className="feature-grid">
          {values.map((value) => (
            <div className="feature-card" key={value.title}>
              <div className="feature-icon">
                {value.icon}
              </div>

              <h3>{value.title}</h3>
              <p>{value.description}</p>

              <div className="feature-card-line"></div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "L'AVENIR DE NEXORA" : "THE FUTURE OF NEXORA"}
        </div>

        <h2>
          {isFrench
            ? "L'aventure ne fait que commencer."
            : "The journey is just beginning."}
        </h2>

        <p>
          {isFrench
            ? "NEXORA est un projet en développement, construit avec l'envie de proposer une nouvelle expérience aux joueurs. Et ce n'est que le début."
            : "NEXORA is a project in development, built with the ambition of offering gamers a new experience. And this is only the beginning."}
        </p>

        <Link to="/features" className="button-primary">
          {isFrench ? "Découvrir NEXORA" : "Discover NEXORA"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default About;
