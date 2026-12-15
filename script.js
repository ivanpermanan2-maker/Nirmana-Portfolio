const CONFIG = {
  titleFadeMs: 1600,
  titleMoveMs: 1100,
  narrationTotalMs: 3000,
  narrationFadeMs: 750,
  profileRevealMs: 2200,
  shuffleMs: 3000,
  resetShuffleMs: 1200,
  dealStaggerMs: 90,
  fanStaggerMs: 55,
  shuffleStaggerMs: 55,
  shuffleCycleMs: 900,
  swipeGuideDelayMs: 300,
  swipeGuideMs: 4000,
  buttonGuardMs: 250,
  stageLockMs: 850,
  rememberHome: true
};

const WORKS = [
  {
    id: 1,
    roman: "I",
    suit: "♦",
    badge: "Sub-bab",
    title: "Nirmana Nusantara",
    meta: "Nirmana Dwimatra · Cat Poster Sakura",
    desc: "Karya dwimatra yang menerjemahkan ragam budaya Nusantara ke dalam komposisi dan harmoni warna.",
    detail: "Sub-bab khusus yang membahas lima unsur budaya Nusantara dalam satu kesatuan komposisi nirmana.",
    image: "assets/karya-1.webp",
    alt: "Karya Nirmana Nusantara",
    href: "./nirmana-nusantara/index.html"
  },
  {
    id: 2,
    roman: "II",
    suit: "♠",
    badge: "",
    title: "Nirmana Titik",
    meta: "Nirmana Dwimatra · Tinta Cina di Kertas Linen",
    desc: "Eksplorasi titik presisi yang membentuk siluet huruf X bergaya modern dan futuristik menggunakan tinta Cina di atas kertas linen.",
    detail: "Karya ini mengusung konsep modern dan futuristik melalui susunan titik-titik presisi yang membentuk struktur pola huruf X secara dinamis. Seluruh titik digambar berbentuk lingkaran secara manual menggunakan tinta Cina hitam di atas media kertas linen berukuran 30 × 30 cm, sebuah teknik yang menuntut ketelitian tinggi, kesabaran, serta konsistensi jarak dan kerapatan agar ilusi visual tercipta dengan rapi.",
    image: "assets/karya-2.webp",
    alt: "Karya Nirmana Titik",
    href: "#karya-2"
  },
  {
    id: 3,
    roman: "III",
    suit: "♣",
    badge: "",
    title: "Nirmana Garis",
    meta: "Nirmana Dwimatra · Tinta Cina di Kertas Linen",
    desc: "Kontras visual antara dominasi garis lurus yang kaku dengan dua aksen lengkungan bulat sebagai titik fokus pemecah ritme.",
    detail: "Mengusung konsep struktur yang tegas dan kaku namun tetap berani mendobrak dominasi sistem mayoritas, komposisi ini mempertemukan barisan garis lurus bersudut tajam dengan dua bentuk lengkungan menyerupai lingkaran sebagai pusat perhatian (<em>center of interest</em>). Karya ini dikerjakan secara manual menggunakan tinta Cina hitam di atas kertas linen 30 × 30 cm untuk menghasilkan garis yang kontras, tajam, dan berkarakter.",
    image: "assets/karya-3.webp",
    alt: "Karya Nirmana Garis",
    href: "#karya-3"
  },
  {
    id: 4,
    roman: "IV",
    suit: "♥",
    badge: "",
    title: "Nirmana Bidang",
    meta: "Nirmana Dwimatra · Tinta Cina di Kertas Linen",
    desc: "Komposisi geometris abstrak hasil perpaduan bentuk persegi dan segitiga yang melahirkan pola visual rumit nan harmonis.",
    detail: "Karya ini mengeksplorasi keindahan pola geometris abstrak melalui perpaduan berulang antara bentuk dasar persegi dan segitiga yang saling bertautan. Susunan ritmis tersebut menciptakan ilusi kedalaman dan kerumitan artistik yang seimbang, dieksekusi dengan tinta Cina hitam pekat di atas kertas linen putih berukuran 30 × 30 cm untuk menonjolkan ketajaman kontras antarbidang.",
    image: "assets/karya-4.webp",
    alt: "Karya Nirmana Bidang",
    href: "#karya-4"
  },
  {
    id: 5,
    roman: "V",
    suit: "✦",
    badge: "",
    title: "Nirmana Transformasi",
    meta: "Nirmana Dwimatra · Digital & Flipbook 80 Tahap",
    desc: "Metamorfosis 80 tahap yang menghubungkan empat objek berbeda menjadi satu siklus animasi fisik berbentuk <em>flipbook</em>.",
    detail: "Berkonsep pada transisi bentuk yang mulus dalam 80 tahapan perubahan, karya ini menggambarkan siklus metamorfosis dari bentuk persegi menuju siluet kelelawar, berlanjut menjadi huruf I, berubah menjadi buah mangga, hingga kembali lagi ke bentuk persegi semula. Proses perancangan presisi dilakukan secara digital menggunakan Adobe Illustrator sebelum akhirnya diwujudkan ke dalam media fisik berupa <em>flipbook</em>, sehingga transformasi visualnya dapat dinikmati layaknya animasi mekanis saat dibalik.",
    image: "assets/karya-5.webp",
    alt: "Karya Nirmana Transformasi",
    href: "#karya-5"
  },
  {
    id: 6,
    roman: "VI",
    suit: "♦",
    badge: "",
    title: "Nirmana Monokrom",
    meta: "Nirmana Dwimatra · Cat Poster Sakura (13 Shade)",
    desc: "Pengembangan komposisi garis dengan gradasi 13 tingkatan warna monokromatik hitam-putih menggunakan cat poster Sakura.",
    detail: "Merupakan pengembangan lanjutan dari eksplorasi Nirmana Garis, karya ini memperkaya dimensi visualnya melalui penerapan 13 tingkatan (<em>shade</em>) gradasi warna monokromatik dari hitam menuju putih. Seluruh spektrum nilai warna tersebut diracik dan diaplikasikan secara manual menggunakan cat poster Sakura hitam dan putih di atas media kertas linen 30 × 30 cm untuk menciptakan transisi cahaya dan bayangan yang halus.",
    image: "assets/karya-6.webp",
    alt: "Karya Nirmana Monokrom",
    href: "#karya-6"
  },
  {
    id: 7,
    roman: "VII",
    suit: "♠",
    badge: "",
    title: "Nirmana Primer",
    meta: "Nirmana Dwimatra · Cat Poster Sakura (39 Shade)",
    desc: "Perpaduan bentuk geometris dasar dengan 39 tingkatan warna turunan dari tiga warna primer merah, kuning, dan biru.",
    detail: "Sebagai kelanjutan dari konsep Nirmana Bidang, karya ini menggabungkan variasi bentuk lingkaran, segitiga, dan persegi dengan kekayaan spektrum warna. Menggunakan cat poster Sakura merah, kuning, dan biru, pencampuran ketiganya diracik secara terukur hingga menghasilkan total 39 tingkatan (<em>shade</em>) warna yang harmonis di atas selembar kertas linen putih berukuran 30 × 30 cm.",
    image: "assets/karya-7.webp",
    alt: "Karya Nirmana Primer",
    href: "#karya-7"
  }
];

