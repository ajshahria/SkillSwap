import FreelancerCard from "@/components/freelancers/FreelancerCard";
import { getFreelancers } from "@/lib/api/freelancers";

export const metadata = { title: "Browse freelancers", description: "Freelancers with skills, rates and reviews from finished projects." };

export default async function FreelancersPage() {
  const freelancers = await getFreelancers();
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold text-ink sm:text-4xl">Find someone for the job</h1>
      <p className="mt-3 max-w-xl text-muted-ink">Ratings come only from clients who finished a project here.</p>
      {freelancers.length ? <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{freelancers.map((freelancer) => <FreelancerCard key={freelancer._id} freelancer={freelancer} />)}</div>
        : <p className="panel mt-8 text-muted-ink">No freelancers have joined yet.</p>}
    </main>
  );
}
