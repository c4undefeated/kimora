const VARIANTS = {
  blush: "from-blush via-blush-light to-cream-dark",
  gold: "from-gold/70 via-blush-light to-cream",
  clay: "from-clay via-blush to-blush-light",
  sage: "from-sage via-sage-light to-cream",
  charcoal: "from-charcoal via-clay-dark to-clay",
};

const ICONS = {
  bottle: (
    <path d="M9 2h6v3.2l1.6 2.4c.4.6.6 1.3.6 2V20a2 2 0 0 1-2 2H8.8a2 2 0 0 1-2-2V9.6c0-.7.2-1.4.6-2L9 5.2V2Z" />
  ),
  leaf: (
    <path d="M5 21c8-1 14-6 14-16C10 6 5 12 5 21Z" />
  ),
  drop: <path d="M12 2c4 5.5 6 9 6 12a6 6 0 1 1-12 0c0-3 2-6.5 6-12Z" />,
  flower: (
    <path d="M12 2a3 3 0 0 1 2.6 4.5A3 3 0 1 1 18 11a3 3 0 0 1-3 3 3 3 0 1 1-6 0 3 3 0 0 1-3-3 3 3 0 1 1 3.4-4.5A3 3 0 0 1 12 2Z" />
  ),
  sparkle: (
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" />
  ),
};

export default function PlaceholderImage({
  variant = "blush",
  icon = "bottle",
  label,
  sublabel,
  className = "",
  ratio = "aspect-[4/5]",
}) {
  const gradient = VARIANTS[variant] || VARIANTS.blush;
  const iconPath = ICONS[icon] || ICONS.bottle;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} ${ratio} ${className}`}
    >
      <div className="absolute inset-0 opacity-20 mix-blend-multiply [background-image:radial-gradient(circle_at_20%_20%,#000_1px,transparent_1px)] [background-size:14px_14px]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-charcoal/70 p-6 text-center">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-10 w-10 opacity-60"
        >
          {iconPath}
        </svg>
        {label && (
          <span className="font-display text-sm md:text-base italic leading-tight">
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-[11px] uppercase tracking-[0.2em] opacity-70">
            {sublabel}
          </span>
        )}
      </div>
      <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl" />
    </div>
  );
}
