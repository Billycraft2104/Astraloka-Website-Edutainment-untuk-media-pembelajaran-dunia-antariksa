/* Halaman Tata Surya: data planet, scene 3D (Three.js), kartu info, tabel, panel detail */
/* ---------- data ---------- */
const P = [
  {
    n: "Matahari",
    r: 6,
    d: 0,
    s: 0,
    c: ["#ffd24a", "#ff8a1f", "#ffd24a"],
    g: 1,
    mn: [],
    i: "Bintang pusat tata surya, menyimpan ±99,8% massa seluruhnya. Suhu permukaan ±5.500 °C; energinya berasal dari fusi hidrogen menjadi helium.",
    k: [
      ["Hidrogen", 73],
      ["Helium", 25],
      ["Lainnya", 2],
    ],
    a: ["H", "Hidrogen", [1]],
  },
  {
    n: "Merkurius",
    r: 0.7,
    d: 11,
    s: 0.8,
    c: ["#8c8680", "#b5aca4", "#7a746e"],
    mn: [],
    i: "Planet terkecil dan terdekat dari Matahari. Siang ±430 °C, malam −180 °C karena hampir tanpa atmosfer.",
    k: [
      ["Inti besi–nikel (±)", 70],
      ["Mantel &amp; kerak", 30],
    ],
    a: ["Fe", "Besi", [2, 8, 14, 2]],
  },
  {
    n: "Venus",
    r: 1.3,
    d: 16,
    s: 0.6,
    c: ["#e8c887", "#c99a55", "#e8c887"],
    mn: [],
    i: "Atmosfer CO₂ yang tebal menjebak panas: permukaan ±465 °C, terpanas di tata surya.",
    k: [
      ["CO₂", 96.5],
      ["N₂", 3.5],
    ],
    a: ["C", "Karbon (dalam CO₂)", [2, 4]],
  },
  {
    n: "Bumi",
    r: 1.4,
    d: 22,
    s: 0.5,
    c: ["#1f5fbf", "#2f8f5a", "#2b7fd8"],
    mn: ["Bulan"],
    i: "Satu-satunya dunia yang diketahui berkehidupan; ±71% permukaannya tertutup air.",
    k: [
      ["Nitrogen", 78],
      ["Oksigen", 21],
      ["Lainnya", 1],
    ],
    a: ["O", "Oksigen", [2, 6]],
  },
  {
    n: "Mars",
    r: 0.9,
    d: 28,
    s: 0.4,
    c: ["#b5532f", "#d9794a", "#a8452a"],
    mn: ["Phobos", "Deimos"],
    i: "Merah karena debu besi oksida (karat). Rumah Olympus Mons, gunung tertinggi di tata surya.",
    k: [
      ["CO₂", 95],
      ["N₂", 3],
      ["Argon", 2],
    ],
    a: ["Fe", "Besi (karat)", [2, 8, 14, 2]],
  },
  {
    n: "Jupiter",
    r: 4,
    d: 40,
    s: 0.22,
    c: ["#d8b48a", "#f0e0c4", "#b9835a", "#e8d2b0"],
    g: 1,
    mn: ["Io", "Europa", "Ganymede", "Callisto"],
    i: "Planet terbesar. Bintik Merah Raksasa adalah badai yang telah berlangsung ratusan tahun.",
    k: [
      ["Hidrogen (H₂)", 90],
      ["Helium", 10],
    ],
    a: ["H", "Hidrogen", [1]],
  },
  {
    n: "Saturnus",
    r: 3.4,
    d: 54,
    s: 0.16,
    c: ["#e6cf9a", "#f4e7c0", "#d1b77c"],
    g: 1,
    ring: 1,
    mn: ["Titan", "Enceladus", "Rhea"],
    i: "Terkenal dengan cincin es dan batuan. Massa jenisnya lebih kecil daripada air.",
    k: [
      ["Hidrogen (H₂)", 96],
      ["Helium", 3],
      ["Lainnya", 1],
    ],
    a: ["He", "Helium", [2]],
  },
  {
    n: "Uranus",
    r: 2.4,
    d: 66,
    s: 0.11,
    c: ["#9fe3e8", "#7ccfd6", "#a8eef2"],
    g: 1,
    mn: ["Titania", "Oberon"],
    i: "Raksasa es yang berputar miring ±98°. Warna cyan berasal dari metana di atmosfernya.",
    k: [
      ["Hidrogen (H₂)", 83],
      ["Helium", 15],
      ["Metana", 2],
    ],
    a: ["C", "Karbon (dalam metana)", [2, 4]],
  },
  {
    n: "Neptunus",
    r: 2.3,
    d: 77,
    s: 0.08,
    c: ["#2f4fd8", "#4a7cff", "#2a3fb0"],
    g: 1,
    mn: ["Triton"],
    i: "Planet terjauh dengan angin tercepat, hingga ±2.000 km/jam.",
    k: [
      ["Hidrogen (H₂)", 80],
      ["Helium", 19],
      ["Metana", 1],
    ],
    a: ["C", "Karbon (dalam metana)", [2, 4]],
  },
];
const PROFILE_INFO = [
  {
    type: "BINTANG · TIPE G2V",
    fact: "Cahaya Matahari memerlukan sekitar 8 menit 20 detik untuk tiba di Bumi.",
    scienceTitle: "Lapisan Matahari",
    science:
      "Energi lahir di inti, bergerak melewati interior, lalu dipancarkan dari permukaan hingga atmosfer terluar.",
    layers: [
      ["Inti", "Fusi hidrogen menghasilkan energi."],
      ["Zona radiasi", "Energi merambat sebagai radiasi."],
      ["Zona konveksi", "Plasma panas naik dan mendingin."],
      ["Fotosfer · Kromosfer · Korona", "Lapisan atmosfer Matahari."],
    ],
  },
  {
    type: "PLANET TERRESTRIAL · BERBATU",
    fact: "Satu hari Matahari di Merkurius berlangsung sekitar 176 hari Bumi.",
    scienceTitle: "Interior berbatu",
    science:
      "Planet kecil ini memiliki inti logam besar dan selubung batuan, dengan eksosfer yang sangat tipis.",
    layers: [
      ["Inti besi", "Inti logam mendominasi bagian dalam."],
      ["Mantel silikat", "Batuan padat mengelilingi inti."],
      ["Kerak", "Permukaan berbatu penuh kawah."],
    ],
  },
  {
    type: "PLANET TERRESTRIAL · BERBATU",
    fact: "Venus adalah planet terpanas meski Merkurius lebih dekat ke Matahari.",
    scienceTitle: "Atmosfer dan permukaan",
    science:
      "Atmosfer karbon dioksida yang sangat tebal menciptakan efek rumah kaca ekstrem di atas permukaan berbatu.",
    layers: [
      ["Inti", "Diperkirakan tersusun terutama dari besi."],
      ["Mantel", "Lapisan batuan silikat yang tebal."],
      ["Kerak", "Permukaan vulkanik di bawah atmosfer CO₂."],
    ],
  },
  {
    type: "PLANET TERRESTRIAL · BERBATU",
    fact: "Sekitar 71% permukaan Bumi tertutup air cair.",
    scienceTitle: "Dunia berlapis",
    science:
      "Interior Bumi yang aktif membentuk medan magnet dan mendaur ulang kerak melalui tektonik lempeng.",
    layers: [
      ["Inti dalam", "Besi dan nikel padat."],
      ["Inti luar", "Logam cair membangkitkan medan magnet."],
      ["Mantel · Kerak", "Batuan bergerak dan membentuk lempeng."],
    ],
  },
  {
    type: "PLANET TERRESTRIAL · BERBATU",
    fact: "Olympus Mons di Mars menjulang sekitar 22 km dari permukaan sekitarnya.",
    scienceTitle: "Interior Mars",
    science:
      "Planet merah memiliki inti logam, mantel silikat, serta kerak yang kaya mineral besi teroksidasi.",
    layers: [
      ["Inti", "Bagian logam di pusat planet."],
      ["Mantel", "Batuan silikat di bawah kerak."],
      ["Kerak", "Permukaan berdebu kaya oksida besi."],
    ],
  },
  {
    type: "PLANET RAKSASA · GAS",
    fact: "Massa Jupiter lebih dari dua kali gabungan massa semua planet lainnya.",
    scienceTitle: "Lautan gas raksasa",
    science:
      "Jupiter tidak memiliki permukaan padat yang jelas; tekanan meningkat dari atmosfer menuju interior hidrogen.",
    layers: [
      ["Atmosfer", "Awan amonia dan badai raksasa."],
      ["Hidrogen metalik", "Hidrogen tertekan menjadi penghantar listrik."],
      ["Inti", "Wilayah pusat padat dan berat."],
    ],
  },
  {
    type: "PLANET RAKSASA · GAS",
    fact: "Cincin Saturnus didominasi partikel es, dari butiran kecil hingga bongkahan.",
    scienceTitle: "Gas, inti, dan cincin",
    science:
      "Sebagian besar Saturnus tersusun dari hidrogen dan helium, dengan sistem cincin yang sangat lebar dan tipis.",
    layers: [
      ["Atmosfer", "Awan berlapis hidrogen dan helium."],
      ["Interior", "Gas makin rapat menuju bagian dalam."],
      ["Cincin", "Pita partikel es dan batuan yang mengorbit."],
    ],
  },
  {
    type: "PLANET RAKSASA · ES",
    fact: "Sumbu rotasi Uranus miring sekitar 98°, seolah menggelinding mengitari Matahari.",
    scienceTitle: "Interior raksasa es",
    science:
      "Di bawah atmosfer hidrogen, helium, dan metana terdapat mantel kaya air, amonia, serta senyawa es bertekanan tinggi.",
    layers: [
      ["Atmosfer", "Hidrogen, helium, dan metana."],
      ["Mantel es", "Air, amonia, dan metana bertekanan tinggi."],
      ["Inti", "Bagian pusat yang lebih padat."],
    ],
  },
  {
    type: "PLANET RAKSASA · ES",
    fact: "Angin di Neptunus dapat melampaui 2.000 km/jam.",
    scienceTitle: "Atmosfer dan mantel es",
    science:
      "Warna birunya berasal dari metana di atmosfer; di bawahnya ada mantel kaya senyawa volatil dan inti yang lebih padat.",
    layers: [
      ["Atmosfer", "Hidrogen, helium, dan metana."],
      ["Mantel es", "Campuran air dan amonia bertekanan tinggi."],
      ["Inti", "Material batuan dan logam yang lebih padat."],
    ],
  },
];
/* ---------- 3D ---------- */
const cv = $("#c3"),
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }),
  S = new THREE.Scene(),
  C = new THREE.PerspectiveCamera(50, 1, 0.1, 2000),
  RC = new THREE.Raycaster();
