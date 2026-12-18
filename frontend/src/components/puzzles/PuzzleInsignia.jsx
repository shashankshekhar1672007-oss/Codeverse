import { Boxes, CodeXml, Fingerprint, Gem, Network, Route } from "lucide-react";

const insignias = {
  detective: Network,
  arrangement: Gem,
  cipher: Fingerprint,
  maze: Route,
  workshop: Boxes,
  code: CodeXml,
};

export function PuzzleInsignia({ mechanic }) {
  const Mark = insignias[mechanic] ?? Network;
  return (
    <span
      className="w-10 h-10 rounded-full bg-hull-light border border-ion/50 text-ion flex items-center justify-center shrink-0 shadow-[0_0_16px_-4px_rgba(56,189,248,0.45)]"
      aria-hidden="true"
    >
      <Mark size={18} strokeWidth={1.6} />
    </span>
  );
}
