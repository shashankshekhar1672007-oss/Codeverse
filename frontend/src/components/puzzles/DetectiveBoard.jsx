import { AVATARS } from "../../data/avatars.js";

export function DetectiveBoard({ data, draft, edit }) {
  const pins = draft.evidence || [];
  const excluded = draft.eliminated || [];
  const toggle = (values, id) => (values.includes(id) ? values.filter((value) => value !== id) : [...values, id]);

  return (
    <div className="space-y-5">
      <div>
        <p className="telemetry-kicker text-ion mb-2.5">Crew & Suspect Profiles</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {data.suspects.map((s, index) => {
            const avatar = AVATARS[index % AVATARS.length];
            const isSuspect = draft.suspect === s.id;
            const isExcluded = excluded.includes(s.id);
            return (
              <article
                key={s.id}
                className={`p-3 rounded-lg border flex flex-col gap-2.5 transition-all ${
                  isSuspect
                    ? "bg-solar/15 border-solar shadow-solar"
                    : isExcluded
                    ? "bg-void/40 border-starlight/10 opacity-55"
                    : "bg-void/70 border-starlight/15"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src={avatar.src}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover object-top border border-starlight/25 shrink-0"
                  />
                  <button
                    type="button"
                    aria-pressed={isSuspect}
                    onClick={() => edit({ ...draft, suspect: s.id, eliminated: excluded.filter((id) => id !== s.id) })}
                    className={`flex-1 text-left px-2.5 py-1.5 rounded font-heading text-sm font-medium border transition-colors ${
                      isSuspect
                        ? "bg-solar text-void border-solar-light"
                        : "bg-hull text-starlight border-starlight/15 hover:border-solar/50"
                    }`}
                  >
                    {s.name}
                  </button>
                </div>

                <dl className="space-y-1 text-xs">
                  {s.values.map((value, idx) => (
                    <div key={data.columns[idx]} className="flex justify-between gap-2 border-b border-starlight/5 pb-0.5">
                      <dt className="font-mono text-mist">{data.columns[idx]}</dt>
                      <dd className="font-mono text-starlight text-right">{value}</dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  aria-pressed={isExcluded}
                  onClick={() =>
                    edit({
                      ...draft,
                      suspect: draft.suspect === s.id ? "" : draft.suspect,
                      eliminated: toggle(excluded, s.id),
                    })
                  }
                  className={`mt-auto py-1 px-2 rounded text-[11px] font-mono border transition-colors ${
                    isExcluded
                      ? "bg-crimson/15 border-crimson/40 text-crimson"
                      : "bg-void/60 border-starlight/15 text-mist hover:text-starlight"
                  }`}
                >
                  {isExcluded ? "Ruled Out" : `Rule out ${s.name}`}
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <div>
        <p className="telemetry-kicker text-solar-light mb-2.5">Telemetry Evidence</p>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {data.evidence.map((e, index) => {
            const pinned = pins.includes(e.id);
            return (
              <button
                key={e.id}
                type="button"
                aria-pressed={pinned}
                onClick={() => edit({ ...draft, evidence: toggle(pins, e.id) })}
                className={`p-3 rounded-lg border text-left space-y-1 transition-all ${
                  pinned
                    ? "bg-ion/15 border-ion shadow-ion"
                    : "bg-void/65 border-starlight/10 hover:border-starlight/30"
                }`}
              >
                <span className="font-mono text-[10px] uppercase text-ion block">
                  Log {String(index + 1).padStart(2, "0")}
                </span>
                <strong className="font-heading text-sm text-starlight block">{e.title}</strong>
                <span className="text-xs text-mist block">{e.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3.5 rounded-lg bg-void/80 border border-starlight/15 font-mono text-xs flex flex-wrap items-center gap-2" aria-live="polite">
        <strong className="text-solar-light">Deduction Link:</strong>
        {pins.map((id) => (
          <span key={id} className="px-2 py-0.5 rounded bg-ion/15 border border-ion/35 text-starlight">
            {data.evidence.find((e) => e.id === id)?.title}
          </span>
        ))}
        {!pins.length && <span className="text-mist">No logs pinned</span>}
        <span className="text-mist">→</span>
        <span className="px-2 py-0.5 rounded bg-solar/15 border border-solar/40 text-solar-light">
          {data.suspects.find((s) => s.id === draft.suspect)?.name || "Target unassigned"}
        </span>
        <span className="text-mist ml-auto">
          ({pins.length}/{data.links} links)
        </span>
      </div>
    </div>
  );
}
