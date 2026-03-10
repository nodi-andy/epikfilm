/**
 * Film projects – single source for list and detail pages.
 * Image paths under public/images/films/; dimensions for Astro Image.
 */
export interface Film {
  slug: string;
  title: string;
  description: string;
  descriptionEn?: string;
  status?: string;
  statusEn?: string;
  /** Path under public/ (e.g. /images/films/slug.jpeg). Fallback for missing: logo. */
  image: string;
  imageWidth: number;
  imageHeight: number;
}

const FALLBACK_IMAGE = "/images/logo/logo.png";
const FALLBACK_W = 440;
const FALLBACK_H = 314;

export const films: Film[] = [
  {
    slug: "morgen-war-krieg",
    title: "Morgen war Krieg",
    description:
      "Die EU ist zerbrochen, und in Deutschland bilden rechtspopulistische Kräfte eine neue Regierung. Krieg steht bevor. Jonas (Enno Trebs) desertiert und versteckt sich zusammen mit seiner Schwester (Naila Schuberth) bei seinem Vater Stuber (Ulrich Matthes), zu dem er seit seiner Kindheit keinen Kontakt mehr hatte. Doch allein beim Versuch, „auf der richtigen Seite der Geschichte“ zu stehen, eskaliert die Situation und führt zu einer Katastrophe, noch bevor der Krieg überhaupt begonnen hat.",
    status: "Film, in Postproduktion",
    statusEn: "Film, in post-production",
    image: "/images/films/morgen-war-krieg.jpeg",
    imageWidth: 1024,
    imageHeight: 614,
  },
  {
    slug: "the-postman",
    title: "The Postman",
    description:
      "Februar 1992. Die afghanische Hauptstadt Kabul steht kurz davor, sich für immer zu verändern. Im Hinterland kämpfen islamistische Warlords und Mudschaheddin um die Macht und rücken immer weiter Richtung Kabul vor. Inmitten dieser von großer Unsicherheit geprägten Atmosphäre begibt sich der Postbote Amir tagein, tagaus mit seinem Fahrrad auf seine gewohnte Route, um den Menschen in Kabul ihre Post zu bringen.",
    image: "/images/films/the-postman.jpg",
    imageWidth: 1024,
    imageHeight: 614,
  },
  {
    slug: "hydra",
    title: "Hydra",
    description:
      "Alex (17) steht haltlos zwischen zwei Kulturen. Bez (17) verändert sein Leben. Ihre gemeinsame Freundschaft lebt von Gewalt und Ausbruch. Doch unter der brutalen Oberfläche versteckt sich eine tiefere Abhängigkeit als den beiden bewusst ist.",
    image: "/images/films/hydra.png",
    imageWidth: 640,
    imageHeight: 375,
  },
  {
    slug: "zeit-der-drachen",
    title: "Zeit der Drachen",
    description:
      "Das Leben der Kinderbuchautorin Melda wird durch einen erschütternden Vorfall auf den Kopf gestellt. Doch anstatt den Boden unter den Füßen zu verlieren, kämpft sie für ihre Freiheit und Selbstbestimmung, wodurch die Ehe zu ihrem Mann Adnan erste, tiefe Brüche erfährt.",
    image: "/images/films/zeit-der-drachen.jpg",
    imageWidth: 1024,
    imageHeight: 615,
  },
  {
    slug: "schwarze-rose",
    title: "Schwarze Rose",
    description:
      "Karagül versucht verzweifelt sich aus den patriarchalen und gesellschaftlichen Strukturen als verwitwete Prostituierte in der Türkei zu befreien und kommt als eine der ersten Gastarbeiterinnen Anfang der 1960er Jahre nach Deutschland. Hier versucht sie sich ein neues Leben für ihre Tochter und Mutter aufzubauen und kämpft dabei nicht nur gegen ihre Vergangenheit, sondern auch um ihre Würde als Frau.",
    image: "/images/films/schwarze-rose.png",
    imageWidth: 640,
    imageHeight: 375,
  },
  {
    slug: "vandals",
    title: "Vandals",
    description:
      "1999. Die „Vandals“, fünf unzertrennliche Freunde, wollen zur letzten großen Party des Jahrtausends im einzigen Club ihrer Kleinstadt. Sie wissen nicht, dass es ihre letzte Nacht sein wird…",
    image: "/images/films/vandals.jpeg",
    imageWidth: 1024,
    imageHeight: 614,
  },
  {
    slug: "ganz-unten",
    title: "Ganz unten",
    description:
      "Der investigative Journalist Günter Wallraff schleicht sich in den 80ern über fast drei Jahre als türkischer Arbeiter „Ali“ in die verschiedensten Bereiche der deutschen Gesellschaft ein, um soziale Missstände aufzudecken. Dabei setzt er nicht nur seine Gesundheit aufs Spiel, sondern verliert sich auch immer mehr in der Rolle des Ali, sodass er am Ende nicht mehr weiß, wer er wirklich ist.",
    image: "/images/films/ganz-unten.png",
    imageWidth: 640,
    imageHeight: 375,
  },
  {
    slug: "luzifer-junior",
    title: "Luzifer Junior",
    description:
      "Der Teufel hat ein Problem. Sein Sohn Luzifer junior, von allen Luzie genannt, ist viel zu lieb, um später einmal die Leitung der Hölle zu übernehmen. Eine Lösung muss her und die ist schnell gefunden: Luzie wird auf ein Menschen-Internat auf der Erde geschickt. Denn wo könnte man das Bösesein besser lernen als „oben“ bei den Menschen?",
    image: "/images/films/luzifer-junior.jpeg",
    imageWidth: 1024,
    imageHeight: 615,
  },
  {
    slug: "roter-wein",
    title: "Roter Wein",
    description: "Spielfilm in Entwicklung.",
    descriptionEn: "Feature film in development.",
    image: "/images/films/roter-wein.png",
    imageWidth: 640,
    imageHeight: 375,
  },
  {
    slug: "der-letzte-deutsche",
    title: "Der letzte Deutsche",
    description: "Spielfilmprojekt von Epik Filmproduktion.",
    descriptionEn: "Feature film project by Epik Filmproduktion.",
    image: FALLBACK_IMAGE,
    imageWidth: FALLBACK_W,
    imageHeight: FALLBACK_H,
  },
  {
    slug: "nicolas-ehret",
    title: "Nicolas Ehret",
    description: "Spielfilmprojekt von Epik Filmproduktion.",
    descriptionEn: "Feature film project by Epik Filmproduktion.",
    image: FALLBACK_IMAGE,
    imageWidth: FALLBACK_W,
    imageHeight: FALLBACK_H,
  },
  {
    slug: "umut-dag",
    title: "Umut Dag",
    description: "Spielfilmprojekt von Epik Filmproduktion.",
    descriptionEn: "Feature film project by Epik Filmproduktion.",
    image: FALLBACK_IMAGE,
    imageWidth: FALLBACK_W,
    imageHeight: FALLBACK_H,
  },
];

export function getFilmBySlug(slug: string): Film | undefined {
  return films.find((f) => f.slug === slug);
}
