import Link from "next/link";

const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "Facebook", href: "#" },
];

const SHOP_LINKS = [
  { href: "/shop", label: "All Products" },
  { href: "/shop", label: "Cleansers" },
  { href: "/shop", label: "Serums" },
  { href: "/shop", label: "Moisturizers" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "Our Story" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/contact", label: "Contact" },
  { href: "/contact", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <span className="font-display text-2xl text-cream">Piel De Kimora</span>
          <p className="mt-4 text-sm leading-relaxed max-w-xs">
            Clean, botanical skincare crafted to restore radiance and
            confidence — for every skin story, every season.
          </p>
          <div className="flex gap-4 mt-6">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-xs uppercase tracking-[0.1em] border border-cream/25 rounded-full px-3 py-1.5 hover:border-gold hover:text-gold transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-cream text-sm uppercase tracking-[0.15em] mb-4">
            Shop
          </h4>
          <ul className="space-y-2 text-sm">
            {SHOP_LINKS.map((l, i) => (
              <li key={i}>
                <Link href={l.href} className="hover:text-gold transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-cream text-sm uppercase tracking-[0.15em] mb-4">
            Company
          </h4>
          <ul className="space-y-2 text-sm">
            {COMPANY_LINKS.map((l, i) => (
              <li key={i}>
                <Link href={l.href} className="hover:text-gold transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-cream text-sm uppercase tracking-[0.15em] mb-4">
            Contact
          </h4>
          <ul className="space-y-2 text-sm">
            <li>hello@pieldekimora.com</li>
            <li>+1 (555) 010-2024</li>
            <li>Los Angeles, CA</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>
            © {new Date().getFullYear()} Piel De Kimora. All rights reserved.
            Demo site — not a real store.
          </p>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
