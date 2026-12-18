export function CodeRestoration({ data, draft, edit }) {
  const fragments = Array.from({ length: data.slots }, (_, i) => draft.fragments?.[i] || "");
  const trace = Array.from({ length: data.questions.length }, (_, i) => draft.trace?.[i] || "");
  const choose = (index, id) =>
    edit({ ...draft, fragments: fragments.map((item, i) => (index === i ? id : item)) });
  const setTrace = (index, text) =>
    edit({ ...draft, trace: trace.map((item, i) => (index === i ? text : item)) }, true);

  return (
    <div className="space-y-4">
      <p className="telemetry-kicker text-ion">Firmware Blueprint · Restore Missing Fragments</p>
      <div className="p-4 rounded-lg bg-void/90 border border-ion/30 font-mono text-xs leading-relaxed overflow-x-auto cosmic-scroll">
        {data.template.split("\n").map((line, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-mist/50 select-none w-5 text-right shrink-0">{i + 1}</span>
            <code className="text-starlight whitespace-pre-wrap">
              {line.split(/(\[\d+\])/).map((token, t) => {
                const slot = /^\[(\d+)\]$/.exec(token);
                if (!slot) return token;
                const index = Number(slot[1]) - 1;
                return (
                  <mark
                    key={t}
                    className="px-1.5 py-0.5 rounded bg-solar/25 text-solar-light border border-solar/50"
                  >
                    {data.choices.find((choice) => choice.id === fragments[index])?.label || token}
                  </mark>
                );
              })}
            </code>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {fragments.map((fragment, i) => (
          <label key={i} className="block space-y-1">
            <span className="font-mono text-xs text-mist">Fragment {i + 1}</span>
            <select
              className="hud-field py-2 text-xs font-mono"
              value={fragment}
              onChange={(event) => choose(i, event.target.value)}
            >
              <option value="">Select fragment...</option>
              {data.choices.map((choice) => (
                <option key={choice.id} value={choice.id}>
                  {choice.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <p className="telemetry-kicker text-solar-light pt-2">Telemetry Trace Questions</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {data.questions.map((question, i) => (
          <label key={question} className="block space-y-1">
            <span className="font-mono text-xs text-mist">{question}</span>
            <input
              className="hud-field py-2 text-xs font-mono"
              maxLength={80}
              value={trace[i]}
              onChange={(event) => setTrace(i, event.target.value)}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
