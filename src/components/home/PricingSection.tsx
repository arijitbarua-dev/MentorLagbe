
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, LockKeyhole } from "lucide-react";

const plans = [
  {
    title: "Free",
    description:
      "Everything you need to get started exploring verified tuition listings.",
    price: "0",
    badge: "FREE PLAN",
    features: [
      {
        title: "STUDENTS",
        items: [
          "Browse and filter approved tuitions",
          "Apply to up to 3 tuitions a month",
          "Track application status in real-time",
        ],
      },
      {
        title: "TUTORS",
        items: [
          "1 active tuition listing",
          "Basic applicant management",
        ],
      },
    ],
  },
  {
    title: "Pro",
    description:
      "For serious learners and growing tutors seeking maximum outcomes.",
    price: "499",
    badge: "PRO PLAN",
    recommended: true,
    features: [
      {
        title: "STUDENTS",
        items: [
          "Unlimited tuition applications",
          "Priority badge on applications",
          "Instant status alerts & SMS tracking",
        ],
      },
      {
        title: "TUTORS",
        items: [
          "Unlimited listings with banners",
          "Featured placement on the homepage",
          "Full applicant & escrow management",
        ],
      },
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="w-full bg-[#f8f9ff] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[900px]">

        {/* Heading */}
        <div className="mb-9 text-center sm:mb-10">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#175c72]">
            Affordable & Fair
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Simple, Transparent Pricing
          </h2>

          <p className="mx-auto mt-2 max-w-[450px] text-sm leading-relaxed text-slate-500">
            Choose the right plan for your learning journey or tutor career.
            Start free or upgrade with Stripe.
          </p>

          <div className="mx-auto mt-4 h-1 w-1 rounded-full bg-indigo-100" />
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-[780px] grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-3">

          {plans.map((plan) => (
            <div key={plan.title} className="relative pt-0 md:pt-0">

              {/* Recommended Badge */}
              {plan.recommended && (
                <Badge className="absolute -top-3 right-4 z-10 rounded-full border-0 bg-[#e78308] px-4 py-1 text-[10px] font-bold text-white hover:bg-[#e78308] sm:right-5">
                  ★ RECOMMENDED
                </Badge>
              )}

              <Card
                className={`h-full rounded-2xl border shadow-md transition-shadow hover:shadow-lg ${
                  plan.recommended
                    ? "border-[#d4a05c] bg-[#194432] text-white"
                    : "border-slate-200 bg-white text-slate-900"
                }`}
              >
                <CardContent className="flex h-full flex-col p-5 sm:p-6">

                  {/* Plan Header */}
                  <div>
                    <Badge
                      className={`mb-3 rounded-full border-0 px-3 py-0.5 text-[9px] font-semibold ${
                        plan.recommended
                          ? "bg-[#7b4215] text-orange-100 hover:bg-[#7b4215]"
                          : "bg-[#dff8eb] text-[#16845a] hover:bg-[#dff8eb]"
                      }`}
                    >
                      {plan.badge}
                    </Badge>

                    <h3 className="text-xl font-bold">
                      {plan.title}
                    </h3>

                    <p
                      className={`mt-1 min-h-[40px] text-xs leading-relaxed ${
                        plan.recommended
                          ? "text-emerald-200/80"
                          : "text-slate-500"
                      }`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-5 mt-3 flex items-baseline gap-1">
                    <span
                      className={`text-[11px] font-semibold ${
                        plan.recommended
                          ? "text-emerald-100"
                          : "text-slate-700"
                      }`}
                    >
                      BDT
                    </span>

                    <span className="text-3xl font-extrabold tracking-tight">
                      {plan.price}
                    </span>

                    <span
                      className={`text-[10px] ${
                        plan.recommended
                          ? "text-emerald-200"
                          : "text-slate-500"
                      }`}
                    >
                      /month
                    </span>
                  </div>

                  <div
                    className={`mb-4 border-t ${
                      plan.recommended
                        ? "border-white/10"
                        : "border-slate-100"
                    }`}
                  />

                  {/* Features */}
                  <div className="flex-1 space-y-5">
                    {plan.features.map((group) => (
                      <div key={group.title}>
                        <h4
                          className={`mb-3 text-[10px] font-semibold ${
                            plan.recommended
                              ? "text-orange-200"
                              : "text-[#175c72]"
                          }`}
                        >
                          {group.title}
                        </h4>

                        <ul className="space-y-2.5">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed"
                            >
                              <CheckCircle2
                                size={15}
                                strokeWidth={2.5}
                                className={`mt-0.5 shrink-0 ${
                                  plan.recommended
                                    ? "fill-emerald-200 text-emerald-200 [&>path:last-child]:text-[#194432]"
                                    : "fill-[#d8f5e8] text-[#a9e9cc] [&>path:last-child]:text-[#16845a]"
                                }`}
                              />

                              <span
                                className={
                                  plan.recommended
                                    ? "text-white"
                                    : "text-slate-600"
                                }
                              >
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <Button
                    className={`mt-7 h-11 w-full rounded-lg text-xs font-bold shadow-none ${
                      plan.recommended
                        ? "bg-[#e78308] text-white hover:bg-[#cf7000]"
                        : "bg-[#e9edff] text-[#111827] hover:bg-[#dce3ff]"
                    }`}
                  >
                    {plan.recommended ? (
                      <>
                        <LockKeyhole size={14} className="mr-1" />
                        Subscribe with Stripe
                      </>
                    ) : (
                      "Get Started Free"
                    )}
                  </Button>

                </CardContent>
              </Card>
            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-[10px] text-slate-500">
          <span>🛡️ Powered by Stripe Official</span>
          <span className="hidden sm:inline">•</span>
          <span>256-bit Bank Grade SSL Encryption</span>
          <span className="hidden sm:inline">•</span>
          <span>Cancel anytime with 1-click in Dashboard</span>
        </div>

      </div>
    </section>
  );
}