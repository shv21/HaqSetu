import { ShieldCheck, Search, FileText, Bell } from "lucide-react";
import Hero from "../components/Hero.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import VoiceAssistantSection from "../components/VoiceAssistantSection.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import DashboardPreview from "../components/DashboardPreview.jsx";

const FEATURE_CARDS = [
  {
    title: "Check Eligibility",
    description: "Find government schemes that may match your profile.",
    icon: ShieldCheck,
    iconBgClass: "bg-[#EAF2F8] text-[#123B63]",
    to: "/check",
  },
  {
    title: "Explore Schemes",
    description: "Discover schemes using the existing scheme database.",
    icon: Search,
    iconBgClass: "bg-[#FEF1EC] text-[#EB6E4B]",
    to: "/results",
  },
  {
    title: "Manage Documents",
    description: "Review required and missing documents for your matched schemes.",
    icon: FileText,
    iconBgClass: "bg-[#E7F5EE] text-[#13805B]",
    to: "/checklist",
  },
  {
    title: "Fraud Safety",
    description:
      "Learn how to avoid OTP scams, fake agents and unsafe payment requests.",
    icon: Bell,
    iconBgClass: "bg-[#FEF3C7] text-[#D97706]",
    to: "/safety",
  },
];

export default function Home({ lang }) {
  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-12">
      {/* Main Centered Hero */}
      <Hero />

      {/* Four Main Feature Cards */}
      <section className="px-4 pb-10 sm:px-6 lg:px-8" aria-label="Core Features">
        <div className="mx-auto max-w-6xl grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_CARDS.map((card) => (
            <FeatureCard
              key={card.title}
              icon={card.icon}
              iconBgClass={card.iconBgClass}
              title={card.title}
              description={card.description}
              to={card.to}
            />
          ))}
        </div>
      </section>

      {/* Voice-Enabled Assistant Section */}
      <VoiceAssistantSection lang={lang} />

      {/* How HaqSetu Works (4 Steps) */}
      <HowItWorks />

      {/* Impact Dashboard Preview */}
      <DashboardPreview />
    </main>
  );
}
