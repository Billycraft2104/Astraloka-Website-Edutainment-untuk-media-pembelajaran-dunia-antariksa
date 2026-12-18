/* Halaman Antariksa: radar orbit, mini-game misi, kartu misi, peran satelit, fakta ISS */
/* ---------- orbit radar ---------- */
const rd = $("#rd"),
  q = rd.getContext("2d"),
  O = [
    {
      n: "Orbit Rendah (LEO)",
      r: 70,
      s: 1.4,
      h: "160–2.000 km",
      u: "Stasiun Luar Angkasa (±400 km), pencitraan Bumi, dan konstelasi internet satelit.",
      c: "#7fe3ff",
      k: 3,
    },
    {
      n: "Orbit Menengah (MEO)",
      r: 115,
      s: 0.55,
      h: "2.000–35.786 km",
      u: "Satelit navigasi seperti GPS (±20.200 km) yang menentukan posisi lewat sinyal waktu.",
      c: "#b58cff",
      k: 2,
    },
    {
      n: "Orbit Geostasioner (GEO)",
      r: 160,
      s: 0.22,
      h: "±35.786 km",
      u: "Satelit cuaca dan komunikasi. Orbitnya seirama rotasi Bumi sehingga tampak diam di satu titik langit.",
      c: "#ffb36b",
      k: 2,
    },
  ];
let so = 0;
function info() {
  const o = O[so];
  $("#oi").innerHTML =
    `<h3 style="color:${o.c}">${o.n}</h3><p><b>Ketinggian:</b> ${o.h}</p><p>${o.u}</p><p style="font-size:.75rem">Klik cincin orbit untuk berpindah. Skala tidak sebenarnya.</p>`;
}
info();
(function rad(t) {
  q.clearRect(0, 0, 380, 380);
  O.forEach((o, i) => {
    q.beginPath();
    q.arc(190, 190, o.r, 0, 7);
    q.strokeStyle = i == so ? o.c : "#ffffff25";
    q.lineWidth = i == so ? 2 : 1;
    q.stroke();
    for (let k = 0; k < o.k; k++) {
      const a = (t / 1000) * o.s + (k * 6.283) / o.k;
      q.beginPath();
      q.arc(
        190 + Math.cos(a) * o.r,
        190 + Math.sin(a) * o.r,
        i == so ? 6 : 4,
        0,
        7,
      );
      q.fillStyle = o.c;
      q.shadowColor = o.c;
      q.shadowBlur = i == so ? 16 : 6;
      q.fill();
      q.shadowBlur = 0;
    }
  });
  const gr = q.createRadialGradient(178, 178, 3, 190, 190, 30);
  gr.addColorStop(0, "#7fb8ff");
  gr.addColorStop(1, "#1c3fa8");
  q.beginPath();
  q.arc(190, 190, 28, 0, 7);
  q.fillStyle = gr;
  q.fill();
  requestAnimationFrame(rad);
})(0);
rd.onclick = (e) => {
  const b = rd.getBoundingClientRect(),
    d = Math.hypot(
      ((e.clientX - b.left) * 380) / b.width - 190,
      ((e.clientY - b.top) * 380) / b.height - 190,
    );
  let bd = 1e9;
  O.forEach((o, i) => {
    if (Math.abs(o.r - d) < bd) {
      bd = Math.abs(o.r - d);
      so = i;
    }
  });
  info();
};
/* ---------- Orbit Rescue ---------- */
const gameCanvas = $("#orbit-canvas"),
  gameCtx = gameCanvas.getContext("2d"),
  gameOverlay = $("#game-overlay"),
  game = {
    phase: "ready",
    score: 0,
    lives: 3,
    time: 30,
    playerX: 200,
    playerY: 258,
    items: [],
    spawnTime: 0,
    lastFrame: 0,
    left: false,
    right: false,
    orbit: null,
    challenge: null,
  },
  orbitChallenges = [
    {
      prompt: "Stasiun ruang angkasa perlu mengorbit dekat Bumi agar kru dan wahana kargo mudah menjangkaunya. Orbit mana yang cocok?",
      answer: "LEO",
      lesson: "LEO berada relatif dekat dengan Bumi. ISS mengorbit sekitar 400 km di atas permukaan dan menyelesaikan satu putaran dalam kira-kira 90 menit.",
    },
    {
      prompt: "Sistem navigasi membutuhkan satelit yang dapat dilihat dari banyak wilayah Bumi dan mengirim sinyal posisi. Orbit mana yang umum dipakai konstelasi GPS?",
      answer: "MEO",
      lesson: "MEO adalah orbit menengah. Satelit GPS mengorbit sekitar 20.200 km; penerima menghitung posisi dari waktu tempuh sinyal beberapa satelit.",
    },
    {
      prompt: "Satelit komunikasi ingin tampak diam di atas wilayah yang sama sehingga antena darat tidak perlu terus mengikutinya. Orbit mana yang sesuai?",
      answer: "GEO",
      lesson: "GEO berada sekitar 35.786 km di atas khatulistiwa dan memiliki periode orbit yang sama dengan rotasi Bumi, sehingga tampak tetap di atas satu wilayah.",
    },
  ],
  gameStars = Array.from({ length: 48 }, () => ({
    x: Math.random() * 400,
    y: Math.random() * 300,
    r: Math.random() * 1.4 + 0.3,
    phase: Math.random() * Math.PI * 2,
  }));
