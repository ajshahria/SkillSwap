"use client";

import Link from "next/link";
import CategoryLabel from "@/components/shared/CategoryLabel";
import StatusBadge from "@/components/shared/StatusBadge";
import { authClient } from "@/lib/auth-client";
import { money, shortDate } from "@/lib/format";

export default function TaskDetailsClient({ task }) {
  const { data: session } = authClient.useSession();
  const role = session?.user.role;
  const isOpen = task.status === "open" && !task.isExpired;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/tasks" className="text-sm font-semibold text-[#a63523] hover:underline">All tasks</Link>
      <div className="mt-5 grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
        <article>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-ink"><CategoryLabel name={task.category} /><StatusBadge status={task.isExpired ? "expired" : task.status} /></div>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">{task.title}</h1>
          <p className="mt-6 max-w-[68ch] whitespace-pre-line leading-8 text-[#334155]">{task.description}</p>
          {task.skills?.length > 0 && (
            <>
              <h2 className="mt-8 text-lg font-bold text-ink">Skills needed</h2>
              <ul className="mt-3 flex flex-wrap gap-2">{task.skills.map((skill) => <li key={skill} className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm text-ink">{skill}</li>)}</ul>
            </>
          )}
          <h2 className="mt-10 text-lg font-bold text-ink">How it goes from here</h2>
          <ol className="mt-3 max-w-[68ch] list-decimal space-y-2 pl-5 leading-7 text-[#334155] marker:font-semibold marker:text-coral">
            <li>Freelancers send a price, a number of days and a short plan.</li>
            <li>The client hires one of them and pays. The money is held.</li>
            <li>The freelancer delivers, and the client approves or asks for changes. Approval releases the money.</li>
          </ol>
        </article>
        <aside className="panel">
          <p className="text-sm text-muted-ink">Budget</p>
          <p className="font-display text-3xl font-bold text-ink">{money(task.budget)}</p>
          <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
            {[["Due", shortDate(task.deadline)], ["Posted", shortDate(task.createdAt)], ["Client", task.clientName]].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4"><dt className="text-muted-ink">{label}</dt><dd className="text-right font-semibold text-ink">{value}</dd></div>
            ))}
          </dl>
          <div className="mt-6">
            {!isOpen ? <><p className="text-sm leading-6 text-muted-ink">{task.isExpired ? "The deadline has passed, so this task is closed." : "A freelancer has been hired, so this task is closed."}</p><Link href="/tasks" className="btn btn-outline mt-4 w-full">See open tasks</Link></>
              : role === "client" || role === "admin" ? <p className="text-sm text-muted-ink">Sign in as a freelancer to send a proposal.</p>
              : <Link href={`/tasks/${task._id}/proposal`} className="btn btn-primary w-full">Send a proposal</Link>}
          </div>
        </aside>
      </div>
    </main>
  );
}
