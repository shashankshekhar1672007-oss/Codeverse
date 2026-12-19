import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Lock, ShoppingBag, Sparkles, Users } from "lucide-react";
import { AvatarArtwork } from "../components/AvatarArtwork.jsx";
import CoinDisplay from "../components/CoinDisplay.jsx";
import { EquippedBackdropLayer } from "../components/EquippedBackdropLayer.jsx";
import { EquippedPortrait } from "../components/EquippedPortrait.jsx";
import { GamePopup } from "../components/GamePopup.jsx";
import { AVATARS, isAvatarUnlocked, resolveAvatar } from "../data/avatars.js";
import { COSMETIC_SLOT_LABELS, presentCosmetic } from "../data/equipmentArtwork.js";
import { getLatestEarnedBadge } from "../data/cosmicAchievements.js";
import { EQUIPMENT_SLOTS, useAvatarItems } from "../hooks/useAvatarItems.js";
import { useAuth } from "../hooks/useAuth.js";
import { equipAvatar, unlockExplorer } from "../services/gameService.js";
import { soundFx } from "../utils/soundFx.js";

export default function AvatarCustomizer() {
  const { user, token, setUser, profileError } = useAuth();
  const items = useAvatarItems();
  const [selectedId, setSelectedId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [unlockedExplorer, setUnlockedExplorer] = useState(null);

  const equipped = resolveAvatar(user?.avatar);
  const preview = AVATARS.find((avatar) => avatar.id === selectedId) ?? equipped;
  const isEquipped = preview?.id === equipped?.id;
  const isPreviewUnlocked = isAvatarUnlocked(preview, user);
  const previewPrice = preview?.price ?? 0;
  const coins = user?.coins ?? 0;
  const shortfall = previewPrice - coins;
  const unlockedCount = AVATARS.filter((avatar) => isAvatarUnlocked(avatar, user)).length;
  const earnedBadge = getLatestEarnedBadge(user);

  async function assign() {
    if (!user || !preview || saving || isEquipped || !isPreviewUnlocked) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const updated = await equipAvatar(preview.id);
      if (localStorage.getItem("codeverse_token") !== token) return;
      setUser(updated);
      setNotice(`${preview.name} assigned as active Space Explorer.`);
    } catch (failure) {
      setError(failure.message || "Could not update explorer assignment.");
    } finally {
      setSaving(false);
    }
  }

  async function unlock() {
    if (!user || !preview || saving || isPreviewUnlocked || shortfall > 0) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const updated = await unlockExplorer(preview.id);
      if (localStorage.getItem("codeverse_token") !== token) return;
      setUser(updated);
      setUnlockedExplorer(preview);
      soundFx.fanfare();
      setNotice(`${preview.name} unlocked and set as active explorer.`);
    } catch (failure) {
      setError(failure.message || "Could not unlock this explorer.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-6">
      <GamePopup
        open={Boolean(unlockedExplorer)}
        onClose={() => setUnlockedExplorer(null)}
        accent="solar"
        ariaLabel="Explorer unlocked"
      >
        {unlockedExplorer && (
          <div className="text-center space-y-4">
            <p className="telemetry-kicker text-solar-light justify-center">
              <Sparkles size={14} aria-hidden="true" /> Explorer Unlocked
            </p>
            <div>
              <h2 className="display-title text-3xl font-bold text-starlight">{unlockedExplorer.name}</h2>
              <p className="font-mono text-xs mt-0.5" style={{ color: unlockedExplorer.tierColor }}>
                {unlockedExplorer.callsign} · {unlockedExplorer.tier} · {unlockedExplorer.role}
              </p>
            </div>
            <div className="w-44 mx-auto">
              <AvatarArtwork avatar={unlockedExplorer} />
            </div>
            <p className="text-xs text-mist">Set as your active space explorer.</p>
            <button type="button" className="btn-solar px-6 py-2 text-xs" onClick={() => setUnlockedExplorer(null)}>
              Continue
            </button>
          </div>
        )}
      </GamePopup>

      <header className="hud-panel relative overflow-hidden p-5 sm:p-6 flex flex-wrap items-end justify-between gap-4">
        <EquippedBackdropLayer imageClassName="opacity-35" />
        <div className="relative z-10">
          <p className="telemetry-kicker text-solar-light">
            <Users size={14} aria-hidden="true" /> Crew
          </p>
          <h1 className="display-title text-3xl sm:text-5xl font-bold text-starlight mt-1">
            Explorers
          </h1>
          <p className="text-sm text-mist mt-1 max-w-xl">
            Two starter explorers are open. Unlock higher tiers with Star Credits.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <span className="px-3 py-1.5 rounded-full bg-void/75 border border-starlight/10 font-mono text-xs text-mist">
            Unlocked: <strong className="text-ion">{unlockedCount}</strong> / {AVATARS.length}
          </span>
          {user && (
            <div className="px-3.5 py-1.5 rounded-lg bg-void/80 border border-solar/35">
              <CoinDisplay coins={coins} size={16} className="text-sm" />
            </div>
          )}
        </div>
      </header>

      {!user && (
        <p className="hud-panel p-5 text-sm text-mist" role={profileError ? "alert" : "status"}>
          {profileError
            ? "Could not synchronize explorer profile. Refresh to retry."
            : "Loading explorer telemetry..."}
        </p>
      )}

      {user && preview && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)] items-start">
          <article className="hud-panel p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ion">
                  {preview.callsign} · {preview.role}
                </p>
                <h2 className="display-title text-2xl sm:text-3xl font-bold text-starlight">
                  {preview.name}
                </h2>
              </div>
              <span
                className={`inline-flex items-center gap-1 font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${
                  isEquipped
                    ? "bg-emerald/15 border-emerald/40 text-emerald"
                    : isPreviewUnlocked
                    ? "bg-ion/15 border-ion/40 text-ion"
                    : "bg-solar/15 border-solar/40 text-solar-light"
                }`}
              >
                {!isPreviewUnlocked && <Lock size={11} aria-hidden="true" />}
                {isEquipped ? "Active" : isPreviewUnlocked ? "Unlocked" : `${previewPrice} Coins`}
              </span>
            </div>

            <EquippedPortrait key={preview.id} avatar={preview} equipment={items.equipped} />

            <p className="text-sm text-mist">{preview.description}</p>

            {/* Equipped gear + Earned Problem Badge readout */}
            <dl className="grid grid-cols-2 gap-2 pt-2 border-t border-starlight/10 font-mono text-[11px]">
              {EQUIPMENT_SLOTS.map(({ id }) => {
                const slotItem = presentCosmetic(items.equipped[id]);
                return (
                  <div key={id} className="p-2 rounded bg-void/65 border border-starlight/10 min-w-0">
                    <dt className="text-[10px] uppercase tracking-wider text-mist truncate">
                      {COSMETIC_SLOT_LABELS[id] ?? id}
                    </dt>
                    <dd className={`truncate mt-0.5 ${slotItem ? "text-starlight" : "text-mist/60"}`}>
                      {slotItem ? slotItem.name : "None"}
                    </dd>
                  </div>
                );
              })}
              <div className="p-2 rounded bg-void/65 border border-starlight/10 min-w-0">
                <dt className="text-[10px] uppercase tracking-wider text-mist truncate">
                  Mission Badge
                </dt>
                <dd className={`truncate mt-0.5 ${earnedBadge ? "text-solar-light" : "text-mist/60"}`}>
                  {earnedBadge ? earnedBadge.name : "Solve missions"}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {isPreviewUnlocked ? (
                <button
                  className="btn-solar"
                  type="button"
                  onClick={assign}
                  disabled={saving || isEquipped}
                >
                  {saving ? "Assigning..." : isEquipped ? "Active Explorer" : "Assign Explorer"}
                </button>
              ) : (
                <button
                  className="btn-solar"
                  type="button"
                  onClick={unlock}
                  disabled={saving || shortfall > 0}
                >
                  <Lock size={14} aria-hidden="true" />
                  <span>{saving ? "Unlocking..." : `Unlock · ${previewPrice} Coins`}</span>
                </button>
              )}
              <Link to="/shop" className="btn-airlock">
                <ShoppingBag size={14} aria-hidden="true" />
                <span>Gear Shop</span>
              </Link>
            </div>

            {!isPreviewUnlocked && shortfall > 0 && (
              <p className="text-xs text-crimson">
                Need {shortfall} more Star {shortfall === 1 ? "Credit" : "Credits"} to unlock {preview.name}.
              </p>
            )}
            {notice && (
              <p role="status" className="text-xs text-emerald">
                {notice}
              </p>
            )}
            {error && (
              <p role="alert" className="text-xs text-crimson">
                {error}
              </p>
            )}
          </article>

          <fieldset className="hud-panel p-5 min-w-0 space-y-4" disabled={saving}>
            <legend className="telemetry-kicker text-solar-light px-1">
              All Explorers
            </legend>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {AVATARS.map((avatar) => {
                const selected = avatar.id === preview.id;
                const worn = avatar.id === equipped?.id;
                const unlocked = isAvatarUnlocked(avatar, user);

                return (
                  <label key={avatar.id} className="relative block cursor-pointer">
                    <input
                      type="radio"
                      name="explorer-avatar"
                      value={avatar.id}
                      checked={selected}
                      className="peer sr-only"
                      onChange={() => {
                        setSelectedId(avatar.id);
                        setError("");
                        setNotice("");
                      }}
                    />
                    <span
                      className={`block p-3 rounded-lg border transition-all bg-void/65 ${
                        selected
                          ? "border-solar shadow-solar"
                          : unlocked
                          ? "border-starlight/15 hover:border-starlight/35"
                          : "border-starlight/10 opacity-85 hover:opacity-100 hover:border-starlight/30"
                      }`}
                    >
                      <span className="relative block overflow-hidden rounded-lg">
                        <span className={!unlocked ? "block grayscale brightness-75 contrast-90" : "block"}>
                          <AvatarArtwork avatar={avatar} />
                        </span>
                        {!unlocked && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-slate-300/20 backdrop-blur-[1px] flex items-center justify-center"
                          >
                            <span className="w-10 h-10 rounded-full bg-void/85 border border-starlight/30 text-starlight flex items-center justify-center shadow-lg">
                              <Lock size={17} aria-hidden="true" />
                            </span>
                          </span>
                        )}
                        <span
                          className="absolute top-2 left-2 font-mono text-[10px] px-1.5 py-0.5 rounded bg-void/85 border"
                          style={{ color: avatar.tierColor, borderColor: `${avatar.tierColor}55` }}
                        >
                          {avatar.tier}
                        </span>
                        {!unlocked && (
                          <span className="absolute top-2 right-2 inline-flex items-center gap-1 font-mono text-[10px] px-1.5 py-0.5 rounded bg-void/90 border border-solar/45 text-solar-light">
                            <Lock size={10} aria-hidden="true" />
                            {avatar.price}
                          </span>
                        )}
                      </span>
                      <span className="block mt-2.5 font-heading font-semibold text-base text-starlight">
                        {avatar.name}
                      </span>
                      <span className="block font-mono text-[11px]" style={{ color: avatar.tierColor }}>
                        {avatar.role}
                      </span>
                      <span className="flex min-h-5 items-center gap-2 font-mono text-[11px] text-mist mt-1">
                        {worn ? (
                          <span className="inline-flex items-center gap-1 text-emerald">
                            <Check size={12} aria-hidden="true" /> Active
                          </span>
                        ) : unlocked ? (
                          <span className={selected ? "text-solar-light" : "text-ion"}>
                            {avatar.price === 0 ? "Free" : "Unlocked"}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-solar-light">
                            <Lock size={10} aria-hidden="true" /> {avatar.price} Coins
                          </span>
                        )}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
      )}
    </section>
  );
}
