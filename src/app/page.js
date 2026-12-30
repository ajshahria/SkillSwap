import Link from "next/link";
import { Star } from "lucide-react";
import FreelancerCard from "@/components/freelancers/FreelancerCard";
import Lifecycle from "@/components/homepage/Lifecycle";
import DemoLogin from "@/components/shared/DemoLogin";
import TaskCard from "@/components/tasks/TaskCard";
import { getFreelancers } from "@/lib/api/freelancers";
import { getStats } from "@/lib/api/stats";
import { getTasks } from "@/lib/api/task";
import { categories } from "@/lib/categories";
import { demoEnabled } from "@/lib/demo";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [open, freelancers, { latestReviews = [] }] = await Promise.all([getTasks("status=open&limit=6"), getFreelancers(), getStats()]);

  // With nothing open, recent tasks still show visitors what gets posted here.
  const { tasks } = open.tasks.length ? open : await getTasks("status=all&limit=3");

  return (
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl xl:text-6xl">Small tasks. Paid when the work is right.</h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted-ink">Post a task, compare proposals and hire a freelancer. Your payment is held until you approve what they deliver.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard/client/post-task" className="btn btn-primary">Post a task</Link>
              <Link href="/tasks" className="btn btn-outline">Find work</Link>
            </div>
          </div>
          <Lifecycle />
        </section>

        {demoEnabled() && <div className="mx-auto max-w-7xl px-4 pb-14"><DemoLogin /></div>}

        <section className="border-y border-line bg-white py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-ink">{open.tasks.length ? "Open right now" : "Recently posted"}</h2>
                {!open.tasks.length && <p className="mt-2 text-muted-ink">Nothing is open right now. These are the latest tasks people posted.</p>}
              </div>
              <Link href={open.tasks.length ? "/tasks" : "/tasks?status=all"} className="font-semibold text-[#a63523] underline-offset-4 hover:underline">See all tasks</Link>
            </div>
            {open.tasks.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">
              {categories.map(({ name, icon: Icon }) => (
                <li key={name}><Link href={`/tasks?category=${name}`} className="flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium text-ink hover:border-ink"><Icon size={16} aria-hidden /> {name}</Link></li>
              ))}
            </ul>}
            {tasks.length ? <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{tasks.map((task) => <TaskCard key={task._id} task={task} />)}</div>
              : <p className="mt-8 text-muted-ink">No open tasks at the moment. Post the first one and freelancers will see it here.</p>}
          </div>
        </section>

        {freelancers.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-bold text-ink">People you can hire</h2>
              <Link href="/freelancers" className="font-semibold text-[#a63523] underline-offset-4 hover:underline">See all freelancers</Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{freelancers.slice(0, 6).map((freelancer, index) => <div key={freelancer._id} className={index > 2 ? "max-md:hidden" : undefined}><FreelancerCard freelancer={freelancer} /></div>)}</div>
          </section>
        )}

        {latestReviews.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 pb-20">
            <h2 className="text-3xl font-bold text-ink">From finished projects</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {latestReviews.map((review) => (
                <li key={review._id} className="border-t-2 border-ink pt-5">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-ink"><Star size={16} aria-hidden className="fill-amber-400 text-amber-500" /> {review.rating} out of 5</p>
                  <blockquote className="mt-3 leading-7 text-ink">{review.comment}</blockquote>
                  <p className="mt-3 text-sm text-muted-ink">{review.reviewerName}{review.taskTitle && `, ${review.taskTitle}`}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-label="Get started" className="mx-auto grid max-w-7xl gap-5 px-4 pb-20 md:grid-cols-2">
          <div className="rounded-3xl bg-tint p-7 sm:p-9">
            <h2 className="text-2xl font-bold text-ink">Need something done?</h2>
            <p className="mt-3 max-w-md leading-7 text-[#334155]">Describe the task, set a budget and a deadline, and compare what freelancers send you. Posting is free.</p>
            <Link href="/dashboard/client/post-task" className="btn btn-primary mt-6">Post a task</Link>
          </div>
          <div className="rounded-3xl bg-[#dcebe6] p-7 sm:p-9">
            <h2 className="text-2xl font-bold text-ink">Looking for work?</h2>
            <p className="mt-3 max-w-md leading-7 text-[#334155]">Add your skills and see the tasks that fit. The client pays before you start, so the money is already there.</p>
            <Link href="/auth/signup?role=freelancer" className="btn btn-dark mt-6">Join as a freelancer</Link>
          </div>
        </section>
      </main>
  );
}
