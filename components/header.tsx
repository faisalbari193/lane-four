"use client";

import { useState } from "react";
import { Logo } from "./logo";
import { TrialLink } from "./trial-link";

const links = ["Lanes", "Lessons", "Timetable", "Prices"];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="gutter bg-pool py-4 lg:py-6">
      <div className="flex items-center justify-between">
        <a href="/" aria-label="Lane Four, home"><Logo /></a>
        <nav aria-label="Main" className="hidden items-center gap-9 text-label font-semibold lg:flex">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="underline-offset-8 hover:underline">{l}</a>)}
          <TrialLink />
        </nav>
        <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="-my-3 -mr-3 p-3 text-label font-semibold lg:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Mobile" className="grid pt-3 text-title font-semibold lg:hidden">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="py-2.5">{l}</a>)}
        </nav>
      )}
    </header>
  );
}
