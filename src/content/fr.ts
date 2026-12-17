import type { SiteContent } from "./types";

/** Source : steering-stemaa/docs/site/2026-12-17-copy-v2-fr.md (le fichier copy fait foi). */
export const fr: SiteContent = {
  description:
    "STEMAA mène des travaux de recherche et d'innovation en données, IA et systèmes embarqués, conseille les directions techniques et réalise les systèmes, pour le transport, l'hôpital, l'hôtellerie et l'industrie.",
  menu: {
    research: "Recherche",
    advisory: "Conseil",
    delivery: "Réalisation",
    sectors: "Terrains",
    method: "Méthode",
    contact: "Contact",
  },
  menuLabel: "Menu",
  homeLabel: "STEMAA — accueil",
  langLabel: "Langue",
  legalLink: "Mentions légales et confidentialité",
  cta: "Nous écrire",
  skipLink: "Aller au contenu",

  sections: {
    research: {
      title: "Recherche",
      hook: "Quand la réponse n'existe pas encore.",
      paragraphs: [
        "Certains problèmes n'ont pas de solution sur étagère. L'état de l'art s'arrête avant, ou ne tient pas dans vos contraintes de coût, de matériel ou de délai.",
        "STEMAA s'attaque à ces questions. Nous formulons le verrou technique, nous examinons ce qui a déjà été tenté, nous construisons un protocole et un prototype instrumenté, puis nous mesurons.",
        "Vous recevez un résultat chiffré, la méthode pour le reproduire et une conclusion claire, y compris quand elle est négative.",
        "Chaque étude laisse une trace écrite : état de l'art, verrou, protocole, mesures, conclusion.",
      ],
      list: {
        title: "Sujets en cours",
        items: [
          "Parole et signal sur canaux bruités et matériel contraint",
          "Décision sous contraintes et sous incertitude",
          "Garde-fous et autorisations des agents d'IA",
        ],
      },
    },
    advisory: {
      title: "Conseil",
      hook: "Décider avant de construire.",
      paragraphs: [
        "En données, en IA et en embarqué, les options sont nombreuses et la plupart coûtent cher à défaire.",
        "STEMAA aide les directions à choisir : ce qu'il faut construire, ce qu'il faut acheter, ce qu'il vaut mieux laisser de côté, et dans quel ordre.",
        "Nous lisons le code et l'architecture, nous parlons aux équipes, puis nous rendons un avis écrit et argumenté, que vous pouvez contester.",
      ],
      list: {
        title: "Formes d'intervention",
        items: [
          "Feuille de route données et IA",
          "Audit d'architecture",
          "Développer ou acheter",
          "Direction technique à temps partagé",
        ],
      },
    },
    delivery: {
      title: "Réalisation",
      hook: "Des systèmes qui tiennent en exploitation.",
      paragraphs: [
        "Un prototype prouve qu'une idée fonctionne. Un système doit fonctionner tous les jours, sur du matériel réel, avec des données imparfaites, entre les mains d'équipes qui ont autre chose à faire.",
        "Nous concevons et construisons ces systèmes :",
      ],
      closing:
        "Nous livrons ce que nous avons mesuré, pas ce que nous avions promis. Et nous documentons tout pour que vos équipes n'aient plus besoin de nous.",
      list: {
        items: [
          "Plateformes de données et traitements en temps réel",
          "Systèmes d'IA, des modèles aux agents, avec leur évaluation",
          "Systèmes embarqués, du traitement du signal au logiciel et au matériel",
        ],
      },
    },
    sectors: {
      title: "Terrains",
      hook: "Là où l'exploitation ne s'arrête pas.",
      paragraphs: [
        "Réseaux de transport, hôpitaux, hôtels, usines : ces lieux fonctionnent jour et nuit, avec des équipements, des capteurs et des équipes dont le travail n'attend pas.",
        "Les systèmes que nous y concevons sont pensés pour durer, pour s'intégrer à l'existant et pour rester compréhensibles par ceux qui les exploitent.",
      ],
      list: { items: ["Transport", "Hôpital", "Hôtellerie", "Industrie"] },
      note: "À l'hôpital, nous intervenons sur la logistique, l'énergie, les équipements et les flux. Nous ne traitons pas de données de santé et nous ne concevons pas de dispositifs médicaux.",
    },
    method: {
      title: "Méthode",
      hook: "Mesurer, puis décider.",
      paragraphs: ["Chaque étape se termine par un livrable, et vous pouvez vous arrêter à chacune."],
      steps: [
        { title: "Cadrer", text: "Le problème, le critère de réussite, ce qui est déjà connu. Par écrit, avant tout engagement." },
        { title: "Lever le verrou", text: "Un protocole, un prototype, des mesures." },
        { title: "Décider", text: "Poursuivre, changer de voie ou arrêter, au vu des résultats." },
        {
          title: "Mettre en production",
          text: "Transfert, mise en production, accompagnement jusqu'à la reprise par vos équipes, selon un plan défini au cadrage.",
        },
      ],
      terms: {
        title: "Conditions de collaboration",
        items: [
          "Confidentialité signée avant le premier échange.",
          "La propriété des résultats est fixée par écrit dès le cadrage.",
          "Celui qui cadre le travail est celui qui le réalise.",
        ],
      },
    },
  },

  contact: {
    title: "Contact",
    hook: "Une question technique ouverte ?",
    paragraphs: ["Décrivez-la en quelques lignes : le contexte, ce qui bloque, ce qui a déjà été essayé."],
    firstStep: "Premier pas : un cadrage écrit, court, au forfait.",
    address: "STEMAA · Marseille",
    form: {
      legend: "Écrire depuis le site",
      name: "Nom",
      email: "Adresse email",
      message: "Message",
      submit: "Envoyer",
      sending: "Envoi…",
      success: "Merci, votre message est bien arrivé.",
      error: "L'envoi a échoué. Écrivez-nous directement à contact@stemaa.com.",
      tooMany: "Trop d'envois depuis cette connexion. Réessayez plus tard ou écrivez à contact@stemaa.com.",
      consent: "Vos données servent uniquement à vous répondre. Détails dans la",
      privacyLink: "politique de confidentialité",
    },
  },

  legal: {
    title: "Mentions légales",
    hook: "Mentions légales et confidentialité.",
    noticeTitle: "Mentions légales",
    notice: [
      {
        heading: "Éditeur",
        paragraphs: [
          "STEMAA, SAS au capital de 1 000 €",
          "23, rue de Crémone, 13006 Marseille",
          "RCS Marseille 994 779 692 · TVA FR 34 994 779 692",
          "Contact : contact@stemaa.com",
        ],
      },
      { heading: "Directeur de la publication", paragraphs: ["Augustin Amann, Président"] },
      {
        heading: "Hébergeur",
        paragraphs: ["Cloudflare, Inc.", "101 Townsend Street, San Francisco, CA 94107, États-Unis", "+1 650 319 8930"],
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: [
          "Les textes et le logo de ce site appartiennent à STEMAA. Leur reproduction demande son accord écrit.",
          "Police Italiana : Santiago Orozco, sous licence SIL Open Font License 1.1.",
        ],
      },
    ],
    privacyTitle: "Politique de confidentialité",
    privacyUpdated: "Mise à jour : décembre 2026",
    privacy: [
      {
        heading: "Responsable du traitement",
        paragraphs: ["STEMAA, 23, rue de Crémone, 13006 Marseille. Contact : contact@stemaa.com."],
      },
      {
        heading: "Formulaire de contact",
        paragraphs: [
          "Quand vous nous écrivez depuis le site, nous enregistrons votre nom, votre adresse email, votre message, la date d'envoi et votre adresse IP.",
          "Ces données servent à vous répondre (mesures précontractuelles prises à votre demande, art. 6.1.b du RGPD) et à protéger le formulaire contre les abus (intérêt légitime, art. 6.1.f).",
          "Les messages sont conservés trois ans après leur envoi, puis supprimés. L'adresse IP est effacée au bout de 30 jours.",
        ],
      },
      {
        heading: "Mesure d'audience",
        paragraphs: [
          "Nous utilisons PostHog, hébergé dans l'Union européenne (Francfort), en mode sans cookie : aucun cookie ni identifiant n'est déposé sur votre appareil. Nous mesurons les pages vues, la page d'origine, le type de navigateur et le pays approximatif, pour comprendre l'usage du site (intérêt légitime). Ces statistiques sont conservées au plus 25 mois.",
        ],
      },
      {
        heading: "Sous-traitants",
        items: [
          "Cloudflare, Inc. : hébergement du site, base de données des messages (stockée en Europe de l'Ouest) et protection anti-robots Turnstile. Cloudflare adhère au Data Privacy Framework UE–États-Unis et applique les clauses contractuelles types de la Commission européenne.",
          "Brevo (Sendinblue SAS, Paris) : envoi à STEMAA d'une notification par email contenant votre message. Données hébergées dans l'Union européenne.",
          "PostHog, Inc. : mesure d'audience, hébergée dans l'Union européenne.",
        ],
        paragraphs: ["Vos données ne sont ni vendues ni cédées. Seul STEMAA lit vos messages."],
      },
      {
        heading: "Cookies et polices",
        paragraphs: [
          "Le site ne dépose aucun cookie de mesure ou de publicité. Les polices sont servies par le site lui-même : aucune requête n'est envoyée à un service de polices tiers.",
        ],
      },
      {
        heading: "Données de santé",
        paragraphs: [
          "Nous ne collectons aucune donnée de santé. Merci de ne pas en transmettre par le formulaire.",
        ],
      },
      {
        heading: "Vos droits",
        paragraphs: [
          "Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, la limitation du traitement ou leur portabilité, et vous opposer au traitement, en écrivant à contact@stemaa.com.",
          "Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).",
        ],
      },
    ],
  },
};
