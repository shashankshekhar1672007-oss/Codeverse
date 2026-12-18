import { useEffect, useRef, useState } from "react";
import { Check, Cpu, Frame, Orbit, ShoppingBag, Sparkles } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import CoinDisplay from "../components/CoinDisplay.jsx";
import { EquippedBackdropLayer } from "../components/EquippedBackdropLayer.jsx";
import { ShopArtwork } from "../components/ShopArtwork.jsx";
import { ShopItem } from "../components/ShopItem.jsx";
import { resolveAvatar } from "../data/avatars.js";
import { presentCosmetic } from "../data/equipmentArtwork.js";
import { useAuth } from "../hooks/useAuth.js";
import { equipAvatarItem, getProfile, getShopItems, purchaseItem } from "../services/gameService.js";

const categories = [
  { id: "frame", label: "Visor Frames", Icon: Frame },
  { id: "background", label: "Orbital Backdrops", Icon: Orbit },
  { id: "pin", label: "Mission Badges", Icon: Sparkles },
  { id: "companion", label: "Space Drones", Icon: Cpu },
];

export default function Shop() {
  const { user, token, setUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const slotParam = searchParams.get("slot");
  const initialCategory = categories.find((c) => c.id === slotParam) ?? categories[0];

  const [catalogue, setCatalogue] = useState(null);
  const [category, setCategory] = useState(initialCategory);
  const [selectedId, setSelectedId] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [reload, setReload] = useState(0);
  const [purchaseError, setPurchaseError] = useState("");
  const [notice, setNotice] = useState("");
  const [buying, setBuying] = useState(false);
  const [equipping, setEquipping] = useState(false);
  const purchaseLock = useRef(false);
  const preview = useRef(null);
  const updateProfile = useRef(setUser);
  updateProfile.current = setUser;

  useEffect(() => {
    const matched = categories.find((c) => c.id === slotParam);
    if (matched) setCategory(matched);
  }, [slotParam]);

  useEffect(() => {
    let active = true;
    setCatalogue(null);
    setLoadError("");
    Promise.all([getShopItems(), getProfile()])
      .then(([items, profile]) => {
        if (!active || localStorage.getItem("codeverse_token") !== token) return;
        updateProfile.current(profile);
        setCatalogue(items);
      })
      .catch((error) => {
        if (active) setLoadError(error.message || "Requisition catalogue unavailable.");
      });
    return () => {
      active = false;
    };
  }, [token, reload]);

  const items = catalogue?.filter((item) => item.slot === category.id) ?? [];
  const rawSelected = items.find((item) => item.id === selectedId) ?? items[0];
  const selected = presentCosmetic(rawSelected);
  const inventory = new Set(user?.inventory ?? []);
  const balance = user?.coins ?? 0;
  const portrait = resolveAvatar(user?.avatar)?.src;
  const owned = selected && inventory.has(selected.id);
  const isEquipped = Boolean(selected && user?.avatar?.equipped?.[selected.slot] === selected.id);
  const shortfall = selected ? selected.price - balance : 0;

  async function toggleEquipSelected() {
    if (!selected || !owned || equipping || buying) return;
    setEquipping(true);
    setNotice("");
    setPurchaseError("");
    try {
      const updated = await equipAvatarItem(selected.slot, isEquipped ? null : selected.id);
      if (localStorage.getItem("codeverse_token") !== token) return;
      updateProfile.current(updated);
      setNotice(isEquipped ? `${selected.name} unequipped.` : `${selected.name} equipped on your explorer.`);
    } catch (error) {
      setPurchaseError(error.message || "Could not update equipped gear.");
    } finally {
      setEquipping(false);
    }
  }

  function selectItem(item) {
    setSelectedId(item.id);
    setPurchaseError("");
    setNotice("");
    if (window.matchMedia("(max-width: 1023px)").matches) preview.current?.scrollIntoView({ block: "start" });
  }

  async function buy() {
    if (!selected || owned || shortfall > 0 || purchaseLock.current) return;
    purchaseLock.current = true;
    setBuying(true);
    setNotice("");
    setPurchaseError("");
    try {
      const updated = await purchaseItem(selected.id);
      if (localStorage.getItem("codeverse_token") !== token) return;
      updateProfile.current(updated);
      setNotice(`${selected.name} acquired and stored in your hangar.`);
    } catch (error) {
      setPurchaseError(error.message || "Transaction could not be completed.");
      if (["ITEM_ALREADY_OWNED", "INSUFFICIENT_COINS", "BALANCE_CHANGED"].includes(error.code)) {
        const updated = await getProfile().catch(() => null);
        if (updated && localStorage.getItem("codeverse_token") === token) updateProfile.current(updated);
      }
    } finally {
      purchaseLock.current = false;
      setBuying(false);
    }
  }

  return (
    <section className="space-y-6">
      <header className="hud-panel relative overflow-hidden p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <EquippedBackdropLayer imageClassName="opacity-35" />
        <div className="relative z-10">
          <p className="telemetry-kicker text-solar-light">
            <ShoppingBag size={14} aria-hidden="true" /> Orbital Requisition Bay
          </p>
          <h1 className="display-title text-3xl sm:text-5xl font-bold text-starlight mt-1">
            Orbital Outfitter
          </h1>
          <p className="text-sm text-mist mt-1">
            Acquire visor frames, orbital backdrops, mission badges, and space drones using Star Credits.
          </p>
        </div>
        <div className="relative z-10 px-4 py-2.5 rounded-lg bg-void/80 border border-solar/35">
          <p className="font-mono text-[10px] uppercase tracking-widest text-mist">Credit Balance</p>
          <CoinDisplay coins={balance} size={20} className="mt-0.5 text-base" />
        </div>
      </header>

      {loadError && (
        <div className="hud-panel p-5 space-y-3">
          <p role="alert" className="text-sm text-crimson">
            {loadError}
          </p>
          <button type="button" className="btn-airlock text-xs" onClick={() => setReload((v) => v + 1)}>
            Retry Requisition Feed
          </button>
        </div>
      )}

      {!catalogue && !loadError && (
        <p className="hud-panel p-5 font-mono text-xs text-mist" role="status">
          Loading Orbital Outfitter manifest...
        </p>
      )}

      {catalogue && (
        <>
          <nav aria-label="Outfitter categories" className="flex flex-wrap gap-2">
            {categories.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={category.id === entry.id}
                disabled={buying}
                className={category.id === entry.id ? "btn-solar py-2 px-4 text-xs" : "btn-airlock py-2 px-4 text-xs"}
                onClick={() => {
                  setCategory(entry);
                  setSearchParams({ slot: entry.id }, { replace: true });
                  setSelectedId(null);
                  setNotice("");
                  setPurchaseError("");
                }}
              >
                <entry.Icon size={15} aria-hidden="true" />
                <span>{entry.label}</span>
              </button>
            ))}
          </nav>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <section aria-label={category.label} className="min-w-0">
              {items.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {items.map((item) => (
                    <ShopItem
                      key={item.id}
                      item={item}
                      category={category.label}
                      owned={inventory.has(item.id)}
                      equipped={user?.avatar?.equipped?.[item.slot] === item.id}
                      selected={item.id === selected?.id}
                      portrait={portrait}
                      onSelect={() => {
                        if (!buying) selectItem(item);
                      }}
                    />
                  ))}
                </div>
              ) : (
                <p className="hud-panel p-5 font-mono text-xs text-mist">
                  No modules listed in this bay yet.
                </p>
              )}
            </section>

            {selected && (
              <aside
                ref={preview}
                aria-label="Item preview"
                className="hud-panel hud-reticles p-5 space-y-4 lg:sticky lg:top-[calc(var(--navigation-height,72px)+1.5rem)]"
              >
                <div>
                  <p className="telemetry-kicker text-ion">{category.label} // Inspection</p>
                  <h2 className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-1">
                    {selected.name}
                  </h2>
                </div>

                <ShopArtwork key={selected.id} item={selected} portrait={portrait} />
                <p className="text-sm text-mist leading-relaxed">{selected.description}</p>
                <p className="font-mono text-[11px] text-mist">
                  Purchases transfer to your Hangar. Equip items anytime in Space Explorer Bay.
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-starlight/10">
                  <CoinDisplay coins={selected.price} size={18} />
                  {owned ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        className={isEquipped ? "btn-airlock py-2 px-4 text-xs" : "btn-solar py-2 px-4 text-xs"}
                        disabled={equipping || buying}
                        onClick={toggleEquipSelected}
                      >
                        {equipping ? (
                          "Updating..."
                        ) : isEquipped ? (
                          "Equipped · Unequip"
                        ) : (
                          <>
                            <Check size={15} aria-hidden="true" /> Equip Now
                          </>
                        )}
                      </button>
                      <Link to="/avatar" className="btn-airlock py-2 px-3 text-xs">
                        Explorer Bay
                      </Link>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="btn-solar"
                      disabled={buying || shortfall > 0}
                      onClick={buy}
                    >
                      {buying ? "Processing..." : "Acquire Item"}
                    </button>
                  )}
                </div>

                {!owned && shortfall > 0 && (
                  <p className="font-mono text-xs text-crimson">
                    Need {shortfall} more Star {shortfall === 1 ? "Credit" : "Credits"}.
                  </p>
                )}
                {notice && (
                  <p role="status" className="p-2.5 rounded bg-emerald/10 border border-emerald/35 font-mono text-xs text-emerald">
                    {notice}
                  </p>
                )}
                {purchaseError && (
                  <p role="alert" className="p-2.5 rounded bg-crimson/10 border border-crimson/35 font-mono text-xs text-crimson">
                    {purchaseError}
                  </p>
                )}
              </aside>
            )}
          </div>
        </>
      )}
    </section>
  );
}
