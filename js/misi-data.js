const MISSION_DATA = [
  {
    id: "sputnik-1",
    date: "4 Okt 1957",
    name: "Sputnik 1",
    summary:
      "Satelit buatan pertama mengirimkan sinyal radio sederhana dan membuka era antariksa.",
    hero:
      "https://images-assets.nasa.gov/image/S76-22361/S76-22361~large.jpg",
    heroAlt: "Replika Sputnik 1 yang dipamerkan di Paris Air Show",
    stats: [
      ["Misi", "Satelit buatan pertama"],
      ["Peluncur", "R-7 Semyorka"],
      ["Durasi orbit", "96 menit"],
    ],
    intro:
      "Uni Soviet meluncurkan Sputnik 1 dari Kosmodrom Baikonur. Bola logam berdiameter sekitar 58 cm ini membawa empat antena dan pemancar radio sederhana. Bunyi bip yang diterima stasiun radio di seluruh dunia menjadi bukti bahwa sebuah benda buatan manusia telah mencapai orbit Bumi.",
    timeline: [
      {
        date: "4 Okt 1957",
        title: "Peluncuran",
        body: "Roket R-7 membawa Sputnik 1 ke orbit elips dengan ketinggian sekitar 215–939 km. Satelit memulai satu putaran Bumi setiap kurang lebih 96 menit.",
      },
      {
        date: "Minggu-minggu pertama",
        title: "Sinyal radio dipantau",
        body: "Pemancar mengirimkan rangkaian nada radio. Perubahan frekuensi dan kekuatan sinyal membantu ilmuwan mengamati kondisi satelit dan atmosfer atas.",
      },
      {
        date: "4 Jan 1958",
        title: "Kembali ke atmosfer",
        body: "Setelah sekitar 92 hari dan lebih dari 1.400 kali mengorbit Bumi, Sputnik 1 masuk kembali ke atmosfer dan terbakar.",
      },
    ],
    details: [
      {
        title: "Bagaimana satelit ini bekerja?",
        body: "Sputnik 1 berbobot sekitar 83,6 kg. Di dalam bola bertekanan terdapat pemancar radio dan baterai. Empat antena sepanjang kira-kira 2,4–2,9 meter memancarkan sinyal pada dua frekuensi. Baterainya bertahan sekitar tiga minggu, tetapi satelit tetap mengorbit sampai hambatan atmosfer menurunkan orbitnya.",
      },
      {
        title: "Mengapa peluncuran ini penting?",
        body: "Sputnik membuktikan bahwa roket dapat menempatkan muatan buatan ke orbit. Peristiwa ini mendorong perkembangan pendidikan sains, teknologi roket, satelit cuaca dan komunikasi, serta persaingan antariksa yang kemudian membawa manusia ke orbit dan Bulan.",
      },
    ],
    photos: [
      {
        src: "https://images-assets.nasa.gov/image/S76-22361/S76-22361~large.jpg",
        alt: "Replika Sputnik 1 di pameran antariksa",
        caption:
          "Foto NASA tahun 1975 memperlihatkan replika Sputnik 1 di Paris Air Show—bukan foto satelit asli saat berada di orbit.",
      },
    ],
    source: {
      label: "Arsip foto NASA",
      href: "https://images.nasa.gov/details/S76-22361",
    },
  },
  {
    id: "vostok-1",
    date: "12 Apr 1961",
    name: "Vostok 1",
    summary:
      "Yuri Gagarin menjadi manusia pertama di luar angkasa dan mengorbit Bumi satu kali.",
    hero:
      "https://images-assets.nasa.gov/image/jsc2012e224534/jsc2012e224534~large.jpg",
    heroAlt: "Kru ekspedisi berfoto di depan rumah tempat Yuri Gagarin bermalam sebelum peluncuran",
    stats: [
      ["Awak", "Yuri Gagarin"],
      ["Waktu penerbangan", "108 menit"],
      ["Orbit", "1 putaran Bumi"],
    ],
    intro:
      "Vostok 1 membawa kosmonaut Yuri Gagarin ke orbit pada 12 April 1961. Penerbangan ini berlangsung sekitar 108 menit dan membuktikan manusia dapat bertahan hidup, bekerja, dan kembali dari perjalanan ke luar angkasa.",
    timeline: [
      {
        date: "12 Apr · 06:07 UTC",
        title: "Peluncuran dari Baikonur",
        body: "Roket Vostok-K mengangkat kapsul Vostok 3KA dari Kosmodrom Baikonur. Tak lama setelah mencapai orbit, Gagarin mengucapkan kalimat terkenalnya, “Poyekhali!” yang berarti “Ayo berangkat!”.",
      },
      {
        date: "Satu putaran orbit",
        title: "Mengamati Bumi dari angkasa",
        body: "Kapsul mengitari Bumi pada ketinggian hingga sekitar 327 km. Sistem otomatis mengendalikan sebagian besar penerbangan; Gagarin mengamati pemandangan, melaporkan kondisi, dan menguji pengalaman manusia dalam keadaan tanpa bobot.",
      },
      {
        date: "Sekitar 07:55 UTC",
        title: "Masuk kembali dan mendarat",
        body: "Modul keturunan kembali menembus atmosfer. Pada ketinggian sekitar 7 km, Gagarin melontarkan diri dari kapsul dan turun dengan parasut; kapsul dan kosmonaut mendarat terpisah di wilayah Saratov.",
      },
    ],
    details: [
      {
        title: "Kapsul dan keselamatan",
        body: "Kendaraan Vostok terdiri dari modul keturunan berbentuk bola dan modul peralatan. Bentuk bola membantu kapsul menghadapi pemanasan saat masuk kembali dari orbit. Gagarin tidak mendarat di dalam kapsul: ia keluar menggunakan kursi lontar dan mendarat dengan parasut, sesuai rancangan sistem Vostok.",
      },
      {
        title: "Apa yang dibuktikan?",
        body: "Misi ini menguji peluncuran berawak, kendali otomatis, komunikasi radio, efek tanpa bobot, dan prosedur masuk kembali. Keberhasilan Gagarin membuka jalan bagi penerbangan berawak yang lebih lama dan misi antariksa berikutnya.",
      },
    ],
    photos: [
      {
        src: "https://images-assets.nasa.gov/image/jsc2012e224534/jsc2012e224534~large.jpg",
        alt: "Kru NASA dan kosmonaut di depan rumah tempat Yuri Gagarin bermalam sebelum peluncuran",
        caption:
          "Foto NASA tahun 2012 di depan rumah bersejarah tempat Gagarin bermalam sebelum penerbangan Vostok 1; foto ini bukan dokumentasi saat peluncuran.",
      },
    ],
    source: {
      label: "Arsip foto NASA",
      href: "https://images.nasa.gov/details/jsc2012e224534",
    },
  },
  {
    id: "apollo-11",
    date: "16–24 Jul 1969",
    name: "Apollo 11",
    summary:
      "Neil Armstrong dan Buzz Aldrin menjadi manusia pertama yang berjalan di Bulan.",
    hero: "https://images-assets.nasa.gov/image/PIA24439/PIA24439~large.jpg",
    heroAlt: "Jejak sepatu astronaut di permukaan Bulan",
    stats: [
      ["Awak", "Armstrong · Aldrin · Collins"],
      ["Durasi misi", "8 hari 3 jam"],
      ["Sampel Bulan", "21,5 kg"],
    ],
    intro:
      "Apollo 11 adalah misi berawak pertama yang mendaratkan manusia di Bulan dan mengembalikan mereka ke Bumi. Neil Armstrong dan Buzz Aldrin turun menggunakan modul lunar Eagle, sementara Michael Collins tetap mengorbit di modul komando Columbia.",
    timeline: [
      {
        date: "16 Jul 1969",
        title: "Berangkat dengan Saturn V",
        body: "Roket Saturn V meluncur dari Kennedy Space Center. Setelah mencapai orbit Bumi, tahap ketiga roket mendorong wahana Apollo menuju Bulan.",
      },
      {
        date: "19–20 Jul 1969",
        title: "Masuk orbit Bulan dan mendarat",
        body: "Columbia dan Eagle memasuki orbit Bulan. Pada 20 Juli, Armstrong dan Aldrin memisahkan Eagle, mengendalikan pendaratan manual ke Mare Tranquillitatis, lalu mendarat dengan sisa bahan bakar yang terbatas.",
      },
      {
        date: "20–21 Jul 1969",
        title: "Eksplorasi permukaan",
        body: "Armstrong melangkah ke permukaan lebih dahulu, disusul Aldrin. Mereka mengumpulkan batuan dan tanah, memasang instrumen ilmiah, mengambil foto, dan melakukan pengamatan selama sekitar 2 jam 31 menit di luar wahana.",
      },
      {
        date: "21–24 Jul 1969",
        title: "Kembali ke Bumi",
        body: "Bagian atas Eagle lepas landas dan bertemu kembali dengan Columbia. Setelah perjalanan pulang, modul komando mendarat di Samudra Pasifik pada 24 Juli dan awak menjalani karantina.",
      },
    ],
    details: [
      {
        title: "Tiga astronaut, dua wahana",
        body: "Komandan Neil Armstrong dan pilot modul lunar Buzz Aldrin menggunakan Eagle untuk turun ke permukaan. Pilot modul komando Michael Collins tetap di Columbia mengitari Bulan dan menjaga agar kru memiliki wahana untuk perjalanan pulang.",
      },
      {
        title: "Hasil ilmiah",
        body: "Kru membawa pulang sekitar 21,5 kg sampel batuan dan tanah. Mereka juga memasang seismometer dan reflektor laser, yang membantu penelitian gempa Bulan, struktur permukaan, dan jarak Bumi–Bulan.",
      },
    ],
    photos: [
      {
        src: "https://images-assets.nasa.gov/image/PIA24439/PIA24439~large.jpg",
        alt: "Jejak sepatu astronaut yang tercetak di tanah Bulan",
        caption:
          "Jejak sepatu yang difoto Buzz Aldrin saat aktivitas di permukaan Bulan pada misi Apollo 11.",
      },
      {
        src: "https://images-assets.nasa.gov/image/jsc2007e034221/jsc2007e034221~large.jpg",
        alt: "Apollo 11 dan menara layanan bergerak sebelum peluncuran",
        caption:
          "Apollo 11 di landasan sebelum peluncuran; menara layanan bergerak sedang dijauhkan dalam uji hitung mundur.",
      },
    ],
    video: {
      src: "https://images-assets.nasa.gov/video/KSC_69-71212-sRGB/KSC_69-71212-sRGB~mobile.mp4",
      title: "Apollo 11: peluncuran bersejarah",
      caption:
        "Rekaman peluncuran Apollo 11 yang dipulihkan dari film arsip 70 mm NASA.",
    },
    source: {
      label: "Arsip foto dan video NASA",
      href: "https://www.nasa.gov/mission/apollo-11/",
    },
  },
  {
    id: "voyager-1",
    date: "5 Sep 1977",
    name: "Voyager 1",
    summary:
      "Wahana penjelajah yang mengunjungi Jupiter dan Saturnus, lalu menjelajah ruang antarbintang.",
    hero: "https://images-assets.nasa.gov/image/PIA17464/PIA17464~large.jpg",
    heroAlt: "Peluncuran wahana antariksa Voyager 1 pada 1977",
    stats: [
      ["Peluncuran", "5 Sep 1977"],
      ["Lintasan planet", "Jupiter · Saturnus"],
      ["Pencapaian", "Ruang antarbintang"],
    ],
    intro:
      "Voyager 1 adalah wahana robotik NASA yang dirancang untuk memanfaatkan susunan planet luar yang langka. Setelah mengirimkan pengamatan dekat Jupiter dan Saturnus, wahana ini meneruskan perjalanan menjauhi Matahari dan pada 2012 melintasi heliopause—batas gelembung pengaruh angin Matahari.",
    timeline: [
      {
        date: "5 Sep 1977",
        title: "Diluncurkan dari Cape Canaveral",
        body: "Voyager 1 berangkat dengan roket Titan IIIE-Centaur. Walau diluncurkan setelah Voyager 2, lintasannya yang lebih cepat membuatnya mencapai Jupiter lebih dahulu.",
      },
      {
        date: "1979",
        title: "Terbang lintas Jupiter",
        body: "Kamera dan instrumen mengamati atmosfer, cincin tipis, medan magnet, serta bulan-bulan Jupiter. Pengamatan Io mengungkap aktivitas vulkanik aktif di dunia lain.",
      },
      {
        date: "1980",
        title: "Terbang lintas Saturnus",
        body: "Voyager 1 meneliti cincin Saturnus dan atmosfernya, serta mempelajari Titan. Setelah lintasan ini, wahana diarahkan keluar dari bidang planet dan melanjutkan perjalanan ke ruang antarbintang.",
      },
      {
        date: "25 Agu 2012",
        title: "Melewati heliopause",
        body: "Pengukuran partikel dan medan magnet menunjukkan Voyager 1 telah memasuki ruang antarbintang. Wahana terus mengirimkan data melalui antena radio berdaya rendah dari jarak yang sangat jauh.",
      },
    ],
    details: [
      {
        title: "Komunikasi dari jarak ekstrem",
        body: "Sinyal radio Voyager 1 membutuhkan puluhan jam untuk menempuh perjalanan satu arah antara Bumi dan wahana. Jaringan antena Deep Space Network menangkap sinyal yang sangat lemah, sementara tim di Bumi terus menghemat daya dan mengelola instrumen yang masih berfungsi.",
      },
      {
        title: "Pesan kecil dari Bumi",
        body: "Wahana membawa Golden Record, cakram berlapis emas yang memuat suara, musik, gambar, dan salam dari Bumi. Pesan itu dirancang sebagai kapsul waktu untuk siapa pun yang mungkin menemukannya.",
      },
    ],
    photos: [
      {
        src: "https://images-assets.nasa.gov/image/PIA17464/PIA17464~large.jpg",
        alt: "Roket Titan IIIE meluncurkan Voyager 1",
        caption:
          "Voyager 1 lepas landas dari Kennedy Space Center pada 5 September 1977.",
      },
      {
        src: "https://images-assets.nasa.gov/image/PIA16486/PIA16486~orig.jpg",
        alt: "Ilustrasi Voyager 1 menjelajahi wilayah magnetik di tepi tata surya",
        caption:
          "Ilustrasi NASA tentang wilayah “magnetic highway” yang dipelajari Voyager 1 saat mendekati ruang antarbintang.",
      },
    ],
    source: {
      label: "Misi Voyager NASA",
      href: "https://science.nasa.gov/mission/voyager/",
    },
  },
  {
    id: "perseverance",
    date: "18 Feb 2021",
    name: "Perseverance",
    summary:
      "Rover di Kawah Jezero meneliti lingkungan purba dan mengumpulkan sampel batuan Mars.",
    hero: "https://images-assets.nasa.gov/image/PIA24338/PIA24338~orig.jpg",
    heroAlt: "Lengan robotik Perseverance diuji di permukaan Mars",
    stats: [
      ["Lokasi", "Kawah Jezero, Mars"],
      ["Pendaratan", "18 Feb 2021"],
      ["Helikopter", "Ingenuity"],
    ],
    intro:
      "Perseverance adalah laboratorium bergerak yang dikirim untuk meneliti geologi dan kemungkinan tanda kehidupan purba di Kawah Jezero. Kawah ini dahulu memiliki danau dan delta sungai, sehingga lapisan batunya dapat menyimpan petunjuk tentang lingkungan Mars masa lalu.",
    timeline: [
      {
        date: "30 Jul 2020",
        title: "Peluncuran dari Bumi",
        body: "Roket Atlas V membawa rover dan helikopter kecil Ingenuity menuju Mars. Wahana menempuh perjalanan antariksa selama hampir tujuh bulan.",
      },
      {
        date: "18 Feb 2021",
        title: "Masuk atmosfer dan mendarat",
        body: "Perisai panas, parasut supersonik, dan sistem sky crane memperlambat rover. Kabel menurunkan Perseverance ke permukaan Jezero, lalu crane terbang menjauh agar pendaratan aman.",
      },
      {
        date: "19 Apr 2021",
        title: "Penerbangan Ingenuity",
        body: "Helikopter Ingenuity melakukan penerbangan bertenaga dan terkendali pertama di planet lain. Demonstrasi teknologi ini menunjukkan bahwa pengintaian udara dapat membantu eksplorasi robotik.",
      },
      {
        date: "Misi permukaan",
        title: "Menganalisis dan menyimpan sampel",
        body: "Perseverance mengambil gambar, memetakan batuan, mengukur kondisi lingkungan, dan mengebor inti batuan untuk disegel dalam tabung. Sampel tersebut disiapkan untuk kemungkinan misi masa depan yang membawanya ke Bumi.",
      },
    ],
    details: [
      {
        title: "Laboratorium sains beroda enam",
        body: "Instrumen rover mencakup kamera, spektrometer, radar penembus tanah, dan alat analisis kimia. MOXIE menguji produksi oksigen dari karbon dioksida atmosfer Mars—teknologi yang berpotensi mendukung penjelajah manusia di masa depan.",
      },
      {
        title: "Mencari petunjuk, bukan makhluk hidup",
        body: "Perseverance mengidentifikasi mineral, tekstur, dan senyawa yang dapat mengungkap apakah Jezero pernah mendukung kehidupan mikroba. Rover tidak dirancang untuk menyatakan adanya kehidupan secara langsung; sampel yang dikumpulkan harus diteliti lebih lanjut.",
      },
    ],
    photos: [
      {
        src: "https://images-assets.nasa.gov/image/PIA24268/PIA24268~orig.jpg",
        alt: "Gambar pertama dari Perseverance setelah mendarat di Mars",
        caption:
          "Salah satu gambar pertama yang dikirim Perseverance setelah mendarat di Mars pada 18 Februari 2021.",
      },
      {
        src: "https://images-assets.nasa.gov/image/PIA24338/PIA24338~orig.jpg",
        alt: "Bagian lengan robotik Perseverance bergerak saat pemeriksaan pertama di Mars",
        caption:
          "Serangkaian gambar yang merekam pemeriksaan dan gerakan lengan robotik rover di Mars.",
      },
    ],
    video: {
      src: "https://images-assets.nasa.gov/video/JPL-20210222-M2020f-0001-Perseverance%20Rover%E2%80%99s%20Descent%20and%20Touchdown%20on%20Mars/JPL-20210222-M2020f-0001-Perseverance%20Rover%E2%80%99s%20Descent%20and%20Touchdown%20on%20Mars~mobile.mp4",
      title: "Perseverance: pendaratan di Mars",
      caption:
        "Rekaman nyata dari kamera wahana selama fase masuk atmosfer, turun, dan mendarat; audio berisi komunikasi pusat kendali NASA.",
    },
    source: {
      label: "Misi Mars 2020 NASA",
      href: "https://mars.nasa.gov/mars2020/",
    },
  },
  {
    id: "artemis-1",
    date: "16 Nov–11 Des 2022",
    name: "Artemis I",
    summary:
      "Penerbangan uji tanpa awak SLS dan Orion mengitari Bulan sebelum misi berawak berikutnya.",
    hero:
      "https://images-assets.nasa.gov/image/Artemis%20I%20FD%2017%20Orion%20and%20a%20Crescent%20Moon/Artemis%20I%20FD%2017%20Orion%20and%20a%20Crescent%20Moon~large.jpg",
    heroAlt: "Kapsul Orion memotret Bulan dari jarak jauh selama misi Artemis I",
    stats: [
      ["Kendaraan", "SLS · Orion"],
      ["Durasi", "25,5 hari"],
      ["Jarak dari Bumi", "±432.000 km"],
    ],
    intro:
      "Artemis I menguji roket Space Launch System (SLS) dan kapsul Orion dalam perjalanan tanpa awak ke sekitar Bulan. Misi ini memeriksa sistem navigasi, komunikasi, perlindungan panas, dan prosedur pemulihan sebelum penerbangan berawak Artemis berikutnya.",
    timeline: [
      {
        date: "16 Nov 2022",
        title: "Peluncuran SLS",
        body: "SLS meluncurkan Orion dari Kennedy Space Center. Setelah pemisahan tahap, Orion menggunakan mesin dan panel surya untuk melanjutkan perjalanan ke Bulan.",
      },
      {
        date: "21 Nov 2022",
        title: "Terbang lintas dekat Bulan",
        body: "Orion menggunakan pengaruh gravitasi Bulan untuk memasuki orbit retrograd jauh. Wahana terbang sekitar 130 km di atas permukaan pada lintasan dekatnya.",
      },
      {
        date: "28 Nov 2022",
        title: "Mencapai jarak maksimum",
        body: "Orion mencapai jarak sekitar 432.000 km dari Bumi—lebih jauh daripada wahana berawak mana pun sebelumnya—saat menguji komunikasi, navigasi, dan operasi dalam lingkungan antariksa jauh.",
      },
      {
        date: "11 Des 2022",
        title: "Kembali dan mendarat di laut",
        body: "Orion memasuki atmosfer dengan kecepatan tinggi, menguji perisai panas dan teknik masuk kembali, lalu mendarat dengan parasut di Samudra Pasifik setelah misi 25,5 hari.",
      },
    ],
    details: [
      {
        title: "Mengapa misi ini tanpa awak?",
        body: "Artemis I membawa manekin dan sensor untuk mengukur paparan radiasi, getaran, serta kondisi yang akan dialami kru. Tanpa astronaut, tim dapat memvalidasi sistem roket dan kapsul sebelum menambah risiko penerbangan berawak.",
      },
      {
        title: "Apa yang diuji Orion?",
        body: "Misi menguji navigasi di sekitar Bulan, komunikasi jarak jauh, panel surya, sistem pendukung kehidupan dalam konfigurasi tanpa awak, dan ketahanan perisai panas saat kembali ke atmosfer. Data penerbangan dipakai untuk merencanakan misi Artemis berikutnya.",
      },
    ],
    photos: [
      {
        src: "https://images-assets.nasa.gov/image/Artemis%20I%20FD%2017%20Orion%20and%20a%20Crescent%20Moon/Artemis%20I%20FD%2017%20Orion%20and%20a%20Crescent%20Moon~large.jpg",
        alt: "Bulan sabit terlihat dari kamera yang terpasang di panel surya Orion",
        caption:
          "Kamera pada panel surya Orion mengambil gambar Bulan pada hari ke-17 penerbangan Artemis I.",
      },
      {
        src: "https://images-assets.nasa.gov/image/art001e000255%20FD5/art001e000255%20FD5~large.jpg",
        alt: "Wahana Orion dan Bulan terlihat bersama dalam satu bingkai",
        caption:
          "Orion dalam perjalanan menuju Bulan, direkam pada hari kelima misi Artemis I.",
      },
    ],
    video: {
      src: "https://images-assets.nasa.gov/video/Artemis%20I%20Launch%202022%20CU%20tracking%20from%20Press%20Site_compressed/Artemis%20I%20Launch%202022%20CU%20tracking%20from%20Press%20Site_compressed~mobile.mp4",
      title: "Artemis I: peluncuran SLS",
      caption:
        "Rekaman peluncuran roket Space Launch System dan wahana Orion pada penerbangan uji Artemis I.",
    },
    source: {
      label: "Misi Artemis I NASA",
      href: "https://www.nasa.gov/mission/artemis-i/",
    },
  },
  {
    id: "artemis-2",
    date: "1–10 Apr 2026",
    name: "Artemis II",
    summary:
      "Misi berawak pertama program Artemis menguji Orion dalam perjalanan mengelilingi Bulan bersama empat astronaut.",
    hero:
      "https://images-assets.nasa.gov/image/art002e009288/art002e009288~large.jpg",
    heroAlt: "Bumi terbenam di balik cakrawala Bulan, dipotret dari Orion",
    stats: [
      ["Awak", "Reid Wiseman · Victor Glover · Christina Koch · Jeremy Hansen"],
      ["Durasi", "9 hari 1 jam 32 menit"],
      ["Jarak maksimum", "252.756 mil (±406.771 km)"],
    ],
    intro:
      "Artemis II adalah penerbangan berawak pertama dalam program Artemis. Empat astronaut menguji sistem pendukung kehidupan, navigasi, dan komunikasi Orion di ruang antariksa jauh. Mereka terbang lintas mengelilingi Bulan—tanpa mendarat—lalu kembali ke Bumi melalui lintasan free-return.",
    timeline: [
      {
        date: "1 Apr 2026",
        title: "Peluncuran SLS",
        body: "Roket Space Launch System meluncurkan Orion dari Kennedy Space Center dengan Reid Wiseman, Victor Glover, Christina Koch, dan Jeremy Hansen di dalamnya.",
      },
      {
        date: "Hari-hari awal misi",
        title: "Pemeriksaan sistem Orion",
        body: "Kru memeriksa sistem pesawat dan melakukan demonstrasi kendali sebelum Orion meninggalkan orbit Bumi untuk memulai perjalanan menuju Bulan.",
      },
      {
        date: "6 Apr 2026",
        title: "Terbang lintas Bulan",
        body: "Dalam pengamatan selama sekitar tujuh jam, kru melihat sisi jauh Bulan dan menyaksikan gerhana Matahari dari Orion. Foto Earthset yang mereka ambil memperlihatkan Bumi terbenam di balik cakrawala Bulan.",
      },
      {
        date: "10 Apr 2026",
        title: "Kembali dan splashdown",
        body: "Setelah mencapai jarak maksimum 252.756 mil dari Bumi, Orion masuk kembali ke atmosfer dan mendarat di Samudra Pasifik dekat San Diego. Misi berlangsung 9 hari, 1 jam, dan 32 menit.",
      },
    ],
    details: [
      {
        title: "Apa yang diuji oleh misi berawak ini?",
        body: "Artemis II menguji Orion beserta sistem pendukung kehidupan, navigasi, komunikasi, dan operasi kru dalam lingkungan ruang antariksa jauh. Pengalaman dan data penerbangan ini membantu mempersiapkan misi Artemis berikutnya.",
      },
      {
        title: "Mengapa kru hanya terbang lintas Bulan?",
        body: "Misi ini dirancang untuk menguji perjalanan berawak mengelilingi Bulan, bukan untuk mendarat. Lintasan free-return memanfaatkan gravitasi sistem Bumi–Bulan untuk membawa Orion kembali menuju Bumi setelah terbang di sisi jauh Bulan.",
      },
    ],
    photos: [
      {
        src: "https://images-assets.nasa.gov/image/art002e009288/art002e009288~large.jpg",
        alt: "Bumi terbenam di balik cakrawala Bulan, terlihat dari jendela Orion",
        caption:
          "Earthset dipotret dari Orion pada 6 April 2026 saat terbang lintas Bulan.",
      },
      {
        src: "https://images-assets.nasa.gov/image/art002e009301/art002e009301~large.jpg",
        alt: "Bulan menutupi Matahari saat gerhana yang diamati dari Orion",
        caption:
          "Gerhana Matahari yang diamati kru Artemis II selama terbang lintas Bulan pada 6 April 2026.",
      },
    ],
    video: {
      src: "https://images-assets.nasa.gov/video/Artemis%20II%20For%20All%20Humanity/Artemis%20II%20For%20All%20Humanity~mobile.mp4",
      title: "Artemis II: For All Humanity",
      caption:
        "Rekaman rangkuman resmi NASA tentang perjalanan Artemis II mengelilingi Bulan dan kembalinya kru ke Bumi.",
    },
    source: {
      label: "Misi Artemis II NASA",
      href: "https://www.nasa.gov/mission/artemis-ii/",
    },
  },
];
