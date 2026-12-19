const Island = require("../models/Island");
const Mission = require("../models/Mission");
const Progress = require("../models/Progress");
const User = require("../models/User");

const BASE_DAILY_BONUS = 40;

function utcDayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function yesterdayUtcKey(date = new Date()) {
  return new Date(date.getTime() - 86_400_000).toISOString().slice(0, 10);
}

function deterministicIndex(dayKey, total) {
  if (total <= 0) return -1;
  let hash = 2166136261;
  for (let i = 0; i < dayKey.length; i++) {
    hash ^= dayKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % total;
}

function nextUtcMidnightMs(now = new Date()) {
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0, 0);
  return Math.max(0, next - now.getTime());
}

function streakMultiplier(streakCount) {
  if (streakCount >= 7) return 2;
  if (streakCount >= 3) return 1.5;
  return 1;
}

async function pickDailyMission({ IslandModel = Island, MissionModel = Mission, now = new Date() } = {}) {
  const dayKey = utcDayKey(now);
  const [islands, missions] = await Promise.all([
    IslandModel.find().select("slug name topic order").lean(),
    MissionModel.find({ level: { $lte: 5 } }).sort({ slug: 1 }).select("_id slug level title difficulty island xpReward coinReward").lean(),
  ]);
  if (!missions.length) return null;
  const idx = deterministicIndex(dayKey, missions.length);
  const mission = missions[idx];
  const island = islands.find((i) => String(i._id) === String(mission.island));
  return { dayKey, mission, island };
}

async function getDailyChallenge(userId, deps = {}) {
  const now = deps.now ?? new Date();
  const UserModel = deps.UserModel ?? User;
  const ProgressModel = deps.ProgressModel ?? Progress;

  const picked = await pickDailyMission({ ...deps, now });
  const user = await UserModel.findById(userId).select("streak").lean();
  const lastClaimKey = user?.streak?.lastClaimDate ? utcDayKey(new Date(user.streak.lastClaimDate)) : null;
  const dayKey = utcDayKey(now);
  const yesterdayKey = yesterdayUtcKey(now);
  const storedStreak = user?.streak?.count || 0;
  const activeStreak = lastClaimKey === dayKey || lastClaimKey === yesterdayKey ? storedStreak : 0;

  if (!picked) {
    return {
      dayKey,
      available: false,
      streak: activeStreak,
      claimedToday: lastClaimKey === dayKey,
      resetsInMs: nextUtcMidnightMs(now),
    };
  }

  const { mission, island } = picked;
  const claimedToday = lastClaimKey === dayKey;
  const nextStreak = claimedToday ? activeStreak : activeStreak + 1;
  const multiplier = streakMultiplier(nextStreak);
  const bonusCoins = Math.round(BASE_DAILY_BONUS * multiplier);

  // Also check if unlocked on this planet
  let unlocked = mission.level === 1;
  if (!unlocked) {
    const MissionModel = deps.MissionModel ?? Mission;
    const prev = await MissionModel.findOne({ island: mission.island, level: mission.level - 1 }).select("_id").lean();
    unlocked = Boolean(prev && (await ProgressModel.exists({ user: userId, mission: prev._id, status: "completed" })));
  }

  return {
    dayKey,
    available: true,
    claimedToday,
    streak: activeStreak,
    nextStreak,
    multiplier,
    bonusCoins,
    resetsInMs: nextUtcMidnightMs(now),
    mission: {
      id: String(mission._id),
      slug: mission.slug,
      level: mission.level,
      title: mission.title,
      difficulty: mission.difficulty,
      xpReward: mission.xpReward,
      coinReward: mission.coinReward,
      unlocked,
      planetId: island?.slug ?? "",
      planetName: island?.name ?? "",
      topic: island?.topic ?? "",
    },
  };
}

async function claimDailyBonus(userId, missionId, session, deps = {}) {
  const now = deps.now ?? new Date();
  const UserModel = deps.UserModel ?? User;
  const picked = await pickDailyMission({ ...deps, now });
  if (!picked || String(picked.mission._id) !== String(missionId)) return null;

  const dayKey = utcDayKey(now);
  const yesterdayKey = yesterdayUtcKey(now);
  const user = await UserModel.findById(userId).select("streak").session(session).lean();
  if (!user) return null;

  const lastKey = user.streak?.lastClaimDate ? utcDayKey(new Date(user.streak.lastClaimDate)) : null;
  if (lastKey === dayKey) return null;

  const nextStreak = lastKey === yesterdayKey ? (user.streak?.count || 0) + 1 : 1;
  const multiplier = streakMultiplier(nextStreak);
  const bonusCoins = Math.round(BASE_DAILY_BONUS * multiplier);

  await UserModel.updateOne(
    { _id: userId },
    { $set: { "streak.count": nextStreak, "streak.lastClaimDate": now }, $inc: { coins: bonusCoins } },
    { session }
  );

  return { dayKey, streak: nextStreak, multiplier, bonusCoins };
}

module.exports = {
  getDailyChallenge,
  claimDailyBonus,
  pickDailyMission,
  deterministicIndex,
  streakMultiplier,
  utcDayKey,
};
