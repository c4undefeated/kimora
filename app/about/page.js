import PlaceholderImage from "@/components/PlaceholderImage";
import Newsletter from "@/components/Newsletter";

export const metadata = {
  title: "About | Piel De Kimora",
  description:
    "Learn the story behind Piel De Kimora — a clean, botanical skincare line founded on the belief that every skin tone deserves to glow.",
};

const VALUES = [
  {
    icon: "M5 21c8-1 14-6 14-16C10 6 5 12 5 21Z",
    title: "Clean Formulas",
    text: "No parabens, sulfates, phthalates, or mineral oil — ever. Just ingredients that earn their place.",
  },
  {
    icon: "M12 2a3 3 0 0 1 2.6 4.5A3 3 0 1 1 18 11a3 3 0 0 1-3 3 3 3 0 1 1-6 0 3 3 0 0 1-3-3 3 3 0 1 1 3.4-4.5A3 3 0 0 1 12 2Z",
    title: "Inclusive By Design",
    text: "Every product is tested across a wide range of skin tones and textures before it reaches shelves.",
  },
  {
    icon: "M12 2c4 5.5 6 9 6 12a6 6 0 1 1-12 0c0-3 2-6.5 6-12Z",
    title: "Cruelty-Free",
    text: "We never test on animals, and we partner only with suppliers who share that standard.",
  },
  {
    icon: "M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z",
    title: "Small-Batch Made",
    text: "Formulated and bottled in small runs to guarantee freshness and potency in every jar.",
  },
];

const TIMELINE = [
  {
    year: "2019",
    text: "Kimora starts hand-mixing balms in her kitchen after struggling to find products for her combination, melanin-rich skin.",
  },
  {
    year: "2021",
    text: "Piel De Kimora officially launches with three products and a waitlist of 500 people.",
  },
  {
    year: "2023",
    text: "The line expands to a full routine — cleansers, serums, moisturizers, and treatments — sold in over 200 boutiques.",
  },
  {
    year: "2026",
    text: "Piel De Kimora reaches 10,000+ customers worldwide, still made in small batches with the same original values.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 md:px-10 pt-14 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
            Our Story
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-charcoal leading-tight">
            Skincare made for every shade of skin.
          </h1>
          <p className="mt-6 text-charcoal-soft leading-relaxed">
            Piel De Kimora — Spanish for &ldquo;Kimora&apos;s Skin&rdquo; —
            began with a simple frustration: too many skincare lines
            treated inclusivity as an afterthought. We set out to build a
            brand where every formula is developed and tested for a full
            spectrum of skin tones, textures, and concerns from day one.
          </p>
          <p className="mt-4 text-charcoal-soft leading-relaxed">
            Today, our small team formulates every product in-house, in
            small batches, using botanical ingredients that are as gentle
            as they are effective.
          </p>
        </div>
        <PlaceholderImage
          variant="clay"
          icon="flower"
          label="Founder Portrait"
          sublabel="Replace with real photography"
          ratio="aspect-[4/5]"
        />
      </section>

      <section className="bg-blush-light py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
              What We Stand For
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-cream rounded-2xl p-6 text-center">
                <div className="mx-auto h-14 w-14 rounded-full bg-blush-light flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-clay">
                    <path d={v.icon} />
                  </svg>
                </div>
                <h3 className="font-display text-lg text-charcoal mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-charcoal-soft leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 md:px-10 py-20">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
            Our Journey
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal">
            From Kitchen Counter To Skincare Shelf
          </h2>
        </div>
        <div className="space-y-10">
          {TIMELINE.map((item, i) => (
            <div key={item.year} className="flex gap-6">
              <div className="flex flex-col items-center">
                <span className="font-display text-xl text-clay">
                  {item.year}
                </span>
                {i !== TIMELINE.length - 1 && (
                  <span className="w-px flex-1 bg-charcoal/10 mt-2" />
                )}
              </div>
              <p className="text-charcoal-soft leading-relaxed pb-2">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-10 pb-24">
        <Newsletter
          variant="dark"
          title="Be Part Of Our Story"
          subtitle="Get first access to new launches, behind-the-scenes formulation notes, and skincare rituals from our team."
        />
      </section>
    </div>
  );
}
