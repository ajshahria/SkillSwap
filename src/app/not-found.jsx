import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-bold text-ink">We can&apos;t find that page</h1>
      <p className="text-muted-ink">The link may be mistyped, or the task or profile may have been removed.</p>
      <div className="flex gap-3">
        <Link href="/tasks" className="btn btn-primary">Browse tasks</Link>
        <Link href="/" className="btn btn-outline">Go home</Link>
      </div>
    </section>
  );
}
