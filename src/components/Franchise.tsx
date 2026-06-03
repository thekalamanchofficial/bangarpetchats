"use client";

import { CheckCircle2, Store } from "lucide-react";
import { Reveal } from "@/components/motion";
import { franchisePitch } from "@/lib/data";

export function Franchise() {
  return (
    <section id="franchise" className="scroll-mt-24 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wider text-saffron">
              Partner With Us
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
              {franchisePitch.headline}
            </h2>
            <p className="mt-4 text-stone-600 leading-relaxed">
              {franchisePitch.note}
            </p>
            <ul className="mt-6 space-y-3">
              {franchisePitch.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-stone-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-saffron" />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-chilli px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-chilli-dark"
            >
              <Store className="h-4 w-4" />
              Enquire About Partnership
            </a>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-amber-900/10 bg-white p-8 shadow-lg">
            <h3 className="font-display text-xl font-bold text-stone-900">
              Why a unified website matters
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-stone-600">
              <li className="rounded-xl bg-amber-50 p-4">
                <strong className="text-stone-900">Brand trust</strong> — One
                professional home for your story, menu & locations instead of
                scattered listings.
              </li>
              <li className="rounded-xl bg-amber-50 p-4">
                <strong className="text-stone-900">SEO & discovery</strong> —
                Rank for &quot;Bangarpet chats near me&quot; and white pani puri
                searches across Bengaluru.
              </li>
              <li className="rounded-xl bg-amber-50 p-4">
                <strong className="text-stone-900">Franchise leads</strong> —
                Capture partnership enquiries with a single contact funnel.
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
