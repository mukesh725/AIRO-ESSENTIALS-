import Image from "next/image";
import { products } from "../data/products";

const categoryItems = [...products, ...products];

export function FreshCategoryRail() {
  return (
    <div className="overflow-hidden">
      <div className="flex min-w-max animate-[airo-marquee_28s_linear_infinite] gap-5 pr-5 hover:[animation-play-state:paused]">
        {categoryItems.map((product, index) => (
          <a
            key={`${product.slug}-${index}`}
            href={`/products/${product.slug}`}
            className="group w-[250px] shrink-0"
          >
            <div className="relative aspect-square overflow-hidden bg-bone/50">
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                sizes="250px"
                className="object-cover transition-transform duration-[400ms] ease-luxury-out group-hover:scale-[1.04]"
                unoptimized
              />
            </div>
            <div className="mt-5 flex items-start justify-between gap-5">
              <div>
                <p className="font-serif text-2xl leading-none">{product.name}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-charcoal-muted">
                  {product.category}
                </p>
              </div>
              <span className="text-sm">{product.price}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
