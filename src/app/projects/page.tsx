import Link from "next/link";

import { ClientShowcase } from "@/components/client-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { ArrowIcon } from "@/components/icons";
import { CtaBand, PageIntro } from "@/components/sections";
import { designRenders, galleryFilters, galleryItems } from "@/data/gallery";
import { galleryProps } from "@/lib/gallery-plan";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects: water park and playground installation photos",
  description:
    "Photos of FRP water slides, aqua play stations, multiplay systems, outdoor gyms and park benches by L. K. Equipment, Nagpur, with water park design renders.",
  path: "/projects",
  image: galleryItems[0]?.image,
});

/** Leading photos that load with the page; the tops of the other columns load with them. */
const PHOTOS_EAGER = 4;

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/projects", label: "Projects and gallery" }]}
        title="Projects and gallery"
        lead="Photographs of equipment made by L. K. Equipment. Choose a range to filter the photos, and select a photo to enlarge it."
        image={galleryItems[1]?.image}
      />

      <section className="container-page py-12 md:py-16" aria-labelledby="photos-heading">
        <h2 id="photos-heading" className="sr-only">
          Photographs
        </h2>
        <GalleryGrid items={galleryProps(galleryItems, PHOTOS_EAGER)} filters={galleryFilters} label="Project photos" eager={PHOTOS_EAGER} />
      </section>

      <section id="design-renders" className="scroll-mt-24 bg-spray" aria-labelledby="renders-heading">
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="renders-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
                Design renders
              </h2>
              <p className="reveal mt-4 max-w-[62ch] text-lg text-slate">
                Layouts and 3D renders prepared by our design team for water park projects. These are designs, not photographs of finished sites.
              </p>
            </div>
            <Link href="/videos#design-walkthroughs" className="group reveal inline-flex shrink-0 items-center gap-2 font-bold text-cyan-ink hover:underline">
              Watch the 3D walkthroughs
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8">
            <GalleryGrid items={galleryProps(designRenders.map((image) => ({ image, filter: "design" })), 0)} label="Design renders" />
          </div>
        </div>
      </section>

      <ClientShowcase />

      <CtaBand
        title="Planning a playground or a water park?"
        text="Tell us about the site and the people who will use it. We will suggest equipment, prepare a layout and send a quotation."
        primary={{ href: "/contact", label: "Start a project enquiry" }}
      />
    </>
  );
}
