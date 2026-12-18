export const languages = {
  fr: "Français",
  en: "English",
};

export const defaultLang = "fr";

export const ui = {
  fr: {
    "flagship.badge": "Auto-hébergé · En ligne",
    "flagship.title": "EventFlow · Sondages & Événements",
    "flagship.description":
      "Application web collaborative de planification d'événements et de sondages, déployée et auto-hébergée sur serveur Linux via Coolify.",
    "flagship.details": "Voir mes projets →",
    "flagship.visit": "Visiter le site",
    "cinema.status": "• En cours",
    "identity.quote": "« Élève-ingénieur Informatique · CESI Lyon & Échange Malaisie »",
    "identity.link": "Voir mon parcours →",
    "workshop.title": "Portfolio complet →",
    "workshop.description": "Parcours, projets Data & Logiciel",
    "playground.title": "Autres projets & travaux",
    "playground.visit": "Découvrir",
    "tech.current": "Stack principale",
    "social.contact": "Contact",
    "footer.rights": "© 2026 Virgil Gayte",
    "footer.legal": "Mentions légales",
    "footer.contact": "Contact",
    "legal.title": "Mentions légales",
    "legal.editor": "Éditeur : Virgil Gayte (virgil.gayte@gmail.com)",
    "legal.hosting": "Hébergement : Infrastructure dédiée sous Linux administrée avec Coolify (Union Européenne).",
    "legal.privacy": "Confidentialité : Ce site n'utilise aucun cookie publicitaire ni traceur tiers.",
    "legal.close": "Fermer",
    "cv.download": "Télécharger CV (FR)",
    "status.label": "Recherche Stage",
    "status.open": "Mars 2027 · 4 mois",
    "status.sub": "Développement ou Data",
    "status.busy": "En poste",
    "status.offline": "Indisponible",
    "clock.label": "Heure Locale",
    "clock.status": "En ligne",
  },
  en: {
    "flagship.badge": "Self-hosted · Live",
    "flagship.title": "EventFlow · Polls & Events",
    "flagship.description":
      "Collaborative event planning and polling web application, deployed and self-hosted on a dedicated Linux server via Coolify.",
    "flagship.details": "View my projects →",
    "flagship.visit": "Visit website",
    "cinema.status": "• Now Watching",
    "identity.quote": "“CS Engineering Student · CESI Lyon & Exchange in Malaysia”",
    "identity.link": "View my journey →",
    "workshop.title": "Full Portfolio →",
    "workshop.description": "Journey, Data & Software projects",
    "playground.title": "Other projects & work",
    "playground.visit": "Explore",
    "tech.current": "Core Stack",
    "social.contact": "Contact",
    "footer.rights": "© 2026 Virgil Gayte",
    "footer.legal": "Legal notice",
    "footer.contact": "Contact",
    "legal.title": "Legal Notice",
    "legal.editor": "Publisher: Virgil Gayte (virgil.gayte@gmail.com)",
    "legal.hosting": "Hosting: Dedicated Linux server managed via Coolify (European Union).",
    "legal.privacy": "Privacy: This website uses no advertising cookies or third-party trackers.",
    "legal.close": "Close",
    "cv.download": "Download Resume (EN)",
    "status.label": "Seeking Internship",
    "status.open": "Mar 2027 · 4 mos",
    "status.sub": "Software Dev or Data",
    "status.busy": "Unavailable",
    "status.offline": "Offline",
    "clock.label": "Local Time",
    "clock.status": "Online",
  },
} as const;

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}
