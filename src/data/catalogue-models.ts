/**
 * Models from the printed product catalogue (Playground Equipment Division,
 * Spectrum Water Rides Pvt. Ltd., unit of L. K. Equipment), photographed page
 * by page in December 2026.
 *
 * Codes and sizes are copied exactly as printed. Names are as printed, in
 * sentence case, with obvious misprints corrected; the printed form is kept in
 * `printed`. Models whose code, size or picture could not be confirmed from
 * the catalogue are listed in docs/catalogue-audit.md, section D, and are left
 * out here or published without that detail. Nothing here is estimated.
 *
 * Pictures were cut out of the page photos and cleaned up without changing the
 * equipment (see docs/catalogue-audit.md, section C). `npm run catalogue-images`
 * turns them into the WebP files in public/images/catalogue and writes
 * catalogue-images.generated.ts.
 */
import type { CategorySlug } from "./catalogue.ts";
import { catalogueImages } from "./catalogue-images.generated.ts";
import type { ImageAsset } from "./images.generated.ts";

export type CatalogueModel = {
  /** Model code as printed, e.g. "SR-GB-143". */
  code?: string;
  /** Key for a model printed without a code. */
  id?: string;
  /** Model name, as printed, in sentence case. */
  name: string;
  /** The name or code exactly as printed, where it differs. */
  printed?: string;
  /** Size exactly as printed: L length, W width, H or Ht height, DIA diameter. */
  size?: string;
  /** Page of the printed catalogue. */
  page: number;
  category: CategorySlug;
  sub: string;
  /** Slug of the product page the model belongs to. */
  product?: string;
  /** A picture of this model is published. */
  picture?: boolean;
  /** The picture is a photograph of the equipment installed on a site (shown in the project gallery too). */
  site?: boolean;
};

const PG: CategorySlug = "playground-equipment";
const GYM: CategorySlug = "outdoor-gym-equipment";
const PF: CategorySlug = "park-furniture";

const mp = (code: string, page: number, size: string | undefined, extra: Partial<CatalogueModel> = {}): CatalogueModel => ({
  code,
  name: "Multiplay system",
  size,
  page,
  category: PG,
  sub: "multiplay-systems",
  picture: true,
  ...extra,
});

