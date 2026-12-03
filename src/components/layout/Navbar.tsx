
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Tuitions", href: "/tutions" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
        <div className="hidden items-center gap-5 md:flex">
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

                {/* Mobile Auth Buttons */}
                <div className="mt-3 flex flex-col gap-3 border-t pt-5">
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
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </nav>
    </header>
  );
}