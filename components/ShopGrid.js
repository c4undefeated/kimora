"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function ShopGrid({ products }) {
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const visible = useMemo(() => {
    let list =
      category === "All"
        ? products
        : products.filter((p) => p.category === category);

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [category, sort, products]);

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`text-xs uppercase tracking-[0.1em] px-4 py-2 rounded-full border transition-colors ${
                category === cat
                  ? "bg-clay text-cream border-clay"
                  : "border-charcoal/15 text-charcoal-soft hover:border-clay hover:text-clay"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="text-xs uppercase tracking-[0.1em] text-charcoal-soft flex items-center gap-2">
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-charcoal/15 rounded-full px-3 py-2 bg-cream text-charcoal focus:outline-none focus:border-clay"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name: A–Z</option>
          </select>
        </label>
      </div>

      <p className="text-sm text-charcoal-soft mb-6">
        {visible.length} product{visible.length !== 1 ? "s" : ""}
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