R.setPixelRatio(Math.min(devicePixelRatio, 2));
function tex(c, gs) {
  const k = document.createElement("canvas");
  k.width = 256;
  k.height = 128;
  const x = k.getContext("2d"),
    gr = x.createLinearGradient(0, 0, 0, 128);
  c.forEach((v, i) => gr.addColorStop(i / (c.length - 1), v));
  x.fillStyle = gr;
  x.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 90; i++) {
    x.globalAlpha = 0.13;
    x.fillStyle = Math.random() < 0.5 ? "#000" : "#fff";
    if (gs) x.fillRect(0, Math.random() * 128, 256, 2 + Math.random() * 7);
    else {
      x.beginPath();
      x.arc(
        Math.random() * 256,
        Math.random() * 128,
        2 + Math.random() * 9,
        0,
        7,
      );
      x.fill();
    }
  }
  return new THREE.CanvasTexture(k);
}
S.add(new THREE.AmbientLight(0x4a5a88, 0.7));
S.add(new THREE.PointLight(0xfff0d0, 1.5, 0, 0));
const gc = document.createElement("canvas");
gc.width = gc.height = 128;
const gx = gc.getContext("2d"),
  gg = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
gg.addColorStop(0, "#ffcf6acc");
gg.addColorStop(1, "#ff8a1f00");
gx.fillStyle = gg;
gx.fillRect(0, 0, 128, 128);
const glow = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(gc),
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }),
);
glow.scale.set(34, 34, 1);
S.add(glow);
const mm = new THREE.MeshStandardMaterial({ color: 0xbbbbbb, roughness: 1 });
P.forEach((p, i) => {
  p.ang = i * 1.1;
  p.m = new THREE.Mesh(
    new THREE.SphereGeometry(p.r, 40, 28),
    i
      ? new THREE.MeshStandardMaterial({ map: tex(p.c, p.g), roughness: 1 })
      : new THREE.MeshBasicMaterial({ map: tex(p.c, 1) }),
  );
  p.m.userData.i = i;
  S.add(p.m);
  if (p.ring) {
    const r = new THREE.Mesh(
      new THREE.RingGeometry(p.r * 1.35, p.r * 2.2, 72),
      new THREE.MeshBasicMaterial({
        color: 0xd9c59a,
        side: 2,
        transparent: true,
        opacity: 0.7,
      }),
    );
    r.rotation.x = Math.PI / 2.2;
    p.m.add(r);
  }
  p.mo = p.mn.map((n, j) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.25 + (j % 2) * 0.1, 16, 12),
      mm,
    );
    S.add(m);
    return { m, a: j * 2, d: p.r + 1.3 + j * 0.9, s: 1.2 - j * 0.15 };
  });
  if (i) {
    const pts = [];
    for (let k = 0; k <= 128; k++) {
      const t = (k / 128) * 6.2832;
      pts.push(new THREE.Vector3(Math.cos(t) * p.d, 0, Math.sin(t) * p.d));
    }
    p.l = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({
        color: 0x6ea8ff,
        transparent: true,
        opacity: 0.22,
      }),
    );
    S.add(p.l);
  }
});
let az = 0.6,
  el = 0.5,
  zm = 1,
  cd = 100,
  sel = -1,
  spd = 1,
  pz = false,
  dr = null,
  mv = 0,
  lt = 0,
  vis = true;
