
import {
  Users,
  MessageCircle,
  Newspaper,
  CalendarDays,
  ArrowUpRight,
  Sparkles,
  Heart,
  Gamepad2,
  Lightbulb
} from "lucide-react";

import { useTranslation } from "react-i18next";

function Community() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const spaces = [
    {
      icon: <MessageCircle size={25} />,
      title: "Discord",
      description: isFrench
        ? "Discute avec les joueurs, partage tes idées et échange autour de l'univers gaming."
        : "Chat with gamers, share your ideas and talk about the gaming universe.",
      status: isFrench ? "LIEN BIENTÔT DISPONIBLE" : "LINK COMING SOON"
    },
    {
      icon: <Newspaper size={25} />,
      title: isFrench ? "Actualités" : "News & Updates",
      description: isFrench
        ? "Suis les nouveautés, les annonces et les avancées du développement."
        : "Follow new features, announcements and development progress.",
      status: isFrench ? "BIENTÔT DISPONIBLE" : "COMING SOON"
    },
    {
      icon: <CalendarDays size={25} />,
      title: isFrench ? "Événements" : "Events",
      description: isFrench
        ? "Découvre les futurs événements et activités organisés autour de NEXORA."
        : "Discover future events and activities organized around NEXORA.",
      status: isFrench ? "BIENTÔT DISPONIBLE" : "COMING SOON"
    }
  ];

  const values = [
    {
      icon: <Users size={23} />,
      title: isFrench ? "Rencontres" : "Connections",
      description: isFrench
        ? "Faire connaissance avec d'autres joueurs."
        : "Get to know other gamers."
    },
    {
      icon: <Lightbulb size={23} />,
      title: isFrench ? "Idées" : "Ideas",
      description: isFrench
        ? "Partager des suggestions pour améliorer NEXORA."
        : "Share suggestions to improve NEXORA."
    },
    {
      icon: <Gamepad2 size={23} />,
      title: isFrench ? "Gaming" : "Gaming",
      description: isFrench
        ? "Partager sa passion et jouer ensemble."
        : "Share your passion and play together."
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
            NEXORA COMMUNITY
          </div>

          <h1>
            {isFrench
              ? "REJOINS L'UNIVERS NEXORA."
              : "BE PART OF NEXORA."}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "Un projet évolue encore mieux lorsqu'il est construit avec sa communauté. Suis NEXORA et participe à son développement."
              : "A project grows even better when it is built with its community. Follow NEXORA and take part in its development."}
          </p>
        </div>
      </section>

      <section className="home-intro">
        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "L'ESPRIT COMMUNAUTAIRE" : "THE COMMUNITY SPIRIT"}
        </div>

        <h2>
          {isFrench
            ? "NEXORA se construit ensemble."
            : "NEXORA is built together."}
        </h2>

        <p>
          {isFrench
            ? "La communauté occupe une place importante dans le projet. Les échanges, les idées et les retours des joueurs permettront de faire évoluer NEXORA au fil du temps."
            : "The community plays an important role in this project. Discussions, ideas and player feedback will help NEXORA evolve over time."}
        </p>

        <div className="intro-decoration">
          <div className="intro-symbol">N.</div>
        </div>
      </section>

      <section className="home-features">
        <div className="features-heading">
          <div className="section-tag">
            <Users size={16} />
            {isFrench ? "NOS ESPACES" : "OUR SPACES"}
          </div>

          <h2>
            {isFrench
              ? "Retrouve NEXORA."
              : "Connect with NEXORA."}
          </h2>

          <p>
            {isFrench
              ? "Les différents espaces pour suivre le projet et échanger avec la communauté."
              : "Different spaces to follow the project and interact with the community."}
          </p>
        </div>

        <div className="feature-grid">
          {spaces.map((space) => (
            <div className="feature-card" key={space.title}>
              <div className="feature-icon">
                {space.icon}
              </div>

              <h3>{space.title}</h3>
              <p>{space.description}</p>

              <span className="coming-soon-label">
                <span className="status-dot"></span>
                {space.status}
              </span>

              <div className="feature-card-line"></div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-features">
        <div className="features-heading">
          <div className="section-tag">
            <Heart size={16} />
            {isFrench ? "CE QUI NOUS RASSEMBLE" : "WHAT BRINGS US TOGETHER"}
          </div>

          <h2>
            {isFrench
              ? "Une communauté, plusieurs passions."
              : "One community, many passions."}
          </h2>

          <p>
            {isFrench
              ? "Trois éléments qui participent à l'esprit de NEXORA."
              : "Three elements that are part of the NEXORA spirit."}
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
          NEXORA COMMUNITY
        </div>

        <h2>
          {isFrench
            ? "Construisons NEXORA ensemble."
            : "Let's build NEXORA together."}
        </h2>

        <p>
          {isFrench
            ? "Chaque idée, chaque retour et chaque joueur contribue à faire évoluer le projet. L'aventure ne fait que commencer."
            : "Every idea, every piece of feedback and every gamer helps shape the project. The journey is just beginning."}
        </p>
      </section>
    </main>
  );
}

export default Community;
