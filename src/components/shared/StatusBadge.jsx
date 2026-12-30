const styles = {
  open: ["Open", "bg-teal-50 text-teal-800"],
  expired: ["Closed", "bg-stone-100 text-stone-600"],
  "In Progress": ["In progress", "bg-amber-50 text-amber-800"],
  Submitted: ["In review", "bg-indigo-50 text-indigo-800"],
  Completed: ["Completed", "bg-slate-100 text-slate-700"],
  pending: ["Pending", "bg-amber-50 text-amber-800"],
  Accepted: ["Hired", "bg-teal-50 text-teal-800"],
  Rejected: ["Declined", "bg-red-50 text-red-800"],
};

export default function StatusBadge({ status }) {
  const [label, className] = styles[status] || [status, "bg-stone-100 text-stone-700"];
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${className}`}>{label}</span>;
}
