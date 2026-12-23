
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        findTeam: "Find a Team",
        guilds: "Guilds",
        community: "Community",
        about: "About"
      },
      footer: {
        copyright: "© 2026 NEXORA. ALL RIGHTS RESERVED.",
        backTop: "BACK TO TOP"
      },
      home: {
        badge: "THE NEXT GENERATION OF GAMING",
        title: "YOUR GAMING WORLD. CONNECTED.",
        description: "Discover NEXORA, the platform designed to bring gamers together, build communities and take your gaming experience further.",
        explore: "Explore NEXORA",
        learnMore: "Learn more",
        introTag: "MORE THAN A PLATFORM",
        introTitle: "Everything you need to live gaming differently.",
        introText: "Connect with players, find your next team, build a guild and track your progress — all in one place.",
        featuresTag: "THE NEXORA EXPERIENCE",
        featuresTitle: "A universe built for gamers.",
        community: "Community",
        communityText: "Connect with other players and build lasting friendships.",
        team: "Find a Team",
        teamText: "Find teammates who match your playstyle and availability.",
        guilds: "Guilds",
        guildsText: "Create or join a guild and grow together.",
        rankings: "Rankings",
        rankingsText: "Track your progress and compete with other guilds.",
        demoTag: "TAKE A LOOK",
        demoTitle: "Discover NEXORA in action.",
        demoText: "Explore the software through a presentation video and discover what makes NEXORA different.",
        demoSoon: "DEMO COMING SOON",
        downloadTag: "READY TO JOIN?",
        downloadTitle: "Your next gaming experience starts here.",
        downloadText: "Get ready to discover a new way to connect, play and progress.",
        downloadButton: "Download NEXORA",
        preview: "SOFTWARE PREVIEW",
        welcome: "WELCOME TO YOUR UNIVERSE",
        connected: "COMMUNITY CONNECTED",
        gaming: "GAMING UNLIMITED",
        progression: "LEVEL UP"
      },
      findTeam: {
        tag: "PLAY TOGETHER",
        title: "Find your perfect team.",
        description: "Meet players who share your games, your goals and your availability.",
        matchmaking: "Smart matchmaking",
        matchmakingText: "Find teammates based on your games, playstyle and preferences.",
        announcements: "Team announcements",
        announcementsText: "Browse team requests or publish your own to find players.",
        availability: "Flexible availability",
        availabilityText: "Show when you are available and find players ready to play.",
        compatibility: "Compatibility score",
        compatibilityText: "Discover how well you match with other players."
      },
      guilds: {
        tag: "BUILD YOUR LEGACY",
        title: "Your guild. Your community. Your legacy.",
        description: "Create a guild, bring players together and progress as a team.",
        creation: "Create your guild",
        creationText: "Build your own community and define its identity.",
        progression: "Progress together",
        progressionText: "Earn experience through activities and help your guild grow.",
        rankings: "Guild rankings",
        rankingsText: "See how your guild compares with others."
      },
      community: {
        tag: "CONNECTED BY GAMING",
        title: "A community without limits.",
        description: "Meet new people, share your gaming moments and stay connected.",
        messages: "Private messages and groups",
        messagesText: "Talk with friends or create group conversations.",
        activity: "Activity feed",
        activityText: "Keep up with what is happening across your community.",
        voice: "Voice communication",
        voiceText: "Connect with other players and enjoy conversations together."
      },
      about: {
        tag: "THE VISION BEHIND NEXORA",
        title: "More than gaming. A universe to connect.",
        description: "NEXORA is built around one idea: making it easier for players to connect, create communities and enjoy gaming together.",
        mission: "Our mission",
        missionText: "Bring the tools gamers need into one place, with a focus on connection, teamwork and progression.",
        vision: "Our vision",
        visionText: "Build a welcoming gaming universe where every player can find their place."
      }
    }
  },

  fr: {
    translation: {
      nav: {
        home: "Accueil",
        findTeam: "Trouver une équipe",
        guilds: "Guildes",
        community: "Communauté",
        about: "À propos"
      },
      footer: {
        copyright: "© 2026 NEXORA. TOUS DROITS RÉSERVÉS.",
        backTop: "RETOUR EN HAUT"
      },
      home: {
        badge: "LA NOUVELLE GÉNÉRATION DU GAMING",
        title: "TON UNIVERS GAMING. CONNECTÉ.",
        description: "Découvre NEXORA, la plateforme conçue pour rassembler les joueurs, développer les communautés et aller plus loin dans ton expérience gaming.",
        explore: "Explorer NEXORA",
        learnMore: "En savoir plus",
        introTag: "BIEN PLUS QU'UNE PLATEFORME",
        introTitle: "Tout pour vivre le gaming autrement.",
        introText: "Connecte-toi avec d'autres joueurs, trouve ton équipe, crée une guilde et suis ta progression, le tout au même endroit.",
        featuresTag: "L'EXPÉRIENCE NEXORA",
        featuresTitle: "Un univers conçu pour les joueurs.",
        community: "Communauté",
        communityText: "Rencontre d'autres joueurs et crée des liens durables.",
        team: "Trouver une équipe",
        teamText: "Trouve des coéquipiers qui correspondent à ton style de jeu et à tes disponibilités.",
        guilds: "Guildes",
        guildsText: "Crée ou rejoins une guilde et progressez ensemble.",
        rankings: "Classements",
        rankingsText: "Suis ta progression et mesure-toi aux autres guildes.",
        demoTag: "DÉCOUVRE NEXORA",
        demoTitle: "Découvre NEXORA en action.",
        demoText: "Explore le logiciel grâce à une vidéo de présentation et découvre ce qui rend NEXORA unique.",
        demoSoon: "DÉMONSTRATION BIENTÔT DISPONIBLE",
        downloadTag: "PRÊT À NOUS REJOINDRE ?",
        downloadTitle: "Ta prochaine expérience gaming commence ici.",
        downloadText: "Prépare-toi à découvrir une nouvelle façon de te connecter, jouer et progresser.",
        downloadButton: "Télécharger NEXORA",
        preview: "APERÇU DU LOGICIEL",
        welcome: "BIENVENUE DANS TON UNIVERS",
        connected: "COMMUNAUTÉ CONNECTÉE",
        gaming: "GAMING ILLIMITÉ",
        progression: "PASSE AU NIVEAU SUPÉRIEUR"
      },
      findTeam: {
        tag: "JOUE ENSEMBLE",
        title: "Trouve l'équipe qui te correspond.",
        description: "Rencontre des joueurs qui partagent tes jeux, tes objectifs et tes disponibilités.",
        matchmaking: "Matchmaking intelligent",
        matchmakingText: "Trouve des coéquipiers selon tes jeux, ton style et tes préférences.",
        announcements: "Annonces d'équipe",
        announcementsText: "Consulte les recherches d'équipe ou publie ta propre annonce.",
        availability: "Disponibilités flexibles",
        availabilityText: "Indique tes horaires et trouve des joueurs prêts à jouer.",
        compatibility: "Score de compatibilité",
        compatibilityText: "Découvre ton niveau de compatibilité avec les autres joueurs."
      },
      guilds: {
        tag: "CONSTRUIS TON HISTOIRE",
        title: "Ta guilde. Ta communauté. Ton héritage.",
        description: "Crée une guilde, rassemble des joueurs et progressez ensemble.",
        creation: "Crée ta guilde",
        creationText: "Construis ta propre communauté et définis son identité.",
        progression: "Progressez ensemble",
        progressionText: "Gagnez de l'expérience grâce aux activités et faites grandir votre guilde.",
        rankings: "Classements des guildes",
        rankingsText: "Découvre comment ta guilde se positionne face aux autres."
      },
      community: {
        tag: "UNIS PAR LE GAMING",
        title: "Une communauté sans limites.",
        description: "Fais de nouvelles rencontres, partage tes moments gaming et reste connecté.",
        messages: "Messages privés et groupes",
        messagesText: "Discute avec tes amis ou crée des conversations de groupe.",
        activity: "Fil d'activité",
        activityText: "Suis tout ce qui se passe au sein de ta communauté.",
        voice: "Communication vocale",
        voiceText: "Retrouve les autres joueurs et échangez ensemble."
      },
      about: {
        tag: "LA VISION DERRIÈRE NEXORA",
        title: "Plus que du gaming. Un univers pour se connecter.",
        description: "NEXORA repose sur une idée : faciliter les rencontres entre joueurs, la création de communautés et le plaisir de jouer ensemble.",
        mission: "Notre mission",
        missionText: "Rassembler les outils essentiels aux joueurs au même endroit, autour du partage, de l'équipe et de la progression.",
        vision: "Notre vision",
        visionText: "Créer un univers gaming accueillant où chaque joueur peut trouver sa place."
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("nexora-language") || "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
