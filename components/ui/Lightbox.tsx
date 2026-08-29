"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useLockBody } from "@/components/ui/Reveal";

export default function Lightbox({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  useLockBody(active !== null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((i) => (i === null ? 0 : (i + 1) % images.length));
      }
      if (event.key === "ArrowLeft") {
        setActive((i) => (i === null ? 0 : (i - 1 + images.length) % images.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, images.length]);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index)}
            className="img-zoom group relative aspect-[4/3] overflow-hidden border border-ivory/10"
          >
            <Image src={src} alt={`${alt} ${index + 1}`} fill className="object-cover" sizes="50vw" />
            <span className="absolute inset-0 grid place-items-center bg-black/0 text-xs uppercase tracking-[0.2em] text-ivory opacity-0 transition group-hover:bg-black/35 group-hover:opacity-100">
              Открыть кадр
            </span>
          </button>
        ))}
      </div>

      {active !== null ? (
        <div
          className="modal-backdrop fixed inset-0 z-[85] flex items-center justify-center p-4"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <button
            type="button"
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-ivory/20 text-ivory"
            onClick={() => setActive(null)}
            aria-label="Закрыть"
          >
            <X />
          </button>
          <div
            className="animate-scale-in relative h-[78vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={images[active]}
              alt={alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
