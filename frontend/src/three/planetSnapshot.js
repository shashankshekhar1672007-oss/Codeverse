import * as THREE from "three";
import {
  createAtmosphereHaloMaterial,
  createAtmosphereMaterial,
  getPlanetTextures,
  getRingTexture,
} from "./planetTextures.js";

const snapshotCache = new Map();
const listeners = new Set();
let batchRunning = false;

function notify() {
  for (const fn of listeners) fn();
}

export function subscribeSnapshots(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Render static 3D Three.js snapshots across small frame-yielded batches so the
 * initial page paint stays responsive while textures are generated.
 */
export function ensurePlanetSnapshots(planets) {
  const missing = planets.filter((planet) => planet && !snapshotCache.has(planet.id));
  if (missing.length === 0 || batchRunning) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
  } catch {
    return;
  }

  batchRunning = true;
  const width = 440;
  const height = 280;
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
  camera.position.set(0, 0.15, 7.6);
  camera.lookAt(0, 0, 0);

  const sphereGeo = new THREE.SphereGeometry(1.55, 48, 36);
  const limbGeo = new THREE.SphereGeometry(1.56, 36, 28);
  const haloGeo = new THREE.SphereGeometry(1.88, 36, 28);

  let index = 0;

  function renderOne(planet) {
    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0x64748b, 0.55));

    const sun = new THREE.DirectionalLight(0xfffbeb, 2.5);
    sun.position.set(7, 4, 5);
    scene.add(sun);

    const rim = new THREE.DirectionalLight(new THREE.Color(planet.visual.atmosphere || "#38bdf8"), 0.85);
    rim.position.set(-7, -2, -4);
    scene.add(rim);

    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = planet.visual.tilt || 0.25;
    scene.add(tiltGroup);

    const { map, bumpMap } = getPlanetTextures(planet, false);
    const sphereMat = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.05,
      roughness: 0.72,
      metalness: 0.08,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.rotation.y = (planet.order || 1) * 0.75;
    tiltGroup.add(sphere);

    const limbMat = createAtmosphereMaterial(planet.visual.atmosphere, 0.42);
    tiltGroup.add(new THREE.Mesh(limbGeo, limbMat));

    const haloMat = createAtmosphereHaloMaterial(planet.visual.atmosphere, 1.15);
    tiltGroup.add(new THREE.Mesh(haloGeo, haloMat));

    let ringGeo = null;
    let ringMat = null;
    if (planet.visual.hasRings) {
      ringGeo = new THREE.RingGeometry(2.05, 3.04, 72);
      const pos = ringGeo.attributes.position;
      const uv = ringGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const r = Math.sqrt(vx * vx + vy * vy);
        uv.setXY(i, (r - 2.05) / (3.04 - 2.05), 0.5);
      }
      ringMat = new THREE.MeshBasicMaterial({
        map: getRingTexture(planet.visual.ringColor),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2 - 0.16;
      tiltGroup.add(ring);
    }

    renderer.render(scene, camera);
    snapshotCache.set(planet.id, renderer.domElement.toDataURL("image/png"));

    sphereMat.dispose();
    limbMat.dispose();
    haloMat.dispose();
    ringGeo?.dispose();
    ringMat?.dispose();
  }

  function step() {
    const end = Math.min(index + 2, missing.length);
    try {
      while (index < end) {
        renderOne(missing[index]);
        index += 1;
      }
      notify();
      if (index < missing.length) {
        requestAnimationFrame(step);
        return;
      }
    } catch {
      // Fall back gracefully to radial spheres for remaining items
    }
    sphereGeo.dispose();
    limbGeo.dispose();
    haloGeo.dispose();
    renderer.dispose();
    batchRunning = false;
  }

  requestAnimationFrame(step);
}

export function getPlanetSnapshot(planetId) {
  return snapshotCache.get(planetId) || null;
}
