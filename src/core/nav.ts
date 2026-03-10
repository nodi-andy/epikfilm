/**
 * Main navigation links (single source of truth for header/footer).
 */
export const mainNav = [
  { label: "Projekte", href: "/filme" },
  { label: "Service Produktion", href: "/production-service" },
  { label: "News", href: "/news" },
  { label: "Über uns", href: "/uber_uns" },
  { label: "Team", href: "/team" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export const legalNav = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutzerklärung", href: "/datenschutzerklaerung" },
] as const;
