export function TrialLink({ className = "" }: { className?: string }) {
  return (
    <a href="#trial" className={`inline-block rounded-full bg-float px-7 py-4 text-label font-semibold text-white hover:bg-deep ${className}`}>
      Book a trial lesson
    </a>
  );
}
