import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../lib/format";
import type { EmotionState } from "../../types";
import alertPortrait from "../../assets/lisa/terkejut.webp";
import happyPortrait from "../../assets/lisa/senyum.webp";
import neutralPortrait from "../../assets/lisa/netral.webp";
import sadPortrait from "../../assets/lisa/sedih.webp";
import sarcasticPortrait from "../../assets/lisa/marah.webp";
import alertFace from "../../assets/lisa/terkejut-face.webp";
import happyFace from "../../assets/lisa/senyum-face.webp";
import neutralFace from "../../assets/lisa/netral-face.webp";
import sadFace from "../../assets/lisa/sedih-face.webp";
import sarcasticFace from "../../assets/lisa/marah-face.webp";

const PORTRAITS: Record<EmotionState, string> = {
  neutral: neutralPortrait,
  happy: happyPortrait,
  thinking: neutralPortrait,
  sad: sadPortrait,
  alert: alertPortrait,
  sarcastic: sarcasticPortrait,
};

const FACES: Record<EmotionState, string> = {
  neutral: neutralFace,
  happy: happyFace,
  thinking: neutralFace,
  sad: sadFace,
  alert: alertFace,
  sarcastic: sarcasticFace,
};

export const LISA_MOODS: Array<{ id: EmotionState; label: string }> = [
  { id: "neutral", label: "Netral" },
  { id: "happy", label: "Senyum" },
  { id: "sad", label: "Sedih" },
  { id: "sarcastic", label: "Marah" },
  { id: "alert", label: "Terkejut" },
];

function safeEmotion(emotion: EmotionState): EmotionState {
  return emotion in PORTRAITS ? emotion : "neutral";
}

function ThinkingDots() {
  return (
    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-1.5 backdrop-blur">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
          animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
          transition={{ repeat: Infinity, duration: 0.9, delay: index * 0.14 }}
        />
      ))}
    </span>
  );
}

export function LisaFace({ emotion = "neutral", size = 36, className }: { emotion?: EmotionState; size?: number; className?: string }) {
  const mood = safeEmotion(emotion);
  return (
    <span
      className={cn("relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full border border-emerald-300/70 bg-emerald-50 shadow-sm", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img src={FACES[mood]} alt="" draggable={false} className="h-full w-full scale-105 object-cover" />
    </span>
  );
}

export function LisaAvatar({
  emotion = "neutral",
  speech,
  compact = false,
  tone = "light",
  speaking = false,
  className,
}: {
  emotion?: EmotionState;
  speech?: string;
  compact?: boolean;
  tone?: "light" | "dark";
  speaking?: boolean;
  className?: string;
}) {
  const mood = safeEmotion(emotion);
  const speechText = speech ?? "Halo, saya LISA. Siap bantu catat transaksi, cek stok, pesanan, kuota, prediksi, dan anomali.";
  return (
    <div className={cn("flex items-end gap-3", compact ? "" : "w-full", className)}>
      <motion.div
        className="relative shrink-0"
        animate={{ y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: mood === "thinking" ? 1.6 : 4.2, ease: "easeInOut" }}
      >
        <div className={cn("absolute inset-x-6 bottom-1 h-7 rounded-full blur-2xl", tone === "dark" ? "bg-emerald-400/35" : "bg-emerald-400/25")} />
        <div
          className={cn(
            "relative overflow-hidden rounded-[2rem] border shadow-lift",
            compact ? "h-36 w-36" : "h-48 w-48",
            tone === "dark"
              ? "border-emerald-300/30 bg-gradient-to-b from-emerald-400/10 via-slate-950/40 to-slate-950/80"
              : "border-white bg-gradient-to-b from-emerald-50 via-white to-sky-50",
          )}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={mood}
              src={PORTRAITS[mood]}
              alt={`LISA dengan ekspresi ${mood}`}
              draggable={false}
              className="h-full w-full object-contain object-bottom"
              initial={{ opacity: 0, scale: 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,transparent_38%,rgba(15,23,42,0.14)_100%)]" />
          {mood === "thinking" ? <ThinkingDots /> : null}
          <span
            className={cn(
              "absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[8px] font-bold uppercase tracking-[.14em] backdrop-blur",
              tone === "dark" ? "bg-slate-950/60 text-emerald-200" : "bg-white/85 text-emerald-700",
            )}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            LISA
          </span>
          {speaking ? <span className="pointer-events-none absolute inset-0 animate-pulse rounded-[2rem] ring-2 ring-emerald-300/40" /> : null}
        </div>
      </motion.div>
      {!compact ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${mood}-${speechText}`}
            className={cn(
              "relative mb-5 min-w-0 max-w-[260px] flex-1 rounded-2xl rounded-bl-sm border px-3.5 py-2.5 text-xs leading-relaxed shadow-glass",
              tone === "dark" ? "border-emerald-300/25 bg-white/10 text-emerald-50 backdrop-blur" : "border-slate-200 bg-white text-slate-700",
            )}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
          >
            {speechText}
            <span
              className={cn(
                "absolute -left-1 bottom-2 h-2 w-2 rotate-45 border-b border-l",
                tone === "dark" ? "border-emerald-300/25 bg-[#122c2a]" : "border-slate-200 bg-white",
              )}
            />
          </motion.div>
        </AnimatePresence>
      ) : null}
    </div>
  );
}

export function LisaMoodPicker({
  value,
  onChange,
  onReset,
  tone = "light",
}: {
  value: EmotionState;
  onChange: (emotion: EmotionState) => void;
  onReset?: () => void;
  tone?: "light" | "dark";
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className={cn("text-[9px] font-bold uppercase tracking-[.16em]", tone === "dark" ? "text-emerald-200/70" : "text-slate-400")}>Ekspresi LISA</span>
        {onReset ? (
          <button type="button" onClick={onReset} className={cn("text-[9px] font-bold transition", tone === "dark" ? "text-emerald-300/80 hover:text-white" : "text-melon-dark hover:text-slate-900")}>
            Ikuti chat
          </button>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {LISA_MOODS.map((mood) => {
          const active = mood.id === value;
          return (
            <button
              key={mood.id}
              type="button"
              onClick={() => onChange(mood.id)}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[9px] font-bold transition",
                tone === "dark"
                  ? active
                    ? "border-emerald-300/60 bg-emerald-400/20 text-white"
                    : "border-white/10 bg-white/5 text-emerald-100/70 hover:bg-white/10"
                  : active
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                    : "border-slate-200 bg-white text-slate-500 hover:border-emerald-200",
              )}
            >
              <LisaFace emotion={mood.id} size={20} />
              {mood.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
