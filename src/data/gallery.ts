/**
 * Project gallery: photographs from L. K. Equipment's own product listings, its
 * "Original pics at site" page and the site photographs in its printed
 * catalogue. Captions describe the equipment only; client names and locations
 * are not shown because they were not published.
 */
import { catalogueModels, modelImage, type CatalogueModel } from "./catalogue-models.ts";
import { imageSets, type ImageAsset } from "./images.generated.ts";

export type GalleryFilter = "water-parks" | "playgrounds" | "outdoor-gyms" | "park-furniture";

export type GalleryItem = { image: ImageAsset; filter: GalleryFilter; productSlug?: string };

export const galleryFilters: { value: GalleryFilter; label: string }[] = [
  { value: "water-parks", label: "Water parks" },
  { value: "playgrounds", label: "Playgrounds" },
  { value: "outdoor-gyms", label: "Outdoor gyms" },
  { value: "park-furniture", label: "Park furniture and amenities" },
];

function pick(set: string, indexes: number[], filter: GalleryFilter, productSlug?: string): GalleryItem[] {
  const images = imageSets[set] ?? [];
  return indexes.filter((i) => images[i]).map((i) => ({ image: images[i], filter, productSlug: productSlug ?? undefined }));
}

function all(set: string, filter: GalleryFilter): GalleryItem[] {
  return (imageSets[set] ?? []).map((image) => ({ image, filter }));
}

/** Site photographs from the printed catalogue (not its cut-out product pictures) in one range. */
function catalogueSite(category: CatalogueModel["category"], filter: GalleryFilter): GalleryItem[] {
  return catalogueModels.flatMap((m) => {
    const image = m.site && m.category === category ? modelImage(m) : undefined;
    return image ? [{ image, filter, productSlug: m.product }] : [];
  });
}

export const galleryItems: GalleryItem[] = [
  ...pick("multilane-racer-slide", [0, 1], "water-parks", "multilane-racer-slide"),
  ...pick("aqua-multiplay-station", [0, 2, 3], "water-parks", "aqua-multiplay-station"),
  ...pick("kids-water-play-setup", [0, 1], "water-parks", "kids-water-play-setup"),
  ...pick("pendulum-slide", [0, 1], "water-parks", "pendulum-slide"),
  ...pick("spiral-tube-slide", [0], "water-parks", "spiral-tube-slide"),
  ...pick("slide-tower", [0], "water-parks", "slide-tower"),
  ...pick("mini-water-park", [0], "water-parks", "mini-water-park"),
  ...pick("rain-dance-setup", [0, 2], "water-parks", "rain-dance-setup"),
  ...all("gallery-water-parks", "water-parks"),
  ...all("gallery-playgrounds", "playgrounds"),
  ...pick("frp-multiplay-station", [0, 1, 2], "playgrounds", "frp-multiplay-station"),
  ...pick("children-park-multiplay-station", [0, 3], "playgrounds", "children-park-multiplay-station"),
  ...pick("lldpe-multiplay-station", [0, 1], "playgrounds", "lldpe-multiplay-station"),
  ...pick("arch-swing", [0], "playgrounds", "arch-swing"),
  ...pick("abc-climber", [0], "playgrounds", "abc-climber"),
  ...catalogueSite("playground-equipment", "playgrounds"),
  ...pick("park-gym-setup", [0, 1, 3], "outdoor-gyms", "park-gym-setup"),
  ...pick("triple-twister", [2], "outdoor-gyms", "triple-twister"),
  ...pick("outdoor-gym-multi-station", [0], "outdoor-gyms", "outdoor-gym-multi-station"),
  ...pick("double-air-walker", [0], "outdoor-gyms", "double-air-walker"),
  ...catalogueSite("outdoor-gym-equipment", "outdoor-gyms"),
  ...pick("cast-iron-bench", [0, 2], "park-furniture", "cast-iron-bench"),
  ...pick("frp-strip-cast-iron-bench", [1, 2], "park-furniture", "frp-strip-cast-iron-bench"),
  ...catalogueSite("park-furniture", "park-furniture"),
];

/** Design renders prepared by the L. K. Equipment design team. */
export const designRenders: ImageAsset[] = [
  ...(imageSets["turnkey-water-park"] ?? []).slice(0, 5),
  ...(imageSets["rain-dance-setup"] ?? []).slice(4, 5),
];
