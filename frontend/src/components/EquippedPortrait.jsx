import { useState } from "react";
import { Award, Cpu } from "lucide-react";
import { getLatestEarnedBadge } from "../data/cosmicAchievements.js";
import { equipmentArtwork, presentCosmetic } from "../data/equipmentArtwork.js";
import { useAuth } from "../hooks/useAuth.js";
import { AvatarArtwork } from "./AvatarArtwork.jsx";
import { PortraitFrame } from "./PortraitFrame.jsx";

export function EquippedPortrait({ avatar, equipment = {}, showcase = false }) {
  const { user } = useAuth();
  const frame = presentCosmetic(equipment.frame);
  const background = presentCosmetic(equipment.background);
  const companion = presentCosmetic(equipment.companion);
  const earnedBadge = getLatestEarnedBadge(user);

  const [failedAssets, setFailedAssets] = useState({});
  const backgroundArt = background && equipmentArtwork(background);
  const companionArt = companion && equipmentArtwork(companion);
  const usable = (asset) => asset && !failedAssets[asset];
  const fail = (asset) => setFailedAssets((prev) => ({ ...prev, [asset]: true }));

  return (
    <div
      className={`relative isolate mx-auto w-full overflow-hidden rounded-xl border border-starlight/15 bg-void flex items-center justify-center ${
        showcase
          ? "min-h-[280px] sm:min-h-[310px] px-8 py-6 sm:px-14 sm:py-8"
          : "min-h-[250px] sm:min-h-[270px] px-6 py-5 sm:px-10 sm:py-7"
      }`}
      role="group"
      aria-label={`${avatar.name} loadout`}
    >
      {usable(backgroundArt) ? (
        <>
          <img
            src={backgroundArt}
            alt={background.name}
            decoding="async"
            onError={() => fail(backgroundArt)}
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-95"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-void/75 via-void/10 to-void/25" />
        </>
      ) : (
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "radial-gradient(circle at 50% 35%, rgb(var(--c-hull-light) / 0.8), rgb(var(--c-void)) 85%)",
          }}
        />
      )}

      {/* Earned Problem Badge mounted cleanly in upper-left HUD corner */}
      {earnedBadge && (
        <div
          role="img"
          aria-label={earnedBadge.name}
          title={`Earned Badge: ${earnedBadge.name}`}
          className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded bg-void/90 border border-starlight/20 text-solar-light"
        >
          <span className="w-5 h-5 rounded bg-solar/15 flex items-center justify-center">
            <Award size={13} aria-hidden="true" />
          </span>
          <span className="font-mono text-[10px] tracking-wide text-starlight max-w-[125px] truncate">
            {earnedBadge.name}
          </span>
        </div>
      )}

      <div
        className={`relative mx-auto ${
          showcase ? "w-[52%] max-w-[210px]" : "w-[56%] max-w-[200px]"
        }`}
      >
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
          className={`absolute bottom-3 right-3 z-30 rounded-lg overflow-hidden border border-starlight/25 bg-void/90 flex items-center justify-center ${
            showcase ? "w-20 h-20 sm:w-24 sm:h-24" : "w-20 h-20"
          }`}
        >
          {usable(companionArt) ? (
            <img
              src={companionArt}
              alt={companion.name}
              decoding="async"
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
