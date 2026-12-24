/**
 * Image loader for the static GitHub Pages build. Images are already sized and
 * compressed in /public, so it only adds the base path the site is served under.
 */
export default function imageLoader({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
