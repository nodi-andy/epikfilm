/**
 * Team members – single source for list and detail pages.
 * Images are imported from ./images/; Anna Splinter uses logo from layout.
 */
import type { ImageMetadata } from "astro";
import { logo as layoutLogo } from "../layout/images";

import imgHuseyinTabak from "./images/huseyin-tabak.png";
import imgMehmetAktas from "./images/mehmet-aktas.png";
import imgKathrinRodemeier from "./images/kathrin-rodemeier.png";
import imgRojHajo from "./images/roj-hajo.png";
import imgAlexanderBohr from "./images/alexander-bohr.png";
import imgGamzeTabak from "./images/gamze-tabak.png";

const W = 600;
const H = 600;

export interface TeamMember {
  slug: string;
  name: string;
  role?: string;
  roleEn?: string;
  bio?: string;
  bioEn?: string;
  image: ImageMetadata;
  imageWidth: number;
  imageHeight: number;
}

export const teamMembers: TeamMember[] = [
  {
    slug: "huseyin-tabak",
    name: "Hüseyin Tabak",
    role: "Geschäftsführer, Autor und Regisseur",
    roleEn: "Managing Director, Writer and Director",
    bio: "Geschäftsführender Produzent und Gründer von Epik Filmproduktion. Hat mit seinen Filmen als Autor und Regisseur internationale Erfolge gefeiert.",
    bioEn:
      "Managing producer and founder of Epik Filmproduktion. Has celebrated international success with his films as writer and director.",
    image: imgHuseyinTabak,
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
    image: imgMehmetAktas,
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
    image: imgKathrinRodemeier,
    imageWidth: W,
    imageHeight: H,
  },
  {
    slug: "anna-splinter",
    name: "Anna Splinter",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
    bioEn: "Team at Epik Filmproduktion.",
    image: layoutLogo,
    imageWidth: 440,
    imageHeight: 314,
  },
  {
    slug: "roj-hajo",
    name: "Roj Hajo",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
    bioEn: "Team at Epik Filmproduktion.",
    image: imgRojHajo,
    imageWidth: 1024,
    imageHeight: 1024,
  },
  {
    slug: "alexander-bohr",
    name: "Alexander Bohr",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
    bioEn: "Team at Epik Filmproduktion.",
    image: imgAlexanderBohr,
    imageWidth: 1024,
    imageHeight: 1024,
  },
  {
    slug: "gamze-tabak",
    name: "Gamze Tabak",
    role: "",
    bio: "Team bei Epik Filmproduktion.",
    bioEn: "Team at Epik Filmproduktion.",
    image: imgGamzeTabak,
    imageWidth: 1024,
    imageHeight: 1024,
  },
];

export function getMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((m) => m.slug === slug);
}
