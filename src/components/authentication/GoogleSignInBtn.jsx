"use client";

import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function GoogleSignInButton({ callbackURL = "/" }) {
  const signIn = async () => {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL, errorCallbackURL: "/auth/login" });
    if (error) toast.error(error.message || "We couldn't reach Google. Please try again.");
  };
  return <button type="button" onClick={signIn} className="btn btn-outline w-full"><FcGoogle size={20} aria-hidden /> Continue with Google</button>;
}
