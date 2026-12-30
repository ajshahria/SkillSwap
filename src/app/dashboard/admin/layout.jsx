import { requiredRole } from "@/lib/core/session";

export default async function Layout({ children }) {
  await requiredRole("admin");
  return children;
}
