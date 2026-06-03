"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/lib/data";
import { Reveal } from "@/components/motion";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-saffron">
            Contact
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-3 text-stone-600">
            Franchise, catering, feedback, or media — send us a message. Update
            the placeholders below with official chain details before launch.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-xl">
          <form
            className="space-y-4 rounded-2xl border border-amber-900/10 bg-cream/50 p-6 sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-stone-900 outline-none focus:border-chilli focus:ring-2 focus:ring-chilli/20"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-stone-900 outline-none focus:border-chilli focus:ring-2 focus:ring-chilli/20"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-stone-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="mt-1 w-full resize-none rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-stone-900 outline-none focus:border-chilli focus:ring-2 focus:ring-chilli/20"
                placeholder="Franchise enquiry, feedback, or catering request..."
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-chilli py-3 text-sm font-semibold text-white transition hover:bg-chilli-dark"
            >
              Send Message (demo)
            </button>
            <p className="text-center text-xs text-stone-400">
              Wire to Formspree, Resend, or Vercel serverless for production.
            </p>
          </form>

          <ul className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
            <li className="flex items-center gap-2 text-sm text-stone-600">
              <Mail className="h-4 w-4 text-chilli" />
              {contact.emailPlaceholder}
            </li>
            <li className="flex items-center gap-2 text-sm text-stone-600">
              <Phone className="h-4 w-4 text-chilli" />
              {contact.phonePlaceholder}
            </li>
            <li className="flex items-center gap-2 text-sm text-stone-600">
              <MessageCircle className="h-4 w-4 text-chilli" />
              WhatsApp (add number)
            </li>
          </ul>
          <p className="mt-4 text-center text-xs text-stone-400">{contact.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
