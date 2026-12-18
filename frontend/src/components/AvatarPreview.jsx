import { useState } from "react";
import { User } from "lucide-react";
import { resolveAvatar } from "../data/avatars.js";

export default function AvatarPreview({ avatar, size = 48, className = "" }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const equipped = resolveAvatar(avatar);
  const activeSrc = equipped?.iconSrc;

  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 select-none bg-cosmos border border-solar/60 shadow-[0_0_14px_rgba(245,158,11,0.28)] ${className}`}
      style={{ width: size, height: size }}
    >
      {activeSrc && failedSrc !== activeSrc ? (
        <img
          src={activeSrc}
          alt={equipped.name}
          width={size}
          height={size}
          className="w-full h-full object-cover object-top"
          onError={() => setFailedSrc(activeSrc)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-mist">
          <User size={size * 0.52} />
        </div>
      )}
    </div>
  );
}
