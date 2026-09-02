import { getTaskById } from '@/lib/api/task';
import { getUserSession } from '@/lib/core/session';
import { redirect } from 'next/navigation';
import { Calendar, DollarSign, Tag, User, CheckCircle } from 'lucide-react';
import TaskProposalForm from '@/components/tasks/TaskProposalForm';
import { getProposalsByFreelancerEmail } from '@/lib/api/proposals';

export default async function ProposalPage({ params }) {
  const { id } = await params;
  const user = await getUserSession();
  const task = await getTaskById(id);

  if (!user) redirect(`/auth/login?redirect=/tasks/${id}/proposal`);
  if (user?.role !== "freelancer") redirect("/unauthorized");

  const proposals = await getProposalsByFreelancerEmail(user.email);

  const alreadyApplied = proposals?.some((proposal) => proposal.taskId === id);

  return (
    <div style={{ background: "#faf8f5", minHeight: "100vh" }} className="px-4 py-12">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest mb-3" style={{ background: "#fde8e4", color: "#c2412d" }}>
            ✦ Submit Proposal
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: "#1a1919" }}>
            Apply for this Task
          </h1>
          <p className="mt-1 text-sm" style={{ color: "#6b7280" }}>
            Review the task details and submit your best proposal
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">

          {/* LEFT: Task Details */}
          <div className="lg:col-span-2">
            <div className="sticky top-20 rounded-2xl border shadow shadow-[#0f766e40] p-6" style={{ background: "#fff",  }}>
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: "#fde8e4", color: "#0f766e" }}>
                <Tag size={11} /> {task?.category}
              </div>
              <h2 className="mb-3 text-lg font-bold leading-snug" style={{ color: "#172554" }}>
                {task?.title}
              </h2>
              <p className="mb-5 text-sm leading-relaxed" style={{ color: "#6b7280" }}>
                {task?.description}
              </p>
              <div className="space-y-3 border-t pt-4" style={{ borderColor: "#fde8e4" }}>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex size-7 items-center justify-center rounded-lg" style={{ background: "#fde8e4" }}>
                    <DollarSign size={13} color="#c2412d" />
                  </div>
                  <span style={{ color: "#6b7280" }}>Budget:</span>
                  <span className="font-semibold" style={{ color: "#111827" }}>${task?.budget}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex size-7 items-center justify-center rounded-lg" style={{ background: "#fde8e4" }}>
                    <Calendar size={13} color="#c2412d" />
                  </div>
                  <span style={{ color: "#6b7280" }}>Deadline:</span>
                  <span className="font-semibold" style={{ color: "#111827" }}>
                    {new Date(task?.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex size-7 items-center justify-center rounded-lg" style={{ background: "#fde8e4" }}>
                    <User size={13} color="#c2412d" />
                  </div>
                  <span style={{ color: "#6b7280" }}>Client:</span>
                  <span className="font-semibold" style={{ color: "#111827" }}>{task?.clientName}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Proposal Form or Limit */}
          <div className="lg:col-span-3">

            {alreadyApplied ? (
              
              <div className="rounded-2xl border p-8 text-center" style={{ background: "#fff", borderColor: "#fecaca" }}>
                <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full" style={{ background: "#fef2f2" }}>
                  <CheckCircle size={26} color="#c2412d" />
                </div>
                <h3 className="mb-2 text-lg font-bold" style={{ color: "#FFBD58" }}>
                  Proposal Already Submitted
                </h3>
                <p className="mb-6 text-sm leading-relaxed" style={{ color: "#6b7280" }}>
                  You can submit only one proposal for each task. Track its status from your freelancer dashboard.
                </p>
              </div>
            ) : (
              /* Proposal Form */
              <div className="rounded-2xl border p-6" style={{ background: "#fff", borderColor: "#fde8e4" }}>
                <h3 className="mb-5 text-lg font-bold" style={{ color: "#0f172a" }}>Your Proposal</h3>
                <TaskProposalForm
                  taskId={task?._id?.toString() || id}
                  taskTitle={task?.title}
                  clientId={task?.clientId}
                  clientName={task?.clientName}
                  clientEmail={task?.clientEmail}
                  freelancerId={user?.id}
                  freelancerName={user?.name}
                  freelancerEmail={user?.email}
                />
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
