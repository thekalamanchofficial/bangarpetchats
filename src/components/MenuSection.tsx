"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { signatureDishes, menuCategories } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

function SpiceMeter({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Spice level ${level} of 4`}>
      {Array.from({ length: 4 }).map((_, i) => (
        <Flame
          key={i}
          className={`h-3.5 w-3.5 ${
            i < level ? "text-chilli fill-chilli/20" : "text-stone-300"
          }`}
        />
      ))}
    </div>
  );
}

export function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-24 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-saffron">
            Menu Highlights
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
            Chatpata favourites
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-stone-600">
            Prices vary by outlet (typically ₹25–₹50 per item). All items are
            vegetarian. Ask your server for today&apos;s specials.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {signatureDishes.map((dish) => (
            <StaggerItem key={dish.name}>
              <motion.article
                className="group h-full rounded-2xl border border-amber-900/10 bg-white p-5 shadow-sm"
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 40px rgba(28,25,23,0.08)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-stone-900 transition group-hover:text-chilli">
                    {dish.name}
                  </h3>
                  {dish.badge && (
                    <span className="shrink-0 rounded-full bg-saffron/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-chilli">
                      {dish.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {dish.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <SpiceMeter level={dish.spice} />
                  <span className="text-xs text-stone-400">Spice</span>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-14 rounded-3xl border border-amber-900/10 bg-white p-6 shadow-lg sm:p-8">
          <h3 className="font-display text-xl font-bold text-stone-900">
            Full menu categories
          </h3>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {menuCategories.map((cat) => (
              <div key={cat.title}>
                <h4 className="font-semibold text-chilli">{cat.title}</h4>
                <ul className="mt-3 space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-stone-600"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
