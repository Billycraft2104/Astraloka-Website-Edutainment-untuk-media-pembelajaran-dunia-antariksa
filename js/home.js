/* Beranda: tata surya 3D, zoom kamera ke Bumi, dan animasi scroll. */
if (!window.THREE)
  throw new Error(
    "Three.js gagal dimuat; scene 3D beranda tidak dapat dijalankan.",
  );

const orb = $("#orb"),
  canvas = $("#hero3d"),
  hh = $("#hh"),
  ft = $("#ft"),
  hm = $("#home"),
  explore = $("#explore");
const scene = new THREE.Scene();
const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setClearColor(0x000000, 0);
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const camera = new THREE.PerspectiveCamera(48, 1, 0.08, 300);
camera.position.set(0, 16, 28);
camera.lookAt(0, 0, 0);
scene.add(new THREE.AmbientLight(0x8798c4, 1.15));
const sunlight = new THREE.PointLight(0xffe6bd, 3.5, 0, 1.2);
scene.add(sunlight);

function makeTexture(name, colors) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const x = c.getContext("2d"),
    g = x.createLinearGradient(0, 0, 0, 256);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 256);
  if (name === "Bumi") {
    x.fillStyle = "#56a967";
    [
      [95, 70, 42, 27],
      [175, 133, 26, 48],
      [270, 77, 68, 31],
      [365, 151, 35, 23],
      [426, 70, 27, 17],
    ].forEach(([cx, cy, rx, ry]) => {
      x.beginPath();
      x.ellipse(cx, cy, rx, ry, -0.35, 0, Math.PI * 2);
      x.fill();
    });
    x.globalAlpha = 0.22;
    x.fillStyle = "#e6f4ff";
    for (let i = 0; i < 20; i++) {
      x.beginPath();
      x.ellipse(
        (i * 83) % 512,
        (i * 47) % 256,
        12 + (i % 5) * 7,
        2 + (i % 4),
        0,
        0,
        Math.PI * 2,
      );
      x.fill();
    }
  } else if (name === "Jupiter" || name === "Saturnus") {
    for (let y = 18; y < 256; y += 31) {
      x.fillStyle = y % 2 ? "#ffffff30" : "#291a1538";
      x.fillRect(0, y, 512, 7 + (y % 3) * 3);
    }
  }
  const texture = new THREE.CanvasTexture(c);
  texture.encoding = THREE.sRGBEncoding;
  return texture;
}

const sun = new THREE.Mesh(
  new THREE.SphereGeometry(1.35, 48, 32),
  new THREE.MeshBasicMaterial({ color: 0xffc45b }),
);
scene.add(sun);
const glowCanvas = document.createElement("canvas");
glowCanvas.width = glowCanvas.height = 128;
const gx = glowCanvas.getContext("2d"),
  gradient = gx.createRadialGradient(64, 64, 3, 64, 64, 64);
gradient.addColorStop(0, "#ffd57b");
gradient.addColorStop(0.24, "#ffb44c99");
gradient.addColorStop(1, "#ff9b2b00");
gx.fillStyle = gradient;
gx.fillRect(0, 0, 128, 128);
const glow = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(glowCanvas),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }),
);
glow.scale.set(8, 8, 1);
scene.add(glow);

