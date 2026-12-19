import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  createAtmosphereHaloMaterial,
  createAtmosphereMaterial,
  getPlanetTextures,
  getRingTexture,
} from "../three/planetTextures.js";

/**
 * Full-viewport single-context Three.js 3D planetary carousel inspired by Perihelio.
 * Centers the active planet in high detail and positions previous/next planets along the left & right flanks.
 */
export function GalaxyAtlas3D({ planets, activeIndex, onSelectIndex }) {
  const hostRef = useRef(null);
  const activeRef = useRef(activeIndex);
  activeRef.current = activeIndex;
  const selectRef = useRef(onSelectIndex);
  selectRef.current = onSelectIndex;
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !planets.length) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      setFallback(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = host.clientWidth || 1200;
    const height = host.clientHeight || 640;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.8);

    scene.add(new THREE.AmbientLight(0x64748b, 0.55));
    const sun = new THREE.DirectionalLight(0xfffbeb, 2.5);
    sun.position.set(7, 4, 5);
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0x38bdf8, 0.7);
    rim.position.set(-7, -2, -4);
    scene.add(rim);

    const disposables = [];
    const sphereGeo = new THREE.SphereGeometry(1.55, 56, 40);
    const limbGeo = new THREE.SphereGeometry(1.56, 44, 32);
    const haloGeo = new THREE.SphereGeometry(1.88, 44, 32);
    const moonGeo = new THREE.SphereGeometry(0.14, 18, 14);
    const moonMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.9 });
    const shipGeo = new THREE.OctahedronGeometry(0.11, 0);
    const shipMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.75,
      metalness: 0.65,
      roughness: 0.25,
    });
    const shipRingGeo = new THREE.TorusGeometry(0.19, 0.015, 8, 28);
    const shipRingMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
    const shipBeacon = new THREE.Group();
    shipBeacon.add(new THREE.Mesh(shipGeo, shipMat));
    const shipHalo = new THREE.Mesh(shipRingGeo, shipRingMat);
    shipHalo.rotation.x = Math.PI / 2.4;
    shipBeacon.add(shipHalo);
    scene.add(shipBeacon);
    disposables.push(sphereGeo, limbGeo, haloGeo, moonGeo, moonMat, shipGeo, shipMat, shipRingGeo, shipRingMat);

    const entries = planets.map((planet, index) => {
      const root = new THREE.Group();
      const tiltGroup = new THREE.Group();
      tiltGroup.rotation.z = planet.visual.tilt || 0.25;
      root.add(tiltGroup);

      const { map, bumpMap } = getPlanetTextures(planet);
      const mat = new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.05,
        roughness: 0.72,
        metalness: 0.08,
      });
      const sphere = new THREE.Mesh(sphereGeo, mat);
      sphere.userData.planetIndex = index;
      tiltGroup.add(sphere);

      const limbMat = createAtmosphereMaterial(planet.visual.atmosphere, 0.42);
      tiltGroup.add(new THREE.Mesh(limbGeo, limbMat));

      const haloMat = createAtmosphereHaloMaterial(planet.visual.atmosphere, 1.15);
      tiltGroup.add(new THREE.Mesh(haloGeo, haloMat));

      disposables.push(mat, limbMat, haloMat);

      if (planet.visual.hasRings) {
        const ringGeo = new THREE.RingGeometry(2.05, 3.04, 72);
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        for (let i = 0; i < pos.count; i++) {
          const vx = pos.getX(i);
          const vy = pos.getY(i);
          const r = Math.sqrt(vx * vx + vy * vy);
          uv.setXY(i, (r - 2.05) / (3.04 - 2.05), 0.5);
        }
        const ringMat = new THREE.MeshBasicMaterial({
          map: getRingTexture(planet.visual.ringColor),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.88,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2 - 0.14;
        tiltGroup.add(ring);
        disposables.push(ringGeo, ringMat);
      }

      const moons = [];
      const moonCount = Math.min(2, planet.visual.moons || 1);
      for (let m = 0; m < moonCount; m++) {
        const moon = new THREE.Mesh(moonGeo, moonMat);
        root.add(moon);
        moons.push({
          mesh: moon,
          radius: (planet.visual.hasRings ? 3.25 : 2.35) + m * 0.55,
          speed: 0.35 + m * 0.22,
          phase: index * 1.4 + m * 2.5,
        });
      }

      scene.add(root);
      return {
        planet,
        root,
        sphere,
        moons,
        currentX: 0,
        currentZ: -10,
        currentScale: 0.01,
      };
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerX = 0;
    let pointerY = 0;
    let dragging = false;
    let lastX = 0;
    let movedDist = 0;
    let spinVel = 0;

    function onPointerDown(e) {
      dragging = true;
      lastX = e.clientX;
      movedDist = 0;
    }

    function onPointerMove(e) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        movedDist += Math.abs(dx);
        spinVel = dx * 0.0065;
        entries[activeRef.current].sphere.rotation.y += spinVel;
      }
    }

    function onPointerUp(e) {
      if (!dragging) return;
      dragging = false;
      if (movedDist < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitSpheres);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.planetIndex;
          if (typeof hitIdx === "number" && hitIdx !== activeRef.current) {
            selectRef.current?.(hitIdx);
          }
        }
      }
    }

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const ro = new ResizeObserver(() => {
      const w = host.clientWidth || 1200;
      const h = host.clientHeight || 640;
      camera.aspect = w / h;
      camera.position.z = w < 760 ? 9.4 : 7.8;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(host);

    const hitSpheres = entries.map((entry) => entry.sphere);
    const count = entries.length;
    let rafId = 0;
    let clock = 0;
    let inView = true;

    function shouldAnimate() {
      return !reducedMotion && inView && !document.hidden;
    }

    function circularDelta(idx, center) {
      let d = idx - center;
      if (d > count / 2) d -= count;
      if (d < -count / 2) d += count;
      return d;
    }

    function renderFrame() {
      clock += 0.016;
      const center = activeRef.current;
      const isNarrow = (host.clientWidth || 1200) < 760;
      const flankX = isNarrow ? 3.55 : 5.65;

      const targetCamX = reducedMotion ? 0 : pointerX * 0.25;
      const targetCamY = reducedMotion ? 0.15 : 0.15 + pointerY * 0.16;
      camera.position.x += (targetCamX - camera.position.x) * 0.06;
      camera.position.y += (targetCamY - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);

      for (let i = 0; i < count; i++) {
        const entry = entries[i];
        const delta = circularDelta(i, center);
        const visible = Math.abs(delta) <= 1;

        let targetX = delta * flankX;
        let targetZ = delta === 0 ? 0.35 : -3.8;
        let targetScale = delta === 0 ? (isNarrow ? 0.98 : 1.18) : 0.68;

        if (!visible) {
          targetX = delta > 0 ? flankX * 2.2 : -flankX * 2.2;
          targetZ = -12;
          targetScale = 0.05;
        }

        const lerpFactor = reducedMotion ? 1 : 0.085;
        entry.currentX += (targetX - entry.currentX) * lerpFactor;
        entry.currentZ += (targetZ - entry.currentZ) * lerpFactor;
        entry.currentScale += (targetScale - entry.currentScale) * lerpFactor;

        entry.root.position.set(entry.currentX, delta === 0 ? 0.06 : 0.05, entry.currentZ);
        entry.root.scale.setScalar(entry.currentScale);
        entry.root.visible = entry.currentScale > 0.08;

        if (!reducedMotion && entry.root.visible) {
          entry.sphere.rotation.y += (entry.planet.visual.axialSpeed || 0.0022) + (delta === 0 ? spinVel : 0);
          for (const m of entry.moons) {
            const a = clock * m.speed + m.phase;
            m.mesh.position.set(Math.cos(a) * m.radius, Math.sin(a * 0.7) * 0.32, Math.sin(a) * m.radius);
            m.mesh.visible = delta === 0;
          }
        }
      }
      spinVel *= 0.92;

      const activeEntry = entries[center];
      if (activeEntry && !reducedMotion) {
        const orbitAngle = clock * 0.7;
        const orbitR = activeEntry.planet.visual.hasRings ? 3.05 : 2.55;
        const tx = activeEntry.root.position.x + Math.cos(orbitAngle) * orbitR;
        const ty = activeEntry.root.position.y + 0.62 + Math.sin(clock * 1.4) * 0.18;
        const tz = activeEntry.root.position.z + Math.sin(orbitAngle) * 1.65 + 0.55;
        shipBeacon.position.x += (tx - shipBeacon.position.x) * 0.08;
        shipBeacon.position.y += (ty - shipBeacon.position.y) * 0.08;
        shipBeacon.position.z += (tz - shipBeacon.position.z) * 0.08;
        shipBeacon.rotation.y = -orbitAngle + Math.PI / 2;
        shipHalo.rotation.z += 0.03;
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
    io?.observe(host);
    document.addEventListener("visibilitychange", syncLoop);

    renderFrame();
    syncLoop();

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      document.removeEventListener("visibilitychange", syncLoop);
      ro.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (dom.parentNode === host) host.removeChild(dom);
    };
  }, [planets]);

  if (fallback) {
    const active = planets[activeIndex];
    const [c0, c1] = active?.visual?.palette ?? ["#38bdf8", "#0f172a"];
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <div
          className="h-72 w-72 rounded-full sm:h-96 sm:w-96"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${c0}, ${c1} 72%, #05070d 100%)`,
            boxShadow: `0 0 80px -10px ${active?.visual?.atmosphere || c0}`,
          }}
        />
      </div>
    );
  }

  return <div ref={hostRef} className="h-full w-full select-none" />;
}
