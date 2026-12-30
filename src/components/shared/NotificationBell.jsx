"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { getNotifications, markNotificationsRead } from "@/lib/actions/notifications";
import { dateTime } from "@/lib/format";

const text = {
  hired: "hired you for", delivered: "delivered work on", changes_requested: "asked for changes on", approved: "approved your work on",
  reviewed: "reviewed your work on", message: "sent a message about", proposal_received: "sent a proposal for", proposal_declined: "chose someone else for",
};
const hrefFor = (item) =>
  item.type === "proposal_received" ? "/dashboard/client/proposals" : item.type === "proposal_declined" ? "/dashboard/freelancer/proposals" : `/projects/${item.taskId}`;

export default function NotificationBell() {
  const [data, setData] = useState({ unread: 0, items: [] });
  const [open, setOpen] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    const load = () => { if (!document.hidden) getNotifications().then(setData).catch(() => {}); };
    load();
    const timer = setInterval(load, 60000);
    const close = (event) => { if (event.key === "Escape" || (event.type === "mousedown" && !root.current?.contains(event.target))) setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { clearInterval(timer); document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, []);

  const toggle = () => {
    setOpen(!open);
    if (!open && data.unread) {
      markNotificationsRead();
      setData((current) => ({ ...current, unread: 0 }));
    }
  };

  return (
    <div className="relative" ref={root}>
      <button type="button" onClick={toggle} aria-expanded={open} aria-label={data.unread ? `Notifications, ${data.unread} unread` : "Notifications"} className="relative grid size-11 cursor-pointer place-items-center rounded-xl text-ink hover:bg-tint">
        <Bell size={20} aria-hidden />
        {data.unread > 0 && <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-[11px] font-bold text-white">{data.unread > 9 ? "9+" : data.unread}</span>}
      </button>
      {open && (
        <div className="fixed inset-x-3 top-16 z-50 max-h-[70vh] overflow-y-auto rounded-2xl border border-line bg-white p-2 shadow-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-96">
          {data.items.length === 0 ? <p className="p-4 text-sm text-muted-ink">Nothing yet. Updates about your tasks and projects appear here.</p> : (
            <ul>
              {data.items.map((item) => (
                <li key={item._id}>
                  <Link href={hrefFor(item)} onClick={() => setOpen(false)} className="block rounded-xl p-3 text-sm hover:bg-paper">
                    <span className="font-semibold text-ink">{item.actorName}</span> {text[item.type] || "updated"} <span className="font-semibold text-ink">{item.taskTitle}</span>
                    <span className="mt-1 block text-xs text-muted-ink">{dateTime(item.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