const planets = [
  {
    name: "Merkurius",
    radius: 0.28,
    orbit: 3.2,
    speed: 0.42,
    phase: 2.8,
    colors: ["#aaa39a", "#68635f", "#c4b8aa"],
  },
  {
    name: "Venus",
    radius: 0.43,
    orbit: 4.7,
    speed: 0.31,
    phase: 5.1,
    colors: ["#e8c887", "#ad7147", "#f2d69b"],
  },
  {
    name: "Bumi",
    radius: 0.48,
    orbit: 6.3,
    speed: 0.24,
    phase: 0.45,
    colors: ["#0d357b", "#1783c8", "#0c4d9d"],
    tilt: 0.08,
  },
  {
    name: "Mars",
    radius: 0.35,
    orbit: 8,
    speed: 0.19,
    phase: 3.8,
    colors: ["#d9794a", "#8e382b", "#e8a174"],
  },
  {
    name: "Jupiter",
    radius: 1.15,
    orbit: 11,
    speed: 0.11,
    phase: 2.2,
    colors: ["#c88a60", "#f2ddba", "#9e5e48", "#e4c9a1"],
  },
  {
    name: "Saturnus",
    radius: 0.94,
    orbit: 14,
    speed: 0.085,
    phase: 5.7,
    colors: ["#cba866", "#f1dfae", "#a9844e"],
    ring: true,
  },
  {
    name: "Uranus",
    radius: 0.7,
    orbit: 17,
    speed: 0.065,
    phase: 1.4,
    colors: ["#9fe3e8", "#5caebc", "#c3f1ec"],
  },
  {
    name: "Neptunus",
    radius: 0.68,
    orbit: 20,
    speed: 0.052,
    phase: 4.6,
    colors: ["#4166d5", "#283b9a", "#769bff"],
  },
];
let earthMesh;
planets.forEach((p, i) => {
  const orbit = new THREE.Group();
  orbit.rotation.z = (i % 2 ? 1 : -1) * (0.012 + i * 0.004);
  orbit.rotation.y = p.phase;
  scene.add(orbit);
  const path = [];
  for (let j = 0; j <= 192; j++) {
    const a = (j / 192) * Math.PI * 2;
    path.push(
      new THREE.Vector3(Math.cos(a) * p.orbit, 0, Math.sin(a) * p.orbit),
    );
  }
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(path),
    new THREE.LineBasicMaterial({
      color: 0x9db8ff,
      transparent: true,
      opacity: 0.2,
    }),
  );
  orbit.add(line);
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(p.radius, 40, 28),
    new THREE.MeshStandardMaterial({
      map: makeTexture(p.name, p.colors),
      roughness: 0.92,
      metalness: 0,
    }),
  );
  body.position.x = p.orbit;
  body.rotation.z = p.tilt || 0;
  orbit.add(body);
  p.orbitGroup = orbit;
  p.body = body;
  if (p.ring) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(p.radius * 1.35, p.radius * 2.15, 96),
      new THREE.MeshBasicMaterial({
        color: 0xd9c596,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
      }),
    );
    ring.rotation.x = -Math.PI / 2.5;
    body.add(ring);
  }
  if (p.name === "Bumi") {
    earthMesh = body;
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius * 1.08, 32, 24),
      new THREE.MeshBasicMaterial({
        color: 0x5bbcff,
        transparent: true,
        opacity: 0.12,
        side: THREE.BackSide,
      }),
    );
    body.add(atmosphere);
  }
});

const beltGeometry = new THREE.BufferGeometry(),
  beltPoints = [];
for (let i = 0; i < 650; i++) {
  const a = Math.random() * Math.PI * 2,
    r = 9.1 + Math.random() * 1.15;
  beltPoints.push(
    Math.cos(a) * r,
    (Math.random() - 0.5) * 0.24,
    Math.sin(a) * r,
  );
}
beltGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(beltPoints, 3),
);
scene.add(
  new THREE.Points(
    beltGeometry,
    new THREE.PointsMaterial({
      color: 0xaab8d5,
      size: 0.045,
      transparent: true,
      opacity: 0.52,
    }),
  ),
);

let zoomStarted = 0,
  zoomFrom,
  zoomTo,
  zoomTarget;
function resize() {
  const w = orb.clientWidth,
    h = orb.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

let previous = 0;
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - previous) / 1000, 0.05);
  previous = now;
  if (!zoomStarted) {
    planets.forEach((p) => {
      p.orbitGroup.rotation.y += p.speed * dt;
      p.body.rotation.y += 0.16 * dt;
    });
  }
  if (zoomStarted) {
    const t = Math.min((now - zoomStarted) / 1650, 1),
      e = t * t * (3 - 2 * t);
    camera.position.lerpVectors(zoomFrom, zoomTo, e);
    camera.lookAt(zoomTarget);
  } else camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

let zooming = false;
function hs() {
  if (zooming) return;
  const p = pr(hm),
    k = cl((p - 0.45) * 3);
  orb.style.opacity = 1 - p * 0.85;
  hh.style.transform = `scale(${1 + p * 0.5})`;
  hh.style.opacity = cl(1 - p * 1.8);
  hh.style.pointerEvents = p > 0.55 ? "none" : "";
  ft.style.opacity = k;
  ft.style.transform = `translateY(${(1 - k) * 50}px)`;
  ft.style.pointerEvents = p > 0.55 ? "auto" : "none";
}
addEventListener("scroll", hs, { passive: true });
hs();
explore.addEventListener("click", () => {
  if (zooming) return;
  zooming = true;
  explore.disabled = true;
  explore.textContent = "Menuju Bumi...";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    location.href = "tata-surya.html";
    return;
  }
  earthMesh.updateWorldMatrix(true, false);
  zoomTarget = earthMesh.getWorldPosition(new THREE.Vector3());
  const direction = camera.position.clone().sub(zoomTarget).normalize();
  zoomFrom = camera.position.clone();
  zoomTo = zoomTarget.clone().add(direction.multiplyScalar(0.72));
  zoomStarted = performance.now();
  setTimeout(() => {
    location.href = "tata-surya.html";
  }, 1700);
});