const $ = (sel, root = document) => root.querySelector(sel);
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const MOBILE_MQ = matchMedia("(max-width: 768px)");
const isMobileView = () => MOBILE_MQ.matches;
const ms = (v) => (REDUCED ? 0 : v);

function haptic(pattern) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch (e) {}
}

let audioCtx = null;
function playClickSound(kind = "soft") {
  try {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    if (!audioCtx) audioCtx = new C();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const t = audioCtx.currentTime;

    if (kind === "portal") {
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.085, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 0.65);
      g.connect(audioCtx.destination);
      [330, 495].forEach((f, idx) => {
        const o = audioCtx.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 1.15, t + 0.55);
        o.connect(g);
        o.start(t + idx * 0.04);
        o.stop(t + 0.68);
      });
      return;
    }

    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(kind === "tick" ? 640 : 520, t);
    o.frequency.exponentialRampToValueAtTime(kind === "tick" ? 340 : 220, t + 0.04);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(kind === "tick" ? 0.032 : 0.055, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.048);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(t);
    o.stop(t + 0.05);
  } catch (e) {}
}

function onTap(el, fn) {
  let sx = 0, sy = 0, moved = false;
  el.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; moved = false; });
  el.addEventListener("pointermove", (e) => {
    if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) moved = true;
  });
  el.addEventListener("click", (e) => {
    if (moved) { e.preventDefault(); moved = false; return; }
    fn(e);
  });
}

