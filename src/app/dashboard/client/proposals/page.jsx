import Link from "next/link";
import { ActionList, Empty, PageHeader } from "@/components/dashboard/parts";
import StatusBadge from "@/components/shared/StatusBadge";
import { getMyProposals } from "@/lib/api/proposals";
import { money, shortDate } from "@/lib/format";
import RejectButton from "./RejectButton";

export const metadata = { title: "Proposals" };

export default async function ManageProposalsPage({ searchParams }) {
  const [{ error, payment }, proposals] = await Promise.all([searchParams, getMyProposals()]);
  const groups = Object.values(Object.groupBy(proposals, (proposal) => proposal.taskId));
  const findHired = (group) => group.find((proposal) => ["Accepted", "Completed"].includes(proposal.status));
  const undecided = groups.filter((group) => !findHired(group));
  const hired = groups.map(findHired).filter(Boolean).map((proposal) => ({ key: proposal._id, title: proposal.taskTitle, text: `${proposal.freelancerName}, ${money(proposal.proposedBudget)}`, href: `/projects/${proposal.taskId}`, action: "Open project" }));

  return (
    <>
      <PageHeader title="Proposals" text="Hiring takes you to Stripe. The payment is held until you approve the finished work." />
      {(error || payment === "cancelled") && <p role="alert" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{error ? String(error) : "Payment cancelled. Nobody was hired and you weren't charged."}</p>}
      {groups.length === 0 && <Empty title="No proposals yet" text="When freelancers apply to your tasks, you can compare them here." href="/dashboard/client/post-task" action="Post a task" />}
      {undecided.map((group) => (
        <section key={group[0].taskId}>
          <h2 className="text-xl font-bold text-ink"><Link href={`/tasks/${group[0].taskId}`} className="underline-offset-4 hover:underline">{group[0].taskTitle}</Link></h2>
          <ul className="mt-4 space-y-3">
            {group.map((proposal) => (
              <li key={proposal._id} className="panel">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="flex flex-wrap items-center gap-2.5"><Link href={`/freelancers/${proposal.freelancerId}`} className="font-semibold text-ink underline underline-offset-4">{proposal.freelancerName}</Link><StatusBadge status={proposal.status} /></p>
                    <p className="mt-1 text-sm text-muted-ink">Sent {shortDate(proposal.submittedAt)}</p>
                  </div>
                  <p className="text-right"><span className="block font-display text-2xl font-bold text-ink">{money(proposal.proposedBudget)}</span><span className="text-sm text-muted-ink">in {proposal.estimatedDays} day{proposal.estimatedDays === 1 ? "" : "s"}</span></p>
                </div>
                <p className="mt-3 max-w-[70ch] whitespace-pre-line leading-7 text-[#334155]">{proposal.coverNote}</p>
                {proposal.status === "pending" && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <form action="/api/payment" method="POST"><button name="proposalId" value={proposal._id} className="btn btn-primary">Hire for {money(proposal.proposedBudget)}</button></form>
                    <RejectButton proposal={proposal} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <ActionList title="Already hired" items={hired} />
    </>
  );
}
