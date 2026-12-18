const point = (index, count, radius) => [
  150 + Math.sin((2 * Math.PI * index) / count) * radius,
  150 - Math.cos((2 * Math.PI * index) / count) * radius,
];

export function CipherDecoder({ data, draft, edit }) {
  const wheel = draft.wheel || 0;
  const mapping = draft.mapping || {};
  const rotate = (direction) => edit({ ...draft, wheel: (wheel + direction + data.ring.length) % data.ring.length });
  const match =
    data.ring[(data.alphabet.indexOf(data.calibration.letter) + wheel) % data.ring.length] === data.calibration.glyph;

  return (
    <div className="grid md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-6 items-start">
      <div className="p-4 rounded-xl bg-void/75 border border-starlight/15 flex flex-col items-center gap-3">
        <svg
          viewBox="0 0 300 300"
          className="w-full max-w-[260px]"
          role="img"
          aria-label="Frequency cipher dial"
        >
          <circle cx="150" cy="150" r="144" fill="rgba(16,23,38,0.9)" stroke="rgba(245,158,11,0.75)" strokeWidth="2.5" />
          <circle cx="150" cy="150" r="134" fill="none" stroke="rgba(56,189,248,0.35)" />
          <circle cx="150" cy="150" r="102" fill="none" stroke="rgba(241,245,249,0.2)" />
          <circle cx="150" cy="150" r="56" fill="rgba(5,7,13,0.9)" stroke="rgba(245,158,11,0.5)" />
          {data.alphabet.map((letter, i) => {
            const [x, y] = point(i, data.ring.length, 118);
            const [sx, sy] = point(i, data.ring.length, 80);
            const glyph = data.ring[(i + wheel) % data.ring.length];
            const isCal = letter === data.calibration.letter;
            return (
              <g key={letter}>
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isCal ? "#fbbf24" : "#f1f5f9"}
                  fontSize="14"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={isCal ? "700" : "500"}
                >
                  {letter}
                </text>
                <text
                  x={sx}
                  y={sy}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isCal ? "#38bdf8" : "#94a3b8"}
                  fontSize="14"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {glyph}
                </text>
              </g>
            );
          })}
          <text x="150" y="142" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
            SHIFT
          </text>
          <text x="150" y="164" textAnchor="middle" fill="#fbbf24" fontSize="20" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            {String(wheel).padStart(2, "0")}
          </text>
        </svg>

        <div className="flex gap-2">
          <button type="button" className="btn-airlock py-1.5 px-3 text-xs" onClick={() => rotate(-1)}>
            ↶ Rotate Left
          </button>
          <button type="button" className="btn-airlock py-1.5 px-3 text-xs" onClick={() => rotate(1)}>
            Rotate Right ↷
          </button>
        </div>

        <p className={`font-mono text-xs ${match ? "text-emerald" : "text-solar-light"}`}>
          Calibrate {data.calibration.glyph} → {data.calibration.letter} · {match ? "Aligned" : "Scanning"}
        </p>

        <details className="w-full text-xs text-mist">
          <summary className="cursor-pointer font-mono">Inspect ring pairs</summary>
          <p className="mt-1.5 font-mono text-[11px] leading-relaxed">
            {data.alphabet.map((letter, i) => `${letter}↔${data.ring[(i + wheel) % data.ring.length]}`).join(" · ")}
          </p>
        </details>
      </div>

      <div className="space-y-4">
        <div>
          <p className="telemetry-kicker text-ion mb-2">Intercepted Packets</p>
          <ol className="rounded-lg bg-void/70 border border-starlight/15 divide-y divide-starlight/10 font-mono text-xs">
            {data.groups.map((group, index) => (
              <li key={index} className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="text-mist">{group.join(" ")}</span>
                <code className="text-solar-light">{group.map((symbol) => mapping[symbol] || "·").join(" ")}</code>
              </li>
            ))}
          </ol>
        </div>

        <p className="text-xs text-mist">{data.reading}</p>

        <div className="flex flex-wrap gap-2">
          {data.symbols.map((symbol) => (
            <label key={symbol} className="flex flex-col items-center gap-1 font-mono text-xs text-starlight">
              <span>{symbol}</span>
              <select
                aria-label={`Map ${symbol}`}
                value={mapping[symbol] || ""}
                onChange={(event) =>
                  edit({ ...draft, mapping: { ...mapping, [symbol]: event.target.value } })
                }
                className="hud-field w-14 py-1 px-1.5 text-xs text-center font-mono"
              >
                <option value="">—</option>
                {data.alphabet.map((letter) => (
                  <option key={letter}>{letter}</option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <label className="block space-y-1.5">
          <span className="font-mono text-xs uppercase tracking-wider text-mist">Decoded Transmission</span>
          <input
            className="hud-field font-mono text-sm"
            value={draft.message || ""}
            maxLength={80}
            onChange={(event) =>
              edit({ ...draft, message: event.target.value.replace(/[^a-zA-Z ]/g, "") }, true)
            }
          />
        </label>
      </div>
    </div>
  );
}
