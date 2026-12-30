import Link from "next/link";

export default function Receipt({ title, text, rows = [], href, action }) {
  return (
    <main className="mx-auto max-w-lg px-4 py-16">
      <section className="panel">
        <h1 className="text-3xl font-bold text-ink">{title}</h1>
        <p className="mt-3 leading-7 text-muted-ink">{text}</p>
        {rows.length > 0 && <dl className="mt-6 space-y-3 border-t border-line pt-5">{rows.map(([label, value]) => <div key={label} className="flex justify-between gap-6 text-sm"><dt className="text-muted-ink">{label}</dt><dd className="text-right font-semibold text-ink">{value}</dd></div>)}</dl>}
        <Link href={href} className="btn btn-primary mt-7">{action}</Link>
      </section>
    </main>
  );
}
