const missionId = new URLSearchParams(window.location.search).get("mission");
const mission = MISSION_DATA.find((item) => item.id === missionId);
const page = document.querySelector("#mission-page");

if (!mission) {
  document.title = "Misi tidak ditemukan · Astraloka";
  page.innerHTML = `
    <section class="mission-not-found">
      <span class="mission-kicker">ARSIP MISI ANTARIKSA</span>
      <h1>Misi tidak ditemukan</h1>
      <p>Pilih salah satu misi dari arsip untuk membaca kisah lengkapnya.</p>
      <a class="mission-back" href="antariksa.html#missions">← Kembali ke jejak misi</a>
    </section>
  `;
} else {
  document.title = `${mission.name} · Astraloka`;
  page.innerHTML = `
    <section class="mission-hero" style="--mission-image: url('${mission.hero}')" aria-labelledby="mission-title">
      <div class="mission-hero-content">
        <a class="mission-back" href="antariksa.html#missions">← Kembali ke jejak misi</a>
        <span class="mission-kicker">${mission.date} · ARSIP MISI ANTARIKSA</span>
        <h1 id="mission-title">${mission.name}</h1>
        <p>${mission.summary}</p>
        <a class="mission-scroll" href="#mission-story">Jelajahi kronologi <span aria-hidden="true">↓</span></a>
      </div>
      <span class="mission-hero-credit">Dokumentasi: NASA</span>
    </section>
    <section class="mission-body" id="mission-story">
      <div class="mission-stats rv">
        ${mission.stats.map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("")}
      </div>
      <article class="mission-intro rv">
        <span class="mission-kicker">GAMBARAN MISI</span>
        <h2>Perjalanan yang mengubah cara kita memahami antariksa</h2>
        <p>${mission.intro}</p>
      </article>
      <section class="mission-section rv" aria-labelledby="mission-timeline-title">
        <div class="mission-section-heading">
          <span class="mission-kicker">DARI PELUNCURAN HINGGA TUJUAN</span>
          <h2 id="mission-timeline-title">Kronologi misi</h2>
        </div>
        <ol class="mission-timeline">
          ${mission.timeline.map((step) => `<li><time>${step.date}</time><div><h3>${step.title}</h3><p>${step.body}</p></div></li>`).join("")}
        </ol>
      </section>
      <section class="mission-section rv" aria-label="Rincian dan hasil misi">
        <div class="mission-detail-grid">
          ${mission.details.map((detail) => `<article class="mission-detail-card"><span aria-hidden="true">✦</span><h3>${detail.title}</h3><p>${detail.body}</p></article>`).join("")}
        </div>
      </section>
      <section class="mission-section rv" aria-label="Tantangan pemahaman misi">
        <div id="mission-quiz"></div>
      </section>
      <section class="mission-section rv" aria-labelledby="mission-media-title">
        <div class="mission-section-heading">
          <span class="mission-kicker">ARSIP VISUAL</span>
          <h2 id="mission-media-title">Dokumentasi misi</h2>
          <p>Foto dan rekaman dari arsip NASA, dengan keterangan untuk tiap dokumentasi.</p>
        </div>
        ${mission.video ? `
          <figure class="mission-video">
            <video controls preload="none" poster="${mission.photos[0].src}">
              <source src="${mission.video.src}" type="video/mp4" />
              Browser Anda tidak mendukung pemutar video.
            </video>
            <figcaption><strong>${mission.video.title}</strong><span>${mission.video.caption}</span></figcaption>
          </figure>
        ` : ""}
        <div class="mission-gallery">
          ${mission.photos.map((photo) => `<figure><img src="${photo.src}" alt="${photo.alt}" loading="lazy" /><figcaption>${photo.caption}</figcaption></figure>`).join("")}
        </div>
      </section>
      <aside class="mission-source rv">
        <span class="mission-kicker">BACA LEBIH LANJUT</span>
        <p>Materi dan dokumentasi terkait misi ini tersedia melalui sumber resmi:</p>
        <a href="${mission.source.href}" target="_blank" rel="noopener noreferrer">${mission.source.label} <span aria-hidden="true">↗</span></a>
      </aside>
      <a class="mission-back mission-back-bottom" href="antariksa.html#missions">← Kembali ke semua misi</a>
    </section>
  `;
      const missionQuizzes = {
        "sputnik-1": {
          title: "Mengapa Sputnik 1 menjadi tonggak sejarah?",
          intro: "Periksa kembali pencapaian satelit pertama dan sinyal yang dikirimkannya.",
          badge: "Arsiparis Antariksa",
          takeaway: "Sputnik membuktikan bahwa benda buatan manusia dapat ditempatkan di orbit Bumi.",
          questions: [
            {
              prompt: "Apa pencapaian utama Sputnik 1?",
              options: ["Satelit buatan pertama yang mengorbit Bumi", "Manusia pertama di Bulan", "Teleskop pertama di orbit", "Wahana pertama mendarat di Mars"],
              answer: 0,
              explanation: "Sputnik 1 diluncurkan Uni Soviet pada 1957 dan menjadi satelit buatan pertama di orbit Bumi.",
            },
            {
              prompt: "Apa yang dipancarkan pemancar Sputnik 1?",
              options: ["Foto berwarna", "Sinyal radio berbunyi bip", "Siaran televisi langsung", "Peta permukaan Bulan"],
              answer: 1,
              explanation: "Pemancarnya mengirim rangkaian nada radio yang dapat dipantau stasiun di Bumi.",
            },
          ],
        },
        "vostok-1": {
          title: "Penerbangan pertama manusia",
          intro: "Uji pemahamanmu tentang penerbangan Yuri Gagarin dan cara ia kembali ke Bumi.",
          badge: "Kosmonaut Muda",
          takeaway: "Vostok 1 menguji penerbangan manusia, sistem otomatis, komunikasi, dan prosedur kembali dari orbit.",
          questions: [
            {
              prompt: "Siapa kosmonaut yang dibawa Vostok 1 ke orbit?",
              options: ["Yuri Gagarin", "Neil Armstrong", "Valentina Tereshkova", "Alexei Leonov"],
              answer: 0,
              explanation: "Yuri Gagarin menjadi manusia pertama yang melakukan penerbangan ke luar angkasa pada 12 April 1961.",
            },
            {
              prompt: "Bagaimana Gagarin mendarat setelah penerbangan Vostok 1?",
              options: ["Tetap di dalam kapsul hingga menyentuh tanah", "Keluar dari kapsul dan turun dengan parasut", "Mendarat di laut dengan sayap", "Dijemput wahana lain di orbit"],
              answer: 1,
              explanation: "Pada ketinggian sekitar 7 km, Gagarin melontarkan diri dari kapsul dan mendarat menggunakan parasut.",
            },
          ],
        },
        "apollo-11": {
          title: "Pendaratan di Bulan",
          intro: "Ingat kembali pembagian tugas kru Apollo 11 dan langkah bersejarah di permukaan Bulan.",
          badge: "Penjelajah Bulan",
          takeaway: "Apollo 11 adalah misi tim: sebagian kru turun ke Bulan, sementara satu astronaut menjaga wahana di orbit.",
          questions: [
            {
              prompt: "Siapa dua astronaut yang turun ke permukaan Bulan dengan Eagle?",
              options: ["Neil Armstrong dan Buzz Aldrin", "Buzz Aldrin dan Michael Collins", "Neil Armstrong dan Michael Collins", "Michael Collins dan Yuri Gagarin"],
              answer: 0,
              explanation: "Armstrong dan Aldrin turun dengan modul lunar Eagle; Collins tetap mengorbit Bulan di Columbia.",
            },
            {
              prompt: "Apa tugas Michael Collins saat Armstrong dan Aldrin berada di Bulan?",
              options: ["Mengemudikan rover di permukaan", "Menjaga modul komando di orbit Bulan", "Mengendalikan pusat peluncuran", "Mengoperasikan wahana di Mars"],
              answer: 1,
              explanation: "Collins tetap di modul komando Columbia, mengorbit Bulan dan menunggu kedua rekannya kembali.",
            },
          ],
        },
        "voyager-1": {
          title: "Menjelajah ke ruang antarbintang",
          intro: "Pikirkan bagaimana Voyager memanfaatkan planet besar dan membawa pesan dari Bumi.",
          badge: "Penjelajah Antarbintang",
          takeaway: "Wahana antariksa dapat mengumpulkan data bertahun-tahun setelah kunjungan singkat ke planet.",
          questions: [
            {
              prompt: "Bagaimana Voyager 1 dapat mengubah kecepatan dan arah saat melewati planet?",
              options: ["Dengan bantuan gravitasi planet", "Dengan sayap surya", "Dengan mendarat di planet", "Dengan ditarik satelit GPS"],
              answer: 0,
              explanation: "Lintasan dekat planet dapat memanfaatkan bantuan gravitasi untuk mengubah arah dan kecepatan wahana.",
            },
            {
              prompt: "Apa yang dibawa kedua wahana Voyager sebagai pesan simbolis dari Bumi?",
              options: ["Piringan Emas berisi suara dan informasi", "Batu dari Bulan", "Peta GPS cetak", "Sampel udara Bumi dalam tabung"],
              answer: 0,
              explanation: "Golden Record berisi pilihan suara, musik, gambar, dan salam dari Bumi.",
            },
          ],
        },
        perseverance: {
          title: "Mencari jejak kehidupan purba",
          intro: "Kenali tujuan rover Perseverance dan eksperimen penerbangan di Mars.",
          badge: "Penjelajah Mars",
          takeaway: "Rover meneliti lingkungan Mars dan mengumpulkan sampel yang berpotensi dipelajari lebih lanjut.",
          questions: [
            {
              prompt: "Apa salah satu tujuan utama Perseverance di Kawah Jezero?",
              options: ["Mencari tanda kehidupan mikroba purba dan mengumpulkan sampel", "Membangun kota berawak", "Mengambil es dari cincin Saturnus", "Memasang teleskop di orbit Bumi"],
              answer: 0,
              explanation: "Kawah Jezero dipilih karena pernah memiliki lingkungan danau; rover meneliti batuan serta menyimpan sampel.",
            },
            {
              prompt: "Apa pencapaian Ingenuity, helikopter kecil yang dibawa Perseverance?",
              options: ["Penerbangan terkendali pertama di planet lain", "Pendaratan manusia pertama di Mars", "Siaran video langsung dari Jupiter", "Pengeboran pertama di Bulan"],
              answer: 0,
              explanation: "Ingenuity mendemonstrasikan penerbangan terkendali bertenaga pertama di dunia lain.",
            },
          ],
        },
        "artemis-1": {
          title: "Menguji sistem Artemis",
          intro: "Bedakan uji terbang Artemis I dari misi berawak yang direncanakan sesudahnya.",
          badge: "Insinyur Misi",
          takeaway: "Uji terbang tanpa awak membantu memeriksa roket, wahana, dan sistem keselamatan sebelum membawa kru.",
          questions: [
            {
              prompt: "Apakah Artemis I membawa astronaut?",
              options: ["Ya, dua astronaut mendarat di Bulan", "Tidak, penerbangan uji ini tanpa awak", "Ya, kru tinggal di orbit Bulan", "Tidak, misi hanya menguji rover Mars"],
              answer: 1,
              explanation: "Artemis I menguji roket SLS dan wahana Orion dalam penerbangan tanpa awak mengelilingi Bulan.",
            },
            {
              prompt: "Apa fungsi utama penerbangan Artemis I?",
              options: ["Menguji sistem Orion dan SLS sebelum misi berawak", "Mendirikan pangkalan permanen", "Mengambil sampel dari Mars", "Mengirim teleskop ke titik L2"],
              answer: 0,
              explanation: "Penerbangan uji ini memvalidasi kinerja wahana dan roket untuk misi Artemis berikutnya.",
            },
          ],
        },
        "artemis-2": {
          title: "Perjalanan kru mengitari Bulan",
          intro: "Pahami tujuan penerbangan berawak Artemis II dan wahana yang membawa kru.",
          badge: "Navigator Bulan",
          takeaway: "Artemis II menguji penerbangan berawak Orion di sekitar Bulan tanpa melakukan pendaratan.",
          questions: [
            {
              prompt: "Apa tujuan utama Artemis II?",
              options: ["Mendaratkan kru di Bulan", "Menguji penerbangan berawak Orion mengitari Bulan", "Membangun stasiun di Mars", "Memperbaiki teleskop Hubble"],
              answer: 1,
              explanation: "Artemis II dirancang sebagai uji terbang berawak mengitari Bulan; misi ini tidak melakukan pendaratan.",
            },
            {
              prompt: "Wahana apa yang membawa kru Artemis II?",
              options: ["Orion", "Apollo Lunar Module", "Voyager", "Perseverance"],
              answer: 0,
              explanation: "Kapsul Orion dirancang membawa kru dalam misi Artemis ke sekitar Bulan dan kembali ke Bumi.",
            },
          ],
        },
      };
      const quiz = missionQuizzes[mission.id];
      mountKnowledgeCheck("#mission-quiz", {
        kicker: `${mission.name} · TANTANGAN MISI`,
        ...quiz,
      });
      const revealObserver = new IntersectionObserver(
        (entries, observer) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("on");
            observer.unobserve(entry.target);
          }),
        { threshold: 0.12 },
      );
      page.querySelectorAll(".rv").forEach((element) => revealObserver.observe(element));
}
