
import {
  Users,
  Target,
  Shield,
  Trophy,
  MessageCircle,
  Gamepad2,
  Activity,
  Mic,
  Medal,
  UserRound,
  BarChart3,
  ArrowRight,
  Sparkles
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Features() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const categories = [
    {
      name: isFrench ? "IDENTITÉ & COMMUNAUTÉ" : "IDENTITY & COMMUNITY",
      description: isFrench
        ? "Construis ton identité et développe tes relations avec les autres joueurs."
        : "Build your identity and connect with other players.",
      features: [
        {
          icon: <UserRound size={26} />,
          title: isFrench ? "Profils personnalisés" : "Personal Profiles",
          description: isFrench
            ? "Crée ton identité gaming, personnalise ton profil et partage tes informations avec la communauté."
            : "Build your gaming identity, customize your profile and share your information with the community."
        },
        {
          icon: <Users size={26} />,
          title: isFrench ? "Communauté" : "Community",
          description: isFrench
            ? "Connecte-toi avec d'autres joueurs et développe de nouvelles relations autour de tes jeux préférés."
            : "Connect with other players and build new relationships around your favorite games."
        },
        {
          icon: <MessageCircle size={26} />,
          title: isFrench ? "Messagerie" : "Messaging",
          description: isFrench
            ? "Échange en privé ou dans des groupes pour rester connecté avec tes amis et tes équipes."
            : "Chat privately or in groups to stay connected with friends and teammates."
        },
        {
          icon: <Activity size={26} />,
          title: isFrench ? "Fil d'activité" : "Activity Feed",
          description: isFrench
            ? "Découvre les actualités de la communauté et partage tes activités avec les autres joueurs."
            : "Discover community updates and share your activities with other players."
        },
        {
          icon: <Mic size={26} />,
          title: isFrench ? "Salons vocaux" : "Voice Channels",
          description: isFrench
            ? "Retrouve tes amis et tes coéquipiers dans des espaces vocaux pour échanger et jouer ensemble."
            : "Meet your friends and teammates in voice spaces to chat and play together."
        }
      ]
    },
    {
      name: isFrench ? "GAMING & ÉQUIPES" : "GAMING & TEAMS",
      description: isFrench
        ? "Trouve des coéquipiers, suis ton activité et partage tes expériences."
        : "Find teammates, track your activity and share your experiences.",
      features: [
        {
          icon: <Gamepad2 size={26} />,
          title: isFrench ? "Statistiques gaming" : "Gaming Statistics",
          description: isFrench
            ? "Retrouve tes statistiques et visualise ton activité gaming pour mieux suivre ton évolution."
            : "Explore your statistics and gaming activity to better understand your progress."
        },
        {
          icon: <Target size={26} />,
          title: isFrench ? "Trouver une équipe" : "Find Your Team",
          description: isFrench
            ? "Trouve des joueurs compatibles avec ton style de jeu, tes objectifs et tes disponibilités."
            : "Find players who match your playstyle, goals and availability."
        },
        {
          icon: <Shield size={26} />,
          title: isFrench ? "Guildes" : "Guilds",
          description: isFrench
            ? "Crée ou rejoins une guilde, progresse avec tes membres et débloque des améliorations collectives."
            : "Create or join a guild, progress with your members and unlock shared upgrades."
        }
      ]
    },
    {
      name: isFrench ? "PROGRESSION & COMPÉTITION" : "PROGRESSION & COMPETITION",
      description: isFrench
        ? "Valorise tes accomplissements et suis tes performances."
        : "Showcase your achievements and track your performance.",
      features: [
        {
          icon: <Trophy size={26} />,
          title: isFrench ? "Classements" : "Leaderboards",
          description: isFrench
            ? "Compare les performances des joueurs et des guildes grâce à différents classements."
            : "Compare player and guild performances through different leaderboards."
        },
        {
          icon: <Medal size={26} />,
          title: isFrench ? "Succès et récompenses" : "Achievements",
          description: isFrench
            ? "Débloque des succès et mets en valeur tes accomplissements au sein de NEXORA."
            : "Unlock achievements and showcase your accomplishments across NEXORA."
        },
        {
          icon: <BarChart3 size={26} />,
          title: isFrench ? "Progression" : "Progression",
          description: isFrench
            ? "Gagne de l'expérience grâce à tes activités et suis ton évolution au fil du temps."
            : "Earn experience through activities and track your development over time."
        }
      ]
    }
  ];

  let featureNumber = 0;

  return (
    <main className="feature-page">
      <section className="premium-hero">
        <div className="hero-glow"></div>
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            NEXORA EXPERIENCE
          </div>

          <h1>
            {isFrench
              ? "TON UNIVERS GAMING. CONNECTÉ."
              : "YOUR GAMING WORLD. CONNECTED."}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "Une plateforme pensée pour réunir joueurs, équipes et communautés dans une expérience gaming complète."
              : "A platform designed to bring players, teams and communities together in one complete gaming experience."}
          </p>
        </div>
      </section>

      <section className="home-features">
        <div className="features-heading">
          <div className="section-tag">
            <Sparkles size={16} />
            {isFrench ? "L'EXPÉRIENCE NEXORA" : "THE NEXORA EXPERIENCE"}
          </div>

          <h2>
            {isFrench
              ? "Tout ton univers, au même endroit."
              : "Your entire world, in one place."}
          </h2>

          <p>
            {isFrench
              ? "Découvre les différents outils qui composent NEXORA et améliorent ton expérience gaming."
              : "Explore the tools that make up NEXORA and enhance your gaming experience."}
          </p>
        </div>

        {categories.map((category) => (
          <div className="feature-category" key={category.name}>
            <div className="category-heading">
              <span>{category.name}</span>
              <p>{category.description}</p>
            </div>

            <div className="feature-grid">
              {category.features.map((feature) => {
                featureNumber++;

                return (
                  <div className="feature-card" key={feature.title}>
                    <div className="feature-card-top">
                      <div className="feature-icon">
                        {feature.icon}
                      </div>

                      <span>
                        {String(featureNumber).padStart(2, "0")}
                      </span>
                    </div>

                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>

                    <div className="feature-card-line"></div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "DÉCOUVRIR NEXORA" : "DISCOVER NEXORA"}
        </div>

        <h2>
          {isFrench
            ? "Découvre NEXORA en action."
            : "See NEXORA in action."}
        </h2>

        <p>
          {isFrench
            ? "Explore notre démonstration pour découvrir l'interface et l'expérience du logiciel."
            : "Explore our demonstration to discover the software interface and experience."}
        </p>

        <Link to="/demo" className="button-primary">
          {isFrench ? "Voir la démonstration" : "View the demo"}
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Features;
