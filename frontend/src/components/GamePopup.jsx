import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

const ACCENT_MAP = {
  solar: {
    border: "border-solar/55 shadow-solar",
    bar: "from-transparent via-solar-light to-transparent",
    glow: "bg-solar/20",
  },
  emerald: {
    border: "border-emerald/55 shadow-[0_0_36px_-6px_rgba(16,185,129,0.48)]",
    bar: "from-transparent via-emerald to-transparent",
    glow: "bg-emerald/20",
  },
  ion: {
    border: "border-ion/55 shadow-ion",
    bar: "from-transparent via-ion to-transparent",
    glow: "bg-ion/20",
  },
};

export function GamePopup({
  open,
  onClose,
  accent = "solar",
  maxWidth = "max-w-md",
  ariaLabel = "Notification",
  children,
}) {
  const tone = ACCENT_MAP[accent] ?? ACCENT_MAP.solar;

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="game-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
        >
          <motion.div
            key="game-popup-card"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            onClick={(event) => event.stopPropagation()}
            className={`hud-panel relative w-full ${maxWidth} overflow-hidden p-6 sm:p-7 ${tone.border}`}
          >
            <div className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${tone.bar}`} />
            <div className={`pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full blur-3xl ${tone.glow}`} />

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close popup"
                className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-void/75 border border-starlight/15 text-mist hover:text-starlight hover:border-starlight/35 flex items-center justify-center transition-colors"
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}

            <div className="relative z-10">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
