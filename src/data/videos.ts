/**
 * Public YouTube videos about L. K. Equipment.
 *
 * Titles here describe what each video's thumbnail shows; the original YouTube
 * titles are kept in `youtubeTitle`. Upload dates come from the channel feed or
 * the video page. Video w96cPXwZE3I has embedding disabled and rH-NpxkQAEY
 * (2013) shows product lines that are no longer offered, so both are left out.
 */
export type Video = {
  id: string;
  title: string;
  description: string;
  youtubeTitle: string;
  uploadDate: string;
  channel: string;
  kind: "company" | "design" | "product";
};

const LK_CHANNEL = "L.K Equipment Nagpur";

export const videos: Video[] = [
  {
    id: "8qJIGoeW3f8",
    title: "L. K. Equipment company video",
    description: "An introduction to L. K. Equipment, Nagpur, and its range of water park and playground equipment.",
    youtubeTitle: "corporate vdo ,LK EQUIPMENT",
    uploadDate: "2021-10-18",
    channel: LK_CHANNEL,
    kind: "company",
  },
  {
    id: "y8PcPgCLeVQ",
    title: "Outdoor green gym equipment",
    description: "A short video on L. K. Equipment's outdoor green gym equipment.",
    youtubeTitle: "Outdoor Green Gym Equipment | Available on IndiaMART",
    uploadDate: "2025-11-07",
    channel: "Lk Equipment",
    kind: "product",
  },
  {
    id: "V0dC3pTvA0M",
    title: "Playground equipment by L. K. Equipment",
    description: "An earlier video showing playground equipment by L. K. Equipment, Nagpur.",
    youtubeTitle: "Playground Equipment By L. K. Equipment, Nagpur",
    uploadDate: "2014-08-07",
    channel: "Business Video",
    kind: "product",
  },
  {
    id: "kDfNMZiXi7A",
    title: "Aqua play station design walkthrough",
    description: "A 3D walkthrough of an aqua play station design with slides and water features.",
    youtubeTitle: "WP video no 19",
    uploadDate: "2022-03-19",
    channel: LK_CHANNEL,
    kind: "design",
  },
  {
    id: "ZN9Hrn7kkk0",
    title: "Pool and multilane slide design walkthrough",
    description: "A 3D walkthrough of a pool with multilane slides.",
    youtubeTitle: "WP video no 18",
    uploadDate: "2021-04-05",
    channel: LK_CHANNEL,
    kind: "design",
  },
  {
    id: "3N2EXWjsWtQ",
    title: "Resort water park entrance design walkthrough",
    description: "A 3D walkthrough of the entrance and pools of a resort water park design.",
    youtubeTitle: "WP video no 17",
    uploadDate: "2021-04-03",
    channel: LK_CHANNEL,
    kind: "design",
  },
  {
    id: "ilaaXOgXlRU",
    title: "Water park entrance design walkthrough",
    description: "A 3D walkthrough of a water park entrance design.",
    youtubeTitle: "WP video no 15",
    uploadDate: "2021-01-20",
    channel: LK_CHANNEL,
    kind: "design",
  },
  {
    id: "cQRHaR1F_zM",
    title: "Splash pool and play structure design walkthrough",
    description: "A 3D walkthrough of a splash pool with a play structure and slides.",
    youtubeTitle: "WP video no 14",
    uploadDate: "2021-01-20",
    channel: LK_CHANNEL,
    kind: "design",
  },
  {
    id: "CGSHk5dIGCo",
    title: "Water park gate design walkthrough",
    description: "A 3D walkthrough of a water park entrance gate design.",
    youtubeTitle: "WP video no 13",
    uploadDate: "2021-01-20",
    channel: LK_CHANNEL,
    kind: "design",
  },
  {
    id: "MNvuow4tWYs",
    title: "Water park master layout walkthrough",
    description: "A 3D walkthrough of a complete water park layout seen from above.",
    youtubeTitle: "WP video no 12",
    uploadDate: "2020-12-24",
    channel: LK_CHANNEL,
    kind: "design",
  },
  {
    id: "m6HbOHXwTKk",
    title: "Aqua play station with spiral slide walkthrough",
    description: "A 3D walkthrough of an aqua play station with a spiral slide.",
    youtubeTitle: "WP video no 11",
    uploadDate: "2020-12-08",
    channel: LK_CHANNEL,
    kind: "design",
  },
  {
    id: "VRokw9_HKjw",
    title: "Site entrance design walkthrough",
    description: "A 3D walkthrough of a site entrance and approach design.",
    youtubeTitle: "WP video no 10",
    uploadDate: "2020-12-02",
    channel: LK_CHANNEL,
    kind: "design",
  },
];

export const featuredVideo = videos[0];
