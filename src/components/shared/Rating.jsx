import { Star } from "lucide-react";

export default function Rating({ value, count }) {
  if (!count) return <span className="text-sm text-muted-ink">No reviews yet</span>;
  return (
    <span className="inline-flex items-center gap-1.5 text-sm">
      <Star size={16} aria-hidden className="fill-amber-400 text-amber-500" />
      <span className="font-semibold text-ink">{Number(value).toFixed(1)}</span>
      <span className="text-muted-ink">from {count} review{count === 1 ? "" : "s"}</span>
    </span>
  );
}
