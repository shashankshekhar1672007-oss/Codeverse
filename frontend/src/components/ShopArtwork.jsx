import { useState } from "react";
import { Lock } from "lucide-react";
import { equipmentArtwork, presentCosmetic } from "../data/equipmentArtwork.js";
import { PortraitFrame } from "./PortraitFrame.jsx";

export function ShopArtwork({ item: rawItem, portrait, locked = false }) {
  const item = presentCosmetic(rawItem);
  const [failedAssets, setFailedAssets] = useState({});
  const canShow = (path) => path && !failedAssets[path];
  const markFailed = (path) => setFailedAssets((prev) => ({ ...prev, [path]: true }));
  const asset = equipmentArtwork(item);
  const showDroneGreyLock = locked && item.slot === "companion";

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
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-lg object-cover object-top"
              onError={() => markFailed(portrait)}
            />
          ) : (
            <span className="block h-full w-full rounded-lg bg-hull" />
          )}
        </PortraitFrame>
      ) : (
        <>
          {canShow(asset) && (
            <img
              src={asset}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => markFailed(asset)}
              className={`${
                item.slot === "background"
                  ? "absolute inset-0 h-full w-full object-cover object-center"
                  : "h-full w-full object-cover object-center rounded-lg"
              } ${showDroneGreyLock ? "grayscale brightness-75 contrast-90" : ""}`}
            />
          )}
          {item.slot === "background" && canShow(portrait) && (
            <img
              src={portrait}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute bottom-2 right-2 h-[66%] aspect-square rounded-lg object-cover object-top border border-starlight/25 shadow-lg"
              onError={() => markFailed(portrait)}
            />
          )}
        </>
      )}

      {/* Light-grey frosted overlay & unified lock badge on locked Space Drones */}
      {showDroneGreyLock && (
        <span className="absolute inset-0 bg-slate-300/20 backdrop-blur-[1px] flex items-center justify-center">
          <span className="w-10 h-10 rounded-full bg-void/85 border border-starlight/30 text-starlight flex items-center justify-center shadow-lg">
            <Lock size={17} aria-hidden="true" />
          </span>
        </span>
      )}
    </span>
  );
}
