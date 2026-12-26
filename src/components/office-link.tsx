import { officeMapsHref } from "@/lib/site";

/** Wraps any written form of the office address so a click opens it in Google Maps. */
export function OfficeLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={officeMapsHref()} className={`underline-offset-4 hover:underline ${className}`} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in Google Maps in a new tab)</span>
    </a>
  );
}