const tg = new THREE.Vector3(),
  Z0 = new THREE.Vector3();
cv.onpointerdown = (e) => {
  dr = { x: e.clientX, y: e.clientY };
  mv = 0;
  cv.setPointerCapture(e.pointerId);
};
cv.onpointermove = (e) => {
  if (!dr) return;
  const dx = e.clientX - dr.x,
    dy = e.clientY - dr.y;
  dr = { x: e.clientX, y: e.clientY };
  mv += Math.abs(dx) + Math.abs(dy);
  az -= dx * 0.006;
  el = cl(el + dy * 0.006, -1.4, 1.4);
};
cv.onpointerup = (e) => {
  dr = null;
  if (mv < 5) pick(e);
};
cv.onwheel = (e) => {
  if (e.ctrlKey || e.shiftKey) {
    e.preventDefault();
    zm = cl(zm * (1 + e.deltaY * 0.001), 0.12, 2.5);
  }
};
function pick(e) {
  const b = cv.getBoundingClientRect();
  RC.setFromCamera(
    {
      x: ((e.clientX - b.left) / b.width) * 2 - 1,
      y: -((e.clientY - b.top) / b.height) * 2 + 1,
    },
    C,
  );
  const h = RC.intersectObjects(P.map((p) => p.m))[0];
  if (h) show(h.object.userData.i);
}
function fr(t) {
  requestAnimationFrame(fr);
  if (!vis) {
    lt = t;
    return;
  }
  const dt = pz ? 0 : Math.min((t - lt) / 1000, 0.1) * spd;
  lt = t;
  P.forEach((p) => {
    p.ang += p.s * dt;
    p.m.position.set(Math.cos(p.ang) * p.d, 0, Math.sin(p.ang) * p.d);
    p.m.rotation.y += 0.004;
    p.mo.forEach((o) => {
      o.a += o.s * dt * 3;
      o.m.position.set(
        p.m.position.x + Math.cos(o.a) * o.d,
        0,
        p.m.position.z + Math.sin(o.a) * o.d,
      );
    });
  });
  tg.lerp(sel >= 0 ? P[sel].m.position : Z0, 0.07);
  cd += ((sel >= 0 ? P[sel].r * 4 + 5 : 100) * zm - cd) * 0.07;
  C.position.set(
    tg.x + cd * Math.cos(el) * Math.sin(az),
    tg.y + cd * Math.sin(el),
    tg.z + cd * Math.cos(el) * Math.cos(az),
  );
  C.lookAt(tg);
  if (vis) R.render(S, C);
}
function rz() {
  const b = $("#stage");
  if (!b.clientHeight) return;
  R.setSize(b.clientWidth, b.clientHeight, false);
  C.aspect = b.clientWidth / b.clientHeight;
  C.updateProjectionMatrix();
}
new IntersectionObserver((e) => (vis = e[0].isIntersecting)).observe(
  $("#stage"),
);
new ResizeObserver(rz).observe($("#stage"));
requestAnimationFrame(fr);
$("#pa").onclick = (e) => {
  pz = !pz;
  e.target.textContent = pz ? "▶ Lanjut" : "⏸ Jeda";
};
$("#ob").onclick = (e) => {
  e.target.classList.toggle("on");
  P.forEach((p) => p.l && (p.l.visible = !p.l.visible));
};
$("#zi").onclick = () => (zm = cl(zm * 0.8, 0.12, 2.5));
$("#zo").onclick = () => (zm = cl(zm * 1.25, 0.12, 2.5));
$("#rs").onclick = () => {
  hide();
  az = 0.6;
  el = 0.5;
  zm = 1;
};
$("#sp").oninput = (e) => (spd = +e.target.value);
function atom(a) {
  let s =
    '<svg class="at" viewBox="-80 -80 160 160"><circle r="9" fill="#ff8f6e"/>';
  a.forEach((n, i) => {
    const r = 20 + i * 14;
    s += `<g class="sh" style="animation-duration:${6 + i * 4}s"><circle r="${r}" fill="none" stroke="#6ea8ff55"/>`;
    for (let k = 0; k < n; k++) {
      const t = (k / n) * 6.283;
      s += `<circle cx="${(r * Math.cos(t)).toFixed(1)}" cy="${(r * Math.sin(t)).toFixed(1)}" r="3" fill="#9fd0ff"/>`;
    }
    s += "</g>";
  });
  return s + "</svg>";
}
function show(i) {
  sel = i;
  const p = P[i];
  $("#card").innerHTML =
    `<button class="x" onclick="hide()">×</button><small>${i ? "Planet ke-" + i : "Bintang"}</small><h3>${p.n}</h3><p>${p.i}</p><h4>DATA</h4><div class="kv">${ST[i].map((v, j) => (v == "—" ? "" : `<div><b>${L[j]}</b>${v}</div>`)).join("")}</div><h4>BULAN</h4><div class="mo">${p.mn.length ? p.mn.map((x) => `<span>${x}</span>`).join("") : "<span>Tidak punya bulan</span>"}</div><button class="sm" style="margin-top:.9rem" onclick="this.nextElementSibling.classList.toggle('on')">⚛ Pelajari atom &amp; materi penyusun</button><div class="ex"><h4>KOMPOSISI UTAMA</h4>${p.k.map(([l, v]) => `<div class="bar"><b style="width:${v}%"></b><span>${l}</span><em>${v}%</em></div>`).join("")}<h4>ATOM KUNCI: ${p.a[1].toUpperCase()} (${p.a[0]})</h4>${atom(p.a[2])}</div>`;
  $("#card").insertAdjacentHTML(
    "beforeend",
    `<button class="sm" style="margin-top:.8rem" onclick="goProfile(${i})">Buka profil lengkap ↓</button>`,
  );
  $("#card").classList.add("on");
}
function hide() {
  sel = -1;
  $("#card").classList.remove("on");
}
P.forEach((p, i) => {
  const b = document.createElement("button");
  b.className = "sm";
  b.textContent = p.n;
  b.onclick = () => show(i);
  $("#pl").append(b);
});
/* ---------- konten detail ---------- */
const L = [
  "Diameter",
  "Jarak dari Matahari",
  "Periode orbit",
  "Rotasi",
  "Suhu",
  "Gravitasi",
  "Bulan",
];
const ST = [
  [
    "1.392.000 km",
    "—",
    "±230 juta tahun (mengelilingi galaksi)",
    "±25 hari (ekuator)",
    "±5.500 °C (permukaan)",
    "274 m/s²",
    "—",
  ],
  [
    "4.879 km",
    "58 juta km",
    "88 hari",
    "59 hari",
    "−180 s/d 430 °C",
    "3,7 m/s²",
    "0",
  ],
  [
    "12.104 km",
    "108 juta km",
    "225 hari",
    "243 hari (terbalik)",
    "±465 °C",
    "8,9 m/s²",
    "0",
  ],
  [
    "12.742 km",
    "150 juta km",
    "365,25 hari",
    "24 jam",
    "±15 °C (rata-rata)",
    "9,8 m/s²",
    "1",
  ],
  [
    "6.779 km",
    "228 juta km",
    "687 hari",
    "24 jam 37 menit",
    "−63 °C (rata-rata)",
    "3,7 m/s²",
    "2",
  ],
  [
    "139.820 km",
    "778 juta km",
    "11,9 tahun",
    "±10 jam",
    "−110 °C (puncak awan)",
    "24,8 m/s²",
    "95+",
  ],
  [
    "116.460 km",
    "1.434 juta km",
    "29,5 tahun",
    "±10,7 jam",
    "−140 °C (puncak awan)",
    "10,4 m/s²",
    "140+",
  ],
  [
    "50.724 km",
    "2.871 juta km",
    "84 tahun",
    "±17 jam (terbalik)",
    "−195 °C",
    "8,9 m/s²",
    "27+",
  ],
  [
    "49.244 km",
    "4.495 juta km",
    "165 tahun",
    "±16 jam",
    "−200 °C",
    "11,2 m/s²",
    "14+",
  ],
];
$("#cmp").innerHTML =
  "<tr><th>Planet</th>" +
  L.map((l) => "<th>" + l + "</th>").join("") +
  "</tr>" +
  P.slice(1)
    .map(
      (p, i) =>
        `<tr onclick="goProfile(${i + 1})"><td><b>${p.n}</b></td>${ST[i + 1].map((v) => "<td>" + v + "</td>").join("")}</tr>`,
    )
    .join("");
