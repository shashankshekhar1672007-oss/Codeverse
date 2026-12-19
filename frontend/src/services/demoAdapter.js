import { PLANETS } from "../data/planets.js";

export const DEMO_TOKEN = "demo-token";
const STORAGE_KEY = "codeverse_demo_state_v1";

const AVATAR_PRICES = {
  "explorer-01": 0,
  "explorer-02": 0,
  "explorer-03": 120,
  "explorer-04": 200,
  "explorer-05": 320,
  "explorer-06": 480,
  "explorer-07": 680,
  "explorer-08": 920,
  "explorer-09": 1200,
  "explorer-10": 1500,
};

const SHOP_CATALOGUE = [
  ["frame", "Solar Flare Frame", "A gold-anodized titanium HUD bezel engineered for deep-orbit command suits.", 60, "gold"],
  ["frame", "Lunar Alloy Frame", "Brushed titanium orbital framing with crisp telemetry corner reticles.", 55, "silver"],
  ["frame", "Nebula Crown Frame", "Double-ringed flagship command bezel reserved for elite space explorers.", 110, "royal"],
  ["background", "Bioluminescent Exoplanet", "Twilight alien ridge overlooking a colossal ringed gas giant.", 50, "forest"],
  ["background", "Twin-Sun Dunes", "Amber desert horizon illuminated by binary suns and rising moons.", 45, "dunes"],
  ["background", "Deep Space Nebula", "Luminous cyan-and-gold starlight clouds drifting across an asteroid belt.", 55, "ocean"],
  ["pin", "Pulsar Orbit Badge", "An engraved astrogation vector insignia worn on EVA chest plates.", 20, "compass"],
  ["pin", "Starlight Core Badge", "A gilded cargo-lock emblem marking recovered planetary artifacts.", 30, "treasure"],
  ["pin", "Galactic Chart Badge", "A holographic trajectory crest issued by Codeverse Command.", 40, "map"],
  ["companion", "Starlight Owl Bot", "Autonomous white-and-gold night optics drone with silent ion thrusters.", 50, "owl", "/assets/accessories/space/little-owl.jpg"],
  ["companion", "Solaris Fox Drone", "Agile amber-titanium surface scout equipped with a telemetry visor.", 70, "fox", "/assets/accessories/space/explorer-fox.jpg"],
  ["companion", "Void Raven Probe", "Obsidian deep-void reconnaissance drone tuned for anomaly sweeps.", 90, "raven", "/assets/accessories/space/tiny-raven.jpg"],
  ["frame", "Ion Pulse Frame", "Luminous cyan holographic split-corner visor with laser telemetry pips.", 85, "ion-pulse"],
  ["frame", "Bio-Grid Matrix Frame", "Neon emerald algorithmic targeting reticle with cybernetic scanner bars.", 140, "emerald-matrix"],
  ["frame", "Crimson Nova Frame", "Deep crimson overdrive armor bezel with plasma-beveled lock-on reticles.", 220, "crimson-nova"],
  ["frame", "Event Horizon Apex Frame", "Prismatic obsidian-and-gold double aura frame with quantum corner crests.", 380, "singularity"],
  ["background", "Orbital Ring Citadel", "Colossal titanium orbital ring sweeping across deep sapphire starfields.", 95, "cyber-ring", "/assets/accessories/space/orbital-ring.jpg"],
  ["background", "Cryo-Aurora Horizon", "Crystalline ice spires beneath sweeping emerald-and-cyan plasma auroras.", 160, "ion-aurora", "/assets/accessories/space/cryo-aurora.jpg"],
  ["background", "Supernova Nursery", "Radiant crimson-and-gold stellar shockwave filaments around a pulsar.", 260, "crimson-supernova", "/assets/accessories/space/supernova-nursery.jpg"],
  ["background", "Singularity Event Horizon", "Gravitational-lensed obsidian black hole ringed by a golden accretion disk.", 420, "black-hole", "/assets/accessories/space/singularity-horizon.jpg"],
  ["companion", "Aether Falcon Interceptor", "Supersonic cyan-and-titanium orbital falcon drone with vector wings and targeting optics.", 120, "falcon", "/assets/accessories/space/aether-falcon.svg"],
  ["companion", "Quantum Lynx Sentinel", "Stealth obsidian-and-emerald reconnaissance cat drone with neon optical sensors.", 170, "lynx", "/assets/accessories/space/quantum-lynx.svg"],
  ["companion", "Helios Mantis Automaton", "Gilded gold-and-amber orbital repair drone powered by a glowing solar reactor core.", 230, "mantis", "/assets/accessories/space/helios-mantis.svg"],
  ["companion", "Nebula Phoenix Courier", "Radiant crimson-and-gold plasma-winged flagship messenger drone.", 310, "phoenix", "/assets/accessories/space/nebula-phoenix.svg"],
  ["companion", "Singularity Manta Core", "Mythic obsidian-and-prismatic AI manta companion ringed by holographic gyroscopes.", 400, "manta", "/assets/accessories/space/singularity-manta.svg"],
].map(([slot, name, description, price, visual, asset], index) => ({
  id: "636f646573737973686f70" + (index + 1).toString(16).padStart(2, "0"),
  slot,
  name,
  description,
  price,
  visual,
  ...(asset ? { asset } : {}),
}));

