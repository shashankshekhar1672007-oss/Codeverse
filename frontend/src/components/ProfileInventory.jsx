import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Gem, X } from "lucide-react";
import { ShopArtwork } from "./ShopArtwork.jsx";
import { COSMETIC_SLOT_LABELS, presentCosmetic } from "../data/equipmentArtwork.js";
import { journalDate } from "../utils/journalDate.js";

export function ProfileInventory({
  inventory,
  equipment,
  onToggleEquip,
  savingItemId = "",
  notice = "",
  error = "",
}) {
  const [slot, setSlot] = useState("all");
  const owned = [...(inventory.owned ?? inventory.ownedPreview ?? [])]
    .map(presentCosmetic)
    .sort((a, b) => a.slot.localeCompare(b.slot) || a.name.localeCompare(b.name));
  const slots = [...new Set(owned.map((item) => item.slot))];
  const visible = slot === "all" ? owned : owned.filter((item) => item.slot === slot);
  const purchases = new Map(inventory.recent.map((item) => [item.id, item.at]));

  return (
    <section className="hud-panel p-5 sm:p-6 h-full flex flex-col justify-between gap-5" aria-labelledby="ec-inventory-title">
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-starlight/10 pb-3">
          <div>
            <p className="telemetry-kicker text-ion">
              <Gem size={14} aria-hidden="true" /> Owned Items
            </p>
            <h2 id="ec-inventory-title" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
              Gear Locker
            </h2>
          </div>
          <Link className="font-mono text-xs text-solar-light inline-flex items-center gap-1 hover:underline" to="/shop">
            Gear Shop <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-mist">
          <p>
            <strong className="text-starlight">{inventory.count}</strong> owned ·{" "}
            <strong className="text-ion">{Object.keys(equipment).length}</strong> equipped
          </p>
          {slots.length > 1 && (
            <label className="inline-flex items-center gap-2">
              <span>Filter</span>
              <select
                className="hud-field w-auto py-1 px-2.5 text-xs font-mono"
                value={slot}
                onChange={(event) => setSlot(event.target.value)}
              >
                <option value="all">All items</option>
                {slots.map((value) => (
                  <option value={value} key={value}>
                    {COSMETIC_SLOT_LABELS[value] ?? value}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {notice && (
          <p role="status" className="p-2.5 rounded bg-emerald/10 border border-emerald/35 text-xs text-emerald">
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="p-2.5 rounded bg-crimson/10 border border-crimson/35 text-xs text-crimson">
            {error}
          </p>
        )}

        {visible.length ? (
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {visible.map((item) => {
              const equipped = equipment[item.slot]?.id === item.id;
              const at = purchases.get(item.id);
              const busy = savingItemId === item.id;
              return (
                <li
                  key={item.id}
                  className={`p-2.5 rounded-lg border bg-void/65 flex flex-col justify-between gap-2.5 ${
                    equipped ? "border-emerald/50" : "border-starlight/10"
                  }`}
                >
                  <div className="space-y-2">
                    <ShopArtwork item={item} />
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-wider text-ion truncate">
                        {item.slotLabel ?? COSMETIC_SLOT_LABELS[item.slot] ?? item.slot}
                      </p>
                      <h3 className="font-heading text-xs font-semibold text-starlight truncate">{item.name}</h3>
                      <p className={`font-mono text-[10px] flex items-center gap-1 mt-0.5 ${equipped ? "text-emerald" : "text-mist"}`}>
                        {equipped ? (
                          <>
                            <Check size={11} aria-hidden="true" /> Equipped
                          </>
                        ) : (
                          "In Locker"
                        )}
                      </p>
                      {at && (
                        <time className="block font-mono text-[10px] text-mist/70" dateTime={at}>
                          {journalDate(at)}
                        </time>
                      )}
                    </div>
                  </div>

                  {onToggleEquip && (
                    <button
                      type="button"
                      disabled={Boolean(savingItemId)}
                      onClick={() => onToggleEquip(item, equipped)}
                      className={
                        equipped
                          ? "btn-airlock w-full py-1.5 px-2.5 text-[11px] hover:text-crimson hover:border-crimson/45"
                          : "btn-solar w-full py-1.5 px-2.5 text-[11px]"
                      }
                    >
                      {busy ? (
                        "Updating..."
                      ) : equipped ? (
                        <>
                          <X size={12} aria-hidden="true" />
                          <span>Remove</span>
                        </>
                      ) : (
                        <>
                          <Check size={12} aria-hidden="true" />
                          <span>Equip</span>
                        </>
                      )}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-mist">
            {inventory.count ? "No items match this filter." : "No gear unlocked yet. Visit Gear Shop to unlock items."}
          </p>
        )}
      </div>
    </section>
  );
}
