import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Avatar from "@/components/shared/Avatar";
import Rating from "@/components/shared/Rating";
import { getFreelancer, getFreelancerReviews } from "@/lib/api/freelancers";
import { money, shortDate } from "@/lib/format";

const loadFreelancer = cache(getFreelancer);

export async function generateMetadata({ params }) {
  const freelancer = await loadFreelancer((await params).id);
  if (!freelancer) return { title: "Freelancer not found" };
  return { title: freelancer.name, description: freelancer.bio?.slice(0, 155), openGraph: { type: "profile" } };
}

export default async function FreelancerProfilePage({ params }) {
  const { id } = await params;
  const freelancer = await loadFreelancer(id);
  if (!freelancer) notFound();
  const reviews = await getFreelancerReviews(id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/freelancers" className="text-sm font-semibold text-[#a63523] hover:underline">All freelancers</Link>
      <header className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
        <Avatar person={freelancer} size={104} />
        <div>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">{freelancer.name}</h1>
          <p className="mt-1 text-lg text-muted-ink">{freelancer.title || "Freelancer"}</p>
          <p className="mt-2"><Rating value={freelancer.rating} count={freelancer.reviewCount} /></p>
        </div>
      </header>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_20rem]">
        <div>
          {freelancer.bio && <p className="max-w-[65ch] text-lg leading-8 text-[#334155]">{freelancer.bio}</p>}
          <h2 className="mt-10 text-2xl font-bold text-ink">Reviews</h2>
          {reviews.length === 0 ? <p className="mt-3 text-muted-ink">No finished projects have been reviewed yet.</p> : (
            <ul className="mt-2 divide-y divide-line">
              {reviews.map((review) => (
                <li key={review._id} className="py-6">
                  <p className="font-semibold text-ink">{review.taskTitle || "Finished project"}</p>
                  <p className="mt-2 leading-7 text-[#334155]">{review.comment}</p>
                  <p className="mt-2 text-sm text-muted-ink">{review.rating} out of 5 from {review.reviewerName}, {shortDate(review.createdAt)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <aside className="panel">
          <dl className="space-y-3 text-sm">
            {[["Hourly rate", freelancer.hourlyRate ? money(freelancer.hourlyRate) : "On request"], ["Projects finished", freelancer.completedJobs], ["Member since", shortDate(freelancer.createdAt)]].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4"><dt className="text-muted-ink">{label}</dt><dd className="font-semibold text-ink">{value}</dd></div>
            ))}
          </dl>
          {freelancer.skills.length > 0 && <><h2 className="mt-6 border-t border-line pt-5 font-bold text-ink">Skills</h2><ul className="mt-3 flex flex-wrap gap-2">{freelancer.skills.map((skill) => <li key={skill} className="rounded-lg border border-line px-2.5 py-1 text-sm text-ink">{skill}</li>)}</ul></>}
          <div className="mt-6 border-t border-line pt-5">
            <h2 className="font-bold text-ink">Work with {freelancer.name.split(" ")[0]}</h2>
            <p className="mt-1.5 text-sm leading-6 text-muted-ink">Post a task that needs these skills. It shows up for freelancers who have them, and they can send you a price.</p>
            <Link href="/dashboard/client/post-task" className="btn btn-primary mt-4 w-full">Post a task</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
