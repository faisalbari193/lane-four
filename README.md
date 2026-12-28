# Lane Four: Figma to Next.js

A responsive landing page for a fictional swimming school for adults, designed in Figma and then built in Next.js.

**This is a personal demo project, not client work.** The school, classes and prices are made up. The design and code were made with AI assistance.

Figma design: https://www.figma.com/design/eXhyri1t2H2t6gV393FGZw

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS 4. No UI library.

## How the design maps to code

- Figma color variables and text styles become theme tokens in `app/globals.css`.
- Each Figma section is one component in `components/`.
- All text, classes and prices are in `lib/content.ts`.
- The Figma file has 1440 px and 390 px frames. Widths in between are fluid, and the layout switches at 1024 px.

## What works

- Lanes open and close with mouse or keyboard.
- "Book" in the timetable carries the chosen class into the form.
- The form checks name and email. It does not send anything: connect an API route in `components/trial-form.tsx`.
- Mobile menu, visible keyboard focus, reduced motion support.

## Run it

```bash
npm install
npm run dev
```