const ACHIEVEMENTS_CATALOGUE = [
  { key: "first-expedition", name: "First Launch", category: "exploration", description: "Clear your first coding mission on any planet.", condition: "Complete 1 mission", metric: "missions", threshold: 1, reward: { coins: 30 } },
  { key: "island-voyager", name: "Planetary Pioneer", category: "exploration", description: "Clear every mission on an entire planet.", condition: "Complete all missions on 1 planet", metric: "clearedIslands", threshold: 1, reward: { coins: 75 } },
  { key: "world-explorer", name: "Starfarer", category: "exploration", description: "Explore five distinct planetary systems.", condition: "Complete a mission on 5 planets", metric: "visitedIslands", threshold: 5, reward: { coins: 100 } },
  { key: "master-explorer", name: "Galactic Voyager", category: "exploration", description: "Chart all 10 planets across Codeverse.", condition: "Complete all 10 planets", metric: "clearedIslands", threshold: 10, reward: { title: "Galactic Voyager" } },
  { key: "getting-started", name: "Orbital Initiate", category: "coding", description: "Resolve 5 planetary coding trials.", condition: "Complete 5 coding missions", metric: "missions", threshold: 5, reward: { coins: 50 } },
  { key: "logic-master", name: "Cosmic Tactician", category: "coding", description: "Resolve 10 planetary coding trials.", condition: "Complete 10 coding missions", metric: "missions", threshold: 10, reward: { coins: 60 } },
  { key: "flawless-solver", name: "Zero-Fault Pilot", category: "coding", description: "Clear 3 missions on your first attempt.", condition: "Complete 3 missions flawlessly", metric: "flawless", threshold: 3, reward: { coins: 75 } },
  { key: "knowledge-keeper", name: "Stellar Archivist", category: "coding", description: "Resolve 25 planetary coding trials.", condition: "Complete 25 coding missions", metric: "missions", threshold: 25, reward: { coins: 100 } },
  { key: "treasure-hunter", name: "Relic Seeker", category: "collection", description: "Recover a planetary artifact.", condition: "Surface relic scan", metric: null, threshold: 1, reward: { coins: 40 }, unavailable: "Surface artifact scanning is offline in this build." },
  { key: "secret-seeker", name: "Anomaly Explorer", category: "hidden", description: "Hidden deep-space anomaly.", condition: "Complete a hidden bonus challenge", metric: null, threshold: 1, reward: { badge: true }, unavailable: "Hidden bonus challenges are offline." },
  { key: "persistent-explorer", name: "Orbital Endurance", category: "hidden", description: "Log missions across 3 separate UTC cycles.", condition: "Complete missions on 3 UTC days", metric: "days", threshold: 3, reward: { coins: 60 } },
  { key: "legend-of-codeverse", name: "Legend of Codeverse", category: "hidden", description: "Earn every fleet commendation.", condition: "Unlock all other commendations", metric: null, threshold: 12, reward: { title: "Legend of Codeverse" }, unavailable: "Requires all commendations." },
  { key: "first-mystery-solved", name: "First Signal Decoded", category: "exploration", description: "Decode a subspace artifact puzzle.", condition: "Solve 1 subspace puzzle", metric: "puzzles", threshold: 1, reward: { badge: true } },
];

