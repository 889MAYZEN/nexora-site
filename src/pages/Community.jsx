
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
  ArrowRight,
  MessagesSquare,
  Zap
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
      title: isFrench ? "Discussions" : "Discussions",
      description: isFrench
        ? "Échange avec les membres, partage tes idées et fais de nouvelles rencontres."
        : "Chat with members, share your ideas and meet new people.",
      status: isFrench ? "À DÉCOUVRIR" : "EXPLORE"
    },
    {
      icon: <Newspaper size={25} />,
      number: "02",
      title: isFrench ? "Actualités" : "News & Updates",
      description: isFrench
        ? "Reste informé des nouveautés et des annonces concernant NEXORA."
        : "Stay up to date with NEXORA news and announcements.",
      status: isFrench ? "À DÉCOUVRIR" : "EXPLORE"
    },
    {
      icon: <CalendarDays size={25} />,
      number: "03",
      title: isFrench ? "Événements" : "Events",
      description: isFrench
        ? "Participe aux événements et partage des moments avec la communauté."
        : "Join events and share great moments with the community.",
      status: isFrench ? "À DÉCOUVRIR" : "EXPLORE"
    },
    {
      icon: <Gamepad2 size={25} />,
      number: "04",
      title: "Gaming",
      description: isFrench
        ? "Trouve des coéquipiers, découvre des jeux et joue ensemble."
        : "Find teammates, discover games and play together.",
      status: isFrench ? "À DÉCOUVRIR" : "EXPLORE"
    }
  ];

  const values = [
    {
      icon: <Heart size={23} />,
      title: isFrench ? "Respect" : "Respect",
      description: isFrench
        ? "Une communauté accueillante où chacun peut trouver sa place."
        : "A welcoming community where everyone can feel at home."
    },
    {
      icon: <Users size={23} />,
      title: isFrench ? "Entraide" : "Support",
      description: isFrench
        ? "S'entraider, progresser et avancer ensemble."
        : "Helping each other, improving and growing together."
    },
    {
      icon: <Lightbulb size={23} />,
      title: isFrench ? "Créativité" : "Creativity",
      description: isFrench
        ? "Partager des idées et construire de nouveaux projets."
        : "Sharing ideas and building new projects."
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
              ? "Un espace pour les joueurs, les passionnés de technologie et tous ceux qui souhaitent faire partie de l'aventure NEXORA."
              : "A place for gamers, technology enthusiasts and everyone who wants to be part of the NEXORA journey."}
          </p>

          <div className="hero-actions">
            <a href="#community-discord" className="button-primary">
              {isFrench ? "Rejoindre la communauté" : "Join the Community"}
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

      <section className="home-intro">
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
            ? "NEXORA souhaite créer un environnement où les joueurs peuvent discuter, jouer, partager leurs expériences et rencontrer de nouvelles personnes."
            : "NEXORA aims to create an environment where players can chat, play, share experiences and meet new people."}
        </p>
      </section>

      {/* COMMUNITY SPACES */}

      <section className="community-spaces">
        <div className="features-heading">
          <div className="section-tag">
            <Sparkles size={16} />
            {isFrench ? "L'EXPÉRIENCE NEXORA" : "THE NEXORA EXPERIENCE"}
          </div>

          <h2>
            {isFrench
              ? "Tout commence ensemble."
              : "Everything starts together."}
          </h2>

          <p>
            {isFrench
              ? "Découvre les différents espaces de notre communauté."
              : "Discover the different spaces within our community."}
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

      {/* DISCORD PRESENTATION */}

      <section className="community-spaces" id="community-discord">
        <div className="home-download">
          <div className="download-glow"></div>

          <div className="section-tag">
            <MessagesSquare size={17} />
            {isFrench ? "NOTRE SERVEUR DISCORD" : "OUR DISCORD SERVER"}
          </div>

          <h2>
            {isFrench
              ? "L'aventure continue sur Discord."
              : "The journey continues on Discord."}
          </h2>

          <p>
            {isFrench
              ? "Retrouve la communauté NEXORA sur Discord. Discute, joue, partage tes idées et rencontre les autres membres."
              : "Find the NEXORA community on Discord. Chat, play, share your ideas and meet other members."}
          </p>

          <div className="hero-actions">
            <a
              href={discordLink}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
            >
              {isFrench ? "Rejoindre le Discord" : "Join the Discord"}
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="community-card-bottom">
            <span className="community-status">
              <span className="status-dot"></span>
              {isFrench ? "INVITATION DISPONIBLE" : "INVITE AVAILABLE"}
            </span>
          </div>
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
              ? "Les valeurs que nous voulons placer au cœur de notre communauté."
              : "The values we want at the heart of our community."}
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

      {/* FINAL CTA */}

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Zap size={16} />
          {isFrench ? "L'AVENTURE COMMENCE" : "THE JOURNEY BEGINS"}
        </div>

        <h2>
          {isFrench
            ? "Prêt à découvrir NEXORA ?"
            : "Ready to discover NEXORA?"}
        </h2>

        <p>
          {isFrench
            ? "Rejoins-nous et participe à la construction de notre communauté."
            : "Join us and become part of our growing community."}
        </p>

        <a
          href={discordLink}
          target="_blank"
          rel="noopener noreferrer"
          className="button-primary"
        >
          {isFrench ? "Nous rejoindre" : "Join us"}
          <ArrowRight size={18} />
        </a>
      </section>

    </main>
  );
}

export default Community;
