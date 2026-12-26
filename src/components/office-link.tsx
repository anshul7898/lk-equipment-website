import { MapPinIcon } from "@/components/icons";
import { officeMapsHref } from "@/lib/site";

/**
 * Wraps any written form of the office address so a click opens it in Google Maps.
 * A block address gets a "View on Google Maps" line under it (styled by `hintClassName`);
 * with `inline`, for an address inside a sentence, only a pin is added.
 */
export function OfficeLink({ children, inline = false, hintClassName = "" }: { children: React.ReactNode; inline?: boolean; hintClassName?: string }) {
  return (
    <a href={officeMapsHref()} className={inline ? "link" : "group block"} target="_blank" rel="noopener noreferrer">
      {inline ? <MapPinIcon className="mr-1 inline-block h-4 w-4 align-[-0.125em]" /> : null}
      {children}
      {inline ? null : (
        <span className={`mt-2 flex items-center gap-2 font-semibold underline-offset-4 group-hover:underline ${hintClassName}`}>
          <MapPinIcon className="h-4 w-4 shrink-0" />
          View on Google Maps
        </span>
      )}
      <span className="sr-only"> (opens in {inline ? "Google Maps in " : ""}a new tab)</span>
    </a>
  );
}
