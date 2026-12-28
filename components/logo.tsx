export function Logo() {
  return (
    <span className="flex items-center gap-3 text-title font-semibold">
      <span aria-hidden="true" className="grid gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-1 w-7 rounded-xs ${i === 3 ? "bg-float" : "bg-current"}`} />
        ))}
      </span>
      Lane Four
    </span>
  );
}
