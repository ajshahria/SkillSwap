import { categories } from "@/lib/categories";

export function readTask(form) {
  return {
    title: form.get("title"), category: form.get("category"), description: form.get("description"),
    budget: Number(form.get("budget")), deadline: form.get("deadline"),
    skills: String(form.get("skills")).split(",").map((skill) => skill.trim()).filter(Boolean),
  };
}

export default function TaskFields({ task = {} }) {
  return (
    <div className="space-y-5">
      <label className="block text-sm font-medium text-ink">Title<input name="title" required minLength={4} maxLength={120} defaultValue={task.title} placeholder="Fix the mobile menu on our website" className="field mt-1.5" /></label>
      <label className="block text-sm font-medium text-ink">What do you need?<textarea name="description" required minLength={20} maxLength={4000} rows={6} defaultValue={task.description} placeholder="What should be delivered, and how will you know it's right?" className="field mt-1.5" /></label>
      <div className="grid gap-5 sm:grid-cols-3">
        <label className="text-sm font-medium text-ink">Category<select name="category" required defaultValue={task.category || ""} className="field mt-1.5 cursor-pointer"><option value="" disabled>Choose one</option>{categories.map(({ name }) => <option key={name}>{name}</option>)}</select></label>
        <label className="text-sm font-medium text-ink">Budget (USD)<input name="budget" type="number" min="1" step="0.01" required defaultValue={task.budget} className="field mt-1.5" /></label>
        <label className="text-sm font-medium text-ink">Deadline<input name="deadline" type="date" required defaultValue={task.deadline && new Date(task.deadline).toISOString().slice(0, 10)} className="field mt-1.5" /></label>
      </div>
      <label className="block text-sm font-medium text-ink">Skills, separated by commas (optional)<input name="skills" defaultValue={task.skills?.join(", ")} placeholder="React, Accessibility" className="field mt-1.5" /></label>
    </div>
  );
}
