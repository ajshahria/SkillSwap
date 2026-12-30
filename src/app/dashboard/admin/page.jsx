import { PageHeader, Stats } from "@/components/dashboard/parts";
import { getStats } from "@/lib/api/stats";
import { money } from "@/lib/format";

export const metadata = { title: "Admin overview" };

export default async function AdminOverviewPage() {
  const stats = await getStats();
  return (
    <>
      <PageHeader title="Platform overview" />
      <Stats items={[["Users", stats.totalUsers], ["Freelancers", stats.totalFreelancers], ["Held funds", money(stats.heldFunds)], ["Released funds", money(stats.totalPayout)]]} />
      <Stats items={[["All tasks", stats.totalTasks], ["Open", stats.openTasks], ["Active", stats.activeTasks], ["Completed", stats.completedTasks]]} />
    </>
  );
}
