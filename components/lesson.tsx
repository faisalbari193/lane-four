import { steps } from "@/lib/content";

export function Lesson() {
  return (
    <section id="lessons" className="gutter section-y">
      <h2 className="lg:w-190">What happens in a 45-minute lesson</h2>
      <ol className="mt-8 grid gap-7 lg:mt-14 lg:grid-cols-[28fr_44fr_28fr] lg:gap-4">
        {steps.map((s) => (
          <li key={s.time}>
            {/* Bar length shows how much of the lesson each part takes. */}
            <div
              aria-hidden="true"
              style={{ "--share": `${(s.minutes / 25) * 100}%` } as React.CSSProperties}
              className={`h-3 w-(--share) rounded-md lg:w-full ${s.minutes === 25 ? "bg-float" : "bg-pool"}`}
            />
            <p className="mt-2.5 text-label font-semibold text-muted lg:mt-4">{s.time}</p>
            <h3 className="mt-2.5 text-title font-semibold lg:mt-4">{s.title}</h3>
            <p className="mt-2.5 text-muted lg:mt-4">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
