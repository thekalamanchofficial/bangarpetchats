"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { brand, stats } from "@/lib/data";
import { heroImage } from "@/lib/gallery";
import { FloatingOrb, fadeUp, staggerContainer } from "@/components/motion";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24">
      <FloatingOrb className="right-0 top-20 h-80 w-80 bg-saffron/25" />
      <FloatingOrb className="bottom-10 left-0 h-64 w-64 bg-chilli/15" delay={2} />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(233,123,0,0.08),_transparent_55%)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-saffron/30 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-chilli shadow-sm backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-saffron" />
            Bengaluru&apos;s street chaat icon
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display mt-6 text-4xl font-bold leading-[1.08] text-stone-900 sm:text-5xl lg:text-6xl"
          >
            Taste the legend of{" "}
            <span className="bg-gradient-to-r from-chilli via-chilli to-saffron bg-clip-text text-transparent">
              White Pani Puri
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600"
          >
            {brand.shortDescription} Born in {brand.originTown},{" "}
            {brand.originDistrict} — now on every corner of the city.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#order"
              className="group inline-flex items-center gap-2 rounded-full bg-chilli px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-chilli/30 transition hover:bg-chilli-dark"
            >
              Order Online
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/90 px-6 py-3 text-sm font-semibold text-stone-800 backdrop-blur-sm transition hover:border-chilli hover:text-chilli"
            >
              View Gallery
            </a>
            <a
              href="#locations"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/90 px-6 py-3 text-sm font-semibold text-stone-800 backdrop-blur-sm transition hover:border-chilli hover:text-chilli"
            >
              <MapPin className="h-4 w-4" />
              Find a Stall
            </a>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                className="rounded-2xl border border-amber-900/10 bg-white/80 p-3 shadow-sm backdrop-blur-sm"
              >
                <dt className="text-[10px] font-medium uppercase tracking-wide text-stone-500 sm:text-xs">
                  {stat.label}
                </dt>
                <dd className="font-display mt-1 text-lg font-bold text-stone-900 sm:text-xl">
                  {stat.value}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.94, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <div className="relative aspect-[4/5] max-h-[560px] overflow-hidden rounded-3xl border border-white/60 shadow-2xl shadow-chilli/20 ring-1 ring-amber-900/10 sm:mx-auto lg:max-w-none">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/10 to-transparent" />
            <motion.div
              className="absolute inset-x-0 bottom-0 p-6 sm:p-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                Clear pani. Bold spice.
              </p>
              <p className="mt-1 text-sm text-amber-100/90">
                Masala Puri · Nippat · Pani Puri
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["100% Veg", "Chatpata", "Evening favourite"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-amber-900/10 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md sm:block"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-xs text-stone-500">Featured outlet</p>
            <p className="font-semibold text-stone-900">Brookefield, Bengaluru</p>
          </motion.div>

          <motion.div
            className="absolute -right-2 top-8 hidden rounded-2xl bg-chilli px-4 py-2 text-white shadow-lg sm:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-[10px] uppercase tracking-wider text-amber-100">
              Since
            </p>
            <p className="font-display text-xl font-bold">1974</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="h-10 w-6 rounded-full border-2 border-stone-400/50 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-chilli" />
        </div>
      </motion.div>
    </section>
  );
}
