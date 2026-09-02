"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";
import { Eye, EyeSlash, Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";

import { authClient } from "@/lib/auth-client";
import GoogleSignInButton from "@/components/authentication/GoogleSignInBtn";
import { toast } from "sonner";

export default function SignupPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [role, setRole] = useState("client");

  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const user = Object.fromEntries(formData.entries());

    const { data, error } = await authClient.signUp.email({
      name: user.name,
      email: user.email,
      image: user.image,
      password: user.password,
      role,
      plan: role === "freelancer" ? "freelancer_basic" : "",
    });

   if (data) {
  toast.success(
    "Account created successfully 🎉"
     );
     

  setTimeout(() => {
    router.push(role === "freelancer" ? "/dashboard/freelancer" : redirectTo)
  }, 1500);

  return;
}

   if (error) {
  toast.error(
    error.message ||
      "Failed to create account"
  );
}
  };

  return (
    <section className="min-h-screen bg-[#f8f6f2]">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden items-center px-8 py-16 lg:flex"
        >
          <div>
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#1e3a5f] text-white">
                <BriefcaseBusiness size={30} />
              </div>

              <div>
                <h2 className="text-3xl font-bold text-[#1e3a5f]">
                  SkillSwap
                </h2>

                <p className="text-sm text-gray-500">
                  Freelance Micro-Task Platform
                </p>
              </div>
            </div>

            <h1 className="max-w-xl text-5xl font-bold leading-tight text-[#111827]">
              Turn Your Skills Into
              <span className="block text-[#1e3a5f]">
                Real Opportunities.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
              Join thousands of freelancers and
              clients. Post tasks, submit
              proposals, collaborate, and get
              paid securely.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Secure Stripe Payments",
                "Verified Freelancers",
                "Fast Hiring Process",
                "Client & Freelancer Dashboards",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <ShieldCheck
                    size={20}
                    className="text-[#14b8a6]"
                  />

                  <span className="text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex gap-8">
              <div>
                <h3 className="text-3xl font-bold text-[#1e3a5f]">
                  1200+
                </h3>

                <p className="text-gray-500">
                  Tasks Posted
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#1e3a5f]">
                  450+
                </h3>

                <p className="text-gray-500">
                  Freelancers
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#1e3a5f]">
                  98%
                </h3>

                <p className="text-gray-500">
                  Success Rate
                </p>
              </div>
            </div>

            <div className="mt-10 inline-flex items-center gap-2 font-medium text-[#1e3a5f]">
              Start your journey today
              <ArrowRight size={18} />
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center justify-center px-4 py-10"
        >
          <div className="w-full max-w-xl rounded-[32px] border border-rose-100 bg-white p-8 shadow-sm">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#111827]">
                Create Account
              </h2>

              <p className="mt-2 text-gray-500">
                Join SkillSwap and start
                collaborating.
              </p>
            </div>

            <Form
              className="flex flex-col gap-5"
              render={(props) => (
                <form {...props} />
              )}
              onSubmit={handleSubmit}
            >
              <TextField name="name">
                <Label>Full Name</Label>
                <Input
                  required
                  name="name"
                  placeholder="Enter your name"
                />
                <FieldError />
              </TextField>

              <TextField name="image">
                <Label>Photo URL</Label>
                <Input
                  name="image"
                  placeholder="https://..."
                />
                <FieldError />
              </TextField>

              <TextField
                name="email"
                type="email"
                validate={(value) =>
                  /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
                    value
                  )
                    ? null
                    : "Please enter a valid email"
                }
              >
                <Label>Email Address</Label>
                <Input
                  name="email"
                  placeholder="Enter your email"
                />
                <FieldError />
              </TextField>

              <TextField
                className="relative"
                name="password"
                validate={(value) => {
                  if (value.length < 6) {
                    return "Password must be at least 6 characters";
                  }                 

                  if (!/[a-z]/.test(value)) {
                    return "One lowercase letter required";
                  }

                  if (!/[A-Z]/.test(value)) {
                    return "One uppercase letter required";
                  }

                  return null;
                }}
              >
                <Label>Password</Label>

                <Input
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter password"
                />

                <Description>
                  Must contain uppercase &
                  lowercase letters
                </Description>

                <FieldError />

                <span
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-5 top-9 z-50 cursor-pointer"
                >
                  {showPassword ? (
                    <Eye />
                  ) : (
                    <EyeSlash />
                  )}
                </span>
              </TextField>

              <fieldset className="flex flex-col gap-3">
                <legend className="text-sm font-medium text-[#111827]">
                  Account Type
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      value: "client",
                      label: "Client",
                      description: "Post tasks and hire talent",
                    },
                    {
                      value: "freelancer",
                      label: "Freelancer",
                      description: "Find work and earn",
                    },
                  ].map((option) => {
                    const selected = role === option.value;

                    return (
                      <label
                        key={option.value}
                        className={`cursor-pointer rounded-2xl border p-4 transition ${
                          selected
                            ? "border-[#1e3a5f] bg-[#1e3a5f]/5 shadow-sm"
                            : "border-slate-200 bg-white hover:border-[#14b8a6]"
                        }`}
                      >
                        <span className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="role"
                            value={option.value}
                            checked={selected}
                            onChange={(event) => setRole(event.target.value)}
                            className="mt-1 h-4 w-4 accent-[#1e3a5f]"
                          />
                          <span>
                            <span className="block font-semibold text-[#111827]">
                              {option.label}
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-slate-500">
                              {option.description}
                            </span>
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <Button
                type="submit"
                className="h-12 w-full bg-[#1e3a5f] text-white hover:bg-[#c2412d]"
              >
                <Check />
                Create Account
              </Button>
            </Form>

            <div className="relative my-7">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>

              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-xs uppercase text-gray-400">
                  Or Continue With
                </span>
              </div>
            </div>

            <GoogleSignInButton />

            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-medium text-[#1e3a5f]"
              >
                Login
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
