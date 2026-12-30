import { demoEnabled } from "@/lib/demo";

const roles = [
  ["client", "Client", "Review delivered work and release the money"],
  ["freelancer", "Freelancer", "See matched tasks and an active project"],
  ["admin", "Admin", "Look around in read-only mode"],
];

export default function DemoLogin() {
  if (!demoEnabled()) return null;
  return (
    <section aria-labelledby="demo-title" id="demo" className="panel">
      <h2 id="demo-title" className="text-lg font-bold text-ink">Just looking? Skip the sign-up.</h2>
      <p className="mt-1 text-sm text-muted-ink">Open a shared demo account with sample data.</p>
      <form action="/api/demo-login" method="POST" className="mt-4 grid gap-2 sm:grid-cols-3">
        {roles.map(([value, label, hint]) => (
          <button key={value} name="role" value={value} className="flex cursor-pointer flex-col rounded-xl border border-line p-3 text-left transition-colors hover:border-ink">
            <span className="block text-sm font-semibold text-ink">{label}</span>
            <span className="mt-1 block text-xs leading-5 text-muted-ink">{hint}</span>
          </button>
        ))}
      </form>
    </section>
  );
}
