# Astraloka — Project Akhir Sistem Multimedia

Aplikasi edutainment interaktif berbasis web: tata surya 3D, evolusi teleskop, misi dan satelit antariksa, serta tantangan belajar dan permainan orbit.
Stack: HTML, CSS, JavaScript (Three.js r128 dari CDN).

## Tentang Astraloka
Astraloka adalah proyek mata kuliah multimedia yang mengemas materi astronomi menjadi pengalaman belajar interaktif melalui simulasi 3D, animasi, linimasa, video, mini-game, dan kuis.

Kontributor: dikembangkan secara mandiri oleh satu orang. Copilot dan Claude digunakan sebagai alat bantu ide dan pengembangan; arahan serta keputusan akhir berada pada kontributor.

## Cara menjalankan
1. Buka `index.html` di browser (perlu internet untuk Three.js dan Google Fonts).
2. Atau lewat server lokal: `python -m http.server 8000` lalu buka `http://localhost:8000`.
   (Di VS Code bisa pakai ekstensi Live Server.)

## Struktur folder
```
antariksa-project/
├── index.html          Beranda (tata surya 3D dan zoom ke Bumi)
├── tata-surya.html     Tata surya 3D + data planet + panel detail
├── teleskop.html       Linimasa teleskop + slider + spektrum
├── antariksa.html      Radar orbit, mini-game Orbit Rescue, misi, satelit
├── misi.html           Halaman detail, kronologi, foto, dan video misi
├── css/style.css       Seluruh gaya (tema gelap futuristik)
├── js/
│   ├── common.js       Helper UI, kuis interaktif, latar bintang, dan animasi muncul
│   ├── home.js         Animasi scroll beranda
│   ├── tata-surya.js   Data planet, scene 3D, kartu info atom, tabel
│   ├── teleskop.js     Linimasa horizontal, slider cahaya, spektrum
│   ├── antariksa.js    Radar orbit, Orbit Rescue, tantangan orbit, misi, satelit, ISS
│   ├── misi-data.js    Konten, kronologi, dan dokumentasi tiap misi
│   └── misi.js         Render halaman detail misi dari parameter URL
├── assets/
│   ├── audio/          Taruh narasi dan backsound (mp3/ogg)
│   ├── video/          Taruh video penjelasan (mp4)
│   ├── img/            Taruh gambar, ikon, tekstur planet
│   └── models/         Taruh model 3D (.glb) bila dipakai
└── README.md
```

## Elemen multimedia
| Elemen | Lokasi saat ini |
|---|---|
| Teks | Semua halaman |
| Objek 3D | `tata-surya.html` (Three.js, planet dan bulan) |
| Animasi | Tata surya 3D berorbit dan zoom ke Bumi, scroll beranda, linimasa teleskop, radar orbit, mini-game Orbit Rescue |
| Audio | Belum ada: tambahkan di `assets/audio/` |
| Video | Rekaman arsip NASA pada halaman teleskop dan detail misi yang tersedia |

## Fitur edutainment
- Tantangan pilihan ganda dengan umpan balik penjelasan, skor, percobaan ulang, dan lencana untuk hasil sempurna tersedia pada Tata Surya, Teleskop, Pusat Kendali, serta halaman detail setiap misi.
- Orbit Rescue meminta pemain memilih LEO, MEO, atau GEO sesuai kebutuhan misi sebelum bermain. Briefing, hasil permainan, dan debrief menghubungkan mekanik permainan dengan konsep orbit.

## Catatan
- Tekstur planet dibuat prosedural lewat canvas. Untuk tampilan lebih nyata, ganti dengan tekstur gambar di `assets/img/`.
- Agar berjalan tanpa internet, unduh `three.min.js` (r128) ke `js/` dan ubah tag `<script>` di `tata-surya.html`.
- Cantumkan sumber data dan aset (NASA, ESA, dll.) pada daftar pustaka makalah (Mendeley, gaya APA).
- Ukuran dan jarak planet pada tampilan 3D tidak sesuai skala.
