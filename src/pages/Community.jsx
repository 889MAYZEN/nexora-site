
import {
  Users,
  MessageCircle,
  Gamepad2,
  Trophy,
  ArrowRight,
  Sparkles,
  Globe,
  Heart,
  ShieldCheck,
  Zap,
  Star,
  Headphones,
  CalendarDays
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Community() {
  const { i18n } = useTranslation();
  const isFrench = i18n.resolvedLanguage === "fr";

  const spaces = [
    {
      icon: <MessageCircle size={23} />,
      number: "01",
      title: isFrench ? "Discussions" : "Discussions",
      description: isFrench
        ? "Ã‰changer, partager ses idÃ©es et faire de nouvelles rencontres."
        : "Share ideas, chat and meet new people."
    },
    {
      icon: <Gamepad2 size={23} />,
      number: "02",
      title: isFrench ? "Gaming" : "Gaming",
      description: isFrench
        ? "Trouver des coÃ©quipiers et partager ses jeux prÃ©fÃ©rÃ©s."
        : "Find teammates and share your favorite games."
    },
    {
      icon: <Trophy size={23} />,
      number: "03",
      title: isFrench ? "Ã‰vÃ©nements" : "Events",
      description: isFrench
        ? "Participer Ã  des activitÃ©s et des moments communautaires."
        : "Take part in activities and community events."
    }
  ];

  const highlights = [
    {
      icon: <Heart size={20} />,
      title: isFrench ? "Bonne ambiance" : "Good Vibes",
      description: isFrench
        ? "Un espace convivial oÃ¹ chacun peut participer."
        : "A friendly space where everyone can participate."
    },
    {
      icon: <ShieldCheck size={20} />,
      title: isFrench ? "Respect" : "Respect",
      description: isFrench
        ? "Une communautÃ© basÃ©e sur l'entraide et le respect."
        : "A community built on support and respect."
    },
    {
      icon: <Zap size={20} />,
      title: isFrench ? "Partage" : "Sharing",
      description: isFrench
        ? "Des joueurs qui partagent leurs expÃ©riences."
        : "Players sharing their experiences."
    }
  ];

  return (
    <main className="nexora-pages-v2 community-v2">

      <section className="nexora-pages-hero community-v2-hero">
        <div className="nexora-pages-grid" />
        <div className="nexora-pages-glow" />

        <div className="nexora-pages-hero-inner">
          <div className="nexora-pages-hero-content">
            <div className="nexora-pages-eyebrow">
              <span className="nexora-pages-dot" />
              {isFrench ? "L'UNIVERS COMMUNAUTAIRE" : "THE COMMUNITY UNIVERSE"}
            </div>

            <h1>
              {isFrench ? "PLUS QU'UN SERVEUR." : "MORE THAN A SERVER."}
              <br />
              <span>{isFrench ? "UNE COMMUNAUTÃ‰." : "A COMMUNITY."}</span>
            </h1>

            <p>
              {isFrench
                ? "NEXORA rassemble les joueurs autour d'un mÃªme univers : discuter, jouer, partager et crÃ©er de nouvelles connexions."
                : "NEXORA brings players together around one universe: chat, play, share and create new connections."}
            </p>

            <div className="nexora-pages-actions">
              <a
                href={
  isFrench
    ? "https://discord.gg/KUfWnQpnV8"
    : "https://discord.gg/bEpvFfGqhK"
}
                target="_blank"
                rel="noreferrer"
                className="nexora-pages-primary"
              >
                {isFrench ? "Rejoindre Discord" : "Join Discord"}
                <ArrowRight size={18} />
              </a>

              <Link to="/about" className="nexora-pages-secondary">
                {isFrench ? "Ã€ propos de NEXORA" : "About NEXORA"}
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="nexora-pages-note">
              <Users size={16} />
              {isFrench ? "Chaque joueur a sa place." : "Every player has a place."}
            </div>
          </div>

          <div className="nexora-pages-visual community-v2-visual">
            <div className="nexora-pages-orbit orbit-one" />
            <div className="nexora-pages-orbit orbit-two" />
            <div className="nexora-pages-orbit orbit-three" />

            <div className="community-v2-core">
              <div className="community-v2-core-glow" />
              <div className="community-v2-core-icon">
                <Users size={54} />
              </div>
              <span>NEXORA</span>
              <small>COMMUNITY</small>
            </div>

            <div className="nexora-pages-floating community-v2-floating-top">
              <MessageCircle size={17} />
              <span>CONNECT</span>
            </div>

            <div className="nexora-pages-floating community-v2-floating-bottom">
              <Gamepad2 size={17} />
              <span>PLAY TOGETHER</span>
            </div>
          </div>
        </div>

        <div className="nexora-pages-scroll">
          <span />
          {isFrench ? "DÃ‰FILER POUR EXPLORER" : "SCROLL TO EXPLORE"}
        </div>
      </section>

      <section className="nexora-pages-section community-v2-intro">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Globe size={16} />
            {isFrench ? "UN UNIVERS Ã€ PARTAGER" : "A UNIVERSE TO SHARE"}
          </div>

          <h2>
            {isFrench
              ? <>Le plaisir de jouer, ensemble <span>.</span></>
              : <>The joy of playing, together<span>.</span></>}
          </h2>

          <p>
            {isFrench
              ? "Une communautÃ© gaming ne se limite pas aux jeux. C'est aussi un endroit pour discuter, rencontrer des personnes et partager de bons moments."
              : "A gaming community is about more than games. It is also a place to chat, meet people and share great moments."}
          </p>
        </div>

        <div className="community-v2-intro-panel">
          <div className="community-v2-intro-icon">
            <Headphones size={30} />
          </div>
          <div>
            <span>{isFrench ? "BIENVENUE CHEZ NEXORA" : "WELCOME TO NEXORA"}</span>
            <h3>
              {isFrench
                ? "Trouve ta prochaine Ã©quipe."
                : "Find your next team."}
            </h3>
            <p>
              {isFrench
                ? "Discute avec la communautÃ©, partage tes jeux et rencontre de nouveaux coÃ©quipiers."
                : "Chat with the community, share your games and meet new teammates."}
            </p>
          </div>
          <div className="community-v2-intro-symbol">
            <Users size={48} />
          </div>
        </div>
      </section>

      <section className="nexora-pages-section community-v2-spaces">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Gamepad2 size={16} />
            {isFrench ? "LES ESPACES DE LA COMMUNAUTÃ‰" : "COMMUNITY SPACES"}
          </div>

          <h2>
            {isFrench
              ? <>Un univers, plusieurs faÃ§ons de <span>participer.</span></>
              : <>One universe, many ways to <span>participate.</span></>}
          </h2>

          <p>
            {isFrench
              ? "Des espaces pour Ã©changer, jouer et vivre des expÃ©riences ensemble."
              : "Spaces to connect, play and share experiences together."}
          </p>
        </div>

        <div className="nexora-pages-card-grid">
          {spaces.map((space) => (
            <article className="nexora-pages-card" key={space.number}>
              <div className="nexora-pages-card-top">
                <div className="nexora-pages-card-icon">{space.icon}</div>
                <span>{space.number}</span>
              </div>
              <h3>{space.title}</h3>
              <p>{space.description}</p>
              <div className="nexora-pages-card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="nexora-pages-section community-v2-highlights">
        <div className="nexora-pages-heading">
          <div className="nexora-pages-tag">
            <Star size={16} />
            {isFrench ? "L'ESPRIT NEXORA" : "THE NEXORA SPIRIT"}
          </div>

          <h2>
            {isFrench
              ? <>Une communautÃ© fondÃ©e sur de bonnes <span>valeurs.</span></>
              : <>A community built on good <span>values.</span></>}
          </h2>

          <p>
            {isFrench
              ? "L'objectif est de construire un environnement agrÃ©able oÃ¹ chacun peut trouver sa place."
              : "The goal is to build an enjoyable environment where everyone can find their place."}
          </p>
        </div>

        <div className="nexora-pages-card-grid">
          {highlights.map((item, index) => (
            <article className="nexora-pages-card" key={item.title}>
              <div className="nexora-pages-card-top">
                <div className="nexora-pages-card-icon">{item.icon}</div>
                <span>0{index + 1}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="nexora-pages-card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="nexora-pages-section community-v2-events">
        <div className="community-v2-events-panel">
          <div className="community-v2-events-icon">
            <CalendarDays size={28} />
          </div>

          <div>
            <span>{isFrench ? "VIVRE L'EXPÃ‰RIENCE" : "EXPERIENCE IT TOGETHER"}</span>
            <h3>
              {isFrench
                ? "Des moments Ã  partager."
                : "Moments worth sharing."}
            </h3>
            <p>
              {isFrench
                ? "L'univers NEXORA a vocation Ã  accueillir des activitÃ©s, des Ã©vÃ©nements et des moments communautaires."
                : "The NEXORA universe aims to host activities, events and community moments."}
            </p>
          </div>
          <Trophy className="community-v2-events-decoration" size={76} />
        </div>
      </section>

      <section className="nexora-pages-final community-v2-final">
        <div className="nexora-pages-final-glow" />

        <div className="nexora-pages-tag">
          <Sparkles size={16} />
          {isFrench ? "REJOINS L'AVENTURE" : "JOIN THE JOURNEY"}
        </div>

        <h2>
          {isFrench
            ? <>La prochaine rencontre, c'est peut-Ãªtre <span>toi.</span></>
            : <>The next connection could be <span>you.</span></>}
        </h2>

        <p>
          {isFrench
            ? "Rejoins la communautÃ© NEXORA et participe Ã  la construction de cet univers gaming."
            : "Join the NEXORA community and help build this gaming universe."}
        </p>

        <a
          href={
  isFrench
    ? "https://discord.gg/KUfWnQpnV8"
    : "https://discord.gg/bEpvFfGqhK"
}
          target="_blank"
          rel="noreferrer"
          className="nexora-pages-primary"
        >
          {isFrench ? "Rejoindre la communautÃ©" : "Join the Community"}
          <ArrowRight size={18} />
        </a>
      </section>

    </main>
  );
}

export default Community;

