import { useEffect, useRef, useState } from "react";
import { Check, Cpu, Frame, Lock, Orbit, ShoppingBag, Sparkles } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import CoinDisplay from "../components/CoinDisplay.jsx";
import { EquippedBackdropLayer } from "../components/EquippedBackdropLayer.jsx";
import { GamePopup } from "../components/GamePopup.jsx";
import { ShopArtwork } from "../components/ShopArtwork.jsx";
import { ShopItem } from "../components/ShopItem.jsx";
import { resolveAvatar } from "../data/avatars.js";
import { presentCosmetic } from "../data/equipmentArtwork.js";
import { useAuth } from "../hooks/useAuth.js";
import { equipAvatarItem, getProfile, getShopItems, purchaseItem } from "../services/gameService.js";
import { soundFx } from "../utils/soundFx.js";

const categories = [
  { id: "frame", label: "Visor Frames", Icon: Frame },
  { id: "background", label: "Orbital Backdrops", Icon: Orbit },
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
  const [unlockedItem, setUnlockedItem] = useState(null);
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
  const inventory = new Set((user?.inventory ?? []).map((entry) => String(entry?._id ?? entry?.id ?? entry)));
  const isOwned = (item) => Boolean(item && (inventory.has(item.id) || item.owned));
  const balance = user?.coins ?? 0;
  const portrait = resolveAvatar(user?.avatar)?.src;
  const owned = isOwned(rawSelected);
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
      setCatalogue((prev) =>
        prev ? prev.map((entry) => (entry.id === selected.id ? { ...entry, owned: true } : entry)) : prev
      );
      setUnlockedItem(selected);
      soundFx.coin();
      setNotice(`${selected.name} unlocked and added to your Gear Locker.`);
    } catch (error) {
      setPurchaseError(error.message || "Transaction could not be completed.");
      if (["ITEM_ALREADY_OWNED", "INSUFFICIENT_COINS", "BALANCE_CHANGED"].includes(error.code)) {
        const [updated, refreshedItems] = await Promise.all([
          getProfile().catch(() => null),
          getShopItems().catch(() => null),
        ]);
        if (localStorage.getItem("codeverse_token") === token) {
          if (updated) updateProfile.current(updated);
          if (refreshedItems) setCatalogue(refreshedItems);
        }
      }
    } finally {
      purchaseLock.current = false;
      setBuying(false);
    }
  }

  return (
    <section className="space-y-6">
      <GamePopup
        open={Boolean(unlockedItem)}
        onClose={() => setUnlockedItem(null)}
        accent="solar"
        ariaLabel="Item unlocked"
      >
        {unlockedItem && (
          <div className="text-center space-y-4">
            <p className="telemetry-kicker text-solar-light justify-center">
              <Sparkles size={14} aria-hidden="true" /> Item Unlocked
            </p>
            <h2 className="display-title text-3xl font-bold text-starlight">{unlockedItem.name}</h2>
            <div className="max-w-[260px] mx-auto">
              <ShopArtwork item={unlockedItem} portrait={portrait} />
            </div>
            <p className="text-xs text-mist">Added to your Gear Locker.</p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <button
                type="button"
                className="btn-solar py-2 px-5 text-xs"
                disabled={equipping}
                onClick={async () => {
                  const target = unlockedItem;
                  setUnlockedItem(null);
                  if (target && user?.avatar?.equipped?.[target.slot] !== target.id) {
                    setEquipping(true);
                    try {
                      const updated = await equipAvatarItem(target.slot, target.id);
                      if (localStorage.getItem("codeverse_token") === token) {
                        updateProfile.current(updated);
                        setNotice(`${target.name} equipped on your explorer.`);
                      }
                    } catch (err) {
                      setPurchaseError(err.message || "Could not equip item.");
                    } finally {
                      setEquipping(false);
                    }
                  }
                }}
              >
                <Check size={14} aria-hidden="true" />
                <span>Equip Now</span>
              </button>
              <button type="button" className="btn-airlock py-2 px-4 text-xs" onClick={() => setUnlockedItem(null)}>
                Done
              </button>
            </div>
          </div>
        )}
      </GamePopup>

      <header className="hud-panel relative overflow-hidden p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <EquippedBackdropLayer imageClassName="opacity-35" />
        <div className="relative z-10">
          <p className="telemetry-kicker text-solar-light">
            <ShoppingBag size={14} aria-hidden="true" /> Cosmetics
          </p>
          <h1 className="display-title text-3xl sm:text-5xl font-bold text-starlight mt-1">
            Gear Shop
          </h1>
          <p className="text-sm text-mist mt-1">
            Unlock visor frames, backdrops, and drones with Star Credits. Badges are earned by solving missions.
          </p>
        </div>
        <div className="relative z-10 px-4 py-2.5 rounded-lg bg-void/80 border border-solar/35">
          <p className="font-mono text-[10px] uppercase tracking-widest text-mist">Credit Balance</p>
          <CoinDisplay coins={balance} size={20} className="mt-0.5 text-base" />
        </div>
      </header>

      {loadError ? (
        <div className="hud-panel p-5 space-y-3">
          <p role="alert" className="text-sm text-crimson">
            {loadError}
          </p>
          <button type="button" className="btn-airlock text-xs" onClick={() => setReload((v) => v + 1)}>
            Retry
          </button>
        </div>
      ) : !catalogue ? (
        <p className="hud-panel p-5 text-sm text-mist" role="status">
          Loading Gear Shop catalogue...
        </p>
      ) : null}

      {catalogue && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Gear Shop categories" className="flex flex-wrap gap-2">
              {categories.map((entry) => {
                const slotCount = catalogue.filter((item) => item.slot === entry.id).length;
                return (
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
                    <span className="font-mono text-[10px] opacity-75">({slotCount})</span>
                  </button>
                );
              })}
            </nav>
            <span className="font-mono text-xs text-mist">
              <strong className="text-ion">{items.filter(isOwned).length}</strong> / {items.length} owned
            </span>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <section aria-label={category.label} className="min-w-0">
              {items.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {items.map((item) => (
                    <ShopItem
                      key={item.id}
                      item={item}
                      category={category.label}
                      owned={isOwned(item)}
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
                <p className="hud-panel p-5 text-sm text-mist">
                  No items listed in this category yet.
                </p>
              )}
            </section>

            {selected && (
              <aside
                ref={preview}
                aria-label="Item preview"
                className="hud-panel p-5 space-y-4 lg:sticky lg:top-[calc(var(--navigation-height,72px)+1.5rem)]"
              >
                <div>
                  <p className="telemetry-kicker text-ion">{category.label} // Inspection</p>
                  <h2 className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-1">
                    {selected.name}
                  </h2>
                </div>

                <ShopArtwork key={selected.id} item={selected} portrait={portrait} locked={!owned} />
                {selected.perk && (
                  <p className="px-3 py-1.5 rounded-md bg-ion/10 border border-ion/35 font-mono text-xs text-ion">
                    Perk: {selected.perk}
                  </p>
                )}
                <p className="text-sm text-mist leading-relaxed">{selected.description}</p>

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
                          "Remove"
                        ) : (
                          <>
                            <Check size={15} aria-hidden="true" /> Equip
                          </>
                        )}
                      </button>
                      <Link to="/avatar" className="btn-airlock py-2 px-3 text-xs">
                        Explorers
                      </Link>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="btn-solar"
                      disabled={buying || shortfall > 0}
                      onClick={buy}
                    >
                      {!buying && <Lock size={14} aria-hidden="true" />}
                      <span>{buying ? "Processing..." : "Acquire Item"}</span>
                    </button>
                  )}
                </div>

                {!owned && shortfall > 0 && (
                  <p className="text-xs text-crimson">
                    Need {shortfall} more Star {shortfall === 1 ? "Credit" : "Credits"}.
                  </p>
                )}
                {notice && (
                  <p role="status" className="p-2.5 rounded bg-emerald/10 border border-emerald/35 text-xs text-emerald">
                    {notice}
                  </p>
                )}
                {purchaseError && (
                  <p role="alert" className="p-2.5 rounded bg-crimson/10 border border-crimson/35 text-xs text-crimson">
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
