"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  School,
  ShieldCheck,
  Star,
  User,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { authClient } from "@/lib/auth-client";
import { signUpUser } from "@/lib/actions/user";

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

type AccountType = "student" | "tutor";

export default function SignUpPage() {
  const router = useRouter();

  const [accountType, setAccountType] = useState<AccountType>("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [academicLevel, setAcademicLevel] = useState("");
  const [school, setSchool] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isStudent = accountType === "student";

  const hasMinLength = password.length >= 8;
  const hasNumberOrSymbol = /[0-9\W_]/.test(password);

  const strengthLabel = useMemo(() => {
    if (!password) return "Empty";
    const passed = [hasMinLength, hasNumberOrSymbol].filter(Boolean).length;
    if (passed === 2) return "Strong";
    if (passed === 1) return "Medium";
    return "Weak";
  }, [password, hasMinLength, hasNumberOrSymbol]);

  const strengthBarWidth = !password ? "0%" : strengthLabel === "Strong" ? "100%" : strengthLabel === "Medium" ? "60%" : "30%";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!hasMinLength) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!agreed) {
      setError("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);
    try {
      const result = await signUpUser({
        fullName,
        email,
        password,
        accountType,
        academicLevel,
        school,
      });

      if (!result.ok) {
        setError(result.message ?? "Unable to create your account. Please try again.");
        return;
      }

      // Account created — the requirement is to sign in afterwards.
      router.replace("/sign-in");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignUp() {
    setError(null);
    try {
      // Carry the selected Student/Tutor role across the Google OAuth redirect.
      document.cookie = `ml_signup_role=${accountType}; path=/; max-age=600; SameSite=Lax`;
      const { error: socialError } = await authClient.signIn.social({
        provider: "google",
        // Landed on by the OAuth callback; /dashboard forwards to the
        // role-based dashboard route once the session exists.
        callbackURL: "/dashboard",
      });

      if (socialError) {
        setError(socialError.message ?? "Google sign-up failed. Please try again.");
      }
    } catch {
      setError("Google sign-up failed. Please try again.");
    }
  }

  const accountTypes: Array<{
    value: AccountType;
    label: string;
    description: string;
    icon: typeof GraduationCap;
  }> = [
    {
      value: "student",
      label: "Student",
      description: "Find verified mentors & tuition batches.",
      icon: GraduationCap,
    },
    {
      value: "tutor",
      label: "Tutor",
      description: "Offer tuitions, build teaching portfolio.",
      icon: Briefcase,
    },
  ];

  return (
    <div className="flex min-h-full flex-col bg-[#f6f7fb]">
      <Navbar />

      <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-[470px] rounded-2xl border border-[#e8ecf3] bg-white p-6 shadow-[0_4px_24px_rgba(16,24,40,0.05)] sm:p-8"
        >
          {/* Network Badge */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9f6eb] px-3 py-1 text-[12px] font-medium text-[#075b43]">
              <ShieldCheck className="h-3.5 w-3.5" />
              MentorLagbe Network
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-4 text-center text-[26px] font-bold leading-tight text-[#0c2f24] sm:text-[28px]">
            Create your MentorLagbe account
          </h1>

          <p className="mt-2 text-center text-[13px] leading-relaxed text-[#667085] sm:text-sm">
            Select your role to get started with tailored tuition matching.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Account Type */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-[13px] font-semibold text-[#1a2b44]">
                  Select Account Type <span className="text-[#d92d20]">*</span>
                </label>

                <span className="rounded-full bg-[#e9edff] px-2.5 py-1 text-[11px] font-medium text-[#3f5bd9]">
                  {isStudent ? "Student Mode" : "Tutor Mode"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {accountTypes.map((type) => {
                  const Icon = type.icon;
                  const selected = accountType === type.value;

                  return (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setAccountType(type.value)}
                      aria-pressed={selected}
                      className={`relative rounded-xl border p-3.5 text-left transition-all ${
                        selected
                          ? "border-[#0b3d2c] bg-white shadow-[0_2px_10px_rgba(11,61,44,0.08)]"
                          : "border-[#e5e9f2] bg-[#f7f8fc] hover:border-[#c9d1e0]"
                      }`}
                    >
                      <span
                        className={`absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full ${
                          selected
                            ? "bg-[#0b3d2c] text-white"
                            : "border border-[#cbd2e0] bg-white text-transparent"
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>

                      <span
                        className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg ${
                          selected ? "bg-[#0b3d2c] text-white" : "bg-[#e9edf5] text-[#475467]"
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>

                      <span className="block text-sm font-bold text-[#101828]">
                        {type.label}
                      </span>

                      <span className="mt-1 block text-[12px] leading-snug text-[#667085]">
                        {type.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Name */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="fullName"
                  className="text-[13px] font-semibold text-[#1a2b44]"
                >
                  Full Name <span className="text-[#d92d20]">*</span>
                </label>
                <span className="text-[11px] text-[#98a2b3]">Required</span>
              </div>

              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />

                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="e.g. Tanvir Hasan"
                  className="h-11 w-full rounded-lg border border-[#e5e9f2] bg-[#f7f8fc] py-2 pl-9 pr-3 text-sm text-[#1f2a44] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c] focus:ring-2 focus:ring-[#0b3d2c]/10"
                />
              </div>

              <p className="mt-1.5 text-[11px] text-[#98a2b3]">
                Enter your official name.
              </p>
            </div>

            {/* Email */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="email"
                  className="text-[13px] font-semibold text-[#1a2b44]"
                >
                  Email Address <span className="text-[#d92d20]">*</span>
                </label>
                <span className="text-[11px] text-[#98a2b3]">
                  {isStudent ? "Student Email" : "Tutor Email"}
                </span>
              </div>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="student@domain.com"
                  className="h-11 w-full rounded-lg border border-[#e5e9f2] bg-[#f7f8fc] py-2 pl-9 pr-3 text-sm text-[#1f2a44] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c] focus:ring-2 focus:ring-[#0b3d2c]/10"
                />
              </div>

              <p className="mt-1.5 text-[11px] text-[#98a2b3]">
                Used for trial schedules and booking notifications.
              </p>
            </div>

            {/* Academic Level & School */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="academicLevel"
                  className="mb-1.5 block text-[13px] font-semibold text-[#1a2b44]"
                >
                  Academic Level
                </label>

                <div className="relative">
                  <Star className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />

                  <input
                    id="academicLevel"
                    type="text"
                    value={academicLevel}
                    onChange={(event) => setAcademicLevel(event.target.value)}
                    placeholder="e.g. Class 10 / HSC"
                    className="h-11 w-full rounded-lg border border-[#e5e9f2] bg-[#f7f8fc] py-2 pl-9 pr-3 text-sm text-[#1f2a44] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c] focus:ring-2 focus:ring-[#0b3d2c]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="school"
                  className="mb-1.5 block text-[13px] font-semibold text-[#1a2b44]"
                >
                  School / College Name
                </label>

                <div className="relative">
                  <School className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />

                  <input
                    id="school"
                    type="text"
                    value={school}
                    onChange={(event) => setSchool(event.target.value)}
                    placeholder="e.g. Notre Dame College"
                    className="h-11 w-full rounded-lg border border-[#e5e9f2] bg-[#f7f8fc] py-2 pl-9 pr-3 text-sm text-[#1f2a44] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c] focus:ring-2 focus:ring-[#0b3d2c]/10"
                  />
                </div>
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="password"
                  className="text-[13px] font-semibold text-[#1a2b44]"
                >
                  Password <span className="text-[#d92d20]">*</span>
                </label>
                <span
                  className={`text-[11px] font-medium ${
                    strengthLabel === "Strong"
                      ? "text-[#079455]"
                      : strengthLabel === "Medium"
                        ? "text-[#dc6803]"
                        : "text-[#98a2b3]"
                  }`}
                >
                  Strength: {strengthLabel}
                </span>
              </div>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Create a secure password"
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

              {/* Strength bar */}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#eef0f5]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    strengthLabel === "Strong"
                      ? "bg-[#079455]"
                      : strengthLabel === "Medium"
                        ? "bg-[#f79009]"
                        : "bg-[#f04438]"
                  }`}
                  style={{ width: strengthBarWidth }}
                />
              </div>

              {/* Hints */}
              <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                <span
                  className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] font-medium ${
                    hasMinLength
                      ? "bg-[#ecfdf3] text-[#079455]"
                      : "bg-[#f2f4f7] text-[#667085]"
                  }`}
                >
                  <span
                    className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                      hasMinLength ? "bg-[#079455] text-white" : "bg-[#d0d5dd] text-white"
                    }`}
                  >
                    <Check className="h-2 w-2" strokeWidth={4} />
                  </span>
                  8+ Characters
                </span>

                <span
                  className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] font-medium ${
                    hasNumberOrSymbol
                      ? "bg-[#ecfdf3] text-[#079455]"
                      : "bg-[#f2f4f7] text-[#667085]"
                  }`}
                >
                  <span
                    className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                      hasNumberOrSymbol ? "bg-[#079455] text-white" : "bg-[#d0d5dd] text-white"
                    }`}
                  >
                    <Check className="h-2 w-2" strokeWidth={4} />
                  </span>
                  Includes Number or Symbol
                </span>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="confirmPassword"
                  className="text-[13px] font-semibold text-[#1a2b44]"
                >
                  Confirm Password <span className="text-[#d92d20]">*</span>
                </label>
                <span className="text-[11px] text-[#98a2b3]">Must match password</span>
              </div>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Re-enter password"
                  className="h-11 w-full rounded-lg border border-[#e5e9f2] bg-[#f7f8fc] py-2 pl-9 pr-10 text-sm text-[#1f2a44] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c] focus:ring-2 focus:ring-[#0b3d2c]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((visible) => !visible)}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#98a2b3] transition-colors hover:text-[#0b3d2c]"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label
              htmlFor="terms"
              className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-relaxed text-[#475467]"
            >
              <input
                id="terms"
                type="checkbox"
                checked={agreed}
                onChange={(event) => setAgreed(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#cbd2e0] accent-[#0b3d2c]"
              />
              <span>
                I agree to MentorLagbe&apos;s{" "}
                <Link
                  href="/terms-of-service"
                  className="font-medium text-[#0b3d2c] underline-offset-2 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-[#0b3d2c] underline-offset-2 hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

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
              {loading
                ? "Creating account..."
                : `Create ${isStudent ? "Student" : "Tutor"} Account`}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#e8ecf3]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#98a2b3]">
              Or sign up with
            </span>
            <span className="h-px flex-1 bg-[#e8ecf3]" />
          </div>

          {/* Google */}
          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-[#e2e6f2] bg-[#eef0f8] text-sm font-medium text-[#1f2a44] transition-colors hover:bg-[#e4e8f2]"
          >
            <GoogleIcon className="h-4 w-4" />
            Google
          </button>

          {/* Sign in link */}
          <p className="mt-5 text-center text-[13px] text-[#667085]">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-semibold text-[#0b3d2c] underline-offset-2 hover:underline"
            >
              Sign In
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
          <Building2 className="h-3.5 w-3.5" />
          Verified &amp; Moderated
        </span>
      </div>

      <Footer />
    </div>
  );
}