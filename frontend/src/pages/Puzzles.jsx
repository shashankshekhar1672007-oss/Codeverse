import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Archive, ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Hourglass, Lock, Orbit, Radio, Rocket, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { listPuzzles } from "../services/puzzleService.js";
import { getMe } from "../services/authService.js";
import { useAuth } from "../hooks/useAuth.js";
import { usePuzzleSession } from "../hooks/usePuzzleSession.js";
import { getPlanetDisplay, PLANETS } from "../data/planets.js";
import { DetectiveBoard } from "../components/puzzles/DetectiveBoard.jsx";
import { ArtifactArrangement } from "../components/puzzles/ArtifactArrangement.jsx";
import { CipherDecoder } from "../components/puzzles/CipherDecoder.jsx";
import { ExpeditionMaze } from "../components/puzzles/ExpeditionMaze.jsx";
import { StructureWorkshop } from "../components/puzzles/StructureWorkshop.jsx";
import { CodeRestoration } from "../components/puzzles/CodeRestoration.jsx";
import { PuzzleInsignia } from "../components/puzzles/PuzzleInsignia.jsx";
import { EquippedBackdropLayer } from "../components/EquippedBackdropLayer.jsx";
import { GamePopup } from "../components/GamePopup.jsx";
import CoinDisplay from "../components/CoinDisplay.jsx";
import { cleanGameCopy } from "../data/cosmicMissions.js";
import { presentAchievement } from "../data/cosmicAchievements.js";
import { soundFx } from "../utils/soundFx.js";

const modes = {
  detective: ["Logic Board", "Clue Comparison", DetectiveBoard],
  arrangement: ["Order Builder", "Sequence Rail", ArtifactArrangement],
  cipher: ["Cipher Decoder", "Symbol Substitution", CipherDecoder],
  maze: ["Grid Path", "Route Finder", ExpeditionMaze],
  workshop: ["Memory Lab", "Buffer Simulator", StructureWorkshop],
  code: ["Code Fix", "Bug Repair", CodeRestoration],
};

const labels = {
  available: "Ready",
  active: "In progress",
  skipped: "Skipped",
  completed: "Solved",
};

const feedback = {
  incorrect: "Not quite right. Review the clues and adjust your answer.",
  incomplete: "Incomplete answer. Fill in all required steps before submitting.",
  invalid: "Invalid sequence detected. Check the puzzle rules and try again.",
};

const catalogueLabels = {
  available: "Available",
  upcoming: "Next Up",
  locked: "Locked",
  completed: "Solved",
};
const catalogueSeals = { available: Rocket, upcoming: Hourglass, locked: Lock, completed: Check };
const normalizeTitle = (text) => text.trim().toLowerCase().replace(/[‘’]/g, "'");

function QuestStatus({ status }) {
  const Seal = catalogueSeals[status] ?? Lock;
  const tone =
    status === "completed"
      ? "bg-emerald/15 border-emerald/40 text-emerald"
      : status === "available"
      ? "bg-solar/15 border-solar/40 text-solar-light"
      : status === "upcoming"
      ? "bg-ion/15 border-ion/40 text-ion"
      : "bg-void/70 border-starlight/15 text-mist";

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-wider shrink-0 ${tone}`}>
      <Seal size={11} aria-hidden="true" />
      {catalogueLabels[status]}
    </span>
  );
}

function PlanetOrb({ planetId, size = 36 }) {
  const planet = getPlanetDisplay(planetId);
  return (
    <span
      className="rounded-full shrink-0 inline-block"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 30%, ${planet.visual.palette[0]}, ${planet.visual.palette[1]} 75%)`,
        boxShadow: `0 0 12px -3px ${planet.visual.atmosphere}`,
      }}
      aria-hidden="true"
    />
  );
}

