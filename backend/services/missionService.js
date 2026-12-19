const mongoose = require("mongoose");
const Mission = require("../models/Mission");
const Island = require("../models/Island");
const Progress = require("../models/Progress");
const SubmissionHistory = require("../models/SubmissionHistory");
const { assertUnlocked } = require("./progressService");

const missing = () => Object.assign(new Error("Mission not found"), { status: 404, code: "NOT_FOUND" });

const CATALOG_TTL_MS = 60_000;
let catalogCache = null;

async function getCachedCatalog() {
  if (catalogCache && Date.now() < catalogCache.expiresAt) return catalogCache.data;
  const [islands, missions] = await Promise.all([
    Island.find().sort({ order: 1 }).lean(),
    Mission.find().sort({ level: 1 }).select("_id island level title difficulty xpReward coinReward introduction slug").lean(),
  ]);
  const data = { islands, missions };
  catalogCache = { data, expiresAt: Date.now() + CATALOG_TTL_MS };
  return data;
}

async function resolveMission(id) {
  if (mongoose.isObjectIdOrHexString(id)) return Mission.findById(id).lean();
  const match = /^array-archipelago-(\d+)$/.exec(id);
  if (match) {
    const island = await Island.findOne({ slug: "array-archipelago" }).select("_id").lean();
    return island ? Mission.findOne({ island: island._id, level: Number(match[1]) }).lean() : null;
  }
  if (/^array-\d{2}$/.test(id)) return Mission.findOne({ slug: id }).lean();
  return null;
}

async function getMission(user, id) {
  const mission = await resolveMission(id);
  if (!mission) throw missing();
  await assertUnlocked(user, mission);
  const [island, progressRecord, next] = await Promise.all([
    Island.findById(mission.island).lean(),
    Progress.findOne({ user, mission: mission._id }).select("status stars bestTimeMs bestMemoryKb").lean(),
    Mission.findOne({ island: mission.island, level: mission.level + 1 }).select("_id").lean(),
  ]);
  const completed = progressRecord?.status === "completed";
  return {
    id: String(mission._id),
    slug: mission.slug,
    level: mission.level,
    title: mission.title,
    islandId: island.slug,
    islandName: island.name,
    totalLevels: island.totalLevels,
    difficulty: mission.difficulty,
    stage: mission.stage,
    isBoss: mission.level >= (island.totalLevels || 5),
    introduction: mission.introduction,
    description: mission.description,
    inputFormat: mission.inputFormat,
    outputFormat: mission.outputFormat,
    constraints: mission.constraints,
    hints: mission.hints,
    sampleTestCases: mission.sampleTestCases,
    starterCode: mission.starterCode,
    xpReward: mission.xpReward,
    coinReward: mission.coinReward,
    completed,
    stars: progressRecord?.stars ?? 0,
    bestTimeMs: progressRecord?.bestTimeMs ?? null,
    bestMemoryKb: progressRecord?.bestMemoryKb ?? null,
    nextMissionId: next ? String(next._id) : null,
  };
}

async function getEditorial(user, id) {
  const mission = await resolveMission(id);
  if (!mission) throw missing();
  await assertUnlocked(user, mission);
  const document = await Mission.findById(mission._id).select("+editorial").lean();
  return document.editorial;
}

async function getMissionHistory(user, id) {
  const mission = await resolveMission(id);
  if (!mission) throw missing();
  await assertUnlocked(user, mission);
  const rows = await SubmissionHistory.find({ user, mission: mission._id })
    .sort({ createdAt: -1 })
    .limit(15)
    .select("_id language code mode verdict passed stars maxTimeMs maxMemoryKb createdAt")
    .lean();
  return rows.map((row) => ({
    id: String(row._id),
    language: row.language,
    code: row.code,
    mode: row.mode,
    verdict: row.verdict,
    passed: row.passed,
    stars: row.stars || 0,
    maxTimeMs: row.maxTimeMs ?? null,
    maxMemoryKb: row.maxMemoryKb ?? null,
    createdAt: row.createdAt,
  }));
}

function buildIslandLevels(island, missions, records) {
  const lastCompletedAt = records.reduce(
    (latest, record) => (record.completedAt && (!latest || record.completedAt > latest) ? record.completedAt : latest),
    null
  );
  const progressById = new Map(records.map((p) => [String(p.mission), p]));
  const totalLevels = missions.length;
  const levels = missions.map((m, i) => {
    const rec = progressById.get(String(m._id));
    const isDone = rec?.status === "completed";
    const prevDone = i > 0 && missions[i - 1].level === m.level - 1 && progressById.get(String(missions[i - 1]._id))?.status === "completed";
    return {
      id: String(m._id),
      level: m.level,
      title: m.title,
      difficulty: m.difficulty,
      isBoss: m.level >= totalLevels,
      xp: m.xpReward,
      coins: m.coinReward,
      stars: rec?.stars ?? 0,
      bestTimeMs: rec?.bestTimeMs ?? null,
      status: isDone ? "completed" : m.level === 1 || prevDone ? "unlocked" : "locked",
    };
  });
  return { ...island, id: island.slug, totalLevels, levels, lastCompletedAt };
}

async function getIsland(user, slug) {
  const { islands, missions } = await getCachedCatalog();
  const island = islands.find((i) => i.slug === slug);
  if (!island) throw Object.assign(new Error("This planet's missions have not been published yet"), { status: 404, code: "ISLAND_NOT_PUBLISHED" });
  const islandMissions = missions.filter((m) => String(m.island) === String(island._id));
  const records = await Progress.find({ user, island: island._id, status: "completed" })
    .select("mission completedAt status stars bestTimeMs")
    .lean();
  return buildIslandLevels(island, islandMissions, records);
}

async function listIslands(user) {
  const { islands, missions } = await getCachedCatalog();
  const allRecords = await Progress.find({ user, status: "completed" })
    .select("mission island completedAt status stars bestTimeMs")
    .lean();
  return islands.map((island) => {
    const islandMissions = missions.filter((m) => String(m.island) === String(island._id));
    const records = allRecords.filter((r) => String(r.island) === String(island._id));
    return buildIslandLevels(island, islandMissions, records);
  });
}

module.exports = { getMission, getEditorial, getMissionHistory, getIsland, listIslands };
