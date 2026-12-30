import { redirect } from "next/navigation";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { getUserSession } from "@/lib/core/session";

export const metadata = { robots: { index: false, follow: false } };

export default async function DashboardLayout({ children }) {
  const user = await getUserSession();
  if (!user) redirect("/auth/login");
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-start gap-6 px-4 py-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
      <DashboardSidebar role={user.role} />
      <main className="space-y-8">
        {user.isDemo && <p className="rounded-xl bg-tint px-4 py-3 text-sm text-[#7a2618]">You&apos;re in a shared demo account with sample data. {user.role === "admin" ? "It is read-only." : "Other visitors can see what you change."}</p>}
        {children}
      </main>
    </div>
  );
}
