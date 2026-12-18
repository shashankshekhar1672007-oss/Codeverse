import { useState } from "react";
import { Gem, Orbit, Sparkles } from "lucide-react";
import { equipmentArtwork, presentCosmetic } from "../data/equipmentArtwork.js";
import { PortraitFrame } from "./PortraitFrame.jsx";

const pinIcons = { compass: Orbit, treasure: Gem, map: Sparkles };

export function ShopArtwork({ item: rawItem, portrait }) {
  const item = presentCosmetic(rawItem);
  const [failedAssets, setFailedAssets] = useState({});
  const canShow = (path) => path && !failedAssets[path];
  const markFailed = (path) => setFailedAssets((prev) => ({ ...prev, [path]: true }));
  const asset = equipmentArtwork(item);
  const PinIcon = pinIcons[item.visual] ?? Orbit;

  return (
    <span
      aria-hidden="true"
      className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-lg border border-starlight/10 bg-void"
    >
      {item.slot === "frame" ? (
        <PortraitFrame frame={item} className="w-[38%]">
          {canShow(portrait) ? (
            <img
              src={portrait}
              alt=""
              className="h-full w-full rounded-lg object-cover object-top"
              onError={() => markFailed(portrait)}
            />
          ) : (
            <span className="block h-full w-full rounded-lg bg-hull" />
          )}
        </PortraitFrame>
      ) : item.slot === "pin" ? (
        <span className="w-20 h-20 rounded-full bg-hull border-2 border-solar/70 flex items-center justify-center text-solar-light shadow-solar">
          <PinIcon size={34} />
        </span>
      ) : (
        <>
          {canShow(asset) && (
            <img
              src={asset}
              alt=""
              onError={() => markFailed(asset)}
              className={
                item.slot === "background"
                  ? "absolute inset-0 h-full w-full object-cover"
                  : "h-[82%] w-[82%] object-contain rounded-lg"
              }
            />
          )}
          {item.slot === "background" && canShow(portrait) && (
            <img
              src={portrait}
              alt=""
              className="absolute bottom-2 right-2 h-[66%] aspect-square rounded-lg object-cover object-top border border-starlight/25 shadow-lg"
              onError={() => markFailed(portrait)}
            />
          )}
        </>
      )}
    </span>
  );
}
