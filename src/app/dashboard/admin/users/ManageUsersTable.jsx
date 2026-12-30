"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { DataTable } from "@/components/dashboard/parts";
import { updateUserBlockStatus } from "@/lib/actions/users";

export default function ManageUsersTable({ users }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState("");
  const keyword = search.toLowerCase();
  const visible = users.filter((user) => `${user.name} ${user.email}`.toLowerCase().includes(keyword));

  const toggle = async (user) => {
    setLoadingId(user._id);
    const { error } = await updateUserBlockStatus(user._id, !user.isBlocked);
    setLoadingId("");
    if (error) return toast.error(error);
    toast.success(user.isBlocked ? `${user.name} can sign in again` : `${user.name} is blocked`);
    router.refresh();
  };

  return (
    <>
      <label className="block max-w-sm text-sm font-medium text-ink">Search users<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} className="field mt-1.5" /></label>
      <DataTable caption="Users" columns={["Name", "Email", "Role", "Status", "Actions"]} rows={visible.map((user) => ({
        key: user._id,
        cells: [user.name, user.email, <span key="role" className="capitalize">{user.role}</span>, user.isBlocked ? <span key="state" className="font-semibold text-red-700">Blocked</span> : "Active",
          user.role === "admin" ? "" : <button key="action" type="button" disabled={loadingId === user._id} onClick={() => toggle(user)} className="btn btn-outline">{user.isBlocked ? "Unblock" : "Block"}</button>],
      }))} />
    </>
  );
}
