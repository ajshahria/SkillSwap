import Link from "next/link";
import { apiRepoUrl, repoUrl } from "@/lib/site";

const columns = [
  ["Marketplace", [["Browse tasks", "/tasks"], ["Freelancers", "/freelancers"], ["How it works", "/how-it-works"], ["Pricing", "/pricing"]]],
  ["Account", [["Log in", "/auth/login"], ["Sign up", "/auth/signup"], ["Profile", "/profile"]]],
  ["Source code", [["Web app", repoUrl], ["API", apiRepoUrl]]],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 py-14 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="max-lg:col-span-2">
          <p className="font-display text-xl font-bold">SkillSwap</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">Post a small task, hire a freelancer, and release the money when you approve the work.</p>
        </div>
        {columns.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-sm font-semibold">{title}</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              {links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-4"><p className="border-t border-white/15 py-6 text-sm leading-6 text-slate-300">
        SkillSwap is a portfolio project. Payments run in Stripe test mode, so no real money moves. Demo people, tasks and reviews are sample data.
      </p></div>
    </footer>
  );
}
