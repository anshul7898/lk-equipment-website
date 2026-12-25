"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { ImageAsset } from "@/data/images.generated";

import { ExpandIcon } from "./icons";
import { Lightbox } from "./lightbox";

export type ModelTile = {
  key: string;
  code?: string;
  name: string;
  size?: string;
  image: ImageAsset;
  /** The product page the model belongs to, when it has one. */
  href?: string;
  productName?: string;
};

/**
 * Pictures of the models in the printed catalogue, each with its code, name
 * and printed size always visible below it. Selecting a picture opens it in
 * the shared photo viewer.
 */
export function CatalogueModelGrid({ models, label }: { models: ModelTile[]; label: string }) {
  const [viewer, setViewer] = useState<number | null>(null);

  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {models.map((m, i) => (
          <li key={m.key} className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-mist bg-white">
            <button
              type="button"
              onClick={() => setViewer(i)}
              aria-label={`Enlarge: ${m.image.alt}`}
              className="card-zoom group relative block aspect-[4/3] w-full overflow-hidden bg-white"
            >
              <Image
                src={m.image.src}
                alt=""
                fill
                sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 47vw"
                className="object-contain p-2"
              />
              <span aria-hidden className="absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy/85 text-white">
                <ExpandIcon className="h-3.5 w-3.5" />
              </span>
            </button>
            <div className="flex flex-1 flex-col gap-0.5 border-t border-mist px-3 pb-3 pt-2.5">
              <p className="tabular text-sm font-bold text-slate wrap-anywhere">{m.code ?? "No code printed"}</p>
              <p className="font-bold leading-snug wrap-anywhere">{m.name}</p>
              {m.size ? <p className="tabular text-sm wrap-anywhere">{m.size}</p> : null}
              {m.href ? (
                <Link href={m.href} className="link mt-auto self-start pt-1.5 text-sm font-bold wrap-anywhere">
                  {m.productName ?? "See the product"}
                </Link>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      <Lightbox images={models.map((m) => m.image)} index={viewer} onChange={setViewer} label={label} />
    </div>
  );
}
