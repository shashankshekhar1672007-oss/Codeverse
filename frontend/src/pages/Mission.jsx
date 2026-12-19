import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  History,
  Lock,
  Maximize2,
  Minimize2,
  Play,
  Radio,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import CodeEditorWrapper from "../components/CodeEditorWrapper.jsx";
import LanguageSelector from "../components/LanguageSelector.jsx";
import OutputConsole from "../components/OutputConsole.jsx";
import TestCaseResults from "../components/TestCaseResults.jsx";
import AchievementBadge from "../components/AchievementBadge.jsx";
import CoinDisplay from "../components/CoinDisplay.jsx";
import { StarRating } from "../components/StarRating.jsx";
import { AlgorithmVisualizer } from "../components/AlgorithmVisualizer.jsx";
import { GameToast } from "../components/GameToast.jsx";
import { MissionClearModal } from "../components/MissionClearModal.jsx";
import { getPlanetDisplay } from "../data/planets.js";
import { presentMission } from "../data/cosmicMissions.js";
import { DIFFICULTY_LABELS } from "../game/constants.js";
import { getMission, getMissionHistory, getEditorial, runCode, submitCode } from "../services/gameService.js";
import { getMe } from "../services/authService.js";
import { useAuth } from "../hooks/useAuth.js";
import { refreshProgress } from "../game/progression.js";
import { soundFx } from "../utils/soundFx.js";

function draftStorageKey(missionId, lang) {
  return `codeverse_draft_${missionId}_${lang}`;
}

