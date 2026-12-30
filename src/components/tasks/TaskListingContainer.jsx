"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import TaskCard from "./TaskCard";
import { categories } from "@/lib/categories";

const selects = [
  { key: "status", label: "Status", options: [["open", "Open"], ["In Progress", "In progress"], ["Submitted", "In review"], ["Completed", "Completed"], ["all", "Any status"]] },
  { key: "category", label: "Category", options: [["", "Any category"], ...categories.map(({ name }) => [name, name])] },
  { key: "budget", label: "Budget", options: [["", "Any budget"], ["0-150", "Up to $150"], ["150-300", "$150 to $300"], ["300-500", "$300 to $500"], ["500-99999", "$500 and up"]] },
  { key: "sort", label: "Sort by", options: [["newest", "Newest"], ["budget", "Highest budget"], ["deadline", "Due soonest"]] },
];

export default function TaskListingContainer({ tasks, total, totalPages, filters }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(filters.search);
  const timer = useRef(null);

  const update = (changes) => {
    clearTimeout(timer.current);
    const next = { ...filters, search, page: 1, ...changes };
    const query = new URLSearchParams(Object.entries(next).filter(([, value]) => value && value !== 1));
    startTransition(() => router.replace(`/tasks?${query}`, { scroll: "page" in changes }));
  };

  const handleSearch = (value) => {
    setSearch(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => update({ search: value }), 350);
  };

  // Following a link cancels a search that is still waiting, or it would pull the visitor back here.
  useEffect(() => {
    const cancel = (event) => { if (event.target.closest("a")) clearTimeout(timer.current); };
    document.addEventListener("click", cancel, true);
    return () => { document.removeEventListener("click", cancel, true); clearTimeout(timer.current); };
  }, []);

  const remove = (key, initial) => {
    if (key === "search") setSearch("");
    update({ [key]: initial });
  };
  const clear = () => { clearTimeout(timer.current); setSearch(""); startTransition(() => router.replace("/tasks")); };
  const applied = [
    ...(filters.search ? [{ key: "search", label: `"${filters.search}"`, initial: "" }] : []),
    ...selects.slice(0, 3).filter(({ key, options }) => filters[key] !== options[0][0])
      .map(({ key, options }) => ({ key, label: options.find(([value]) => value === filters[key])?.[1] || filters[key], initial: options[0][0] })),
  ];

  return (
    <>
      <form role="search" onSubmit={(event) => { event.preventDefault(); update({}); }} className="grid grid-cols-2 gap-3 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <label className="text-sm font-medium text-ink col-span-2 lg:col-span-1">Search
          <input type="search" value={search} onChange={(event) => handleSearch(event.target.value)} placeholder="Skill, title or keyword" className="field mt-1.5" />
        </label>
        {selects.map(({ key, label, options }) => (
          <label key={key} className="text-sm font-medium text-ink">{label}
            <select value={filters[key]} onChange={(event) => update({ [key]: event.target.value })} className="field mt-1.5 cursor-pointer">
              {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
            </select>
          </label>
        ))}
      </form>
      <div className="mt-6 flex min-h-9 flex-wrap items-center gap-2">
        <p role="status" className="mr-2 text-sm text-muted-ink">{total === 1 ? "1 task" : `${total} tasks`}</p>
        {applied.map(({ key, label, initial }) => <button key={key} type="button" onClick={() => remove(key, initial)} aria-label={`Remove filter: ${label}`} className="flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-sm text-ink hover:border-ink">{label} <X size={14} aria-hidden /></button>)}
        {applied.length > 1 && <button type="button" onClick={clear} className="min-h-9 cursor-pointer px-2 text-sm font-semibold text-[#a63523] hover:underline">Clear all</button>}
      </div>
      <div className={`mt-4 transition-opacity ${isPending ? "opacity-50" : ""}`}>
        {tasks.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{tasks.map((task) => <TaskCard key={task._id} task={task} />)}</div> : (
          <div className="panel py-14 text-center">
            {applied.length ? <>
            <h2 className="text-xl font-bold text-ink">No tasks match these filters</h2>
            <p className="mt-2 text-muted-ink">Try a broader search, or start again.</p>
            <button type="button" onClick={clear} className="btn btn-outline mt-5">Clear filters</button>
            </> : <>
            <h2 className="text-xl font-bold text-ink">Nothing is open right now</h2>
            <p className="mt-2 text-muted-ink">Every posted task has been filled or has passed its deadline.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3"><Link href="/dashboard/client/post-task" className="btn btn-primary">Post a task</Link><button type="button" onClick={() => update({ status: "all" })} className="btn btn-outline">See past tasks</button></div>
            </>}
          </div>
        )}
      </div>
      {totalPages > 1 && (
        <nav aria-label="Pages" className="mt-10 flex items-center justify-center gap-4">
          <button type="button" className="btn btn-outline" disabled={filters.page <= 1} onClick={() => update({ page: filters.page - 1 })}>Previous</button>
          <span className="text-sm text-muted-ink">Page {filters.page} of {totalPages}</span>
          <button type="button" className="btn btn-outline" disabled={filters.page >= totalPages} onClick={() => update({ page: filters.page + 1 })}>Next</button>
        </nav>
      )}
    </>
  );
}
