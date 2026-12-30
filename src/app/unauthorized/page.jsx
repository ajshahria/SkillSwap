import Link from "next/link";

export const metadata = { title: "No access", robots: { index: false } };

export default function NoAccess() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-bold text-ink">Your account can&apos;t do that</h1>
      <p className="text-muted-ink">Clients post tasks and hire. Freelancers send proposals and deliver work. You may be signed in with the other kind of account.</p>
      <div className="flex gap-3"><Link href="/" className="btn btn-primary">Go home</Link><Link href="/auth/login" className="btn btn-outline">Use another account</Link></div>
    </section>
  );
}