let gameScale = 1;
let orbitChallengeIndex = 0;
const orbitChoiceButtons = document.querySelectorAll(".orbit-choice");

function resizeGameCanvas() {
  const rect = gameCanvas.getBoundingClientRect();
  if (!rect.width) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  gameCanvas.width = Math.round(rect.width * dpr);
  gameCanvas.height = Math.round(rect.height * dpr);
  gameScale = gameCanvas.width / 400;
  gameCtx.setTransform(gameScale, 0, 0, gameScale, 0, 0);
  drawGame(performance.now());
}

function drawGame(now = 0) {
  gameCtx.clearRect(0, 0, 400, 300);
  const background = gameCtx.createLinearGradient(0, 0, 0, 300);
  background.addColorStop(0, "#080d19");
  background.addColorStop(1, "#101d32");
  gameCtx.fillStyle = background;
  gameCtx.fillRect(0, 0, 400, 300);

  gameStars.forEach((star) => {
    gameCtx.globalAlpha = 0.45 + Math.sin(now / 700 + star.phase) * 0.3;
    gameCtx.fillStyle = "#dce9ff";
    gameCtx.beginPath();
    gameCtx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    gameCtx.fill();
  });
  gameCtx.globalAlpha = 1;

  gameCtx.save();
  gameCtx.setLineDash([3, 8]);
  gameCtx.strokeStyle = "#a7c7f526";
  gameCtx.lineWidth = 1;
  [
    ["LEO", 88],
    ["MEO", 142],
    ["GEO", 200],
  ].forEach(([orbit, radius], index) => {
    gameCtx.beginPath();
    gameCtx.ellipse(200, 176, radius, radius * 0.34, 0, 0, Math.PI * 2);
    gameCtx.globalAlpha = game.orbit === orbit ? 0.9 : 0.38;
    gameCtx.lineWidth = game.orbit === orbit ? 2 : 1;
    gameCtx.setLineDash(game.orbit === orbit ? [] : [3, 8]);
    gameCtx.stroke();
    gameCtx.globalAlpha = 1;
    gameCtx.setLineDash([3, 8]);
    gameCtx.fillStyle = ["#a7c7f5", "#c1b4e6", "#f0bf8f"][index];
    gameCtx.beginPath();
    gameCtx.arc(200 + radius * 0.7, 176, 2.5, 0, Math.PI * 2);
    gameCtx.fill();
  });
  gameCtx.restore();

  const planet = gameCtx.createRadialGradient(185, 266, 12, 200, 332, 175);
  planet.addColorStop(0, "#315481");
  planet.addColorStop(1, "#101b31");
  gameCtx.fillStyle = planet;
  gameCtx.beginPath();
  gameCtx.arc(200, 374, 150, 0, Math.PI * 2);
  gameCtx.fill();
  gameCtx.strokeStyle = "#8eb7ec66";
  gameCtx.lineWidth = 1.5;
  gameCtx.beginPath();
  gameCtx.ellipse(200, 304, 149, 28, 0, Math.PI, Math.PI * 2);
  gameCtx.stroke();

  game.items.forEach((item) => {
    gameCtx.save();
    gameCtx.translate(item.x, item.y);
    if (item.type === "data") {
      gameCtx.rotate(Math.PI / 4);
      gameCtx.shadowColor = "#8ee4ff";
      gameCtx.shadowBlur = 14;
      gameCtx.fillStyle = "#a8ecff";
      gameCtx.fillRect(-7, -7, 14, 14);
      gameCtx.shadowBlur = 0;
      gameCtx.fillStyle = "#4d9dcb";
      gameCtx.fillRect(-3, -3, 6, 6);
    } else {
      gameCtx.rotate(item.angle);
      gameCtx.fillStyle = "#9099a8";
      gameCtx.strokeStyle = "#d2d8e2";
      gameCtx.lineWidth = 1.5;
      gameCtx.beginPath();
      gameCtx.moveTo(-11, -5);
      gameCtx.lineTo(-4, -12);
      gameCtx.lineTo(3, -8);
      gameCtx.lineTo(11, -3);
      gameCtx.lineTo(8, 7);
      gameCtx.lineTo(-1, 10);
      gameCtx.lineTo(-10, 5);
      gameCtx.closePath();
      gameCtx.fill();
      gameCtx.stroke();
    }
    gameCtx.restore();
  });

  gameCtx.save();
  gameCtx.translate(game.playerX, game.playerY);
  gameCtx.shadowColor = "#a7c7f5";
  gameCtx.shadowBlur = 16;
  gameCtx.fillStyle = "#e5edfc";
  gameCtx.beginPath();
  gameCtx.moveTo(0, -15);
  gameCtx.lineTo(12, 11);
  gameCtx.lineTo(0, 7);
  gameCtx.lineTo(-12, 11);
  gameCtx.closePath();
  gameCtx.fill();
  gameCtx.shadowBlur = 0;
  gameCtx.fillStyle = "#7ecbf1";
  gameCtx.beginPath();
  gameCtx.arc(0, 1, 3.5, 0, Math.PI * 2);
  gameCtx.fill();
  gameCtx.restore();
}

