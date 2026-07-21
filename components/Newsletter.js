"use client";

export default function Newsletter({
  variant = "light",
  title = "Join The Ritual",
  subtitle = "Sign up for 10% off your first order, early access to new drops, and skincare tips from our estheticians.",
}) {
  const isDark = variant === "dark";

  return (
    <div
      className={`rounded-3xl px-6 py-10 md:px-16 md:py-14 text-center ${
        isDark ? "bg-charcoal text-cream" : "bg-blush-light text-charcoal"
      }`}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
        Newsletter
      </p>
      <h3 className="font-display text-3xl md:text-4xl mb-3">{title}</h3>
      <p
        className={`max-w-xl mx-auto text-sm md:text-base mb-8 ${
          isDark ? "text-cream/70" : "text-charcoal-soft"
        }`}
      >
        {subtitle}
      </p>
      <form
        className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="email"
          required
          placeholder="you@example.com"
          className={`flex-1 rounded-full px-5 py-3 text-sm outline-none border ${
            isDark
              ? "bg-transparent border-cream/30 text-cream placeholder:text-cream/50 focus:border-gold"
              : "bg-cream border-charcoal/15 text-charcoal placeholder:text-charcoal-soft/60 focus:border-clay"
          }`}
        />
        <button
          type="submit"
          className="rounded-full px-6 py-3 text-sm uppercase tracking-[0.12em] bg-clay text-cream hover:bg-clay-dark transition-colors"
        >
          Subscribe
        </button>
      </form>
      <p className="text-[11px] mt-4 opacity-60">
        This is a placeholder form for demo purposes — no data is collected.
      </p>
    </div>
  );
}
