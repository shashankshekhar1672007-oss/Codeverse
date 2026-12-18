const frameStyles = {
  gold: {
    border: "border-2 border-solar-light",
    glow: "shadow-[0_0_24px_-4px_rgba(251,191,36,0.65),inset_0_0_18px_rgba(251,191,36,0.2)]",
    corner: "border-solar-light",
    badge: "SOLAR",
  },
  silver: {
    border: "border-2 border-ion",
    glow: "shadow-[0_0_24px_-4px_rgba(56,189,248,0.6),inset_0_0_18px_rgba(56,189,248,0.18)]",
    corner: "border-ion",
    badge: "TITANIUM",
  },
  royal: {
    border: "border-2 border-amber-300 ring-2 ring-ion/50 ring-offset-2 ring-offset-void",
    glow: "shadow-[0_0_32px_-2px_rgba(251,191,36,0.75)]",
    corner: "border-amber-200",
    badge: "ADMIRAL",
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
          <span className={`absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 ${style.corner}`} />
          <span className={`absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 ${style.corner}`} />
          <span className={`absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 ${style.corner}`} />
          <span className={`absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 ${style.corner}`} />
        </span>
      )}
    </span>
  );
}
