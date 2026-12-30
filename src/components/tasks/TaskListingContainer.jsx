"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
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

  return (
    <>
      <form role="search" onSubmit={(event) => { event.preventDefault(); update({}); }} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <label className="text-sm font-medium text-ink sm:col-span-2 lg:col-span-1">Search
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
      <p role="status" className="mt-6 text-sm text-muted-ink">{total === 1 ? "1 task" : `${total} tasks`}</p>
      <div className={`mt-4 transition-opacity ${isPending ? "opacity-50" : ""}`}>
        {tasks.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{tasks.map((task) => <TaskCard key={task._id} task={task} />)}</div> : (
          <div className="panel py-14 text-center">
            <h2 className="text-xl font-bold text-ink">No tasks match these filters</h2>
            <p className="mt-2 text-muted-ink">Try a broader search, or start again.</p>
            <button type="button" onClick={() => { clearTimeout(timer.current); setSearch(""); startTransition(() => router.replace("/tasks")); }} className="btn btn-outline mt-5">Clear filters</button>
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
