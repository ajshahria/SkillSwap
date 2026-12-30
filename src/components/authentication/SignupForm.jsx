"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import GoogleSignInButton from "./GoogleSignInBtn";
import PasswordField from "./PasswordField";

const roles = [["client", "I need work done", "Post tasks and hire"], ["freelancer", "I want to work", "Send proposals and earn"]];

export default function SignupForm({ redirectTo, defaultRole }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const role = form.get("role");
    setLoading(true);
    const { error } = await authClient.signUp.email({ name: form.get("name"), email: form.get("email"), password: form.get("password"), role });
    setLoading(false);
    if (error) return toast.error(error.message || "We couldn't create your account");
    toast.success("Welcome to SkillSwap");
    router.push(redirectTo === "/" ? (role === "freelancer" ? "/profile" : "/dashboard/client") : redirectTo);
    router.refresh();
  };

  return (
    <section className="panel">
      <h1 className="text-3xl font-bold text-ink">Create your account</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <fieldset>
          <legend className="text-sm font-medium text-ink">What brings you here?</legend>
          <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
            {roles.map(([value, label, hint]) => (
              <label key={value} className="cursor-pointer rounded-xl border border-line p-3.5 has-checked:border-ink has-checked:bg-paper has-focus-visible:outline-3 has-focus-visible:outline-teal">
                <span className="flex items-center gap-2.5 text-sm font-semibold text-ink"><input type="radio" name="role" value={value} defaultChecked={value === defaultRole} className="size-4 accent-[#c2412d]" /> {label}</span>
                <span className="mt-1 block pl-6.5 text-sm text-muted-ink">{hint}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block text-sm font-medium text-ink">Name<input name="name" autoComplete="name" required minLength={2} maxLength={80} className="field mt-1.5" /></label>
        <label className="block text-sm font-medium text-ink">Email<input name="email" type="email" autoComplete="email" required className="field mt-1.5" /></label>
        <PasswordField autoComplete="new-password" minLength={8} hint="At least 8 characters" />
        <button type="submit" disabled={loading} className="btn btn-primary w-full">{loading ? "Creating account…" : "Create account"}</button>
      </form>
      <div className="my-5 border-t border-line" />
      <GoogleSignInButton />
      <p className="mt-2 text-sm text-muted-ink">Google sign-up creates a client account.</p>
      <p className="mt-6 text-sm text-muted-ink">Already have an account? <Link href={`/auth/login?redirect=${encodeURIComponent(redirectTo)}`} className="font-semibold text-ink underline underline-offset-4">Log in</Link></p>
    </section>
  );
}
