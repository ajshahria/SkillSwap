import { getFreelancers } from "@/lib/api/freelancers";
import { getTasks } from "@/lib/api/task";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const pages = ["", "/tasks", "/freelancers", "/how-it-works", "/pricing"].map((path) => ({ url: `${siteUrl}${path}` }));
  const [{ tasks }, freelancers] = await Promise.all([getTasks("status=open&limit=100"), getFreelancers()]);
  return [
    ...pages,
    ...tasks.map((task) => ({ url: `${siteUrl}/tasks/${task._id}`, lastModified: task.createdAt })),
    ...freelancers.map((freelancer) => ({ url: `${siteUrl}/freelancers/${freelancer._id}` })),
  ];
}
