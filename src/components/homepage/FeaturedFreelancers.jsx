import { getFreelancers } from '@/lib/actions/freelancer';
import FreelancerCard from '../freelancers/FreelancerCard';

export default async function FeaturedFreelancers() {
  const freelancers = await getFreelancers();
  const featuredFreelancers = freelancers.slice(0, 6);

  return (
    <section className="bg-[#f8f6f2] py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <span className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-semibold text-[#0f766e]">
            Proven professionals
          </span>
          <h2 className="mb-3 mt-5 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Top Rated Freelancers
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            Meet specialists with strong client ratings, practical skills, and a track record of delivering excellent work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredFreelancers.map((freelancer) => (
            <FreelancerCard
              freelancer={freelancer}
              key={freelancer._id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
