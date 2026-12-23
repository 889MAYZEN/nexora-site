
import {
  ArrowRight,
  Download,
  Sparkles,
  Users,
  Gamepad2,
  Trophy,
  ShieldCheck,
  Zap,
  Play,
  Monitor,
  MessageCircle
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import mascot from "../assets/nexora-chameleon-hero.png";

function Home() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const features = [
    {
      icon: <Gamepad2 size={23} />,
      number: "01",
      title: isFrench ? "Multi-jeux" : "Multi-gaming",
      description: isFrench
        ? "Un univers pensÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â© pour rÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©unir les passionnÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©s de diffÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©rents jeux."
        : "One universe bringing together players from different games."
    },
    {
      icon: <Users size={23} />,
      number: "02",
      title: isFrench ? "CommunautÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©" : "Community",
      description: isFrench
        ? "Rencontre des joueurs, ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©change et dÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©veloppe ton rÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©seau."
        : "Meet players, share experiences and grow your network."
    },
    {
      icon: <Trophy size={23} />,
      number: "03",
      title: isFrench ? "Progression" : "Progression",
      description: isFrench
        ? "Fixe tes objectifs et suis tes prochaines performances."
        : "Set your goals and follow your future achievements."
    },
    {
      icon: <ShieldCheck size={23} />,
      number: "04",
      title: isFrench ? "IdentitÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©" : "Identity",
      description: isFrench
        ? "Construis ton identitÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â© et trouve ta place dans l'univers NEXORA."
        : "Build your identity and find your place in the NEXORA universe."
    }
  ];

  return (
    <main className="nexora-home">

      {/* HERO */}

      <section className="nexora-hero-v2">
        <div className="nexora-hero-background" />
        <div className="nexora-hero-glow" />

        <div className="nexora-hero-content">
          <div className="nexora-eyebrow">
            <span className="nexora-status-dot" />
            {isFrench
              ? "NEXORA ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· UN NOUVEL UNIVERS GAMING"
              : "NEXORA ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· A NEW GAMING UNIVERSE"}
          </div>

          <h1>
            NEXORA<span>.</span>
          </h1>

          <h2>
            {isFrench ? (
              <>
                JOUEZ.
                <span> DISCUTEZ.</span>
                <br />
                PARTAGEZ.
              </>
            ) : (
              <>
                PLAY.
                <span> CONNECT.</span>
                <br />
                SHARE.
              </>
            )}
          </h2>

          <p className="nexora-hero-description">
            {isFrench
              ? "Un univers imaginé pour connecter les joueurs, rassembler les communauté et créér de nouvelles expériences gaming."
              : "A universe designed to connect players, bring communities together and create new gaming experiences."}
          </p>

          <div className="nexora-hero-buttons">
            <Link to="/community" className="nexora-button-primary">
              <Users size={19} />
              {isFrench ? "Rejoindre la communautÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©" : "Join the community"}
              <ArrowRight size={18} />
            </Link>

            <Link to="/features" className="nexora-button-secondary">
              <Play size={18} />
              {isFrench ? "DÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©couvrir NEXORA" : "Discover NEXORA"}
            </Link>
          </div>

          <div className="nexora-hero-note">
            <Sparkles size={16} />
            {isFrench
              ? "IMAGINÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â° POUR LES JOUEURS. CONSTRUIT POUR L'AVENIR."
              : "DESIGNED FOR GAMERS. BUILT FOR THE FUTURE."}
          </div>
        </div>

        <div className="nexora-mascot-area">
          <div className="nexora-mascot-aura" />
          <img
            src={mascot}
            alt="Mascotte camÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©lÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©on de NEXORA"
            className="nexora-mascot-image"
          />
          <div className="nexora-mascot-label">
            <span className="nexora-mascot-icon">N</span>
            <div>
              <strong>NEXORA</strong>
              <span>
                {isFrench ? "Une communautÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©, une famille." : "One community, one family."}
              </span>
            </div>
          </div>
        </div>

        <div className="nexora-hero-stats">
          <div>
            <Gamepad2 />
            <span>
              <strong>{isFrench ? "Multi-jeux" : "Multi-gaming"}</strong>
              <small>Roblox ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· Valorant ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· Minecraft</small>
            </span>
          </div>

          <div>
            <Zap />
            <span>
              <strong>{isFrench ? "Un univers connectÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©" : "Connected universe"}</strong>
              <small>{isFrench ? "PensÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â© pour les joueurs" : "Made for players"}</small>
            </span>
          </div>

          <div>
            <Users />
            <span>
              <strong>{isFrench ? "CommunautÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©" : "Community"}</strong>
              <small>{isFrench ? "En construction" : "Growing together"}</small>
            </span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="nexora-intro-v2">
        <div className="nexora-section-label">
          <Sparkles size={16} />
          {isFrench ? "BIENVENUE DANS NOTRE UNIVERS" : "WELCOME TO OUR UNIVERSE"}
        </div>

        <h2>
          {isFrench
            ? <>Bien plus qu'un jeu.<br /><span>Un univers ÃƒÆ’Ã†â€™Ãƒâ€š  partager.</span></>
            : <>More than a game.<br /><span>A universe to share.</span></>}
        </h2>

        <p>
          {isFrench
            ? "NEXORA a pour ambition de rÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©unir les joueurs autour d'un mÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Âªme espace. Discussions, ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©quipes, communautÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©s et nouvelles expÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©riences : tout commence ici."
            : "NEXORA aims to bring players together in one place. Conversations, teams, communities and new experiences: it all starts here."}
        </p>
      </section>

      {/* FEATURES */}

      <section className="nexora-features-v2">
        <div className="nexora-section-heading">
          <div className="nexora-section-label">
            <Zap size={16} />
            {isFrench ? "L'UNIVERS NEXORA" : "THE NEXORA UNIVERSE"}
          </div>

          <h2>
            {isFrench ? "Tout un univers ÃƒÆ’Ã†â€™Ãƒâ€š  dÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©couvrir." : "A whole universe to discover."}
          </h2>

          <p>
            {isFrench
              ? "Les grandes idÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©es qui guident la crÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©ation du projet."
              : "The ideas behind the creation of this project."}
          </p>
        </div>

        <div className="nexora-feature-grid">
          {features.map((feature) => (
            <article className="nexora-feature-card" key={feature.number}>
              <div className="nexora-feature-top">
                <div className="nexora-feature-icon">{feature.icon}</div>
                <span>{feature.number}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="nexora-feature-line" />
            </article>
          ))}
        </div>

        <div className="nexora-section-action">
          <Link to="/features" className="nexora-button-secondary">
            {isFrench ? "Toutes les fonctionnalitÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©s" : "Explore all features"}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* PROJECT PRESENTATION */}

      <section className="nexora-project-v2">
        <div className="nexora-project-content">
          <div className="nexora-section-label">
            <Monitor size={16} />
            {isFrench ? "LE PROJET" : "THE PROJECT"}
          </div>

          <h2>
            {isFrench
              ? "Une nouvelle expÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©rience prend forme."
              : "A new experience is taking shape."}
          </h2>

          <p>
            {isFrench
              ? "NEXORA est actuellement en dÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©veloppement. DÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©couvre notre vision, suis les avancÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©es du projet et prÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©pare-toi ÃƒÆ’Ã†â€™Ãƒâ€š  la suite."
              : "NEXORA is currently in development. Discover our vision, follow the project's progress and get ready for what's next."}
          </p>

          <Link to="/demo" className="nexora-button-primary">
            <Play size={18} />
            {isFrench ? "Voir la prÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©sentation" : "View presentation"}
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="nexora-project-card">
          <div className="nexora-project-logo">N</div>
          <span className="nexora-project-overline">NEXORA PROJECT</span>
          <h3>{isFrench ? "L'aventure commence." : "The adventure begins."}</h3>
          <p>
            {isFrench
              ? "Un projet ambitieux, construit ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©tape par ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©tape."
              : "An ambitious project, built one step at a time."}
          </p>
          <div className="nexora-project-status">
            <span />
            {isFrench ? "EN DÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â°VELOPPEMENT" : "IN DEVELOPMENT"}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="nexora-final-v2">
        <div className="nexora-section-label">
          <Sparkles size={16} />
          {isFrench ? "LE DÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â°BUT D'UNE AVENTURE" : "THE BEGINNING OF AN ADVENTURE"}
        </div>

        <h2>
          {isFrench
            ? <>PrÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Âªt ÃƒÆ’Ã†â€™Ãƒâ€š  dÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©couvrir<br /><span>l'univers NEXORA ?</span></>
            : <>Ready to discover<br /><span>the NEXORA universe?</span></>}
        </h2>

        <p>
          {isFrench
            ? "Suis le dÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©veloppement du projet et dÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©couvre les prochaines ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©tapes."
            : "Follow the project's development and discover what's coming next."}
        </p>

        <div className="nexora-final-buttons">
          <Link to="/community" className="nexora-button-primary">
            <MessageCircle size={18} />
            {isFrench ? "DÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©couvrir la communautÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©" : "Discover the community"}
            <ArrowRight size={18} />
          </Link>

          <Link to="/download" className="nexora-button-secondary">
            <Download size={18} />
            {isFrench ? "TÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©lÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©chargement" : "Download"}
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Home;
