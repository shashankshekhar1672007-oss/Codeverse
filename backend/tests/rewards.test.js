const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createRewardService, awardSectorBonus } = require("../services/rewardService");
test("repeated completion awards once, using mission rewards and one transaction", async () => {
  let progress, balance = 0, transactions = 0;
  const session = {};
  const grant = createRewardService({
    connection: { transaction: async (fn) => { transactions++; return fn(session); } },
    LeaseModel: { updateOne: async () => ({ matchedCount: 1 }) },
    ProgressModel: {
      findOne: () => ({ session: async (s) => { assert.equal(s, session); return progress; } }),
      updateOne: async (_, update, options) => { assert.equal(options.session, session); progress = update.$set; },
    },
    UserModel: { updateOne: async (_, update, options) => { assert.equal(options.session, session); balance += update.$inc.coins; return { matchedCount: 1 }; } },
    unlock: async (user, transaction) => {
      assert.equal(user, "user");
      assert.equal(transaction, session);
      assert.equal(progress.status, "completed");
      return [];
    },
  });
  const mission = { _id: "mission", island: "island", xpReward: 100, coinReward: 20 };
  assert.equal((await grant("user", mission, "cpp", "owner")).firstCompletion, true);
  assert.deepEqual(await grant("user", mission, "cpp", "owner"), { xp: 0, coins: 0, firstCompletion: false });
  assert.equal(balance, 20);
  assert.equal(transactions, 2);
});
test("expired lease cannot commit rewards", async () => {
  const grant = createRewardService({ connection: { transaction: (fn) => fn({}) },
    LeaseModel: { updateOne: async () => ({ matchedCount: 0 }) } });
  await assert.rejects(grant("user", { xpReward: 1, coinReward: 1 }, "cpp", "expired"), /lease expired/);
});
test("sector bonus is awarded once when all missions on a planet are completed", async () => {
  let completedCount = 1, xpTotal = 0, coinsTotal = 0;
  const claimedIslands = new Set();
  const session = {};
  const IslandModel = {
    findById: () => ({
      select: () => ({
        session: () => ({
          lean: async () => ({
            slug: "tree-of-secrets",
            name: "Tree of Secrets",
            completionReward: { xp: 1000, coins: 500, artifact: "Crown of Balanced Nodes" },
          }),
        }),
      }),
    }),
  };
  const MissionModel = { countDocuments: () => ({ session: async () => 2 }) };
  const ProgressModel = { countDocuments: () => ({ session: async () => completedCount }) };
  const UserModel = {
    updateOne: async (filter, update, options) => {
      assert.equal(options.session, session);
      if (claimedIslands.has(filter.completedIslands.$ne)) return { modifiedCount: 0 };
      claimedIslands.add(filter.completedIslands.$ne);
      xpTotal += update.$inc.xp;
      coinsTotal += update.$inc.coins;
      return { modifiedCount: 1 };
    },
  };
  const deps = { IslandModel, MissionModel, ProgressModel, UserModel };
  assert.equal(await awardSectorBonus("u1", "isl-8", session, deps), null);
  completedCount = 2;
  const bonus = await awardSectorBonus("u1", "isl-8", session, deps);
  assert.deepEqual(bonus, {
    planetId: "tree-of-secrets",
    planetName: "Tree of Secrets",
    xp: 1000,
    coins: 500,
    artifact: "Crown of Balanced Nodes",
  });
  assert.equal(await awardSectorBonus("u1", "isl-8", session, deps), null);
  assert.equal(xpTotal, 1000);
  assert.equal(coinsTotal, 500);
});
