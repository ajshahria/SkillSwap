import SignupForm from "@/components/authentication/SignupForm";
import { safeRedirect } from "@/lib/safe-redirect";

export const metadata = { title: "Sign up" };

export default async function SignupPage({ searchParams }) {
  return <SignupForm redirectTo={safeRedirect((await searchParams).redirect)} />;
}