export default function Mission() {
  const { missionId } = useParams();
  const { setUser } = useAuth();
  const [mission, setMission] = useState(null);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("cpp");
  const [drafts, setDrafts] = useState({});
  const [tab, setTab] = useState("statement");
  const [editorial, setEditorial] = useState(null);
  const [busy, setBusy] = useState("");
  const [result, setResult] = useState(null);
  const [useCustom, setUseCustom] = useState(false);
  const [input, setInput] = useState("");
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [expandedEditor, setExpandedEditor] = useState(false);
  const [bossSecondsLeft, setBossSecondsLeft] = useState(900);
  const [bossPractice, setBossPractice] = useState(false);
  const generation = useRef(0);

  useEffect(() => {
    const current = ++generation.current;
    setMission(null);
    setError("");
    setResult(null);
    setEditorial(null);
    setHistory([]);
    setTab("statement");
    setBusy("");
    setUseCustom(false);
    setInput("");
    setClearModalOpen(false);
    setBossSecondsLeft(900);
    setBossPractice(false);

    getMission(missionId)
      .then((raw) => {
        if (current !== generation.current) return;
        const data = presentMission(raw);
        setMission(data);
        const starter = data.starterCode || {};
        const restored = { ...starter };
        for (const lang of Object.keys(starter)) {
          const saved = localStorage.getItem(draftStorageKey(data.id, lang));
          if (saved !== null) restored[lang] = saved;
        }
        setDrafts(restored);
        if (!starter[language]) {
          const firstAvailable = Object.keys(starter).find((k) => starter[k]);
          if (firstAvailable) setLanguage(firstAvailable);
        }
      })
      .catch((err) => {
        if (current === generation.current) setError(err.message);
      });
    return () => {
      generation.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [missionId]);

  function updateDraft(lang, code) {
    setDrafts((prev) => ({ ...prev, [lang]: code }));
    if (mission?.id) {
      localStorage.setItem(draftStorageKey(mission.id, lang), code);
    }
  }

  function resetCode() {
    if (!mission?.starterCode?.[language]) return;
    const starter = mission.starterCode[language];
    setDrafts((prev) => ({ ...prev, [language]: starter }));
    localStorage.removeItem(draftStorageKey(mission.id, language));
  }

  async function execute(mode) {
    if (busy || !mission) return;
    const current = generation.current;
    setBusy(mode);
    setError("");
    setResult(null);
    try {
      const payload = { missionId: mission.id, language, code: drafts[language] || "" };
      const response =
        mode === "Run"
          ? await runCode({ ...payload, ...(useCustom ? { input } : {}) })
          : await submitCode(payload);
      if (current !== generation.current) return;
      setResult({ ...response, mode });
      if (mode === "Run" && response.verdict === "Accepted") {
        soundFx.pass();
        setToast({
          id: Date.now(),
          tone: "emerald",
          title: "Examples passed!",
          detail: "Click Submit to unlock the next level.",
        });
      } else if (mode === "Run" && response.verdict === "Executed") {
        soundFx.click();
        setToast({
          id: Date.now(),
          tone: "solar",
          title: "Custom input executed",
          detail: "Inspect your program output below.",
        });
      } else if (!response.passed) {
        soundFx.error();
        setToast({
          id: Date.now(),
          tone: "crimson",
          title: response.verdict || "Check failed",
          detail: "Review test results and output below.",
        });
      }
      if (tab === "history") {
        getMissionHistory(mission.id)
          .then((entries) => {
            if (current === generation.current) setHistory(entries);
          })
          .catch(() => {});
      }
      if (mode === "Submit" && response.passed) {
        const earnedStars = response.rewards?.stars ?? 0;
        setClearModalOpen(true);
        setMission((previous) => ({
          ...previous,
          completed: true,
          stars: Math.max(previous.stars || 0, earnedStars),
        }));
        await refreshProgress();
        const updated = await getMe();
        if (current !== generation.current) return;
        setUser(updated);
      }
    } catch (err) {
      soundFx.error();
      if (current === generation.current) setError(err.message || "Execution could not be completed.");
    } finally {
      if (current === generation.current) setBusy("");
    }
  }

  async function loadHistory() {
    if (!mission?.id) return;
    const current = generation.current;
    setLoadingHistory(true);
    try {
      const entries = await getMissionHistory(mission.id);
      if (current === generation.current) setHistory(entries);
    } catch {
      if (current === generation.current) setHistory([]);
    } finally {
      if (current === generation.current) setLoadingHistory(false);
    }
  }

  useEffect(() => {
    if (!mission?.isBoss || mission.completed || bossPractice) return;
    const id = window.setInterval(() => {
      setBossSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mission?.id, mission?.isBoss, mission?.completed, bossPractice]);

  async function revealEditorial() {
    if (!mission?.id) return;
    const current = generation.current;
    try {
      const data = await getEditorial(mission.id);
      if (current === generation.current) setEditorial(data);
    } catch (err) {
      if (current === generation.current) setError(err.message);
    }
  }

  useEffect(() => {
    function onShortcut(event) {
      if (!(event.metaKey || event.ctrlKey) || event.key !== "Enter") return;
      event.preventDefault();
      if (busy || !mission) return;
      execute(event.shiftKey ? "Submit" : "Run");
    }
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  });

  if (!mission) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12">
        <section className="hud-panel p-6 space-y-4">
          <h1 className="display-title text-3xl text-starlight">Mission Lab</h1>
          <p role={error ? "alert" : "status"} className={error ? "text-crimson text-sm" : "text-sm text-mist"}>
            {error || "Loading mission and test cases..."}
          </p>
          <Link to="/map" className="btn-airlock text-xs">
            Return to Star Map
          </Link>
        </section>
      </div>
    );
  }

  const planet = getPlanetDisplay(mission.islandId, mission.islandName);
  const availableLangs = Object.keys(mission.starterCode || {}).filter((k) => Boolean(mission.starterCode[k]));
  const output = (result?.results || [])
    .filter((r) => !r.hidden)
    .map((r, i) => `Example ${i + 1}\n${r.compileOutput || r.stderr || r.stdout || "(empty output)"}`)
    .join("\n\n");
  const difficulty = DIFFICULTY_LABELS[mission.difficulty] || mission.difficulty;
  const bossTimedActive = Boolean(mission.isBoss && !mission.completed && !bossPractice);
  const bossMins = String(Math.floor(bossSecondsLeft / 60)).padStart(2, "0");
  const bossSecs = String(bossSecondsLeft % 60).padStart(2, "0");

  return (
    <div className="max-w-[96rem] mx-auto px-4 sm:px-6 py-5 space-y-4">
      <GameToast toast={toast} onDismiss={() => setToast(null)} />
      <MissionClearModal
        open={clearModalOpen}
        onClose={() => setClearModalOpen(false)}
        mission={mission}
        planet={planet}
        rewards={result?.rewards}
      />

      {/* Top Breadcrumb & Status */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to={`/islands/${mission.islandId}`} className="btn-airlock py-1.5 px-3 text-xs">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>{planet.name}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          {mission.isBoss && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-crimson/20 border border-crimson/45 text-crimson font-semibold uppercase tracking-wider text-[10px]">
              <Flame size={11} aria-hidden="true" /> Boss Level
            </span>
          )}
          {bossTimedActive && (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] ${
                bossSecondsLeft <= 120
                  ? "bg-crimson/15 border-crimson/50 text-crimson animate-pulse"
                  : "bg-void/70 border-solar/35 text-solar-light"
              }`}
              title="Boss timed challenge"
            >
              <Clock size={12} aria-hidden="true" />
              {bossSecondsLeft > 0 ? `${bossMins}:${bossSecs}` : "Time Up"}
            </span>
          )}
          <span className="text-mist">
            Level {mission.level}
            {mission.totalLevels ? ` / ${mission.totalLevels}` : ""} · {difficulty}
          </span>
          {(mission.stars > 0 || mission.completed) && (
            <StarRating stars={mission.stars || 0} size={13} />
          )}
          <span
            className={`px-2.5 py-0.5 rounded-full border ${
              mission.completed
                ? "bg-emerald/15 border-emerald/40 text-emerald"
                : "bg-solar/15 border-solar/40 text-solar-light"
            }`}
          >
            {mission.completed ? "Cleared" : "Open"}
          </span>
        </div>
      </div>

      {/* Mission Banner */}
      <header className="hud-panel p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          <p className="telemetry-kicker text-ion">{planet.name} // {planet.topic}</p>
          <h1 className="display-title text-2xl sm:text-4xl font-bold text-starlight">{mission.title}</h1>
          <p className="text-sm text-mist">{mission.introduction}</p>
        </div>
        <div className="flex items-center gap-4 px-4 py-2 rounded-md bg-void/70 border border-starlight/10 font-mono text-xs shrink-0">
          <span className="text-ion flex items-center gap-1">
            <Sparkles size={13} aria-hidden="true" /> +{mission.xpReward} XP
          </span>
          <CoinDisplay coins={mission.coinReward} size={15} />
        </div>
      </header>

      {error && (
        <p role="alert" className="p-3.5 rounded-md bg-crimson/15 border border-crimson/40 text-sm text-starlight">
          {error}
        </p>
      )}

      {/* Split-Pane Coding Workspace */}
      <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] gap-5 items-start">
        {/* Left: Problem / Hints / Solution */}
        <section className="hud-panel p-5 min-w-0">
          <nav aria-label="Mission sections" className="flex gap-2 flex-wrap border-b border-starlight/10 pb-3 mb-4">
            {[
              ["statement", "Problem"],
              ["hints", "Hints"],
              ["editorial", "Solution"],
              ["history", "History"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={tab === id ? "btn-solar py-1.5 px-3.5 text-xs" : "btn-airlock py-1.5 px-3.5 text-xs"}
                onClick={() => {
                  setTab(id);
                  if (id === "history") loadHistory();
                }}
                aria-pressed={tab === id}
              >
                {id === "history" && <History size={12} aria-hidden="true" />}
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="space-y-5 lg:max-h-[680px] overflow-y-auto pr-2 cosmic-scroll text-sm">
            {tab === "statement" && (
              <>
                <section className="space-y-1.5">
                  <h2 className="font-heading font-semibold text-base text-starlight">Challenge</h2>
                  <p className="text-mist leading-relaxed whitespace-pre-line">{mission.description}</p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-heading font-semibold text-base text-starlight">Input</h2>
                  <p className="text-mist leading-relaxed">{mission.inputFormat}</p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-heading font-semibold text-base text-starlight">Output</h2>
                  <p className="text-mist leading-relaxed">{mission.outputFormat}</p>
                </section>
                <section className="space-y-1.5">
                  <h2 className="font-heading font-semibold text-base text-starlight">Constraints</h2>
                  <p className="font-mono text-xs text-ion bg-void/70 border border-starlight/10 p-3 rounded-md">
                    {mission.constraints}
                  </p>
                </section>
                {mission.sampleTestCases.map((sample, i) => (
                  <section key={i} className="p-3.5 rounded-md bg-void/65 border border-starlight/10 space-y-2">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-solar-light">
                      Example {i + 1}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      <div>
                        <span className="font-mono text-[10px] uppercase text-mist block mb-1">Input</span>
                        <pre className="p-2.5 rounded bg-cosmos border border-starlight/10 font-mono text-xs text-starlight whitespace-pre-wrap">
                          {sample.input}
                        </pre>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-mist block mb-1">Expected</span>
                        <pre className="p-2.5 rounded bg-cosmos border border-starlight/10 font-mono text-xs text-emerald whitespace-pre-wrap">
                          {sample.expectedOutput}
                        </pre>
                      </div>
                    </div>
                    {sample.explanation && (
                      <p className="text-xs text-mist">
                        <strong className="text-starlight">Explanation: </strong>
                        {sample.explanation}
                      </p>
                    )}
                  </section>
                ))}
              </>
            )}

            {tab === "hints" &&
              (bossTimedActive ? (
                <div className="p-4 rounded-md bg-crimson/10 border border-crimson/35 space-y-3">
                  <p className="font-heading font-semibold text-sm text-starlight flex items-center gap-2">
                    <Lock size={14} className="text-crimson" aria-hidden="true" />
                    Hints locked during Boss challenge
                  </p>
                  <p className="text-xs text-mist">
                    Hints stay locked while the 15-minute Boss timer is active. Switch to practice mode if you want guidance.
                  </p>
                  <button
                    type="button"
                    className="btn-airlock text-xs py-1.5 px-3"
                    onClick={() => setBossPractice(true)}
                  >
                    Switch to Practice Mode
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {mission.hints?.length ? (
                    mission.hints.map((hint, i) => (
                      <details key={i} className="p-3.5 rounded-md bg-void/65 border border-starlight/10">
                        <summary className="cursor-pointer font-heading text-sm text-solar-light">
                          Hint {i + 1}
                        </summary>
                        <p className="mt-2 text-sm text-mist leading-relaxed">{hint}</p>
                      </details>
                    ))
                  ) : (
                    <p className="text-sm text-mist">No hints available for this level.</p>
                  )}
                </div>
              ))}

            {tab === "editorial" &&
              (bossTimedActive ? (
                <div className="p-4 rounded-md bg-crimson/10 border border-crimson/35 space-y-3">
                  <p className="font-heading font-semibold text-sm text-starlight flex items-center gap-2">
                    <Lock size={14} className="text-crimson" aria-hidden="true" />
                    Solution locked during Boss challenge
                  </p>
                  <p className="text-xs text-mist">
                    Clear the Boss level on your own or switch to practice mode to unlock the visual guide and solution.
                  </p>
                  <button
                    type="button"
                    className="btn-airlock text-xs py-1.5 px-3"
                    onClick={() => setBossPractice(true)}
                  >
                    Switch to Practice Mode
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AlgorithmVisualizer topic={planet.topic} />
                  {editorial ? (
                    <div className="space-y-4">
                      <h2 className="font-heading font-semibold text-lg text-starlight">Solution Breakdown</h2>
                      <p className="text-mist leading-relaxed">{editorial.explanation}</p>
                      <div className="grid sm:grid-cols-2 gap-3 font-mono text-xs">
                        <div className="p-3 rounded bg-void/70 border border-starlight/10">
                          <span className="text-mist block text-[10px] uppercase">Time Complexity</span>
                          <strong className="text-ion">{editorial.timeComplexity}</strong>
                        </div>
                        <div className="p-3 rounded bg-void/70 border border-starlight/10">
                          <span className="text-mist block text-[10px] uppercase">Space Complexity</span>
                          <strong className="text-solar-light">{editorial.spaceComplexity}</strong>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-md bg-void/60 border border-starlight/10 space-y-3">
                      <p className="text-mist text-sm">
                        View the step-by-step approach and complexity breakdown when you are ready.
                      </p>
                      <button type="button" onClick={revealEditorial} className="btn-solar text-xs">
                        <BookOpen size={15} aria-hidden="true" />
                        <span>Reveal Solution</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}

            {tab === "history" && (
              <div className="space-y-3">
                {loadingHistory ? (
                  <p className="font-mono text-xs text-mist">Loading submission history...</p>
                ) : history.length ? (
                  history.map((entry) => (
                    <div
                      key={entry.id}
                      className="p-3.5 rounded-md bg-void/65 border border-starlight/10 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                          <span className={entry.passed ? "text-emerald font-semibold" : "text-crimson font-semibold"}>
                            {entry.verdict}
                          </span>
                          <span className="text-mist">· {entry.mode}</span>
                          <span className="text-ion uppercase">{entry.language}</span>
                          {entry.stars > 0 && <StarRating stars={entry.stars} size={11} />}
                        </div>
                        <p className="font-mono text-[11px] text-mist">
                          {entry.maxTimeMs > 0 ? `${entry.maxTimeMs} ms · ` : ""}
                          {new Date(entry.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn-airlock py-1 px-2.5 text-xs"
                        onClick={() => {
                          setLanguage(entry.language);
                          updateDraft(entry.language, entry.code);
                          setToast({
                            id: Date.now(),
                            tone: "ion",
                            title: "Code loaded",
                            detail: `Restored ${entry.language.toUpperCase()} snapshot into the editor.`,
                          });
                        }}
                      >
                        Load Code
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-mist">
                    No runs or submissions saved for this level yet. Run or submit code to record snapshots here.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Right: Code Editor + Execution Console */}
        <section className="min-w-0 space-y-4" aria-label="Code Lab">
          <div className="hud-panel p-3 flex flex-wrap items-center justify-between gap-3">
            <LanguageSelector
              value={language}
              onChange={setLanguage}
              availableKeys={availableLangs}
            />
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-md border border-starlight/15 bg-void/70 p-0.5 font-mono text-[11px]">
                {[12, 14, 16].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontSize(sz)}
                    className={`px-2 py-1 rounded ${
                      fontSize === sz ? "bg-solar/20 text-solar-light" : "text-mist hover:text-starlight"
                    }`}
                    title={`Editor font size ${sz}px`}
                    aria-pressed={fontSize === sz}
                  >
                    {sz}px
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn-airlock py-1.5 px-2.5 text-xs"
                onClick={() => setExpandedEditor((prev) => !prev)}
                title={expandedEditor ? "Compact editor height" : "Expand editor height"}
                aria-pressed={expandedEditor}
              >
                {expandedEditor ? <Minimize2 size={13} aria-hidden="true" /> : <Maximize2 size={13} aria-hidden="true" />}
              </button>
              <button
                type="button"
                disabled={Boolean(busy)}
                className="btn-airlock py-1.5 px-3 text-xs"
                onClick={resetCode}
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <CodeEditorWrapper
            language={language}
            value={drafts[language] || ""}
            onChange={(code) => updateDraft(language, code)}
            fontSize={fontSize}
            height={expandedEditor ? "660px" : "460px"}
          />

          <div className="hud-panel p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex gap-2 items-center font-mono text-xs text-mist cursor-pointer">
                <input
                  type="checkbox"
                  checked={useCustom}
                  onChange={(e) => setUseCustom(e.target.checked)}
                  className="accent-solar"
                />
                <span>Custom Input</span>
              </label>
              <span className="font-mono text-[11px] text-mist">
                Ctrl/⌘ + Enter to Run · Shift + Enter to Submit
              </span>
            </div>

            {useCustom && (
              <textarea
                aria-label="Custom input"
                className="hud-field font-mono text-xs"
                rows={3}
                placeholder="Enter custom stdin..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn-airlock"
                disabled={Boolean(busy)}
                onClick={() => execute("Run")}
              >
                <Play size={15} aria-hidden="true" />
                <span>{busy === "Run" ? "Running..." : "Run"}</span>
              </button>
              <button
                type="button"
                className="btn-solar"
                disabled={Boolean(busy)}
                onClick={() => execute("Submit")}
              >
                <Send size={15} aria-hidden="true" />
                <span>{busy === "Submit" ? "Submitting..." : "Submit"}</span>
              </button>
            </div>
          </div>

          {/* Integrated Output & Test Results */}
          <section className="hud-panel p-4 space-y-3" aria-label="Execution results" aria-live="polite">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-semibold text-base text-starlight">
                Results
              </h2>
              {result && (
                <span
                  className={`font-mono text-xs font-semibold ${
                    result.passed ? "text-emerald" : "text-solar-light"
                  }`}
                >
                  {result.mode}: {result.verdict === "Accepted" ? "Passed" : result.verdict}
                  {result.mode === "Run" && result.verdict === "Accepted" ? " (examples)" : ""}
                </span>
              )}
            </div>

            {result?.message && <p className="text-xs text-mist">{result.message}</p>}
            <TestCaseResults results={result?.results} />
            <OutputConsole output={output} isRunning={Boolean(busy)} />

            {result?.rewards?.achievements?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-md bg-solar/10 border border-solar/40 space-y-2"
                role="status"
              >
                <h3 className="telemetry-kicker text-solar-light">Badge Unlocked!</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {result.rewards.achievements.map((item) => (
                    <AchievementBadge key={item.key} achievement={item} compact />
                  ))}
                </div>
              </motion.div>
            )}

            {result?.rewards?.puzzleMilestone && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-md bg-ion/10 border border-ion/35 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <h3 className="font-heading font-semibold text-sm text-starlight flex items-center gap-1.5">
                    <Radio size={15} className="text-ion" aria-hidden="true" />
                    New Puzzle Unlocked!
                  </h3>
                  <p className="text-xs text-mist">
                    You unlocked a bonus puzzle for solving 2 coding missions.
                  </p>
                </div>
                <Link to="/puzzles" className="btn-airlock py-1.5 px-3 text-xs">
                  Open Puzzles
                </Link>
              </motion.div>
            )}

            {result?.rewards && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-md bg-emerald/10 border border-emerald/40 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-heading font-semibold text-emerald">
                    <CheckCircle2 size={17} aria-hidden="true" /> Level Cleared!
                  </span>
                  <span className="font-mono text-xs text-starlight">
                    {result.rewards.firstCompletion
                      ? `+${result.rewards.xp} XP · +${result.rewards.coins} Coins`
                      : "Replay Complete"}
                  </span>
                </div>
                {result.rewards.sectorBonus && (
                  <div className="p-3 rounded-md bg-solar/15 border border-solar/45 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-solar-light">
                        Planet Cleared!
                      </p>
                      <p className="text-xs text-starlight mt-0.5">
                        All levels cleared on {planet.name}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-solar-light">
                      +{result.rewards.sectorBonus.xp} XP · +{result.rewards.sectorBonus.coins} Coins
                    </span>
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-3">
                  {mission.nextMissionId && (
                    <Link className="btn-solar text-xs py-2 px-4" to={`/missions/${mission.nextMissionId}`}>
                      <span>Next Level ({mission.level + 1})</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                  <button
                    type="button"
                    className="btn-airlock text-xs py-2 px-3.5"
                    onClick={() => setClearModalOpen(true)}
                  >
                    View Summary
                  </button>
                </div>
              </motion.div>
            )}
          </section>
        </section>
      </div>
    </div>
  );
}
