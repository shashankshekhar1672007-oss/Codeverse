import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  createAtmosphereHaloMaterial,
  createAtmosphereMaterial,
  getCloudTexture,
  getPlanetTextures,
  getRingTexture,
} from "../three/planetTextures.js";

function computeCameraDistance(fovDeg, aspect, hasRings, showMoons) {
  const halfTan = Math.tan(((fovDeg / 2) * Math.PI) / 180);
  // Bounding radius covers planet + halo + rings + orbiting moons without ever clipping edges
  const radiusX = showMoons ? 2.45 : hasRings ? 2.22 : 1.28;
  const radiusY = hasRings ? 1.52 : 1.28;
  const zForWidth = radiusX / (halfTan * Math.max(aspect, 0.55));
  const zForHeight = radiusY / halfTan;
  return Math.max(3.6, zForWidth, zForHeight);
}

/** Single interactive 3D planet sphere rendered via Three.js with CSS radial fallback. */
export function Planet3D({
  planet,
  size = 220,
  fill = false,
  highRes = false,
  showMoons = false,
  interactive = true,
  className = "",
}) {
  const containerRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !planet) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      setFallback(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = container.clientWidth || size;
    const height = container.clientHeight || size;
    const fov = 36;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const aspect = width / Math.max(height, 1);
    const camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 60);
    let baseZ = computeCameraDistance(fov, aspect, planet.visual.hasRings, showMoons);
    camera.position.set(0, 0.1, baseZ);

    const ambient = new THREE.AmbientLight(0x475569, highRes ? 0.42 : 0.58);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, highRes ? 2.85 : 2.35);
    keyLight.position.set(5.2, 2.8, 3.6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(new THREE.Color(planet.visual.atmosphere), highRes ? 1.35 : 1.0);
    rimLight.position.set(-4.8, -2.0, -2.8);
    scene.add(rimLight);

    const group = new THREE.Group();
    group.rotation.z = planet.visual.tilt || 0.25;
    scene.add(group);

    const { map, bumpMap } = getPlanetTextures(planet, highRes);
    const sphereGeo = new THREE.SphereGeometry(1, highRes ? 64 : 56, highRes ? 48 : 40);
    const sphereMat = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: highRes ? 0.055 : 0.045,
      roughness: highRes ? 0.65 : 0.72,
      metalness: 0.12,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    group.add(sphere);

    let cloudGeo = null;
    let cloudMat = null;
    let clouds = null;
    if (highRes) {
      cloudGeo = new THREE.SphereGeometry(1.016, 48, 36);
      cloudMat = new THREE.MeshStandardMaterial({
        map: getCloudTexture(),
        transparent: true,
        opacity: 0.58,
        roughness: 0.9,
        depthWrite: false,
      });
      clouds = new THREE.Mesh(cloudGeo, cloudMat);
      group.add(clouds);
    }

    // Subtle front-surface atmospheric limb
    const limbGeo = new THREE.SphereGeometry(highRes ? 1.022 : 1.006, 44, 32);
    const limbMat = createAtmosphereMaterial(planet.visual.atmosphere, highRes ? 0.56 : 0.42);
    group.add(new THREE.Mesh(limbGeo, limbMat));

    // Smooth outer halo fading completely to zero before its boundary
    const haloGeo = new THREE.SphereGeometry(highRes ? 1.24 : 1.22, 44, 32);
    const haloMat = createAtmosphereHaloMaterial(planet.visual.atmosphere, highRes ? 1.25 : 1.15);
    group.add(new THREE.Mesh(haloGeo, haloMat));

    let ringGeo = null;
    let ringMat = null;
    if (planet.visual.hasRings) {
      ringGeo = new THREE.RingGeometry(1.34, 2.06, 80);
      const pos = ringGeo.attributes.position;
      const uv = ringGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const r = Math.sqrt(vx * vx + vy * vy);
        uv.setXY(i, (r - 1.34) / (2.06 - 1.34), 0.5);
      }
      ringMat = new THREE.MeshBasicMaterial({
        map: getRingTexture(planet.visual.ringColor),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.86,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2 - 0.16;
      group.add(ring);
    }

    const moons = [];
    let moonGeo = null;
    let moonMat = null;
    if (showMoons && (planet.visual.moons || 0) > 0) {
      moonGeo = new THREE.SphereGeometry(0.068, 20, 14);
      moonMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.78,
        metalness: 0.15,
      });
      const count = Math.min(2, planet.visual.moons);
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(moonGeo, moonMat);
        scene.add(mesh);
        moons.push({
          mesh,
          radius: (planet.visual.hasRings ? 2.25 : 1.55) + i * 0.28,
          speed: 0.26 + i * 0.14,
          phase: i * 2.4,
          inclination: i === 0 ? 0.24 : -0.2,
        });
      }
    }

    let dragging = false;
    let lastX = 0;
    let dragVel = 0;
    let pointerX = 0;
    let pointerY = 0;

    function onPointerDown(e) {
      if (!interactive) return;
      dragging = true;
      lastX = e.clientX;
    }
    function onPointerMove(e) {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      dragVel = dx * 0.008;
      sphere.rotation.y += dragVel;
    }
    function onPointerUp() {
      dragging = false;
    }

    const dom = renderer.domElement;
    if (interactive) {
      dom.style.cursor = "grab";
      dom.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    } else if (fill) {
      window.addEventListener("pointermove", onPointerMove);
    }

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || size;
      const h = container.clientHeight || size;
      if (w <= 0 || h <= 0) return;
      const nextAspect = w / h;
      baseZ = computeCameraDistance(fov, nextAspect, planet.visual.hasRings, showMoons);
      camera.aspect = nextAspect;
      camera.position.z = baseZ;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    let t = 0;
    let inView = true;

    function shouldAnimate() {
      return !reducedMotion && inView && !document.hidden;
    }

    function renderFrame() {
      t += 0.016;
      if (!reducedMotion && !dragging) {
        sphere.rotation.y += (planet.visual.axialSpeed || 0.0022) + dragVel;
        if (clouds) clouds.rotation.y += ((planet.visual.axialSpeed || 0.0022) * 1.45) + dragVel * 0.7;
        dragVel *= 0.92;
      }
      if (fill && !reducedMotion) {
        camera.position.x += (pointerX * 0.16 - camera.position.x) * 0.05;
        camera.position.y += (0.1 + pointerY * 0.11 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
      }
      for (const m of moons) {
        const a = t * m.speed + m.phase;
        m.mesh.position.set(
          Math.cos(a) * m.radius,
          Math.sin(a * 0.9) * (m.inclination ?? 0.22),
          Math.sin(a) * m.radius
        );
      }
      renderer.render(scene, camera);
    }

    function animate() {
      if (!shouldAnimate()) {
        rafId = 0;
        return;
      }
      renderFrame();
      rafId = requestAnimationFrame(animate);
    }

    function syncLoop() {
      if (shouldAnimate()) {
        if (!rafId) rafId = requestAnimationFrame(animate);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    const io = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          inView = Boolean(entry?.isIntersecting);
          syncLoop();
        }, { threshold: 0.01 })
      : null;
    io?.observe(container);
    document.addEventListener("visibilitychange", syncLoop);

    renderFrame();
    syncLoop();

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      document.removeEventListener("visibilitychange", syncLoop);
      ro.disconnect();
      if (interactive) {
        dom.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      } else if (fill) {
        window.removeEventListener("pointermove", onPointerMove);
      }
      sphereGeo.dispose();
      sphereMat.dispose();
      cloudGeo?.dispose();
      cloudMat?.dispose();
      limbGeo.dispose();
      limbMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      ringGeo?.dispose();
      ringMat?.dispose();
      moonGeo?.dispose();
      moonMat?.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [planet, size, fill, highRes, showMoons, interactive]);

  if (fallback) {
    const [c0, c1] = planet?.visual?.palette ?? ["#38bdf8", "#0f172a"];
    return (
      <div
        className={`rounded-full ${className}`}
        style={{
          width: fill ? "100%" : size,
          height: fill ? "100%" : size,
          background: `radial-gradient(circle at 30% 30%, ${c0}, ${c1} 72%, #05070d 100%)`,
          boxShadow: `0 0 48px -8px ${planet?.visual?.atmosphere || c0}`,
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative select-none ${fill ? "w-full h-full" : ""} ${className}`}
      style={fill ? undefined : { width: size, height: size }}
      aria-label={`3D orbital view of ${planet?.name}`}
    />
  );
}
