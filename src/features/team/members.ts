/**
 * Team members – single source for list and detail pages.
 * Image paths under public/images/team/; Anna Splinter has no image on source (optional path).
 */
export interface TeamMember {
  slug: string;
  name: string;
  role?: string;
  roleEn?: string;
  bio?: string;
  bioEn?: string;
  /** Path under public/ (e.g. /images/team/slug.png). Empty = no photo. */
  image: string;
  imageWidth: number;
  imageHeight: number;
}

const W = 600;
const H = 600;

export const teamMembers: TeamMember[] = [
  {
    slug: "huseyin-tabak",
    name: "Hüseyin Tabak",
    role: "Geschäftsführer, Autor und Regisseur",
    roleEn: "Managing Director, Writer and Director",
    bio: "Geschäftsführender Produzent und Gründer von Epik Filmproduktion. Hat mit seinen Filmen als Autor und Regisseur internationale Erfolge gefeiert.",
    bioEn:
      "Managing producer and founder of Epik Filmproduktion. Has celebrated international success with his films as writer and director.",
    image: "/images/team/huseyin-tabak.png",
    imageWidth: W,
    imageHeight: H,
  },
  {
    slug: "mehmet-aktas",
    name: "Mehmet Aktaş",
    role: "Autor und Produzent",
    roleEn: "Writer and Producer",
    bio: "Autor und Produzent, Geschäftsführer der Berliner Produktionsfirma mîtosfilm, die sich auf internationale Ko-Produktionen spezialisiert.",
    bioEn:
      "Writer and producer, managing director of Berlin-based production company mîtosfilm, specializing in international co-productions.",
    image: "/images/team/mehmet-aktas.png",
    imageWidth: W,
    imageHeight: H,
  },
  {
    slug: "kathrin-rodemeier",
    name: "Kathrin Rodemeier",
    role: "Producerin",
    roleEn: "Producer",
    bio: "Producerin bei Epik Filmproduktion.",
    bioEn: "Producer at Epik Filmproduktion.",
    image: "/images/team/kathrin-rodemeier.png",
    imageWidth: W,
    imageHeight: H,
  },
  {
    slug: "anna-splinter",
    name: "Anna Splinter",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
    bioEn: "Team at Epik Filmproduktion.",
    image: "/images/logo/logo.png",
    imageWidth: 440,
    imageHeight: 314,
  },
  {
    slug: "roj-hajo",
    name: "Roj Hajo",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
    bioEn: "Team at Epik Filmproduktion.",
    image: "/images/team/roj-hajo.png",
    imageWidth: 1024,
    imageHeight: 1024,
  },
  {
    slug: "alexander-bohr",
    name: "Alexander Bohr",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
    bioEn: "Team at Epik Filmproduktion.",
    image: "/images/team/alexander-bohr.png",
    imageWidth: 1024,
    imageHeight: 1024,
  },
  {
    slug: "gamze-tabak",
    name: "Gamze Tabak",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
    bioEn: "Team at Epik Filmproduktion.",
    image: "/images/team/gamze-tabak.png",
    imageWidth: 1024,
    imageHeight: 1024,
  },
];

export function getMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((m) => m.slug === slug);
}
