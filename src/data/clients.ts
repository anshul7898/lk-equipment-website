/**
 * Organisations named as customers in L. K. Equipment's published company
 * profile and its "Our reputed customer" image. Names only: no logos are used,
 * and no endorsement is implied. Every name is listed in docs/content-audit.md
 * for the owner to confirm before launch.
 */
import type { CategorySlug } from "./catalogue";

export type ClientGroup = { sector: string; note: string; names: string[] };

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
