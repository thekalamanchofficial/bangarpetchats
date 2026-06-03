"use client";

import { motion } from "framer-motion";
import { Bike, ShoppingBag } from "lucide-react";
import { orderPlatforms } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export function OrderSection() {
  return (
    <section
      id="order"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-chilli to-chilli-dark py-16 text-white sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,_rgba(245,166,35,0.4),_transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-200">
            Craving chaat?
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
            Order from your nearest stall
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-amber-100/90">
            Most outlets open in the afternoon and peak during evening hours.
            Order via Swiggy or Zomato for home delivery across Bengaluru.
          </p>
        </Reveal>

        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2">
          {orderPlatforms.map((platform, i) => (
            <StaggerItem key={platform.name}>
              <motion.a
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm"
                whileHover={{
                  scale: 1.02,
                  backgroundColor: "rgba(255,255,255,0.18)",
                }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                  {i === 0 ? (
                    <Bike className="h-6 w-6" />
                  ) : (
                    <ShoppingBag className="h-6 w-6" />
                  )}
                </div>
                <h3 className="font-display mt-4 text-xl font-bold">
                  {platform.name}
                </h3>
                <p className="mt-2 text-sm text-amber-100/80">
                  {platform.description}
                </p>
                <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-chilli transition group-hover:shadow-lg">
                  {platform.cta} →
                </span>
              </motion.a>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8 text-center">
          <p className="text-xs text-amber-200/70">
            Outlet availability & timings may vary. Check the app for your locality.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
