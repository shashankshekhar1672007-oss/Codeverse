import { Link } from "react-router-dom";
import { EQUIPMENT_SLOTS } from "../hooks/useAvatarItems.js";
import { COSMETIC_SLOT_LABELS, presentCosmetic } from "../data/equipmentArtwork.js";

export function AvatarEquipment({ items, disabled }) {
  return (
    <section className="hud-panel p-5 sm:p-6 space-y-4" aria-labelledby="explorer-equipment">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-starlight/10 pb-3">
        <div>
          <p className="telemetry-kicker text-ion">Suit Telemetry</p>
          <h2 id="explorer-equipment" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
            EVA Suit Loadout
          </h2>
          <p className="text-xs text-mist mt-1">
            Equip acquired visor frames, orbital backdrops, mission patches, and recon drones.
          </p>
        </div>
        <Link className="btn-airlock py-1.5 px-3 text-xs" to="/shop">
          Visit Orbital Outfitter
        </Link>
      </div>

      {items.loading && (
        <p role="status" className="font-mono text-xs text-mist">
          Scanning hangar inventory...
        </p>
      )}
      {items.loadError && (
        <div className="space-y-2">
          <p role="alert" className="text-sm text-crimson">
            {items.loadError}
          </p>
          <button className="btn-airlock text-xs" type="button" onClick={items.retry}>
            Retry Loadout
          </button>
        </div>
      )}

      {!items.loading && !items.loadError && (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {EQUIPMENT_SLOTS.map(({ id }) => {
            const owned = items.owned.filter((item) => item.slot === id).map(presentCosmetic);
            const equipped = presentCosmetic(items.equipped[id]);
            return (
              <div key={id} className="p-3.5 rounded-lg bg-void/65 border border-starlight/10 space-y-2">
                <label className="block space-y-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-solar-light block">
                    {COSMETIC_SLOT_LABELS[id] ?? id}
                  </span>
                  <select
                    className="hud-field py-2 text-xs font-mono"
                    value={equipped?.id ?? ""}
                    disabled={disabled || Boolean(items.savingSlot) || owned.length === 0}
                    onChange={(event) => items.save(id, event.target.value || null)}
                  >
                    <option value="">Standard Issue (None)</option>
                    {owned.map((item) => (
                      <option value={item.id} key={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
                <p className="font-mono text-[11px] text-mist">
                  {items.savingSlot === id
                    ? "Syncing..."
                    : equipped
                    ? `Active · ${owned.length} owned`
                    : `${owned.length} in hangar`}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {items.notice && (
        <p role="status" className="font-mono text-xs text-emerald">
          {items.notice}
        </p>
      )}
      {items.saveError && (
        <p role="alert" className="font-mono text-xs text-crimson">
          {items.saveError}
        </p>
      )}
    </section>
  );
}
