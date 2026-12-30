import Link from "next/link";
import Lifecycle from "@/components/homepage/Lifecycle";

export const metadata = { title: "How it works", description: "From posting a task to releasing the payment, and what happens if the work isn't right." };

const faqs = [
  ["When does the freelancer get the money?", "When you approve the delivered work. Until then it is marked as held. This is a portfolio project running in Stripe test mode, so the ledger is real but no money moves."],
  ["What if the work isn't what I asked for?", "Request changes and say what to fix. The project goes back to the freelancer and the payment stays held. You can do this more than once."],
  ["Can two freelancers be hired for one task?", "No. If two payments arrive at the same moment, the first one wins and the other is refunded automatically."],
  ["Who can see our messages and the delivered work?", "The client, the freelancer and site admins. Delivery links and email addresses never appear on public pages."],
  ["Where do ratings come from?", "Only from clients who finished a project here, with one review per project."],
  ["What does it cost?", "Clients pay nothing beyond the price they agree. Freelancers can send five proposals a month for free, and more with a paid plan."],
];

export default function HowItWorksPage() {
  return (
      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h1 className="text-3xl font-bold leading-tight text-ink sm:text-5xl">The money follows the work</h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-muted-ink">Post a task with a budget and a deadline. Freelancers send a price, a timeframe and a message. From there, every project takes the same four steps.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/dashboard/client/post-task" className="btn btn-primary">Post a task</Link><Link href="/tasks" className="btn btn-outline">Find work</Link></div>
          </div>
          <Lifecycle />
        </div>
        <section className="mt-20 grid items-start gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-bold text-ink">Good questions</h2>
            <p className="mt-3 max-w-md leading-7 text-muted-ink">What happens to your money, your messages and your reviews.</p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-ink">{question}<span aria-hidden className="text-xl text-coral transition-transform group-open:rotate-45">+</span></summary>
                <p className="pb-5 leading-7 text-muted-ink">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
  );
}
