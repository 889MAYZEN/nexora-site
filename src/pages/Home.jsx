
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Sparkles,
  Users,
  Gamepad2,
  Trophy,
  Target,
  ShieldCheck,
  Zap,
  Play,
  Monitor,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Home() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const features = [
    {
      icon: <Users size={23} />,
      number: "01",
      title: isFrench ? "CommunautÃƒÂ©" : "Community",
      description: isFrench
        ? "Retrouve les joueurs, ÃƒÂ©change et dÃƒÂ©veloppe ton rÃƒÂ©seau gaming."
        : "Connect with players, share experiences and grow your gaming network."
    },
    {
      icon: <Target size={23} />,
      number: "02",
      title: isFrench ? "Ãƒâ€°quipes" : "Teams",
      description: isFrench
        ? "Imagine un espace pour trouver des coÃƒÂ©quipiers qui te correspondent."
        : "Find teammates who match your playstyle and ambitions."
    },
    {
      icon: <ShieldCheck size={23} />,
      number: "03",
      title: isFrench ? "Guildes" : "Guilds",
      description: isFrench
        ? "Rassemble des joueurs autour d'une mÃƒÂªme identitÃƒÂ©."
        : "Bring players together around a shared identity."
    },
    {
      icon: <Trophy size={23} />,
      number: "04",
      title: isFrench ? "Progression" : "Progression",
      description: isFrench
        ? "Suis tes objectifs et imagine tes prochaines performances."
        : "Track your goals and work towards your next achievements."
    }
  ];

  return (
    <main>
      {/* HERO */}

      <section className="premium-hero home-hero">
        <div className="hero-glow"></div>
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            {isFrench
              ? "UN NOUVEL UNIVERS GAMING"
              : "A NEW GAMING UNIVERSE"}
          </div>

          <h1>
            {isFrench ? (
              <>
                TON UNIVERS.
                <br />
                <span className="gradient-text">SANS LIMITES.</span>
              </>
            ) : (
              <>
                YOUR WORLD.
                <br />
                <span className="gradient-text">WITHOUT LIMITS.</span>
              </>
            )}
          </h1>

          <p className="hero-description">
            {isFrench
              ? "NEXORA imagine une nouvelle faÃƒÂ§on de vivre le gaming. Un environnement pensÃƒÂ© pour connecter les joueurs, dÃƒÂ©velopper les communautÃƒÂ©s et rÃƒÂ©unir leurs expÃƒÂ©riences."
              : "NEXORA is shaping a new way to experience gaming. A platform designed to connect players, grow communities and bring gaming experiences together."}
          </p>

          <div className="hero-actions">
            <Link to="/features" className="button-primary">
              {isFrench ? "Explorer NEXORA" : "Explore NEXORA"}
              <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="button-secondary">
              {isFrench ? "Notre vision" : "Our vision"}
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="hero-note">
            <Sparkles size={15} />
            {isFrench
              ? "IMAGINÃƒâ€° POUR LES JOUEURS. CONSTRUIT POUR L'AVENIR."
              : "DESIGNED FOR GAMERS. BUILT FOR THE FUTURE."}
          </div>
        </div>

        {/* VISUAL PREVIEW */}

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="premium-preview">
            <div className="visual-top">
              <div className="mini-brand">
                <div className="mini-logo">N</div>
                NEXORA
              </div>

              <span className="live-label">
                <span className="status-dot"></span>
                {isFrench ? "APERÃƒâ€¡U CONCEPTUEL" : "CONCEPT PREVIEW"}
              </span>
            </div>

            <div className="preview-welcome">
              <span className="visual-label">
                {isFrench ? "BIENVENUE DANS" : "WELCOME TO"}
              </span>

              <div className="visual-title">
                NEXORA<span>.</span>
              </div>

              <p>
                {isFrench
                  ? "Ton univers gaming, imaginÃƒÂ© autrement."
                  : "Your gaming universe, reimagined."}
              </p>
            </div>

            <div className="preview-divider"></div>

            <div className="preview-bottom">
              <div>
                <Users size={19} />
                <span>{isFrench ? "CommunautÃƒÂ©" : "Community"}</span>
              </div>

              <div>
                <Gamepad2 size={19} />
                <span>Gaming</span>
              </div>

              <div>
                <Trophy size={19} />
                <span>{isFrench ? "Progression" : "Progress"}</span>
              </div>
            </div>
          </div>
        </div>

        <a href="#intro" className="scroll-indicator">
          <span>{isFrench ? "DÃƒâ€°COUVRIR" : "DISCOVER"}</span>
          <span className="scroll-line"></span>
        </a>
      </section>

      {/* INTRODUCTION */}

      <section className="home-intro" id="intro">
        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "BIEN PLUS QU'UN LOGICIEL" : "MORE THAN SOFTWARE"}
        </div>

        <h2>
          {isFrench
            ? "Le gaming mÃƒÂ©rite un nouvel espace."
            : "Gaming deserves a new space."}
        </h2>

        <p>
          {isFrench
            ? "Entre les communautÃƒÂ©s, les ÃƒÂ©quipes, les discussions et la progression, NEXORA a pour ambition de rÃƒÂ©unir les diffÃƒÂ©rentes facettes du gaming dans une expÃƒÂ©rience cohÃƒÂ©rente."
            : "From communities and teams to conversations and progression, NEXORA aims to bring different parts of gaming together in one coherent experience."}
        </p>

        <div className="intro-decoration">
          <div className="intro-symbol">N.</div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="home-features" id="features">
        <div className="features-heading">
          <div className="section-tag">
            <Zap size={16} />
            {isFrench ? "L'UNIVERS NEXORA" : "THE NEXORA UNIVERSE"}
          </div>

          <h2>
            {isFrench
              ? "Tout commence ici."
              : "Everything starts here."}
          </h2>

          <p>
            {isFrench
              ? "Les grandes idÃƒÂ©es qui guident la crÃƒÂ©ation de NEXORA."
              : "The main ideas behind the creation of NEXORA."}
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.number}>
              <div className="feature-card-top">
                <div className="feature-icon">
                  {feature.icon}
                </div>

                <span>{feature.number}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <div className="feature-card-line"></div>
            </div>
          ))}
        </div>

        <div className="features-more">
          <Link to="/features" className="button-secondary">
            {isFrench
              ? "Toutes les fonctionnalitÃƒÂ©s"
              : "Explore all features"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* PRESENTATION */}

      <section className="home-demo">
        <div className="demo-content">
          <div className="section-tag">
            <Monitor size={16} />
            {isFrench ? "DÃƒâ€°COUVRE LE PROJET" : "DISCOVER THE PROJECT"}
          </div>

          <h2>
            {isFrench
              ? "Une nouvelle expÃƒÂ©rience prend forme."
              : "A new experience is taking shape."}
          </h2>

          <p>
            {isFrench
              ? "NEXORA est en dÃƒÂ©veloppement. La prÃƒÂ©sentation vidÃƒÂ©o te permettra bientÃƒÂ´t de dÃƒÂ©couvrir son univers et son fonctionnement."
              : "NEXORA is in development. A presentation video will soon let you discover its universe and how it works."}
          </p>

          <div className="demo-screen">
            <div className="demo-screen-content">
              <div className="mini-logo">N</div>

              <span>
                {isFrench
                  ? "PRÃƒâ€°SENTATION BIENTÃƒâ€T DISPONIBLE"
                  : "PRESENTATION COMING SOON"}
              </span>

              <div className="demo-play">
                <Play size={24} />
              </div>

              <span className="demo-caption">
                NEXORA Ã¢â‚¬â€ SOFTWARE PREVIEW
              </span>
            </div>
          </div>

          <Link to="/demo" className="button-secondary">
            {isFrench ? "En savoir plus" : "Learn more"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="home-download">
        <div className="download-glow"></div>

        <div className="section-tag">
          <Sparkles size={16} />
          {isFrench ? "LE DÃƒâ€°BUT D'UNE AVENTURE" : "THE BEGINNING OF SOMETHING NEW"}
        </div>

        <h2>
          {isFrench
            ? "L'avenir de ton gaming se prÃƒÂ©pare."
            : "The future of your gaming experience starts here."}
        </h2>

        <p>
          {isFrench
            ? "Suis le dÃƒÂ©veloppement de NEXORA et dÃƒÂ©couvre les prochaines ÃƒÂ©tapes du projet."
            : "Follow NEXORA's development and discover what's coming next."}
        </p>

        <Link to="/download" className="button-primary">
          {isFrench ? "DÃƒÂ©couvrir le tÃƒÂ©lÃƒÂ©chargement" : "Discover the download"}
          <Download size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Home;
