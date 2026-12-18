import { useState } from "react";
import { resolveEquippedBackdrop } from "../data/equipmentArtwork.js";
import { useAuth } from "../hooks/useAuth.js";

/**
 * Renders the player's currently equipped Orbital Backdrop seamlessly inside any
 * `relative overflow-hidden` surface (headers, Profile banner, Planet cards, MainLayout).
 */
export function EquippedBackdropLayer({
  fallbackSrc = null,
  imageClassName = "opacity-40",
  overlayStyle = "linear-gradient(95deg, rgba(5,7,13,0.92) 0%, rgba(5,7,13,0.68) 55%, rgba(5,7,13,0.35) 100%)",
}) {
  const { user } = useAuth();
  const [failedSrc, setFailedSrc] = useState(null);

  const equipped = resolveEquippedBackdrop(user);
  const src = equipped?.asset || fallbackSrc;
  const alt = equipped?.name || "";

  if (!src || failedSrc === src) return null;

  return (
    <>
      <img
        src={src}
        alt={alt}
        onError={() => setFailedSrc(src)}
        className={`pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover ${imageClassName}`}
      />
      {overlayStyle && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: overlayStyle }}
        />
      )}
    </>
  );
}
