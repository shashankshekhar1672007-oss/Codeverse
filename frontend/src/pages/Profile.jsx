import { useEffect, useRef, useState } from "react";
import { Orbit } from "lucide-react";
import { ExpeditionLedger } from "../components/ExpeditionLedger.jsx";
import { ProfileActivity } from "../components/ProfileActivity.jsx";
import { ProfileHonours } from "../components/ProfileHonours.jsx";
import { ProfileInventory } from "../components/ProfileInventory.jsx";
import { ProfileShowcase } from "../components/ProfileShowcase.jsx";
import { resolveAvatar } from "../data/avatars.js";
import { useAuth } from "../hooks/useAuth.js";
import { getProfileJournal } from "../services/gameService.js";

function wardrobeSignature(user) {
  return JSON.stringify([
    user?.avatar?.base,
    Object.entries(user?.avatar?.equipped ?? {}).sort(),
    [...(user?.inventory ?? [])].sort(),
  ]);
}

export default function Profile() {
  const { token, user, setUser } = useAuth();
  const syncUser = useRef(setUser);
  syncUser.current = setUser;
  const [journal, setJournal] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setJournal(null);
    setError("");
    getProfileJournal()
      .then((data) => {
        if (!active || localStorage.getItem("codeverse_token") !== token) return;
        setJournal(data);
        syncUser.current(data.player);
      })
      .catch((failure) => {
        if (active) setError(failure.message || "Pilot flight log could not be loaded.");
      });
    return () => {
      active = false;
    };
  }, [token, attempt]);

  useEffect(() => {
    function refreshAfterWardrobeChange(event) {
      if (
        event.key !== "codeverse_user" ||
        !event.oldValue ||
        !event.newValue ||
        localStorage.getItem("codeverse_token") !== token
      )
        return;
      try {
        const previous = JSON.parse(event.oldValue);
        const updated = JSON.parse(event.newValue);
        if (previous?._id === updated?._id && wardrobeSignature(previous) !== wardrobeSignature(updated)) {
          setAttempt((value) => value + 1);
        }
      } catch {
        // Ignore malformed storage updates
      }
    }
    window.addEventListener("storage", refreshAfterWardrobeChange);
    return () => window.removeEventListener("storage", refreshAfterWardrobeChange);
  }, [token]);

  const player = journal && (user ?? journal.player);
  const avatar = resolveAvatar(player?.avatar);
  const savedEquipment = journal?.inventory.equipped ?? [];
  const equippedIds = player?.avatar?.equipped ?? Object.fromEntries(savedEquipment.map((item) => [item.slot, item.id]));
  const equipment = Object.fromEntries(
    [...(journal?.inventory.owned ?? []), ...savedEquipment]
      .filter((item) => String(equippedIds[item.slot] ?? "") === item.id)
      .map((item) => [item.slot, item])
  );

  if (!journal) {
    return (
      <section className="hud-panel p-6 space-y-3 max-w-xl mx-auto">
        <p className="telemetry-kicker text-solar-light">
          <Orbit size={14} aria-hidden="true" /> Space Explorer Star Log
        </p>
        <h1 className="display-title text-3xl font-bold text-starlight">Telemetry Archive</h1>
        {error ? (
          <div className="space-y-3">
            <p role="alert" className="text-sm text-crimson">
              {error}
            </p>
            <button className="btn-airlock text-xs" type="button" onClick={() => setAttempt((v) => v + 1)}>
              Retry Sync
            </button>
          </div>
        ) : (
          <p role="status" className="font-mono text-xs text-mist">
            Downloading pilot chronicle from Fleet Command...
          </p>
        )}
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <ProfileShowcase player={player} avatar={avatar} equipment={equipment} title={journal.achievements.titles.at(-1)} />
      <ExpeditionLedger stats={journal.stats} expeditions={journal.expeditions} player={player} />
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <ProfileHonours achievements={journal.achievements} />
        <ProfileInventory inventory={journal.inventory} equipment={equipment} />
      </div>
      <ProfileActivity activity={journal.activity} />
    </section>
  );
}