function updateGameHud() {
  $("#game-score").textContent = game.score;
  $("#game-lives").textContent = game.lives;
  $("#game-timer").textContent = Math.ceil(game.time);
}

function finishGame(won) {
  game.phase = won ? "won" : "lost";
  game.left = false;
  game.right = false;
  $("#game-start").disabled = true;
  $("#game-overlay-kicker").textContent = won ? "MISI SELESAI" : "MISI BERAKHIR";
  $("#game-overlay-title").textContent = won ? "Data berhasil diamankan!" : "Coba lagi, pilot";
  $("#game-overlay-copy").textContent = won
    ? `Semua paket data berhasil dikumpulkan. Wahana kembali dengan selamat. Orbit yang dipilih: ${game.orbit}.`
    : `Kamu mengamankan ${game.score} dari 5 paket data. Atur arah lebih cepat dan hindari puing. Orbit yang dipilih: ${game.orbit}.`;
  $("#game-lesson").textContent = game.challenge.lesson;
  $("#game-status").textContent = won ? "Misi berhasil diselesaikan." : "Misi gagal. Kamu bisa mencoba lagi.";
  gameOverlay.hidden = false;
  updateGameHud();
  drawGame(performance.now());
  $("#game-retry").focus();
}

function spawnGameItem() {
  const type = Math.random() < 0.62 ? "data" : "debris";
  game.items.push({
    type,
    x: 22 + Math.random() * 356,
    y: -16,
    speed: type === "data" ? 100 + Math.random() * 35 : 120 + Math.random() * 45,
    angle: Math.random() * Math.PI,
  });
}

