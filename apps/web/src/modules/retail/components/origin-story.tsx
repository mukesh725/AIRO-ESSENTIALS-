import type { Product } from "../data/products";

export function OriginStory({ product }: { product: Product }) {
  return (
    <section className="luxury-shell grid gap-14 border-t border-charcoal/10 py-24 md:grid-cols-[0.7fr_1.3fr] md:py-32">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-charcoal-muted">Origin Story</p>
        <h2 className="mt-5 font-serif text-5xl leading-none">{product.origin}</h2>
      </div>
      <div>
        <p className="font-serif text-4xl leading-tight md:text-5xl">{product.story}</p>
        <dl className="mt-12 grid gap-6 border-t border-charcoal/10 pt-8 sm:grid-cols-3">
          <div>
            <dt className="text-xs uppercase tracking-[0.22em] text-charcoal-muted">Harvest</dt>
            <dd className="mt-3 text-sm leading-6">{product.harvest}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.22em] text-charcoal-muted">Access</dt>
            <dd className="mt-3 text-sm leading-6">{product.rarity}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.22em] text-charcoal-muted">Pairing</dt>
            <dd className="mt-3 text-sm leading-6">{product.wellnessPairing}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
