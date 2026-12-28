import { TrialLink } from "./trial-link";

export function Hero() {
  return (
    <section className="gutter flex flex-col gap-6 bg-pool pt-10 pb-12 lg:flex-row lg:items-end lg:gap-15 lg:pt-18 lg:pb-22">
      <h1 className="lg:w-190 lg:shrink-0">Learn to swim as an adult</h1>
      <div>
        <p className="mb-7">Small evening and weekend classes in a warm pool. Pick the lane that sounds like you and start there.</p>
        <TrialLink />
      </div>
    </section>
  );
}
