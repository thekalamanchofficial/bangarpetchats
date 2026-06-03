"use client";

import Image from "next/image";
import { heritage, brand } from "@/lib/data";
import { Reveal, Stagger, StaggerItem, ParallaxImage } from "@/components/motion";

export function Heritage() {
  return (
    <section id="heritage" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-saffron">
            Our Story
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
            {heritage.headline}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-5 lg:gap-12">
          <Reveal className="lg:col-span-3 space-y-5 text-stone-600 leading-relaxed" delay={0.05}>
            {heritage.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="text-xs text-stone-400 italic border-l-2 border-saffron/40 pl-3">
              {heritage.sourceNote}
            </p>
          </Reveal>

          <Stagger className="lg:col-span-2 space-y-4">
            <StaggerItem>
              <ParallaxImage className="relative mb-4 aspect-[4/5] overflow-hidden rounded-2xl shadow-xl ring-1 ring-amber-900/10">
                <Image
                  src="/gallery/bangarpet-pani-2.jpg"
                  alt="Bangarpet pani puri with toppings"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </ParallaxImage>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl bg-gradient-to-br from-chilli to-chilli-dark p-6 text-white shadow-lg">
                <p className="text-sm text-amber-100">Birthplace</p>
                <p className="font-display mt-1 text-2xl font-bold">
                  {brand.originTown}
                </p>
                <p className="mt-2 text-sm text-amber-100/90">
                  {brand.originDistrict} · {brand.distanceFromBengaluru} from
                  Bengaluru
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl border border-amber-900/10 bg-cream p-6">
                <p className="text-sm font-semibold text-chilli">
                  The white pani secret
                </p>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  Not green. Not tamarind-brown. Crystal-clear water that looks
                  mild — until the spice hits. Cumin, chilli, ginger, garlic &
                  lemon, steeped and strained to perfection.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl border border-amber-900/10 bg-amber-50 p-6">
                <p className="text-sm font-semibold text-stone-800">Did you know?</p>
                <p className="mt-2 text-sm text-stone-600">
                  Zomato lists 29+ &quot;Bangarpet Chats&quot; outlets in Bengaluru
                  alone — a testament to how far this chaat style has travelled.
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
