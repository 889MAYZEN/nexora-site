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
  Zap,
  Rocket,
  Lock
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Features() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const categories = [
    {
      number: "01",
      icon: <Users size={23} />,
      title: isFrench ? "Communauté & identité" : "Community & Identity",
      description: isFrench
        ? "Un espace pour exprimer ton identité et créer des connexions."
        : "A space to express your identity and build connections.",
      features: [
        {
          icon: <UserRound />,
          title: isFrench ? "Profils joueurs" : "Player Profiles",
          description: isFrench
            ? "Présente ton profil, tes jeux favoris et ton univers."
            : "Showcase your profile, favorite games and personality."
        },
        {
          icon: <Users />,
          title: isFrench ? "Communautés" : "Communities",
          description: isFrench
            ? "Rejoins des espaces qui rassemblent les joueurs."
            : "Join spaces that bring players together."
        },
        {
          icon: <MessageCircle />,
          title: isFrench ? "Messagerie" : "Messaging",
          description: isFrench
            ? "Échange et discute avec les autres membres."
            : "Connect and chat with other members."
        },
        {
          icon: <Activity />,
          title: isFrench ? "Activité" : "Activity",
          description: isFrench
            ? "Découvre les actualités et les activités de la communauté."
            : "Discover community news and activity."
        },
        {
          icon: <Mic />,
          title: isFrench ? "Espaces vocaux" : "Voice Spaces",
          description: isFrench
            ? "Retrouve les autres joueurs pour discuter ensemble."
            : "Meet other players and talk together."
        }
      ]
    },
    {
      number: "02",
      icon: <Gamepad2 size={23} />,
      title: isFrench ? "Gaming & équipes" : "Gaming & Teams",
      description: isFrench
        ? "Des outils pour faciliter les rencontres et les sessions de jeu."
        : "Tools designed to make meeting players and gaming together easier.",
      features: [
        {
          icon: <Gamepad2 />,
          title: isFrench ? "Jeux favoris" : "Favorite Games",
          description: isFrench
            ? "Mets en avant les jeux auxquels tu aimes jouer."
            : "Showcase the games you enjoy playing."
        },
        {
          icon: <Target />,
          title: isFrench ? "Recherche d'équipe" : "Team Finder",
          description: isFrench
            ? "Trouve des joueurs selon tes envies et tes objectifs."
            : "Find players based on your interests and goals."
        },
        {
          icon: <ShieldCheck />,
          title: isFrench ? "Guildes" : "Guilds",
          description: isFrench
            ? "Crée ou rejoins des groupes de joueurs."
            : "Create or join groups of players."
        },
        {
          icon: <Compass />,
          title: isFrench ? "Découverte" : "Discovery",
          description: isFrench
            ? "Explore de nouveaux joueurs et univers gaming."
            : "Explore new players and gaming communities."
        }
      ]
    },
    {
      number: "03",
      icon: <Trophy size={23} />,
      title: isFrench ? "Progression & compétition" : "Progression & Competition",
      description: isFrench
        ? "Une vision tournée vers les objectifs et les accomplissements."
        : "A vision focused on goals, progress and achievements.",
      features: [
        {
          icon: <BarChart3 />,
          title: isFrench ? "Statistiques" : "Statistics",
          description: isFrench
            ? "Découvre des données pour suivre ton activité gaming."
            : "Discover insights about your gaming activity."
        },
        {
          icon: <Trophy />,
          title: isFrench ? "Classements" : "Leaderboards",
          description: isFrench
            ? "Compare les progressions et relève de nouveaux défis."
            : "Compare progress and take on new challenges."
        },
        {
          icon: <Medal />,
          title: isFrench ? "Succès" : "Achievements",
          description: isFrench
            ? "Valorise tes accomplissements et tes objectifs atteints."
            : "Celebrate your achievements and milestones."
        },
        {
          icon: <Zap />,
          title: isFrench ? "Objectifs" : "Goals",
          description: isFrench
            ? "Définis tes objectifs et suis ton évolution."
            : "Set your goals and follow your progress."
        }
      ]
    }
  ];

  return (
    <main className="features-page-v2">

      {/* HERO */}

      <section className="features-hero-v2">
        <div className="features-hero-grid" />
        <div className="features-hero-glow" />

        <div className="features-hero-content">
          <div className="features-eyebrow">
            <span />
            {isFrench ? "L'UNIVERS NEXORA" : "THE NEXORA UNIVERSE"}
          </div>

          <h1>
            {isFrench ? (
              <>
                BIEN PLUS QUE
                <br />
                <span>DES FONCTIONNALITÉS.</span>
              </>
            ) : (
              <>
                MORE THAN
                <br />
                <span>JUST FEATURES.</span>
              </>
            )}
          </h1>

          <p>
            {isFrench
              ? "Découvre les idées qui donnent vie à NEXORA : un univers pensé pour connecter les joueurs et créer de nouvelles expériences."
              : "Discover the ideas behind NEXORA: a universe designed to connect players and create new experiences."}
          </p>

          <div className="features-hero-actions">
            <a href="#feature-categories" className="features-primary-button">
              {isFrench ? "Explorer les fonctionnalités" : "Explore Features"}
              <ArrowRight size={18} />
            </a>

            <Link to="/about" className="features-secondary-button">
              {isFrench ? "Notre vision" : "Our Vision"}
            </Link>
          </div>

          <div className="features-hero-note">
            <Sparkles size={16} />
            {isFrench
              ? "IMAGINÉ POUR LES JOUEURS. CONSTRUIT POUR L'AVENIR."
              : "DESIGNED FOR GAMERS. BUILT FOR THE FUTURE."}
          </div>
        </div>

        <div className="features-hero-visual">
          <div className="features-visual-orbit orbit-one" />
          <div className="features-visual-orbit orbit-two" />
          <div className="features-visual-core">
            <Gamepad2 size={65} strokeWidth={1.2} />
            <span>NEXORA</span>
            <small>GAMING UNIVERSE</small>
          </div>
          <div className="features-floating-icon floating-one">
            <Users size={23} />
          </div>
          <div className="features-floating-icon floating-two">
            <Trophy size={23} />
          </div>
          <div className="features-floating-icon floating-three">
            <Zap size={23} />
          </div>
        </div>

        <div className="features-hero-bottom">
          <span>01 — COMMUNITY</span>
          <span>02 — GAMING</span>
          <span>03 — PROGRESSION</span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="features-intro-v2">
        <div className="features-section-tag">
          <Sparkles size={16} />
          {isFrench ? "NOTRE AMBITION" : "OUR AMBITION"}
        </div>

        <h2>
          {isFrench ? (
            <>
              Un seul univers.
              <br />
              <span>De nombreuses possibilités.</span>
            </>
          ) : (
            <>
              One universe.
              <br />
              <span>Endless possibilities.</span>
            </>
          )}
        </h2>

        <p>
          {isFrench
            ? "NEXORA est actuellement en développement. Ces fonctionnalités représentent notre vision du projet et sont susceptibles d'évoluer au fil de sa création."
            : "NEXORA is currently in development. These features represent our vision for the project and may evolve as development progresses."}
        </p>

        <div className="features-development-status">
          <span className="features-status-dot" />
          {isFrench ? "PROJET EN DÉVELOPPEMENT" : "PROJECT IN DEVELOPMENT"}
        </div>
      </section>

      {/* FEATURE CATEGORIES */}

      <section className="features-categories-v2" id="feature-categories">
        {categories.map((category) => (
          <div className="features-category-v2" key={category.number}>

            <div className="features-category-heading">
              <div className="features-category-icon">
                {category.icon}
              </div>

              <div className="features-category-title">
                <span>
                  {isFrench ? "CATÉGORIE" : "CATEGORY"} {category.number}
                </span>
                <h2>{category.title}</h2>
                <p>{category.description}</p>
              </div>

              <div className="features-category-count">
                {String(category.features.length).padStart(2, "0")}
                <small>{isFrench ? "IDÉES" : "IDEAS"}</small>
              </div>
            </div>

            <div className="features-grid-v2">
              {category.features.map((feature, index) => (
                <article className="features-card-v2" key={feature.title}>
                  <div className="features-card-top">
                    <div className="features-card-icon">
                      {feature.icon}
                    </div>
                    <span>
                      {category.number}.{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <div className="features-card-bottom">
                    <span />
                    <Lock size={14} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* FINAL CTA */}

      <section className="features-final-v2">
        <div className="features-final-glow" />

        <div className="features-section-tag">
          <Rocket size={16} />
          {isFrench ? "LA SUITE DE L'AVENTURE" : "WHAT COMES NEXT"}
        </div>

        <h2>
          {isFrench ? (
            <>
              L'univers NEXORA
              <br />
              <span>ne fait que commencer.</span>
            </>
          ) : (
            <>
              The NEXORA universe
              <br />
              <span>is just getting started.</span>
            </>
          )}
        </h2>

        <p>
          {isFrench
            ? "Suis le développement du projet et découvre les prochaines étapes."
            : "Follow the project's development and discover what's coming next."}
        </p>

        <div className="features-final-actions">
          <Link to="/demo" className="features-primary-button">
            {isFrench ? "Découvrir la présentation" : "Discover the Presentation"}
            <ArrowRight size={18} />
          </Link>

          <Link to="/community" className="features-secondary-button">
            {isFrench ? "Rejoindre la communauté" : "Join the Community"}
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Features;