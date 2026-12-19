import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Sparkles, X } from "lucide-react";

const TONES = {
  emerald: {
    border: "border-emerald/55 shadow-[0_0_24px_-4px_rgba(16,185,129,0.45)]",
    iconColor: "text-emerald",
    Icon: CheckCircle2,
  },
  crimson: {
    border: "border-crimson/55 shadow-[0_0_24px_-4px_rgba(239,68,68,0.45)]",
    iconColor: "text-crimson",
    Icon: AlertCircle,
  },
  solar: {
    border: "border-solar/55 shadow-solar",
    iconColor: "text-solar-light",
    Icon: Sparkles,
  },
};

export function GameToast({ toast, onDismiss, durationMs = 3600 }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => onDismiss?.(), durationMs);
    return () => clearTimeout(timer);
  }, [toast, durationMs, onDismiss]);

  const tone = TONES[toast?.tone] ?? TONES.solar;
  const Icon = tone.Icon;

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 max-w-sm">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id ?? toast.title}
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="status"
            className={`pointer-events-auto hud-panel px-4 py-3 flex items-start gap-3 ${tone.border}`}
          >
            <Icon size={18} className={`${tone.iconColor} shrink-0 mt-0.5`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="font-heading font-semibold text-sm text-starlight leading-tight">{toast.title}</p>
              {toast.detail && <p className="font-mono text-xs text-mist mt-0.5">{toast.detail}</p>}
            </div>
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Dismiss notification"
                className="text-mist hover:text-starlight p-0.5 transition-colors"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
