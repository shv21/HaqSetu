import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#123B63] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
          <span className="block">Empowering Every Indian with</span>
          <span className="block text-[#EB6E4B] mt-1">
            AI-Guided Scheme Access
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#64748B]">
          Your personal guide to discovering government schemes, understanding
          eligibility, and preparing documents. Simple, accessible, and
          available in your language.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => navigate("/check")}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#123B63] px-7 py-3.5 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-[#0E3052] hover:shadow-cardHover active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#123B63] focus:ring-offset-2"
          >
            <span>Start Checking Eligibility</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => navigate("/results")}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-7 py-3.5 text-sm font-semibold text-[#123B63] shadow-subtle transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#123B63] focus:ring-offset-2"
          >
            <span>Explore Schemes</span>
          </button>
        </div>
      </div>
    </section>
  );
}
