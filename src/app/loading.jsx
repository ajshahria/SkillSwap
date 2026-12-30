export default function Loading() {
  return (
    <div role="status" className="mx-auto max-w-7xl animate-pulse space-y-6 px-4 py-12">
      <span className="sr-only">Loading</span>
      <div className="h-9 w-64 rounded-lg bg-line" />
      <div className="h-4 w-96 max-w-full rounded bg-line" />
      <div className="grid gap-5 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => <div key={item} className="h-48 rounded-2xl border border-line bg-white" />)}
      </div>
    </div>
  );
}
