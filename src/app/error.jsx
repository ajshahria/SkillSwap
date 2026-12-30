"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, unstable_retry }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-bold text-ink">This page didn&apos;t load</h1>
      <p className="text-muted-ink">We couldn&apos;t reach the server just now. Your data is safe. Try again in a moment.</p>
      <div className="flex gap-3">
        <button type="button" className="btn btn-primary" onClick={() => unstable_retry()}>Try again</button>
        <Link href="/" className="btn btn-outline">Go home</Link>
      </div>
    </section>
  );
}
