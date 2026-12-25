import { site } from "@/lib/site";

import { LazyFrame } from "./lazy-frame";

/**
 * Embedded Google map. It is left out of the Tab order: once focus enters the
 * cross-origin frame this page cannot show where it is, and the map's own
 * controls add a dozen stops. Keyboard users get the same map through the
 * "Open in Google Maps" link placed just before it; screen readers can still
 * read into the frame. The map loads only as the visitor nears it (see
 * LazyFrame), so it costs nothing to visitors who never scroll down to it.
 */
export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-[var(--radius-media)] border border-mist bg-spray shadow-[var(--shadow-card)]">
      <LazyFrame
        title="Map showing the L. K. Equipment office on Amravati Road, Nagpur"
        src={`https://www.google.com/maps?q=${encodeURIComponent(site.office.mapQuery)}&output=embed`}
        tabIndex={-1}
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[340px] w-full md:h-[420px]"
      />
    </div>
  );
}
