import { prices } from "@/lib/content";

export function Prices() {
  return (
    <section id="prices" className="gutter section-y flex flex-col gap-7 lg:flex-row lg:gap-20">
      <h2 className="lg:w-115 lg:shrink-0">Pay for one lesson or a whole term</h2>
      <ul className="grid flex-1 gap-6 lg:gap-8">
        {prices.map((p) => (
          <li key={p.name} className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-title font-semibold">{p.name}</h3>
              <p className="mt-0.5 text-muted">{p.note}</p>
            </div>
            <p className="text-heading font-extrabold lg:tracking-[-0.02em]">{p.price}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
