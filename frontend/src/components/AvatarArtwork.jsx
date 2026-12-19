import { useState } from "react";
import { User } from "lucide-react";

export function AvatarArtwork({ avatar, layered = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const activeSrc = avatar.src;

  return (
    <span
      className={`block aspect-square overflow-hidden rounded-lg ${
        layered ? "" : "border border-starlight/15 bg-void"
      }`}
    >
      {activeSrc && failedSrc !== activeSrc ? (
        <img
          src={activeSrc}
          alt={avatar.name}
          width={260}
          height={260}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover object-top"
          onError={() => setFailedSrc(activeSrc)}
        />
      ) : (
        <span className="grid h-full place-content-center justify-items-center gap-2 p-4 text-mist">
          <User size={36} aria-hidden="true" />
          <span className="font-mono text-xs">{avatar.name}</span>
        </span>
      )}
    </span>
  );
}
