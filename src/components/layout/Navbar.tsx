
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Tuitions", href: "/tutions" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, refetch } = authClient.useSession();

  useEffect(() => {
    void refetch();
  }, [pathname, refetch]);

  const sessionUser = session?.user as
    | { name?: string; image?: string; role?: string; accountType?: string }
    | undefined;
  const isLoggedIn = Boolean(sessionUser);
  const rawRole =
    sessionUser?.accountType === "admin"
      ? "admin"
      : sessionUser?.role || "student";
  const role = rawRole === "admin" || rawRole === "tutor" ? rawRole : "student";
  const roleLabel =
    role === "admin" ? "Admin" : role === "tutor" ? "Tutor" : "Student";
  const displayName = sessionUser?.name || "Account";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "U";
  const roleBadgeClass =
    role === "admin"
      ? "bg-[#efe7ff] text-[#7c3aed]"
      : role === "tutor"
        ? "bg-[#d9f6eb] text-[#075b43]"
        : "bg-[#e7f0ff] text-[#2563eb]";

  async function handleSignOut() {
    setOpen(false);
    await authClient.signOut();
    router.push("/sign-in");
  }

  const avatar = (
    <Avatar size="sm" className="shrink-0">
      {sessionUser?.image && (
        <AvatarImage src={sessionUser.image} alt={displayName} />
      )}
      <AvatarFallback className="bg-[#dff8eb] text-[11px] font-bold text-[#0f3d2e]">
        {initials}
      </AvatarFallback>
    </Avatar>
  );

  const roleBadge = (
    <span
      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${roleBadgeClass}`}
    >
      {roleLabel}
    </span>
  );

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="w-full border-b border-gray-100 bg-white">
      <nav className="relative mx-auto flex h-[80px] w-full items-center justify-between px-4 sm:px-6 lg:px-6">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="MentorLabge Logo"
            width={40}
            height={40}
            className="h-[40px] w-[40px] object-contain"
            priority
          />

          <span className="text-[18px] font-bold tracking-tight text-[#003D2C]">
            MentorLabge
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex lg:gap-7">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-2 text-[13px] font-medium transition-colors hover:text-[#004432] ${
                  active
                    ? "text-[#003D2C] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#003D2C]"
                    : "text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          {isLoggedIn ? (
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5"
              aria-label="Open dashboard"
            >
              {avatar}
              <span className="max-w-[140px] truncate text-[13px] font-semibold text-gray-800">
                {displayName}
              </span>
              {roleBadge}
            </Link>
          ) : (
            <div className="flex items-center gap-5">
              <Link
                href="/sign-in"
                className="text-[13px] font-medium text-gray-800 transition-colors hover:text-[#004432]"
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="flex h-[32px] items-center justify-center rounded-[10px] bg-[#003D2C] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#00513B]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            className="text-[#003D2C]"
          >
            <Menu className="h-6 w-6" />
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent
              side="right"
              className="w-[280px] sm:w-[320px]"
            >
              <SheetTitle className="text-left text-lg font-bold text-[#003D2C]">
                MentorLabge
              </SheetTitle>

              {/* Mobile Navigation Links */}
              <div className="mt-8 flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`text-sm font-medium transition-colors hover:text-[#004432] ${
                      isActive(link.href)
                        ? "font-semibold text-[#003D2C]"
                        : "text-gray-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}

                {/* Mobile Auth Buttons / Profile */}
                <div className="mt-3 flex flex-col gap-3 border-t pt-5">
                  {isLoggedIn ? (
                    <>
                      <Link
                        href="/dashboard"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3"
                      >
                        {avatar}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-[#003D2C]">
                            {displayName}
                          </span>
                          <span className="mt-1 inline-block">{roleBadge}</span>
                        </span>
                      </Link>

                      <Link
                        href="/dashboard"
                        onClick={() => setOpen(false)}
                        className="flex h-9 w-full items-center justify-center rounded-md bg-[#003D2C] text-sm font-medium text-white transition-colors hover:bg-[#00513B]"
                      >
                        Go to Dashboard
                      </Link>

                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="flex h-9 w-full items-center justify-center gap-2 rounded-md border border-input bg-background text-sm font-medium transition-colors hover:bg-accent"
                      >
                        <LogOut className="size-4" />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/sign-in"
                        onClick={() => setOpen(false)}
                        className="flex h-9 w-full items-center justify-center rounded-md border border-input bg-background text-sm font-medium transition-colors hover:bg-accent"
                      >
                        Sign In
                      </Link>

                      <Link
                        href="/sign-up"
                        onClick={() => setOpen(false)}
                        className="flex h-9 w-full items-center justify-center rounded-md bg-[#003D2C] text-sm font-medium text-white transition-colors hover:bg-[#00513B]"
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </nav>
    </header>
  );
}