"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Check, X } from "lucide-react";
import { motionPreset } from "@airo/ui";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import { appointmentSlots } from "../data/clinical";

export function AppointmentScheduler() {
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState(appointmentSlots[0]);
  const [date, setDate] = useState("2026-05-04");

  const calendarUrl = useMemo(
    () =>
      buildGoogleCalendarUrl({
        title: "AIRO MinuteClinic Consultation",
        details: "Priority AIRO wellness consultation.",
        location: "AIRO Essentials Clinic",
        startDate: date,
        startTime: slot
      }),
    [date, slot]
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-14 items-center gap-3 bg-charcoal px-8 text-sm font-medium uppercase tracking-[0.22em] text-alabaster"
      >
        <CalendarDays className="h-4 w-4" />
        Schedule
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={motionPreset}
            className="fixed inset-0 z-50 grid place-items-center bg-charcoal/30 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={motionPreset}
              className="w-full max-w-2xl bg-alabaster p-8 shadow-quiet md:p-12"
              role="dialog"
              aria-modal="true"
              aria-label="MinuteClinic scheduler"
            >
              <div className="mb-10 flex items-start justify-between gap-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-charcoal-muted">MinuteClinic</p>
                  <h2 className="mt-4 font-serif text-5xl leading-none">Priority care, quietly arranged.</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-charcoal/10"
                  aria-label="Close scheduler"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
                <label className="block">
                  <span className="mb-3 block text-xs uppercase tracking-[0.22em] text-charcoal-muted">Date</span>
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="h-12 w-full border border-charcoal/10 bg-transparent px-4"
                  />
                </label>
                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.22em] text-charcoal-muted">Available times</p>
                  <div className="grid grid-cols-2 gap-3">
                    {appointmentSlots.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSlot(item)}
                        className={`h-12 border text-sm transition-colors duration-[400ms] ease-luxury-out ${
                          slot === item
                            ? "border-charcoal bg-charcoal text-alabaster"
                            : "border-charcoal/10 text-charcoal-muted"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3 border-t border-charcoal/10 pt-8 sm:flex-row">
                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-3 bg-charcoal text-sm font-medium uppercase tracking-[0.18em] text-alabaster"
                >
                  <Check className="h-4 w-4" />
                  Add to calendar
                </a>
                <button className="h-12 flex-1 border border-charcoal/10 text-sm font-medium uppercase tracking-[0.18em]">
                  Request booking
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
