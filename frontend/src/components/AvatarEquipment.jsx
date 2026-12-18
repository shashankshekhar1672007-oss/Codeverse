import { useState } from "react";
import { Check, Cpu, Eye, Frame, Orbit, ShoppingBag, Sparkles, X } from "lucide-react";
import { Link } from "react-router-dom";
import { COSMETIC_SLOT_LABELS, presentCosmetic } from "../data/equipmentArtwork.js";
import { EQUIPMENT_SLOTS } from "../hooks/useAvatarItems.js";
import { ShopArtwork } from "./ShopArtwork.jsx";

const SLOT_ICONS = {
  frame: Frame,
  background: Orbit,
  pin: Sparkles,
  companion: Cpu,
};

export function AvatarEquipment({
  items,
  portrait,
  disabled = false,
  previewGear = {},
  onTogglePreview,
}) {
  const [activeSlot, setActiveSlot] = useState("all");

  const catalogue = (items.catalogue ?? []).map(presentCosmetic);
  const ownedIds = new Set((items.owned ?? []).map((item) => item.id));
  const visible = activeSlot === "all" ? catalogue : catalogue.filter((item) => item.slot === activeSlot);

  return (
    <section className="hud-panel p-5 sm:p-6 space-y-6" aria-labelledby="explorer-equipment">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-starlight/10 pb-4">
        <div>
          <p className="telemetry-kicker text-ion">Suit Telemetry</p>
          <h2 id="explorer-equipment" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
            EVA Suit Loadout
          </h2>
          <p className="text-xs text-mist mt-1">
            Equip owned visor frames, orbital backdrops, mission badges, and space drones — or preview locked gear before buying.
          </p>
        </div>
        <Link
          className="btn-airlock py-2 px-3.5 text-xs"
          to={activeSlot !== "all" ? `/shop?slot=${activeSlot}` : "/shop"}
        >
          <ShoppingBag size={14} aria-hidden="true" />
          <span>Open Gear Shop</span>
        </Link>
      </div>

      {/* 4-Slot Active Loadout Summary Bar */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {EQUIPMENT_SLOTS.map(({ id }) => {
          const equipped = presentCosmetic(items.equipped[id]);
          const previewed = presentCosmetic(previewGear[id]);
          const ownedCount = catalogue.filter((entry) => entry.slot === id && ownedIds.has(entry.id)).length;
          const Icon = SLOT_ICONS[id] ?? Sparkles;
          const isBusy = items.savingSlot === id;

          return (
            <div
              key={id}
              className={`p-3.5 rounded-lg border transition-colors ${
                equipped
                  ? "bg-emerald/[0.06] border-emerald/35"
                  : previewed
                  ? "bg-solar/[0.06] border-solar/40"
                  : "bg-void/65 border-starlight/10"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSlot(id)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-solar-light hover:text-starlight transition-colors"
                >
                  <Icon size={13} aria-hidden="true" />
                  <span>{COSMETIC_SLOT_LABELS[id] ?? id}</span>
                </button>
                <span className="font-mono text-[10px] text-mist">{ownedCount} owned</span>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 min-h-[28px]">
                <span className={`font-heading text-sm truncate ${equipped ? "text-starlight font-medium" : "text-mist"}`}>
                  {isBusy ? "Updating..." : equipped ? equipped.name : "None equipped"}
                </span>
                {equipped && (
                  <button
                    type="button"
                    disabled={disabled || Boolean(items.savingSlot)}
                    onClick={() => items.save(id, null)}
                    title={`Unequip ${equipped.name}`}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded border border-starlight/15 bg-void/80 font-mono text-[10px] text-mist hover:text-crimson hover:border-crimson/40 transition-colors shrink-0"
                  >
                    <X size={11} aria-hidden="true" />
                    <span>Unequip</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {items.loading && (
        <p role="status" className="font-mono text-xs text-mist">
          Scanning hangar gear manifest...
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

      {items.notice && (
        <p role="status" className="p-2.5 rounded-lg bg-emerald/10 border border-emerald/35 font-mono text-xs text-emerald">
          {items.notice}
        </p>
      )}
      {items.saveError && (
        <p role="alert" className="p-2.5 rounded-lg bg-crimson/10 border border-crimson/35 font-mono text-xs text-crimson">
          {items.saveError}
        </p>
      )}

      {!items.loading && !items.loadError && (
        <>
          {/* Category Filter Tabs */}
          <nav aria-label="Equipment slots" className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveSlot("all")}
              className={activeSlot === "all" ? "btn-solar py-1.5 px-3.5 text-xs" : "btn-airlock py-1.5 px-3.5 text-xs"}
            >
              All Gear ({catalogue.length})
            </button>
            {EQUIPMENT_SLOTS.map(({ id }) => {
              const Icon = SLOT_ICONS[id] ?? Sparkles;
              const isCurrent = activeSlot === id;
              const hasEquipped = Boolean(items.equipped[id]);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveSlot(id)}
                  className={isCurrent ? "btn-solar py-1.5 px-3.5 text-xs" : "btn-airlock py-1.5 px-3.5 text-xs"}
                >
                  <Icon size={13} aria-hidden="true" />
                  <span>{COSMETIC_SLOT_LABELS[id] ?? id}</span>
                  {hasEquipped && (
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full ${isCurrent ? "bg-void" : "bg-emerald"}`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Visual Gear Cards Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((item) => {
              const isOwned = ownedIds.has(item.id);
              const isEquipped = items.equipped[item.slot]?.id === item.id;
              const isPreviewed = previewGear[item.slot]?.id === item.id;
              const isBusy = items.savingSlot === item.slot;

              return (
                <article
                  key={item.id}
                  className={`p-3.5 rounded-xl border flex flex-col justify-between gap-3 transition-all ${
                    isEquipped
                      ? "bg-emerald/[0.06] border-emerald/55 shadow-[0_0_20px_-8px_rgba(16,185,129,0.55)]"
                      : isPreviewed
                      ? "bg-solar/[0.06] border-solar/55"
                      : "bg-void/65 border-starlight/10 hover:border-starlight/25"
                  }`}
                >
                  <div className="space-y-2.5">
                    <ShopArtwork item={item} portrait={portrait} />

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ion">
                        {item.slotLabel ?? COSMETIC_SLOT_LABELS[item.slot] ?? item.slot}
                      </span>
                      {isEquipped ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald/15 border border-emerald/40 text-emerald">
                          <Check size={11} aria-hidden="true" /> Equipped
                        </span>
                      ) : isOwned ? (
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-hull border border-starlight/15 text-starlight/80">
                          In Hangar
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-solar/10 border border-solar/35 text-solar-light">
                          {item.price} Coins
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-heading font-semibold text-sm text-starlight">{item.name}</h3>
                      <p className="text-xs text-mist mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-starlight/10">
                    {isOwned ? (
                      <button
                        type="button"
                        disabled={disabled || isBusy}
                        onClick={() => {
                          if (isPreviewed && onTogglePreview) onTogglePreview(item);
                          items.save(item.slot, isEquipped ? null : item.id);
                        }}
                        className={isEquipped ? "btn-airlock w-full py-1.5 text-xs" : "btn-solar w-full py-1.5 text-xs"}
                      >
                        {isBusy ? "Saving..." : isEquipped ? "Unequip" : "Equip"}
                      </button>
                    ) : (
                      <>
                        {onTogglePreview && (
                          <button
                            type="button"
                            onClick={() => onTogglePreview(item)}
                            className={isPreviewed ? "btn-solar flex-1 py-1.5 text-xs" : "btn-airlock flex-1 py-1.5 text-xs"}
                          >
                            <Eye size={13} aria-hidden="true" />
                            <span>{isPreviewed ? "Previewing" : "Preview"}</span>
                          </button>
                        )}
                        <Link
                          to={`/shop?slot=${item.slot}`}
                          className="btn-airlock flex-1 py-1.5 text-xs text-solar-light border-solar/35 hover:border-solar/70"
                        >
                          <ShoppingBag size={12} aria-hidden="true" />
                          <span>Buy</span>
                        </Link>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
