/* Halaman Teleskop: linimasa horizontal, slider kekuatan, spektrum, jenis teleskop */
/* ---------- teleskop ---------- */
/* ---------- ilustrasi SVG (sinar cahaya beranimasi) ---------- */
const hx = (cx, cy, r) =>
  Array.from({ length: 6 }, (_, k) => {
    const t = (Math.PI / 3) * k + Math.PI / 6;
    return (cx + r * Math.cos(t)).toFixed(1) + "," + (cy + r * Math.sin(t)).toFixed(1);
  }).join(" ");
const tx = (x, y, t, an = "middle") => `<text x="${x}" y="${y}" font-size="9" fill="#8f97b8" text-anchor="${an}" font-family="inherit">${t}</text>`;
const GL = 'fill="#cfe6ff44" stroke="#cfe6ff"',
  TB = 'fill="#6ea8ff22" stroke="#6ea8ff"';
const ray = (d) => `<path class="ray" d="${d}"/>`;
const stars = [[30, 30], [70, 16], [250, 24], [290, 50], [40, 160], [280, 150]].map(([x, y], i) => `<circle class="tw" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join("");
const IL = [
  /* Galileo: refraktor lensa */
  () => `<svg viewBox="0 0 320 190" role="img" aria-label="Diagram teleskop refraktor Galileo">${stars}<circle cx="40" cy="48" r="8" fill="#e8c887"/><circle cx="58" cy="44" r="1.8" fill="#fff"/><circle cx="24" cy="58" r="1.8" fill="#fff"/><rect x="70" y="80" width="190" height="30" rx="6" ${TB}/><path d="M80 70q15 25 0 50q-15-25 0-50z" ${GL}/><path d="M232 78q9 17 0 34M246 78q-9 17 0 34" stroke="#cfe6ff" fill="none"/>${ray("M10 84H82L238 90H300")}${ray("M10 95H300")}${ray("M10 106H82L238 100H300")}<ellipse cx="302" cy="95" rx="9" ry="6" fill="#fff"/><circle cx="304" cy="95" r="3" fill="#2a3a7a"/>${tx(80,134,"Lensa objektif")}${tx(240,134,"Okuler cekung")}${tx(300,118,"Mata")}${tx(160,170,"Lensa membiaskan cahaya")}</svg>`,
  /* Newton: reflektor cermin */
  () => `<svg viewBox="0 0 320 190" role="img" aria-label="Diagram teleskop reflektor Newton">${stars}<rect x="40" y="70" width="210" height="60" rx="6" ${TB}/><path d="M250 72q-18 28 0 56" stroke="#cfe6ff" stroke-width="4" fill="none"/><path d="M88 108L104 92" stroke="#cfe6ff" stroke-width="4"/><rect x="92" y="52" width="8" height="18" fill="#cfe6ff66" stroke="#cfe6ff"/>${ray("M10 82H248L98 100")}${ray("M10 118H248L98 100")}${ray("M97 98V54")}<ellipse cx="96" cy="40" rx="9" ry="6" fill="#fff"/><circle cx="96" cy="38" r="3" fill="#2a3a7a"/>${tx(250,148,"Cermin utama (cekung)","end")}${tx(96,148,"Cermin datar")}${tx(128,50,"Okuler","start")}${tx(160,176,"Cermin memantulkan, tanpa warna pelangi")}</svg>`,
  /* Hooker: kubah observatorium */
  () => `<svg viewBox="0 0 320 190" role="img" aria-label="Ilustrasi kubah teleskop Hooker di Mount Wilson">${stars}<path d="M0 165L60 118L100 142L150 96L200 140L250 110L320 165z" fill="#ffffff0a"/><rect x="90" y="125" width="140" height="40" ${TB}/><path d="M90 125a70 70 0 0 1 140 0z" ${TB}/><rect x="154" y="56" width="12" height="70" fill="#04050d" stroke="#6ea8ff"/><path d="M158 150L204 40" stroke="#cfe6ff" stroke-width="9" stroke-linecap="round"/>${ray("M290 8L212 34")}<path d="M120 165h80" stroke="#cfe6ff" stroke-width="3"/>${tx(160,184,"Kubah Mount Wilson, cermin 2,5 m")}${tx(262,20,"Galaksi jauh")}</svg>`,
  /* Hubble: teleskop antariksa */
  () => `<svg viewBox="0 0 320 190" role="img" aria-label="Ilustrasi teleskop antariksa Hubble">${stars}<circle cx="160" cy="350" r="215" fill="#1f5fbf55" stroke="#6ea8ff"/><rect x="70" y="80" width="62" height="28" rx="4" fill="#9aa6c8" stroke="#cfe6ff"/><rect x="132" y="68" width="100" height="52" rx="9" fill="#d6dcf0" stroke="#fff"/><rect x="146" y="22" width="40" height="42" fill="#2a3a7a" stroke="#6ea8ff"/><rect x="146" y="124" width="40" height="42" fill="#2a3a7a" stroke="#6ea8ff"/><path d="M156 22v42M166 22v42M176 22v42M156 124v42M166 124v42M176 124v42" stroke="#6ea8ff88"/><path d="M220 68l16-26" stroke="#cfe6ff"/><circle cx="238" cy="38" r="5" fill="#cfe6ff"/>${ray("M8 86H70")}${ray("M8 94H70")}${ray("M8 102H70")}${tx(100,70,"Cermin 2,4 m")}${tx(160,184,"Di atas atmosfer, ±540 km dari Bumi")}</svg>`,
  /* Webb: cermin emas + pelindung surya */
  () => {
    const c = [];
    for (let k = 0; k < 6; k++) { const t = (Math.PI / 3) * k; c.push([160 + 28 * Math.cos(t), 62 + 28 * Math.sin(t)]); }
    for (let k = 0; k < 6; k++) { const t = (Math.PI / 3) * k; c.push([160 + 48.5 * Math.cos(t), 62 + 48.5 * Math.sin(t)]); const u = t + Math.PI / 6; c.push([160 + 42 * Math.cos(u), 62 + 42 * Math.sin(u)]); }
    const sh = [0, 1, 2, 3, 4].map((i) => `<path d="M40 ${150 - i * 5}H280L250 ${172 - i * 5}H70z" fill="#9fc0ff22" stroke="#9fc0ff99"/>`).join("");
    return `<svg viewBox="0 0 320 190" role="img" aria-label="Ilustrasi teleskop James Webb">${stars}${sh}${c.map(([x, y]) => `<polygon points="${hx(x, y, 15)}" fill="#ffd24a" fill-opacity=".85" stroke="#8a6a10"/>`).join("")}<circle cx="160" cy="62" r="3" fill="#fff"/><circle cx="22" cy="150" r="14" fill="#ffcf6a"/>${ray("M40 146H70")}${ray("M38 156H70")}${tx(160,12,"18 segmen cermin berlapis emas")}${tx(160,186,"Pelindung surya 5 lapis menahan panas Matahari")}</svg>`;
  },
];
const telescopePhotos = [
  {
    src: "assets/img/telescope-galileo.jpg",
    alt: "Dua teleskop asli Galileo yang dipamerkan di Museo Galileo, Florence",
    credit: "Zde · CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Galilei_telescopes,_Museo_Galileo,_Florence,_Inv._242,_2428,_224088.jpg",
  },
  {
    src: "assets/img/telescope-newton.jpg",
    alt: "Replika teleskop reflektor Newton tahun 1672 di Whipple Museum",
    credit: "Andrew Dunn · CC BY-SA 2.0",
    source: "https://commons.wikimedia.org/wiki/File:NewtonsTelescopeReplica.jpg",
    fit: "contain",
  },
  {
    src: "assets/img/telescope-hooker.jpg",
    alt: "Teleskop Hooker 100 inci di Mount Wilson Observatory",
    credit: "Antony-22 · CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Hooker_Telescope_Mount_Wilson_2019.jpg",
    fit: "contain",
  },
  {
    src: "assets/img/telescope-hubble.jpg",
    alt: "Teleskop Hubble dalam posisi sebelum dilepas dari pesawat Discovery",
    credit: "NASA/JSC · NASA Image and Video Library",
    source: "https://images.nasa.gov/details/s31-10-018",
  },
  {
    src: "assets/img/telescope-webb.jpg",
    alt: "Teleskop James Webb selesai dirakit di ruang bersih Northrop Grumman",
    credit: "NASA/Chris Gunn · CC BY 2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:NASA%27s_James_Webb_Space_Telescope.jpg",
    fit: "contain",
  },
];
const T = [
  ["1609", "Teleskop Galileo", "Refraktor", 4,
    "Galileo menyempurnakan alat buatan pembuat kacamata Belanda lalu mengarahkannya ke langit: kawah Bulan, fase Venus, dan empat bulan Jupiter.",
    "Lensa objektif membiaskan cahaya ke satu titik fokus, lalu lensa okuler memperbesar bayangannya.",
    "±4 cm", "Alat sederhana yang mengubah cara manusia memandang langit.", "Padua, Italia",
    "Teleskop terbaiknya hanya memperbesar sekitar 20 kali, tetapi cukup untuk melihat empat bulan terbesar Jupiter.",
    null],
  ["1668", "Reflektor Newton", "Reflektor", 3.3,
    "Newton memakai cermin cekung, bukan lensa, untuk menghindari warna pelangi (aberasi kromatik) pada refraktor.",
    "Cermin utama memantulkan cahaya ke cermin datar kecil yang mengarahkannya ke okuler di sisi tabung.",
    "±3,3 cm", "Cermin menggantikan lensa, dan desain ini masih dipakai sampai sekarang.", "Inggris",
    "Cermin pertamanya dibuat dari logam (speculum), bukan kaca.",
    null],
  ["1917", "Hooker, Mount Wilson", "Reflektor raksasa", 250,
    "Cermin kaca 100 inci dipoles bertahun-tahun dan dipasang di gunung. Dari sini Edwin Hubble menunjukkan bahwa ada galaksi lain.",
    "Cermin besar mengumpulkan jauh lebih banyak cahaya; lokasi di ketinggian membuat udara lebih jernih.",
    "2,5 m", "Teleskop terbesar di dunia yang membuktikan alam semesta jauh lebih luas.", "California, AS (±1.700 m)",
    "Menjadi teleskop terbesar di dunia sampai tahun 1948.",
    null],
  ["1990", "Hubble", "Teleskop antariksa", 240,
    "Diluncurkan dengan pesawat ulang-alik Discovery dan mengorbit ±540 km di atas Bumi, di atas gangguan atmosfer.",
    "Cermin 2,4 m mengumpulkan cahaya tampak, ultraviolet, dan inframerah dekat dengan gambar yang tajam.",
    "2,4 m", "Mata di orbit yang melihat tanpa gangguan atmosfer.", "Orbit ±540 km",
    "Cerminnya sempat cacat saat diluncurkan, lalu diperbaiki astronot pada misi servis 1993.",
    {
      src: "https://images-assets.nasa.gov/video/GSFC_20190511_HST_m13186_SM4_Overview/GSFC_20190511_HST_m13186_SM4_Overview~mobile.mp4",
      title: "Servicing Mission 4: merawat Teleskop Hubble",
      caption:
        "Arsip NASA tentang misi Space Shuttle Atlantis untuk memperbaiki dan meningkatkan instrumen Hubble.",
      poster:
        "https://images-assets.nasa.gov/video/GSFC_20190511_HST_m13186_SM4_Overview/GSFC_20190511_HST_m13186_SM4_Overview~large.jpg",
      captions:
        "https://images-assets.nasa.gov/video/GSFC_20190511_HST_m13186_SM4_Overview/GSFC_20190511_HST_m13186_SM4_Overview.vtt",
    }],
  ["2021", "James Webb", "Teleskop inframerah", 650,
    "Diluncurkan 25 Desember 2021. Cermin 18 segmen berlapis emas dilipat saat peluncuran dan dibuka di antariksa, di titik L2 ±1,5 juta km dari Bumi.",
    "Pelindung surya seukuran lapangan tenis menjaga instrumen sangat dingin agar bisa mendeteksi inframerah dari galaksi paling awal.",
    "6,5 m", "Teleskop terbesar di antariksa yang menatap galaksi paling awal.", "Titik L2, ±1,5 juta km",
    "Lapisan emas pada cermin tebalnya hanya sekitar 100 nanometer.",
    {
      src: "https://images-assets.nasa.gov/video/1511201_JWST_L-D_Apvd_Final/1511201_JWST_L-D_Apvd_Final~mobile.mp4",
      title: "James Webb: perjalanan dan proses deploy",
      caption:
        "Dokumenter NASA 12 menit mengenai peluncuran, lintasan, dan rangkaian pembukaan observatorium Webb.",
      poster:
        "https://images-assets.nasa.gov/video/1511201_JWST_L-D_Apvd_Final/1511201_JWST_L-D_Apvd_Final~large.jpg",
    }],
];
const vid = (v) =>
  v
    ? `<figure class="documentary-card"><div class="documentary-frame"><video controls preload="none" poster="${v.poster}"><source src="${v.src}" type="video/mp4" />${v.captions ? `<track kind="captions" src="${v.captions}" srclang="en" label="English" />` : ""}Browser Anda tidak mendukung pemutar video.</video></div><figcaption><strong>${v.title}</strong><span>${v.caption}</span></figcaption></figure>`
    : "";
$("#tr").innerHTML =
  `<div class="pn i"><div class="yr">∞</div><h2 style="margin:.4rem 0">Evolusi <span>Teleskop</span></h2><p><b>Apa itu teleskop?</b> Alat yang mengumpulkan cahaya dari objek jauh lalu memfokuskannya agar tampak lebih terang dan terperinci. Kekuatan utamanya bukan perbesaran, melainkan diameter pengumpul cahaya. Geser terus ke bawah →</p></div>` +
  T.map(
    (t, i) => {
      const photo = telescopePhotos[i];
      return `<article class="pn lg"><div class="pv"><figure class="telescope-photo${photo.fit ? ` telescope-photo--${photo.fit}` : ""}"><img src="${photo.src}" alt="${photo.alt}" /><figcaption>${photo.credit} · <a href="${photo.source}" target="_blank" rel="noopener noreferrer">Sumber foto</a></figcaption></figure><section class="optics-illustration" aria-label="Animasi cara kerja ${t[1]}"><h4>ANIMASI CARA KERJA</h4><div class="ill">${IL[i]()}</div></section>${vid(t[10])}</div><div class="pt"><div class="yr">${t[0]}</div><h3>${t[1]}</h3><p class="tg">${t[7]}</p><div class="chips"><span>${t[2]}</span><span>Ø ${t[6]}</span><span>${t[8]}</span></div><h4>BAGAIMANA TERCIPTA</h4><p>${t[4]}</p><h4>CARA KERJA</h4><p>${t[5]}</p><div class="fun"><b>Tahukah kamu?</b> ${t[9]}</div><div class="dm"><i style="width:${((Math.log10(t[3]) - 0.4) / (Math.log10(650) - 0.4)) * 100}%"></i></div></div></article>`;
    },
  ).join("");
const vt = $("#vtypes");
if (vt)
  vt.innerHTML = vid({
    src: "https://images-assets.nasa.gov/video/NHQ_2020_0429_AskNASA_202_Hubble/NHQ_2020_0429_AskNASA_202_Hubble~mobile.mp4",
    title: "Apa yang diungkap Hubble tentang alam semesta?",
    caption:
      "Diskusi NASA tentang penemuan dan citra observatorium Hubble selama tiga dekade.",
    poster:
      "https://images-assets.nasa.gov/video/NHQ_2020_0429_AskNASA_202_Hubble/NHQ_2020_0429_AskNASA_202_Hubble~large.jpg",
  });
/* teleskop */
const AP = [
  ["Mata", 0.7],
  ["Galileo", 4],
  ["Hooker", 250],
  ["Hubble", 240],
  ["Webb", 650],
];
$("#apb").innerHTML = AP.map(
  (a) => `<button class="sm" data-d="${a[1]}">${a[0]}</button>`,
).join("");
function apr() {
  const d = Math.pow(10, $("#ap").value / 100),
    n = Math.round(Math.pow(d / 0.7, 2));
  $("#apo").innerHTML =
    `Diameter pengumpul cahaya <b>${d < 10 ? d.toFixed(1) : Math.round(d)} cm</b> mengumpulkan <b>${n.toLocaleString("id-ID")}×</b> lebih banyak cahaya daripada pupil mata gelap (±0,7 cm). Luas bukaan naik dengan kuadrat diameter, jadi cermin dua kali lebih lebar menangkap empat kali lebih banyak cahaya.`;
}
$("#ap").oninput = apr;
document.querySelectorAll("#apb button").forEach(
  (b) =>
    (b.onclick = () => {
      $("#ap").value = Math.log10(b.dataset.d) * 100;
      apr();
    }),
);
apr();
const SP = [
  [
    "Radio",
    "#8e5bd6",
    "FAST (Tiongkok, piringan 500 m) dan ALMA (Chili) menangkap gelombang radio dari gas dingin, pulsar, dan galaksi jauh yang tak tampak oleh cahaya biasa.",
  ],
  [
    "Inframerah",
    "#c0392b",
    "James Webb menembus awan debu untuk melihat bintang yang baru lahir. Cahaya galaksi paling awal tergeser ke inframerah karena alam semesta memuai.",
  ],
  [
    "Cahaya tampak",
    "#2e9d6a",
    "Teleskop Galileo, Hooker, dan kamera Hubble menangkap apa yang juga bisa dilihat mata, tetapi jauh lebih terang dan tajam.",
  ],
  [
    "Ultraviolet",
    "#3a6fd8",
    "Hubble mengamati bintang panas dan atmosfer planet di ultraviolet. Sebagian besar sinar ini terserap atmosfer Bumi, sehingga perlu teleskop di antariksa.",
  ],
  [
    "Sinar-X",
    "#5a3fb8",
    "Teleskop Chandra (NASA, 1999) melihat gas jutaan derajat di sekitar lubang hitam dan sisa supernova. Atmosfer Bumi menghalangi sinar-X.",
  ],
];
function sp(i) {
  document
    .querySelectorAll("#spb button")
    .forEach((b, j) => b.classList.toggle("on", i == j));
  $("#spi").innerHTML = `<b>${SP[i][0]}.</b> ${SP[i][2]}`;
}
$("#spb").innerHTML = SP.map(
  (x, i) => `<button style="background:${x[1]}">${x[0]}</button>`,
).join("");
document
  .querySelectorAll("#spb button")
  .forEach((b, i) => (b.onclick = () => sp(i)));
sp(2);
$("#jn").innerHTML = [
  [
    "Refraktor (lensa)",
    "Cahaya dibiaskan lensa objektif. Sederhana dan kontras baik, tetapi lensa besar berat, melengkung oleh beratnya sendiri, dan menimbulkan warna pelangi. Batas praktisnya sekitar 1 m (Yerkes, 102 cm).",
  ],
  [
    "Reflektor (cermin)",
    "Cahaya dipantulkan cermin cekung. Cermin bisa disangga dari belakang sehingga dapat dibuat sangat besar, hingga ±10 m pada teleskop Keck.",
  ],
  [
    "Teleskop radio",
    "Piringan besar mengumpulkan gelombang radio. Bisa bekerja siang dan malam serta menembus awan.",
  ],
  [
    "Teleskop antariksa",
    "Berada di atas atmosfer sehingga gambar tidak kabur dan bisa menangkap sinar yang terserap udara. Mahal dan sulit diperbaiki, meski Hubble pernah diservis astronot.",
  ],
]
  .map((x) => dt(...x))
  .join("");
const tr = $("#tr");
function ts() {
  const w = pr($("#trk"));
  tr.style.transform = `translateX(${-w * Math.max(0, tr.scrollWidth - innerWidth + 60)}px)`;
  $("#tl").style.width = w * 100 + "%";
}
addEventListener("scroll", ts, { passive: true });
addEventListener("resize", ts);
ts();
mountKnowledgeCheck("#telescope-quiz", {
  kicker: "TELESKOP · CEK PEMAHAMAN",
  title: "Seberapa tajam pengamatanmu?",
  intro: "Coba terapkan prinsip pengumpulan cahaya, optik, dan pengamatan inframerah.",
  badge: "Pengamat Langit",
  takeaway: "Teleskop mengumpulkan dan memfokuskan cahaya; setiap desain dan panjang gelombang membuka jendela berbeda ke alam semesta.",
  questions: [
    {
      prompt: "Apa faktor utama yang menentukan banyaknya cahaya yang bisa dikumpulkan teleskop?",
      options: [
        "Diameter lensa atau cermin utamanya",
        "Panjang tabung teleskop saja",
        "Warna teleskop",
        "Kecepatan Bumi berputar",
      ],
      answer: 0,
      explanation: "Luas bukaan bertambah sebanding dengan kuadrat diameter, sehingga teleskop berdiameter lebih besar menangkap lebih banyak cahaya.",
    },
    {
      prompt: "Mengapa banyak teleskop besar modern menggunakan cermin?",
      options: [
        "Cermin membuat cahaya tampak lebih berwarna",
        "Cermin besar dapat ditopang dari belakang dan memantulkan cahaya",
        "Cermin tidak membutuhkan fokus",
        "Cermin hanya bekerja di siang hari",
      ],
      answer: 1,
      explanation: "Cermin dapat disangga dari belakang, sehingga praktis dibuat besar untuk mengumpulkan cahaya redup.",
    },
    {
      prompt: "Mengapa James Webb mengamati alam semesta terutama dalam inframerah?",
      options: [
        "Inframerah dapat membantu melihat objek dingin dan cahaya awal yang tergeser",
        "Inframerah selalu lebih terang dari cahaya tampak",
        "Debu antariksa hanya memancarkan cahaya tampak",
        "Inframerah tidak membutuhkan cermin",
      ],
      answer: 0,
      explanation: "Inframerah membantu Webb mengamati objek dingin dan cahaya galaksi jauh yang teregang akibat pemuaian alam semesta.",
    },
  ],
});
