import { useRef, useState } from "react";
import { Gem, GripVertical, Orbit } from "lucide-react";

export function ArtifactArrangement({ data, draft, edit }) {
  const steps = draft.steps || [];
  const [drag, setDrag] = useState(null);
  const [target, setTarget] = useState(null);
  const gesture = useRef(null);
  const items = Object.fromEntries(data.items.map((item) => [item.id, item]));
  const used = steps.reduce((sum, step) => sum + items[step.id].cost, 0);
  const value = steps.reduce((sum, step) => sum + items[step.id].value, 0);
  const put = (next) => edit({ steps: next });

  function move(from, to) {
    if (from === to || to < 0 || to >= steps.length) return;
    const next = [...steps];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    put(next);
  }

  function railIndex(event) {
    const row = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-rail-index]");
    return row ? Number(row.dataset.railIndex) : null;
  }

  function startDrag(event, index) {
    if (event.button !== 0 || gesture.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = { id: event.pointerId, index };
    setDrag(index);
  }

  function trackDrag(event) {
    if (gesture.current?.id === event.pointerId) setTarget(railIndex(event));
  }

  function endDrag(event, commit) {
    if (gesture.current?.id !== event.pointerId) return;
    const destination = commit ? railIndex(event) : null;
    if (destination !== null) move(gesture.current.index, destination);
    gesture.current = null;
    setDrag(null);
    setTarget(null);
  }

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-void/75 border border-starlight/15 font-mono text-xs flex flex-wrap gap-4">
        <span>
          Reactor Power: <strong className={used > data.energy ? "text-crimson" : "text-ion"}>{used}/{data.energy}</strong>
        </span>
        {data.items.some((item) => item.value) && (
          <span>
            Output Yield: <strong className="text-solar-light">{value}</strong>
          </span>
        )}
      </div>

      <div>
        <p className="telemetry-kicker text-ion mb-2">Available Modules · Click to Install</p>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {data.items.map((item) => {
            const installed = steps.some((s) => s.id === item.id);
            return (
              <button
                key={item.id}
                type="button"
                disabled={installed}
                onClick={() => put([...steps, { id: item.id, turn: 0 }])}
                className="p-3 rounded-lg bg-void/65 border border-starlight/15 hover:border-solar/50 text-left space-y-1 disabled:opacity-40 transition-all"
              >
                <div className="flex items-center gap-2 font-heading text-sm text-starlight">
                  <Gem size={14} className="text-solar-light shrink-0" aria-hidden="true" />
                  <span>
                    {item.mandatory ? "◆ " : ""}
                    {item.name}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-ion">
                  {item.cost} power{item.rotation != null ? ` · align ${item.rotation}°` : ""}
                  {item.value ? ` · ${item.value} yield` : ""}
                </p>
                <p className="font-mono text-[10px] text-mist">
                  {item.requires.length ? "Requires " + item.requires.map((id) => items[id].name).join(", ") : "No prerequisites"}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="telemetry-kicker text-solar-light mb-2">Assembly Rail · Drag or Reorder</p>
        {steps.length ? (
          <ol className="space-y-2">
            {steps.map((step, index) => {
              const item = items[step.id];
              const ready =
                item.requires.every((id) => steps.slice(0, index).some((s) => s.id === id)) &&
                (item.rotation == null || item.rotation === step.turn);
              return (
                <li
                  key={step.id}
                  data-rail-index={index}
                  className={`p-3 rounded-lg border flex flex-wrap items-center gap-3 transition-all ${
                    drag === index
                      ? "opacity-55 border-solar"
                      : target === index
                      ? "border-ion bg-ion/10"
                      : "bg-void/70 border-starlight/15"
                  }`}
                >
                  <span
                    className="p-1.5 rounded border border-starlight/15 text-mist cursor-grab touch-none"
                    title="Drag to reorder"
                    onPointerDown={(event) => startDrag(event, index)}
                    onPointerMove={trackDrag}
                    onPointerUp={(event) => endDrag(event, true)}
                    onPointerCancel={(event) => endDrag(event, false)}
                    onLostPointerCapture={(event) => endDrag(event, false)}
                  >
                    <GripVertical size={14} />
                  </span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-hull text-solar-light">
                    #{index + 1}
                  </span>
                  <span className="p-1 rounded bg-hull text-ion">
                    <Orbit size={14} style={{ transform: `rotate(${step.turn}deg)` }} />
                  </span>
                  <div className="flex-1 min-w-[140px]">
                    <strong className="font-heading text-sm text-starlight block">{item.name}</strong>
                    <small className={`font-mono text-[11px] ${ready ? "text-emerald" : "text-solar-light"}`}>
                      {step.turn}° · {ready ? "Aligned" : "Check prerequisites / rotation"}
                    </small>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      className="btn-airlock py-1 px-2 text-[11px]"
                      onClick={() => put(steps.map((s, i) => (i === index ? { ...s, turn: (s.turn + 90) % 360 } : s)))}
                    >
                      Rotate
                    </button>
                    <button
                      type="button"
                      className="btn-airlock py-1 px-2 text-[11px]"
                      disabled={index === 0}
                      onClick={() => move(index, index - 1)}
                    >
                      Earlier
                    </button>
                    <button
                      type="button"
                      className="btn-airlock py-1 px-2 text-[11px]"
                      disabled={index === steps.length - 1}
                      onClick={() => move(index, index + 1)}
                    >
                      Later
                    </button>
                    <button
                      type="button"
                      className="btn-airlock py-1 px-2 text-[11px] text-crimson"
                      onClick={() => put(steps.filter((s) => s.id !== step.id))}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="p-4 rounded-lg border border-dashed border-starlight/15 font-mono text-xs text-mist">
            Assembly rail empty. Install a module above to begin.
          </p>
        )}
      </div>
    </div>
  );
}
