import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Mic, MicOff, Volume2, VolumeX, AlertCircle, ArrowRight } from "lucide-react";
import translations from "../translations.js";
import schemes from "../data/schemes.js";

const LANG_LOCALE_MAP = {
  en: "en-IN",
  hi: "hi-IN",
  mr: "mr-IN",
};

const VOICE_GUIDE_TEXT = {
  en: "Welcome to HaqSetu. You can check your eligibility for government schemes, review required documents, and verify official portals safely.",
  hi: "हकसेतु में आपका स्वागत है। आप सरकारी योजनाओं के लिए अपनी पात्रता जांच सकते हैं, आवश्यक दस्तावेज देख सकते हैं और सुरक्षित रूप से आवेदन कर सकते हैं।",
  mr: "हकसेतूमध्ये आपले स्वागत आहे. तुम्ही सरकारी योजनांसाठी तुमची पात्रता तपासू शकता, आवश्यक कागदपत्रे पाहू शकता आणि सुरक्षितपणे अर्ज करू शकता.",
};

export default function VoiceAssistant({ lang }) {
  const t = translations[lang] || translations.en;
  const locale = LANG_LOCALE_MAP[lang] || "en-IN";

  const speechRecognitionSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  const speechSynthesisSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const recognitionRef = useRef(null);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [statusMessage, setStatusMessage] = useState(t.statusReady || "Ready to listen.");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setStatusMessage(t.statusReady || "Ready to listen.");
  }, [t.statusReady]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore cleanup errors
        }
      }
      if (speechSynthesisSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSynthesisSupported]);

  const matchedSchemes = useMemo(() => {
    const query = transcript.trim().toLowerCase();
    if (!query) return [];
    const tokens = query.split(/\s+/).filter((token) => token.length > 1);
    if (tokens.length === 0) return [];
    return schemes
      .filter((scheme) => {
        const corpus = [
          scheme.name,
          scheme.shortName,
          scheme.category,
          scheme.description,
          ...(scheme.tags || []),
          ...(scheme.targetUsers || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return tokens.some((token) => corpus.includes(token));
      })
      .slice(0, 3);
  }, [transcript]);

  const speakText = (text) => {
    if (!speechSynthesisSupported) {
      setErrorMessage(t.noAudio || "Audio playback is not supported on this browser.");
      return;
    }

    setErrorMessage("");
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (!speechRecognitionSupported) {
      setErrorMessage(t.noSpeech || "Speech input is not supported on this browser.");
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      setStatusMessage(t.statusReady || "Ready to listen.");
      return;
    }

    setErrorMessage("");
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = locale;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setStatusMessage(`Listening (${locale})...`);
    };

    recognition.onresult = (event) => {
      const resultText = Array.from(event.results)
        .map((res) => res[0]?.transcript || "")
        .join(" ")
        .trim();
      setTranscript(resultText);
      setStatusMessage(resultText ? "Voice input captured." : "Listening...");
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      setErrorMessage(
        event.error === "not-allowed"
          ? "Microphone permission was denied. Please allow microphone access in your browser."
          : `Speech recognition error: ${event.error}`
      );
      setStatusMessage(t.statusReady || "Ready to listen.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const guideText = VOICE_GUIDE_TEXT[lang] || VOICE_GUIDE_TEXT.en;

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-card">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Voice Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            type="button"
            onClick={toggleListening}
            className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              isListening
                ? "bg-[#EB6E4B] text-white shadow-cardHover ring-4 ring-[#EB6E4B]/20 focus:ring-[#EB6E4B]"
                : "bg-[#123B63] text-white shadow-card hover:bg-[#0E3052] focus:ring-[#123B63]"
            }`}
            aria-label={isListening ? "Stop voice recognition" : "Start voice recognition"}
          >
            {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#123B63]">
                {isListening ? "Listening for scheme keywords..." : "Tap Microphone to Speak"}
              </span>
              <span className="rounded-full bg-[#EAF2F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#123B63]">
                {t.languageNames?.[lang] || lang.toUpperCase()} ({locale})
              </span>
            </div>
            <p className="mt-1 text-xs text-[#64748B]" aria-live="polite">
              {statusMessage}
            </p>
            {!speechRecognitionSupported && (
              <p className="mt-1 text-xs text-[#B45309]">{t.noSpeech}</p>
            )}
          </div>
        </div>

        {/* Speech Synthesis Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => speakText(guideText)}
            disabled={!speechSynthesisSupported}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#123B63]/20 disabled:opacity-50 ${
              isSpeaking
                ? "border-[#EB6E4B] bg-[#FEF1EC] text-[#123B63]"
                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#123B63] hover:bg-slate-100"
            }`}
          >
            {isSpeaking ? (
              <VolumeX className="h-4 w-4 text-[#EB6E4B]" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#123B63]" />
            )}
            <span>{isSpeaking ? "Stop Audio" : t.listenAudio || "Listen to Guidance"}</span>
          </button>
        </div>
      </div>

      {/* Error Notice */}
      {errorMessage && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Transcript & Matched Schemes */}
      {transcript && (
        <div className="mt-5 border-t border-[#E2E8F0] pt-5 space-y-4">
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Recognized Speech
            </span>
            <p className="mt-1 text-sm font-medium text-[#1F2937]">“{transcript}”</p>
          </div>

          {matchedSchemes.length > 0 ? (
            <div>
              <p className="text-xs font-semibold text-[#123B63] mb-2.5">
                Related Schemes in Database:
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {matchedSchemes.map((scheme) => (
                  <div
                    key={scheme.id}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#EB6E4B]">
                        {scheme.category}
                      </span>
                      <h4 className="mt-1 text-xs font-bold text-[#123B63]">
                        {scheme.name}
                      </h4>
                      <p className="mt-1 text-[11px] text-[#64748B] line-clamp-2">
                        {scheme.description}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          speakText(`${scheme.name}. ${scheme.description}`)
                        }
                        disabled={!speechSynthesisSupported}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#123B63] hover:text-[#EB6E4B]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Read</span>
                      </button>
                      <Link
                        to={`/results?category=${encodeURIComponent(scheme.category)}`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#123B63] hover:text-[#EB6E4B]"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <span>
                Try saying words like “health”, “farmer”, “student”, “ration”, or “housing”.
              </span>
              <Link
                to="/results"
                className="font-semibold text-[#123B63] hover:text-[#EB6E4B] inline-flex items-center gap-1"
              >
                <span>Browse all schemes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
