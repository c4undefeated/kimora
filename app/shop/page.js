import ShopGrid from "@/components/ShopGrid";
import { products } from "@/lib/products";

export const metadata = {
  title: "Shop | Piel De Kimora",
  description:
    "Browse the full Piel De Kimora collection — cleansers, serums, moisturizers, and more, crafted with clean, botanical ingredients.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 py-14">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
          The Full Collection
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-charcoal">
          Shop Piel De Kimora
        </h1>
        <p className="mt-4 text-charcoal-soft">
          Clean, effective formulas for cleansing, treating, and nourishing
          every skin type.
        </p>
      </div>

      <ShopGrid products={products} />
    </div>
  );
}
