"use client";

import { useState } from "react";
import { lanes } from "@/lib/content";

export function Lanes() {
  const [open, setOpen] = useState(0);

  return (
    <section id="lanes" aria-label="Find your lane" className="bg-pool">
      <div className="rope" />
      {lanes.map((lane, i) => {
        const on = i === open;
        return (
          <div key={lane.name}>
            <div className={`transition-colors duration-300 ${on ? "bg-deep text-white" : "hover:bg-shallow"}`}>
              <h2 className="text-title tracking-normal">
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`lane-${i}`}
                  onClick={() => setOpen(i)}
                  className={`gutter flex w-full flex-col gap-0.5 pt-5 text-left font-semibold lg:flex-row lg:items-center lg:gap-8 lg:pt-7.5 ${on ? "pb-2 outline-offset-[-6px] focus-visible:outline-white lg:pb-2.5" : "pb-5 lg:pb-7.5"}`}
                >
                  <span className="lg:w-27.5">{lane.name}</span>
                  <span className="text-body font-normal lg:w-100 lg:text-title lg:font-semibold">{lane.who}</span>
                  <span aria-hidden="true" className="relative hidden h-11 flex-1 lg:block">
                    <Swimmer active={on} position={lane.position} />
                  </span>
                </button>
              </h2>
              <div id={`lane-${i}`} hidden={!on} className="gutter pb-5 lg:pb-7.5">
                <p className="lg:ml-35.5 lg:w-155">{lane.detail}</p>
              </div>
            </div>
            <div className="rope" />
          </div>
        );
      })}
    </section>
  );
}

function Swimmer({ active, position }: { active: boolean; position: number }) {
  return (
    // Percentage positions keep each swimmer inside the lane at any width.
    <svg viewBox="0 0 104 44" className="absolute top-0 h-11 w-26" style={{ left: `calc((100% - 6.5rem) * ${position / 100})` }}>
      <g className="fill-white">
        <rect x="18" y="10" width="34" height="4" rx="2" />
        <rect x="0" y="20" width="52" height="4" rx="2" />
        <rect x="18" y="30" width="34" height="4" rx="2" />
      </g>
      <circle cx="80" cy="22" r="20" className={`transition-colors duration-300 ${active ? "fill-float" : "fill-deep"}`} />
    </svg>
  );
}
