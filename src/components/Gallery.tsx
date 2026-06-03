"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryImages, type GalleryImage } from "@/lib/gallery";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const categories = [
  { id: "all", label: "All" },
  { id: "signature", label: "Bangarpet Signature" },
  { id: "street", label: "Street Food" },
  { id: "ambience", label: "Ambience" },
] as const;

function spanClass(span?: GalleryImage["span"]) {
  if (span === "tall") return "sm:row-span-2";
  if (span === "wide") return "sm:col-span-2";
  return "";
}

export function Gallery() {
  const [filter, setFilter] = useState<(typeof categories)[number]["id"]>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(() => {
    setLightbox((i) =>
      i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);
  const next = useCallback(() => {
    setLightbox((i) =>
      i === null ? null : (i + 1) % galleryImages.length
    );
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, prev, next]);

  const active = lightbox !== null ? galleryImages[lightbox] : null;

  return (
    <section id="gallery" className="scroll-mt-24 bg-stone-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-saffron-light">
            Gallery
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-5xl">
            A feast for the eyes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-stone-400">
            Authentic Bangarpet pani puri photography from{" "}
            <a
              href="https://www.oneteaspoonoflife.com/2020/11/bangarpet-pani-puri-recipe.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-200/90 underline-offset-2 hover:underline"
            >
              One Teaspoon Of Life
            </a>
            , paired with premium Indian street-food imagery.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-2" delay={0.1}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === cat.id
                  ? "bg-saffron text-stone-950 shadow-lg shadow-saffron/25"
                  : "border border-stone-700 text-stone-300 hover:border-saffron/50 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </Reveal>

        <Stagger className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[200px] sm:auto-rows-[220px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((img) => {
              const globalIndex = galleryImages.indexOf(img);
              return (
                <StaggerItem
                  key={img.src}
                  className={`group relative overflow-hidden rounded-2xl ${spanClass(img.span)}`}
                >
                  <motion.button
                    type="button"
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => setLightbox(globalIndex)}
                    className="relative h-full min-h-[200px] w-full cursor-zoom-in"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent opacity-80 transition group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                      <div className="text-left">
                        <p className="font-display text-sm font-semibold text-white sm:text-base">
                          {img.caption}
                        </p>
                        <p className="mt-0.5 text-[10px] text-stone-400 sm:text-xs">
                          {img.credit}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                        <Expand className="h-4 w-4 text-white" />
                      </span>
                    </div>
                  </motion.button>
                </StaggerItem>
              );
            })}
          </AnimatePresence>
        </Stagger>
      </div>

      <AnimatePresence>
        {active && lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/95 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              type="button"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              onClick={close}
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-6"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-6"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              className="relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/5] max-h-[85vh] w-full sm:aspect-[3/4]">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>
              <div className="border-t border-stone-800 bg-stone-900/90 px-5 py-4">
                <p className="font-display text-lg font-semibold text-white">
                  {active.caption}
                </p>
                <p className="mt-1 text-sm text-stone-400">
                  Photo: {active.credit}
                  {active.creditUrl && (
                    <>
                      {" "}
                      ·{" "}
                      <a
                        href={active.creditUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-300 hover:underline"
                      >
                        Source
                      </a>
                    </>
                  )}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
