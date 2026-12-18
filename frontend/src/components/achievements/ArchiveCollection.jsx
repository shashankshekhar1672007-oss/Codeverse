import { BookOpen, Check, LockKeyhole } from "lucide-react";
import { ArchiveEmblem } from "./ArchiveEmblem.jsx";
import { chapters, isSealed, statusLabel, statusOf, statuses } from "./archivePresentation.js";

export function ArchiveCollection({
  items,
  total,
  category,
  status,
  selected,
  onCategory,
  onStatus,
  onSelect,
  collectionRef,
}) {
  return (
    <section className="hud-panel p-5 sm:p-6 space-y-5" ref={collectionRef} tabIndex={-1} aria-labelledby="aa-collection-title">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-starlight/10 pb-3">
        <div>
          <p className="telemetry-kicker text-ion">
            <BookOpen size={14} aria-hidden="true" /> Honour Registry
          </p>
          <h2 id="aa-collection-title" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
            All Commendations
          </h2>
        </div>
        <p className="font-mono text-xs text-mist" role="status">
          {items.length} of {total} records
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Achievement categories" className="flex flex-wrap gap-1.5">
          {[{ id: "all", label: "All" }, ...chapters].map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => onCategory(id)}
              className={category === id ? "btn-solar py-1.5 px-3 text-xs" : "btn-airlock py-1.5 px-3 text-xs"}
            >
              {label}
            </button>
          ))}
        </nav>

        <label className="inline-flex items-center gap-2 font-mono text-xs text-mist">
          <span>Status</span>
          <select
            className="hud-field w-auto py-1.5 px-2.5 text-xs font-mono"
            value={status}
            onChange={(event) => onStatus(event.target.value)}
          >
            {statuses.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {items.length === 0 && (
        <p className="font-mono text-xs text-mist py-4">No commendations match these filters.</p>
      )}

      <div className="space-y-6">
        {chapters.map(({ id, chapter, label, note, Icon }) => {
          const entries = items.filter((item) => item.category === id);
          if (!entries.length) return null;

          return (
            <section className="space-y-3" key={id} aria-labelledby={`aa-${id}`}>
              <header className="flex items-center gap-3 p-3 rounded-lg bg-void/65 border border-starlight/10">
                <span className="w-9 h-9 rounded-md bg-hull-light border border-ion/35 text-ion flex items-center justify-center shrink-0">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-mist">{label}</p>
                  <h3 id={`aa-${id}`} className="font-heading font-semibold text-base text-starlight">
                    {chapter}
                  </h3>
                  <p className="text-xs text-mist">{note}</p>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-hull border border-starlight/10 text-starlight">
                  {entries.length}
                </span>
              </header>

              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 list-none p-0">
                {entries.map((item, index) => {
                  const isSelected = selected === item.key;
                  const state = statusOf(item);
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        aria-controls="aa-active-record"
                        aria-pressed={isSelected}
                        aria-label={`${item.name}${isSealed(item) ? ` ${index + 1}` : ""}, ${statusLabel(item)}`}
                        onClick={() => onSelect(item.key)}
                        className={`w-full h-full p-3.5 rounded-lg border flex flex-col items-center text-center gap-2.5 transition-all ${
                          isSelected
                            ? "bg-solar/15 border-solar shadow-solar"
                            : "bg-void/55 border-starlight/10 hover:border-starlight/30"
                        }`}
                      >
                        <ArchiveEmblem item={item} size={62} />
                        <strong className="font-heading text-xs sm:text-sm text-starlight leading-tight">
                          {item.name}
                        </strong>
                        <span
                          className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider ${
                            state === "unlocked"
                              ? "text-emerald"
                              : state === "unavailable"
                              ? "text-crimson"
                              : "text-mist"
                          }`}
                        >
                          {item.unlocked ? (
                            <Check size={11} aria-hidden="true" />
                          ) : isSealed(item) ? (
                            <LockKeyhole size={11} aria-hidden="true" />
                          ) : null}
                          {statusLabel(item)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
