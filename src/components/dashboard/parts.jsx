import Link from "next/link";

export function PageHeader({ title, text, children }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-3xl font-bold text-ink">{title}</h1>{text && <p className="mt-2 max-w-2xl text-muted-ink">{text}</p>}</div>
      {children}
    </header>
  );
}

export function Stats({ items }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {items.map(([label, value]) => (
        <div key={label} className="bg-white p-5"><dt className="text-sm text-muted-ink">{label}</dt><dd className="mt-1 font-display text-2xl font-bold tabular-nums text-ink">{value}</dd></div>
      ))}
    </dl>
  );
}

export function Empty({ title, text, href, action }) {
  return (
    <div className="panel py-10 text-center">
      <p className="text-lg font-bold text-ink">{title}</p>
      <p className="mt-1.5 text-muted-ink">{text}</p>
      {href && <Link href={href} className="btn btn-primary mt-5">{action}</Link>}
    </div>
  );
}

// rows: [{ key, cells: [...] }]. The first cell is the row's heading.
export function DataTable({ caption, columns, rows }) {
  return (
    <div className="relative overflow-x-auto rounded-2xl border border-line bg-white" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[42rem] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead><tr className="border-b border-line text-muted-ink">{columns.map((column) => <th key={column} scope="col" className="px-5 py-3.5 font-medium">{column}</th>)}</tr></thead>
        <tbody>
          {rows.map(({ key, cells }) => (
            <tr key={key} className="border-b border-line last:border-0">
              {cells.map((cell, index) => index === 0 ? <th key={index} scope="row" className="px-5 py-4 font-semibold text-ink">{cell}</th> : <td key={index} className="px-5 py-4 tabular-nums text-[#334155]">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ActionList({ title, items }) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className="text-xl font-bold text-ink">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map(({ key, title: name, text, href, action }) => (
          <li key={key} className="panel flex flex-wrap items-center justify-between gap-4">
            <div><p className="font-semibold text-ink">{name}</p><p className="mt-1 text-sm text-muted-ink">{text}</p></div>
            <Link href={href} className="btn btn-outline">{action}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