export const catalogueModels: CatalogueModel[] = [
  // ------------------------------------------------- Multiplay systems, pages 1 to 24
  mp("SR-MP-01", 1, undefined, { site: true }),
  // The only picture shows identifiable schoolchildren, so it is not published.
  mp("SR-MP-2", 2, "L 35' / W 20' / H 12.5'", { picture: false }),
  mp("SR-MP-03", 3, "L 40' / W 25' / H 12.5'", { site: true }),
  mp("SR-MP-04", 4, "L 35' / W 20' / H 12.5'", { site: true }),
  mp("SR-MP-5", 5, "L 50' / W 30' / H 12.5'", { site: true }),
  mp("SR-MP-6", 5, "L 45' / W 35' / H 12.5'", { site: true }),
  mp("SR-MP-7", 6, "L 60' / W 60' / H 20'"),
  mp("SR-MP-8", 7, "L 40' / W 40' / H 12.5'"),
  mp("SR-MP-9", 8, "L 50' / W 50' / H 15'", { site: true }),
  mp("SR-MP-10", 9, "L 50' / W 50' / H 12.5'", { site: true }),
  mp("SR-MP-11", 10, "L 20' / W 15' / H 12.5'"),
  mp("SR-MP-12", 10, "L 20' / W 15' / H 12.5'"),
  mp("SR-MP-13", 10, "L 20' / W 20' / H 12'"),
  mp("SR-MP-14", 10, "L 20' / W 15' / H 8'"),
  mp("SR-MP-15", 11, "L 25' / W 25' / H 12'"),
  mp("SR-MP-16", 11, "L 35' / W 25' / H 10'"),
  mp("SR-MP-17", 12, "L 25' / W 20' / H 12'"),
  mp("SR-MP-18", 12, "L 35' / W 25' / H 12.5'"),
  mp("SR-MP-19", 13, "L 40' / W 30' / H 12.5'"),
  mp("SR-MP-20", 13, "L 25' / W 25' / H 12.5'"),
  mp("SR-MP-21", 14, "L 35' / W 25' / H 12.5'", { site: true }),
  mp("SR-MP-22", 15, "L 25' / W 25' / H 12.5'"),
  mp("SR-MP-23", 15, "L 20' / W 15' / H 12.5'"),
  mp("SR-MP-24", 16, "L 54' / W 13' / H 15'"),
  mp("SR-MP-25", 17, "L 25' / W 20' / H 12'", { site: true }),
  mp("SR-MP-26", 17, "L 20' / W 15' / H 12.5'"),
  mp("SR-MP-27", 17, "L 15' / W 25' / H 12'"),
  mp("SR-MP-28", 18, "L 35' / W 20' / H 12.5'", { site: true }),
  mp("SR-MP-29", 19, "L 30' / W 35' / H 12.5'"),
  mp("SR-MP-30", 19, "L 20' / W 20' / H 12.5'"),
  mp("SR-MP-31", 20, "L 15' / W 20' / H 8'", { site: true }),
  mp("SR-MP-32", 20, "L 15' / W 12' / H 6'", { site: true }),
  mp("SR-MP-33", 20, "L 20' / W 20' / H 9'"),
  mp("SR-MP-34", 20, "L 25' / W 20' / H 10'"),
  mp("SR-MP-35", 21, "L 25' / W 25' / H 10'"),
  mp("SR-MP-36", 21, "L 18' / W 25' / H 12.5'"),
  mp("SR-MP-37", 22, "L 25' / W 20' / H 15'"),
  mp("SR-MP-40", 24, "L 70' / W 40' / H 15'", { site: true }),

  // ------------------------------------------------------------ Slides, pages 25 to 28
  { code: "SR-SL-41", name: "8' FRP straight slide", size: "L 10' / W 2' / H 7'", page: 25, category: PG, sub: "slides", product: "frp-straight-slide", picture: true },
  { code: "SR-SL-42", name: "10' FRP standard slide", size: "L 12' / W 2' / H 7.5'", page: 25, category: PG, sub: "slides", product: "frp-straight-slide", picture: true },
  { code: "SR-SL-43", name: "6' FRP simple slide", size: "L 8' / W 2' / H 5.5'", page: 25, category: PG, sub: "slides", product: "frp-straight-slide", picture: true },
  { code: "SR-SL-45", name: "4' FRP tini mini slide", size: "L 6' / W 2' / H 4.5'", page: 25, category: PG, sub: "slides", product: "frp-straight-slide", picture: true },
  { code: "SR-SL-46", name: "6' FRP mini slide", size: "L 7' / W 2' / H 4.5'", page: 25, category: PG, sub: "slides", product: "frp-straight-slide", picture: true },
  { code: "SR-SL-54", name: "8' FRP slide with canopy", size: "L 16' / W 2' / H 10'", page: 27, category: PG, sub: "slides", product: "slide-with-canopy", picture: true },
  { code: "SR-SL-51", name: "Spiral slide (big)", size: "L 10' / W 12' / H 8'", page: 27, category: PG, sub: "slides", product: "frp-spiral-slide", picture: true },
  { code: "SR-SL-56", name: "14' FRP wave slide", size: "L 6' / W 20' / H 10'", page: 28, category: PG, sub: "slides", product: "wave-slide", picture: true },
  { code: "SR-SL-59", name: "8 ft wave slide", size: "L 15' / W 2' / H 6'", page: 28, category: PG, sub: "slides", product: "wave-slide", picture: true, site: true },
  { code: "SR-SL-44", name: "FRP elephant slide", size: "L 7' / W 2' / H 4'", page: 25, category: PG, sub: "slides", product: "combination-slides", picture: true },
  { code: "SR-SL-48", name: "Slide with swing", size: "L 14' / W 5' / H 8'", page: 26, category: PG, sub: "slides", product: "combination-slides", picture: true },
  { code: "SR-SL-49", name: "14' FRP tri-wave slide", size: "L 12' / W 20' / H 10'", page: 26, category: PG, sub: "slides", product: "combination-slides", picture: true },
  { id: "P26-TRIPLE-PLAIN", name: "12' triple plain slide", page: 26, category: PG, sub: "slides", product: "combination-slides", picture: true, site: true },
  { id: "P26-TRIPLE-WAVE", name: "12' triple wave slide", page: 26, category: PG, sub: "slides", product: "combination-slides", picture: true, site: true },
  { code: "SR-SL-50", name: "10' roller slide", size: "L 6' / W 14' / H 7.5'", page: 26, category: PG, sub: "slides", product: "combination-slides", picture: true },
  { code: "SR-SL-52", name: "Slide with climber", size: "L 14' / W 18' / H 10'", page: 27, category: PG, sub: "slides", product: "combination-slides", picture: true },
  { code: "SR-SL-53", name: "FRP double slide", printed: "FRF Double Slide", size: "L 8' / W 14' / H 6'", page: 27, category: PG, sub: "slides", product: "combination-slides", picture: true },
  { code: "SR-SL-55", name: "Wide slide", size: "L 14' / W 4' / H 7'", page: 27, category: PG, sub: "slides", product: "combination-slides", picture: true },
  { code: "SR-SL-57", name: "Turbo tube slide", size: "L 15' / W 3' / H 8'", page: 28, category: PG, sub: "slides", product: "combination-slides", picture: true },
  { code: "SR-SL-58", name: "6 ft net loop slide", size: "L 15' / W 10' / H 9'", page: 28, category: PG, sub: "slides", product: "combination-slides", picture: true },

  // ------------------------------------------------------------ Swings, pages 29 and 30
  { code: "SR-SW-61", name: "A pattern double swing", size: "L 10' / W 5' / H 9'", page: 29, category: PG, sub: "swings", product: "double-swing", picture: true },
  { code: "SR-SW-64", name: "Swing double", size: "L 10' / W 6' / H 9'", page: 29, category: PG, sub: "swings", product: "double-swing", picture: true },
  { code: "SR-SW-62", name: "Arch swing 2 seater", size: "L 10' / W 5' / H 9'", page: 29, category: PG, sub: "swings", product: "arch-swing", picture: true },
  { code: "SR-SW-68", name: "Circular swing", size: "L 5' / W 6' / H 6'", page: 30, category: PG, sub: "swings", product: "circular-swing", picture: true },
  { code: "SR-SW-65", name: "Party swing with canopy", size: "L 5' / W 6' / H 7'", page: 30, category: PG, sub: "swings", product: "party-swing", picture: true },
  { code: "SR-SW-67", name: "Party swing 4 seater", size: "L 5' / W 5' / H 6'", page: 30, category: PG, sub: "swings", product: "party-swing", picture: true },
  { code: "SR-SW-66", name: "Family swing with canopy", size: "L 5' / W 6' / H 7'", page: 30, category: PG, sub: "swings", product: "canopy-bench-swing", picture: true },
  { code: "SR-SW-60", name: "Multi-lane swing 6 seater", size: "L 30' / W 5' / H 9'", page: 29, category: PG, sub: "swings", product: "multi-seat-swings", picture: true },
  { code: "SR-SW-63", name: "2 in 1 swing", size: "L 16' / W 6' / H 9'", page: 29, category: PG, sub: "swings", product: "multi-seat-swings", picture: true },
  { code: "SR-SW-69", name: "Family swing", size: "L 5' / W 6' / H 7'", page: 30, category: PG, sub: "swings", product: "multi-seat-swings", picture: true },

  // ------------------------------------------------------ Merry-go-rounds, pages 31 to 33
  { code: "SR-MGR-71", name: "Star thrill", size: "DIA 5 / H 4", page: 31, category: PG, sub: "merry-go-rounds", product: "star-merry-go-round", picture: true },
  { code: "SR-MGR-73", name: "Standing platform", size: "DIA 5 / H 4", page: 31, category: PG, sub: "merry-go-rounds", product: "standing-merry-go-round", picture: true },
  { code: "SR-MGR-74", name: "Horse merry-go-round", printed: "Horse MGR", size: "DIA 5 / H 4", page: 32, category: PG, sub: "merry-go-rounds", product: "horse-merry-go-round", picture: true },
  { code: "SR-MGR-77", name: "Duck merry-go-round", printed: "Duck MGR", size: "DIA 5 / H 4", page: 32, category: PG, sub: "merry-go-rounds", product: "duck-merry-go-round", picture: true },
  { code: "SR-MGR-75", name: "6 seater rotary thrill", size: "DIA 7 / H 4", page: 32, category: PG, sub: "merry-go-rounds", product: "rotary-chair-merry-go-round", picture: true },
  { code: "SR-MGR-76", name: "4 seater rotary thrill", size: "DIA 5 / H 4", page: 32, category: PG, sub: "merry-go-rounds", product: "rotary-chair-merry-go-round", picture: true },
  { code: "SR-MGR-70", name: "FRP platform merry-go-round", printed: "FRP Platform MGR", size: "DIA 5 / H 4", page: 31, category: PG, sub: "merry-go-rounds", product: "platform-merry-go-rounds", picture: true },
  { code: "SR-MGR-72", name: "Standard merry-go-round", printed: "Standard MGR", size: "DIA 4 / H 4", page: 31, category: PG, sub: "merry-go-rounds", product: "platform-merry-go-rounds", picture: true },
  { code: "SR-MGR-78", name: "Circular merry-go-round", printed: "Circular MGR", size: "DIA 5 / Ht 4", page: 33, category: PG, sub: "merry-go-rounds", product: "platform-merry-go-rounds", picture: true },
  { code: "SR-MGR-79", name: "Twister merry-go-round", printed: "Twister MGR", size: "DIA 5 / Ht 4", page: 33, category: PG, sub: "merry-go-rounds", product: "platform-merry-go-rounds", picture: true },
  { code: "SR-MGR-80", name: "6 seater merry-go-round", printed: "SR-6 Seater MGR - 80", size: "DIA 6 / Ht 4", page: 33, category: PG, sub: "merry-go-rounds", product: "platform-merry-go-rounds", picture: true },
  // The picture shows children and may be a stock photograph, so it is not published.
  { code: "SR-MGR-81", name: "Saucer", size: "DIA 5 / Ht 4", page: 33, category: PG, sub: "merry-go-rounds", product: "platform-merry-go-rounds" },
  { code: "SR-MGR-82", name: "6 seater rotator", size: "DIA 5 / Ht 4'", page: 33, category: PG, sub: "merry-go-rounds", product: "platform-merry-go-rounds", picture: true },

  // ---------------------------------------------- See-saws and rockers, pages 34 and 35
  { code: "SR-SS-87", name: "See saw single", printed: "Sea Saw Single", size: "L 8' / W 2' / H 2'", page: 34, category: PG, sub: "see-saws-and-rockers", product: "two-seater-see-saw", picture: true },
  { code: "SR-SS-84", name: "Multi seater see saw", size: "L 10' / W 2' / H 2'", page: 34, category: PG, sub: "see-saws-and-rockers", product: "multi-seater-see-saw", picture: true },
  { code: "SR-SS-85", name: "See saw double", printed: "Sea Saw Double", size: "L 8' / W 5' / H 2'", page: 34, category: PG, sub: "see-saws-and-rockers", product: "double-see-saw", picture: true },
  { code: "SR-SS-91", name: "2 seater rocking boat", size: "L 4' / W 1.5' / H 2'", page: 35, category: PG, sub: "see-saws-and-rockers", product: "rocking-boat", picture: true },
  { code: "SR-SS-92", name: "Boat shape", size: "L 4' / W 2' / H 2'", page: 35, category: PG, sub: "see-saws-and-rockers", product: "rocking-boat", picture: true },
  { code: "SR-SS-83", name: "Multi seater spring", size: "L 8' / W 2' / H 2'", page: 34, category: PG, sub: "see-saws-and-rockers", product: "spring-riders-and-rockers", picture: true },
  { code: "SR-SS-86", name: "Cradle see saw", printed: "Cradle Sea Saw", size: "L 8' / W 2' / H 2'", page: 34, category: PG, sub: "see-saws-and-rockers", product: "spring-riders-and-rockers", picture: true },
  { code: "SR-SS-88", name: "Rocking duck", size: "L 4' / W 2' / H 2'", page: 35, category: PG, sub: "see-saws-and-rockers", product: "spring-riders-and-rockers", picture: true },
  { code: "SR-SS-89", name: "Horse double", size: "L 5' / W 2' / H 2'", page: 35, category: PG, sub: "see-saws-and-rockers", product: "spring-riders-and-rockers", picture: true },
  { code: "SR-SS-90", name: "Duck spring rider", size: "L 2.5' / W 1.5' / H 2.5'", page: 35, category: PG, sub: "see-saws-and-rockers", product: "spring-riders-and-rockers", picture: true },

  // ------------------------------------------------- Climbers and thrillers, pages 39 to 43
  { code: "LK-CL-115", name: "Rainbow", size: "L 12' / W 2' / H 5'", page: 39, category: PG, sub: "climbers", product: "rainbow-climber", picture: true },
  { code: "SR-CL-117", name: "Spider climber", size: "L 10' / W 8' / H 8'", page: 40, category: PG, sub: "climbers", product: "spider-climber", picture: true },
  { code: "SR-CL-120", name: "ABC climber", size: "L 15' / W 6' / H 5'", page: 41, category: PG, sub: "climbers", product: "abc-climber", picture: true },
  // No name is printed for this model; the picture shows a climbing wall.
  { code: "SR-CL-113", name: "Climbing wall", printed: "(no name printed)", size: "L 4' / W 6' / H 20'", page: 39, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-114", name: "Rock net climber", size: "L 5' / W 5' / H 7'", page: 39, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-116", name: "Skipden", size: "DIA 10 / H 6", page: 40, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-118", name: "Snake router", size: "L 12' / W 2' / H 6'", page: 40, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-119", name: "Semi crystal", size: "L 8' / W 8' / H 5'", page: 40, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-121", name: "'n' climber", size: "L 5' / W 2' / H 8'", page: 41, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-122", name: "Walking cylinder", size: "L 4' / W 2' / H 7'", page: 41, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-123", name: "Loop ring", size: "L 10' / W 2' / H 8'", page: 41, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-124", name: "Semisildo", size: "L 25' / W 2.5' / H 7'", page: 42, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-125", name: "Multi activity climber", size: "L 15' / W 12' / H 8'", page: 42, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-126", name: "Burma bridge", size: "L 10' / W 2.5' / H 4'", page: 43, category: PG, sub: "climbers", product: "activity-climbers", picture: true, site: true },
  { code: "SR-CL-127", name: "Spring vehicle", size: "L 12' / W 10' / H 6'", page: 43, category: PG, sub: "climbers", product: "activity-climbers", picture: true },
  { code: "SR-CL-128", name: "Cube adventure", size: "L 20' / W 10' / H 8'", page: 43, category: PG, sub: "climbers", product: "activity-climbers", picture: true },

  // --------------------------------------------------------- Green gym, pages 51 to 55
  { code: "SR-166", name: "Air walker double", page: 51, category: GYM, sub: "walkers-and-trainers", product: "double-air-walker", picture: true },
  { code: "SR-167", name: "Air walker", printed: "74Air Walker", page: 51, category: GYM, sub: "walkers-and-trainers", product: "air-walker", picture: true },
  { code: "SR-175", name: "Cross trainer", page: 52, category: GYM, sub: "walkers-and-trainers", product: "cross-trainer", picture: true },
  { code: "SR-171", name: "Sky walker", page: 51, category: GYM, sub: "walkers-and-trainers", product: "outdoor-cardio-stations", picture: true },
  { code: "SR-173", name: "Roller tread mill", page: 52, category: GYM, sub: "walkers-and-trainers", product: "outdoor-cardio-stations", picture: true },
  { code: "SR-182", name: "Exo cycle", page: 53, category: GYM, sub: "walkers-and-trainers", product: "outdoor-cardio-stations", picture: true },
  { code: "SR-174", name: "Standing triple twister", page: 52, category: GYM, sub: "strength-and-mobility", product: "triple-twister", picture: true },
  // The page shows this model in a photograph of people exercising that may be a stock image, so it is not published.
  { code: "SR-187", name: "Hip twister 2 in 1", page: 54, category: GYM, sub: "strength-and-mobility", product: "triple-twister" },
  { code: "SR-180", name: "Surfing board double", page: 53, category: GYM, sub: "strength-and-mobility", product: "surf-board", picture: true },
  { code: "SR-170", name: "Back shaper rower", page: 51, category: GYM, sub: "strength-and-mobility", product: "rower", picture: true },
  { code: "SR-168", name: "Fun rider", page: 51, category: GYM, sub: "strength-and-mobility", product: "rider", picture: true },
  { code: "SR-169", name: "Shoulder wheel", page: 51, category: GYM, sub: "strength-and-mobility", product: "shoulder-and-tai-chi-wheels", picture: true },
  { code: "SR-172", name: "Tai chi wheel", page: 52, category: GYM, sub: "strength-and-mobility", product: "shoulder-and-tai-chi-wheels", picture: true },
  { code: "SR-178", name: "Leg extension", page: 53, category: GYM, sub: "strength-and-mobility", product: "press-stations", picture: true },
  { code: "SR-183", name: "Chest press double", page: 54, category: GYM, sub: "strength-and-mobility", product: "press-stations", picture: true },
  { code: "SR-184", name: "Shoulder press double", page: 54, category: GYM, sub: "strength-and-mobility", product: "press-stations", picture: true, site: true },
  { code: "SR-185", name: "Chest press single", page: 54, category: GYM, sub: "strength-and-mobility", product: "press-stations", picture: true },
  { code: "SR-186", name: "Shoulder press single", page: 54, category: GYM, sub: "strength-and-mobility", product: "press-stations", picture: true },
  // Same as SR-187: the picture is not published.
  { code: "SR-188", name: "Leg press", page: 54, category: GYM, sub: "strength-and-mobility", product: "press-stations" },
  { code: "SR-176", name: "Push-up bar", page: 52, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true },
  { code: "SR-177", name: "ABS board", page: 52, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true },
  { code: "SR-179", name: "Pommel horse", page: 53, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true },
  { code: "SR-CL-181", name: "Warm up bar", page: 53, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true },
  { code: "SR-189", name: "Uneven bar", page: 55, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true },
  { code: "SR-190", name: "Leg lift post", page: 55, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true },
  { code: "SR-191", name: "Pull up station", page: 55, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true },
  { code: "SR-192", name: "Horizontal bar", page: 55, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true },
  { code: "SR-193", name: "Double bar", page: 55, category: GYM, sub: "strength-and-mobility", product: "bars-and-body-weight-stations", picture: true, site: true },

  // ------------------------------------------------------ Garden benches, pages 45 to 47
  { code: "SR-GB-139", name: "CI bench standard", size: "L 5' / W 2.5' / H 2.5'", page: 45, category: PF, sub: "benches", product: "cast-iron-bench", picture: true },
  { code: "SR-GB-142", name: "CI bench economy", size: "L 5' / W 2.5' / H 2.5'", page: 45, category: PF, sub: "benches", product: "cast-iron-bench", picture: true },
  { code: "SR-GB-151", name: "Victoria bench", size: "L 5' / W 2.5' / H 2.5'", page: 47, category: PF, sub: "benches", product: "cast-iron-bench", picture: true },
  { code: "SR-GB-143", name: "FRP strip CI bench", size: "L 5' / W 2.5' / H 2.5'", page: 46, category: PF, sub: "benches", product: "frp-strip-cast-iron-bench", picture: true },
  { code: "SR-GB-149", name: "4 seater FRP bench", size: "L 5' / W 2.5' / H 2.5'", page: 47, category: PF, sub: "benches", product: "frp-garden-bench", picture: true },
  { code: "SR-GB-152", name: "FRP plain bench", size: "L 4' / W 2' / H 2.5'", page: 47, category: PF, sub: "benches", product: "frp-garden-bench", picture: true },
  { code: "SR-GB-138", name: "Heavy MS bench", size: "L 5' / W 2.5' / H 2.5'", page: 45, category: PF, sub: "benches", product: "slatted-park-benches", picture: true },
  { code: "SR-GB-140", name: "Sleek bench", size: "L 5' / W 1.5' / H 1.5'", page: 45, category: PF, sub: "benches", product: "slatted-park-benches", picture: true },
  { code: "SR-GB-141", name: "Royal bench", size: "L 5' / W 2.5' / H 2.5'", page: 45, category: PF, sub: "benches", product: "slatted-park-benches", picture: true },
  { code: "SR-GB-144", name: "Perforated bench", size: "L 4' / W 2' / H 2.5'", page: 46, category: PF, sub: "benches", product: "slatted-park-benches", picture: true },
  { code: "SR-GB-148", name: "MS deluxe bench", size: "L 4' / W 2' / H 2.5'", page: 47, category: PF, sub: "benches", product: "slatted-park-benches", picture: true },
  { code: "SR-GB-150", name: "Standard bench", size: "L 6' / W 2' / H 2.5'", page: 47, category: PF, sub: "benches", product: "slatted-park-benches", picture: true },
  { code: "SR-GB-145", name: "Picnic bench", size: "L 7' / W 5' / H 2.5'", page: 46, category: PF, sub: "benches", product: "picnic-and-desk-benches", picture: true },
  { code: "SR-GB-146", name: "Work bench", size: "L 4' / W 2' / H 2.5'", page: 46, category: PF, sub: "benches", product: "picnic-and-desk-benches", picture: true },
  { code: "SR-SB-147", name: "Desk bench", size: "L 3' / W 3' / H 2.5'", page: 46, category: PF, sub: "benches", product: "picnic-and-desk-benches", picture: true },

  // ------------------------------------------------------------- Dust bins, page 44
  { code: "SR-DB-129", name: "Ice cream cone", printed: "Icecream Cone", size: "H 3'", page: 44, category: PF, sub: "dustbins", product: "park-dustbins", picture: true },
  { code: "SR-DB-130", name: "Monkey", size: "H 3.25'", page: 44, category: PF, sub: "dustbins", product: "park-dustbins", picture: true },
  { code: "SR-DB-131", name: "FRP rabbit", size: "H 4'", page: 44, category: PF, sub: "dustbins", product: "park-dustbins", picture: true },
  { code: "SR-DB-133", name: "FRP jumbo", size: "H 2'", page: 44, category: PF, sub: "dustbins", product: "park-dustbins", picture: true },
  { code: "SR-DB-134", name: "FRP jr. penguin", size: "H 2.5'", page: 44, category: PF, sub: "dustbins", product: "park-dustbins", picture: true },
  { code: "SR-DB-135", name: "FRP jr. rabbit", size: "H 2.5'", page: 44, category: PF, sub: "dustbins", product: "park-dustbins", picture: true },
  { code: "SR-DB-136", name: "Hanging bin small", size: "H 2.5 x 2'", page: 44, category: PF, sub: "dustbins", product: "park-dustbins", picture: true },
  // The printed size (H 29.5 x 2') cannot be right for a dustbin, so it is withheld until confirmed.
  { code: "SR-DB-137", name: "Pencil", page: 44, category: PF, sub: "dustbins", product: "park-dustbins", picture: true },

  // ---------------------------------------------------------------- Gazebos, page 50
  { code: "SR-163", name: "Gazebo", size: "10' x 10' x 12'", page: 50, category: PF, sub: "gazebos", product: "gazebos", picture: true },
  { code: "SR-164", name: "Square gazebo", size: "10 x 10 x 12 HT", page: 50, category: PF, sub: "gazebos", product: "gazebos", picture: true },
  { code: "SR-165", name: "Hexa gazebo", size: "DIA 12' / H 12", page: 50, category: PF, sub: "gazebos", product: "gazebos", picture: true },

  // ------------------------------------------- FRP cabins, urinals and toilets, pages 48 and 49
  { code: "SR-UR-153", name: "Multi-urinal", size: "L 15 / W 4 / H 7", page: 48, category: PF, sub: "toilets-and-cabins", product: "frp-cabins-and-urinals", picture: true, site: true },
  { code: "SR-CB-154", name: "FRP cabin", size: "4 x 6 x 7 HT", page: 48, category: PF, sub: "toilets-and-cabins", product: "frp-cabins-and-urinals", picture: true },
  { code: "SR-UR-155", name: "FRP single urinal", size: "4' x 4' x 7'", page: 48, category: PF, sub: "toilets-and-cabins", product: "frp-cabins-and-urinals", picture: true },
  { code: "SR-UR-156", name: "FRP double urinal", size: "L 5 / W 4 / H 7", page: 48, category: PF, sub: "toilets-and-cabins", product: "frp-cabins-and-urinals", picture: true },
  { code: "SR-UR-157", name: "Single urinal (HE)", size: "L 3.5 / W 3.5 / H 7", page: 48, category: PF, sub: "toilets-and-cabins", product: "frp-cabins-and-urinals", picture: true },
  { code: "SR-UR-158", name: "Single urinal (SHE)", size: "L 3.5 / W 3.5 / H 7", page: 48, category: PF, sub: "toilets-and-cabins", product: "frp-cabins-and-urinals", picture: true },
  { code: "SR-MT-159", name: "4 seater mobile toilet van", page: 49, category: PF, sub: "toilets-and-cabins", product: "mobile-toilet-vans", picture: true, site: true },
  { code: "SR-MT-160", name: "6 seater mobile toilet van", printed: "6 Seater MTV", page: 49, category: PF, sub: "toilets-and-cabins", product: "mobile-toilet-vans", picture: true, site: true },
  { code: "SR-MT-161", name: "8 seater mobile toilet van", page: 49, category: PF, sub: "toilets-and-cabins", product: "mobile-toilet-vans", picture: true, site: true },
  { code: "SR-MT-162", name: "10 seater mobile toilet van", page: 49, category: PF, sub: "toilets-and-cabins", product: "mobile-toilet-vans", picture: true, site: true },
];

