import { Radio } from "lucide-react";

export default function CluePanel({ clue }) {
  return (
    <section className="p-4 rounded-md bg-ion/10 border border-ion/30 space-y-1.5" aria-label="Decoded Transmission">
      <h3 className="telemetry-kicker text-ion">
        <Radio size={13} aria-hidden="true" /> Decoded Subspace Clue
      </h3>
      <p className="text-sm text-starlight leading-relaxed">
        {clue ?? "Transmit a passing solution to unlock the sector's hidden log."}
      </p>
    </section>
  );
}
