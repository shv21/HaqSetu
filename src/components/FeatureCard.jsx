import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FeatureCard({
  icon: Icon,
  iconBgClass = "bg-[#EAF2F8] text-[#123B63]",
  title,
  description,
  to,
}) {
  return (
    <Link
      to={to}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0]/80 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D1E3F1] hover:shadow-cardHover focus:outline-none focus:ring-2 focus:ring-[#123B63]/20"
    >
      <div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBgClass} transition-transform duration-200 group-hover:scale-105`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <h3 className="mt-5 text-base font-bold text-[#123B63] leading-snug">
          {title}
        </h3>

        <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#64748B]">
          {description}
        </p>
      </div>

      <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B63] group-hover:text-[#EB6E4B] transition-colors">
        <span>Learn more</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
