import { useEffect, useRef, useState } from "react";
import { Orbit } from "lucide-react";
import { DailyChallengeBanner } from "../components/DailyChallengeBanner.jsx";
import { ExpeditionLedger } from "../components/ExpeditionLedger.jsx";
import { PlanetSectorsGrid } from "../components/PlanetSectorsGrid.jsx";
import { ProfileActivity } from "../components/ProfileActivity.jsx";
import { ProfileHonours } from "../components/ProfileHonours.jsx";
import { ProfileInventory } from "../components/ProfileInventory.jsx";
import { ProfileShowcase } from "../components/ProfileShowcase.jsx";
import { ProfileSettingsSection } from "../components/ProfileSettingsSection.jsx";
import { resolveAvatar } from "../data/avatars.js";
import { useAuth } from "../hooks/useAuth.js";
import { equipAvatarItem, getProfileJournal } from "../services/gameService.js";

function wardrobeSignature(user) {
  return JSON.stringify([
    user?.avatar?.base,
    Object.entries(user?.avatar?.equipped ?? {}).sort(),
    [...(user?.inventory ?? [])].sort(),
  ]);
}

const journalCache = new Map();

export default function Profile() {
  const { token, user, setUser } = useAuth();
  const syncUser = useRef(setUser);
  syncUser.current = setUser;
  const cacheKey = `${token || ""}:${user?._id || ""}`;
  const [journal, setJournal] = useState(() => journalCache.get(cacheKey) ?? null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [equippingItemId, setEquippingItemId] = useState("");
  const [gearNotice, setGearNotice] = useState("");
  const [gearError, setGearError] = useState("");

  useEffect(() => {
    let active = true;
    const cached = journalCache.get(cacheKey) ?? null;
    setJournal(cached);
    setError("");
    getProfileJournal()
      .then((data) => {
        if (!active || localStorage.getItem("codeverse_token") !== token) return;
        journalCache.set(cacheKey, data);
        setJournal(data);
        syncUser.current(data.player);
      })
      .catch((failure) => {
        if (active && !cached) setError(failure.message || "Could not load your profile.");
      });
    return () => {
      active = false;
    };
  }, [token, cacheKey, attempt]);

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

  const player = journal && (journal.player ?? user);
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
          <Orbit size={14} aria-hidden="true" /> Explorer Profile
        </p>
        <h1 className="display-title text-3xl font-bold text-starlight">Player Profile</h1>
        {error ? (
          <div className="space-y-3">
            <p role="alert" className="text-sm text-crimson">
              {error}
            </p>
            <button className="btn-airlock text-xs" type="button" onClick={() => setAttempt((v) => v + 1)}>
              Retry
            </button>
          </div>
        ) : (
          <p role="status" className="text-sm text-mist">
            Loading your profile...
          </p>
        )}
      </section>
    );
  }

  async function handleToggleEquip(item, currentlyEquipped) {
    if (!item || equippingItemId) return;
    setEquippingItemId(item.id);
    setGearNotice("");
    setGearError("");
    try {
      const updatedPlayer = await equipAvatarItem(item.slot, currentlyEquipped ? null : item.id);
      if (localStorage.getItem("codeverse_token") !== token) return;
      syncUser.current(updatedPlayer);
      setJournal((prev) => {
        if (!prev) return prev;
        const ownedList = prev.inventory?.owned ?? [];
        const eqMap = updatedPlayer?.avatar?.equipped ?? {};
        const nextEquipped = Object.entries(eqMap).flatMap(([slot, id]) => {
          const match = ownedList.find((entry) => entry.id === String(id) && entry.slot === slot);
          return match ? [match] : [];
        });
        const nextJournal = {
          ...prev,
          player: updatedPlayer,
          inventory: { ...prev.inventory, equipped: nextEquipped },
        };
        journalCache.set(cacheKey, nextJournal);
        return nextJournal;
      });
      setGearNotice(
        currentlyEquipped ? `${item.name} removed from your explorer.` : `${item.name} equipped on your explorer.`
      );
    } catch (failure) {
      setGearError(failure.message || "Could not update equipped gear.");
    } finally {
      setEquippingItemId("");
    }
  }

  return (
    <section className="space-y-8">
      <ProfileShowcase player={player} avatar={avatar} equipment={equipment} title={journal.achievements.titles.at(-1)} />
      <DailyChallengeBanner />
      <ExpeditionLedger stats={journal.stats} player={player} />
      <div className="grid lg:grid-cols-2 gap-6 items-stretch">
        <ProfileHonours achievements={journal.achievements} />
        <ProfileInventory
          inventory={journal.inventory}
          equipment={equipment}
          onToggleEquip={handleToggleEquip}
          savingItemId={equippingItemId}
          notice={gearNotice}
          error={gearError}
        />
      </div>
      <PlanetSectorsGrid expeditions={journal.expeditions} />
      <ProfileActivity activity={journal.activity} />
      <ProfileSettingsSection player={player} />
    </section>
  );
}
