"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, BadgeCheck, Eye, EyeOff, Lock, Mail } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { authClient } from "@/lib/auth-client";
import { signInUser } from "@/lib/actions/user";
import { dashboardPathFor } from "@/lib/dashboard";

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.56-.2-2.31H12v4.34h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.11z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);
    try {
      const result = await signInUser({
        email,
        password,
        rememberMe: remember,
      });

      if (!result.ok) {
        setError(result.message ?? "Unable to sign in. Please try again.");
        return;
      }

      // Sync Better Auth client session store before navigating to the dashboard.
      await authClient.getSession();
      router.replace(dashboardPathFor(result.role));
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setError(null);
    try {
      document.cookie = "ml_signup_role=; path=/; max-age=0; SameSite=Lax";
      const { error: socialError } = await authClient.signIn.social({
        provider: "google",
        // Landed on by the OAuth callback; /dashboard forwards to the
        // role-based dashboard route once the session exists.
        callbackURL: "/dashboard",
      });

      if (socialError) {
        setError(socialError.message ?? "Google sign-in failed. Please try again.");
      }
    } catch {
      setError("Google sign-in failed. Please try again.");
    }
  }

  return (
    <div className="flex min-h-full flex-col bg-[#f6f7fb]">
      <Navbar />

      <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-[440px] rounded-2xl border border-[#e8ecf3] bg-white p-6 shadow-[0_4px_24px_rgba(16,24,40,0.05)] sm:p-8"
        >
          {/* Trust Badge */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9f6eb] px-3 py-1 text-[12px] font-medium text-[#075b43]">
              <Lock className="h-3.5 w-3.5" />
              Encrypted &amp; Secure Access
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-4 text-center text-[26px] font-bold leading-tight text-[#0c2f24] sm:text-[28px]">
            Welcome back to MentorLagbe
          </h1>

          <p className="mt-2 text-center text-[13px] leading-relaxed text-[#667085] sm:text-sm">
            Sign in to access your tuition applications, batches, and mentor
            communications.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-[13px] font-semibold text-[#1a2b44]"
              >
                Email Address <span className="text-[#d92d20]">*</span>
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-lg border border-[#e5e9f2] bg-[#f7f8fc] py-2 pl-9 pr-3 text-sm text-[#1f2a44] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c] focus:ring-2 focus:ring-[#0b3d2c]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-[13px] font-semibold text-[#1a2b44]"
              >
                Password <span className="text-[#d92d20]">*</span>
              </label>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="h-11 w-full rounded-lg border border-[#e5e9f2] bg-[#f7f8fc] py-2 pl-9 pr-10 text-sm text-[#1f2a44] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c] focus:ring-2 focus:ring-[#0b3d2c]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#98a2b3] transition-colors hover:text-[#0b3d2c]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="remember"
                className="flex cursor-pointer items-center gap-2 text-[13px] text-[#475467]"
              >
                <input
                  id="remember"
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="h-4 w-4 rounded border-[#cbd2e0] accent-[#0b3d2c]"
                />
                Remember me
              </label>

              <Link
                href="/forgot-password"
                className="text-[13px] font-medium text-[#0b3d2c] underline-offset-2 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Error */}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-[#fef3f2] px-3 py-2.5 text-[13px] leading-snug text-[#b42318]"
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0b3d2c] text-sm font-semibold text-white transition-colors hover:bg-[#07543e] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#e8ecf3]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#98a2b3]">
              Or authenticate with
            </span>
            <span className="h-px flex-1 bg-[#e8ecf3]" />
          </div>

          {/* Google */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-[#e2e6f2] bg-[#eef0f8] text-sm font-medium text-[#1f2a44] transition-colors hover:bg-[#e4e8f2]"
          >
            <GoogleIcon className="h-4 w-4" />
            Google
          </button>

          {/* Sign up link */}
          <p className="mt-5 text-center text-[13px] text-[#667085]">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="font-semibold text-[#0b3d2c] underline-offset-2 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Trust indicators */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 pb-8 text-[12px] text-[#98a2b3] sm:pb-10">
        <span className="flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5" />
          256-Bit SSL Encrypted
        </span>
        <span className="flex items-center gap-1.5">
          <BadgeCheck className="h-3.5 w-3.5" />
          Verified &amp; Moderated
        </span>
      </div>

      <Footer />
    </div>
  );
}