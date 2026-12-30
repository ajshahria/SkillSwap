import { DataTable, Empty, PageHeader } from "@/components/dashboard/parts";
import { getPayments } from "@/lib/api/payments";
import { money, shortDate } from "@/lib/format";

export const metadata = { title: "Transactions" };
const states = { held: "Held", released: "Released", refunded: "Refunded", refund_due: "Refund pending" };

export default async function TransactionsPage() {
  const payments = await getPayments();
  return (
    <>
      <PageHeader title="Transactions" text="Every payment, including any that were refunded." />
      {payments.length === 0 ? <Empty title="No transactions yet" text="Payments appear here when a client hires a freelancer." />
        : <DataTable caption="Transactions" columns={["Project", "Client", "Freelancer", "Amount", "Paid", "State"]} rows={payments.map((row) => ({ key: row._id, cells: [row.taskTitle || "Project", row.clientEmail, row.freelancerEmail, money(row.amount), shortDate(row.paidAt), states[row.escrowStatus]] }))} />}
    </>
  );
}
