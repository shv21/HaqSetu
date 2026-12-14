import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, Mic, Languages, Check, ChevronDown } from "lucide-react";
import translations from "../translations.js";

const LANGUAGE_OPTIONS = [
  { code: "en", label: "English", short: "EN" },
  { code: "hi", label: "हिंदी", short: "HI" },
  { code: "mr", label: "मराठी", short: "MR" },
];

export default function Topbar({ lang, setLang, onOpenSidebar }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const t = translations[lang] || translations.en;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === "Escape") setDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const currentLang =
    LANGUAGE_OPTIONS.find((item) => item.code === lang) || LANGUAGE_OPTIONS[0];

  const handleVoiceShortcut = () => {
    const scrollToVoice = () => {
      const el = document.getElementById("voice-assistant");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scrollToVoice, 120);
    } else {
      scrollToVoice();
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
      {/* Left: Mobile Menu Trigger & Brand */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#123B63] hover:bg-slate-50 lg:hidden focus:outline-none focus:ring-2 focus:ring-[#123B63]/20"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link
          to="/"
          className="flex items-center gap-2 lg:hidden focus:outline-none"
          aria-label="HaqSetu Home"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#123B63] text-xs font-bold text-white">
            H
          </div>
          <span className="text-sm font-bold text-[#123B63]">HaqSetu</span>
        </Link>
      </div>

      {/* Right: Voice Assistant Shortcut & Language Selector */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={handleVoiceShortcut}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#475569] hover:bg-slate-100 hover:text-[#123B63] transition-colors focus:outline-none focus:ring-2 focus:ring-[#123B63]/20"
          title={t.listenAudio || "Voice Assistant"}
          aria-label="Jump to Voice Assistant"
        >
          <Mic className="h-4 w-4" />
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-semibold text-[#123B63] hover:border-[#E2E8F0] hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#123B63]/20"
            aria-label={`Select language (current: ${currentLang.label})`}
            aria-expanded={dropdownOpen}
          >
            <Languages className="h-4 w-4 text-[#475569]" />
            <span>{currentLang.short}</span>
            <span className="hidden sm:inline text-[#64748B] font-normal">
              ({currentLang.label})
            </span>
            <ChevronDown className="h-3 w-3 text-[#64748B]" />
          </button>

          {dropdownOpen && (
            <div
              className="absolute right-0 mt-1.5 w-40 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-dropdown z-50"
              role="menu"
              aria-label="Language options"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    if (setLang) setLang(opt.code);
                    setDropdownOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-left transition-colors ${
                    opt.code === lang
                      ? "bg-[#FEF1EC] font-semibold text-[#123B63]"
                      : "text-[#1F2937] hover:bg-slate-50"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-[#64748B]">
                    {opt.short}
                    {opt.code === lang && (
                      <Check className="h-3.5 w-3.5 text-[#EB6E4B]" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
