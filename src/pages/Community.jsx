
import {
  Users,
  MessageCircle,
  Newspaper,
  CalendarDays,
  Sparkles,
  Heart,
  Gamepad2,
  Lightbulb,
  ShieldCheck,
  Globe,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Community() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const discordLink = "https://discord.gg/xpTHp546Kc";

  const spaces = [
    {
      icon: <MessageCircle size={25} />,
      number: "01",
      title: "Discussions",
      description: isFrench
        ? "Un espace pour échanger, partager des idées et rencontrer d'autres joueurs."
        : "A space to chat, share ideas and meet other players.",
      status: isFrench ? "À VENIR" : "COMING SOON"
    },
    {
      icon: <Newspaper size={25} />,
      number: "02",
      title: isFrench ? "Actualités" : "News & Updates",
      description: isFrench
        ? "Retrouve les informations et les nouveautés concernant NEXORA."
        : "Stay informed about NEXORA news and announcements.",
      status: isFrench ? "À VENIR" : "COMING SOON"
    },
    {
      icon: <CalendarDays size={25} />,
      number: "03",
      title: isFrench ? "Événements" : "Events",
      description: isFrench
        ? "Des événements pour réunir les joueurs et faire vivre la communauté."
        : "Events designed to bring players together and grow the community.",
      status: isFrench ? "À VENIR" : "COMING SOON"
    },
    {
      icon: <Gamepad2 size={25} />,
      number: "04",
      title: "Gaming",
      description: isFrench
        ? "Partage tes jeux favoris et découvre de nouveaux coéquipiers."
        : "Share your favorite games and discover new teammates.",
      status: isFrench ? "À VENIR" : "COMING SOON"
    }
  ];

  const values = [
    {
      icon: <Heart size={23} />,
      title: "Respect",
      description: isFrench
        ? "Une communauté accueillante où chacun a sa place."
        : "A welcoming community where everyone belongs."
    },
    {
      icon: <Users size={23} />,
      title: isFrench ? "Entraide" : "Support",
      description: isFrench
        ? "Avancer ensemble et s'aider mutuellement."
        : "Growing together and helping each other."
    },
    {
      icon: <Lightbulb size={23} />,
      title: isFrench ? "Créativité" : "Creativity",
      description: isFrench
        ? "Partager des idées et construire quelque chose ensemble."
        : "Sharing ideas and building something together."
    }
  ];

  return (
    <main className="community-page">
      {/* HERO */}

      <section className="premium-hero">
        <div className="hero-glow"></div>
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            {isFrench ? "LA COMMUNAUTÉ NEXORA" : "THE NEXORA COMMUNITY"}
          </div>

          <h1>
            {isFrench ? (
              <>
                PLUS FORTS
                <br />
                <span className="gradient-text">ENSEMBLE.</span>
              </>
            ) : (
              <>
                BETTER
                <br />
                <span className="gradient-text">TOGETHER.</span>
              </>
            )}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "NEXORA a pour ambition de rassembler les joueurs autour d'une communauté ouverte, active et passionnée par le gaming."
              : "NEXORA aims to bring players together through an open, active community built around gaming."}
          </p>

          <div className="hero-actions">
            <a href="#community-spaces" className="button-primary">
              {isFrench ? "Découvrir la communauté" : "Explore the Community"}
              <ArrowRight size={18} />
            </a>

            <Link to="/about" className="button-secondary">
              {isFrench ? "Notre vision" : "Our Vision"}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="home-intro" id="community-spaces">
        <div className="section-tag">
          <Globe size={16} />
          {isFrench ? "UN ESPACE POUR TOUS" : "A SPACE FOR EVERYONE"}
        </div>

        <h2>
          {isFrench
            ? "Le gaming rassemble."
            : "Gaming brings people together."}
        </h2>

        <p>
          {isFrench
            ? "Que tu sois là pour discuter, jouer, partager tes idées ou découvrir de nouvelles personnes, NEXORA souhaite devenir un point de rencontre pour les passionnés de gaming."
            : "Whether you want to chat, play, share ideas or meet new people, NEXORA aims to become a meeting point for gaming enthusiasts."}
        </p>
      </section>

      {/* COMMUNITY SPACES */}

      <section className="community-spaces">
        <div className="features-heading">
          <div className="section-tag">
            <Sparkles size={16} />
            {isFrench ? "LES ESPACES COMMUNAUTAIRES" : "COMMUNITY SPACES"}
          </div>

          <h2>
            {isFrench
              ? "Une communauté pleine de possibilités."
              : "A community full of possibilities."}
          </h2>

          <p>
            {isFrench
              ? "Voici les espaces que nous souhaitons développer autour de NEXORA."
              : "Discover the spaces we plan to develop around NEXORA."}
          </p>
        </div>

        <div className="feature-grid">
          {spaces.map((space) => (
            <article className="feature-card" key={space.number}>
              <div className="feature-card-top">
                <div className="feature-icon">{space.icon}</div>
                <span>{space.number}</span>
              </div>

              <h3>{space.title}</h3>
              <p>{space.description}</p>

              <div className="community-card-bottom">
                <span className="community-status">
                  <span className="status-dot"></span>
                  {space.status}
                </span>
              </div>

              <div className="feature-card-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* VALUES */}

      <section className="about-values">
        <div className="features-heading">
          <div className="section-tag">
            <ShieldCheck size={16} />
            {isFrench ? "L'ESPRIT NEXORA" : "THE NEXORA SPIRIT"}
          </div>

          <h2>
            {isFrench
              ? "Une communauté à notre image."
              : "A community built on shared values."}
          </h2>

          <p>
            {isFrench
              ? "Les valeurs que nous souhaitons mettre au cœur de cette communauté."
              : "The values we want at the heart of this community."}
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

      {/* DISCORD CTA */}

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <MessageCircle size={16} />
          {isFrench ? "REJOINS LA COMMUNAUTÉ" : "JOIN THE COMMUNITY"}
        </div>

        <h2>
          {isFrench
            ? "On se retrouve sur Discord ?"
            : "See you on Discord?"}
        </h2>

        <p>
          {isFrench
            ? "Rejoins NEXORA, rencontre d'autres joueurs et participe à la vie de notre communauté."
            : "Join NEXORA, meet other players and become part of our community."}
        </p>

        <a
          href={discordLink}
          target="_blank"
          rel="noopener noreferrer"
          className="button-primary"
        >
          {isFrench ? "Rejoindre notre Discord" : "Join our Discord"}
          <ArrowRight size={18} />
        </a>
      </section>

      {/* FINAL CTA */}

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Users size={16} />
          {isFrench ? "L'AVENTURE COMMENCE" : "THE JOURNEY BEGINS"}
        </div>

        <h2>
          {isFrench
            ? "Découvre ce que nous préparons."
            : "Discover what we're building."}
        </h2>

        <p>
          {isFrench
            ? "Explore le projet et découvre les ambitions de NEXORA."
            : "Explore the project and discover the ambitions behind NEXORA."}
        </p>

        <Link to="/about" className="button-primary">
          {isFrench ? "À propos de NEXORA" : "About NEXORA"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Community;
