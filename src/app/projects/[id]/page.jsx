import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import MessageForm from "@/components/projects/MessageForm";
import ProjectActions from "@/components/projects/ProjectActions";
import StatusBadge from "@/components/shared/StatusBadge";
import { getProject } from "@/lib/api/task";
import { getUserSession } from "@/lib/core/session";
import { dateTime, money, shortDate } from "@/lib/format";

export const metadata = { title: "Project", robots: { index: false } };

const headlines = {
  client: {
    "In Progress": ["Work is under way", "You'll be told here when it's delivered."],
    Submitted: ["The work is ready for you", "Open it, then approve it or ask for changes."],
    Completed: ["All done", "You approved the work and the payment was released."],
  },
  freelancer: {
    "In Progress": ["Your turn", "Deliver a link when the work is ready. The payment is already held for you."],
    Submitted: ["Waiting for the client", "They can approve the work or ask for changes."],
    Completed: ["All done", "The client approved your work and the payment was released."],
  },
};
const eventText = { hired: "started the project", delivered: "delivered work", changes_requested: "asked for changes", approved: "approved the work", reviewed: "left a review" };

function TimelineItem({ event, mine }) {
  if (event.type === "message") return (
    <li className={`max-w-[85%] rounded-2xl px-4 py-3 ${mine ? "ml-auto bg-ink text-white" : "border border-line bg-white text-ink"}`}>
      <p className="whitespace-pre-line break-words leading-6">{event.body}</p>
      <p className={`mt-1 text-xs ${mine ? "text-slate-300" : "text-muted-ink"}`}>{mine ? "You" : event.actorName}, {dateTime(event.createdAt)}</p>
    </li>
  );
  return (
    <li className="border-l-2 border-coral py-1 pl-4">
      <p className="text-ink"><span className="font-semibold">{mine ? "You" : event.actorName}</span> {eventText[event.type]} <span className="text-sm text-muted-ink">{dateTime(event.createdAt)}</span></p>
      {event.type === "delivered" ? <a href={event.body} target="_blank" rel="noopener noreferrer nofollow" className="break-all text-sm font-semibold text-[#a63523] underline underline-offset-4">{event.body}</a>
        : event.body && <p className="mt-1 whitespace-pre-line break-words leading-6 text-[#334155]">{event.body}</p>}
    </li>
  );
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const user = await getUserSession();
  if (!user) redirect(`/auth/login?redirect=/projects/${encodeURIComponent(id)}`);
  const project = await getProject(id);
  if (!project) notFound();
  const { task, freelancer, timeline } = project;
  const [headline, hint] = headlines[user.role]?.[task.status] || ["Project record", "You are viewing this as an admin."];
  const funds = { held: "Held until approval", released: "Released to the freelancer" }[project.escrowStatus] || "Not recorded";
  const participant = user.role !== "admin";

  return (
    <main className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-10 lg:grid-cols-[1fr_20rem]">
      <div>
        <Link href={`/dashboard/${user.role}`} className="text-sm font-semibold text-[#a63523] hover:underline">Dashboard</Link>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">{task.title}</h1>
        <section aria-labelledby="next" className="panel mt-6 border-ink">
          <h2 id="next" className="text-xl font-bold text-ink">{headline}</h2>
          <p className="mb-4 mt-1 text-muted-ink">{hint}</p>
          {task.status === "Submitted" && task.deliverableUrl && <p className="mb-4"><a href={task.deliverableUrl} target="_blank" rel="noopener noreferrer nofollow" className="break-all font-semibold text-[#a63523] underline underline-offset-4">Open the delivered work</a></p>}
          <ProjectActions role={user.role} status={task.status} taskId={id} amount={money(project.amount)} reviewed={Boolean(project.review)} again={timeline.some((event) => event.type === "delivered")} />
        </section>
        <section aria-labelledby="activity" className="mt-10">
          <h2 id="activity" className="text-2xl font-bold text-ink">Activity</h2>
          {timeline.length ? <ol className="mt-5 space-y-5">{timeline.map((event) => <TimelineItem key={event._id} event={event} mine={event.actorId === user.id} />)}</ol>
            : <p className="mt-3 text-muted-ink">Nothing has been recorded for this project yet.</p>}
          {participant && <div className="mt-6"><MessageForm taskId={id} /></div>}
        </section>
      </div>
      <aside className="panel lg:sticky lg:top-24">
        <StatusBadge status={task.status} />
        <p className="mt-4 font-display text-3xl font-bold text-ink">{money(project.amount)}</p>
        <p className="text-sm text-muted-ink">{funds}</p>
        <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-muted-ink">Freelancer</dt><dd className="font-semibold"><Link href={`/freelancers/${freelancer._id}`} className="text-ink underline underline-offset-4">{freelancer.name}</Link></dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted-ink">Client</dt><dd className="font-semibold text-ink">{task.clientName}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted-ink">Due</dt><dd className="font-semibold text-ink">{shortDate(task.deadline)}</dd></div>
        </dl>
        <details className="mt-5 border-t border-line pt-4 text-sm"><summary className="cursor-pointer font-semibold text-ink">Read the brief</summary><p className="mt-2 whitespace-pre-line leading-6 text-muted-ink">{task.description}</p></details>
      </aside>
    </main>
  );
}
