/**
 * Organisations named as customers in L. K. Equipment's published company
 * profile and its "Our reputed customer" page. No endorsement is implied.
 * Every name is listed in docs/content-audit.md for the owner to confirm, and
 * each logo needs the owner's approval to use it (see docs/client-logos.md).
 */
import type { CategorySlug } from "./catalogue";

export type ClientGroup = { sector: string; note: string; names: string[] };

/** A logo file in public/images/clients, with its pixel size (or SVG viewBox) for the image box. */
export type ClientLogo = { src: string; width: number; height: number };

/** Sector of a showcase client; picks the neutral icon shown when there is no logo. */
export type ClientKind = "industry" | "bank" | "education" | "government" | "defence" | "leisure";

export type ShowcaseClient = { name: string; kind: ClientKind; logo?: ClientLogo };

export const clientGroups: ClientGroup[] = [
  {
    sector: "Government departments and local bodies",
    note: "Parks, campuses and public spaces",
    names: [
      "Municipal Corporation",
      "Forest Department (FDCM)",
      "Agriculture Department",
      "MSSIDC",
      "Cantonment Board",
      "Zilla Parishad schools",
      "Government schools",
      "Sarva Shiksha Abhiyan",
    ],
  },
  {
    sector: "Defence and police",
    note: "Campuses and residential areas",
    names: ["Indian Air Force", "Air Force Station", "Brigade of the Guards", "Indian Ordnance Factories", "SVP National Police Academy, Hyderabad"],
  },
  {
    sector: "Public sector and industry",
    note: "Townships and company campuses",
    names: [
      "NTPC",
      "HAL",
      "Bata",
      "TATA",
      "Tata Chemicals Ltd",
      "RattanIndia",
      "Larsen & Toubro",
      "JSW Steel Ltd",
      "JK Lakshmi Cement Ltd",
      "Aditya Birla Group",
      "S.T.C. Jabalpur, MP",
      "Bank of India",
    ],
  },
  {
    sector: "Schools and universities",
    note: "Play areas and school grounds",
    names: [
      "Nagpur University",
      "Army Public School, Bhopal",
      "Hillfort Public School",
      "Academic Heights Public School, Bina",
      "Sri Bharathi Vidhyasharam Matriculation School, Arni",
      "Private and international schools",
    ],
  },
  {
    sector: "Leisure, hospitality and real estate",
    note: "Water parks, resorts and housing",
    names: ["Fun Planet Water Park, Nagpur", "Hotels and resorts", "Builders and developers", "Charity missions"],
  },
];

/**
 * The 19 customers on the "Our reputed customer" page of the company profile,
 * shown as cards in the "Trusted by leading organisations" section and on the
 * clients page, those with a logo first. A logo is set only where an official
 * file, or a faithful copy of one, was found (sources in docs/client-logos.md).
 * The others show a neutral sector icon until the business supplies an
 * approved file. Emblems that carry the State Emblem of India are never used:
 * the State Emblem of India (Prohibition of Improper Use) Act, 2005 bans its use
 * in trade or business. The Brigade of the Guards and Army Public School crests
 * were supplied by the site owner and need permission before launch.
 */
export const showcaseClients: ShowcaseClient[] = [
  { name: "NTPC", kind: "industry", logo: { src: "/images/clients/ntpc.svg", width: 1024, height: 550 } },
  { name: "Tata Chemicals Ltd", kind: "industry", logo: { src: "/images/clients/tata-chemicals.svg", width: 143, height: 12 } },
  { name: "JSW Steel Ltd", kind: "industry", logo: { src: "/images/clients/jsw-steel.webp", width: 217, height: 102 } },
  { name: "JK Lakshmi Cement Ltd", kind: "industry", logo: { src: "/images/clients/jk-lakshmi-cement.webp", width: 300, height: 60 } },
  { name: "Aditya Birla Group", kind: "industry", logo: { src: "/images/clients/aditya-birla-group.webp", width: 490, height: 276 } },
  { name: "Bata", kind: "industry", logo: { src: "/images/clients/bata.svg", width: 187, height: 43 } },
  { name: "HAL", kind: "industry", logo: { src: "/images/clients/hal.webp", width: 560, height: 220 } },
  { name: "Larsen & Toubro", kind: "industry", logo: { src: "/images/clients/larsen-toubro.svg", width: 178, height: 178 } },
  { name: "Fun Planet Water Park, Nagpur", kind: "leisure", logo: { src: "/images/clients/fun-planet.webp", width: 294, height: 224 } },
  { name: "Hillfort Public School", kind: "education", logo: { src: "/images/clients/hillfort-public-school.webp", width: 161, height: 158 } },
  { name: "Bank of India", kind: "bank", logo: { src: "/images/clients/bank-of-india.webp", width: 720, height: 287 } },
  { name: "Brigade of the Guards", kind: "defence", logo: { src: "/images/clients/brigade-of-the-guards.webp", width: 244, height: 240 } },
  { name: "Army Public School, Bhopal", kind: "education", logo: { src: "/images/clients/army-public-school-bhopal.webp", width: 172, height: 232 } },
  { name: "Sarva Shiksha Abhiyan", kind: "government", logo: { src: "/images/clients/sarva-shiksha-abhiyan.webp", width: 478, height: 141 } },
  { name: "Academic Heights Public School, Bina", kind: "education", logo: { src: "/images/clients/academic-heights-public-school.webp", width: 420, height: 121 } },
  { name: "Indian Ordnance Factories", kind: "defence" },
  { name: "Indian Air Force", kind: "defence" },
  { name: "SVP National Police Academy, Hyderabad", kind: "defence" },
  { name: "Sri Bharathi Vidhyasharam Matriculation School, Arni", kind: "education" },
];

/** Sectors used on the home page and the clients page, with the ranges each one usually buys. */
export const sectors: { name: string; detail: string; categories: CategorySlug[] }[] = [
  {
    name: "Schools and play schools",
    detail: "Slides, swings, see-saws and multiplay stations sized by age group.",
    categories: ["playground-equipment", "park-furniture"],
  },
  {
    name: "Municipal parks and government projects",
    detail: "Playgrounds, open gyms and benches for public parks and panchayat projects.",
    categories: ["playground-equipment", "outdoor-gym-equipment", "park-furniture"],
  },
  {
    name: "Resorts, hotels and water parks",
    detail: "Water slides, aqua play stations, rain dance areas and complete water parks.",
    categories: ["water-park-equipment", "playground-equipment"],
  },
  {
    name: "Housing societies and builders",
    detail: "Play areas, outdoor gyms and seating for residential projects.",
    categories: ["playground-equipment", "outdoor-gym-equipment", "park-furniture"],
  },
  {
    name: "Industrial townships and campuses",
    detail: "Equipment for company townships, PSU campuses and universities.",
    categories: ["playground-equipment", "outdoor-gym-equipment", "park-furniture"],
  },
  {
    name: "Defence and police campuses",
    detail: "Play and fitness areas for cantonments and residential colonies.",
    categories: ["playground-equipment", "outdoor-gym-equipment"],
  },
];
