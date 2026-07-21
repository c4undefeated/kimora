"use client";

import { useState } from "react";

export default function AddToBag({ productName }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center border border-charcoal/15 rounded-full">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-11 w-11 flex items-center justify-center text-charcoal-soft hover:text-clay transition-colors"
          >
            −
          </button>
          <span className="w-8 text-center">{qty}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
            className="h-11 w-11 flex items-center justify-center text-charcoal-soft hover:text-clay transition-colors"
          >
            +
          </button>
        </div>
        <button
          onClick={() => {
            setAdded(true);
            setTimeout(() => setAdded(false), 2200);
          }}
          className="flex-1 bg-clay text-cream px-8 py-3.5 rounded-full text-sm uppercase tracking-[0.12em] hover:bg-clay-dark transition-colors"
        >
          {added ? "Added to Bag ✓" : "Add to Bag"}
        </button>
      </div>
      {added && (
        <p className="text-xs text-clay">
          {qty} × {productName} added — this is a demo, no cart is connected.
        </p>
      )}
    </div>
  );
}
