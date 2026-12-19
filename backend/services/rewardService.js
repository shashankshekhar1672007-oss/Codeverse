const mongoose = require("mongoose");
const Progress = require("../models/Progress");
const User = require("../models/User");
const Island = require("../models/Island");
const Mission = require("../models/Mission");
const SubmissionLease = require("../models/SubmissionLease");
const { afterCompletion } = require("./achievementService");
const { count: countPuzzleMissions } = require("./puzzleService");
const { milestoneReached } = require("./puzzleSelectionService");
const { claimDailyBonus } = require("./dailyService");

const DRONE_BONUS_BY_ID = new Map([
  ["636f646573737973686f700a", 0.05], // Starlight Owl Bot (+5%)
  ["636f646573737973686f700b", 0.08], // Solaris Fox Drone (+8%)
  ["636f646573737973686f700c", 0.1],  // Void Raven Probe (+10%)
  ["636f646573737973686f7015", 0.12], // Aether Falcon Interceptor (+12%)
  ["636f646573737973686f7016", 0.15], // Quantum Lynx Sentinel (+15%)
  ["636f646573737973686f7017", 0.18], // Helios Mantis Automaton (+18%)
  ["636f646573737973686f7018", 0.22], // Nebula Phoenix Courier (+22%)
  ["636f646573737973686f7019", 0.25], // Singularity Manta Core (+25%)
]);

function computeStars({ passed, maxTimeMs, cpuLimitSeconds = 4 }) {
  if (!passed) return 0;
  if (typeof maxTimeMs !== "number" || !Number.isFinite(maxTimeMs)) return 3;
  const limitMs = (cpuLimitSeconds || 4) * 1000;
  if (maxTimeMs <= Math.max(400, limitMs * 0.2)) return 3;
  if (maxTimeMs <= Math.max(1200, limitMs * 0.55)) return 2;
  return 1;
}

async function awardSectorBonus(user, islandId, session, {
  IslandModel = Island,
  MissionModel = Mission,
  ProgressModel = Progress,
  UserModel = User,
} = {}) {
  const totalMissions = await MissionModel.countDocuments({ island: islandId }).session(session);
  if (!totalMissions) return null;
  const completedMissions = await ProgressModel.countDocuments({
    user,
    island: islandId,
    status: "completed",
  }).session(session);
  if (completedMissions < totalMissions) return null;

  const island = await IslandModel.findById(islandId).select("slug name completionReward").session(session).lean();
  const bonusXp = Number(island?.completionReward?.xp) || 0;
  const bonusCoins = Number(island?.completionReward?.coins) || 0;
  if (!island || (bonusXp <= 0 && bonusCoins <= 0)) return null;

  const claimed = await UserModel.updateOne(
    { _id: user, completedIslands: { $ne: islandId } },
    { $addToSet: { completedIslands: islandId }, $inc: { xp: bonusXp, coins: bonusCoins } },
    { session }
  );
  if (claimed.modifiedCount !== 1) return null;

  return {
    planetId: island.slug,
    planetName: island.name,
    xp: bonusXp,
    coins: bonusCoins,
    artifact: island.completionReward?.artifact || null,
  };
}