const IS_GITHUB_PAGES = /\.github\.io$/i.test(location.hostname);
const GITHUB_RAW_BASE = "https://raw.githubusercontent.com/ivanpermanan2-maker/Nirmana-Portfolio/main/";

function resolveAssetPath(rawPath) {
  if (!rawPath) return "";
  const clean = rawPath.split("?")[0].replace(/^\.\//, "");
  try {
    return new URL(clean, location.href).href;
  } catch (e) {
    return clean;
  }
}

function bindImage(img, holder) {
  holder.classList.remove("no-img");
  const rawAttr = img.getAttribute("src") || "";
  if (!rawAttr) {
    holder.classList.add("no-img");
    return;
  }

  const cleanRel = rawAttr.split("?")[0].replace(/^\.\//, "");
  const primaryUrl = resolveAssetPath(cleanRel);
  const fallbacks = [`${primaryUrl}?v=2`];

  if (IS_GITHUB_PAGES && !/^https?:\/\//i.test(cleanRel)) {
    fallbacks.push(`${GITHUB_RAW_BASE}${cleanRel}`);
  }

  img.onload = () => {
    holder.classList.remove("no-img");
  };

  img.onerror = () => {
    const nextUrl = fallbacks.shift();
    if (nextUrl) {
      img.src = nextUrl;
    } else {
      holder.classList.add("no-img");
    }
  };

  if (img.src !== primaryUrl) {
    img.src = primaryUrl;
  } else if (img.complete && img.naturalWidth === 0) {
    img.onerror();
  }
}

function showButton(btn) {
  btn.inert = false;
  btn.dataset.shownAt = String(performance.now());
  btn.classList.add("is-visible");
}

function hideButton(btn) {
  btn.inert = true;
  btn.classList.remove("is-visible");
}

function buttonReady(btn) {
  return performance.now() - Number(btn.dataset.shownAt || Infinity) > CONFIG.buttonGuardMs;
}

function initTheme() {
  const root = document.documentElement;
  const btn = $("#themeToggle");
  const label = $("#themeLabel");
  const meta = $("#metaTheme");

  const apply = (theme) => {
    root.dataset.theme = theme;
    const isLight = theme === "light";
    label.textContent = isLight ? "Gelap" : "Terang";
    btn.setAttribute("aria-label", isLight ? "Ganti ke mode gelap" : "Ganti ke mode terang");
    if (meta) meta.setAttribute("content", isLight ? "#0B241A" : "#06130D");
    try { localStorage.setItem("inp_theme", theme); } catch (e) {}
  };

  let saved = "dark";
  try { saved = localStorage.getItem("inp_theme") || "dark"; } catch (e) {}
  apply(saved === "light" ? "light" : "dark");

  onTap(btn, () => {
    playClickSound();
    apply(root.dataset.theme === "light" ? "dark" : "light");
  });
}

const stages = [...document.querySelectorAll(".stage")];
let currentStage = 1;
let locked = false;
let profileTimer = null;
let resetIntroFn = null;
let resumeHome = false;

function goTo(n) {
  if (locked) return;
  locked = true;
  currentStage = n;
  setTimeout(() => (locked = false), ms(CONFIG.stageLockMs));

  closeCardModal(true);
  hideSwipeGuide();
  document.body.classList.remove("is-portal");
  $("#portalOverlay").classList.remove("is-active", "is-cracking", "is-flash");

  stages.forEach((s) => {
    const on = Number(s.dataset.stage) === n;
    s.classList.remove("is-instant");
    s.classList.toggle("is-active", on);
    s.inert = !on;
    if (on) s.scrollTop = 0;
  });
  document.body.dataset.stage = String(n);

  clearTimeout(profileTimer);
  if (n === 1 && resetIntroFn) {
    resetIntroFn();
    if (location.hash === "#beranda") history.replaceState(null, "", location.pathname + location.search);
  }
  if (n === 2) {
    hideButton($("#profileNext"));
    profileTimer = setTimeout(() => showButton($("#profileNext")), ms(CONFIG.profileRevealMs));
  }
  if (n === 3) {
    if (CONFIG.rememberHome) history.replaceState(null, "", "#beranda");
    if (resumeHome && getUnlockedCount() > 0) restoreHomeState();
    else startDeckAnimation();
    resumeHome = false;
  }
}

onTap($("#homeBtn"), () => {
  playClickSound();
  locked = false;
  goTo(1);
});

function initIntro() {
  const stage = $("#stage-intro");
  const title = $("#introTitle");
  const hintBtn = $("#introHint");
  const narration = $("#introNarration");
  const next = $("#introNext");
  const phrases = [...narration.children];
  let started = false;
  let readyTimer = null;
  let narrTimer = null;
  let btnTimer = null;

  const total = ms(CONFIG.narrationTotalMs);
  const fade = ms(CONFIG.narrationFadeMs);
  const step = phrases.length > 1 ? (total - fade) / (phrases.length - 1) : 0;
  phrases.forEach((p, i) => {
    p.style.transitionDuration = fade + "ms";
    p.style.transitionDelay = Math.round(i * step) + "ms";
  });

  const startOpening = () => {
    clearTimeout(readyTimer);
    clearTimeout(narrTimer);
    clearTimeout(btnTimer);
    started = false;
    stage.classList.remove("is-ready", "has-started", "is-instant");
    narration.classList.remove("is-in");
    hintBtn.inert = true;
    hideButton(next);
    title.style.animation = "none";
    void title.offsetWidth;
    title.style.animation = "";
    stage.style.setProperty("--title-fade", ms(CONFIG.titleFadeMs) + "ms");
    readyTimer = setTimeout(() => {
      stage.classList.add("is-ready");
      hintBtn.inert = false;
    }, ms(CONFIG.titleFadeMs));
  };

  resetIntroFn = startOpening;
  startOpening();

  const startNarration = () => {
    if (started) return;
    started = true;
    clearTimeout(readyTimer);
    hintBtn.inert = true;
    playClickSound();
    haptic(15);
    stage.classList.add("is-ready", "has-started");
    const move = ms(CONFIG.titleMoveMs);
    narrTimer = setTimeout(() => narration.classList.add("is-in"), move);
    btnTimer = setTimeout(() => showButton(next), move + total + 250);
  };

  onTap(hintBtn, (e) => {
    e.stopPropagation();
    startNarration();
  });

  onTap(next, () => {
    if (buttonReady(next)) {
      playClickSound();
      goTo(2);
    }
  });

  onTap(stage, (e) => {
    if (currentStage !== 1 || e.target.closest("#introNext")) return;
    if (!started) {
      clearTimeout(readyTimer);
      stage.classList.add("is-instant", "is-ready");