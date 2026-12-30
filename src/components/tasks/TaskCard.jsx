import Link from "next/link";
import CategoryLabel from "@/components/shared/CategoryLabel";
import StatusBadge from "@/components/shared/StatusBadge";
import { money, shortDate } from "@/lib/format";

export default function TaskCard({ task }) {
  return (
    <Link href={`/tasks/${task._id}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink">
      <div className="flex items-center justify-between gap-3">
        <CategoryLabel name={task.category} />
        {task.match ? <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">{task.match.score}% match</span>
          : <StatusBadge status={task.isExpired ? "expired" : task.status} />}
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug text-ink group-hover:underline group-hover:underline-offset-4">{task.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-ink">{task.description}</p>
      {task.match ? <p className="mt-3 text-sm text-teal-800">Matches your skills: {task.match.matchedSkills.join(", ")}</p>
        : task.skills?.length > 0 && <p className="mt-3 text-sm text-muted-ink">Needs {task.skills.join(", ")}</p>}
      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <span className="font-display text-xl font-bold text-ink">{money(task.budget)}</span>
        <span className="text-sm text-muted-ink">Due {shortDate(task.deadline)}</span>
      </div>
    </Link>
  );
}
