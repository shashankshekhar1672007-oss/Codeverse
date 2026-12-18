import { useState } from "react";
import { Gem, Orbit, Sparkles } from "lucide-react";
import { equipmentArtwork, presentCosmetic } from "../data/equipmentArtwork.js";
import { AvatarArtwork } from "./AvatarArtwork.jsx";
import { PortraitFrame } from "./PortraitFrame.jsx";

const pinIcons = {
  compass: Orbit,
  treasure: Gem,
  map: Sparkles,
};

export function EquippedPortrait({ avatar, equipment, showcase = false }) {
  const frame = presentCosmetic(equipment.frame);
  const background = presentCosmetic(equipment.background);
  const pin = presentCosmetic(equipment.pin);
  const companion = presentCosmetic(equipment.companion);

  const [failedAssets, setFailedAssets] = useState({});
  const backgroundArt = background && equipmentArtwork(background);
  const companionArt = companion && equipmentArtwork(companion);
  const usable = (asset) => asset && !failedAssets[asset];
  const fail = (asset) => setFailedAssets((prev) => ({ ...prev, [asset]: true }));

  const PinIcon = pin ? pinIcons[pin.visual] ?? Orbit : null;

  return (
    <div
      className={`relative isolate mx-auto overflow-hidden rounded-xl border border-starlight/15 bg-void p-4 sm:p-6 ${
        showcase ? "w-full max-w-md" : "max-w-sm"
      }`}
      role="group"
      aria-label={`${avatar.name} loadout`}
    >
      {usable(backgroundArt) ? (
        <>
          <img
            src={backgroundArt}
            alt={background.name}
            onError={() => fail(backgroundArt)}
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-void/90 via-void/30 to-void/40" />
        </>
      ) : (
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "radial-gradient(circle at 50% 35%, rgb(var(--c-hull-light) / 0.8), rgb(var(--c-void)) 85%)",
          }}
        />
      )}

      <div className="relative mx-auto w-[72%] max-w-[230px]">
        <PortraitFrame frame={frame} foreground={showcase}>
          <AvatarArtwork avatar={avatar} layered />
        </PortraitFrame>

        {pin && PinIcon && (
          <span
            role="img"
            aria-label={pin.name}
            title={pin.name}
            className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-void/85 border border-solar/70 text-solar-light flex items-center justify-center shadow-solar"
          >
            <PinIcon size={16} aria-hidden="true" />
          </span>
        )}
      </div>

      {companion && (
        <div
          role="img"
          aria-label={companion.name}
          title={companion.name}
          className="absolute bottom-3 right-3 z-30 w-20 h-20 rounded-xl overflow-hidden border border-ion/60 bg-void/90 shadow-ion"
        >
          {usable(companionArt) && (
            <img
              src={companionArt}
              alt={companion.name}
              onError={() => fail(companionArt)}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      )}
    </div>
  );
}
