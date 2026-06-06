import Image from "next/image";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { visualAssets } from "@/lib/visual-assets";
import { prescriptionItems } from "../data/clinical";

export function PharmacyPortal() {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-charcoal p-8 text-alabaster md:p-10">
        <Image
          src={visualAssets.pharmacy.src}
          alt={visualAssets.pharmacy.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover opacity-55"
          unoptimized
        />
        <div className="absolute inset-0 bg-charcoal/35" />
        <ShieldCheck className="relative h-6 w-6" />
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.28em] text-alabaster/60">Secure portal</p>
          <h3 className="mt-4 font-serif text-5xl leading-none">Prescriptions with restraint and clarity.</h3>
          <p className="mt-6 max-w-md text-sm leading-6 text-alabaster/70">
            Refill tracking, prescriber review, and pickup readiness live behind a clean clinical surface designed for trust.
          </p>
        </div>
      </div>

      <div className="border border-charcoal/10 bg-alabaster p-6 md:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-charcoal-muted">Patient vault</p>
            <h3 className="mt-3 font-serif text-3xl">Active prescriptions</h3>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/10">
            <LockKeyhole className="h-4 w-4" />
          </div>
        </div>

        <div className="divide-y divide-charcoal/10">
          {prescriptionItems.map((item) => (
            <div key={item.medication} className="grid gap-4 py-6 md:grid-cols-[1fr_0.8fr_0.7fr] md:items-center">
              <div>
                <p className="font-serif text-2xl">{item.medication}</p>
                <p className="mt-1 text-sm text-charcoal-muted">{item.dosage}</p>
              </div>
              <p className="text-sm text-charcoal-muted">{item.status}</p>
              <p className="text-sm">Refill {item.refill}</p>
            </div>
          ))}
        </div>

        <button className="mt-8 h-12 w-full border border-charcoal/10 text-sm font-medium uppercase tracking-[0.2em]">
          Manage refills
        </button>
      </div>
    </div>
  );
}
