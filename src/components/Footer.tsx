import { brand } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-amber-900/10 bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-cream">
              {brand.name}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-400">
              Karnataka&apos;s beloved chaat tradition — white pani puri, masala
              puri & more. Fresh, vegetarian, and irresistibly chatpata.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-saffron-light">
              Quick links
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ["Our Story", "#heritage"],
                ["Gallery", "#gallery"],
                ["Menu", "#menu"],
                ["Locations", "#locations"],
                ["Order Online", "#order"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-saffron-light">
              Order & find us
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={brand.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Swiggy
                </a>
              </li>
              <li>
                <a
                  href={brand.zomatoSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Zomato
                </a>
              </li>
              <li>
                <a
                  href={brand.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-stone-700 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {brand.name}. All rights reserved.</p>
          <p>
            Demo marketing site — customize branding & contacts before client
            handoff.
          </p>
        </div>
      </div>
    </footer>
  );
}
