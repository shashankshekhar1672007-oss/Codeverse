require("dotenv").config();
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync, spawnSync } = require("node:child_process");
const mongoose = require("mongoose");
const Island = require("../models/Island");
const Mission = require("../models/Mission");
const { banks } = require("../data/mega-missions");
const { isValidated, validateReferences } = require("../services/missionValidationService");

const privateFields = "+hiddenTestCases +referenceSolutions +executionLimits +validator +validation";
const allMissions = banks.flatMap((bank) => bank.missions);

function createLocalCompilerExecutor() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-seed-"));
  const compiled = new Map();

  async function execute({ code, language, input }) {
    let entry = compiled.get(`${language}:${code}`);
    if (!entry) {
      const subDir = fs.mkdtempSync(path.join(tmpDir, "run-"));
      if (language === "cpp") {
        const src = path.join(subDir, "main.cpp");
        const bin = path.join(subDir, "main_cpp");
        fs.writeFileSync(src, code);
        try {
          execFileSync("g++", ["-O2", "-std=c++17", src, "-o", bin], { stdio: "pipe" });
          entry = { cmd: bin, args: [], cwd: subDir };
        } catch (err) {
          return {
            status: { id: 6 },
            exit_code: 1,
            exit_signal: null,
            stdout: "",
            stderr: "",
            compile_output: err.stderr?.toString() || err.message,
            time: 0,
            memory: 0,
          };
        }
      } else if (language === "java") {
        const src = path.join(subDir, "Main.java");
        fs.writeFileSync(src, code);
        try {
          execFileSync("javac", [src], { cwd: subDir, stdio: "pipe" });
          entry = { cmd: "java", args: ["-cp", subDir, "Main"], cwd: subDir };
        } catch (err) {
          return {
            status: { id: 6 },
            exit_code: 1,
            exit_signal: null,
            stdout: "",
            stderr: "",
            compile_output: err.stderr?.toString() || err.message,
            time: 0,
            memory: 0,
          };
        }
      } else if (language === "python") {
        const src = path.join(subDir, "main.py");
        fs.writeFileSync(src, code);
        entry = { cmd: "python3", args: [src], cwd: subDir };
      } else {
        throw new Error(`Unsupported language ${language}`);
      }
      compiled.set(`${language}:${code}`, entry);
    }

    const t0 = Date.now();
    const res = spawnSync(entry.cmd, entry.args, {
      cwd: entry.cwd,
      input: input || "",
      encoding: "utf8",
      timeout: 6000,
      maxBuffer: 2 * 1024 * 1024,
    });
    const elapsedSec = (Date.now() - t0) / 1000;
    if (res.error && res.error.code === "ETIMEDOUT") {
      return { status: { id: 5 }, exit_code: null, exit_signal: "SIGKILL", stdout: res.stdout || "", stderr: "", time: elapsedSec, memory: 0 };
    }
    if (res.status !== 0) {
      return { status: { id: 11 }, exit_code: res.status ?? 1, exit_signal: res.signal ?? null, stdout: res.stdout || "", stderr: res.stderr || "", time: elapsedSec, memory: 0 };
    }
    return { status: { id: 3 }, exit_code: 0, exit_signal: null, stdout: res.stdout || "", stderr: res.stderr || "", time: elapsedSec, memory: 1024 };
  }

  return {
    execute,
    cleanup() {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

async function validateAll(existing = new Map()) {
  const approvals = new Map();
  const executor = createLocalCompilerExecutor();
  try {
    for (const mission of allMissions) {
      const prior = existing.get(mission.slug)?.validation;
      let validation = prior;
      if (!isValidated({ ...mission, validation })) {
        validation = await validateReferences(mission, executor.execute);
      }
      approvals.set(mission.slug, validation);
    }
  } finally {
    executor.cleanup();
  }
  return approvals;
}

async function publish(approvals) {
  let upserted = 0;
  for (const { island, missions } of banks) {
    const current = await Island.findOne({ slug: island.slug }).lean();
    if (!current) throw new Error(`Publish original island first: ${island.slug}`);

    for (const mission of missions) {
      const validation = approvals.get(mission.slug);
      if (!isValidated({ ...mission, validation })) {
        throw new Error(`Unvalidated mission: ${mission.slug}`);
      }
      await Mission.updateOne(
        { island: current._id, level: mission.level },
        { $set: { ...mission, island: current._id, validation } },
        { upsert: true }
      );
      upserted += 1;
    }

    await Island.updateOne(
      { _id: current._id },
      { $set: { totalLevels: island.totalLevels } }
    );
  }
  return upserted;
}

async function main() {
  const args = process.argv.slice(2);
  const shouldPublish = args.includes("--publish");
  if (shouldPublish) {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required");
    await mongoose.connect(process.env.MONGODB_URI);
    await Promise.all([Mission.init(), Island.init()]);
  }

  const existing = new Map();
  if (shouldPublish) {
    const slugs = allMissions.map((m) => m.slug);
    const rows = await Mission.find({ slug: { $in: slugs } }).select(privateFields).lean();
    for (const row of rows) existing.set(row.slug, row);
  }

  console.log(`[mega-seed] Validating ${allMissions.length} missions (cpp, java, python)...`);
  const approvals = await validateAll(existing);
  console.log(`[mega-seed] Validated ${approvals.size}/${allMissions.length} missions cleanly.`);

  if (shouldPublish) {
    const count = await publish(approvals);
    console.log(`[mega-seed] Published/synced ${count} expansion missions across ${banks.length} islands.`);
  }
}

main()
  .catch((err) => {
    console.error("[mega-seed] error:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect().catch(() => {}));
