import LoginForm from "@/components/authentication/LoginForm";
import DemoLogin from "@/components/shared/DemoLogin";
import { safeRedirect } from "@/lib/safe-redirect";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  const { redirect, demo } = await searchParams;
  return (
    <>
      {demo === "unavailable" && <p role="alert" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">The demo accounts aren&apos;t set up yet. You can still create your own account.</p>}
      <DemoLogin />
      <LoginForm redirectTo={safeRedirect(redirect)} />
    </>
  );
}
