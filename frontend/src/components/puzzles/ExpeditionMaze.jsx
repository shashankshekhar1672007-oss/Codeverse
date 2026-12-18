const directions = [
  ["N", "↑ North", -1, 0],
  ["W", "← West", 0, -1],
  ["S", "↓ South", 1, 0],
  ["E", "→ East", 0, 1],
];

function follow(data, moves) {
  let row = data.grid.findIndex((line) => line.includes("S"));
  let col = data.grid[row].indexOf("S");
  let cost = 0;
  let flags = 0;
  const path = [[row, col]];

  for (const move of moves) {
    if (move === "activate") {
      const bit = data.switches[data.grid[row][col]];
      if (!bit || flags & bit || cost >= data.budget) break;
      flags |= bit;
      cost++;
      continue;
    }
    const [, , dr, dc] = directions.find((item) => item[0] === move);
    const tile = data.grid[row + dr]?.[col + dc];
    if (!tile || tile === "#" || (data.gates[tile] && !(flags & data.gates[tile])) || cost + (data.weights[tile] || 1) > data.budget) {
      break;
    }
    row += dr;
    col += dc;
    cost += data.weights[tile] || 1;
    flags |= data.checkpoints[tile] || 0;
    path.push([row, col]);
  }
  return { row, col, cost, flags, path };
}

export function ExpeditionMaze({ data, draft, edit }) {
  const moves = draft.moves || [];
  const { row, col, cost, flags, path } = follow(data, moves);
  const current = data.grid[row][col];

  function canEnter(r, c) {
    const tile = data.grid[r]?.[c];
    return tile && tile !== "#" && (!data.gates[tile] || flags & data.gates[tile]) && cost + (data.weights[tile] || 1) <= data.budget;
  }

  const name = (tile) =>
    tile === "S"
      ? "Launch Pad"
      : tile === "X"
      ? "Jump Gate"
      : tile === "#"
      ? "Asteroid Wall"
      : data.switches[tile]
      ? `Relay ${tile}`
      : data.gates[tile]
      ? `Lock ${tile}`
      : data.checkpoints[tile]
      ? `Beacon ${tile}`
      : tile === "~"
      ? "Gravity Well"
      : "Open Sector";

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-void/75 border border-starlight/15 font-mono text-xs flex flex-wrap gap-3" aria-live="polite">
        <span>
          Thruster Fuel: <strong className="text-solar-light">{cost}/{data.budget}</strong>
        </span>
        <span className="text-mist">
          Row {row + 1}, Col {col + 1} · {name(current)}
        </span>
        {current === "X" && (flags & data.required) !== data.required && (
          <span className="text-crimson">· objectives incomplete</span>
        )}
      </div>

      <div className="p-3 rounded-xl bg-void/85 border border-starlight/15 flex justify-center">
        <div
          className="grid gap-1 w-full max-w-[380px]"
          style={{ gridTemplateColumns: `repeat(${data.grid[0].length}, minmax(0, 1fr))` }}
        >
          {data.grid.flatMap((line, r) =>
            [...line].map((tile, c) => {
              const direction = directions.find(([, , dr, dc]) => row + dr === r && col + dc === c);
              const isHere = row === r && col === c;
              const passed = path.some(([y, x]) => r === y && c === x);
              const marker = isHere ? "◆" : tile === "." ? "·" : tile;

              const baseStyle = isHere
                ? "bg-solar text-void border-amber-300 font-bold shadow-solar"
                : tile === "#"
                ? "bg-hull text-mist/30 border-starlight/5"
                : passed
                ? "bg-ion/20 text-ion border-ion/40"
                : tile === "X"
                ? "bg-emerald/20 text-emerald border-emerald/50"
                : "bg-cosmos text-starlight border-starlight/15";

              const className = `aspect-square rounded flex items-center justify-center font-mono text-xs border transition-colors ${baseStyle}`;

              return direction && canEnter(r, c) ? (
                <button
                  key={`${r}:${c}`}
                  type="button"
                  aria-label={`${name(tile)}, row ${r + 1}, col ${c + 1}`}
                  title={`${name(tile)} · ${data.weights[tile] || 1} fuel`}
                  className={`${className} hover:border-solar cursor-pointer`}
                  onClick={() => edit({ moves: [...moves, direction[0]] })}
                >
                  {marker}
                </button>
              ) : (
                <span key={`${r}:${c}`} className={className} title={name(tile)}>
                  {marker}
                </span>
              );
            })
          )}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {directions.map(([id, label, dr, dc]) => (
          <button
            key={id}
            type="button"
            className="btn-airlock py-1.5 px-3 text-xs"
            disabled={!canEnter(row + dr, col + dc)}
            onClick={() => edit({ moves: [...moves, id] })}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          className="btn-solar py-1.5 px-3 text-xs"
          disabled={!data.switches[current] || Boolean(flags & data.switches[current]) || cost >= data.budget}
          onClick={() => edit({ moves: [...moves, "activate"] })}
        >
          Activate Relay
        </button>
        <button
          type="button"
          className="btn-airlock py-1.5 px-3 text-xs"
          disabled={!moves.length}
          onClick={() => edit({ moves: moves.slice(0, -1) })}
        >
          Undo
        </button>
      </div>

      <div className="p-3 rounded-lg bg-void/65 border border-starlight/10 font-mono text-xs flex flex-wrap gap-2 items-center">
        <span className="text-mist">Waypoints:</span>
        {Object.entries({ ...data.switches, ...data.checkpoints }).map(([tile, bit]) => (
          <span
            key={tile}
            className={`px-2 py-0.5 rounded border ${
              flags & bit ? "bg-emerald/15 border-emerald/40 text-emerald" : "bg-hull border-starlight/15 text-mist"
            }`}
          >
            {tile} {flags & bit ? "✓" : "○"}
            {data.required & bit ? "" : " (opt)"}
          </span>
        ))}
      </div>
    </div>
  );
}