const DEMO_PUZZLES = [
  {
    id: "demo-session-1",
    puzzleId: "missing-relic",
    title: "The Rogue Beacon Signal",
    island: "array-archipelago",
    difficulty: "Easy",
    mechanic: "detective",
    coins: 45,
    minutes: 4,
    milestone: 2,
    story: "A telemetry packet vanished from Sector Array Slot 4 during orbital handover. Identify the space explorer responsible and pin the decisive logs.",
    objective: "Select the only explorer profile matching all decisive logs and pin the supporting evidence chain.",
    instructions: "Cross out ruled-out profiles, select the culprit, and pin the decisive records.",
    tags: ["arrays", "telemetry"],
    hints: [
      "Start with Slot 4 authorization.",
      "Check who held the Dawn orbital watch.",
    ],
    explanation: "Astra and Orion have Slot 4 clearance, but only Orion was assigned to the Dawn orbital watch.",
    data: {
      columns: ["Slot Clearance", "Orbital Watch"],
      suspects: [
        { id: "ida", name: "Lt. Astra", values: ["2, 4", "Evening"] },
        { id: "oren", name: "Cmdr. Orion", values: ["4, 6", "Dawn"] },
        { id: "mara", name: "Dr. Lyra", values: ["1, 6", "Dawn"] },
      ],
      evidence: [
        { id: "drawer", title: "Slot 4 Access Log", text: "Only crew cleared for Slot 4 could unseal the bay." },
        { id: "dawn", title: "Dawn Watch Telemetry", text: "The anomaly occurred during the Dawn shift." },
        { id: "glass", title: "Airlock Pressure Note", text: "Hull pressure remained nominal throughout." },
      ],
      links: 2,
    },
    solution: { suspect: "oren", evidence: ["drawer", "dawn"] },
  },
  {
    id: "demo-session-2",
    puzzleId: "messenger-relay",
    title: "Subspace Relay Inversion",
    island: "stringwood-forest",
    difficulty: "Medium",
    mechanic: "cipher",
    coins: 60,
    minutes: 6,
    milestone: 4,
    story: "Intercepted orbital telemetry arrived in reverse packet order from Lexis-9. Calibrate the frequency ring and decode the command.",
    objective: "Rotate the dial so ⬡ aligns with D, map the glyphs, and enter the decoded phrase.",
    instructions: "Rotate the inner ring to align ⬡ → D, map each symbol, then read the packets from bottom to top.",
    tags: ["strings", "cipher"],
    hints: ["Click Rotate Right 3 times to align ⬡ with D.", "Read the three decoded rows from bottom row to top row."],
    explanation: "Aligned rows spell REE, KTH, DOC. Reading bottom-to-top recovers DOCK THREE.",
    data: {
      alphabet: [..."DOCKTHRE"],
      ring: [..."◈✦◇⬡⊙◐△◉"],
      calibration: { glyph: "⬡", letter: "D" },
      groups: [["◇", "◉", "◉"], ["⬡", "⊙", "◐"], ["◈", "✦", "◇"]],
      symbols: ["◈", "✦", "◇", "⬡", "⊙", "◐", "◉"],
      reading: "Read each row left-to-right starting from the bottom packet upward.",
    },
    solution: { answer: "DOCKTHREE" },
  },
];

