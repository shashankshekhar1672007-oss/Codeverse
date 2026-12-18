import { useState } from "react";
import { Cpu, Gem, Orbit, Sparkles } from "lucide-react";
import { equipmentArtwork, presentCosmetic } from "../data/equipmentArtwork.js";
import { AvatarArtwork } from "./AvatarArtwork.jsx";
import { PortraitFrame } from "./PortraitFrame.jsx";

const pinIcons = {
  compass: Orbit,
  treasure: Gem,
  map: Sparkles,
};

export function EquippedPortrait({ avatar, equipment = {}, showcase = false }) {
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
      className={`relative isolate mx-auto overflow-hidden rounded-xl border border-starlight/15 bg-void p-5 sm:p-7 ${
        showcase ? "w-full max-w-md" : "w-full"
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
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-void/90 via-void/25 to-void/45" />
        </>
      ) : (
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "radial-gradient(circle at 50% 35%, rgb(var(--c-hull-light) / 0.8), rgb(var(--c-void)) 85%)",
          }}
        />
      )}

      {/* Mission Badge mounted cleanly in upper-left HUD corner without overlapping portrait */}
      {pin && PinIcon && (
        <div
          role="img"
          aria-label={pin.name}
          title={`Mission Badge: ${pin.name}`}
          className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-void/85 backdrop-blur-sm border border-solar/60 text-solar-light shadow-solar"
        >
          <span className="w-6 h-6 rounded-full bg-solar/15 flex items-center justify-center">
            <PinIcon size={13} aria-hidden="true" />
          </span>
          <span className="font-mono text-[10px] tracking-wide text-starlight max-w-[115px] truncate">
            {pin.name}
          </span>
        </div>
      )}

      <div className="relative mx-auto w-[68%] max-w-[220px] my-1">
        <PortraitFrame frame={frame} foreground={showcase}>
          <AvatarArtwork avatar={avatar} layered />
        </PortraitFrame>
      </div>

      {/* Space Drone mounted cleanly in lower-right hover dock */}
      {companion && (
        <div
          role="img"
          aria-label={companion.name}
          title={`Space Drone: ${companion.name}`}
          className="absolute bottom-3 right-3 z-30 w-20 h-20 rounded-xl overflow-hidden border border-ion/60 bg-void/90 backdrop-blur-sm shadow-ion flex items-center justify-center"
        >
          {usable(companionArt) ? (
            <img
              src={companionArt}
              alt={companion.name}
              onError={() => fail(companionArt)}
              className="w-full h-full object-cover"
            />
          ) : (
            <Cpu size={24} className="text-ion" aria-hidden="true" />
          )}
          <span className="absolute inset-x-0 bottom-0 bg-void/85 px-1 py-0.5 text-center font-mono text-[9px] uppercase tracking-wider text-ion truncate border-t border-ion/25">
            Drone
          </span>
        </div>
      )}
    </div>
  );
}