function PuzzleLobby() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const preview = useRef(null);

  useEffect(() => {
    let active = true;
    listPuzzles()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) setError(err);
      });
    return () => {
      active = false;
    };
  }, [retry]);

  const catalogue = data?.catalogue ?? [];
  const search = normalizeTitle(query);
  const matching = catalogue.filter(
    (row) => (filter === "all" || row.status === filter) && normalizeTitle(row.title).includes(search)
  );
  const selected =
    matching.find((row) => row.puzzleId === (selectedId ?? data?.current?.puzzleId)) ?? matching[0];
  const session = data?.history.find((row) => row.id === selected?.sessionId);
  const completed = catalogue.filter((row) => row.status === "completed");
  const archived = matching.filter((row) => row.status === "completed");
  const until = data?.missionsToNext;
  const action =
    { active: "Resume Puzzle", skipped: "Revisit Puzzle", completed: "View Solution" }[selected?.sessionStatus] ??
    "Start Puzzle";

  function selectQuest(puzzleId) {
    setSelectedId(puzzleId);
    if (window.matchMedia("(max-width: 64rem)").matches) preview.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="space-y-6">
      <header className="hud-panel overflow-hidden">
        <div className="relative p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <EquippedBackdropLayer
            fallbackSrc="/assets/scenes/observatory-hero.jpg"
            imageClassName="opacity-45"
            overlayStyle="linear-gradient(90deg, rgba(5,7,13,0.94) 0%, rgba(5,7,13,0.75) 60%, rgba(5,7,13,0.5) 100%)"
          />
          <div className="space-y-2 max-w-2xl">
            <p className="telemetry-kicker text-solar-light">
              <Radio size={14} aria-hidden="true" /> Bonus Challenges
            </p>
            <h1 className="display-title text-4xl sm:text-6xl font-bold text-starlight">
              Logic Puzzles
            </h1>
            <p className="text-sm sm:text-base text-mist">
              Unlock a new logic puzzle every 2 coding missions solved.
            </p>
          </div>

          {data && (
            <dl className="grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-starlight/15 pt-4 lg:pt-0 lg:pl-6 font-mono shrink-0">
              <div>
                <dt className="text-[10px] uppercase text-mist">Missions</dt>
                <dd className="text-2xl font-semibold text-starlight mt-0.5">{data.missionsCompleted}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase text-mist">Unlocked</dt>
                <dd className="text-2xl font-semibold text-ion mt-0.5">
                  {data.history.length}
                  <span className="text-xs text-mist">/{catalogue.length}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase text-mist">Solved</dt>
                <dd className="text-2xl font-semibold text-emerald mt-0.5">{completed.length}</dd>
              </div>
            </dl>
          )}
        </div>

        {data && (
          <div className="px-6 py-3.5 border-t border-starlight/10 bg-void/75 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-2.5 text-mist">
              <Hourglass size={15} className="text-solar-light shrink-0" aria-hidden="true" />
              <span>
                {data.exhausted
                  ? "All bonus puzzles have been unlocked."
                  : data.nextReachable === false
                  ? "More coding missions are needed before the next puzzle unlocks."
                  : `${until} coding ${until === 1 ? "mission" : "missions"} until your next puzzle unlocks.`}
              </span>
            </div>
            <Link to="/map" className="btn-airlock py-1.5 px-3 text-xs">
              <Orbit size={14} aria-hidden="true" /> Open Star Map
            </Link>
          </div>
        )}
      </header>

      {error ? (
        <div className="hud-panel p-5 flex items-center gap-3 text-sm text-crimson" role="alert">
          <span>{error.message}</span>
          <button
            type="button"
            className="btn-airlock text-xs"
            onClick={() => {
              setError(null);
              setRetry((v) => v + 1);
            }}
          >
            Retry
          </button>
        </div>
      ) : !data ? (
        <p className="hud-panel p-5 text-sm text-mist" role="status">
          Loading puzzles...
        </p>
      ) : (
        <div className="grid lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] gap-6 items-start">
          {/* Left: Catalogue by Planet */}
          <nav className="hud-panel p-4 space-y-4" aria-label="Puzzles by planet">
            <div className="border-b border-starlight/10 pb-3">
              <p className="telemetry-kicker text-ion">
                <BookOpen size={13} aria-hidden="true" /> Browse by Planet
              </p>
              <h2 className="display-title text-2xl font-bold text-starlight mt-0.5">All Puzzles</h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="block space-y-1">
                <span className="font-mono text-[10px] uppercase text-mist">Search</span>
                <input
                  type="search"
                  className="hud-field py-1.5 px-2.5 text-xs"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Title..."
                />
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[10px] uppercase text-mist">Status</span>
                <select
                  className="hud-field py-1.5 px-2 text-xs font-mono"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All</option>
                  {Object.entries(catalogueLabels).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <p className="font-mono text-[11px] text-mist" role="status">
              Showing {matching.length} of {catalogue.length} puzzles
            </p>

            <div className="space-y-2.5 max-h-[580px] overflow-y-auto cosmic-scroll pr-1">
              {PLANETS.map((planet) => {
                const quests = catalogue.filter((row) => row.islandId === planet.id);
                const visible = matching.filter((row) => row.islandId === planet.id);
                const isFiltering = Boolean(search) || filter !== "all";
                const isOpenByDefault = isFiltering ? visible.length > 0 : selected?.islandId === planet.id;
                return (
                  <details
                    key={`${planet.id}-${isFiltering ? "filtered" : "default"}`}
                    open={isOpenByDefault}
                    className="rounded-lg bg-void/65 border border-starlight/10 overflow-hidden group"
                  >
                    <summary className="flex items-center gap-2.5 px-3 py-2.5 cursor-pointer bg-hull/60 hover:bg-hull-light/60 list-none">
                      <PlanetOrb planetId={planet.id} size={26} />
                      <div className="min-w-0 flex-1">
                        <span className="block font-heading text-sm font-semibold text-starlight truncate">
                          {planet.name}
                        </span>
                        <span className="block font-mono text-[10px] text-mist truncate">{planet.topic}</span>
                      </div>
                      <span className="font-mono text-[11px] text-mist">
                        {visible.length}/{quests.length}
                      </span>
                      <ChevronDown size={14} className="text-mist group-open:rotate-180 transition-transform" />
                    </summary>
                    {visible.length ? (
                      <ul className="divide-y divide-starlight/5 p-1">
                        {visible.map((row) => (
                          <li key={row.puzzleId}>
                            <button
                              type="button"
                              aria-pressed={row.puzzleId === selected?.puzzleId}
                              onClick={() => selectQuest(row.puzzleId)}
                              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded text-left transition-colors ${
                                row.puzzleId === selected?.puzzleId
                                  ? "bg-solar/15 border border-solar/40"
                                  : "hover:bg-hull/50 border border-transparent"
                              }`}
                            >
                              <span className="min-w-0">
                                <strong className="block font-heading text-xs text-starlight truncate">
                                  {cleanGameCopy(row.title)}
                                </strong>
                                <small className="font-mono text-[10px] text-mist capitalize">{row.difficulty}</small>
                              </span>
                              <QuestStatus status={row.status} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="p-3 text-xs text-mist">No puzzles match your filter.</p>
                    )}
                  </details>
                );
              })}
            </div>
          </nav>

          {/* Right: Selected Puzzle Preview + Solved Archive */}
          <div className="space-y-6 min-w-0">
            <section ref={preview} className="hud-panel p-6 space-y-5" aria-label="Selected puzzle">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-starlight/10 pb-3">
                <p className="telemetry-kicker text-solar-light">
                  <Archive size={14} aria-hidden="true" />
                  {selected && data.current && selected.puzzleId === data.current.puzzleId
                    ? "Current Puzzle"
                    : "Puzzle Details"}
                </p>
                {selected && <QuestStatus status={selected.status} />}
              </div>

              <div className="grid sm:grid-cols-[minmax(0,1fr)_auto] gap-6 items-center">
                <div className="space-y-3">
                  <p className="font-mono text-xs text-ion">
                    {selected ? getPlanetDisplay(selected.islandId, selected.islandName).name : "Codeverse Puzzles"}
                  </p>
                  <h2 className="display-title text-3xl sm:text-4xl font-bold text-starlight">
                    {cleanGameCopy(selected?.title) ?? "No Puzzle Selected"}
                  </h2>
                  <p className="text-sm text-mist leading-relaxed">
                    {cleanGameCopy(selected?.synopsis) ?? "Pick a puzzle from the left list or adjust your filters to preview it."}
                  </p>
                  {selected && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <PuzzleInsignia mechanic={selected.mechanic} />
                      <div>
                        <p className="font-heading text-sm font-semibold text-starlight">
                          {modes[selected.mechanic]?.[0]}
                        </p>
                        <p className="font-mono text-xs text-mist capitalize">
                          {selected.difficulty}
                          {session ? ` · Milestone #${session.milestone}` : ""}
                        </p>
                      </div>
                    </div>
                  )}
                  {selected?.tags?.length > 0 && (
                    <p className="font-mono text-[11px] text-mist">{selected.tags.join(" · ")}</p>
                  )}
                  {selected?.status === "upcoming" && (
                    <p className="font-mono text-xs text-ion">
                      Solve 1 more coding mission to unlock this puzzle.
                    </p>
                  )}
                  {selected?.status === "locked" && (
                    <p className="font-mono text-xs text-mist">
                      Locked — complete coding missions on the Star Map to unlock bonus puzzles.
                    </p>
                  )}
                </div>

                {selected && (
                  <div className="flex justify-center">
                    <PlanetOrb planetId={selected.islandId} size={110} />
                  </div>
                )}
              </div>

              {selected?.sessionId ? (
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-starlight/10">
                  {session && (
                    <div className="flex items-center gap-2 font-mono text-xs text-mist">
                      <CoinDisplay
                        coins={selected.status === "completed" ? session.coinsAwarded : session.coins}
                        size={17}
                      />
                      <span>{selected.status === "completed" ? "coins earned" : "reward"}</span>
                    </div>
                  )}
                  <Link className="btn-solar ml-auto" to={`/puzzles/${selected.sessionId}`}>
                    <span>{action}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              ) : selected && (
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-starlight/10">
                  <span className="font-mono text-xs text-mist">
                    Solve coding missions to unlock playable puzzles.
                  </span>
                  <Link className="btn-airlock ml-auto text-xs" to="/map">
                    <span>Open Star Map</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </section>

            <section className="hud-panel p-6 space-y-4" aria-labelledby="pz-archive-title">
              <div className="flex items-center justify-between border-b border-starlight/10 pb-3">
                <div>
                  <p className="telemetry-kicker text-emerald">Completed</p>
                  <h2 id="pz-archive-title" className="display-title text-2xl font-bold text-starlight">
                    Solved Puzzles
                  </h2>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-emerald/15 border border-emerald/35 text-emerald">
                  {completed.length} solved
                </span>
              </div>

              {archived.length > 0 ? (
                <ul className="grid sm:grid-cols-2 gap-3">
                  {archived.map((row) => (
                    <li key={row.puzzleId}>
                      <button
                        type="button"
                        onClick={() => selectQuest(row.puzzleId)}
                        className="w-full p-3 rounded-lg bg-void/65 border border-starlight/10 hover:border-emerald/45 flex items-center gap-3 text-left transition-colors"
                      >
                        <PlanetOrb planetId={row.islandId} size={34} />
                        <span className="min-w-0 flex-1">
                          <strong className="block font-heading text-sm text-starlight truncate">{cleanGameCopy(row.title)}</strong>
                          <small className="font-mono text-[10px] text-mist capitalize">
                            {row.difficulty} · {modes[row.mechanic]?.[0]}
                          </small>
                        </span>
                        <Check size={15} className="text-emerald shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-mono text-xs text-mist">
                  {completed.length ? "No solved puzzles match your filter." : "Solved puzzles will appear here."}
                </p>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

const findings = {
  detective: (data, draft) => (draft.evidence ?? []).map((id) => data.evidence.find((e) => e.id === id)?.title),
  arrangement: (data, draft) => (draft.steps ?? []).map((step) => data.items.find((item) => item.id === step.id)?.name),
  cipher: (_, draft) =>
    Object.entries(draft.mapping ?? {})
      .filter(([, letter]) => letter)
      .map(([glyph, letter]) => `${glyph} ↔ ${letter}`),
  maze: (_, draft) => (draft.moves?.length ? [`${draft.moves.length} ${draft.moves.length === 1 ? "step" : "steps"} charted`] : []),
  workshop: (data, draft) => (draft.operations ?? []).map((id) => data.ops.find((op) => op.id === id)?.label),
  code: (data, draft) => (draft.fragments ?? []).filter(Boolean).map((id) => data.choices.find((c) => c.id === id)?.label),
};

function PuzzleRoom({ id }) {
  const { setUser, token } = useAuth();
  const [profileError, setProfileError] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [solvedPopupOpen, setSolvedPopupOpen] = useState(false);
  const { row, draft, error, busy, saving, edit, act, reload } = usePuzzleSession(id, async () => {
    try {
      const player = await getMe();
      if (localStorage.getItem("codeverse_token") === token) setUser(player);
      setProfileError(false);
    } catch {
      setProfileError(true);
    }
  });

  useEffect(() => {
    if (row?.status === "completed" && row?.awarded > 0) {
      soundFx.fanfare();
      setSolvedPopupOpen(true);
    }
  }, [row?.status, row?.awarded]);

  const puzzle = row?.puzzle;
  const planet = getPlanetDisplay(puzzle?.island);
  const [mode, chamber, Arena] = puzzle ? modes[puzzle.mechanic] : [];
  const discoveries = puzzle ? findings[puzzle.mechanic](puzzle.data, draft).filter(Boolean) : [];
  const solved = row?.status === "completed";

  return (
    <div className="space-y-5">
      <GamePopup
        open={solvedPopupOpen && solved}
        onClose={() => setSolvedPopupOpen(false)}
        accent="emerald"
        ariaLabel="Puzzle solved"
      >
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald/15 border border-emerald/60 text-emerald flex items-center justify-center shadow-[0_0_24px_-4px_rgba(16,185,129,0.5)]">
            <Sparkles size={28} aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="telemetry-kicker text-emerald justify-center">Challenge Complete</p>
            <h2 className="display-title text-3xl sm:text-4xl font-bold text-starlight">Puzzle Solved!</h2>
            {puzzle && <p className="text-xs text-mist">{cleanGameCopy(puzzle.title)}</p>}
          </div>
          <div className="p-3.5 rounded-xl bg-void/75 border border-solar/40 inline-flex items-center gap-2">
            <CoinDisplay coins={row?.awarded || row?.coinsAwarded || 0} size={18} className="text-lg" />
            <span className="font-mono text-xs text-solar-light">Coins Earned</span>
          </div>
          {row?.achievements?.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2">
              {row.achievements.map((raw) => {
                const badge = presentAchievement(raw);
                return (
                  <span key={badge.key} className="px-3 py-1 rounded-full bg-solar/15 border border-solar/45 font-mono text-xs text-solar-light">
                    Badge Unlocked: {badge.name}
                  </span>
                );
              })}
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Link to="/puzzles" onClick={() => setSolvedPopupOpen(false)} className="btn-solar px-5 py-2 text-xs">
              <span>Back to Puzzles</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <button type="button" onClick={() => setSolvedPopupOpen(false)} className="btn-airlock px-4 py-2 text-xs">
              View Explanation
            </button>
          </div>
        </div>
      </GamePopup>

      <header className="hud-panel p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {puzzle && <PuzzleInsignia mechanic={puzzle.mechanic} />}
          <div className="min-w-0">
            <Link to="/puzzles" className="font-mono text-xs text-ion inline-flex items-center gap-1 no-underline hover:underline mb-1">
              <ArrowLeft size={13} aria-hidden="true" /> Back to Puzzles
            </Link>
            <p className="telemetry-kicker text-mist">
              {puzzle ? `${planet.name} · ${mode}` : "Logic Puzzle"}
            </p>
            <h1 className="display-title text-2xl sm:text-4xl font-bold text-starlight truncate">
              {puzzle ? cleanGameCopy(puzzle.title) : "Loading Puzzle..."}
            </h1>
          </div>
        </div>

        {row && (
          <div className="font-mono text-xs text-right border-l border-starlight/15 pl-4">
            <span className="block uppercase text-mist">{puzzle.difficulty}</span>
            <strong className={solved ? "text-emerald" : "text-solar-light"}>{labels[row.status]}</strong>
          </div>
        )}
      </header>

      {error && (
        <div className="hud-panel p-4 border-crimson/50 flex flex-wrap items-center justify-between gap-3" role="alert">
          <span className="text-sm text-crimson">{error.message}</span>
          <button type="button" className="btn-airlock text-xs" disabled={busy} onClick={reload}>
            Reload Saved State
          </button>
        </div>
      )}

      {!row && !error && (
        <p className="hud-panel p-6 font-mono text-xs text-mist" role="status">
          Loading puzzle workspace...
        </p>
      )}

      {row && (
        <div className="grid xl:grid-cols-[minmax(0,300px)_minmax(0,1fr)_minmax(0,280px)] gap-5 items-start">
          {/* Left: Brief */}
          <aside className="hud-panel p-5 space-y-4 text-sm">
            <div className="flex items-center gap-2.5 border-b border-starlight/10 pb-3">
              <BookOpen size={17} className="text-ion" aria-hidden="true" />
              <h2 className="font-heading font-semibold text-base text-starlight">Puzzle Brief</h2>
            </div>
            <p className="text-mist leading-relaxed">{cleanGameCopy(puzzle.story)}</p>
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-solar-light mb-1">Goal</h3>
              <p className="text-starlight/90 text-xs leading-relaxed">{cleanGameCopy(puzzle.objective)}</p>
            </div>
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-ion mb-1">How to Play</h3>
              <p className="text-mist text-xs leading-relaxed">{cleanGameCopy(puzzle.instructions)}</p>
            </div>
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-mist mb-1">Hints</h3>
              {row.hints.length ? (
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-solar-light">
                  {row.hints.map((hint) => (
                    <li key={hint}>{hint}</li>
                  ))}
                </ol>
              ) : (
                <p className="font-mono text-xs text-mist/70">No hints unlocked.</p>
              )}
            </div>
          </aside>

          {/* Center: Interactive Instrument Arena */}
          <section className="hud-panel p-5 sm:p-6 space-y-5 min-w-0" aria-label={mode}>
            <div className="flex items-center gap-3 border-b border-starlight/10 pb-3">
              <PuzzleInsignia mechanic={puzzle.mechanic} />
              <div>
                <p className="telemetry-kicker text-ion">{mode}</p>
                <h2 className="display-title text-2xl font-bold text-starlight">{chamber}</h2>
              </div>
            </div>

            {solved ? (
              <div className="p-6 rounded-xl bg-emerald/10 border border-emerald/40 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald/20 border border-emerald text-emerald flex items-center justify-center">
                  <Sparkles size={26} aria-hidden="true" />
                </div>
                <h3 className="display-title text-3xl font-bold text-starlight">Puzzle Solved</h3>
                <p className="font-mono text-sm text-emerald" role="status">
                  {row.awarded ? `+${row.awarded} coins earned` : `Cleared · ${row.coinsAwarded} coins earned`}
                </p>
                {row.achievements?.map((raw) => {
                  const badge = presentAchievement(raw);
                  return (
                    <p key={badge.key} className="font-mono text-xs text-solar-light">
                      Badge unlocked: {badge.name}
                    </p>
                  );
                })}
                <div className="text-left p-4 rounded-lg bg-void/70 border border-starlight/10 space-y-1">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-ion">Explanation</h4>
                  <p className="text-sm text-mist leading-relaxed">{cleanGameCopy(row.explanation)}</p>
                </div>
                {profileError && (
                  <p className="font-mono text-xs text-mist">Reward saved. Refresh to update your coin balance.</p>
                )}
              </div>
            ) : row.status === "active" ? (
              <fieldset disabled={busy || Boolean(error)} className="min-w-0">
                <legend className="sr-only">{mode} controls</legend>
                <Arena data={puzzle.data} draft={draft} edit={edit} />
              </fieldset>
            ) : (
              <div className="p-8 rounded-xl bg-void/65 border border-starlight/10 text-center space-y-4">
                <p className="text-sm text-mist max-w-md mx-auto">
                  {row.status === "skipped"
                    ? "Your saved puzzle progress is ready to resume."
                    : "Click below to start solving this interactive puzzle."}
                </p>
                <button
                  type="button"
                  className="btn-solar"
                  disabled={busy || Boolean(error)}
                  onClick={() => act("start")}
                >
                  {row.status === "skipped" ? "Resume Puzzle" : "Start Puzzle"}
                </button>
              </div>
            )}

            {!solved && row.verdict && !saving && (
              <p
                className="p-3.5 rounded-md bg-crimson/15 border border-crimson/40 font-mono text-xs text-starlight"
                role="status"
              >
                {feedback[row.verdict]}
              </p>
            )}
          </section>

          {/* Right: Telemetry & Field Notes */}
          <aside className="hud-panel p-5 space-y-4 text-xs">
            <h2 className="font-heading font-semibold text-base text-starlight border-b border-starlight/10 pb-2.5 flex items-center gap-2">
              <Orbit size={16} className="text-solar-light" aria-hidden="true" /> Puzzle Details
            </h2>
            <dl className="space-y-2 font-mono">
              <div className="flex justify-between">
                <dt className="text-mist">Difficulty</dt>
                <dd className="text-starlight capitalize">{puzzle.difficulty}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-mist">Attempts</dt>
                <dd className="text-starlight">{row.attempts}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-mist">Hints</dt>
                <dd className="text-starlight">
                  {row.hints.length}/{row.hintTotal}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-mist">Est. Time</dt>
                <dd className="text-starlight">{puzzle.minutes} min</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-mist">Milestone</dt>
                <dd className="text-ion">#{row.milestone}</dd>
              </div>
            </dl>

            <div className="p-3 rounded-md bg-void/70 border border-starlight/10 flex items-center justify-between">
              <span className="font-mono text-mist">{solved ? "Earned" : "Reward"}</span>
              <CoinDisplay coins={solved ? row.coinsAwarded : puzzle.coins} size={16} />
            </div>

            <div className="space-y-1.5">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-ion">Your Moves</h3>
              {discoveries.length ? (
                <ul className="space-y-1 font-mono text-starlight/90">
                  {discoveries.map((entry, idx) => (
                    <li key={idx} className="border-b border-starlight/5 pb-1">
                      ◇ {entry}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-mono text-mist/70">Your selected moves and notes appear here as you solve.</p>
              )}
            </div>

            <p className="font-mono text-[11px] text-emerald" role="status">
              {saving ? "Syncing draft..." : row.status === "active" && !error ? "Draft saved" : ""}
            </p>
          </aside>
        </div>
      )}

      <footer className="hud-panel p-4 flex flex-wrap items-center gap-3">
        {row && !solved && (
          <>
            {row.status === "active" && (
              <>
                <button
                  type="button"
                  className="btn-solar text-xs"
                  disabled={busy || Boolean(error)}
                  onClick={() => act("submit")}
                >
                  Submit Answer
                </button>
                <button
                  type="button"
                  className="btn-airlock text-xs"
                  disabled={busy || Boolean(error) || row.hints.length >= row.hintTotal}
                  onClick={() => act("hint")}
                >
                  Get Hint
                </button>
                <button
                  type="button"
                  className="btn-airlock text-xs"
                  disabled={busy || Boolean(error)}
                  onClick={() => setConfirm("reset")}
                >
                  Reset
                </button>
              </>
            )}
            {row.status !== "skipped" && (
              <button
                type="button"
                className="btn-airlock text-xs"
                disabled={busy || Boolean(error)}
                onClick={() => setConfirm("skip")}
              >
                Skip for Now
              </button>
            )}
          </>
        )}

        <Link className="btn-airlock text-xs ml-auto" to="/puzzles">
          Back to Puzzles
        </Link>

        {confirm && (
          <div className="w-full p-3 rounded-md bg-void/85 border border-solar/40 flex flex-wrap items-center gap-3 text-xs font-mono" role="group">
            <span className="text-starlight">
              {confirm === "reset"
                ? "Reset your current answer? Unlocked hints stay saved."
                : "Skip this puzzle for now? You can resume it anytime from Puzzles."}
            </span>
            <button
              type="button"
              className="btn-solar py-1 px-3 text-xs"
              disabled={busy}
              onClick={() => {
                void act(confirm);
                setConfirm(null);
              }}
            >
              Confirm {confirm}
            </button>
            <button type="button" className="btn-airlock py-1 px-3 text-xs" onClick={() => setConfirm(null)}>
              Cancel
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}

export default function Puzzles() {
  const { id } = useParams();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  return id ? <PuzzleRoom key={id} id={id} /> : <PuzzleLobby />;
}
