import { Link } from "react-router-dom";
import { BarChart3, FileWarning, Sparkles, Globe2, ArrowRight } from "lucide-react";
import { getAnalytics } from "../utils/storage.js";

function countByKey(entries, key) {
  return entries.reduce((acc, item) => {
    const val = item[key];
    if (val) acc[val] = (acc[val] || 0) + 1;
    return acc;
  }, {});
}

export default function DashboardPreview() {
  const analytics = getAnalytics();
  const totalChecks = analytics.length;

  const schemeCounts = countByKey(analytics, "topScheme");
  const topSchemes = Object.entries(schemeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const missingCounts = analytics.reduce((acc, item) => {
    (item.missingDocuments || []).forEach((doc) => {
      acc[doc] = (acc[doc] || 0) + 1;
    });
    return acc;
  }, {});
  const topMissing = Object.entries(missingCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const langCounts = countByKey(analytics, "lang");
  const langEntries = Object.entries(langCounts);

  return (
    <section
      className="px-4 py-12 sm:px-6 lg:px-8"
      aria-labelledby="impact-preview-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#EB6E4B]">
              Anonymous Local Analytics
            </p>
            <h2
              id="impact-preview-heading"
              className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#123B63]"
            >
              Impact Dashboard Preview
            </h2>
          </div>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B63] hover:text-[#EB6E4B] transition-colors"
          >
            <span>Open Full Dashboard</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Eligibility Checks */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Eligibility Checks
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2F8] text-[#123B63]">
                <BarChart3 className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#123B63]">
              {totalChecks}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Recorded on this device
            </p>
          </div>

          {/* Top Matched Schemes */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Top Matched Schemes
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF1EC] text-[#EB6E4B]">
                <Sparkles className="h-4 w-4" />
              </div>
            </div>
            {topSchemes.length > 0 ? (
              <ul className="space-y-1.5 text-xs">
                {topSchemes.map(([name, count]) => (
                  <li key={name} className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-[#1F2937]">{name}</span>
                    <span className="shrink-0 font-bold text-[#123B63]">{count}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#64748B]">No scheme checks recorded yet.</p>
            )}
          </div>

          {/* Common Missing Documents */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Missing Documents
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#B45309]">
                <FileWarning className="h-4 w-4" />
              </div>
            </div>
            {topMissing.length > 0 ? (
              <ul className="space-y-1.5 text-xs">
                {topMissing.map(([doc, count]) => (
                  <li key={doc} className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-[#1F2937]">{doc}</span>
                    <span className="shrink-0 font-bold text-[#B45309]">{count}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#64748B]">No missing documents logged yet.</p>
            )}
          </div>

          {/* Language Distribution */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Language Usage
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E7F5EE] text-[#13805B]">
                <Globe2 className="h-4 w-4" />
              </div>
            </div>
            {langEntries.length > 0 ? (
              <ul className="space-y-1.5 text-xs">
                {langEntries.map(([code, count]) => (
                  <li key={code} className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#1F2937]">
                      {code === "en" ? "English" : code === "hi" ? "हिंदी" : "मराठी"}
                    </span>
                    <span className="font-bold text-[#13805B]">
                      {Math.round((count / totalChecks) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#64748B]">No language stats recorded yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
