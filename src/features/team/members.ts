/**
 * Team members – single source for list and detail pages.
 * Slugs use ASCII for stability (e.g. huseyin-tabak for Hüseyin Tabak).
 */
export interface TeamMember {
  slug: string;
  name: string;
  role?: string;
  bio?: string;
}

export const teamMembers: TeamMember[] = [
  {
    slug: "huseyin-tabak",
    name: "Hüseyin Tabak",
    role: "Geschäftsführer, Autor und Regisseur",
    bio: "Geschäftsführender Produzent und Gründer von Epik Filmproduktion. Hat mit seinen Filmen als Autor und Regisseur internationale Erfolge gefeiert.",
  },
  {
    slug: "mehmet-aktas",
    name: "Mehmet Aktaş",
    role: "Autor und Produzent",
    bio: "Autor und Produzent, Geschäftsführer der Berliner Produktionsfirma mîtosfilm, die sich auf internationale Ko-Produktionen spezialisiert.",
  },
  {
    slug: "kathrin-rodemeier",
    name: "Kathrin Rodemeier",
    role: "Producerin",
    bio: "Producerin bei Epik Filmproduktion.",
  },
  {
    slug: "anna-splinter",
    name: "Anna Splinter",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
  },
  {
    slug: "roj-hajo",
    name: "Roj Hajo",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
  },
  {
    slug: "alexander-bohr",
    name: "Alexander Bohr",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
  },
  {
    slug: "gamze-tabak",
    name: "Gamze Tabak",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
  },
];

export function getMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((m) => m.slug === slug);
}
