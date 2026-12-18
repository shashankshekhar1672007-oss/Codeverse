import MissionCard from "./MissionCard.jsx";

export default function LevelProgressionList({ levels = [] }) {
  if (!levels.length) {
    return (
      <p className="hud-panel p-6 text-sm text-mist">
        No missions have been published for this planet yet.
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