/** The key a model is stored under: its code, or its id when no code is printed. */
export function modelKey(m: CatalogueModel) {
  return m.code ?? m.id ?? m.name;
}

/** File name of the model's picture, without the extension: the code, then the name. */
export function modelFile(m: CatalogueModel) {
  const name = m.name
    .toLowerCase()
    .replace(/(\d)\s*'/g, "$1-ft-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return m.code ? `${m.code.toLowerCase()}-${name}` : name;
}

/** Text alternative for the picture: the model code and name, and whether it is a site photograph. */
export function modelAlt(m: CatalogueModel) {
  const label = m.code ? `Model ${m.code}, ${m.name}` : m.name;
  return m.site ? `${label}, installed on site` : label;
}

export function modelImage(m: CatalogueModel): ImageAsset | undefined {
  return m.picture ? catalogueImages[modelKey(m)] : undefined;
}

export function modelsIn(category: string, sub: string) {
  return catalogueModels.filter((m) => m.category === category && m.sub === sub);
}

export function modelsFor(product: string) {
  return catalogueModels.filter((m) => m.product === product);
}

/** Pictures of a product's catalogue models, in catalogue order. */
export function modelImagesFor(product: string): ImageAsset[] {
  return modelsFor(product)
    .map(modelImage)
    .filter((img): img is ImageAsset => Boolean(img));
}

/** How the printed sizes read, shown under every list of catalogue models. */
export const catalogueSizeNote =
  "Codes and sizes are copied from our printed catalogue: L is length, W width, H or Ht height and DIA diameter, and ' means feet. Where the catalogue prints a size as the safe play area, it is the space to keep clear around the equipment. The catalogue gives its sizes as approximate and notes that colours and cartoon designs can be changed, so your quotation confirms the final sizes and colours.";

/** A product's catalogue models as specification rows: the model name, then its code and printed size. */
export function modelSpecs(product: string): { label: string; value: string }[] {
  return modelsFor(product).map((m) => ({
    label: m.name,
    value: [m.code ?? "No code printed", m.size ?? (m.code ? undefined : "no size printed")].filter(Boolean).join(", "),
  }));
}

/** Rows for a table of models: code, name and printed size. */
export function modelRows(models: CatalogueModel[]): string[][] {
  return models.map((m) => [m.code ?? "Not printed", m.name, m.size ?? "Not printed"]);
}
