const ACHIEVEMENT_OVERRIDES = {
  "first-expedition": {
    name: "First Launch",
    description: "Your flight computer logged its first verified mission clearance.",
    condition: "Clear your first coding mission on any planet.",
  },
  "island-voyager": {
    name: "Planetary Pioneer",
    description: "Every orbital mission on an entire planet bears your beacon.",
    condition: "Complete every published mission on one planet.",
  },
  "world-explorer": {
    name: "Starfarer",
    description: "Your trajectory logs span five distinct planetary systems.",
    condition: "Complete a mission on each of 5 different planets.",
  },
  "master-explorer": {
    name: "Galactic Voyager",
    description: "All ten planetary sectors are charted in your Star Log.",
    condition: "Complete all 10 planets.",
  },
  "getting-started": {
    name: "Orbital Initiate",
    description: "Five algorithmic anomalies resolved under live telemetry.",
  },
  "logic-master": {
    name: "Cosmic Tactician",
    description: "Ten stellar systems decrypted with precision engineering.",
  },
  "flawless-solver": {
    name: "Zero-Fault Pilot",
    description: "Three consecutive first-pass transmissions with zero failed verdicts.",
  },
  "knowledge-keeper": {
    name: "Stellar Archivist",
    description: "Twenty-five planetary algorithms archived in your core memory.",
  },
  "treasure-hunter": {
    name: "Relic Seeker",
    description: "Recover a deep-space artifact from a planetary surface.",
  },
  "secret-seeker": {
    name: "Anomaly Explorer",
    description: "Followed an uncharted subspace ping beyond standard star lanes.",
  },
  "persistent-explorer": {
    name: "Orbital Endurance",
    description: "Logged verified missions across three separate UTC orbital cycles.",
  },
  "legend-of-codeverse": {
    name: "Legend of Codeverse",
    description: "Every Fleet Command distinction is inscribed under your callsign.",
  },
  "first-mystery-solved": {
    name: "First Signal Decoded",
    description: "Your first subspace artifact puzzle yielded its hidden transmission.",
  },
};

export function presentAchievement(item) {
  if (!item) return item;
  const override = Object.hasOwn(ACHIEVEMENT_OVERRIDES, item.key) ? ACHIEVEMENT_OVERRIDES[item.key] : null;
  if (!override) return item;
  return {
    ...item,
    name: item.category === "hidden" && !item.unlocked ? "Encrypted Commendation" : override.name,
    description: item.category === "hidden" && !item.unlocked ? item.description : (override.description ?? item.description),
    condition: override.condition ?? item.condition,
  };
}
