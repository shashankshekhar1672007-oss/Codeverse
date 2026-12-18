const COSMETIC_OVERRIDES = {
  // Frames (Visor & HUD Mounts)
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
  // Backgrounds (Orbital Sectors)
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
  // Pins (Mission Badges)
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
  // Companions (Space Drones)
  owl: {
    name: "Starlight Owl Bot",
    description: "Autonomous white-and-gold night optics drone with silent ion thrusters.",
    asset: "/assets/accessories/space/little-owl.jpg",
    slotLabel: "Space Drone",
  },
  fox: {
    name: "Solaris Fox Drone",
    description: "Agile amber-titanium surface scout equipped with a telemetry visor.",
    asset: "/assets/accessories/space/explorer-fox.jpg",
    slotLabel: "Space Drone",
  },
  raven: {
    name: "Void Raven Probe",
    description: "Obsidian deep-void reconnaissance drone tuned for anomaly sweeps.",
    asset: "/assets/accessories/space/tiny-raven.jpg",
    slotLabel: "Space Drone",
  },
};

export const COSMETIC_SLOT_LABELS = {
  frame: "Visor Frames",
  background: "Orbital Backdrops",
  pin: "Mission Badges",
  companion: "Space Drones",
};

export function presentCosmetic(item) {
  if (!item) return item;
  const override = Object.hasOwn(COSMETIC_OVERRIDES, item.visual) ? COSMETIC_OVERRIDES[item.visual] : null;
  if (!override) return item;
  return {
    ...item,
    name: override.name,
    description: override.description,
    cosmicAsset: override.asset ?? null,
    slotLabel: override.slotLabel,
  };
}

export function equipmentArtwork(item) {
  if (!item) return null;
  const override = Object.hasOwn(COSMETIC_OVERRIDES, item.visual) ? COSMETIC_OVERRIDES[item.visual] : null;
  return override?.asset ?? null;
}
