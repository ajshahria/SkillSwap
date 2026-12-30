import { PageHeader, Stats } from "@/components/dashboard/parts";
import { getUsers } from "@/lib/api/users";
import ManageUsersTable from "./ManageUsersTable";

export const metadata = { title: "Manage users" };

export default async function ManageUsersPage() {
  const users = await getUsers();
  const count = (role) => users.filter((user) => user.role === role).length;
  return (
    <>
      <PageHeader title="Users" text="Blocking takes effect on the person's next request." />
      <Stats items={[["All users", users.length], ["Clients", count("client")], ["Freelancers", count("freelancer")], ["Blocked", users.filter((user) => user.isBlocked).length]]} />
      <ManageUsersTable users={users} />
    </>
  );
}
