import { Link } from "react-router-dom";
import { ArrowUpRight, Award, BookOpen, Feather, Radio, ShoppingBag } from "lucide-react";
import { journalDate } from "../utils/journalDate.js";

const actions = {
  mission: { Icon: BookOpen, label: "Mission cleared", tone: "text-emerald border-emerald/40 bg-emerald/15" },
  achievement: { Icon: Award, label: "Commendation unlocked", tone: "text-solar-light border-solar/40 bg-solar/15" },
  puzzle: { Icon: Radio, label: "Subspace signal solved", tone: "text-ion border-ion/40 bg-ion/15" },
  purchase: { Icon: ShoppingBag, label: "Module acquired", tone: "text-mist border-starlight/25 bg-hull" },
};

export function ProfileActivity({ activity }) {
  return (
    <section className="hud-panel p-5 sm:p-6 space-y-4" aria-labelledby="ec-activity-title">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-starlight/10 pb-3">
        <div>
          <p className="telemetry-kicker text-solar-light">
            <Feather size={14} aria-hidden="true" /> Subspace Flight Log
          </p>
          <h2 id="ec-activity-title" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
            Recent Telemetry
          </h2>
        </div>
        <p className="font-mono text-[11px] text-mist">Latest transmissions first</p>
      </div>

      {activity.length ? (
        <ol className="divide-y divide-starlight/10">
          {activity.map((event) => {
            const { Icon, label, tone } = actions[event.kind] ?? actions.mission;
            return (
              <li key={event.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${tone}`}>
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-mist">
                      {label}
                      {event.kind === "puzzle" && event.coins > 0 ? ` · +${event.coins} Credits` : ""}
                    </p>
                    <Link
                      to={event.href}
                      className="font-heading font-medium text-sm sm:text-base text-starlight hover:text-solar-light inline-flex items-center gap-1 no-underline truncate"
                    >
                      <span>{event.name}</span>
                      <ArrowUpRight size={13} className="shrink-0 text-mist" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <time className="font-mono text-xs text-mist shrink-0" dateTime={event.at}>
                  {journalDate(event.at)}
                </time>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="font-mono text-xs text-mist">
          Your telemetry feed will populate as you decode sectors and unlock equipment.
        </p>
      )}
    </section>
  );
}
