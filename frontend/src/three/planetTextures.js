import * as THREE from "three";

const surfaceCache = new Map();
const ringCache = new Map();
let cloudTextureCache = null;

function hash2d(x, y, seed) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2d(ix, iy, seed);
  const b = hash2d(ix + 1, iy, seed);
  const c = hash2d(ix, iy + 1, seed);
  const d = hash2d(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, seed, octaves = 4) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * smoothNoise(x * freq, y * freq, seed + i * 19.3);
    freq *= 2.05;
    amp *= 0.5;
  }
  return val;
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mixRgb(c1, c2, t) {
  const clamped = Math.max(0, Math.min(1, t));
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * clamped),
    Math.round(c1[1] + (c2[1] - c1[1]) * clamped),
    Math.round(c1[2] + (c2[2] - c1[2]) * clamped),
  ];
}

export function getPlanetTextures(planet, highRes = false) {
  const key = `${planet.id}:${planet.visual.style}:${highRes ? "hi" : "std"}`;
  if (surfaceCache.has(key)) return surfaceCache.get(key);

  const width = highRes ? 768 : 384;
  const height = highRes ? 384 : 192;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const colorCtx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bumpCtx = bumpCanvas.getContext("2d");

  const colorImg = colorCtx.createImageData(width, height);
  const bumpImg = bumpCtx.createImageData(width, height);

  const [c0, c1, c2, c3] = planet.visual.palette.map(hexToRgb);
  const seed = (planet.order || 1) * 13.7;
  const style = planet.visual.style;

  for (let py = 0; py < height; py++) {
    const v = py / height;
    const lat = (v - 0.5) * Math.PI;
    const cosLat = Math.max(0.15, Math.cos(lat));

    for (let px = 0; px < width; px++) {
      const u = px / width;
      const angle = u * Math.PI * 2;
      const nx = Math.cos(angle) * 2.4 * cosLat + 4.0;
      const nz = Math.sin(angle) * 2.4 * cosLat + 4.0;
      const ny = v * 4.2;

      let n = fbm(nx + ny * 0.4, nz - ny * 0.3, seed, 5);
      let rgb;
      let elevation = n;

      if (style === "horizon") {
        const eddy = fbm(nx * 1.45 + n * 1.35, nz * 1.45 - n * 1.1, seed + 7, 4);
        const bands = Math.sin(v * Math.PI * 12 + eddy * 6.2) * 0.5 + 0.5;
        const veil = fbm(nx * 2.8 + bands * 0.85, nz * 2.8 - ny * 0.65, seed + 23, 4);
        rgb = mixRgb(c1, c0, Math.pow(bands, 1.15) * 0.72 + eddy * 0.28);
        const filament = Math.max(0, 1 - Math.abs(veil - 0.52) / 0.16);
        if (filament > 0) {
          rgb = mixRgb(rgb, c2, filament * 0.82);
        }
        const crest = Math.max(0, eddy - 0.58) / 0.42;
        if (crest > 0) {
          rgb = mixRgb(rgb, c3, crest * 0.75);
        }
        const polar = Math.max(0, Math.abs(v - 0.5) - 0.34) / 0.16;
        if (polar > 0) {
          rgb = mixRgb(rgb, c3, Math.min(0.85, polar * (0.45 + veil * 0.5)));
        }
        elevation = bands * 0.32 + eddy * 0.45 + veil * 0.23;
      } else if (style === "aurora") {
        const bands = Math.sin(v * Math.PI * 10 + n * 5.2) * 0.5 + 0.5;
        const swirl = fbm(nx * 2.3 + bands * 0.9, nz * 2.3 - ny * 0.5, seed + 11, 5);
        const ridge = Math.abs(swirl - 0.5) * 2;
        rgb = mixRgb(c1, c0, bands * 0.78 + n * 0.22);
        if (ridge < 0.24) {
          rgb = mixRgb(rgb, c2, (1 - ridge / 0.24) * 0.78);
        }
        const polar = Math.max(0, Math.abs(v - 0.5) - 0.31) / 0.19;
        if (polar > 0) {
          rgb = mixRgb(rgb, c3, polar * (0.45 + swirl * 0.45));
        }
        elevation = bands * 0.35 + swirl * 0.65;
      } else if (style === "gas" || style === "ice" || style === "singularity") {
        const bands = Math.sin(v * Math.PI * (style === "singularity" ? 14 : 18) + n * 4.8) * 0.5 + 0.5;
        const swirl = fbm(nx * 2.2 + bands, nz * 2.2, seed + 5, 4);
        const mix1 = mixRgb(c1, c0, bands);
        rgb = mixRgb(mix1, c2, swirl * 0.72);
        if (style === "singularity" && Math.abs(v - 0.5) < 0.09) {
          rgb = mixRgb(rgb, c3, 0.7);
        }
        elevation = bands * 0.4 + swirl * 0.6;
      } else if (style === "cratered") {
        const craters = Math.abs(fbm(nx * 3.4, nz * 3.4, seed + 9, 4) - 0.5) * 2;
        rgb = mixRgb(c1, c0, n);
        if (craters < 0.16) rgb = mixRgb(rgb, c2, 0.55);
        elevation = n * 0.65 + (1 - craters) * 0.35;
      } else if (style === "volcanic") {
        const cracks = Math.abs(fbm(nx * 2.6, nz * 2.6, seed + 2, 4) - 0.48);
        rgb = mixRgb(c2, c0, n * 0.5);
        if (cracks < 0.045) {
          rgb = mixRgb(c1, c3, 1 - cracks / 0.045);
          elevation = 0.2;
        } else {
          elevation = 0.5 + n * 0.5;
        }
      } else if (style === "crystalline") {
        const grid = Math.abs(Math.sin(u * Math.PI * 16) * Math.cos(v * Math.PI * 10));
        rgb = mixRgb(c1, c0, n);
        if (grid > 0.84) rgb = mixRgb(rgb, c2, 0.85);
        elevation = grid * 0.5 + n * 0.5;
      } else {
        const seaLevel = style === "oceanic" ? 0.64 : 0.49;
        if (n < seaLevel) {
          rgb = mixRgb(c1, c0, n / seaLevel);
          elevation = 0.25;
        } else {
          const landT = (n - seaLevel) / (1 - seaLevel);
          rgb = mixRgb(c0, c2, landT);
          elevation = 0.45 + landT * 0.55;
        }
        if (Math.abs(v - 0.5) > 0.42 - n * 0.04) {
          rgb = mixRgb(rgb, [235, 244, 255], 0.65);
        }
        const clouds = fbm(nx * 1.9 + 2, nz * 1.9 + ny, seed + 31, 3);
        if (clouds > 0.62) {
          rgb = mixRgb(rgb, [245, 250, 255], (clouds - 0.62) * 1.5);
        }
      }

      const idx = (py * width + px) * 4;
      colorImg.data[idx] = rgb[0];
      colorImg.data[idx + 1] = rgb[1];
      colorImg.data[idx + 2] = rgb[2];
      colorImg.data[idx + 3] = 255;

      const bVal = Math.round(Math.max(0, Math.min(255, elevation * 255)));
      bumpImg.data[idx] = bVal;
      bumpImg.data[idx + 1] = bVal;
      bumpImg.data[idx + 2] = bVal;
      bumpImg.data[idx + 3] = 255;
    }
  }

  colorCtx.putImageData(colorImg, 0, 0);
  bumpCtx.putImageData(bumpImg, 0, 0);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.needsUpdate = true;

  const bundle = { map, bumpMap };
  surfaceCache.set(key, bundle);
  return bundle;
}

