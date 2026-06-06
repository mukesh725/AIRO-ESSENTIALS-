"use client";

import Image from "next/image";
import { useState } from "react";
import { Clock, Wheat } from "lucide-react";
import { visualAssets } from "@/lib/visual-assets";

const bakeryItems = [
  "Cardamom Jaggery Croissant",
  "Masala Milk Kouign-Amann",
  "Pistachio Rose Milk Bun"
];

export function BakeryReserve() {
  const [selected, setSelected] = useState(bakeryItems[0]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="relative min-h-[520px] overflow-hidden bg-bone/50 p-8 md:p-12">
        <Image
          src={visualAssets.bakery.src}
          alt={visualAssets.bakery.alt}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-charcoal/5 to-transparent" />
        <Wheat className="relative h-7 w-7 text-alabaster" />
        <div className="relative mt-36 max-w-xl text-alabaster">
          <p className="text-xs uppercase tracking-[0.28em] text-alabaster/70">Artisanal bakery</p>
          <h3 className="mt-5 font-serif text-6xl leading-[0.92] md:text-7xl">Baked in small, deliberate windows.</h3>
        </div>
      </div>

      <form className="flex flex-col border border-charcoal/10 bg-alabaster p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-charcoal-muted">Reserve</p>
        <h3 className="mt-4 font-serif text-4xl">Fresh-baked fusion</h3>

        <div className="mt-10 space-y-3">
          {bakeryItems.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSelected(item)}
              className={`flex min-h-16 w-full items-center justify-between border px-5 text-left transition-colors duration-[400ms] ease-luxury-out ${
                selected === item ? "border-charcoal bg-charcoal text-alabaster" : "border-charcoal/10"
              }`}
            >
              <span>{item}</span>
              <span className="text-sm opacity-70">Reserve</span>
            </button>
          ))}
        </div>

        <label className="mt-8 block">
          <span className="mb-3 block text-xs uppercase tracking-[0.22em] text-charcoal-muted">Pickup window</span>
          <select className="h-12 w-full border border-charcoal/10 bg-transparent px-4">
            <option>7:30 AM</option>
            <option>3:30 PM</option>
          </select>
        </label>

        <div className="mt-auto flex items-center gap-3 pt-10 text-sm text-charcoal-muted">
          <Clock className="h-4 w-4" />
          Held for 18 minutes after selected pickup.
        </div>
      </form>
    </div>
  );
}
