"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import { FaGoogle } from "react-icons/fa";
import { toast } from "react-toastify";


export default function GoogleSignInButton() {
  const handleGoogleSignIn = async () => {
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        errorCallbackURL: "/auth/login",
      });

      if (error) {
        toast.error(error.message || "Unable to continue with Google.");
      }
    } catch {
      toast.error("Unable to continue with Google. Please try again.");
    }
  };

  return (
    <Button
      fullWidth
      variant="bordered"
      onPress={handleGoogleSignIn}
      className="h-12 border-rose-200 hover:bg-rose-50"
    >
      <div className="flex items-center gap-3">
        <FaGoogle size={20} />
        <span>Continue with Google</span>
      </div>
    </Button>
  );
}
