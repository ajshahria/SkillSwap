"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import GoogleSignInButton from "./GoogleSignInBtn";
import PasswordField from "./PasswordField";

export default function LoginForm({ redirectTo }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    const { data, error } = await authClient.signIn.email({ email: form.get("email"), password: form.get("password") });
    setLoading(false);
    if (error) return toast.error(error.message || "Email or password is incorrect");
    router.push(redirectTo === "/" ? `/dashboard/${data.user.role}` : redirectTo);
    router.refresh();
  };

  return (
    <section className="panel">
      <h1 className="text-3xl font-bold text-ink">Log in</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <label className="block text-sm font-medium text-ink">Email<input name="email" type="email" autoComplete="email" required className="field mt-1.5" /></label>
        <PasswordField autoComplete="current-password" />
        <button type="submit" disabled={loading} className="btn btn-primary w-full">{loading ? "Logging in…" : "Log in"}</button>
      </form>
      <div className="my-5 border-t border-line" />
      <GoogleSignInButton callbackURL={redirectTo} />
      <p className="mt-6 text-sm text-muted-ink">New here? <Link href={`/auth/signup?redirect=${encodeURIComponent(redirectTo)}`} className="font-semibold text-ink underline underline-offset-4">Create an account</Link></p>
    </section>
  );
}
