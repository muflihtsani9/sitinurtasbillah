/**
 * BUCIN — Cinematic Love Experience
 * Core Configuration System
 */

const CONFIG = {
  version: '2.0.0',
  debug: false,

  // ─── TIMING ───────────────────────────────────────────────────────
  timing: {
    preloaderMin: 2800,
    fadeIn: 1200,
    sectionTransition: 800,
    hoverDelay: 60,
    scrollThrottle: 16,
  },

  // ─── EASING ───────────────────────────────────────────────────────
  easing: {
    cinematic:   'power4.inOut',
    soft:        'power2.out',
    elastic:     'elastic.out(1, 0.4)',
    bounce:      'back.out(1.7)',
    silk:        'expo.out',
    brutal:      'power4.out',
    romantic:    'sine.inOut',
  },

  // ─── PARTICLES ────────────────────────────────────────────────────
  particles: {
    desktop: { count: 180, speed: 0.28, size: [0.8, 2.4] },
    tablet:  { count: 90,  speed: 0.22, size: [0.6, 1.8] },
    mobile:  { count: 45,  speed: 0.16, size: [0.5, 1.4] },
  },

  // ─── THREE.JS ─────────────────────────────────────────────────────
  three: {
    fov: 75,
    near: 0.1,
    far: 1000,
    cameraZ: 5,
    orbs: {
      desktop: 12,
      mobile: 6,
    },
    mouseInfluence: 0.035,
    scrollInfluence: 0.001,
  },

  // ─── BREAKPOINTS ──────────────────────────────────────────────────
  breakpoints: {
    mobile: 640,
    tablet: 1024,
    desktop: 1440,
  },

  // ─── PERFORMANCE ──────────────────────────────────────────────────
  performance: {
    fpsTarget: 60,
    fpsLow: 30,
    adaptiveQuality: true,
    maxDegradationLevel: 3,
  },

  // ─── QUOTES ───────────────────────────────────────────────────────
  loadingQuotes: [
    "Every universe has a center of gravity...",
    "Some people are written in the stars.",
    "Love is the only geometry that curves time.",
    "You are the frequency I was always searching for.",
    "Before you, I was just noise. After you, I became music.",
    "There are infinite parallel universes. In all of them — you.",
  ],

  // ─── LOVE STORY DATA ──────────────────────────────────────────────
  timeline: [
    {
      date: "UNTUK HARI INI",
      title: "Selamat Bertambah Usia",
      quote: "Hari ini waktu kembali menambahkan satu halaman baru dalam kisah hidupmu. Bukan sekadar tentang bertambahnya usia, melainkan tentang segala pelajaran, keberanian, dan kebaikan yang telah membawamu sampai di titik ini.",
      icon: "✦",
    },
    {
      date: "TENTANG DIRIMU",
      title: "Cahaya yang Menenangkan",
      quote: "Tidak semua cahaya hadir untuk menjadi pusat perhatian. Ada cahaya yang memilih bersinar dengan lembut, memberi kehangatan tanpa banyak kata, dan menerangi tanpa pernah meminta pujian.",
      icon: "◈",
    },
    {
      date: "SAAT HARI TERASA BERAT",
      title: "Peluklah Dirimu dengan Lembut",
      quote: "Jika suatu hari langkahmu terasa berat, jangan lupa bahwa tidak ada manusia yang diwajibkan selalu kuat. Beristirahatlah ketika lelah. Menangislah ketika perlu.",
      icon: "✧",
    },
    {
      date: "UNTUK MIMPI-MIMPIMU",
      title: "Mekar dengan Caramu Sendiri",
      quote: "Tidak ada perlombaan dalam bertumbuh. Tidak ada batas waktu untuk menjadi versi terbaik dari dirimu. Seperti bunga yang mekar pada musimnya, setiap impian memiliki waktunya sendiri untuk menjadi nyata.",
      icon: "♡",
    },
    {
      date: "UNTUK MASA DEPAN",
      title: "Langit yang Masih Luas",
      quote: "Di depan sana masih ada banyak hal baik yang menunggumu. Banyak kebahagiaan yang belum sempat kau temui. Banyak doa yang diam-diam sedang menuju takdir terbaiknya.",
      icon: "◉",
    },
  ],

  // ─── GALLERY CAPTIONS ─────────────────────────────────────────────
  //
  // CARA TAMBAH FOTO:
  //   1. Taruh file foto di folder:  assets/images/
  //   2. Isi field "img" dengan path-nya, contoh:
  //        img: 'assets/images/foto1.jpg'
  //   3. Kalau "img" dikosongkan (''), kartu tampil sebagai gradient placeholder
  //
  // Rasio foto ideal: 3:4 (portrait) — misal 600x800px atau 900x1200px
  //
  gallery: [
    { img: 'assets/images/img1.jpeg', caption: "Selamat Ulang Tahun, Siti Nur Tasbillah.", tag: "Bibil" },
    { img: 'assets/images/img2.jpeg', caption: "Kenangan manis kita hari ini.", tag: "Kenangan" },
    { img: 'assets/images/img3.jpeg', caption: "Semoga selalu ceria seperti senyummu.", tag: "Doa" },
    { img: 'assets/images/img4.jpeg', caption: "Terima kasih sudah menjadi inspirasiku.", tag: "Terima kasih" },
    { img: 'assets/images/img5.jpeg', caption: "Momen spesial untuk hari ulang tahunmu.", tag: "Spesial" },
    { img: 'assets/images/img6.jpeg', caption: "Semoga setiap hari terasa lebih hangat.", tag: "Cinta" },
  ],
};

// Freeze to prevent accidental mutations
Object.freeze(CONFIG);
Object.freeze(CONFIG.timing);
Object.freeze(CONFIG.easing);
Object.freeze(CONFIG.particles);
Object.freeze(CONFIG.three);
Object.freeze(CONFIG.breakpoints);
Object.freeze(CONFIG.performance);

window.CONFIG = CONFIG;