function defaultState() {
  const now = new Date().toISOString();
  return {
    user: {
      _id: "demo-explorer-01",
      username: "AstraVega",
      email: "astra@codeverse.space",
      xp: 340,
      level: 4,
      coins: 450,
      avatar: { base: "explorer-01", equipped: {} },
      unlockedAvatars: ["explorer-01", "explorer-02"],
      inventory: [],
      inventoryPurchases: [],
      streak: { count: 1, lastClaimDate: null },
      achievements: [{ achievement: "first-expedition", unlockedAt: now, reward: { coins: 30 } }],
    },
    completedMissions: {
      "array-archipelago-1": now,
      "stringwood-forest-1": now,
    },
    missionMetrics: {
      "array-archipelago-1": { stars: 3, bestTimeMs: 18 },
      "stringwood-forest-1": { stars: 3, bestTimeMs: 22 },
    },
    submissionHistory: {},
    puzzleSessions: {
      "demo-session-1": {
        id: "demo-session-1",
        status: "available",
        draft: {},
        revision: 0,
        hintsUsed: 0,
        attempts: 0,
        lastVerdict: null,
        coinsAwarded: 0,
        completedAt: null,
      },
      "demo-session-2": {
        id: "demo-session-2",
        status: "available",
        draft: {},
        revision: 0,
        hintsUsed: 0,
        attempts: 0,
        lastVerdict: null,
        coinsAwarded: 0,
        completedAt: null,
      },
    },
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore corrupt storage
  }
  const initial = defaultState();
  saveState(initial);
  return initial;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function getDemoUser() {
  return loadState().user;
}

function missionIdFor(planetSlug, level) {
  return `${planetSlug}-${level}`;
}

function parseMissionId(id) {
  const match = /^(.+)-(\d+)$/.exec(id || "");
  if (!match) return null;
  const planet = PLANETS.find((p) => p.id === match[1]);
  if (!planet) return null;
  return { planet, level: Number(match[2]) };
}

const DRONE_BONUS_BY_ID = {
  "636f646573737973686f700a": 0.05,
  "636f646573737973686f700b": 0.08,
  "636f646573737973686f700c": 0.1,
  "636f646573737973686f7015": 0.12,
  "636f646573737973686f7016": 0.15,
  "636f646573737973686f7017": 0.18,
  "636f646573737973686f7018": 0.22,
  "636f646573737973686f7019": 0.25,
};

function getDemoDailyTarget() {
  const dayKey = new Date().toISOString().slice(0, 10);
  let hash = 2166136261;
  for (let i = 0; i < dayKey.length; i++) {
    hash ^= dayKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const planet = PLANETS[(hash >>> 0) % PLANETS.length];
  return { dayKey, planet, level: 1, missionId: missionIdFor(planet.id, 1) };
}

function buildIslandDto(planet, state) {
  const levels = Array.from({ length: planet.totalLevels }, (_, idx) => {
    const level = idx + 1;
    const id = missionIdFor(planet.id, level);
    const prevId = missionIdFor(planet.id, level - 1);
    const done = Boolean(state.completedMissions[id]);
    const unlocked = level === 1 || Boolean(state.completedMissions[prevId]);
    const difficulty = level <= 6 ? "apprentice" : level <= 14 ? "journeyman" : "master";
    const metrics = state.missionMetrics?.[id];
    return {
      id,
      level,
      title: `${planet.name} Level ${level}`,
      difficulty,
      isBoss: level === planet.totalLevels,
      xp: 40 + level * 15,
      coins: 15 + level * 7,
      stars: done ? metrics?.stars ?? 3 : 0,
      bestTimeMs: metrics?.bestTimeMs ?? null,
      status: done ? "completed" : unlocked ? "unlocked" : "locked",
    };
  });

  const lastCompletedAt = levels
    .filter((l) => l.status === "completed")
    .map((l) => state.completedMissions[l.id])
    .sort()
    .at(-1) ?? null;

  return {
    id: planet.id,
    slug: planet.id,
    name: planet.name,
    topic: planet.topic,
    description: planet.description,
    totalLevels: planet.totalLevels,
    levels,
    lastCompletedAt,
  };
}

function buildMissionDto(id, state) {
  const parsed = parseMissionId(id) ?? { planet: PLANETS[0], level: 1 };
  const { planet, level } = parsed;
  const difficulty = level <= 6 ? "apprentice" : level <= 14 ? "journeyman" : "master";
  const nextId = level < planet.totalLevels ? missionIdFor(planet.id, level + 1) : null;

  const metrics = state.missionMetrics?.[missionIdFor(planet.id, level)];
  return {
    id: missionIdFor(planet.id, level),
    slug: missionIdFor(planet.id, level),
    level,
    title: `${planet.name} Level ${level}`,
    islandId: planet.id,
    islandName: planet.name,
    totalLevels: planet.totalLevels,
    difficulty,
    isBoss: level === planet.totalLevels,
    stage: level <= 8 ? "Cadet" : level <= 16 ? "Navigator" : "Commander",
    introduction: `Telemetry anomaly detected in ${planet.name} orbital sector ${level} (${planet.topic}).`,
    description: `Given an array of N orbital sensor readings on ${planet.name}, compute and print the sum of all active telemetry readings.\n\n(Demo Sandbox Mission — connect MongoDB Atlas to load all 240 full algorithmic problems and live Judge0 evaluation.)`,
    inputFormat: "First line: integer N (1 ≤ N ≤ 1000). Second line: N space-separated integers.",
    outputFormat: "Print a single integer representing the aggregated telemetry signal.",
    constraints: "1 ≤ N ≤ 1000 · -10^6 ≤ reading[i] ≤ 10^6",
    hints: [
      `Iterate through the ${planet.topic} input sequence once in O(N) time.`,
      "Use 64-bit integers if values can exceed 32-bit bounds.",
    ],
    sampleTestCases: [
      { input: "4\n10 20 30 40\n", expectedOutput: "100", explanation: "10 + 20 + 30 + 40 = 100." },
      { input: "3\n-5 12 8\n", expectedOutput: "15", explanation: "-5 + 12 + 8 = 15." },
    ],
    starterCode: {
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    long long sum = 0, x;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        sum += x;\n    }\n    cout << sum << "\\n";\n    return 0;\n}\n`,
      python: `import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nif data:\n    n = data[0]\n    print(sum(data[1:1 + n]))\n`,
      java: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        if (!in.hasNextInt()) return;\n        int n = in.nextInt();\n        long sum = 0;\n        for (int i = 0; i < n; i++) sum += in.nextLong();\n        System.out.println(sum);\n    }\n}\n`,
      c: `#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    long long sum = 0, x;\n    for (int i = 0; i < n; i++) {\n        scanf("%lld", &x);\n        sum += x;\n    }\n    printf("%lld\\n", sum);\n    return 0;\n}\n`,
    },
    xpReward: 40 + level * 15,
    coinReward: 15 + level * 7,
    completed: Boolean(state.completedMissions[missionIdFor(planet.id, level)]),
    stars: state.completedMissions[missionIdFor(planet.id, level)] ? metrics?.stars ?? 3 : 0,
    bestTimeMs: metrics?.bestTimeMs ?? null,
    nextMissionId: nextId,
  };
}