export function getCloudTexture() {
  if (cloudTextureCache) return cloudTextureCache;
  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(width, height);

  for (let py = 0; py < height; py++) {
    const v = py / height;
    const lat = (v - 0.5) * Math.PI;
    const cosLat = Math.max(0.15, Math.cos(lat));
    for (let px = 0; px < width; px++) {
      const angle = (px / width) * Math.PI * 2;
      const nx = Math.cos(angle) * 2.2 * cosLat + 8.0;
      const nz = Math.sin(angle) * 2.2 * cosLat + 8.0;
      const wisp = fbm(nx + v * 1.4, nz - v * 1.1, 41.7, 4);
      const band = Math.sin(v * Math.PI * 7 + wisp * 5.0) * 0.5 + 0.5;
      const density = Math.max(0, wisp * 0.72 + band * 0.28 - 0.54) / 0.46;
      const alpha = Math.round(Math.min(1, density * 1.15) * 145);
      const idx = (py * width + px) * 4;
      img.data[idx] = 226;
      img.data[idx + 1] = 240;
      img.data[idx + 2] = 255;
      img.data[idx + 3] = alpha;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cloudTextureCache = tex;
  return tex;
}

export function getRingTexture(ringColor = "#fbbf24") {
  if (ringCache.has(ringColor)) return ringCache.get(ringColor);
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  const [r, g, b] = hexToRgb(ringColor);

  for (let x = 0; x < 512; x++) {
    const t = x / 511;
    const edgeFade = Math.pow(Math.sin(t * Math.PI), 0.65);
    const cassiniGap = Math.abs(t - 0.58) < 0.036 ? 0.08 : 1;
    const enckeGap = Math.abs(t - 0.84) < 0.014 ? 0.22 : 1;
    const ringlets = 0.52 + 0.48 * Math.sin(t * 74) * Math.cos(t * 23);
    const alpha = Math.max(0, Math.min(0.86, edgeFade * ringlets * cassiniGap * enckeGap * 0.88));
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
    ctx.fillRect(x, 0, 1, 16);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  ringCache.set(ringColor, tex);
  return tex;
}

/** Smooth outer-glow halo rendered on a BackSide sphere — alpha fades to zero at the outer silhouette (no hard line). */
export function createAtmosphereHaloMaterial(colorHex, intensity = 0.95) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float rim = max(0.0, dot(-vNormal, viewDir));
        float glow = pow(rim, 3.4) * uIntensity;
        gl_FragColor = vec4(uColor, glow);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    depthWrite: false,
  });
}

/** Soft surface rim light hugging the front edge of the planet sphere. */
export function createAtmosphereMaterial(colorHex, intensity = 0.45) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.6);
        gl_FragColor = vec4(uColor, fresnel * uIntensity);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    depthWrite: false,
  });
}
