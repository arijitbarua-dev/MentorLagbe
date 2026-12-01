
import Image from "next/image";
import Link from "next/link";

import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaXTwitter,
  FaLinkedin,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa6";

const footerLinks = [
  {
    title: "Find Tuitions",
    links: [
      { name: "Browse by Subject", href: "/browse-tuitions" },
      { name: "Online Batches", href: "/online-batches" },
      { name: "Home Tutors", href: "/home-tutors" },
      { name: "Request a Tutor", href: "/request-tutor" },
    ],
  },
  {
    title: "For Tutors",
    links: [
      { name: "Create Listing", href: "/create-listing" },
      { name: "Tutor Guidelines", href: "/tutor-guidelines" },
      { name: "Verification Process", href: "/verification" },
      { name: "Pro Membership", href: "/pro-membership" },
    ],
  },
  {
    title: "Company & Legal",
    links: [
      { name: "About Us", href: "/about" },
      { name: "How It Works", href: "/how-it-works" },
      { name: "Pricing", href: "/pricing" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-6">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.8fr_0.85fr_0.85fr_0.85fr] lg:gap-8 lg:py-12">

          {/* Brand & Contact */}
          <div className="flex flex-col">

            {/* Logo */}
            <Link href="/" className="mb-4 flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="MentorLabge Logo"
                width={30}
                height={30}
                className="h-[30px] w-[30px] object-contain"
                priority
              />

              <span className="text-[19px] font-bold tracking-tight text-[#003D2C]">
                MentorLabge
              </span>
            </Link>

            {/* Description */}
            <p className="max-w-[340px] text-[13px] leading-[1.6] text-gray-600">
              Bangladesh & Global premier role-based tuition &
              mentorship network connecting ambitious students
              with verified expert tutors.
            </p>

            {/* Contact Information */}
            <div className="mt-5 flex flex-col gap-3">

              <a
                href="mailto:support@mentorlabge.com"
                className="flex items-center gap-2 text-[13px] text-gray-600 transition-colors hover:text-[#003D2C]"
              >
                <Mail className="h-[14px] w-[14px] shrink-0" />
                support@mentorlabge.com
              </a>

              <a
                href="tel:+8801700123456"
                className="flex items-center gap-2 text-[13px] text-gray-600 transition-colors hover:text-[#003D2C]"
              >
                <Phone className="h-[14px] w-[14px] shrink-0" />
                +880 1700-123456 / Toll Free
              </a>

              <div className="flex items-center gap-2 text-[13px] text-gray-600">
                <MapPin className="h-[14px] w-[14px] shrink-0" />
                Banani C/A, Dhaka 1213, Bangladesh
              </div>

            </div>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-3">

              {/* X / Twitter */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-[7px] bg-[#E9EDFF] text-gray-700 transition-colors hover:bg-[#D9E1FF]"
              >
                <FaXTwitter className="h-[14px] w-[14px]" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-[7px] bg-[#E9EDFF] text-gray-700 transition-colors hover:bg-[#D9E1FF]"
              >
                <FaLinkedin className="h-[14px] w-[14px]" />
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-[7px] bg-[#E9EDFF] text-gray-700 transition-colors hover:bg-[#D9E1FF]"
              >
                <FaFacebookF className="h-[14px] w-[14px]" />
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-[7px] bg-[#E9EDFF] text-gray-700 transition-colors hover:bg-[#D9E1FF]"
              >
                <FaYoutube className="h-[14px] w-[14px]" />
              </a>

            </div>
          </div>

          {/* Footer Navigation Columns */}
          {footerLinks.map((section) => (
            <div key={section.title} className="flex flex-col">

              <h3 className="mb-5 text-[13px] font-semibold text-gray-900">
                {section.title}
              </h3>

              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-gray-600 transition-colors hover:text-[#003D2C]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-3 border-t border-gray-100 py-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[12px] leading-relaxed text-gray-600">
            © 2026 MentorLabge Inc. All rights reserved. Moderated by
            verified admins. Stripe-secured checkout.
          </p>

          <p className="text-[12px] font-medium text-gray-800 sm:text-right">
            Dhaka • Chittagong • Sylhet • Global Remote
          </p>

        </div>
      </div>
    </footer>
  );
}