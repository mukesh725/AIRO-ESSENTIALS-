import { Gem, KeyRound } from "lucide-react";

const benefits = [
  "Early access to rare single-origin spices",
  "Priority MinuteClinic booking windows",
  "Reserved bakery drops before public release",
  "Private origin tastings with AIRO buyers"
];

export function CollectiveMembership() {
  return (
    <div className="grid gap-10 border-y border-charcoal/10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <Gem className="mb-10 h-6 w-6 text-saffron" />
        <p className="text-xs uppercase tracking-[0.28em] text-charcoal-muted">The AIRO Collective</p>
        <h2 className="mt-5 font-serif text-6xl leading-[0.95] md:text-7xl">A private tier for precise living.</h2>
      </div>
      <div className="flex flex-col justify-between gap-12">
        <p className="max-w-2xl text-xl leading-9 text-charcoal-muted">
          Membership is intentionally limited: fewer notifications, better access, and the sense that your pantry and wellness care are being quietly anticipated.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex min-h-28 items-start gap-4 border border-charcoal/10 p-5">
              <KeyRound className="mt-1 h-4 w-4 shrink-0" />
              <p className="text-sm leading-6">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