$("#stt").innerHTML = [
  [
    "Planet terestrial (Merkurius–Mars)",
    "Berukuran kecil, padat, dan berbatu dengan inti logam. Berada dekat Matahari karena unsur ringan tersapu keluar saat tata surya terbentuk.",
  ],
  [
    "Raksasa gas (Jupiter, Saturnus)",
    "Sebagian besar hidrogen dan helium dengan inti padat kecil. Jupiter lebih besar dari gabungan semua planet lain.",
  ],
  [
    "Raksasa es (Uranus, Neptunus)",
    "Mengandung banyak air, amonia, dan metana yang membeku di bawah tekanan tinggi. Metana memberi warna biru kehijauan.",
  ],
  [
    "Sabuk asteroid, Sabuk Kuiper, Awan Oort",
    "Sisa pembentukan tata surya. Sabuk asteroid ada di antara Mars dan Jupiter, Sabuk Kuiper (termasuk Pluto) di luar Neptunus, dan Awan Oort adalah kulit komet yang jauh.",
  ],
]
  .map(([t, x], i) => dt(t, x, i, "structure"))
  .join("");
const structureCards = Array.from($("#stt").querySelectorAll("details"));
structureCards.forEach((card) => {
  card.addEventListener("toggle", () => {
    if (card.open) {
      structureCards.forEach((other) => {
        if (other !== card) other.open = false;
      });
    }
  });
});
$("#atm").innerHTML = [
  [
    "Big Bang: hidrogen dan helium",
    "Sekitar 13,8 miliar tahun lalu, alam semesta awal hanya menghasilkan unsur paling ringan, hidrogen dan helium (plus sedikit litium).",
  ],
  [
    "Bintang menempa unsur baru",
    "Di inti bintang, fusi mengubah hidrogen menjadi helium, lalu karbon, oksigen, hingga besi pada bintang bermassa besar.",
  ],
  [
    "Supernova menyebar unsur",
    "Ledakan bintang melempar unsur berat ke ruang angkasa, dan unsur lebih berat dari besi terbentuk dalam peristiwa ekstrem seperti tumbukan bintang neutron.",
  ],
  [
    "Menjadi planet dan kita",
    "Awan gas dan debu ini runtuh menjadi Matahari dan planet ±4,6 miliar tahun lalu. Atom di tubuhmu berasal dari bintang yang telah mati.",
  ],
]
  .map(([t, x], i) => dt(t, x, i, "origin"))
  .join("");
