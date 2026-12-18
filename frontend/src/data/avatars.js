export const AVATARS = [
  {
    id: "explorer-01",
    callsign: "EXP-01",
    tier: "TIER I",
    tierRank: 1,
    tierColor: "#94a3b8",
    price: 0,
    name: "Astra Vega",
    role: "Orbital Cadet",
    description: "Light flight suit built for first-time missions and outer-ring recon.",
  },
  {
    id: "explorer-02",
    callsign: "EXP-02",
    tier: "TIER II",
    tierRank: 2,
    tierColor: "#38bdf8",
    price: 0,
    name: "Orion Hale",
    role: "Solar Pathfinder",
    description: "Reinforced carbon-gold armor made for heavy-gravity planet landings.",
  },
  {
    id: "explorer-03",
    callsign: "EXP-03",
    tier: "TIER III",
    tierRank: 3,
    tierColor: "#2dd4bf",
    price: 120,
    name: "Lyra Solis",
    role: "Xenotech Specialist",
    description: "Tech-linked stealth rig tuned for decoding beacons and alien signals.",
  },
  {
    id: "explorer-04",
    callsign: "EXP-04",
    tier: "TIER IV",
    tierRank: 4,
    tierColor: "#60a5fa",
    price: 200,
    name: "Kael Zenith",
    role: "Void Tactician",
    description: "Cobalt armor with a glowing HUD visor for navigating deep-space routes.",
  },
  {
    id: "explorer-05",
    callsign: "EXP-05",
    tier: "TIER V",
    tierRank: 5,
    tierColor: "#f43f5e",
    price: 320,
    name: "Nyx Vance",
    role: "Nebula Vanguard",
    description: "Crimson battle armor with heavy shoulder shields and thermal optics.",
  },
  {
    id: "explorer-06",
    callsign: "EXP-06",
    tier: "TIER VI",
    tierRank: 6,
    tierColor: "#f59e0b",
    price: 480,
    name: "Soren Valk",
    role: "Pulsar Engineer",
    description: "Titanium exoskeleton powered by dual shoulder vents and an arc core.",
  },
  {
    id: "explorer-07",
    callsign: "EXP-07",
    tier: "TIER VII",
    tierRank: 7,
    tierColor: "#fbbf24",
    price: 680,
    name: "Zara Kestrel",
    role: "Starlight Warden",
    description: "Ivory-and-gold orbital armor with glowing stabilizers and a halo visor.",
  },
  {
    id: "explorer-08",
    callsign: "EXP-08",
    tier: "TIER VIII",
    tierRank: 8,
    tierColor: "#a855f7",
    price: 920,
    name: "Draven Thorne",
    role: "Singularity Marshal",
    description: "Heavy violet dreadnought suit with a full cyber-helm and arc emitters.",
  },
  {
    id: "explorer-09",
    callsign: "EXP-09",
    tier: "TIER IX",
    tierRank: 9,
    tierColor: "#fb923c",
    price: 1200,
    name: "Vespera Nova",
    role: "Celestial Admiral",
    description: "Gold-trimmed command armor crowned with a floating holographic halo.",
  },
  {
    id: "explorer-10",
    callsign: "EXP-10",
    tier: "TIER X",
    tierRank: 10,
    tierColor: "#22d3ee",
    price: 1500,
    name: "Aetherion Prime",
    role: "Cosmic Sovereign",
    description: "Mythic crystal-gold armor housing a glowing nebula inside an astrolabe helm.",
  },
].map((avatar) => ({
  ...avatar,
  src: `/assets/avatars/space/${avatar.id}.jpg`,
  iconSrc: `/assets/avatars/space/${avatar.id}.jpg`,
  mapSrc: `/assets/avatars/space/${avatar.id}.jpg`,
}));

export function isAvatarUnlocked(avatar, user) {
  if (!avatar) return false;
  if ((avatar.price ?? 0) === 0) return true;
  return (user?.unlockedAvatars ?? []).includes(avatar.id);
}

export function resolveAvatar(saved) {
  const base = typeof saved === "string" ? saved : saved?.base;
  const id = typeof base === "string" ? base.replace(/^\/assets\/avatars\//, "").replace(/\.(webp|png|jpg)$/, "") : "";
  return AVATARS.find((avatar) => avatar.id === id) ?? AVATARS[0];
}
