import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import { products } from "@/lib/products";

const STATS = [
  { value: "10,000+", label: "Happy Customers" },
  { value: "100%", label: "Cruelty-Free" },
  { value: "4.9★", label: "Average Rating" },
  { value: "0", label: "Parabens & Sulfates" },
];

const INGREDIENTS = [
  {
    icon: "flower",
    name: "Rose & Hibiscus",
    text: "Botanical extracts that soothe and brighten dull, tired skin.",
  },
  {
    icon: "drop",
    name: "Vitamin C Complex",
    text: "Stabilized actives that even tone and defend against daily stress.",
  },
  {
    icon: "leaf",
    name: "Rosehip & Marula Oil",
    text: "Cold-pressed oils that restore the skin barrier overnight.",
  },
  {
    icon: "sparkle",
    name: "French Clays",
    text: "Mineral-rich clays that purify pores without over-drying.",
  },
];

const ICON_PATHS = {
  flower: "M12 2a3 3 0 0 1 2.6 4.5A3 3 0 1 1 18 11a3 3 0 0 1-3 3 3 3 0 1 1-6 0 3 3 0 0 1-3-3 3 3 0 1 1 3.4-4.5A3 3 0 0 1 12 2Z",
  drop: "M12 2c4 5.5 6 9 6 12a6 6 0 1 1-12 0c0-3 2-6.5 6-12Z",
  leaf: "M5 21c8-1 14-6 14-16C10 6 5 12 5 21Z",
  sparkle: "M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z",
};

const TESTIMONIALS = [
  {
    name: "Amara O.",
    role: "Verified Buyer",
    quote:
      "My skin has never felt this balanced. The Glow Serum is a permanent fixture on my vanity now.",
  },
  {
    name: "Jasmine T.",
    role: "Verified Buyer",
    quote:
      "Piel De Kimora smells incredible and actually works. The Cacao Butter Cream is worth every penny.",
  },
  {
    name: "Denise R.",
    role: "Verified Buyer",
    quote:
      "Finally a clean brand that doesn't compromise on results. My redness has calmed down so much.",
  },
];

export default function Home() {
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 pt-12 md:pt-20 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
            Clean Botanical Skincare
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-charcoal">
            Skin care that
            <br />
            <span className="italic text-clay">honors your skin.</span>
          </h1>
          <p className="mt-6 text-base md:text-lg text-charcoal-soft max-w-md">
            Piel De Kimora blends nourishing botanicals with modern science
            to create rituals that restore radiance — for every skin tone,
            every skin story.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="bg-clay text-cream px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.12em] hover:bg-clay-dark transition-colors"
            >
              Shop Bestsellers
            </Link>
            <Link
              href="/about"
              className="border border-charcoal/20 text-charcoal px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.12em] hover:border-clay hover:text-clay transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>
        <div className="relative">
          <PlaceholderImage
            variant="blush"
            icon="flower"
            label="Piel De Kimora Hero Visual"
            sublabel="Replace with lifestyle photo"
            ratio="aspect-square"
            className="shadow-2xl"
          />
          <div className="hidden md:block absolute -bottom-6 -left-6 bg-cream border border-charcoal/10 rounded-2xl px-6 py-4 shadow-lg">
            <p className="font-display text-2xl text-clay">4.9 / 5</p>
            <p className="text-xs text-charcoal-soft uppercase tracking-[0.1em]">
              2,300+ reviews
            </p>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-blush-light">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl md:text-4xl text-clay-dark">
                {s.value}
              </p>
              <p className="text-xs md:text-sm uppercase tracking-[0.12em] text-charcoal-soft mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-clay mb-3">
              Fan Favorites
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal">
              Shop Our Bestsellers
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden md:block text-sm uppercase tracking-[0.12em] text-clay hover:text-clay-dark transition-colors"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {bestsellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <Link
          href="/shop"
          className="md:hidden mt-8 inline-block text-sm uppercase tracking-[0.12em] text-clay"
        >
          View All →
        </Link>
      </section>

      {/* Brand story teaser */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-10 grid md:grid-cols-2 gap-12 items-center">
        <PlaceholderImage
          variant="sage"
          icon="leaf"
          label="Founder & Studio Photo"
          sublabel="Replace with brand photography"
          ratio="aspect-[4/5]"
          className="order-2 md:order-1"
        />
        <div className="order-1 md:order-2">
          <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
            Our Story
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal leading-tight">
            Born from a lifelong love of skin — in every shade.
          </h2>
          <p className="mt-6 text-charcoal-soft leading-relaxed">
            Piel De Kimora started in a small kitchen with a single
            question: why did so few skincare lines celebrate the full
            range of skin tones and textures? Today, every formula is
            crafted in small batches, tested for real results, and never
            tested on animals.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-block text-sm uppercase tracking-[0.12em] text-clay hover:text-clay-dark transition-colors"
          >
            Read Our Full Story →
          </Link>
        </div>
      </section>

      {/* Ingredients highlight */}
      <section className="bg-charcoal text-cream py-20 mt-10">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
              What&apos;s Inside
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              Ingredients With A Purpose
            </h2>
            <p className="mt-4 text-cream/70">
              Every ingredient is chosen for what it does, not just how it
              sounds. No fillers, no shortcuts.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {INGREDIENTS.map((ing) => (
              <div key={ing.name} className="text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-cream/10 flex items-center justify-center mb-4">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-7 w-7 text-gold"
                  >
                    <path d={ICON_PATHS[ing.icon]} />
                  </svg>
                </div>
                <h3 className="font-display text-lg mb-2">{ing.name}</h3>
                <p className="text-sm text-cream/60 leading-relaxed">
                  {ing.text}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/ingredients"
              className="text-sm uppercase tracking-[0.12em] text-gold hover:text-cream transition-colors"
            >
              Explore All Ingredients →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
            Real Results
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal">
            Loved By Skin Of Every Kind
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-blush-light rounded-2xl p-8 flex flex-col"
            >
              <div className="flex gap-1 text-gold mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
                  </svg>
                ))}
              </div>
              <p className="text-charcoal-soft leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6">
                <p className="font-display text-charcoal">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.1em] text-charcoal-soft/70">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram-style gallery */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 pb-20">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-clay mb-3">
            @pieldekimora
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal">
            Follow The Ritual
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["blush", "gold", "clay", "sage"].map((variant, i) => (
            <PlaceholderImage
              key={i}
              variant={variant}
              icon="sparkle"
              label="Instagram Post"
              ratio="aspect-square"
            />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 pb-24">
        <Newsletter />
      </section>
    </>
  );
}
