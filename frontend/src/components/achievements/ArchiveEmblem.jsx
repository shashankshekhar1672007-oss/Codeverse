import { Award, Cpu, Gem, LockKeyhole, Orbit } from "lucide-react";
import { isSealed } from "./archivePresentation.js";

const categoryIcons = {
  exploration: Orbit,
  coding: Cpu,
  collection: Gem,
  hidden: Award,
};

export function ArchiveEmblem({ item, size = 64, className = "" }) {
  const sealed = isSealed(item);
  const Icon = sealed ? LockKeyhole : categoryIcons[item.category] ?? Award;

  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full flex items-center justify-center shrink-0 border-2 transition-all ${
        item.unlocked
          ? "bg-gradient-to-br from-solar/25 via-hull to-void border-solar-light text-solar-light shadow-[0_0_20px_-4px_rgba(251,191,36,0.55)]"
          : sealed
          ? "bg-void/90 border-starlight/15 text-mist/50"
          : "bg-hull/70 border-ion/30 text-ion/75"
      } ${className}`}
      aria-hidden="true"
    >
      <Icon size={Math.round(size * 0.44)} strokeWidth={1.6} />
    </div>
  );
}
