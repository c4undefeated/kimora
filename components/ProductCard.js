import Link from "next/link";
import PlaceholderImage from "./PlaceholderImage";

export default function ProductCard({ product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative">
        <PlaceholderImage
          variant={product.variant}
          icon="bottle"
          label={product.name}
          sublabel={product.size}
          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-xl"
        />
        {product.bestseller && (
          <span className="absolute top-3 left-3 bg-gold text-charcoal text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full">
            Bestseller
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-[11px] uppercase tracking-[0.15em] text-clay">
          {product.category}
        </p>
        <h3 className="font-display text-lg mt-1 text-charcoal group-hover:text-clay transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-charcoal-soft mt-1">{product.tagline}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-charcoal font-medium">${product.price}</span>
          <span className="text-xs uppercase tracking-[0.1em] text-clay opacity-0 group-hover:opacity-100 transition-opacity">
            View Product →
          </span>
        </div>
      </div>
    </Link>
  );
}
