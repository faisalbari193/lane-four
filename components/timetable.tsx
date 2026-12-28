"use client";

import { classes } from "@/lib/content";
import { useBooking } from "./booking";

export function Timetable() {
  const { choose } = useBooking();

  return (
    <section id="timetable" className="gutter section-y bg-shallow">
      <h2>This term&apos;s classes</h2>
      <ul className="mt-6 lg:mt-10">
        {classes.map((c) => {
          const label = `${c.day}, ${c.time}, ${c.lane}`;
          return (
            <li key={label} className="relative flex items-center justify-between gap-4 border-t-2 border-line py-4 lg:py-5.5">
              <div className="lg:flex lg:text-title lg:font-semibold">
                <p className="text-title font-semibold lg:contents">
                  <span className="lg:w-82.5">{c.day}<span className="lg:hidden">, </span></span>
                  <span className="lg:w-72.5">{c.time}</span>
                </p>
                <p className="mt-0.5 text-muted lg:mt-0 lg:text-deep">{c.lane}</p>
              </div>
              <div className="flex text-label font-semibold">
                <p className={`lg:w-62.5 ${c.places ? "" : "text-muted"}`}>{c.places ? `${c.places} places left` : "Full"}</p>
                {/* On small screens the link covers the whole row. */}
                <span className="lg:w-15">
                  {c.places > 0 && (
                    <a href="#trial" onClick={() => choose(label)} aria-label={`Book ${label}`} className="text-float underline-offset-4 hover:underline max-lg:absolute max-lg:inset-0 max-lg:text-transparent">Book</a>
                  )}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
