/**
 * Film projects – single source for list and detail pages.
 * Images are imported from ./images/ for use with Astro Image.
 */
import type { ImageMetadata } from "astro";

import imgMorgenWarKrieg from "./images/morgen-war-krieg.jpeg";
import imgThePostman from "./images/the-postman.jpg";
import imgHydra from "./images/hydra.png";
import imgZeitDerDrachen from "./images/zeit-der-drachen.jpg";
import imgSchwarzeRose from "./images/schwarze-rose.png";
import imgVandals from "./images/vandals.jpeg";
import imgGanzUnten from "./images/ganz-unten.png";
import imgLuziferJunior from "./images/luzifer-junior.jpeg";
import imgRoterWein from "./images/roter-wein.png";
import imgDerLetzteDeutsche from "./images/der-letzte-deutsche.png";
import imgNicolasEhret from "./images/nicolas-ehret.png";
import imgUmutDag from "./images/umut-dag.png";

export interface Film {
  slug: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  status?: string;
  statusEn?: string;
  image: ImageMetadata;
  imageWidth: number;
  imageHeight: number;
}

export const films: Film[] = [
  {
    slug: "morgen-war-krieg",
    title: "Morgen war Krieg",
    titleEn: "Tomorrow was War",
    description:
      "Die EU ist zerbrochen, und in Deutschland bilden rechtspopulistische Kräfte eine neue Regierung. Krieg steht bevor. Jonas (Enno Trebs) desertiert und versteckt sich zusammen mit seiner Schwester (Naila Schuberth) bei seinem Vater Stuber (Ulrich Matthes), zu dem er seit seiner Kindheit keinen Kontakt mehr hatte. Doch allein beim Versuch, „auf der richtigen Seite der Geschichte“ zu stehen, eskaliert die Situation und führt zu einer Katastrophe, noch bevor der Krieg überhaupt begonnen hat.",
    descriptionEn:
      "The EU is broken up and right-wing populist forces are building a new government in Germany. War is on the horizon. Jonas (33), who has only ever known peace, prosperity and security, is about to be drafted. In order not to abandon his convictions and his belief in peace, Jonas deserts and hides at his father's place. Stuber, whom he hasn't seen or spoken to since childhood. As Jonas is getting to know his father, a connection between the generations, going as far back as the war of the past, reveals itself. Jonas begins to understand that his identity, his self-perception and the two wars are inextricably intertwined. When he pledges to help a fleeing stranger and the military police are on the cusp of finding him out, the dispute between Jonas and his father, who isn't willing to compromise his own safety any further, comes to a head. The situation escalates and results in catastrophe, leading Jonas, feeling overwhelmed, disappointed and scared, to burden himself with guilt before the war has even begun. Now Jonas needs to find a way to deal with his shattered identity in a changing world.",
    status: "Film, in Postproduktion",
    statusEn: "Film, in post-production",
    image: imgMorgenWarKrieg,
    imageWidth: 1024,
    imageHeight: 614,
  },
  {
    slug: "the-postman",
    title: "The Postman",
    titleEn: "The Postman",
    description:
      "Februar 1992. Die afghanische Hauptstadt Kabul steht kurz davor, sich für immer zu verändern. Im Hinterland kämpfen islamistische Warlords und Mudschaheddin um die Macht und rücken immer weiter Richtung Kabul vor. Inmitten dieser von großer Unsicherheit geprägten Atmosphäre begibt sich der Postbote Amir tagein, tagaus mit seinem Fahrrad auf seine gewohnte Route, um den Menschen in Kabul ihre Post zu bringen.",
    descriptionEn:
      "Amir's life, like the lives of so many Afghans, has a massive absence in it: His teenage son Dilshad was killed in a rocket attack. After that tragedy the family falls apart. Amir's wife Nazira retreats into a silent world, maintaining only a tenuous link with reality. His daughter Fauzia is just about managing to keep the household going and his other son, Farhad, only brings home trouble as he won't stop flirting with the neighbor's daughter. Amir's work as a postman is the only thing that gives him back a little peace and normalcy. On his daily route through Kabul Amir encounters people from all classes of Kabul and brings them news from their family and friends abroad. His visits are a ray of hope, a little escape from their bleak lives, and Amir is a welcome guest everywhere he goes. At the post office, the government employee Silay opens and reads letters from abroad before Amir delivers them. When his son Farhad gets in trouble, Amir is forced to ask Silay for help. Amid the mujeheddins' conquest of Kabul, which has rendered Amir's route a minefield, Amir has to make a choice between his conscience and the brutal world he now occupies.",
    image: imgThePostman,
    imageWidth: 1024,
    imageHeight: 614,
  },
  {
    slug: "hydra",
    title: "Hydra",
    titleEn: "Hydra",
    description:
      "Alex (17) steht haltlos zwischen zwei Kulturen. Bez (17) verändert sein Leben. Ihre gemeinsame Freundschaft lebt von Gewalt und Ausbruch. Doch unter der brutalen Oberfläche versteckt sich eine tiefere Abhängigkeit als den beiden bewusst ist.",
    descriptionEn:
      "Alex (17) doesn't look like his name is Alex. He lives with his mother Simone, a music teacher, in a high-rise at the edge of town. He and his Kurdish father are only separated by a few kilometres, but Masoud couldn't be further away from his son. Wherever Alex goes, he is adrift between cultures and worlds. In the morning he sits at school, sleepily bent over his books. At night he meets up with boys from his neighborhood to attack pedophiles in parking lots. Driven by his desire to belong Alex meets the multiple offender Bez (17) and gets lost in a friendship that, beneath all its violence and its toxic surface, is so much more. A story about hate, self-love and the insatiable yearning for identity.",
    image: imgHydra,
    imageWidth: 640,
    imageHeight: 375,
  },
  {
    slug: "zeit-der-drachen",
    title: "Zeit der Drachen",
    titleEn: "Time of the Dragons",
    description:
      "Das Leben der Kinderbuchautorin Melda wird durch einen erschütternden Vorfall auf den Kopf gestellt. Doch anstatt den Boden unter den Füßen zu verlieren, kämpft sie für ihre Freiheit und Selbstbestimmung, wodurch die Ehe zu ihrem Mann Adnan erste, tiefe Brüche erfährt.",
    descriptionEn:
      'Melda (40) is a successful children\'s book author and columnist who tirelessly advocates for migrant girls, feminist perspectives and social justice. In her latest book "Time of the Dragons" brave girls become colourful beings full of strength. But while she soars from success to success in her art, her reality begins to crumble. Together with her husband Adnan (42) she longs for a child – but it doesn\'t work out. The pressure from the family, the biological clock, unspoken expectations – all of it takes its toll. One night Melda is raped by youths on the underground. A video of the assault appears online. Her body, her dignity, her public image – everything is shattered. Then she learns she is pregnant. The child is from one of the perpetrators. She finds little support: even Adnan, who loves her, threatens to break under the weight. The relationship begins to fall apart. Melda makes a decision: she travels to a Kurdish refugee camp in northern Iraq where Yazidi girls who have also experienced violence live. There she begins to work with the children – listening, writing, discovering new perspectives. The encounter with little Mira opens a new space in her: for healing, responsibility and perhaps even hope. "Time of the Dragons" tells of a woman who learns to rise again after breaking – and finds the courage to believe in a future for herself and others.',
    image: imgZeitDerDrachen,
    imageWidth: 1024,
    imageHeight: 615,
  },
  {
    slug: "schwarze-rose",
    title: "Schwarze Rose",
    titleEn: "Black Rose",
    description:
      "Karagül versucht verzweifelt sich aus den patriarchalen und gesellschaftlichen Strukturen als verwitwete Prostituierte in der Türkei zu befreien und kommt als eine der ersten Gastarbeiterinnen Anfang der 1960er Jahre nach Deutschland. Hier versucht sie sich ein neues Leben für ihre Tochter und Mutter aufzubauen und kämpft dabei nicht nur gegen ihre Vergangenheit, sondern auch um ihre Würde als Frau.",
    descriptionEn:
      "Karagül (25), a single mother, works as a prostitute in a brothel in Istanbul. In 1961, with the recruitment agreements between Germany and Turkey, a new opportunity arises for Karagül, and she immigrates to Germany, hoping to make a new life for herself, her daughter and her mother. In Germany, she lives in a female workhouse and is employed in a shoe factory. Karagül works hard and diligently, makes new friends and quickly adapts to her new life. She is determined to stay in Germany and get her family to join her. Karagül's friendship with the foreman Simon, a Jew who survived the concentration camp, makes everything seem possible. But as her past catches up with her, Karagül's dream of a new, independent life in Germany is threatened. Still, she takes matters into her own hands. With the help of her allies, she fights for her and her daughter's new life.",
    image: imgSchwarzeRose,
    imageWidth: 640,
    imageHeight: 375,
  },
  {
    slug: "vandals",
    title: "Vandals",
    titleEn: "Vandals",
    description:
      "1999. Die „Vandals“, fünf unzertrennliche Freunde, wollen zur letzten großen Party des Jahrtausends im einzigen Club ihrer Kleinstadt. Sie wissen nicht, dass es ihre letzte Nacht sein wird…",
    descriptionEn:
      "It's early morning. The sunrise illuminates the empty road. A red Ford Fiesta is standing at an intersection. Five young men and a young woman between 19 and 21 are crammed into the small car. It was the night of their lives. Suddenly, a car crashes into the side of the Ford Fiesta. Within one second the world turns upside down, the Ford flips over, catches fire. Everyone dies! Twelve hours earlier. Saturday night. The weekend. The five boys of the clique «Vandals» have known each other since kindergarten. In 1998, they won the German street soccer championship with their team. An unforgettable event for the boys but in their small town no one cares. They want to go to the last big party at the only club in town, the Cockpit. But the Cockpit's doors are like a gate to another world where they are not welcome. Wanting one last unforgettable night together, the boys don't leave any stone unturned to find a way to get into the club and finally become a part of (the partying) society. It's going to be the night of their lives. One last time.",
    image: imgVandals,
    imageWidth: 1024,
    imageHeight: 614,
  },
  {
    slug: "ganz-unten",
    title: "Ganz unten",
    titleEn: "Lowest of the Low",
    description:
      "Der investigative Journalist Günter Wallraff schleicht sich in den 80ern über fast drei Jahre als türkischer Arbeiter „Ali“ in die verschiedensten Bereiche der deutschen Gesellschaft ein, um soziale Missstände aufzudecken. Dabei setzt er nicht nur seine Gesundheit aufs Spiel, sondern verliert sich auch immer mehr in der Rolle des Ali, sodass er am Ende nicht mehr weiß, wer er wirklich ist.",
    descriptionEn:
      'Günter Wallraff has dedicated his life to uncovering social ills and has repeatedly slipped into different roles over the years. In 1983, Wallraff takes on the role of his life, that of the Turkish labourer Ali. As Ali, Wallraff infiltrates the most diverse areas of German society, working at McDonald\'s, on various building sites and as a temporary labourer at Thyssen. In the process, he repeatedly experiences exploitation, marginalisation, disregard and hatred. Despite all the seriousness, Wallraff as Ali also repeatedly finds himself in absurd situations, be it in his attempts to be baptised in the Catholic Church or as a "terminally ill" man who wants to plan his own funeral and is exploited even in the face of death. Wallraff puts his health at risk for his investigative drive during the hard work in the steelworks and the boundaries between his own self and Ali become so blurred over time that his wife leaves him and even his own mother does not recognise him. When the boss of the temporary labour company forces him to choose five Turks to carry out a life-threatening assignment at a defective nuclear power plant, Wallraff reaches his moral limits. He prepares one of the biggest deceptive manoeuvres of his 20-year career, which will be the end of his journey as Ali.',
    image: imgGanzUnten,
    imageWidth: 640,
    imageHeight: 375,
  },
  {
    slug: "luzifer-junior",
    title: "Luzifer Junior",
    titleEn: "Luzifer Junior",
    description:
      "Der Teufel hat ein Problem. Sein Sohn Luzifer junior, von allen Luzie genannt, ist viel zu lieb, um später einmal die Leitung der Hölle zu übernehmen. Eine Lösung muss her und die ist schnell gefunden: Luzie wird auf ein Menschen-Internat auf der Erde geschickt. Denn wo könnte man das Bösesein besser lernen als „oben“ bei den Menschen?",
    descriptionEn:
      "Actually, life in hell couldn't be better for the devil and his demon employees. Tormenting people 24 hours a day, seven days a week... What could be better? But there is one thing that worries the devil: his son Luzie is far too sweet and that is exactly the wrong character trait for his offspring, who is supposed to take over the management of hell one day. Luzie has to learn to be just as mean and spiteful as his father. And then Uncle Gabriel has the perfect idea: Luzie should go to a human boarding school to learn how to be evil. Together with his little pet demon Cornibus, who can transform into any animal imaginable, Luzie climbs up from the underworld to earth. Once at the top, Luzie immediately realises that things are different here than down in hell. But instead of joining the school villain Torben and his gang, Luzie prefers to make friends with the quirky Aaron, the loyal Gustav and the cheeky Lilly. And soon life in hell catches up with Luzie on earth. Demonic forces are wreaking havoc and poisoning people's moods. But Luzie and his friends track down the culprit and a showdown ensues in which everything is at stake.",
    image: imgLuziferJunior,
    imageWidth: 1024,
    imageHeight: 615,
  },
  {
    slug: "roter-wein",
    title: "Roter Wein",
    titleEn: "Red Wine",
    description: "Spielfilm in Entwicklung.",
    descriptionEn:
      "Malik (42), his father is Turkish and his mother Kurdish, is a successful war photographer and does not fear death. He has photographed many people who died shortly afterwards. With his photographs he wants to achieve something, change the world. But then, after a traumatic experience where he is severely wounded, Malik begins to question everything he thought he knew about life. He turns to alcohol and drugs and drifts away from the people he loves.",
    status: "Spielfilm in Entwicklung",
    statusEn: "Feature film in development",
    image: imgRoterWein,
    imageWidth: 640,
    imageHeight: 375,
  },
  {
    slug: "der-letzte-deutsche",
    title: "Der letzte Deutsche",
    titleEn: "The Last German",
    description: "Spielfilmprojekt von Epik Filmproduktion.",
    descriptionEn:
      "If it was up to Alfred Schmidt (89), he would avoid any contact with his fellow human beings. But that's not that easy in his house, where today his neighbours are mostly Arabs, Kurds, Turks and Eastern Europeans. The former successful author was never able to leave the war behind, lives a dull, socially isolated life and earns some money as a janitor and proofreader. He doesn't even want to permit the affection of the house cat, which follows him around through the whole house.",
    image: imgDerLetzteDeutsche,
    imageWidth: 640,
    imageHeight: 374,
  },
  {
    slug: "nicolas-ehret",
    title: "Nicolas Ehret",
    titleEn: "Nicolas Ehret",
    description: "Spielfilmprojekt von Epik Filmproduktion.",
    descriptionEn:
      "Nicolas Ehret was born in 1987 in Freiburg im Breisgau, Germany. In 2018 he graduated from Filmakademie Baden-Württemberg where he studied directing for cinema and TV. His films were shown at many important festivals and won several prizes. His diploma-film «Bike of a Boy» premiered at the 40th Max Ophüls Preis and had its international premiere at Camerimage 2019 in Torun. Nicolas Ehret lives in Cologne and works as a director and screenwriter.",
    image: imgNicolasEhret,
    imageWidth: 600,
    imageHeight: 600,
  },
  {
    slug: "umut-dag",
    title: "Umut Dag",
    titleEn: "Umut Dağ",
    description: "Spielfilmprojekt von Epik Filmproduktion.",
    descriptionEn: "Director and executive producer",
    image: imgUmutDag,
    imageWidth: 600,
    imageHeight: 600,
  },
];

export function getFilmBySlug(slug: string): Film | undefined {
  return films.find((f) => f.slug === slug);
}
