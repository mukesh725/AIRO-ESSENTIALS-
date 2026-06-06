import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "../data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex min-h-[430px] flex-col justify-between border border-charcoal/10 bg-alabaster p-8 transition-all duration-[400ms] ease-luxury-out hover:-translate-y-1 hover:shadow-quiet"
    >
      <div>
        <div className="mb-12 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-charcoal-muted">
          <span>{product.category}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-[400ms] ease-luxury-out group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <div className="relative mb-8 aspect-[4/3] overflow-hidden bg-bone/50">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[400ms] ease-luxury-out group-hover:scale-[1.03]"
            unoptimized
          />
        </div>
        <h3 className="font-serif text-4xl font-medium leading-none">{product.name}</h3>
        <p className="mt-5 max-w-sm text-sm leading-6 text-charcoal-muted">{product.note}</p>
      </div>
      <div className="space-y-4 border-t border-charcoal/10 pt-6">
        <div className="flex justify-between gap-6 text-sm">
          <span className="text-charcoal-muted">Origin</span>
          <span className="text-right">{product.origin}</span>
        </div>
        <div className="flex justify-between gap-6 text-sm">
          <span className="text-charcoal-muted">Provenance</span>
          <span className="max-w-[210px] text-right">{product.harvest}</span>
        </div>
        <div className="flex justify-between gap-6 text-sm">
          <span className="text-charcoal-muted">Reserve</span>
          <span>{product.price}</span>
        </div>
      </div>
    </Link>
  );
}
