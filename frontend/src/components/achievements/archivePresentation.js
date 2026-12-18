import { Cpu, Gem, KeyRound, Orbit } from "lucide-react";

export const chapters = [
  {
    id: "exploration",
    label: "Exploration",
    chapter: "Orbital Voyages",
    note: "Honours for charting planets and decoding subspace artifacts.",
    Icon: Orbit,
  },
  {
    id: "coding",
    label: "Algorithms",
    chapter: "Logic Engineering",
    note: "Distinctions for precision coding clearances under live telemetry.",
    Icon: Cpu,
  },
  {
    id: "collection",
    label: "Relics",
    chapter: "Artifact Recovery",
    note: "Commendations for rare cores retrieved from deep-space sectors.",
    Icon: Gem,
  },
  {
    id: "hidden",
    label: "Classified",
    chapter: "Encrypted Honours",
    note: "Sealed fleet records revealed only when their trigger is satisfied.",
    Icon: KeyRound,
  },
];

export const statuses = [
  ["all", "All states"],
  ["unlocked", "Unlocked"],
  ["in-progress", "In progress"],
  ["locked", "Locked"],
  ["unavailable", "Offline"],
];

export const statusOf = (item) => (item.available === false && !item.unlocked ? "unavailable" : item.status);
export const statusLabel = (item) => statuses.find(([id]) => id === statusOf(item))?.[1] ?? "Locked";
export const isSealed = (item) => item.category === "hidden" && !item.unlocked;

export function recordedDate(value) {
  const date = new Date(value ?? "");
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}
