"use client";

import { motion } from "framer-motion";
import { Clock, ExternalLink, MapPin, Phone, Star } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { locations, brand } from "@/lib/data";

function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function Locations() {
  return (
    <section id="locations" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-saffron">
              Find Us
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
              Outlets across Bengaluru
            </h2>
            <p className="mt-2 max-w-lg text-stone-600">
              Multiple neighbourhood stalls operate under the Bangarpet Chats name.
              Here are well-documented locations from Zomato, JustDial & Google Maps.
            </p>
          </div>
          <a
            href={brand.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-chilli hover:underline"
          >
            View on Google Maps
            <ExternalLink className="h-4 w-4" />
          </a>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
          {locations.map((loc) => (
            <StaggerItem key={loc.area}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              key={loc.area}
              className={`rounded-2xl border p-5 transition hover:shadow-md ${
                loc.featured
                  ? "border-chilli/30 bg-gradient-to-br from-amber-50 to-white ring-1 ring-chilli/20"
                  : "border-amber-900/10 bg-cream/50"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  {loc.featured && (
                    <span className="mb-1 inline-block text-[10px] font-bold uppercase tracking-wide text-chilli">
                      Featured
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold text-stone-900">
                    {loc.name ?? "Bangarpet Chats"}
                  </h3>
                  <p className="text-sm font-medium text-saffron">{loc.area}</p>
                </div>
                {loc.deliveryRating && (
                  <div className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-xs font-semibold text-stone-700 shadow-sm">
                    <Star className="h-3.5 w-3.5 fill-saffron text-saffron" />
                    {loc.deliveryRating}
                  </div>
                )}
              </div>

              <p className="mt-3 flex gap-2 text-sm text-stone-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-chilli" />
                {loc.address}
              </p>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-stone-500">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {loc.hours}
                </span>
                <span>{loc.cost}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={mapsLink(loc.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-chilli px-3 py-1.5 text-xs font-semibold text-white hover:bg-chilli-dark"
                >
                  Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
                {loc.phone && (
                  <a
                    href={`tel:${loc.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-chilli hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {loc.phone}
                  </a>
                )}
              </div>
            </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