mountKnowledgeCheck("#solar-quiz", {
  kicker: "TATA SURYA · CEK PEMAHAMAN",
  title: "Menguji peta kosmikmu",
  intro: "Tiga pertanyaan untuk menghubungkan karakter planet dengan proses yang membentuknya.",
  badge: "Penjelajah Tata Surya",
  takeaway: "Setiap planet memiliki kondisi dan sejarah yang berbeda, meski semuanya mengorbit Matahari.",
  questions: [
    {
      prompt: "Mengapa Venus lebih panas daripada Merkurius, padahal Merkurius lebih dekat ke Matahari?",
      options: [
        "Venus memiliki atmosfer CO₂ tebal yang memerangkap panas",
        "Venus menerima panas dari Jupiter",
        "Merkurius tidak pernah terkena sinar Matahari",
        "Venus berputar lebih cepat",
      ],
      answer: 0,
      explanation: "Efek rumah kaca ekstrem di atmosfer Venus membuatnya menjadi planet terpanas.",
    },
    {
      prompt: "Apa bahan utama cincin Saturnus?",
      options: ["Awan gas", "Partikel es dan batuan", "Lava cair", "Cahaya yang membeku"],
      answer: 1,
      explanation: "Cincin Saturnus terdiri terutama dari partikel es dan batuan dengan ukuran beragam.",
    },
    {
      prompt: "Apa yang membuat planet tetap mengorbit Matahari?",
      options: [
        "Gravitasi Matahari dan gerak maju planet",
        "Dorongan angin Matahari saja",
        "Planet ditahan oleh cincin asteroid",
        "Tarikan Bulan",
      ],
      answer: 0,
      explanation: "Gravitasi membelokkan gerak maju planet sehingga lintasannya terus melengkung mengitari Matahari.",
    },
  ],
});
