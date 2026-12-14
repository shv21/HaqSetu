import { Globe, ClipboardList, Sparkles, FileCheck2 } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Select your language.",
    description:
      "Switch seamlessly between English, हिंदी, and मराठी at any time.",
    icon: Globe,
  },
  {
    step: "02",
    title: "Complete your eligibility form.",
    description:
      "Share basic profile details like age, occupation, and documents.",
    icon: ClipboardList,
  },
  {
    step: "03",
    title: "Discover possible scheme matches.",
    description:
      "Review rule-based matches ranked by relevance and clear reasons.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Get document and application guidance.",
    description:
      "Prepare your checklist and follow verified .gov.in portal steps.",
    icon: FileCheck2,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="px-4 py-12 sm:px-6 lg:px-8"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#EB6E4B]">
            Simple 4-Step Process
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#123B63]"
          >
            How HaqSetu Works
          </h2>
        </div>

        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Subtle connector line on desktop */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-[#E2E8F0]"
            aria-hidden="true"
          />

          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-[#E2E8F0]/90 bg-white p-6 shadow-card flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2F8] text-[#123B63]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-[#94A3B8] font-mono">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#123B63] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
