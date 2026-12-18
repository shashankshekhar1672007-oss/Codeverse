const frameStyles = {
  gold: {
    border: "border-2 border-solar-light",
    glow: "shadow-[0_0_24px_-4px_rgba(251,191,36,0.65),inset_0_0_18px_rgba(251,191,36,0.2)]",
    corner: "border-solar-light",
  },
  silver: {
    border: "border-2 border-ion",
    glow: "shadow-[0_0_24px_-4px_rgba(56,189,248,0.6),inset_0_0_18px_rgba(56,189,248,0.18)]",
    corner: "border-ion",
  },
  royal: {
    border: "border-2 border-amber-300 ring-2 ring-ion/50 ring-offset-2 ring-offset-void",
    glow: "shadow-[0_0_32px_-2px_rgba(251,191,36,0.75)]",
    corner: "border-amber-200",
  },
  "ion-pulse": {
    border: "border-2 border-cyan-300 ring-1 ring-cyan-400/50",
    glow: "shadow-[0_0_28px_-2px_rgba(34,211,238,0.78),inset_0_0_22px_rgba(34,211,238,0.28)]",
    corner: "border-cyan-200",
    accentBar: "from-transparent via-cyan-300 to-transparent",
  },
  "emerald-matrix": {
    border: "border-2 border-emerald ring-1 ring-emerald/40",
    glow: "shadow-[0_0_28px_-2px_rgba(16,185,129,0.75),inset_0_0_22px_rgba(16,185,129,0.25)]",
    corner: "border-emerald",
    accentBar: "from-transparent via-emerald to-transparent",
    gridOverlay: true,
  },
  "crimson-nova": {
    border: "border-2 border-rose-500 ring-1 ring-amber-400/55 ring-offset-1 ring-offset-void",
    glow: "shadow-[0_0_30px_-2px_rgba(244,63,94,0.8),inset_0_0_24px_rgba(251,146,60,0.25)]",
    corner: "border-amber-300",
    accentBar: "from-rose-500 via-amber-400 to-rose-500",
  },
  singularity: {
    border: "border-2 border-amber-300 ring-2 ring-cyan-400/70 ring-offset-2 ring-offset-void",
    glow: "shadow-[0_0_38px_rgba(251,191,36,0.7),inset_0_0_26px_rgba(56,189,248,0.32)]",
    corner: "border-amber-200",
    accentBar: "from-cyan-400 via-amber-300 to-cyan-400",
    crown: true,
  },
};

export function PortraitFrame({ frame, children, className = "", foreground = false }) {
  const style = frame ? frameStyles[frame.visual] ?? frameStyles.gold : null;

  return (
    <span className={`relative block aspect-square rounded-xl overflow-hidden ${className}`}>
      <span className={`block h-full w-full ${frame ? "p-1.5" : ""}`}>{children}</span>
      {frame && style && (
        <span
          role="img"
          aria-label={frame.name}
          className={`pointer-events-none absolute inset-0 rounded-xl ${style.border} ${style.glow} ${
            foreground ? "z-20" : ""
          }`}
        >
          {style.gridOverlay && (
            <span
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to bottom, rgba(16,185,129,0.25) 1px, transparent 1px)",
                backgroundSize: "100% 6px",
              }}
            />
          )}
          {style.accentBar && (
            <>
              <span className={`absolute inset-x-4 top-0 h-[2px] bg-gradient-to-r ${style.accentBar}`} />
              <span className={`absolute inset-x-4 bottom-0 h-[2px] bg-gradient-to-r ${style.accentBar}`} />
            </>
          )}
          {style.crown && (
            <span className="absolute top-1 left-1/2 -translate-x-1/2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rotate-45 bg-cyan-300 shadow-[0_0_6px_rgba(34,211,238,0.9)]" />
              <span className="w-2 h-2 rotate-45 bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.95)]" />
              <span className="w-1.5 h-1.5 rotate-45 bg-cyan-300 shadow-[0_0_6px_rgba(34,211,238,0.9)]" />
            </span>
          )}
          <span className={`absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 rounded-tl-sm ${style.corner}`} />
          <span className={`absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 rounded-tr-sm ${style.corner}`} />
          <span className={`absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 rounded-bl-sm ${style.corner}`} />
          <span className={`absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 rounded-br-sm ${style.corner}`} />
        </span>
      )}
    </span>
  );
}