function createRewardService({
  connection = mongoose.connection,
  ProgressModel = Progress,
  UserModel = User,
  LeaseModel = SubmissionLease,
  unlock = afterCompletion,
  puzzleCount,
  sectorBonus = null,
  dailyClaim = null,
} = {}) {
  return async function grantCompletion(user, mission, language, owner, metrics = null) {
    if (![mission.xpReward, mission.coinReward].every((value) => Number.isSafeInteger(value) && value >= 0)) {
      throw new Error("Invalid mission reward");
    }
    const stars = computeStars({
      passed: true,
      maxTimeMs: metrics?.maxTimeMs ?? null,
      cpuLimitSeconds: mission.executionLimits?.cpu,
    });

    // Transactions make completion, mission rewards, daily streaks, and sector bonuses all-or-nothing.
    return connection.transaction(async (session) => {
      const lease = await LeaseModel.updateOne(
        { _id: user, owner, expiresAt: { $gt: new Date() } },
        { $set: { expiresAt: new Date(Date.now() + 600000) } },
        { session }
      );
      if (lease.matchedCount !== 1) throw new Error("Submission lease expired");
      const existing = await ProgressModel.findOne({ user, mission: mission._id }).session(session);
      if (existing?.rewardsGranted) {
        if (metrics) {
          const betterStars = Math.max(existing.stars || 0, stars);
          const betterTime = existing.bestTimeMs == null
            ? metrics.maxTimeMs ?? null
            : metrics.maxTimeMs != null
            ? Math.min(existing.bestTimeMs, metrics.maxTimeMs)
            : existing.bestTimeMs;
          const betterMem = existing.bestMemoryKb == null
            ? metrics.maxMemoryKb ?? null
            : metrics.maxMemoryKb != null
            ? Math.min(existing.bestMemoryKb, metrics.maxMemoryKb)
            : existing.bestMemoryKb;
          await ProgressModel.updateOne(
            { user, mission: mission._id },
            {
              $set: { stars: betterStars, bestTimeMs: betterTime, bestMemoryKb: betterMem },
              $inc: { attempts: 1 },
            },
            { session }
          );
          const dailyBonus = dailyClaim ? await dailyClaim(user, mission._id, session) : null;
          return {
            xp: 0,
            coins: 0,
            firstCompletion: false,
            stars,
            bestStars: betterStars,
            ...(dailyBonus ? { dailyBonus } : {}),
          };
        }
        return { xp: 0, coins: 0, firstCompletion: false };
      }

      let droneBonus = 0;
      if (typeof UserModel.findById === "function") {
        const player = await UserModel.findById(user).select("avatar.equipped").session(session).lean();
        const equippedDrone = player?.avatar?.equipped?.companion ?? player?.avatar?.equipped?.get?.("companion");
        const pct = equippedDrone ? DRONE_BONUS_BY_ID.get(String(equippedDrone)) || 0 : 0;
        if (pct > 0) droneBonus = Math.max(1, Math.round(mission.coinReward * pct));
      }

      const totalCoins = mission.coinReward + droneBonus;

      await ProgressModel.updateOne(
        { user, mission: mission._id },
        {
          $set: {
            island: mission.island,
            status: "completed",
            completedAt: new Date(),
            rewardsGranted: true,
            languageUsed: language,
            flawless: (existing?.incorrectSubmissions ?? 0) === 0,
            stars,
            ...(metrics?.maxTimeMs != null ? { bestTimeMs: metrics.maxTimeMs } : {}),
            ...(metrics?.maxMemoryKb != null ? { bestMemoryKb: metrics.maxMemoryKb } : {}),
          },
          $inc: { attempts: 1 },
        },
        { upsert: true, session }
      );
      const updated = await UserModel.updateOne(
        { _id: user },
        { $inc: { xp: mission.xpReward, coins: totalCoins } },
        { session }
      );
      if (updated.matchedCount !== 1) throw new Error("User no longer exists");
      const bonus = sectorBonus ? await sectorBonus(user, mission.island, session) : null;
      const dailyBonus = dailyClaim ? await dailyClaim(user, mission._id, session) : null;
      const achievements = await unlock(user, session);
      const completed = puzzleCount ? await puzzleCount(user, session) : 0;
      return {
        xp: mission.xpReward,
        coins: totalCoins,
        ...(droneBonus > 0 ? { droneBonus } : {}),
        ...(metrics ? { stars, bestStars: stars } : {}),
        firstCompletion: true,
        achievements,
        ...(bonus ? { sectorBonus: bonus } : {}),
        ...(dailyBonus ? { dailyBonus } : {}),
        ...(milestoneReached(completed) ? { puzzleMilestone: completed } : {}),
      };
    });
  };
}

module.exports = {
  grantCompletion: createRewardService({
    puzzleCount: countPuzzleMissions,
    sectorBonus: awardSectorBonus,
    dailyClaim: claimDailyBonus,
  }),
  createRewardService,
  awardSectorBonus,
  computeStars,
  DRONE_BONUS_BY_ID,
};
