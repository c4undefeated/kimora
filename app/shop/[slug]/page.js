import Link from "next/link";
import { notFound } from "next/navigation";
import PlaceholderImage from "@/components/PlaceholderImage";
import ProductCard from "@/components/ProductCard";
import AddToBag from "@/components/AddToBag";
import { products, getProductBySlug } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | Piel De Kimora`,
    description: product.tagline,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 4);
  const relatedFallback = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);
  const relatedProducts = related.length ? related : relatedFallback;

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 py-12">
      <nav className="text-xs uppercase tracking-[0.1em] text-charcoal-soft mb-8 flex gap-2">
        <Link href="/" className="hover:text-clay">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-clay">Shop</Link>
        <span>/</span>
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="grid grid-cols-4 gap-4 md:sticky md:top-28 self-start">
          <PlaceholderImage
            variant={product.variant}
            icon="bottle"
            label={product.name}
            sublabel={product.size}
            ratio="aspect-square"
            className="col-span-4"
          />
          {["leaf", "sparkle", "drop"].map((icon, i) => (
            <PlaceholderImage
              key={i}
              variant={product.variant}
              icon={icon}
              sublabel={`Detail ${i + 1}`}
              ratio="aspect-square"
              className="col-span-1"
            />
          ))}
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-clay mb-2">
            {product.category}
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-charcoal mb-3">
            {product.name}
          </h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-charcoal-soft">(128 reviews)</span>
          </div>
          <p className="text-2xl text-charcoal mb-4">${product.price}</p>
          <p className="text-charcoal-soft leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
            <div className="border border-charcoal/10 rounded-xl p-4">
              <p className="text-xs uppercase tracking-[0.1em] text-charcoal-soft mb-1">
                Size
              </p>
              <p className="text-charcoal">{product.size}</p>
            </div>
            <div className="border border-charcoal/10 rounded-xl p-4">
              <p className="text-xs uppercase tracking-[0.1em] text-charcoal-soft mb-1">
                Skin Type
              </p>
              <p className="text-charcoal">{product.skinType}</p>
            </div>
          </div>

          <AddToBag productName={product.name} />

          <div className="mt-10 border-t border-charcoal/10 pt-8">
            <h2 className="font-display text-xl text-charcoal mb-4">
              Key Ingredients
            </h2>
            <ul className="flex flex-wrap gap-2">
              {product.keyIngredients.map((ing) => (
                <li
                  key={ing}
                  className="text-xs uppercase tracking-[0.08em] bg-sage-light text-charcoal-soft px-4 py-2 rounded-full"
                >
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs text-charcoal-soft">
            <div className="border border-charcoal/10 rounded-xl py-4">
              Cruelty-Free
            </div>
            <div className="border border-charcoal/10 rounded-xl py-4">
              Dermatologist Tested
            </div>
            <div className="border border-charcoal/10 rounded-xl py-4">
              Vegan Formula
            </div>
          </div>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="font-display text-2xl md:text-3xl text-charcoal mb-8">
          You May Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {relatedProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
