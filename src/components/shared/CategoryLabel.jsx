import { categories } from "@/lib/categories";

export default function CategoryLabel({ name }) {
  const { icon: Icon, tone } = categories.find((category) => category.name === name) || categories.at(-1);
  return <span className="inline-flex items-center gap-2.5 text-sm font-medium text-ink"><span className={`grid size-8 place-items-center rounded-lg ${tone}`}><Icon size={16} aria-hidden /></span>{name}</span>;
}
