import Link from "next/link";
import { DataTable, Empty, PageHeader, Stats } from "@/components/dashboard/parts";
import { getPayments } from "@/lib/api/payments";
import { money, shortDate } from "@/lib/format";

export const metadata = { title: "Earnings" };

export default async function EarningsPage() {
  const payments = (await getPayments()).filter((row) => row.paymentStatus === "paid");
  const total = (escrow) => payments.filter((row) => row.escrowStatus === escrow).reduce((sum, row) => sum + row.amount, 0);
  const released = payments.filter((row) => row.escrowStatus === "released").length;
  return (
    <>
      <PageHeader title="Earnings" text="Money is held when a client hires you and released when they approve your work." />
      <Stats items={[["Released", money(total("released"))], ["Held", money(total("held"))], ["Paid projects", released], ["Average project", money(released ? Math.round(total("released") / released) : 0)]]} />
      {payments.length === 0 ? <Empty title="No earnings yet" text="Your first project will show up here as soon as a client hires you." href="/dashboard/freelancer/tasks" action="Find tasks" />
        : <DataTable caption="Earnings" columns={["Project", "Amount", "Client paid", "State"]} rows={payments.map((row) => ({ key: row._id, cells: [<Link key="task" href={`/projects/${row.taskId}`} className="underline-offset-4 hover:underline">{row.taskTitle || "Project"}</Link>, money(row.amount), shortDate(row.paidAt), row.escrowStatus === "held" ? "Held" : "Released"] }))} />}
    </>
  );
}