function runGameFrame(now) {
  if (game.phase !== "playing") return;
  const delta = Math.max(0, Math.min((now - game.lastFrame) / 1000, 0.05));
  game.lastFrame = now;
  game.time = Math.max(0, game.time - delta);
  game.spawnTime += delta;

  if (game.left) game.playerX -= 220 * delta;
  if (game.right) game.playerX += 220 * delta;
  game.playerX = cl(game.playerX, 15, 385);

  if (game.spawnTime >= 0.78) {
    spawnGameItem();
    game.spawnTime = 0;
  }
  for (let i = game.items.length - 1; i >= 0; i--) {
    const item = game.items[i];
    item.y += item.speed * delta;
    item.angle += delta;
    if (item.y >= game.playerY - 16 && item.y <= game.playerY + 13 && Math.abs(item.x - game.playerX) < 20) {
      if (item.type === "data") {
        game.score++;
        $("#game-status").textContent = `Data berhasil diamankan: ${game.score} dari 5.`;
      } else {
        game.lives--;
        $("#game-status").textContent = `Puing antariksa dapat melaju sangat cepat. Sisa wahana: ${game.lives}.`;
      }
      game.items.splice(i, 1);
      updateGameHud();
      if (game.score >= 5) {
        finishGame(true);
        return;
      }
      if (game.lives <= 0) {
        finishGame(false);
        return;
      }
    } else if (item.y > 320) {
      game.items.splice(i, 1);
    }
  }

  updateGameHud();
  drawGame(now);
  if (game.time <= 0) {
    finishGame(false);
    return;
  }
  requestAnimationFrame(runGameFrame);
}

function startGame() {
  if (!game.challenge || !game.orbit) return;
  game.phase = "playing";
  $("#game-start").disabled = true;
  game.score = 0;
  game.lives = 3;
  game.time = 30;
  game.playerX = 200;
  game.items = [];
  game.spawnTime = 0;
  game.lastFrame = performance.now();
  game.left = false;
  game.right = false;
  $("#game-status").textContent = "Misi berjalan. Kumpulkan 5 paket data.";
  gameOverlay.hidden = true;
  updateGameHud();
  gameCanvas.focus();
  requestAnimationFrame(runGameFrame);
}

function loadOrbitChallenge() {
  game.phase = "ready";
  game.items = [];
  game.score = 0;
  game.lives = 3;
  game.time = 30;
  game.playerX = 200;
  game.spawnTime = 0;
  game.left = false;
  game.right = false;
  game.orbit = null;
  game.challenge = orbitChallenges[orbitChallengeIndex];
  $("#orbit-stage").textContent = `TAHAP ${orbitChallengeIndex + 1} · PILIH ORBIT YANG TEPAT`;
  $("#orbit-brief").textContent = game.challenge.prompt;
  $("#orbit-feedback").textContent = "Pilih orbit untuk membuka misi.";
  $("#orbit-feedback").className = "";
  orbitChoiceButtons.forEach((button) => {
    button.disabled = false;
    button.classList.remove("is-correct", "is-incorrect");
  });
  $("#game-start").disabled = true;
  $("#game-status").textContent = "Selesaikan briefing orbit sebelum peluncuran.";
  gameOverlay.hidden = true;
  updateGameHud();
  drawGame(performance.now());
}

orbitChoiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const feedback = $("#orbit-feedback");
    orbitChoiceButtons.forEach((choice) =>
      choice.classList.remove("is-incorrect"),
    );
    if (button.dataset.orbit !== game.challenge.answer) {
      button.classList.add("is-incorrect");
      feedback.className = "is-incorrect";
      feedback.textContent = `Belum tepat. ${game.challenge.lesson} Coba pilih lagi.`;
      return;
    }
    game.orbit = button.dataset.orbit;
    button.classList.add("is-correct");
    orbitChoiceButtons.forEach((choice) => (choice.disabled = true));
    feedback.className = "is-correct";
    feedback.textContent = `Tepat! ${game.challenge.lesson}`;
    $("#game-start").disabled = false;
    $("#game-status").textContent = "Briefing selesai. Siap mengumpulkan data.";
    drawGame(performance.now());
  });
});
$("#game-start").addEventListener("click", startGame);
$("#game-retry").addEventListener("click", () => {
  orbitChallengeIndex = (orbitChallengeIndex + 1) % orbitChallenges.length;
  loadOrbitChallenge();
});
window.addEventListener("keydown", (event) => {
  if (game.phase !== "playing") return;
  const key = event.key.toLowerCase();
  if (["arrowleft", "a", "arrowright", "d"].includes(key)) event.preventDefault();
  if (key === "arrowleft" || key === "a") game.left = true;
  if (key === "arrowright" || key === "d") game.right = true;
});
window.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  if (key === "arrowleft" || key === "a") game.left = false;
  if (key === "arrowright" || key === "d") game.right = false;
});
window.addEventListener("blur", () => {
  game.left = false;
  game.right = false;
});
document.querySelectorAll(".game-direction").forEach((button) => {
  const direction = button.dataset.move;
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    game[direction] = true;
    button.setPointerCapture(event.pointerId);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((type) =>
    button.addEventListener(type, () => {
      game[direction] = false;
    }),
  );
});
new ResizeObserver(resizeGameCanvas).observe(gameCanvas);
window.addEventListener("resize", resizeGameCanvas);
loadOrbitChallenge();
/* ---------- misi ---------- */
$("#cs").innerHTML = MISSION_DATA.map(
  (mission, i) =>
    `<a class="ms" href="misi.html?mission=${mission.id}" style="--mission-image: url('${mission.hero}')" aria-label="Baca detail misi ${mission.name}"><span class="ms-date">${mission.date}</span><span class="ms-index" aria-hidden="true">0${i + 1}</span><span class="ms-kicker">ARSIP MISI ANTARIKSA</span><h3>${mission.name}</h3><p>${mission.summary}</p><span class="ms-link">Jelajahi misi <b aria-hidden="true">↗</b></span></a>`,
).join("");
document.querySelectorAll(".ms").forEach((c) => {
  c.onpointermove = (e) => {
    const b = c.getBoundingClientRect(),
      x = (e.clientX - b.left) / b.width,
      y = (e.clientY - b.top) / b.height;
    c.style.setProperty("--ry", (x - 0.5) * 14 + "deg");
    c.style.setProperty("--rx", (0.5 - y) * 14 + "deg");
    c.style.setProperty("--mx", x * 100 + "%");
    c.style.setProperty("--my", y * 100 + "%");
  };
  c.onpointerleave = () => {
    c.style.setProperty("--rx", "0deg");
    c.style.setProperty("--ry", "0deg");
  };
});
/* satelit & ISS */
const SA = [
  [
    "Navigasi (GPS)",
    "Orbit menengah ±20.200 km dengan ±30 satelit. Ponsel menghitung posisinya dari selisih waktu sinyal minimal empat satelit. Dipakai untuk peta, ojek online, pelayaran, dan penyelarasan waktu jaringan.",
  ],
  [
    "Cuaca",
    "Orbit geostasioner dan kutub. Satelit seperti Himawari (Jepang) memantau awan di kawasan Asia–Pasifik termasuk Indonesia, untuk prakiraan dan peringatan siklon.",
  ],
  [
    "Komunikasi",
    "Orbit geostasioner ±35.786 km. Menyiarkan televisi, internet, dan telepon, termasuk satelit Palapa Indonesia sejak 1976. Sinyal pulang-pergi memberi jeda sekitar setengah detik.",
  ],
  [
    "Pengamatan Bumi",
    "Orbit rendah. Program Landsat sejak 1972 memantau tutupan lahan, deforestasi, banjir, dan pertanian dari antariksa.",
  ],
  [
    "Ilmiah",
    "Teleskop antariksa seperti Hubble dan Webb, serta pengamat Matahari. Bebas dari gangguan atmosfer untuk riset astronomi.",
  ],
];
function sa(i) {
  document
    .querySelectorAll("#stb button")
    .forEach((b, j) => b.classList.toggle("on", i == j));
  $("#sti").innerHTML = `<b>${SA[i][0]}.</b> ${SA[i][1]}`;
}
$("#stb").innerHTML = SA.map((x) => `<button class="sm">${x[0]}</button>`).join(
  "",
);
document
  .querySelectorAll("#stb button")
  .forEach((b, i) => (b.onclick = () => sa(i)));
