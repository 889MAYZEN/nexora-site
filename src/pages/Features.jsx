
import {
  Users,
  Target,
  ShieldCheck,
  Trophy,
  MessageCircle,
  Gamepad2,
  Activity,
  Mic,
  Medal,
  UserRound,
  BarChart3,
  Sparkles,
  ArrowRight,
  Compass,
  Zap
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Features() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const categories = [
    {
      number: "01",
      title: isFrench ? "Communauté & identité" : "Community & Identity",
      description: isFrench
        ? "Un espace pour représenter ton identité et rencontrer d'autres joueurs."
        : "A space to represent yourself and connect with other players.",
      features: [
        {
          icon: <UserRound size={22} />,
          title: isFrench ? "Profils joueurs" : "Player Profiles",
          description: isFrench
            ? "Un profil pour présenter ton identité et tes jeux."
            : "A profile to showcase your identity and games."
        },
        {
          icon: <Users size={22} />,
          title: isFrench ? "Communautés" : "Communities",
          description: isFrench
            ? "Des espaces pour rassembler les joueurs."
            : "Dedicated spaces to bring players together."
        },
        {
          icon: <MessageCircle size={22} />,
          title: isFrench ? "Messagerie" : "Messaging",
          description: isFrench
            ? "Des échanges et des discussions entre joueurs."
            : "Conversations and discussions between players."
        },
        {
          icon: <Activity size={22} />,
          title: isFrench ? "Activité" : "Activity",
          description: isFrench
            ? "Un espace pour découvrir les actualités de la communauté."
            : "A place to discover community activity."
        },
        {
          icon: <Mic size={22} />,
          title: isFrench ? "Espaces vocaux" : "Voice Spaces",
          description: isFrench
            ? "Des espaces pour échanger et jouer ensemble."
            : "Spaces to talk and play together."
        }
      ]
    },
    {
      number: "02",
      title: isFrench ? "Gaming & équipes" : "Gaming & Teams",
      description: isFrench
        ? "Des outils imaginés pour faciliter les rencontres et les sessions de jeu."
        : "Ideas designed to make finding players and gaming together easier.",
      features: [
        {
          icon: <Gamepad2 size={22} />,
          title: isFrench ? "Jeux favoris" : "Favorite Games",
          description: isFrench
            ? "Mets en avant les jeux auxquels tu joues."
            : "Showcase the games you enjoy playing."
        },
        {
          icon: <Target size={22} />,
          title: isFrench ? "Recherche d'équipe" : "Team Finder",
          description: isFrench
            ? "Trouve des joueurs selon tes envies et tes objectifs."
            : "Find players based on your interests and goals."
        },
        {
          icon: <ShieldCheck size={22} />,
          title: isFrench ? "Guildes" : "Guilds",
          description: isFrench
            ? "Crée ou rejoins des groupes de joueurs."
            : "Create or join groups of players."
        },
        {
          icon: <Compass size={22} />,
          title: isFrench ? "Découverte" : "Discovery",
          description: isFrench
            ? "Explore de nouveaux joueurs et univers gaming."
            : "Explore new players and gaming communities."
        }
      ]
    },
    {
      number: "03",
      title: isFrench ? "Progression & compétition" : "Progression & Competition",
      description: isFrench
        ? "Une vision tournée vers les objectifs, les performances et les accomplissements."
        : "A vision focused on goals, performance and achievements.",
      features: [
        {
          icon: <BarChart3 size={22} />,
          title: isFrench ? "Statistiques" : "Statistics",
          description: isFrench
            ? "Des données pour suivre ton activité gaming."
            : "Insights to follow your gaming activity."
        },
        {
          icon: <Trophy size={22} />,
          title: isFrench ? "Classements" : "Leaderboards",
          description: isFrench
            ? "Des classements pour comparer les progressions."
            : "Leaderboards to compare progress."
        },
        {
          icon: <Medal size={22} />,
          title: isFrench ? "Succès" : "Achievements",
          description: isFrench
            ? "Des récompenses pour valoriser tes accomplissements."
            : "Achievements to celebrate your milestones."
        },
        {
          icon: <Zap size={22} />,
          title: isFrench ? "Objectifs" : "Goals",
          description: isFrench
            ? "Définis tes objectifs et suis ton évolution."
            : "Set your goals and follow your progress."
        }
      ]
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
            {isFrench ? "L'UNIVERS NEXORA" : "THE NEXORA UNIVERSE"}
          </div>

          <h1>
            {isFrench ? (
              <>
                PENSÉ POUR
                <br />
                <span className="gradient-text">LES JOUEURS.</span>
              </>
            ) : (
              <>
                BUILT AROUND
                <br />
                <span className="gradient-text">THE PLAYERS.</span>
              </>
            )}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "Découvre les différentes fonctionnalités imaginées pour faire de NEXORA un espace gaming connecté."
              : "Explore the ideas and features envisioned to make NEXORA a connected gaming space."}
          </p>

          <div className="hero-actions">
            <a href="#feature-list" className="button-primary">
              {isFrench ? "Explorer les fonctionnalités" : "Explore Features"}
              <ArrowRight size={18} />
            </a>

            <Link to="/about" className="button-secondary">
              {isFrench ? "Notre vision" : "Our Vision"}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-intro" id="feature-list">
        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "CE QUI NOUS ANIME" : "WHAT DRIVES US"}
        </div>

        <h2>
          {isFrench
            ? "Un projet. Plusieurs possibilités."
            : "One project. Endless possibilities."}
        </h2>

        <p>
          {isFrench
            ? "NEXORA est actuellement en développement. Ces fonctionnalités représentent les grandes orientations du projet et pourront évoluer au fil de sa création."
            : "NEXORA is currently in development. These features represent the main directions of the project and may evolve as development progresses."}
        </p>
      </section>

      <section className="features-categories">
        {categories.map((category) => (
          <div className="feature-category" key={category.number}>
            <div className="category-heading">
              <div className="category-number">
                {category.number}
              </div>

              <div>
                <h2>{category.title}</h2>
                <p>{category.description}</p>
              </div>
            </div>

            <div className="feature-grid">
              {category.features.map((feature, index) => (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-card-top">
                    <div className="feature-icon">
                      {feature.icon}
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <div className="feature-card-line"></div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "LA SUITE DU PROJET" : "WHAT'S NEXT"}
        </div>

        <h2>
          {isFrench
            ? "Découvre ce qui se prépare."
            : "Discover what's coming."}
        </h2>

        <p>
          {isFrench
            ? "Suis l'évolution de NEXORA et découvre les prochaines étapes de son développement."
            : "Follow NEXORA's journey and discover the next stages of development."}
        </p>

        <Link to="/demo" className="button-primary">
          {isFrench ? "Voir la démonstration" : "View the Demo"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Features;
