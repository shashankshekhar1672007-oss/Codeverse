import { motion } from "motion/react";
import { Lock } from "lucide-react";
import CoinDisplay from "./CoinDisplay.jsx";
import { ShopArtwork } from "./ShopArtwork.jsx";
import { presentCosmetic } from "../data/equipmentArtwork.js";

export function ShopItem({ item: rawItem, category, owned, equipped = false, selected, portrait, onSelect }) {
  const item = presentCosmetic(rawItem);
  const locked = !owned;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.16 }}
      aria-pressed={selected}
      aria-label={`Preview ${item.name}`}
      className={`hud-panel h-full min-w-0 space-y-2.5 p-3.5 text-left transition-colors ${
        selected ? "border-solar bg-hull-light/60" : equipped ? "border-emerald/45" : "hover:border-starlight/30"
      }`}
    >
      <ShopArtwork item={item} portrait={portrait} locked={locked} />
      <span className="font-mono text-[10px] uppercase tracking-widest text-ion block">{category}</span>
      <span className="block font-heading font-semibold text-base text-starlight leading-tight">
        {item.name}
      </span>
      {item.perk && (
        <span className="inline-block px-2 py-0.5 rounded bg-ion/15 border border-ion/35 font-mono text-[10px] text-ion">
          {item.perk}
        </span>
      )}
      <span className="block text-xs text-mist leading-snug line-clamp-2">{item.description}</span>
      <span className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-starlight/10">
        <CoinDisplay coins={item.price} size={15} />
        <span
          className={`inline-flex items-center gap-1 font-mono text-[11px] ${
            equipped ? "text-emerald" : owned ? "text-ion" : selected ? "text-solar-light" : "text-mist"
          }`}
        >
          {locked && <Lock size={11} aria-hidden="true" />}
          {equipped ? "Equipped" : owned ? "Owned" : selected ? "Selected" : "Locked"}
        </span>
      </span>
    </motion.button>
  );
}