sa(0);
$("#iss").innerHTML = [
  [400, "km", "Ketinggian rata-rata orbit"],
  [28000, "km/jam", "Kecepatan mengelilingi Bumi"],
  [92, "menit", "Waktu satu putaran penuh"],
]
  .map(
    (x) =>
      `<div class="dt" style="text-align:center"><div class="cn" data-n="${x[0]}">0</div><b>${x[1]}</b><p>${x[2]}</p></div>`,
  )
  .join("");
const co = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      const t = e.target;
      if (!e.isIntersecting || t.d) return;
      t.d = 1;
      const n = +t.dataset.n,
        t0 = performance.now();
      (function f(x) {
        const p = cl((x - t0) / 1600);
        t.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString(
          "id-ID",
        );
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    }),
  { threshold: 0.6 },
);
document.querySelectorAll(".cn").forEach((e) => co.observe(e));
mountKnowledgeCheck("#satellite-quiz", {
  kicker: "PUSAT KENDALI · CEK PEMAHAMAN",
  title: "Membaca orbit satelit",
  intro: "Gunakan petunjuk tentang ketinggian dan gerak satelit untuk menjawab tantangan singkat ini.",
  badge: "Navigator Orbit",
  takeaway: "Orbit dipilih sesuai tugas satelit, bukan sekadar seberapa jauh ia terbang.",
  questions: [
    {
      prompt: "Satelit navigasi GPS umumnya beroperasi di jenis orbit apa?",
      options: ["LEO, orbit rendah", "MEO, orbit menengah", "GEO, orbit geostasioner", "Orbit Bulan"],
      answer: 1,
      explanation: "Konstelasi GPS berada di MEO, sekitar 20.200 km di atas Bumi.",
    },
    {
      prompt: "Mengapa satelit geostasioner tampak tetap di atas wilayah yang sama?",
      options: [
        "Tidak bergerak mengelilingi Bumi",
        "Mengorbit searah rotasi Bumi dengan periode yang sama",
        "Berada di luar pengaruh gravitasi",
        "Selalu berada tepat di atas Kutub Utara",
      ],
      answer: 1,
      explanation: "Periode orbit GEO cocok dengan rotasi Bumi, sehingga satelit tampak diam relatif terhadap permukaan.",
    },
    {
      prompt: "ISS berada di orbit rendah. Kira-kira berapa lama satu putaran Bumi?",
      options: ["Sekitar 90 menit", "Sekitar 24 jam", "Sekitar 30 hari", "Sekitar satu tahun"],
      answer: 0,
      explanation: "Pada ketinggian sekitar 400 km, ISS melaju sangat cepat dan mengorbit Bumi kira-kira setiap 90 menit.",
    },
  ],
});
