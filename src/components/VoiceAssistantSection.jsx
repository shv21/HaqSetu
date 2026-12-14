import VoiceAssistant from "./VoiceAssistant.jsx";

export default function VoiceAssistantSection({ lang }) {
  return (
    <section
      id="voice-assistant"
      className="px-4 py-10 sm:px-6 lg:px-8"
      aria-labelledby="voice-section-heading"
    >
      <div className="mx-auto max-w-6xl rounded-3xl border border-[#D1E3F1]/80 bg-gradient-to-br from-[#EAF2F8]/80 via-white to-[#FEF1EC]/60 p-6 sm:p-10 shadow-card">
        <div className="max-w-2xl mb-6">
          <span className="inline-block rounded-full bg-white border border-[#E2E8F0] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EB6E4B]">
            Voice-Enabled Assistance
          </span>
          <h2
            id="voice-section-heading"
            className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#123B63]"
          >
            Your Voice, Your Rights
          </h2>
          <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
            Understand government schemes through simple voice-supported guidance
            in your preferred language.
          </p>
        </div>

        <VoiceAssistant lang={lang} />
      </div>
    </section>
  );
}
