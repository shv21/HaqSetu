import { useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Home,
  LayoutGrid,
  ShieldCheck,
  Search,
  FileText,
  Bell,
  X,
} from "lucide-react";

const MAIN_NAV = [
  { label: "Home", to: "/", icon: Home, end: true },
  { label: "Dashboard", to: "/dashboard", icon: LayoutGrid },
  { label: "Eligibility", to: "/check", icon: ShieldCheck },
];

const RESOURCE_NAV = [
  { label: "Explore Schemes", to: "/results", icon: Search },
  { label: "Documents", to: "/checklist", icon: FileText },
  { label: "Safety Guide", to: "/safety", icon: Bell },
];

function SidebarNavContent({ onNavigate }) {
  const renderLink = (item) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        onClick={onNavigate}
        className={({ isActive }) =>
          `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-colors duration-150 ${
            isActive
              ? "bg-[#EB6E4B] font-semibold text-[#0F2744] shadow-subtle"
              : "font-medium text-[#475569] hover:bg-slate-50 hover:text-[#123B63]"
          }`
        }
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className="truncate">{item.label}</span>
      </NavLink>
    );
  };

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-4">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 focus:outline-none"
          aria-label="HaqSetu Home"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#123B63] text-sm font-bold text-white shadow-sm">
            H
          </div>
          <div className="min-w-0">
            <span className="block text-sm font-bold tracking-tight text-[#123B63] leading-tight">
              HaqSetu
            </span>
            <span className="block text-[10px] font-medium text-[#64748B] truncate mt-0.5">
              सही जानकारी, सही हक
            </span>
          </div>
        </Link>

        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 hover:text-[#123B63] lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation Sections */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6" aria-label="Sidebar Navigation">
        <div>
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
            MAIN
          </p>
          <div className="space-y-1">{MAIN_NAV.map(renderLink)}</div>
        </div>

        <div>
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
            RESOURCES
          </p>
          <div className="space-y-1">{RESOURCE_NAV.map(renderLink)}</div>
        </div>
      </nav>

      {/* Subtle Footer Link */}
      <div className="border-t border-[#E2E8F0] p-3">
        <Link
          to="/about"
          onClick={onNavigate}
          className="block rounded-lg px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-slate-50 hover:text-[#123B63] transition-colors"
        >
          About HaqSetu
        </Link>
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, onClose]);

  return (
    <>
      {/* Fixed Desktop Sidebar (~220px) */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-[220px] lg:flex-col border-r border-[#E2E8F0] bg-white">
        <SidebarNavContent />
      </aside>

      {/* Mobile Responsive Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="relative z-10 flex w-[240px] max-w-[80vw] flex-col border-r border-[#E2E8F0] bg-white shadow-xl">
            <SidebarNavContent onNavigate={onClose} />
          </div>
        </div>
      )}
    </>
  );
}
