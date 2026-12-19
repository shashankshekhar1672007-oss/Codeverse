const COSMETIC_OVERRIDES = {
  // Visor Frames
  gold: {
    name: "Solar Flare Frame",
    description: "A gold-anodized titanium HUD bezel engineered for deep-orbit command suits.",
    slotLabel: "Visor Frame",
  },
  silver: {
    name: "Lunar Alloy Frame",
    description: "Brushed titanium orbital framing with crisp telemetry corner reticles.",
    slotLabel: "Visor Frame",
  },
  royal: {
    name: "Nebula Crown Frame",
    description: "Double-ringed flagship command bezel reserved for elite space explorers.",
    slotLabel: "Visor Frame",
  },
  "ion-pulse": {
    name: "Ion Pulse Frame",
    description: "Luminous cyan holographic split-corner visor with laser telemetry pips.",
    slotLabel: "Visor Frame",
  },
  "emerald-matrix": {
    name: "Bio-Grid Matrix Frame",
    description: "Neon emerald algorithmic targeting reticle with cybernetic scanner bars.",
    slotLabel: "Visor Frame",
  },
  "crimson-nova": {
    name: "Crimson Nova Frame",
    description: "Deep crimson overdrive armor bezel with plasma-beveled lock-on reticles.",
    slotLabel: "Visor Frame",
  },
  singularity: {
    name: "Event Horizon Apex Frame",
    description: "Prismatic obsidian-and-gold double aura frame with quantum corner crests.",
    slotLabel: "Visor Frame",
  },

  // Orbital Backdrops
  forest: {
    name: "Bioluminescent Exoplanet",
    description: "Twilight alien ridge overlooking a colossal ringed gas giant.",
    asset: "/assets/accessories/space/enchanted-forest.jpg",
    slotLabel: "Orbital Backdrop",
  },
  dunes: {
    name: "Twin-Sun Dunes",
    description: "Amber desert horizon illuminated by binary suns and rising moons.",
    asset: "/assets/accessories/space/golden-expedition.jpg",
    slotLabel: "Orbital Backdrop",
  },
  ocean: {
    name: "Deep Space Nebula",
    description: "Luminous cyan-and-gold starlight clouds drifting across an asteroid belt.",
    asset: "/assets/accessories/space/ocean-mystery.jpg",
    slotLabel: "Orbital Backdrop",
  },
  "cyber-ring": {
    name: "Orbital Ring Citadel",
    description: "Colossal titanium orbital ring sweeping across deep sapphire starfields.",
    asset: "/assets/accessories/space/orbital-ring.jpg",
    slotLabel: "Orbital Backdrop",
  },
  "ion-aurora": {
    name: "Cryo-Aurora Horizon",
    description: "Crystalline ice spires beneath sweeping emerald-and-cyan plasma auroras.",
    asset: "/assets/accessories/space/cryo-aurora.jpg",
    slotLabel: "Orbital Backdrop",
  },
  "crimson-supernova": {
    name: "Supernova Nursery",
    description: "Radiant crimson-and-gold stellar shockwave filaments around a pulsar.",
    asset: "/assets/accessories/space/supernova-nursery.jpg",
    slotLabel: "Orbital Backdrop",
  },
  "black-hole": {
    name: "Singularity Event Horizon",
    description: "Gravitational-lensed obsidian black hole ringed by a golden accretion disk.",
    asset: "/assets/accessories/space/singularity-horizon.jpg",
    slotLabel: "Orbital Backdrop",
  },

  // Mission Badges
  compass: {
    name: "Pulsar Orbit Badge",
    description: "An engraved astrogation vector insignia worn on EVA chest plates.",
    slotLabel: "Mission Badge",
  },
  treasure: {
    name: "Starlight Core Badge",
    description: "A gilded cargo-lock emblem marking recovered planetary artifacts.",
    slotLabel: "Mission Badge",
  },
  map: {
    name: "Galactic Chart Badge",
    description: "A holographic trajectory crest issued by Codeverse Command.",
    slotLabel: "Mission Badge",
  },

  // Space Drones
  owl: {
    name: "Starlight Owl Bot",
    description: "Autonomous white-and-gold night optics drone with silent ion thrusters.",
    asset: "/assets/accessories/space/little-owl.jpg",
    slotLabel: "Space Drone",
    perk: "+5% Star Credits per mission",
  },
  fox: {
    name: "Solaris Fox Drone",
    description: "Agile amber-titanium surface scout equipped with a telemetry visor.",
    asset: "/assets/accessories/space/explorer-fox.jpg",
    slotLabel: "Space Drone",
    perk: "+8% Star Credits per mission",
  },
  raven: {
    name: "Void Raven Probe",
    description: "Obsidian deep-void reconnaissance drone tuned for anomaly sweeps.",
    asset: "/assets/accessories/space/tiny-raven.jpg",
    slotLabel: "Space Drone",
    perk: "+10% Star Credits per mission",
  },
  falcon: {
    name: "Aether Falcon Interceptor",
    description: "Supersonic cyan-and-titanium orbital falcon drone with vector wings and targeting optics.",
    asset: "/assets/accessories/space/aether-falcon.svg",
    slotLabel: "Space Drone",
    perk: "+12% Star Credits per mission",
  },
  lynx: {
    name: "Quantum Lynx Sentinel",
    description: "Stealth obsidian-and-emerald reconnaissance cat drone with neon optical sensors.",
    asset: "/assets/accessories/space/quantum-lynx.svg",
    slotLabel: "Space Drone",
    perk: "+15% Star Credits per mission",
  },
  mantis: {
    name: "Helios Mantis Automaton",
    description: "Gilded gold-and-amber orbital repair drone powered by a glowing solar reactor core.",
    asset: "/assets/accessories/space/helios-mantis.svg",
    slotLabel: "Space Drone",
    perk: "+18% Star Credits per mission",
  },
  phoenix: {
    name: "Nebula Phoenix Courier",
    description: "Radiant crimson-and-gold plasma-winged flagship messenger drone.",
    asset: "/assets/accessories/space/nebula-phoenix.svg",
    slotLabel: "Space Drone",
    perk: "+22% Star Credits per mission",
  },
  manta: {
    name: "Singularity Manta Core",
    description: "Mythic obsidian-and-prismatic AI manta companion ringed by holographic gyroscopes.",
    asset: "/assets/accessories/space/singularity-manta.svg",
    slotLabel: "Space Drone",
    perk: "+25% Star Credits per mission",
  },
};

