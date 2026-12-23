
import {
  ArrowRight,
  Download,
  Sparkles,
  Users,
  Gamepad2,
  Trophy,
  MessageCircle,
  Target,
  ShieldCheck
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Home() {
  const { t, i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const features = [
    {
      icon: <Users size={24} />,
      title: t("home.community"),
      description: t("home.communityText")
    },
    {
      icon: <Target size={24} />,
      title: t("home.team"),
      description: t("home.teamText")
    },
    {
      icon: <ShieldCheck size={24} />,
      title: t("home.guilds"),
      description: t("home.guildsText")
    },
    {
      icon: <Trophy size={24} />,
      title: t("home.rankings"),
      description: t("home.rankingsText")
    }
  ];

  return (
    <main>
      <section className="premium-hero">
        <div className="hero-glow"></div>
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            {t("home.badge")}
          </div>

          <h1>{t("home.title")}</h1>

          <p className="hero-description">
            {t("home.description")}
          </p>

          <div className="hero-actions">
            <a href="#features" className="button-primary">
              {t("home.explore")}
              <ArrowRight size={18} />
            </a>

            <Link to="/about" className="button-secondary">
              {t("home.learnMore")}
            </Link>
          </div>

          <div className="hero-note">
            <Sparkles size={15} />
            <span>
              {isFrench
                ? "UN UNIVERS. TOUS LES JOUEURS."
                : "ONE UNIVERSE. EVERY PLAYER."}
            </span>
          </div>
        </div>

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
                {isFrench ? "APERÇU DU LOGICIEL" : "SOFTWARE PREVIEW"}
              </span>
            </div>

            <div className="preview-welcome">
              <span className="visual-label">
                {t("home.welcome")}
              </span>

              <div className="visual-title">
                NEXORA<span>.</span>
              </div>

              <p>
                {isFrench
                  ? "Tout votre univers gaming, au même endroit."
                  : "Your entire gaming universe, in one place."}
              </p>
            </div>

            <div className="preview-divider"></div>

            <div className="preview-bottom">
              <div>
                <Users size={19} />
                <span>{t("home.connected")}</span>
              </div>

              <div>
                <Gamepad2 size={19} />
                <span>{t("home.gaming")}</span>
              </div>

              <div>
                <Trophy size={19} />
                <span>{t("home.progression")}</span>
              </div>
            </div>
          </div>
        </div>

        <a href="#features" className="scroll-indicator">
          <span>
            {isFrench ? "DÉCOUVRIR NEXORA" : "DISCOVER NEXORA"}
          </span>
          <span className="scroll-line"></span>
        </a>
      </section>

      <section className="home-intro" id="about">
        <div className="section-tag">
          {t("home.introTag")}
        </div>

        <h2>{t("home.introTitle")}</h2>

        <p>{t("home.introText")}</p>

        <div className="intro-decoration">
          <div className="intro-symbol">N.</div>
        </div>
      </section>

      <section className="home-features" id="features">
        <div className="features-heading">
          <div>
            <div className="section-tag">
              {t("home.featuresTag")}
            </div>

            <h2>{t("home.featuresTitle")}</h2>
          </div>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={feature.title}>
              <div className="feature-card-top">
                <div className="feature-icon">
                  {feature.icon}
                </div>

                <span>0{index + 1}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <div className="feature-card-line"></div>
            </div>
          ))}
        </div>

        <div className="features-more">
          <Link to="/features" className="button-secondary">
            {isFrench ? "Découvrir toutes les fonctionnalités" : "Explore all features"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="home-demo" id="demo">
        <div className="demo-content">
          <div className="section-tag">
            {t("home.demoTag")}
          </div>

          <h2>{t("home.demoTitle")}</h2>

          <p>{t("home.demoText")}</p>

          <div className="demo-screen">
            <div className="demo-screen-content">
              <div className="mini-logo">N</div>

              <span>{t("home.demoSoon")}</span>

              <div className="demo-play">
                <MessageCircle size={25} />
              </div>
            </div>
          </div>

          <Link to="/demo" className="button-secondary">
            {isFrench ? "Voir la démonstration" : "View the demonstration"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="home-download" id="download">
        <div className="download-glow"></div>

        <div className="section-tag">
          {t("home.downloadTag")}
        </div>

        <h2>{t("home.downloadTitle")}</h2>

        <p>{t("home.downloadText")}</p>

        <Link to="/download" className="button-primary">
          {t("home.downloadButton")}
          <Download size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Home;
