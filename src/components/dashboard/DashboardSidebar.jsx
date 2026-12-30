"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navMap = {
  client: [["Overview", "/dashboard/client"], ["Post a task", "/dashboard/client/post-task"], ["My tasks", "/dashboard/client/my-tasks"], ["Proposals", "/dashboard/client/proposals"]],
  freelancer: [["Overview", "/dashboard/freelancer"], ["Find tasks", "/dashboard/freelancer/tasks"], ["My proposals", "/dashboard/freelancer/proposals"], ["Projects", "/dashboard/freelancer/active"], ["Earnings", "/dashboard/freelancer/earnings"]],
  admin: [["Overview", "/dashboard/admin"], ["Users", "/dashboard/admin/users"], ["Tasks", "/dashboard/admin/tasks"], ["Transactions", "/dashboard/admin/transactions"]],
};

export default function DashboardSidebar({ role }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="border-line max-lg:-mx-4 max-lg:overflow-x-auto max-lg:border-b max-lg:px-4 lg:sticky lg:top-24 lg:border-r lg:pr-5">
      <ul className="flex gap-1 pb-3 lg:flex-col lg:pb-0">
        {(navMap[role] || navMap.client).map(([label, href]) => {
          const active = pathname === href;
          return <li key={href} className="shrink-0"><Link href={href} aria-current={active ? "page" : undefined} className={`block whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${active ? "bg-ink text-white" : "text-muted-ink hover:bg-white hover:text-ink"}`}>{label}</Link></li>;
        })}
      </ul>
    </nav>
  );
}
