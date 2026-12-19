import { useEffect, useRef } from "react";

/** Subtle animated deep-space starfield canvas fixed behind the cosmic UI. */
export function SpaceBackground({ density = 85, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FRAME_MS = 42;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let stars = [];
    let lastDraw = 0;

    function init() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.4,
        alpha: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.015 + 0.004,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random() > 0.82 ? "56, 189, 248" : Math.random() > 0.82 ? "251, 191, 36" : "241, 245, 249",
      }));
    }

    function draw(time) {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      if (!reducedMotion && time - lastDraw < FRAME_MS) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      lastDraw = time;
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(time * 0.0015 * (1 + s.speed * 40) + s.phase);
        ctx.fillStyle = `rgba(${s.tint}, ${(s.alpha * twinkle).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    }

    function onVisibilityChange() {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!reducedMotion && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    }

    init();
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", init);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", init);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 ${className}`}
    />
  );
}
