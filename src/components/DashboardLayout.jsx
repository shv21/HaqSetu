import { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";
import Footer from "./Footer.jsx";

export default function DashboardLayout({ lang, setLang, children }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1F2937] flex font-sans">
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0 lg:pl-[220px]">
        <Topbar
          lang={lang}
          setLang={setLang}
          onOpenSidebar={() => setMobileSidebarOpen(true)}
        />
        <div className="flex-1">{children}</div>
        <Footer lang={lang} setLang={setLang} />
      </div>
    </div>
  );
}
