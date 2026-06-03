"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionTemplate, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { brand } from "@/lib/data";

const navLinks = [
  { href: "#heritage", label: "Our Story" },
  { href: "#gallery", label: "Gallery" },
  { href: "#menu", label: "Menu" },
  { href: "#locations", label: "Locations" },
  { href: "#order", label: "Order" },
  { href: "#franchise", label: "Partner" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const headerBg = useMotionTemplate`rgba(255, 251, 245, ${scrolled ? 0.92 : 0.75})`;

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-amber-900/10 backdrop-blur-xl"
      style={{ backgroundColor: headerBg }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="group flex items-center gap-2">
          <motion.span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-saffron to-chilli text-sm font-bold text-white shadow-md"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
          >
            BC
          </motion.span>
          <span className="font-display text-lg font-semibold tracking-tight text-stone-900 transition group-hover:text-chilli">
            {brand.name}
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-stone-600 transition hover:text-chilli"
            >
              {link.label}
            </a>
          ))}
          <motion.a
            href="#order"
            className="rounded-full bg-chilli px-4 py-2 text-sm font-semibold text-white shadow-sm"
            whileHover={{ scale: 1.04, boxShadow: "0 8px 24px rgba(185,28,28,0.35)" }}
            whileTap={{ scale: 0.98 }}
          >
            Order Now
          </motion.a>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-stone-700 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <motion.nav
        className="overflow-hidden border-t border-amber-900/10 bg-cream lg:hidden"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <ul className="flex flex-col gap-3 px-4 py-4">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, x: -12 }}
              animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
              transition={{ delay: open ? i * 0.04 : 0 }}
            >
              <a
                href={link.href}
                className="block text-base font-medium text-stone-700"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </motion.li>
          ))}
          <li>
            <a
              href="#order"
              className="mt-2 block rounded-full bg-chilli py-3 text-center font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Order Now
            </a>
          </li>
        </ul>
      </motion.nav>
    </motion.header>
  );
}
