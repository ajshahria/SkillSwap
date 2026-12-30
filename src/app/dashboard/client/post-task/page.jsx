import { PageHeader } from "@/components/dashboard/parts";
import PostTaskForm from "./PostTaskForm";

export const metadata = { title: "Post a task" };

export default function PostTaskPage() {
  return <><PageHeader title="Post a task" text="Skills help the right freelancers find it. You pay nothing until you hire." /><PostTaskForm /></>;
}
