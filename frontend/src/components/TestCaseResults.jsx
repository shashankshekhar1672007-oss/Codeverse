import { CheckCircle2, XCircle } from "lucide-react";

// Never display hidden test inputs/outputs.
export default function TestCaseResults({ results = [] }) {
  if (!results.length) return null;
  return (
    <ul className="list-none p-0 grid sm:grid-cols-2 gap-2">
      {results.map((r, index) => {
        const ok = r.verdict === "Accepted";
        return (
          <li
            key={index}
            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-md border font-mono text-xs ${
              ok
                ? "bg-emerald/10 border-emerald/30 text-emerald"
                : "bg-crimson/10 border-crimson/35 text-crimson"
            }`}
          >
            <span className="flex items-center gap-2">
              {ok ? <CheckCircle2 size={14} aria-hidden="true" /> : <XCircle size={14} aria-hidden="true" />}
              <span>
                {r.hidden ? "Hidden" : "Sample"} #{index + 1}: {r.verdict}
              </span>
            </span>
            {!r.hidden && r.time != null && (
              <span className="text-[11px] text-mist">
                {r.time}s · {r.memory ?? "—"} KB
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