function buildAchievements(state) {
  const completedIds = Object.keys(state.completedMissions);
  const visitedPlanets = new Set(completedIds.map((id) => parseMissionId(id)?.planet.id).filter(Boolean));
  const clearedPlanets = PLANETS.filter((p) =>
    Array.from({ length: p.totalLevels }, (_, i) => missionIdFor(p.id, i + 1)).every((id) => state.completedMissions[id])
  ).length;
  const solvedPuzzles = Object.values(state.puzzleSessions).filter((s) => s.status === "completed").length;

  const stats = {
    missions: completedIds.length,
    visitedIslands: visitedPlanets.size,
    clearedIslands: clearedPlanets,
    flawless: completedIds.length,
    days: 1,
    puzzles: solvedPuzzles,
  };

  const items = ACHIEVEMENTS_CATALOGUE.map((a) => {
    const unlocked = !a.unavailable && a.metric && (stats[a.metric] ?? 0) >= a.threshold;
    const current = a.metric ? Math.min(stats[a.metric] ?? 0, a.threshold) : 0;
    const status = unlocked ? "unlocked" : !a.unavailable && current > 0 ? "in-progress" : "locked";
    return {
      key: a.key,
      name: a.category === "hidden" && !unlocked ? "Encrypted Commendation" : a.name,
      category: a.category,
      description: a.description,
      condition: a.condition,
      unlocked,
      available: !a.unavailable,
      unavailable: a.unavailable,
      status,
      unlockedAt: unlocked ? state.user.achievements?.[0]?.unlockedAt ?? new Date().toISOString() : null,
      reward: a.reward,
      progress: a.metric ? { current, target: a.threshold } : null,
    };
  });

  const unlockedCount = items.filter((i) => i.unlocked).length;
  return {
    items,
    balance: state.user.coins,
    summary: {
      unlocked: unlockedCount,
      total: items.length,
      available: items.filter((i) => i.available).length,
      percent: Math.round((100 * unlockedCount) / items.length),
      coinsEarned: items.filter((i) => i.unlocked).reduce((s, i) => s + (i.reward?.coins ?? 0), 0),
      titles: items.filter((i) => i.unlocked && i.reward?.title).map((i) => i.reward.title),
    },
  };
}

function buildPuzzleView(template, session) {
  return {
    id: template.id,
    puzzleId: template.puzzleId,
    title: template.title,
    island: template.island,
    difficulty: template.difficulty,
    mechanic: template.mechanic,
    coins: template.coins,
    minutes: template.minutes,
    milestone: template.milestone,
    status: session.status,
    attempts: session.attempts,
    coinsAwarded: session.coinsAwarded,
    completedAt: session.completedAt,
    puzzle: {
      id: template.puzzleId,
      title: template.title,
      island: template.island,
      difficulty: template.difficulty,
      mechanic: template.mechanic,
      coins: template.coins,
      minutes: template.minutes,
      story: template.story,
      objective: template.objective,
      instructions: template.instructions,
      tags: template.tags,
      data: template.data,
    },
    revision: session.revision,
    draft: session.draft,
    hints: template.hints.slice(0, session.hintsUsed),
    hintTotal: template.hints.length,
    verdict: session.lastVerdict,
    ...(session.status === "completed" ? { explanation: template.explanation } : {}),
  };
}

