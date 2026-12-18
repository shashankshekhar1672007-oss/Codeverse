// Fixed IDs keep inventory references stable across fresh databases and restarts.
const entries = [
  // Starter Visor Frames (01-03)
  ["frame", "Solar Flare Frame", "A gold-anodized titanium HUD bezel engineered for deep-orbit command suits.", 60, "gold"],
  ["frame", "Lunar Alloy Frame", "Brushed titanium orbital framing with crisp telemetry corner reticles.", 55, "silver"],
  ["frame", "Nebula Crown Frame", "Double-ringed flagship command bezel reserved for elite space explorers.", 110, "royal"],
  // Starter Orbital Backdrops (04-06)
  ["background", "Bioluminescent Exoplanet", "Twilight alien ridge overlooking a colossal ringed gas giant.", 50, "forest", "/assets/accessories/space/enchanted-forest.jpg"],
  ["background", "Twin-Sun Dunes", "Amber desert horizon illuminated by binary suns and rising moons.", 45, "dunes", "/assets/accessories/space/golden-expedition.jpg"],
  ["background", "Deep Space Nebula", "Luminous cyan-and-gold starlight clouds drifting across an asteroid belt.", 55, "ocean", "/assets/accessories/space/ocean-mystery.jpg"],
  // Mission Badges (07-09)
  ["pin", "Compass Pin", "A small brass compass badge for mission navigation.", 20, "compass"],
  ["pin", "Treasure Pin", "A star-core emblem marking major planetary milestones.", 30, "treasure"],
  ["pin", "Ancient Map Pin", "An orbital chart badge stamped with fleet telemetry.", 40, "map"],
  // Space Drones (10-12)
  ["companion", "Little Owl", "A quiet night watchman with a keen eye for clues.", 50, "owl"],
  ["companion", "Explorer Fox", "An inquisitive trail companion who always finds the path home.", 70, "fox"],
  ["companion", "Tiny Raven", "A black-winged courier with a taste for shiny trinkets.", 90, "raven"],
  // New Stylish Visor Frames (13-16)
  ["frame", "Ion Pulse Frame", "Luminous cyan holographic split-corner visor with laser telemetry pips.", 85, "ion-pulse"],
  ["frame", "Bio-Grid Matrix Frame", "Neon emerald algorithmic targeting reticle with cybernetic scanner bars.", 140, "emerald-matrix"],
  ["frame", "Crimson Nova Frame", "Deep crimson overdrive armor bezel with plasma-beveled lock-on reticles.", 220, "crimson-nova"],
  ["frame", "Event Horizon Apex Frame", "Prismatic obsidian-and-gold double aura frame with quantum corner crests.", 380, "singularity"],
  // New Tiered Orbital Backdrops (17-20)
  ["background", "Orbital Ring Citadel", "Colossal titanium orbital ring sweeping across deep sapphire starfields.", 95, "cyber-ring", "/assets/accessories/space/orbital-ring.jpg"],
  ["background", "Cryo-Aurora Horizon", "Crystalline ice spires beneath sweeping emerald-and-cyan plasma auroras.", 160, "ion-aurora", "/assets/accessories/space/cryo-aurora.jpg"],
  ["background", "Supernova Nursery", "Radiant crimson-and-gold stellar shockwave filaments around a pulsar.", 260, "crimson-supernova", "/assets/accessories/space/supernova-nursery.jpg"],
  ["background", "Singularity Event Horizon", "Gravitational-lensed obsidian black hole ringed by a golden accretion disk.", 420, "black-hole", "/assets/accessories/space/singularity-horizon.jpg"],
];

module.exports = entries.map(([slot, name, description, price, visual, asset], index) => ({
  _id: "636f646573737973686f70" + (index + 1).toString(16).padStart(2, "0"),
  slot, name, description, price, visual, ...(asset ? { asset } : {}),
}));
