import * as THREE from "three";

/**
 * Builds a lightweight multi-part orbital explorer satellite:
 * gold-foil bus, brushed titanium collar, parabolic high-gain dish,
 * twin solar arrays, and aft ion thruster.
 */
export function createExplorerSatellite(disposables) {
  const track = (...items) => {
    disposables.push(...items);
    return items;
  };

  const root = new THREE.Group();

  // Shared PBR materials
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0x78350f,
    emissiveIntensity: 0.25,
    metalness: 0.85,
    roughness: 0.26,
  });
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.78,
    roughness: 0.34,
  });
  const dishMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.68,
    roughness: 0.25,
    side: THREE.DoubleSide,
  });
  const solarMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    emissive: 0x0369a1,
    emissiveIntensity: 0.42,
    metalness: 0.78,
    roughness: 0.18,
  });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const ionMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.85,
  });
  track(goldMat, titaniumMat, dishMat, solarMat, beaconMat, ionMat);

  // Octagonal Kapton-gold main bus + top/bottom titanium collars
  const busGeo = new THREE.CylinderGeometry(0.072, 0.082, 0.13, 8);
  const collarGeo = new THREE.CylinderGeometry(0.088, 0.088, 0.026, 8);
  const capGeo = new THREE.CylinderGeometry(0.052, 0.074, 0.028, 8);
  track(busGeo, collarGeo, capGeo);

  const bus = new THREE.Mesh(busGeo, goldMat);
  bus.rotation.x = Math.PI / 2;
  root.add(bus);

  const collar = new THREE.Mesh(collarGeo, titaniumMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.z = 0.042;
  root.add(collar);

  const noseCap = new THREE.Mesh(capGeo, titaniumMat);
  noseCap.rotation.x = Math.PI / 2;
  noseCap.position.z = 0.078;
  root.add(noseCap);

  // Forward parabolic comms dish + feed horn + pulsing cyan transponder
  const dishGeo = new THREE.SphereGeometry(0.085, 18, 10, 0, Math.PI * 2, 0, 1.02);
  const feedGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.056, 6);
  const beaconGeo = new THREE.SphereGeometry(0.015, 10, 8);
  track(dishGeo, feedGeo, beaconGeo);

  const dishGroup = new THREE.Group();
  dishGroup.position.set(0, 0.082, 0.032);
  dishGroup.rotation.x = 0.32;
  const dish = new THREE.Mesh(dishGeo, dishMat);
  dish.rotation.x = Math.PI;
  dish.position.y = 0.068;
  dishGroup.add(dish);

  const feed = new THREE.Mesh(feedGeo, titaniumMat);
  feed.position.y = 0.03;
  dishGroup.add(feed);

  const beaconOrb = new THREE.Mesh(beaconGeo, beaconMat);
  beaconOrb.position.y = 0.06;
  dishGroup.add(beaconOrb);
  root.add(dishGroup);

  // Articulated twin solar array wings along X
  const boomGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.56, 6);
  const wingGeo = new THREE.BoxGeometry(0.18, 0.008, 0.115);
  const strutGeo = new THREE.BoxGeometry(0.185, 0.012, 0.012);
  track(boomGeo, wingGeo, strutGeo);

  const solarBoom = new THREE.Group();
  solarBoom.rotation.x = 0.42;

  const boom = new THREE.Mesh(boomGeo, titaniumMat);
  boom.rotation.z = Math.PI / 2;
  solarBoom.add(boom);

  for (const side of [-1, 1]) {
    const panel = new THREE.Mesh(wingGeo, solarMat);
    panel.position.x = side * 0.205;
    solarBoom.add(panel);

    const frameTop = new THREE.Mesh(strutGeo, titaniumMat);
    frameTop.position.set(side * 0.205, 0, 0.058);
    solarBoom.add(frameTop);

    const frameBot = new THREE.Mesh(strutGeo, titaniumMat);
    frameBot.position.set(side * 0.205, 0, -0.058);
    solarBoom.add(frameBot);
  }
  root.add(solarBoom);

  // Aft ion engine nozzle + glowing plasma core
  const nozzleGeo = new THREE.CylinderGeometry(0.032, 0.048, 0.048, 10);
  const ionGeo = new THREE.SphereGeometry(0.025, 10, 8);
  track(nozzleGeo, ionGeo);

  const nozzle = new THREE.Mesh(nozzleGeo, titaniumMat);
  nozzle.rotation.x = Math.PI / 2;
  nozzle.position.z = -0.084;
  root.add(nozzle);

  const thrusterCore = new THREE.Mesh(ionGeo, ionMat);
  thrusterCore.position.z = -0.108;
  root.add(thrusterCore);

  // Gentle banking attitude & clear silhouette scale in orbit
  root.rotation.z = 0.18;
  root.scale.setScalar(1.2);

  return { root, solarBoom, thrusterCore, beaconOrb };
}
