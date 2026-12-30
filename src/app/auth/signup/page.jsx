import SignupForm from "@/components/authentication/SignupForm";
import { safeRedirect } from "@/lib/safe-redirect";

export const metadata = { title: "Sign up" };

export default async function SignupPage({ searchParams }) {
  const { redirect, role } = await searchParams;
  return <SignupForm redirectTo={safeRedirect(redirect)} defaultRole={role === "freelancer" ? "freelancer" : "client"} />;
}
