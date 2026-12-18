import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Users } from "lucide-react";
import { AvatarArtwork } from "../components/AvatarArtwork.jsx";
import { AvatarEquipment } from "../components/AvatarEquipment.jsx";
import { EquippedPortrait } from "../components/EquippedPortrait.jsx";
import { useAvatarItems } from "../hooks/useAvatarItems.js";
import { AVATARS, resolveAvatar } from "../data/avatars.js";
import { useAuth } from "../hooks/useAuth.js";
import { equipAvatar } from "../services/gameService.js";

export default function AvatarCustomizer() {
  const { user, token, setUser, profileError } = useAuth();
  const items = useAvatarItems();
  const [selectedId, setSelectedId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const equipped = resolveAvatar(user?.avatar);
  const preview = AVATARS.find((avatar) => avatar.id === selectedId) ?? equipped;
  const isEquipped = preview?.id === equipped?.id;

  async function save() {
    if (!user || !preview || saving || items.savingSlot || isEquipped) return;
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

  return (
    <section className="space-y-6">
      <header className="hud-panel hud-reticles p-5 sm:p-6">
        <p className="telemetry-kicker text-solar-light">
          <Users size={14} aria-hidden="true" /> Crew & Loadout
        </p>
        <h1 className="display-title text-3xl sm:text-5xl font-bold text-starlight mt-1">
          Space Explorer Bay
        </h1>
        <p className="text-sm text-mist mt-1 max-w-2xl">
          Choose your space explorer and equip visor frames, backdrops, badges, and companion drones.
        </p>
      </header>

      {!user && (
        <p className="hud-panel p-5 font-mono text-xs text-mist" role={profileError ? "alert" : "status"}>
          {profileError
            ? "Could not synchronize explorer profile. Refresh to retry."
            : "Loading explorer telemetry..."}
        </p>
      )}

      {user && preview && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] items-start">
          <article className="hud-panel hud-reticles p-5 space-y-4">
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
                className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${
                  isEquipped
                    ? "bg-emerald/15 border-emerald/40 text-emerald"
                    : "bg-solar/15 border-solar/40 text-solar-light"
                }`}
              >
                {isEquipped ? "Active" : "Preview"}
              </span>
            </div>

            <EquippedPortrait key={preview.id} avatar={preview} equipment={items.equipped} />

            <p className="text-sm text-mist">{preview.description}</p>
            <p className="font-mono text-xs text-mist">
              Active Space Explorer: <span className="text-starlight">{equipped?.name ?? "None"}</span>
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                className="btn-solar"
                type="button"
                onClick={save}
                disabled={saving || Boolean(items.savingSlot) || isEquipped}
              >
                {saving ? "Assigning..." : isEquipped ? "Active Explorer" : "Assign Explorer"}
              </button>
              <Link to="/map" className="btn-airlock">
                Open 3D Star Map
              </Link>
            </div>

            {notice && (
              <p role="status" className="font-mono text-xs text-emerald">
                {notice}
              </p>
            )}
            {error && (
              <p role="alert" className="font-mono text-xs text-crimson">
                {error}
              </p>
            )}
          </article>

          <fieldset className="hud-panel p-5 min-w-0 space-y-4" disabled={saving}>
            <legend className="telemetry-kicker text-solar-light px-1">
              Available Space Explorers · 10 Hierarchical Tiers
            </legend>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {AVATARS.map((avatar) => {
                const selected = avatar.id === preview.id;
                const worn = avatar.id === equipped?.id;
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
                          : "border-starlight/10 hover:border-starlight/30"
                      }`}
                    >
                      <span className="relative block">
                        <AvatarArtwork avatar={avatar} />
                        <span
                          className="absolute top-2 left-2 font-mono text-[10px] px-1.5 py-0.5 rounded bg-void/85 border"
                          style={{ color: avatar.tierColor, borderColor: `${avatar.tierColor}55` }}
                        >
                          {avatar.tier}
                        </span>
                      </span>
                      <span className="block mt-2.5 font-heading font-semibold text-base text-starlight">
                        {avatar.name}
                      </span>
                      <span
                        className="block font-mono text-[11px]"
                        style={{ color: avatar.tierColor }}
                      >
                        {avatar.role}
                      </span>
                      <span className="flex min-h-5 items-center gap-2 font-mono text-[11px] text-mist mt-1">
                        {selected && <span className="text-solar-light">Selected</span>}
                        {worn && (
                          <span className="inline-flex items-center gap-1 text-emerald">
                            <Check size={12} aria-hidden="true" /> Active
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

      {user && <AvatarEquipment items={items} disabled={saving} />}
    </section>
  );
}
