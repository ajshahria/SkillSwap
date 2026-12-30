import EditProfileModal from "@/components/profile/EditProfileModal";
import Avatar from "@/components/shared/Avatar";
import Rating from "@/components/shared/Rating";
import { protectedFetch } from "@/lib/core/server";
import { money, shortDate } from "@/lib/format";

export const metadata = { title: "My profile", robots: { index: false } };

export default async function ProfilePage() {
  const user = await protectedFetch("/api/users/me");
  const isFreelancer = user.role === "freelancer";
  const rows = [["Email", user.email], ["Account", user.role[0].toUpperCase() + user.role.slice(1)], ["Joined", shortDate(user.createdAt)], ...(isFreelancer ? [["Hourly rate", user.hourlyRate ? money(user.hourlyRate) : "Not set"], ["Skills", user.skills?.join(", ") || "None yet. Add some to get matched with tasks."]] : [])];
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="max-w-2xl">
      <header className="flex items-center gap-5">
        <Avatar person={user} size={88} />
        <div><h1 className="text-3xl font-bold text-ink">{user.name}</h1>{isFreelancer && <><p className="mt-1 text-muted-ink">{user.title || "Freelancer"}</p><p className="mt-1"><Rating value={user.rating} count={user.reviewCount} /></p></>}</div>
      </header>
      {user.bio && <p className="mt-6 leading-7 text-[#334155]">{user.bio}</p>}
      <dl className="panel mt-8 space-y-4 text-sm">{rows.map(([label, value]) => <div key={label} className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-8"><dt className="text-muted-ink">{label}</dt><dd className="font-semibold text-ink sm:text-right">{value}</dd></div>)}</dl>
      <div className="mt-6">{user.isDemo ? <p className="text-sm text-muted-ink">Demo profiles can&apos;t be edited.</p> : <EditProfileModal user={user} />}</div>
      </div>
    </main>
  );
}
