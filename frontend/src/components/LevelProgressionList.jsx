import MissionCard from "./MissionCard.jsx";

export default function LevelProgressionList({ levels = [] }) {
  if (!levels.length) {
    return (
      <p className="hud-panel p-6 font-mono text-sm text-mist">
        No orbital cases have been published for this sector yet.
      </p>
    );
  }
  return (
    <ol className="grid gap-3.5 list-none p-0">
      {levels.map((l) => (
        <li key={l.id}>
          <MissionCard mission={l} status={l.status} />
        </li>
      ))}
    </ol>
  );
}
