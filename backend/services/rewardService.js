const mongoose = require("mongoose");
const Progress = require("../models/Progress");
const User = require("../models/User");
const Island = require("../models/Island");
const Mission = require("../models/Mission");
const SubmissionLease = require("../models/SubmissionLease");
const { afterCompletion } = require("./achievementService");
const { count: countPuzzleMissions } = require("./puzzleService");
const { milestoneReached } = require("./puzzleSelectionService");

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
} = {}) {
  return async function grantCompletion(user, mission, language, owner) {
    if (![mission.xpReward, mission.coinReward].every((value) => Number.isSafeInteger(value) && value >= 0)) {
      throw new Error("Invalid mission reward");
    }
    // Transactions make completion, mission rewards, and sector bonuses all-or-nothing.
    return connection.transaction(async (session) => {
      const lease = await LeaseModel.updateOne(
        { _id: user, owner, expiresAt: { $gt: new Date() } },
        { $set: { expiresAt: new Date(Date.now() + 600000) } },
        { session }
      );
      if (lease.matchedCount !== 1) throw new Error("Submission lease expired");
      const existing = await ProgressModel.findOne({ user, mission: mission._id }).session(session);
      if (existing?.rewardsGranted) return { xp: 0, coins: 0, firstCompletion: false };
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
          },
          $inc: { attempts: 1 },
        },
        { upsert: true, session }
      );
      const updated = await UserModel.updateOne(
        { _id: user },
        { $inc: { xp: mission.xpReward, coins: mission.coinReward } },
        { session }
      );
      if (updated.matchedCount !== 1) throw new Error("User no longer exists");
      const bonus = sectorBonus ? await sectorBonus(user, mission.island, session) : null;
      const achievements = await unlock(user, session);
      const completed = puzzleCount ? await puzzleCount(user, session) : 0;
      return {
        xp: mission.xpReward,
        coins: mission.coinReward,
        firstCompletion: true,
        achievements,
        ...(bonus ? { sectorBonus: bonus } : {}),
        ...(milestoneReached(completed) ? { puzzleMilestone: completed } : {}),
      };
    });
  };
}

module.exports = {
  grantCompletion: createRewardService({ puzzleCount: countPuzzleMissions, sectorBonus: awardSectorBonus }),
  createRewardService,
  awardSectorBonus,
};