export async function handleDemoRequest(config) {
  const method = (config.method || "get").toLowerCase();
  const rawUrl = (config.url || "").replace(/^\/api/, "");
  const path = rawUrl.split("?")[0];
  const body = typeof config.data === "string" ? JSON.parse(config.data || "{}") : config.data || {};
  const state = loadState();

  const ok = (data) => ({ status: 200, statusText: "OK", headers: {}, config, data: { data } });
  const fail = (status, code, message) =>
    Promise.reject({ response: { status, data: { error: { code, message } } } });

  if (method === "get" && (path === "/auth/me" || (path === "/users/me" && config.params?.view !== "journal"))) {
    return ok(state.user);
  }

  if (method === "get" && path === "/users/me" && config.params?.view === "journal") {
    const badges = buildAchievements(state);
    const expeditions = PLANETS.map((p) => {
      const dto = buildIslandDto(p, state);
      return {
        slug: p.id,
        name: p.name,
        topic: p.topic,
        total: dto.totalLevels,
        completed: dto.levels.filter((l) => l.status === "completed").length,
      };
    });
    const owned = SHOP_CATALOGUE.filter((i) => state.user.inventory.includes(i.id));
    const equipped = Object.entries(state.user.avatar?.equipped ?? {})
      .map(([slot, id]) => owned.find((i) => i.id === id && i.slot === slot))
      .filter(Boolean);
    const recentPurchases = (state.user.inventoryPurchases ?? [])
      .map((p) => {
        const item = owned.find((i) => i.id === p.item);
        return item ? { ...item, at: p.purchasedAt } : null;
      })
      .filter(Boolean);

    const activity = [
      ...Object.entries(state.completedMissions).map(([id, at]) => ({
        id: `mission-${id}`,
        kind: "mission",
        name: buildMissionDto(id, state).title,
        at,
        href: `/missions/${id}`,
      })),
      ...recentPurchases.map((p) => ({
        id: `purchase-${p.id}`,
        kind: "purchase",
        name: p.name,
        at: p.at,
        href: "/shop",
      })),
    ].sort((a, b) => new Date(b.at) - new Date(a.at));

    return ok({
      player: state.user,
      stats: {
        missionsCompleted: Object.keys(state.completedMissions).length,
        puzzlesSolved: Object.values(state.puzzleSessions).filter((s) => s.status === "completed").length,
        islandsExplored: expeditions.filter((e) => e.completed > 0).length,
        islandCount: expeditions.length,
        achievementsUnlocked: badges.summary.unlocked,
      },
      expeditions,
      achievements: {
        items: badges.items,
        summary: badges.summary,
        recent: badges.items.filter((i) => i.unlocked).slice(0, 4),
        titles: badges.summary.titles,
      },
      inventory: {
        count: owned.length,
        equipped,
        recent: recentPurchases.slice(0, 4),
        owned,
        ownedPreview: owned.slice(0, 4),
      },
      activity,
    });
  }

  if (method === "patch" && path === "/users/me/avatar") {
    const unlocked = new Set(state.user.unlockedAvatars ?? ["explorer-01", "explorer-02"]);
    if (body.base) {
      const price = AVATAR_PRICES[body.base] ?? 0;
      if (price > 0 && !unlocked.has(body.base)) {
        return fail(403, "AVATAR_LOCKED", "Unlock this Space Explorer with Star Credits before assigning.");
      }
      state.user.avatar.base = body.base;
    } else if (body.slot) {
      if (body.itemId === null) {
        delete state.user.avatar.equipped[body.slot];
      } else {
        if (!state.user.inventory.includes(body.itemId)) {
          return fail(403, "ITEM_NOT_OWNED", "Buy this item before equipping it.");
        }
        state.user.avatar.equipped[body.slot] = body.itemId;
      }
    }
    saveState(state);
    return ok(state.user);
  }

  if (method === "post" && path === "/users/me/avatar/unlock") {
    const base = body.base;
    const price = AVATAR_PRICES[base];
    if (price === undefined) return fail(400, "INVALID_AVATAR", "Choose an available explorer avatar.");
    state.user.unlockedAvatars ??= ["explorer-01", "explorer-02"];
    if (state.user.unlockedAvatars.includes(base) || price === 0) {
      if (!state.user.unlockedAvatars.includes(base)) state.user.unlockedAvatars.push(base);
      state.user.avatar.base = base;
      saveState(state);
      return ok(state.user);
    }
    if (state.user.coins < price) {
      return fail(409, "INSUFFICIENT_COINS", `You need ${price - state.user.coins} more Star Credits to unlock this explorer.`);
    }
    state.user.coins -= price;
    state.user.unlockedAvatars.push(base);
    state.user.avatar.base = base;
    saveState(state);
    return ok(state.user);
  }

  if (method === "get" && path === "/islands") {
    return ok(PLANETS.map((p) => buildIslandDto(p, state)));
  }

  const islandMatch = /^\/islands\/([^/]+)$/.exec(path);
  if (method === "get" && islandMatch) {
    const planet = PLANETS.find((p) => p.id === islandMatch[1]);
    if (!planet) return fail(404, "ISLAND_NOT_PUBLISHED", "Sector not found.");
    return ok(buildIslandDto(planet, state));
  }

  const historyMatch = /^\/missions\/([^/]+)\/history$/.exec(path);
  if (method === "get" && historyMatch) {
    const id = historyMatch[1];
    return ok(state.submissionHistory?.[id] ?? []);
  }

  const editorialMatch = /^\/missions\/([^/]+)\/editorial$/.exec(path);
  if (method === "get" && editorialMatch) {
    return ok({
      explanation: "Iterate through the input array once, accumulating values in O(N) time and O(1) auxiliary space.",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    });
  }

  const missionMatch = /^\/missions\/([^/]+)$/.exec(path);
  if (method === "get" && missionMatch) {
    return ok(buildMissionDto(missionMatch[1], state));
  }

  if (method === "get" && path === "/daily") {
    const { dayKey, planet, level, missionId } = getDemoDailyTarget();
    const lastClaim = state.user.streak?.lastClaimDate ? state.user.streak.lastClaimDate.slice(0, 10) : null;
    const yesterdayKey = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
    const activeStreak = lastClaim === dayKey || lastClaim === yesterdayKey ? state.user.streak?.count ?? 1 : 0;
    const claimedToday = lastClaim === dayKey;
    const nextStreak = claimedToday ? activeStreak : activeStreak + 1;
    const multiplier = nextStreak >= 7 ? 2 : nextStreak >= 3 ? 1.5 : 1;
    const now = new Date();
    const resetsInMs = Math.max(0, Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1) - now.getTime());
    return ok({
      dayKey,
      available: true,
      claimedToday,
      streak: activeStreak,
      nextStreak,
      multiplier,
      bonusCoins: Math.round(40 * multiplier),
      resetsInMs,
      mission: {
        id: missionId,
        slug: missionId,
        level,
        title: `${planet.name} Level ${level}`,
        difficulty: "apprentice",
        xpReward: 40 + level * 15,
        coinReward: 15 + level * 7,
        unlocked: true,
        planetId: planet.id,
        planetName: planet.name,
        topic: planet.topic,
      },
    });
  }

  if (method === "post" && (path === "/submissions/run" || path === "/submissions")) {
    const isRun = path === "/submissions/run";
    if (!body.code || !body.code.trim()) {
      return fail(400, "INVALID_SUBMISSION", "Code cannot be empty.");
    }

    const dto = buildMissionDto(body.missionId, state);
    state.submissionHistory ??= {};
    state.submissionHistory[dto.id] = [
      {
        id: `demo-sub-${Date.now()}`,
        language: body.language || "cpp",
        code: body.code,
        mode: isRun ? "Run" : "Submit",
        verdict: isRun && body.input !== undefined ? "Executed" : "Accepted",
        passed: !(isRun && body.input !== undefined) && !isRun,
        stars: isRun ? 0 : 3,
        maxTimeMs: 12,
        maxMemoryKb: 2048,
        createdAt: new Date().toISOString(),
      },
      ...(state.submissionHistory[dto.id] ?? []),
    ].slice(0, 15);
    saveState(state);

    if (isRun) {
      return ok({
        verdict: body.input !== undefined ? "Executed" : "Accepted",
        passed: body.input === undefined,
        maxTimeMs: 12,
        maxMemoryKb: 2048,
        message: "Demo Sandbox execution (connect backend + Judge0 for live compiler output).",
        results: [
          {
            verdict: "Accepted",
            hidden: false,
            stdout: body.input ? `[Demo Sandbox] Processed custom input (${body.input.length} chars)` : "100",
            time: "0.01",
            memory: 2048,
          },
          ...(body.input === undefined
            ? [{ verdict: "Accepted", hidden: false, stdout: "15", time: "0.01", memory: 2048 }]
            : []),
        ],
      });
    }

    const firstCompletion = !state.completedMissions[dto.id];
    let sectorBonus = null;
    let droneBonus = 0;
    let dailyBonus = null;
    state.missionMetrics ??= {};
    state.missionMetrics[dto.id] = { stars: 3, bestTimeMs: 12 };

    if (firstCompletion) {
      const droneId = state.user.avatar?.equipped?.companion;
      const dronePct = droneId ? DRONE_BONUS_BY_ID[droneId] || 0 : 0;
      if (dronePct > 0) droneBonus = Math.max(1, Math.round(dto.coinReward * dronePct));

      state.completedMissions[dto.id] = new Date().toISOString();
      state.user.xp += dto.xpReward;
      state.user.coins += dto.coinReward + droneBonus;

      const planet = PLANETS.find((p) => p.id === dto.islandId);
      if (planet && !state.user.completedIslands?.includes(planet.id)) {
        const allDone = Array.from({ length: planet.totalLevels }, (_, i) => `${planet.id}-${i + 1}`).every(
          (id) => Boolean(state.completedMissions[id])
        );
        if (allDone && planet.completionReward) {
          state.user.completedIslands = [...(state.user.completedIslands || []), planet.id];
          state.user.xp += planet.completionReward.xp || 0;
          state.user.coins += planet.completionReward.coins || 0;
          sectorBonus = {
            planetId: planet.id,
            planetName: planet.name,
            xp: planet.completionReward.xp || 0,
            coins: planet.completionReward.coins || 0,
            artifact: planet.completionReward.artifact || null,
          };
        }
      }
      state.user.level = Math.floor(state.user.xp / 100) + 1;
    }

    const daily = getDemoDailyTarget();
    const todayKey = daily.dayKey;
    const lastKey = state.user.streak?.lastClaimDate ? state.user.streak.lastClaimDate.slice(0, 10) : null;
    if (daily.missionId === dto.id && lastKey !== todayKey) {
      const yesterdayKey = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
      const nextStreak = lastKey === yesterdayKey ? (state.user.streak?.count ?? 0) + 1 : 1;
      const mult = nextStreak >= 7 ? 2 : nextStreak >= 3 ? 1.5 : 1;
      const bonus = Math.round(40 * mult);
      state.user.streak = { count: nextStreak, lastClaimDate: new Date().toISOString() };
      state.user.coins += bonus;
      dailyBonus = { dayKey: todayKey, streak: nextStreak, multiplier: mult, bonusCoins: bonus };
    }

    saveState(state);

    return ok({
      verdict: "Accepted",
      passed: true,
      maxTimeMs: 12,
      maxMemoryKb: 2048,
      message: "Demo Sandbox verification passed.",
      results: [
        { verdict: "Accepted", hidden: false, stdout: "100", time: "0.01", memory: 2048 },
        { verdict: "Accepted", hidden: false, stdout: "15", time: "0.01", memory: 2048 },
        { verdict: "Accepted", hidden: true },
      ],
      rewards: {
        xp: firstCompletion ? dto.xpReward : 0,
        coins: firstCompletion ? dto.coinReward + droneBonus : 0,
        ...(droneBonus > 0 ? { droneBonus } : {}),
        stars: 3,
        bestStars: 3,
        firstCompletion,
        ...(sectorBonus ? { sectorBonus } : {}),
        ...(dailyBonus ? { dailyBonus } : {}),
      },
      clue: `Sector coordinates synced for ${dto.islandName}.`,
    });
  }

  if (method === "get" && path === "/shop/items") {
    const owned = new Set(state.user.inventory);
    return ok(SHOP_CATALOGUE.filter((item) => item.slot !== "pin").map((item) => ({ ...item, owned: owned.has(item.id) })));
  }

  if (method === "post" && path === "/shop/purchase") {
    const item = SHOP_CATALOGUE.find((i) => i.id === body.itemId && i.slot !== "pin");
    if (!item) return fail(404, "ITEM_NOT_FOUND", "Item not found.");
    if (state.user.inventory.includes(item.id)) return fail(409, "ITEM_ALREADY_OWNED", "Already in hangar.");
    if (state.user.coins < item.price) return fail(409, "INSUFFICIENT_COINS", "Insufficient Star Credits.");
    state.user.coins -= item.price;
    state.user.inventory.push(item.id);
    state.user.inventoryPurchases.push({ item: item.id, purchasedAt: new Date().toISOString() });
    saveState(state);
    return ok(state.user);
  }

  if (method === "get" && path === "/achievements") {
    return ok(buildAchievements(state));
  }

  if (method === "get" && path === "/puzzles") {
    const history = DEMO_PUZZLES.map((p) => buildPuzzleView(p, state.puzzleSessions[p.id]));
    const current = history.find((h) => h.status !== "completed") ?? null;
    const catalogue = DEMO_PUZZLES.map((p) => {
      const s = state.puzzleSessions[p.id];
      const planet = PLANETS.find((pl) => pl.id === p.island);
      return {
        puzzleId: p.puzzleId,
        title: p.title,
        islandId: p.island,
        islandName: planet?.name ?? p.island,
        difficulty: p.difficulty,
        mechanic: p.mechanic,
        synopsis: p.story,
        tags: p.tags,
        status: s.status === "completed" ? "completed" : "available",
        sessionId: p.id,
        sessionStatus: s.status,
      };
    });

    return ok({
      current,
      history,
      missionsCompleted: Object.keys(state.completedMissions).length,
      missionsTotal: 240,
      missionsToNext: 2 - (Object.keys(state.completedMissions).length % 2),
      nextReachable: true,
      exhausted: false,
      catalogue,
    });
  }

  const puzzleActMatch = /^\/puzzles\/([^/]+)\/([^/]+)$/.exec(path);
  if (method === "post" && puzzleActMatch) {
    const [, id, action] = puzzleActMatch;
    const template = DEMO_PUZZLES.find((p) => p.id === id);
    const session = state.puzzleSessions[id];
    if (!template || !session) return fail(404, "PUZZLE_NOT_FOUND", "Signal not found.");

    session.revision += 1;
    if (action === "start") session.status = "active";
    else if (action === "skip") session.status = "skipped";
    else if (action === "draft") {
      session.draft = body.draft || {};
      session.lastVerdict = null;
    } else if (action === "hint") {
      if (session.hintsUsed < template.hints.length) session.hintsUsed += 1;
    } else if (action === "reset") {
      session.draft = {};
      session.lastVerdict = null;
    } else if (action === "submit") {
      session.attempts += 1;
      let correct = false;
      if (template.mechanic === "detective") {
        const pins = new Set(session.draft.evidence || []);
        correct =
          session.draft.suspect === template.solution.suspect &&
          template.solution.evidence.every((e) => pins.has(e)) &&
          pins.size === template.solution.evidence.length;
      } else if (template.mechanic === "cipher") {
        const clean = (session.draft.message || "").replace(/\s+/g, "").toUpperCase();
        correct = clean === template.solution.answer;
      }
      session.lastVerdict = correct ? "correct" : "incorrect";
      if (correct && session.status !== "completed") {
        session.status = "completed";
        session.completedAt = new Date().toISOString();
        session.coinsAwarded = template.coins;
        state.user.coins += template.coins;
        saveState(state);
        return ok({ ...buildPuzzleView(template, session), awarded: template.coins });
      }
    }
    saveState(state);
    return ok(buildPuzzleView(template, session));
  }

  const puzzleOpenMatch = /^\/puzzles\/([^/]+)$/.exec(path);
  if (method === "get" && puzzleOpenMatch) {
    const template = DEMO_PUZZLES.find((p) => p.id === puzzleOpenMatch[1]);
    const session = state.puzzleSessions[puzzleOpenMatch[1]];
    if (!template || !session) return fail(404, "PUZZLE_NOT_FOUND", "Signal not found.");
    return ok(buildPuzzleView(template, session));
  }

  return fail(404, "NOT_FOUND", "Endpoint unavailable in Demo Mode.");
}
