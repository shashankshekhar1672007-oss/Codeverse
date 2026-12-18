import { Archive, Scroll } from "lucide-react";

function simulate(data, ids) {
  const cells = [...data.initial];
  const notes = [];
  const find = (value) => {
    const path = [];
    let index = 0;
    while (cells[index] != null) {
      path.push(cells[index]);
      if (cells[index] === value) break;
      index = 2 * index + (value < cells[index] ? 1 : 2);
    }
    return { path, index };
  };
  const walk = (index) => (cells[index] == null ? [] : [...walk(index * 2 + 1), cells[index], ...walk(index * 2 + 2)]);
  let invalid = null;

  for (const [i, id] of ids.entries()) {
    const { action, value, index } = data.ops.find((op) => op.id === id);
    if (["push", "enqueue"].includes(action)) cells.push(value);
    if (action === "pop") cells.length ? notes.push(cells.pop()) : (invalid = i);
    if (action === "peek") cells.length ? notes.push(cells.at(-1)) : (invalid = i);
    if (action === "duplicate") cells.length ? cells.push(cells.at(-1)) : (invalid = i);
    if (action === "swap") {
      if (cells.length < 2) invalid = i;
      else {
        const last = cells.length - 1;
        [cells[last], cells[last - 1]] = [cells[last - 1], cells[last]];
      }
    }
    if (action === "dequeue") cells.length ? notes.push(cells.shift()) : (invalid = i);
    if (action === "delete") index < cells.length ? notes.push(cells.splice(index, 1)[0]) : (invalid = i);
    if (action === "insert" && data.type !== "tree") index <= cells.length ? cells.splice(index, 0, value) : (invalid = i);
    if (action === "insert" && data.type === "tree") {
      const slot = find(value).index;
      if (cells[slot] != null || slot >= 31) invalid = i;
      else {
        while (cells.length <= slot) cells.push(null);
        cells[slot] = value;
      }
    }
    if (action === "search") notes.push(data.type === "tree" ? find(value).path.join("→") : cells.indexOf(value));
    if (action === "traverse") notes.push(walk(0).join("→"));
    if (invalid != null) break;
  }
  return { cells, notes, invalid };
}

function Memory({ cells, type }) {
  if (type === "tree") {
    const height = Math.max(1, Math.floor(Math.log2(cells.length || 1)) + 1);
    const point = (i) => {
      const level = Math.floor(Math.log2(i + 1));
      const count = 2 ** level;
      return [((i - count + 1 + 0.5) * 420) / count, level * 46 + 22];
    };
    return (
      <svg className="w-full" viewBox={`0 0 420 ${height * 46}`} role="img" aria-label="Binary tree memory">
        {cells.map((n, i) => {
          if (n == null) return null;
          const [x, y] = point(i);
          const [px, py] = point(Math.floor((i - 1) / 2));
          return (
            <g key={i}>
              {i > 0 && <line x1={px} y1={py + 12} x2={x} y2={y - 12} stroke="#38bdf8" strokeWidth="1.5" />}
              <circle cx={x} cy={y} r={14} fill="#101726" stroke="#f59e0b" strokeWidth="1.5" />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill="#f1f5f9" fontSize="12" fontFamily="JetBrains Mono">
                {n}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2 py-2">
      {cells.length ? (
        cells.map((cell, i) => (
          <span
            key={`${i}:${cell}`}
            className="px-2.5 py-1.5 rounded bg-hull border border-ion/40 font-mono text-xs text-starlight flex flex-col items-center min-w-[40px]"
          >
            <small className="text-[9px] text-mist uppercase">
              {type === "stack" && i === cells.length - 1 ? "TOP" : type === "queue" && i === 0 ? "FRONT" : i}
            </small>
            <strong>{cell}</strong>
          </span>
        ))
      ) : (
        <span className="font-mono text-xs text-mist">Empty Buffer</span>
      )}
    </div>
  );
}

export function StructureWorkshop({ data, draft, edit }) {
  const ids = draft.operations || [];
  const current = simulate(data, ids);

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <section className="p-3.5 rounded-lg bg-void/70 border border-ion/35 space-y-2">
          <h3 className="font-mono text-xs uppercase tracking-wider text-ion flex items-center gap-1.5">
            <Archive size={14} aria-hidden="true" /> Live {data.type}
          </h3>
          <Memory cells={current.cells} type={data.type} />
          <p className="font-mono text-xs text-mist">
            Sensor: <strong className="text-starlight">{current.notes.join(" | ") || "—"}</strong>
          </p>
        </section>

        <section className="p-3.5 rounded-lg bg-void/70 border border-solar/35 space-y-2">
          <h3 className="font-mono text-xs uppercase tracking-wider text-solar-light flex items-center gap-1.5">
            <Scroll size={14} aria-hidden="true" /> Target {data.type}
          </h3>
          <Memory cells={data.target} type={data.type} />
          <p className="font-mono text-xs text-mist">
            Expected: <strong className="text-emerald">{data.observations.join(" | ")}</strong>
          </p>
        </section>
      </div>

      <p className="p-2.5 rounded bg-void/75 border border-starlight/10 font-mono text-xs text-mist" role="status">
        {current.invalid == null ? (
          <span className="text-emerald">Memory buffer nominal</span>
        ) : (
          <span className="text-crimson">Fault at operation #{current.invalid + 1}</span>
        )}{" "}
        · {ids.length}/{data.limit} operations
      </p>

      <div>
        <p className="telemetry-kicker text-ion mb-2">Workshop Instructions</p>
        <div className="flex flex-wrap gap-2">
          {data.ops.map((op) => (
            <button
              key={op.id}
              type="button"
              className="btn-airlock py-1.5 px-3 text-xs font-mono"
              disabled={ids.length >= data.limit || current.invalid != null}
              onClick={() => edit({ operations: [...ids, op.id] })}
            >
              {op.label}
            </button>
          ))}
        </div>
      </div>

      {ids.length > 0 && (
        <div className="space-y-2">
          <p className="telemetry-kicker text-solar-light">Execution Sequence</p>
          <ol className="list-decimal list-inside font-mono text-xs text-starlight space-y-1">
            {ids.map((id, i) => (
              <li key={i}>{data.ops.find((op) => op.id === id)?.label}</li>
            ))}
          </ol>
        </div>
      )}

      <button
        type="button"
        className="btn-airlock py-1.5 px-3 text-xs"
        disabled={!ids.length}
        onClick={() => edit({ operations: ids.slice(0, -1) })}
      >
        Undo Last Operation
      </button>
    </div>
  );
}