export const COSMETIC_SLOT_LABELS = {
  frame: "Visor Frames",
  background: "Orbital Backdrops",
  pin: "Mission Badges",
  companion: "Space Drones",
};

// Direct ID lookup so any component can render the user's active backdrop immediately
const BACKDROP_BY_ID = {
  "636f646573737973686f7004": { visual: "forest", ...COSMETIC_OVERRIDES.forest },
  "636f646573737973686f7005": { visual: "dunes", ...COSMETIC_OVERRIDES.dunes },
  "636f646573737973686f7006": { visual: "ocean", ...COSMETIC_OVERRIDES.ocean },
  "636f646573737973686f7011": { visual: "cyber-ring", ...COSMETIC_OVERRIDES["cyber-ring"] },
  "636f646573737973686f7012": { visual: "ion-aurora", ...COSMETIC_OVERRIDES["ion-aurora"] },
  "636f646573737973686f7013": { visual: "crimson-supernova", ...COSMETIC_OVERRIDES["crimson-supernova"] },
  "636f646573737973686f7014": { visual: "black-hole", ...COSMETIC_OVERRIDES["black-hole"] },
};

export function presentCosmetic(item) {
  if (!item) return item;
  const override = Object.hasOwn(COSMETIC_OVERRIDES, item.visual) ? COSMETIC_OVERRIDES[item.visual] : null;
  if (!override) return item;
  return {
    ...item,
    name: override.name,
    description: override.description,
    cosmicAsset: override.asset ?? item.asset ?? null,
    slotLabel: override.slotLabel,
    ...(override.perk ? { perk: override.perk } : {}),
  };
}

export function equipmentArtwork(item) {
  if (!item) return null;
  const override = Object.hasOwn(COSMETIC_OVERRIDES, item.visual) ? COSMETIC_OVERRIDES[item.visual] : null;
  return override?.asset ?? item.asset ?? null;
}

export function resolveEquippedBackdrop(user) {
  const id = user?.avatar?.equipped?.background;
  if (!id) return null;
  if (typeof id === "object" && id !== null) {
    const presented = presentCosmetic(id);
    return { ...presented, asset: equipmentArtwork(presented) };
  }
  return BACKDROP_BY_ID[String(id)] ?? null;
}
