import { ClientShowcase } from "@/components/client-section";
import { JsonLd } from "@/components/json-ld";
import { CtaBand, PageIntro } from "@/components/sections";
import { VideoFacade } from "@/components/video-facade";
import { YouTubeIcon } from "@/components/icons";
import { videoThumbnails } from "@/data/images.generated";
import { videos, type Video } from "@/data/videos";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Videos: water park designs and playground equipment",
  description:
    "Watch the L. K. Equipment company video, playground and outdoor gym equipment videos, and 3D walkthroughs of water park designs by our team in Nagpur.",
  path: "/videos",
  image: videoThumbnails[videos[0].id],
});

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function videoJsonLd(v: Video) {
  const thumb = videoThumbnails[v.id];
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    uploadDate: v.uploadDate,
    ...(thumb ? { thumbnailUrl: [absoluteUrl(thumb.src)] } : {}),
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    url: `https://www.youtube.com/watch?v=${v.id}`,
  };
}

function VideoItem({ video, large }: { video: Video; large?: boolean }) {
  return (
    <li className={large ? "grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center" : ""}>
      <VideoFacade
        id={video.id}
        title={video.title}
        thumbnail={videoThumbnails[video.id]}
        sizes={large ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        preload={large}
      />
      <div className={large ? "" : "mt-4"}>
        <h3 className={large ? "font-wide text-[1.6rem] leading-tight md:text-[2rem]" : "text-lg font-extrabold leading-snug"}>{video.title}</h3>
        <p className={`mt-2 text-slate ${large ? "text-lg" : ""}`}>{video.description}</p>
        <p className="mt-2 text-sm text-slate">
          Uploaded <time dateTime={video.uploadDate}>{formatDate(video.uploadDate)}</time>.{" "}
          <a href={`https://www.youtube.com/watch?v=${video.id}`} className="link" target="_blank" rel="noopener noreferrer">
            Watch on YouTube<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </li>
  );
}

export default function VideosPage() {
  const company = videos.filter((v) => v.kind === "company");
  const product = videos.filter((v) => v.kind === "product");
  const design = videos.filter((v) => v.kind === "design");

  return (
    <>
      <JsonLd data={videos.map(videoJsonLd)} />
      <PageIntro
        crumbs={[{ href: "/videos", label: "Videos" }]}
        title="Equipment and project videos"
        lead="Our company video, product videos and 3D walkthroughs of water park designs prepared by our team. Each video loads from YouTube when you press play."
      />

      <section className="container-page py-16 md:py-20" aria-labelledby="company-heading">
        <h2 id="company-heading" className="sr-only">
          Company video
        </h2>
        <ul>
          {company.map((v) => (
            <VideoItem key={v.id} video={v} large />
          ))}
        </ul>
      </section>

      <section className="border-t border-mist" aria-labelledby="product-heading">
        <div className="container-page py-16 md:py-20">
          <h2 id="product-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
            Product videos
          </h2>
          <ul className="reveal-group mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {product.map((v) => (
              <VideoItem key={v.id} video={v} />
            ))}
          </ul>
        </div>
      </section>

      <section id="design-walkthroughs" className="scroll-mt-24 bg-spray" aria-labelledby="design-heading">
        <div className="container-page py-16 md:py-20">
          <h2 id="design-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
            Water park design walkthroughs
          </h2>
          <p className="reveal mt-4 max-w-[62ch] text-lg text-slate">
            3D walkthroughs of water park designs prepared by our design team. They show designs, not recordings of finished parks.
          </p>
          <ul className="reveal-group mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {design.map((v) => (
              <VideoItem key={v.id} video={v} />
            ))}
          </ul>
          <p className="mt-12">
            <a href={site.social.youtube} className="btn btn-navy" target="_blank" rel="noopener noreferrer">
              <YouTubeIcon />
              More videos on our YouTube channel<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>

      <ClientShowcase />
      <CtaBand />
    </>
  );
}
