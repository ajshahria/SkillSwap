"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import { FaGoogle } from "react-icons/fa";
import { toast } from "react-toastify";


export default function GoogleSignInButton() {
  const enabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true";
  const handleGoogleSignIn = async() => {
        if (!enabled) {
          toast.info("Google sign-in will be available after OAuth credentials are configured.");
          return;
        }
        const data = await authClient.signIn.social({
          provider: "google",
          callbackURL: "/"
        })
        if (data) {
          toast.success("  Signing in...")
        }
  };

  return (
    <Button
      fullWidth
      variant="bordered"
      onPress={handleGoogleSignIn}
      className="h-12 border-green-200 hover:bg-green-50"
      isDisabled={!enabled}
    >
      <div className="flex items-center gap-3">
        <FaGoogle size={20} />
        <span>{enabled ? "Continue with Google" : "Google sign-in not configured"}</span>
      </div>
    </Button>
  );
}
