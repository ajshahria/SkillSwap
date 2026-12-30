import Link from "next/link";
import Avatar from "@/components/shared/Avatar";
import Rating from "@/components/shared/Rating";
import { money } from "@/lib/format";

export default function FreelancerCard({ freelancer }) {
  return (
    <Link href={`/freelancers/${freelancer._id}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink">
      <div className="flex gap-4">
        <Avatar person={freelancer} size={64} />
        <div>
          <h3 className="text-lg font-bold text-ink group-hover:underline group-hover:underline-offset-4">{freelancer.name}</h3>
          <p className="text-sm text-muted-ink">{freelancer.title || "Freelancer"}</p>
          <p className="mt-1.5"><Rating value={freelancer.rating} count={freelancer.reviewCount} /></p>
        </div>
      </div>
      <ul aria-label="Skills" className="mt-4 flex flex-wrap gap-1.5">{freelancer.skills.slice(0, 4).map((skill) => <li key={skill} className="rounded-lg bg-paper px-2.5 py-1 text-sm text-ink">{skill}</li>)}</ul>
      <p className="mt-auto pt-4 text-sm text-muted-ink">{freelancer.hourlyRate ? <><span className="font-display text-lg font-bold text-ink">{money(freelancer.hourlyRate)}</span> an hour</> : "Rate on request"}</p>
    </Link>
  );
}
