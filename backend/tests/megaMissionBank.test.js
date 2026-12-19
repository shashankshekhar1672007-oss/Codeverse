const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Types } = require("mongoose");
const Mission = require("../models/Mission");
const { banks: megaBanks } = require("../data/mega-missions");
const { banks: hardBanks } = require("../data/hard-missions");
const { missions: arrayMissions } = require("../data/arrayMissions");
const { isValidated } = require("../services/missionValidationService");

test("153 mega expansion cases expand total catalogue from 87 to 240 (24 levels per island)", () => {
  const slugs = new Set(arrayMissions.map((m) => m.slug));
  const clues = new Set(arrayMissions.map((m) => m.storyClue));

  for (const { island, missions } of hardBanks) {
    const orig = require("../data/" + island.slug);
    for (const m of [...orig.missions, ...missions]) {
      slugs.add(m.slug);
      clues.add(m.storyClue);
    }
  }
  assert.equal(slugs.size, 87);
  assert.equal(megaBanks.length, 10);

  for (const { island, missions } of megaBanks) {
    assert.equal(island.totalLevels, 24);
    const start = island.slug === "array-archipelago" ? 16 : 9;
    const expectedLevels = Array.from({ length: 24 - start + 1 }, (_, i) => start + i);
    assert.deepEqual(missions.map((m) => m.level), expectedLevels, island.slug);

    for (const m of missions) {
      assert.equal(m.slug, `${island.slug}-${m.level}`);
      assert.ok(!slugs.has(m.slug), `Duplicate slug ${m.slug}`);
      assert.ok(!clues.has(m.storyClue), `Duplicate clue ${m.slug}`);
      slugs.add(m.slug);
      clues.add(m.storyClue);
      assert.equal(new Mission({ ...m, island: new Types.ObjectId() }).validateSync(), undefined, m.slug);
      assert.equal(isValidated(m), false);
    }
  }

  assert.equal(slugs.size, 240);
  assert.equal(clues.size, 240);
});

test("every mega mission has complete metadata, hints, editorial, unique test inputs, and 3 reference solutions", () => {
  for (const { missions } of megaBanks) {
    for (const m of missions) {
      const { slug, sampleTestCases, hiddenTestCases } = m;
      assert.ok(m.introduction && m.description && m.inputFormat && m.outputFormat && m.constraints, slug);
      assert.equal(new Set(m.hints).size, 3, slug);
      assert.ok(Object.values(m.editorial).every((v) => v.trim()), slug);
      assert.ok(sampleTestCases.length >= 2 && sampleTestCases.every((s) => s.explanation), slug);
      assert.ok(hiddenTestCases.length >= 3, slug);
      const fixtures = [...sampleTestCases, ...hiddenTestCases];
      assert.equal(new Set(fixtures.map((f) => f.input)).size, fixtures.length, `${slug} duplicate inputs`);
      for (const f of fixtures) {
        assert.ok(Buffer.byteLength(f.input) <= 1024 * 1024, slug);
        assert.ok(Buffer.byteLength(f.expectedOutput) < 256 * 1024, slug);
        assert.ok(f.expectedOutput.trim(), slug);
      }
      for (const lang of ["cpp", "java", "python"]) {
        assert.ok(m.referenceSolutions[lang].trim(), `${slug} missing ${lang} ref`);
        assert.ok(m.starterCode[lang].trim(), `${slug} missing ${lang} starter`);
      }
    }
  }
});
