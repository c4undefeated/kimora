import PlaceholderImage from "@/components/PlaceholderImage";

export const metadata = {
  title: "Ingredients | Piel De Kimora",
  description:
    "Get to know the botanical actives behind every Piel De Kimora formula — what they do, and why we chose them.",
};

const INGREDIENTS = [
  {
    name: "French Pink Clay",
    variant: "blush",
    icon: "bottle",
    found: "Rose Clay Renewing Cleanser",
    text: "A mineral-rich clay that gently draws out impurities and excess oil without disrupting the skin barrier.",
  },
  {
    name: "Vitamin C (15%)",
    variant: "gold",
    icon: "drop",
    found: "Kimora Glow Vitamin C Serum",
    text: "A stabilized, brightening antioxidant that visibly evens skin tone and protects against environmental stress.",
  },
  {
    name: "Cacao & Shea Butter",
    variant: "clay",
    icon: "leaf",
    found: "Cacao Butter Comfort Cream",
    text: "Deeply emollient butters that lock in moisture for up to 24 hours, ideal for dry and sensitive skin.",
  },
  {
    name: "Hibiscus Extract",
    variant: "sage",
    icon: "flower",
    found: "Hibiscus Radiance Eye Cream",
    text: "Rich in natural AHAs, hibiscus gently exfoliates and firms the delicate eye area.",
  },
  {
    name: "Marula & Rosehip Oil",
    variant: "charcoal",
    icon: "drop",
    found: "Midnight Recovery Facial Oil",
    text: "Cold-pressed oils packed with essential fatty acids that restore the moisture barrier overnight.",
  },
  {
    name: "Turmeric Root",
    variant: "gold",
    icon: "sparkle",
    found: "Turmeric Glow Mask",
    text: "A traditional brightening botanical that visibly evens tone and calms the look of redness.",
  },
];

const AVOID = [
  "Parabens",
  "Sulfates (SLS/SLES)",
  "Phthalates",
  "Mineral Oil",
  "Synthetic Fragrance",
  "Formaldehyde",
];

export default function IngredientsPage() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-6 md:px-10 pt-14 pb-10 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
          Transparency First
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-charcoal">
          What&apos;s Really In Our Formulas
        </h1>
        <p className="mt-5 text-charcoal-soft leading-relaxed">
          We believe you deserve to know exactly what you&apos;re putting on
          your skin, and why. Here are the hero ingredients behind our
          bestsellers.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-10 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INGREDIENTS.map((ing) => (
            <div
              key={ing.name}
              className="bg-blush-light rounded-2xl overflow-hidden flex flex-col"
            >
              <PlaceholderImage
                variant={ing.variant}
                icon={ing.icon}
                label={ing.name}
                ratio="aspect-[16/9]"
              />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display text-xl text-charcoal mb-2">
                  {ing.name}
                </h3>
                <p className="text-sm text-charcoal-soft leading-relaxed flex-1">
                  {ing.text}
                </p>
                <p className="text-[11px] uppercase tracking-[0.1em] text-clay mt-4">
                  Found in: {ing.found}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-cream py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-10 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            Our Promise
          </p>
          <h2 className="font-display text-3xl md:text-4xl mb-8">
            What You&apos;ll Never Find In A Piel De Kimora Product
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {AVOID.map((item) => (
              <span
                key={item}
                className="border border-cream/25 rounded-full px-5 py-2 text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
