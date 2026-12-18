// Fixed IDs keep inventory references stable across fresh databases and restarts.
const entries = [
  ["frame", "Antique Gold Frame", "A brass-edged mount for a well-travelled portrait.", 35, "gold"],
  ["frame", "Silver Explorer Frame", "A cool silver mount with fine engraved edges.", 55, "silver"],
  ["frame", "Royal Frame", "A double-rimmed gilded mount from the royal archives.", 85, "royal"],
  ["background", "Enchanted Forest", "Bioluminescent exo-canopy lit by emerald orbital aurora.", 30, "forest", "/assets/accessories/space/enchanted-forest.jpg"],
  ["background", "Golden Expedition", "Sunlit horizon drifting across golden exoplanet dunes.", 45, "dunes", "/assets/accessories/space/golden-expedition.jpg"],
  ["background", "Ocean Mystery", "A deep-space vista illuminated by glowing cyan nebula clouds.", 60, "ocean", "/assets/accessories/space/ocean-mystery.jpg"],
  ["pin", "Compass Pin", "A small brass compass badge for mission navigation.", 20, "compass"],
  ["pin", "Treasure Pin", "A star-core emblem marking major planetary milestones.", 30, "treasure"],
  ["pin", "Ancient Map Pin", "An orbital chart badge stamped with fleet telemetry.", 40, "map"],
  ["companion", "Little Owl", "A quiet night watchman with a keen eye for clues.", 50, "owl"],
  ["companion", "Explorer Fox", "An inquisitive trail companion who always finds the path home.", 70, "fox"],
  ["companion", "Tiny Raven", "A black-winged courier with a taste for shiny trinkets.", 90, "raven"],
];

module.exports = entries.map(([slot, name, description, price, visual, asset], index) => ({
  _id: "636f646573737973686f70" + (index + 1).toString(16).padStart(2, "0"),
  slot, name, description, price, visual, ...(asset ? { asset } : {}),
}));
