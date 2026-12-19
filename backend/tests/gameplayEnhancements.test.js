const { test } = require("node:test");
const assert = require("node:assert/strict");
const { computeStars } = require("../services/rewardService");
const { deterministicIndex, streakMultiplier, claimDailyBonus } = require("../services/dailyService");
const { createJudgeClient } = require("../services/judge0Service");
const { createSubmissionService } = require("../services/submissionService");

test("computeStars awards 1-3 stars based on runtime threshold", () => {
  assert.equal(computeStars({ passed: false, maxTimeMs: 100 }), 0);
  assert.equal(computeStars({ passed: true, maxTimeMs: 150, cpuLimitSeconds: 4 }), 3);
  assert.equal(computeStars({ passed: true, maxTimeMs: 1200, cpuLimitSeconds: 4 }), 2);
  assert.equal(computeStars({ passed: true, maxTimeMs: 3200, cpuLimitSeconds: 4 }), 1);
});

test("daily challenge picks deterministic mission index and streak multiplier scales", () => {
  const a = deterministicIndex("2026-12-19", 50);
  const b = deterministicIndex("2026-12-19", 50);
  assert.equal(a, b);
  assert.ok(a >= 0 && a < 50);
  assert.equal(streakMultiplier(1), 1);
  assert.equal(streakMultiplier(3), 1.5);
  assert.equal(streakMultiplier(7), 2);
});

test("claimDailyBonus grants once per UTC day and advances consecutive streak", async () => {
  const now = new Date("2026-12-19T10:00:00Z");
  const missionId = "m".repeat(24);
  const IslandModel = { find: () => ({ select: () => ({ lean: async () => [{ _id: "isl", slug: "array-archipelago", name: "Indexia Prime", topic: "Arrays" }] }) }) };
  const MissionModel = { find: () => ({ sort: () => ({ select: () => ({ lean: async () => [{ _id: missionId, island: "isl", level: 1, title: "Demo" }] }) }) }) };
  let streakState = { count: 2, lastClaimDate: new Date("2026-12-18T12:00:00Z") };
  let addedCoins = 0;
  const UserModel = {
    findById: () => ({ select: () => ({ session: () => ({ lean: async () => ({ streak: streakState }) }) }) }),
    updateOne: async (_, update) => {
      streakState = { count: update.$set["streak.count"], lastClaimDate: update.$set["streak.lastClaimDate"] };
      addedCoins += update.$inc.coins;
    },
  };
  const first = await claimDailyBonus("u1", missionId, {}, { now, IslandModel, MissionModel, UserModel });
  assert.equal(first.streak, 3);
  assert.equal(first.multiplier, 1.5);
  assert.equal(first.bonusCoins, 60);
  assert.equal(addedCoins, 60);
  const second = await claimDailyBonus("u1", missionId, {}, { now, IslandModel, MissionModel, UserModel });
  assert.equal(second, null);
});

test("judge0Service enforces bounded concurrency queue across parallel calls", async () => {
  let active = 0;
  let peak = 0;
  const client = createJudgeClient({
    url: "https://judge.example",
    languageIds: { cpp: 54 },
    maxConcurrent: 2,
    pause: async () => {},
    fetchImpl: async (url) => {
      if (url.endsWith("/languages")) {
        return new Response(JSON.stringify([{ id: 54, name: "C++ (GCC 9.2.0)" }]), { status: 200 });
      }
      if (url.includes("/submissions?")) {
        active++;
        peak = Math.max(peak, active);
        await new Promise((r) => setTimeout(r, 15));
        active--;
        return new Response(JSON.stringify({ token: "tok-1" }), { status: 200 });
      }
      return new Response(JSON.stringify({ status: { id: 3 }, exit_code: 0, stdout: Buffer.from("ok").toString("base64") }), { status: 200 });
    },
  });
  await Promise.all(Array.from({ length: 5 }, () => client.execute({ code: "int main(){}", language: "cpp", input: "" })));
  assert.ok(peak <= 2);
});

test("submissionService logs history entries non-fatally on evaluation", async () => {
  const entries = [];
  const submit = createSubmissionService({
    MissionModel: { findById: () => ({ select: () => ({ lean: async () => ({ _id: "a".repeat(24), sampleTestCases: [{ input: "1", expectedOutput: "1" }], hiddenTestCases: [], xpReward: 40, coinReward: 15 }) }) }) },
    LeaseModel: { findOneAndUpdate: async () => {}, deleteOne: async () => {} },
    checkUnlocked: async () => {},
    validationCheck: () => true,
    saveHistory: async (row) => entries.push(row),
    award: async () => ({ xp: 40, coins: 15, firstCompletion: true, stars: 3 }),
    judge: () => async () => ({ status: { id: 3 }, exit_code: 0, stdout: "1", time: "0.05", memory: 1024 }),
  });
  await submit("u1", { missionId: "a".repeat(24), language: "cpp", code: "main" });
  assert.equal(entries.length, 1);
  assert.equal(entries[0].stars, 3);
  assert.equal(entries[0].passed, true);
});
