require("dotenv").config();
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { setTimeout: sleep } = require("node:timers/promises");
const mongoose = require("mongoose");

const Island = require("../models/Island");
const Mission = require("../models/Mission");
const ShopItem = require("../models/ShopItem");
const Achievement = require("../models/Achievement");
const PuzzleSession = require("../models/PuzzleSession");
const User = require("../models/User");
const { seedShop } = require("../services/shopService");
const { seedAchievements } = require("../services/achievementService");
const { isValidated } = require("../services/missionValidationService");

const EXPANSION_SLUGS = [
  "stringwood-forest",
  "linked-isles",
  "stack-queue-depths",
  "sorting-sands",
  "searching-peaks",
  "recursion-realm",
  "tree-of-secrets",
  "graphbound-kingdom",
  "dynamic-programming-dimension",
];

const BACKEND_ROOT = path.join(__dirname, "..");

async function printStatus() {
  const [islands, missions, shopCount, achievementCount, userCount] = await Promise.all([
    Island.find().sort({ order: 1 }).lean(),
    Mission.find()
      .select("+hiddenTestCases +referenceSolutions +executionLimits +validator +validation")
      .lean(),
    ShopItem.countDocuments(),
    Achievement.countDocuments(),
    User.countDocuments(),
  ]);

  const byIsland = new Map();
  let totalValidated = 0;
  for (const mission of missions) {
    const key = String(mission.island);
    const entry = byIsland.get(key) || { total: 0, validated: 0 };
    entry.total += 1;
    if (isValidated(mission)) {
      entry.validated += 1;
      totalValidated += 1;
    }
    byIsland.set(key, entry);
  }

  console.log(`Database: ${mongoose.connection.db.databaseName}`);
  console.log(
    `Totals -> Islands: ${islands.length}/10 | Missions: ${missions.length}/240 (${totalValidated} validated) | ShopItems: ${shopCount} | Achievements: ${achievementCount} | Users: ${userCount}`
  );
  for (const island of islands) {
    const stats = byIsland.get(String(island._id)) || { total: 0, validated: 0 };
    console.log(`  - ${island.slug}: ${stats.validated}/${stats.total} validated (target ${island.totalLevels})`);
  }
}

async function runWithRetries(scriptRelPath, args = [], retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      execFileSync(process.execPath, [path.join(__dirname, scriptRelPath), ...args], {
        cwd: BACKEND_ROOT,
        stdio: "inherit",
        env: process.env,
      });
      return;
    } catch (err) {
      if (attempt === retries) throw err;
      console.warn(`[seed] Retrying ${scriptRelPath} ${args.join(" ")} (attempt ${attempt + 1}/${retries})...`);
      await sleep(8000);
    }
  }
}

async function main() {
  const statusOnly = process.argv.includes("--status");
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required in backend/.env");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  if (statusOnly) {
    await printStatus();
    return;
  }

  if (!process.env.JUDGE0_API_URL) {
    throw new Error("JUDGE0_API_URL is required in backend/.env before seeding missions");
  }

  const hello = await mongoose.connection.db.admin().command({ hello: 1 });
  if (!hello.setName) {
    throw new Error("MongoDB replica set (or MongoDB Atlas) is required for transactions.");
  }

  await Promise.all([seedShop(), seedAchievements(), PuzzleSession.createIndexes()]);
  console.log("[seed] Shop items, achievements, and puzzle indexes ready.");
  await mongoose.disconnect();

  console.log("[seed] Seeding Array Archipelago (15 missions)...");
  await runWithRetries("seedArrayMissions.js");

  for (const slug of EXPANSION_SLUGS) {
    console.log(`[seed] Seeding ${slug} (5 missions)...`);
    await runWithRetries("seedIslandMissions.js", [slug]);
    await sleep(2000);
  }

  console.log("[seed] Seeding 27 Hard expansion missions...");
  await runWithRetries("seedHardMissions.js", ["--publish"]);

  console.log("[seed] Seeding 153 Mega expansion missions...");
  await runWithRetries("seedMegaMissions.js", ["--publish"]);

  await mongoose.connect(process.env.MONGODB_URI);
  await printStatus();
}

main()
  .catch((err) => {
    console.error("[seed] failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
