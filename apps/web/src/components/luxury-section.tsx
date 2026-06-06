import { cn } from "@airo/ui";

type LuxurySectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};

export function LuxurySection({
  eyebrow,
  title,
  description,
  children,
  className
}: LuxurySectionProps) {
  return (
    <section className={cn("luxury-shell py-24 md:py-32", className)}>
      <div className="mb-14 max-w-4xl">
        {eyebrow ? (
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-charcoal">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-serif text-5xl font-medium leading-[0.95] text-charcoal md:text-7xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-7 max-w-3xl text-lg leading-8 text-charcoal-muted md:text-xl md:leading-9">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
