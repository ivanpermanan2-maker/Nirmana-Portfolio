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

function bindImage(img, holder) {
  holder.classList.remove("no-img");
  const first = img.getAttribute("src") || "";
  const base = first.replace(/\.(webp|jpe?g|png|avif)$/i, "");
  const queue = ["webp", "jpg", "jpeg", "png", "JPG", "PNG", "WEBP"].map((e) => `${base}.${e}`).filter((p) => p !== first);
  img.onerror = () => {
    const next = queue.shift();
    if (next) img.src = next;
    else holder.classList.add("no-img");
  };
  if (first && img.complete && img.naturalWidth === 0) img.onerror();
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
      hintBtn.inert = false;
      if (e.target.closest("#introHint")) startNarration();
      return;
    }
    if (!next.classList.contains("is-visible")) {
      clearTimeout(narrTimer);
      clearTimeout(btnTimer);
      stage.classList.add("is-instant");
      narration.classList.add("is-in");
      showButton(next);
    }
  });
}

function initProfile() {
  const stage = $("#stage-profile");
  const next = $("#profileNext");
  bindImage($("#profileImg"), $("#profilePhoto"));
  onTap(next, () => {
    if (buttonReady(next)) {
      playClickSound();
      goTo(3);
    }
  });

  onTap(stage, (e) => {
    if (currentStage !== 2 || e.target.closest("#profileNext")) return;
    if (!next.classList.contains("is-visible")) {
      clearTimeout(profileTimer);
      stage.classList.add("is-instant");
      showButton(next);
    }
  });
}

const STATE_KEY = "inp_card_states";
let cardStates = {};
try { cardStates = JSON.parse(sessionStorage.getItem(STATE_KEY)) || {}; } catch (e) {}

if (location.hash === "#beranda" && /nirmana-nusantara/.test(document.referrer)) {
  cardStates[1] = "done";
  try { sessionStorage.setItem(STATE_KEY, JSON.stringify(cardStates)); } catch (e) {}
}

let activeWorkId = null;
let mobilePendingUnlockId = null;
let mobileReReadTableId = null;
let mobileFanIndex = 0;
let mobileAnimating = false;

function getState(id) {
  return ["revealed", "done"].includes(cardStates[id]) ? cardStates[id] : "unexplored";
}

function getUnlockedCount() {
  return WORKS.filter((w) => getState(w.id) === "done").length;
}

function updateMobileProgress(pulse = false) {
  const count = getUnlockedCount();
  const textEl = $("#progressText");
  const pillEl = $("#mobileProgress");
  const tableEl = $("#pokerTable");
  const resetBtn = $("#mobileResetBtn");

  if (textEl) textEl.textContent = `${count} / ${WORKS.length} Unlocked`;
  if (tableEl) tableEl.classList.toggle("has-cards", count > 0);
  if (resetBtn) resetBtn.classList.toggle("is-visible", count === WORKS.length);

  if (pillEl) {
    pillEl.classList.toggle("is-complete", count === WORKS.length);
    if (pulse) {
      pillEl.classList.remove("is-pulse");
      void pillEl.offsetWidth;
      pillEl.classList.add("is-pulse");
      setTimeout(() => pillEl.classList.remove("is-pulse"), 360);
    }
  }
}

function paintCard(id) {
  const li = $(`.card-slot[data-work="${id}"]`, $("#works"));
  const w = WORKS.find((x) => x.id === id);
  if (!li || !w) return;
  const s = getState(id);
  li.dataset.state = s;
  li.classList.toggle("is-unlocked-in-table", s === "done");
  $(".tarot-card", li).setAttribute(
    "aria-label",
    s === "unexplored" ? `Kartu misteri ${w.roman}, ketuk untuk membuka` : `${w.roman}: ${w.title}`
  );

  const tableBtn = $(`.table-card[data-table-work="${id}"]`);
  if (tableBtn) {
    tableBtn.classList.toggle("is-landed", s === "done");
    if (s !== "done") tableBtn.classList.remove("is-landing-target");
  }
}

function setCardState(id, state, paint = true) {
  cardStates[id] = state;
  try { sessionStorage.setItem(STATE_KEY, JSON.stringify(cardStates)); } catch (e) {}
  if (paint) {
    paintCard(id);
    updateMobileProgress();
  }
}

function getRemainingFanSlots() {
  return [...$("#works").querySelectorAll(".card-slot")].filter(
    (slot) => getState(Number(slot.dataset.work)) !== "done"
  );
}

function clearMobileFanStyles() {
  $("#works").querySelectorAll(".card-slot").forEach((slot) => {
    slot.classList.remove("is-fan-active", "is-flying-out");
    slot.style.removeProperty("--fan-tx");
    slot.style.removeProperty("--fan-ty");
    slot.style.removeProperty("--fan-rot");
    slot.style.removeProperty("--fan-scale");
    slot.style.zIndex = "";
  });
}

const FAN_GAP = 26;

function fanPose(d, pitch, k) {
  const a = Math.abs(d);
  const s = Math.sign(d);
  const e = a * k;
  return {
    tx: d * pitch + s * Math.min(a, 1) * FAN_GAP,
    ty: -14 + Math.min(a, 1) * 14 + e * e * 3.2,
    rot: Math.max(-15, Math.min(15, d * k * 5.2)),
    scale: 1.08 - Math.min(a, 1) * 0.10 - Math.max(0, e - 1) * 0.025,
    z: 20 - Math.round(a * 2)
  };
}

function fanPitch(clamped, n, k, w, h) {
  const limit = innerWidth / 2 - w * 0.28;
  const pivot = h * 0.85;
  let pitch = 34;
  [-clamped, n - 1 - clamped].forEach((d) => {
    const a = Math.abs(d);
    if (a < 1) return;
    const p = fanPose(d, 0, k);
    const rest = FAN_GAP + pivot * Math.sin(Math.abs(p.rot) * Math.PI / 180) * p.scale;
    pitch = Math.min(pitch, (limit - rest) / a);
  });
  return Math.max(10, pitch);
}

function stripFanVars(slot) {
  slot.classList.remove("is-fan-active");
  slot.style.removeProperty("--fan-tx");
  slot.style.removeProperty("--fan-ty");
  slot.style.removeProperty("--fan-rot");
  slot.style.removeProperty("--fan-scale");
  slot.style.zIndex = "";
}

function applyMobileFanLayout(focusFloat, animate = true, ctx = null) {
  if (!isMobileView()) return;
  const slots = ctx ? ctx.slots : getRemainingFanSlots();
  const n = slots.length;

  if (!ctx) {
    $("#works").querySelectorAll(".card-slot").forEach((slot) => {
      if (getState(Number(slot.dataset.work)) === "done") stripFanVars(slot);
    });
  }

  if (n === 0) {
    updateMobileProgress();
    return;
  }

  const clamped = Math.max(0, Math.min(n - 1, focusFloat));
  const activeRounded = Math.round(clamped);
  const k = Math.min(1, 3 / Math.max(1, clamped, n - 1 - clamped));
  const w = ctx ? ctx.w : slots[0].offsetWidth || 120;
  const h = ctx ? ctx.h : slots[0].offsetHeight || 170;
  const pitch = fanPitch(clamped, n, k, w, h);

  if (animate) $("#works").classList.remove("is-dragging");

  for (let i = 0; i < n; i++) {
    const slot = slots[i];
    const d = i - clamped;
    const p = fanPose(d, pitch, k);
    const st = slot.style;
    st.setProperty("--fan-tx", p.tx.toFixed(1) + "px");
    st.setProperty("--fan-ty", p.ty.toFixed(1) + "px");
    st.setProperty("--fan-rot", p.rot.toFixed(2) + "deg");
    st.setProperty("--fan-scale", p.scale.toFixed(3));
    const z = String(p.z);
    if (st.zIndex !== z) st.zIndex = z;
    const active = i === activeRounded && Math.abs(d) < 0.48;
    if (slot.classList.contains("is-fan-active") !== active) slot.classList.toggle("is-fan-active", active);
  }
}

function setMobileFanIndex(idx, withHaptic = false) {
  const slots = getRemainingFanSlots();
  if (!slots.length) return;
  const next = Math.max(0, Math.min(slots.length - 1, idx));
  if (next !== mobileFanIndex && withHaptic) {
    haptic(15);
    playClickSound("tick");
  }
  mobileFanIndex = next;
  applyMobileFanLayout(mobileFanIndex, true);
}

function openFanCardMobile(slot) {
  if (mobileAnimating || !slot) return;
  const id = Number(slot.dataset.work);
  const w = WORKS.find((x) => x.id === id);
  if (!w) return;

  mobileAnimating = true;
  hideSwipeGuide();
  haptic(20);
  playClickSound();

  if (REDUCED) {
    activeWorkId = id;
    mobilePendingUnlockId = id;
    mobileReReadTableId = null;
    openCardModal(w, $(".tarot-card", slot));
    mobileAnimating = false;
    return;
  }

  const rect = slot.getBoundingClientRect();
  const vw = innerWidth;
  const vh = innerHeight;
  const targetW = Math.min(vw * 0.56, 220);
  const targetH = targetW * (4 / 3);
  const dx = (vw / 2 - targetW / 2) - rect.left;
  const dy = (vh / 2 - targetH / 2) - rect.top;
  const scaleX = targetW / rect.width;
  const scaleY = targetH / rect.height;

  const flight = document.createElement("div");
  flight.className = "fan-flight-card";
  flight.style.width = `${rect.width}px`;
  flight.style.height = `${rect.height}px`;
  flight.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0) scale(1) rotateY(0deg)`;
  flight.innerHTML = `
    <div class="fan-flight-face fan-flight-front${slot.classList.contains("is-linked") ? " is-gold" : ""}"><span>?</span></div>
    <div class="fan-flight-face fan-flight-back"><img src="${w.image}" alt=""></div>
  `;
  document.body.appendChild(flight);

  slot.classList.add("is-flying-out");
  void flight.offsetWidth;

  requestAnimationFrame(() => {
    flight.style.transform = `translate3d(${rect.left + dx}px, ${rect.top + dy}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)}) rotateY(180deg)`;
  });

  setTimeout(() => {
    activeWorkId = id;
    mobilePendingUnlockId = id;
    mobileReReadTableId = null;
    openCardModal(w, $(".tarot-card", slot));
    flight.style.opacity = "0";
    setTimeout(() => {
      flight.remove();
      mobileAnimating = false;
    }, 240);
  }, 360);
}

function landCardOntoTableMobile(id) {
  const w = WORKS.find((x) => x.id === id);
  const fanSlot = $(`.card-slot[data-work="${id}"]`, $("#works"));
  const tableCard = $(`.table-card[data-table-work="${id}"]`);

  if (!w || !tableCard) {
    setCardState(id, "done");
    return;
  }

  cardStates[id] = "done";
  try { sessionStorage.setItem(STATE_KEY, JSON.stringify(cardStates)); } catch (e) {}

  if (fanSlot) {
    fanSlot.classList.remove("is-flying-out", "is-fan-active");
    fanSlot.classList.add("is-unlocked-in-table");
    fanSlot.dataset.state = "done";
  }

  const remaining = getRemainingFanSlots();
  if (remaining.length > 0) {
    mobileFanIndex = Math.min(mobileFanIndex, remaining.length - 1);
    applyMobileFanLayout(mobileFanIndex, true);
  }

  tableCard.classList.add("is-landing-target");
  $("#pokerTable").classList.add("has-cards");

  if (REDUCED) {
    tableCard.classList.remove("is-landing-target");
    tableCard.classList.add("is-landed");
    updateMobileProgress(true);
    haptic(30);
    return;
  }

  const targetRect = tableCard.getBoundingClientRect();
  const vw = innerWidth;
  const vh = innerHeight;
  const startW = Math.min(vw * 0.5, 200);
  const startH = startW * (4 / 3);
  const startX = (vw - startW) / 2;
  const startY = (vh - startH) / 2;

  const flyer = document.createElement("div");
  flyer.className = "table-land-card";
  flyer.style.width = `${startW}px`;
  flyer.style.height = `${startH}px`;
  flyer.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(1)`;
  flyer.innerHTML = `<img src="${w.image}" alt="">`;
  document.body.appendChild(flyer);

  void flyer.offsetWidth;

  const sx = targetRect.width / startW;
  const sy = targetRect.height / startH;

  requestAnimationFrame(() => {
    flyer.style.transform = `translate3d(${targetRect.left}px, ${targetRect.top}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    flyer.style.transformOrigin = "0 0";
  });

  setTimeout(() => {
    tableCard.classList.remove("is-landing-target");
    tableCard.classList.add("is-landed");
    updateMobileProgress(true);
    haptic(30);
    flyer.style.opacity = "0";
    setTimeout(() => flyer.remove(), 220);
  }, 470);
}

function shrinkBackToTableSlotMobile(id) {
  const w = WORKS.find((x) => x.id === id);
  const tableCard = $(`.table-card[data-table-work="${id}"]`);
  if (!w || !tableCard || REDUCED) return;

  const targetRect = tableCard.getBoundingClientRect();
  const vw = innerWidth;
  const vh = innerHeight;
  const startW = Math.min(vw * 0.46, 185);
  const startH = startW * (4 / 3);
  const startX = (vw - startW) / 2;
  const startY = (vh - startH) / 2;

  const flyer = document.createElement("div");
  flyer.className = "table-land-card";
  flyer.style.width = `${startW}px`;
  flyer.style.height = `${startH}px`;
  flyer.style.transformOrigin = "0 0";
  flyer.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(1)`;
  flyer.innerHTML = `<img src="${w.image}" alt="">`;
  document.body.appendChild(flyer);

  void flyer.offsetWidth;
  const sx = targetRect.width / startW;
  const sy = targetRect.height / startH;

  requestAnimationFrame(() => {
    flyer.style.transform = `translate3d(${targetRect.left}px, ${targetRect.top}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  });

  setTimeout(() => {
    haptic(15);
    flyer.style.opacity = "0";
    setTimeout(() => flyer.remove(), 200);
  }, 420);
}

function resetMobileDeck() {
  playClickSound();
  haptic([15, 30, 15]);
  cardStates = {};
  try { sessionStorage.removeItem(STATE_KEY); } catch (e) {}

  WORKS.forEach((w) => {
    const tableCard = $(`.table-card[data-table-work="${w.id}"]`);
    if (tableCard) tableCard.classList.remove("is-landed", "is-landing-target");
    paintCard(w.id);
  });

  mobileFanIndex = 0;
  updateMobileProgress();
  startDeckAnimation(CONFIG.resetShuffleMs);
}

const cardModal = $("#cardModal");
let lastTrigger = null;

function openCardModal(w, triggerEl) {
  lastTrigger = triggerEl || document.activeElement;
  $("#modalPhNum").textContent = w.roman;
  $("#modalPhPath").textContent = w.image;
  $("#modalIndex").textContent = `${w.roman} · ${w.suit}`;
  $("#modalTitle").textContent = w.title;
  $("#modalMeta").textContent = w.meta || "";
  $("#modalDesc").innerHTML = w.detail || w.desc;

  const subLink = $("#modalSubLink");
  const isLinked = !w.href.startsWith("#");
  if (subLink) {
    subLink.hidden = !isLinked;
    if (isLinked) subLink.href = w.href;
  }

  const img = $("#modalImg");
  img.alt = w.alt || w.title;
  img.src = w.image;
  bindImage(img, $("#modalMedia"));

  cardModal.inert = false;
  cardModal.classList.add("is-open");
  cardModal.setAttribute("aria-hidden", "false");
  setTimeout(() => $("#modalClose").focus(), 60);
}

function closeCardModal(silent = false) {
  if (!cardModal.classList.contains("is-open")) return;
  cardModal.classList.remove("is-open");
  cardModal.setAttribute("aria-hidden", "true");
  cardModal.inert = true;

  const pendingId = mobilePendingUnlockId;
  const reReadId = mobileReReadTableId;
  mobilePendingUnlockId = null;
  mobileReReadTableId = null;

  if (isMobileView() && !silent) {
    activeWorkId = null;
    if (pendingId !== null) {
      landCardOntoTableMobile(pendingId);
    } else if (reReadId !== null) {
      shrinkBackToTableSlotMobile(reReadId);
    }
    return;
  }

  if (activeWorkId !== null) {
    setCardState(activeWorkId, "done");
    activeWorkId = null;
  }
  if (!silent && lastTrigger && typeof lastTrigger.focus === "function") {
    lastTrigger.focus();
  }
}

onTap($("#modalClose"), () => { playClickSound(); closeCardModal(); });
onTap($("#modalBack"), () => { playClickSound(); closeCardModal(); });
cardModal.addEventListener("click", (e) => {
  if (e.target === cardModal) { playClickSound(); closeCardModal(); }
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cardModal.classList.contains("is-open")) closeCardModal();
});

onTap($("#modalSubLink"), (e) => {
  e.preventDefault();
  const href = $("#modalSubLink").getAttribute("href");
  if (mobilePendingUnlockId !== null) {
    setCardState(mobilePendingUnlockId, "done");
    mobilePendingUnlockId = null;
  }
  closeCardModal(true);
  const chosenSlot = $(`.card-slot[data-work="1"]`, $("#works"));
  if (chosenSlot) {
    chosenSlot.classList.remove("is-unlocked-in-table", "is-flying-out");
    launchSubPortal(chosenSlot, href);
  } else {
    location.href = href;
  }
});

let portalActive = false;

function launchSubPortal(chosenSlot, href) {
  if (portalActive) return;
  portalActive = true;
  playClickSound("portal");

  if (REDUCED) {
    location.href = href;
    return;
  }

  const slots = [...$("#works").querySelectorAll(".card-slot")];
  const overlay = $("#portalOverlay");
  const vw = innerWidth, vh = innerHeight;
  const targetX = vw / 2, targetY = vh / 2;

  slots.forEach((slot) => {
    const r = slot.getBoundingClientRect();
    const sx = r.left + r.width / 2;
    const sy = r.top + r.height / 2;

    if (slot === chosenSlot) {
      const dx = Math.round(targetX - sx);
      const dy = Math.round(targetY - sy);
      const scale = vw < 640 ? 1.1 : Math.min(1.36, (vh * 0.68) / r.height);
      slot.style.setProperty("--cx", dx + "px");
      slot.style.setProperty("--cy", dy + "px");
      slot.style.setProperty("--cs", scale.toFixed(3));
      slot.classList.add("is-chosen");
    } else {
      const dirX = sx < targetX ? -160 : 160;
      const dirY = sy < targetY ? -100 : 120;
      slot.style.setProperty("--out-x", dirX + "px");
      slot.style.setProperty("--out-y", dirY + "px");
    }
  });

  document.body.classList.add("is-portal");
  overlay.classList.add("is-active");

  setTimeout(() => overlay.classList.add("is-cracking"), 450);
  setTimeout(() => {
    chosenSlot.classList.add("is-opening");
    overlay.classList.add("is-flash");
  }, 1400);
  setTimeout(() => {
    location.href = href;
  }, 1980);
}

let shuffleTimer = null;
let dealDoneTimer = null;
let deckDealt = false;

function computeStackOffsets() {
  const deck = $("#works");
  const slots = [...deck.querySelectorAll(".card-slot")];
  const dRect = deck.getBoundingClientRect();
  const cx = dRect.left + dRect.width / 2;
  const cy = dRect.top + dRect.height / 2;

  slots.forEach((slot) => {
    slot.style.transform = "";
    const r = slot.getBoundingClientRect();
    const dx = Math.round(cx - (r.left + r.width / 2));
    const dy = Math.round(cy - (r.top + r.height / 2));
    slot.style.setProperty("--dx", dx + "px");
    slot.style.setProperty("--dy", dy + "px");
  });
}

function finishDeal(instant, quiet = false) {
  const deck = $("#works");
  const status = $("#dealStatus");
  const slots = [...deck.querySelectorAll(".card-slot")];

  clearTimeout(shuffleTimer);
  clearTimeout(dealDoneTimer);
  deckDealt = true;

  deck.classList.remove("is-shuffling");
  status.classList.add("is-done");

  if (isMobileView()) {
    const remaining = getRemainingFanSlots();
    const smooth = !instant && !REDUCED;
    mobileFanIndex = 0;
    void deck.offsetWidth;
    slots.forEach((slot) => {
      const idx = remaining.indexOf(slot);
      slot.style.removeProperty("--dx");
      slot.style.removeProperty("--dy");
      slot.style.transitionDelay = smooth && idx > -1 ? (idx * CONFIG.fanStaggerMs) + "ms" : "0ms";
    });
    deck.classList.toggle("is-dealing", smooth);
    deck.classList.add("is-dealt");
    applyMobileFanLayout(0, smooth);
    updateMobileProgress();
    if (smooth) {
      dealDoneTimer = setTimeout(settleDeal, remaining.length * CONFIG.fanStaggerMs + 800);
    }
    if (!quiet && remaining.length > 0) showSwipeGuide();
    return;
  }

  clearMobileFanStyles();

  if (instant || REDUCED) {
    slots.forEach((slot) => {
      slot.style.transitionDelay = "0ms";
      slot.style.removeProperty("--dx");
      slot.style.removeProperty("--dy");
    });
    deck.classList.add("is-dealt");
    return;
  }

  slots.forEach((slot, i) => {
    slot.style.transitionDelay = (i * CONFIG.dealStaggerMs) + "ms";
  });
  void deck.offsetWidth;
  slots.forEach((slot) => {
    slot.style.removeProperty("--dx");
    slot.style.removeProperty("--dy");
  });
  deck.classList.add("is-dealt");

  const totalDeal = slots.length * CONFIG.dealStaggerMs + 1050;
  dealDoneTimer = setTimeout(() => {
    slots.forEach((slot) => { slot.style.transitionDelay = "0ms"; });
  }, totalDeal);
}

let swipeGuideShowTimer = null;
let swipeGuideHideTimer = null;

function hideSwipeGuide() {
  clearTimeout(swipeGuideShowTimer);
  clearTimeout(swipeGuideHideTimer);
  const guide = $("#swipeGuide");
  if (guide) guide.classList.remove("is-visible");
}

function showSwipeGuide() {
  const guide = $("#swipeGuide");
  if (!guide || !isMobileView()) return;
  hideSwipeGuide();
  swipeGuideShowTimer = setTimeout(() => {
    if (!deckDealt || !getRemainingFanSlots().length) return;
    guide.classList.add("is-visible");
    swipeGuideHideTimer = setTimeout(hideSwipeGuide, CONFIG.swipeGuideMs);
  }, ms(CONFIG.swipeGuideDelayMs));
}

function settleDeal() {
  const deck = $("#works");
  clearTimeout(dealDoneTimer);
  deck.classList.remove("is-dealing");
  deck.querySelectorAll(".card-slot").forEach((slot) => { slot.style.transitionDelay = "0ms"; });
}

function restoreHomeState() {
  const deck = $("#works");
  const slots = [...deck.querySelectorAll(".card-slot")];
  try { cardStates = JSON.parse(sessionStorage.getItem(STATE_KEY)) || {}; } catch (err) { cardStates = {}; }

  clearTimeout(shuffleTimer);
  clearTimeout(dealDoneTimer);
  hideSwipeGuide();
  portalActive = false;
  mobileAnimating = false;
  activeWorkId = null;
  mobilePendingUnlockId = null;
  mobileReReadTableId = null;
  document.querySelectorAll(".fan-flight-card, .table-land-card").forEach((el) => el.remove());
  document.querySelectorAll(".table-card.is-landing-target").forEach((el) => el.classList.remove("is-landing-target"));
  document.body.classList.remove("is-portal");
  $("#portalOverlay").classList.remove("is-active", "is-cracking", "is-flash");

  deck.classList.add("is-restoring");
  deck.classList.remove("is-shuffling", "is-dealing", "is-dragging");
  slots.forEach((slot) => {
    slot.classList.remove("is-chosen", "is-opening", "is-flying-out", "is-fan-active");
    ["--cx", "--cy", "--cs", "--out-x", "--out-y", "--dx", "--dy"].forEach((p) => slot.style.removeProperty(p));
    slot.style.transform = "";
    slot.style.transitionDelay = "0ms";
  });

  WORKS.forEach((w) => paintCard(w.id));
  updateMobileProgress();

  deckDealt = true;
  deck.classList.add("is-dealt");
  $("#dealStatus").classList.add("is-done");
  clearMobileFanStyles();
  mobileFanIndex = 0;
  if (isMobileView()) applyMobileFanLayout(0, false);

  void deck.offsetWidth;
  requestAnimationFrame(() => requestAnimationFrame(() => deck.classList.remove("is-restoring")));
}

function startDeckAnimation(customShuffleMs) {
  const deck = $("#works");
  const status = $("#dealStatus");
  const slots = [...deck.querySelectorAll(".card-slot")];
  const duration = typeof customShuffleMs === "number" ? customShuffleMs : CONFIG.shuffleMs;
  const wasFanned = deck.classList.contains("is-dealt");

  clearTimeout(shuffleTimer);
  clearTimeout(dealDoneTimer);
  hideSwipeGuide();
  portalActive = false;
  deckDealt = false;
  deck.classList.remove("is-dealing", "is-restoring");

  slots.forEach((slot) => {
    slot.classList.remove("is-chosen", "is-opening", "is-fan-active", "is-flying-out");
    ["--cx", "--cy", "--cs", "--out-x", "--out-y"].forEach((p) => slot.style.removeProperty(p));
    slot.style.transitionDelay = "0ms";
  });

  if (REDUCED) { finishDeal(true); return; }

  const spread = CONFIG.shuffleStaggerMs * (slots.length - 1);
  const cycles = Math.max(1, Math.round((duration - spread) / CONFIG.shuffleCycleMs));
  const cycleMs = Math.max(320, (duration - spread) / cycles);
  deck.style.setProperty("--shuf-cycle", Math.round(cycleMs) + "ms");
  deck.style.setProperty("--shuf-count", String(cycles));
  deck.style.setProperty("--shuf-stagger", CONFIG.shuffleStaggerMs + "ms");

  deck.classList.remove("is-dealt");
  status.classList.remove("is-done");

  const gather = wasFanned && isMobileView() ? 380 : 0;
  const begin = () => {
    if (isMobileView()) clearMobileFanStyles();
    else computeStackOffsets();
    deck.classList.add("is-shuffling");
    shuffleTimer = setTimeout(() => finishDeal(false), duration);
  };

  requestAnimationFrame(() => {
    if (gather > 0) {
      clearMobileFanStyles();
      shuffleTimer = setTimeout(begin, gather);
    } else {
      begin();
    }
  });
}

function initMobileFanGestures() {
  const handZone = $("#handZone");
  const deck = $("#works");
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let startFanIndex = 0;
  let gestureMode = null;
  let lastHapticIdx = -1;
  let ctx = null;
  let rafId = 0;
  let pendingIdx = null;

  const cancelFrame = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    pendingIdx = null;
  };

  const flushFrame = () => {
    rafId = 0;
    if (pendingIdx === null || !ctx) return;
    const raw = pendingIdx;
    pendingIdx = null;
    applyMobileFanLayout(raw, false, ctx);
    const nearest = Math.max(0, Math.min(ctx.n - 1, Math.round(raw)));
    if (nearest !== lastHapticIdx) {
      lastHapticIdx = nearest;
      haptic(15);
      playClickSound("tick");
    }
  };

  handZone.addEventListener("pointerdown", (e) => {
    hideSwipeGuide();
    if (isMobileView()) settleDeal();
    if (!isMobileView() || !deckDealt || portalActive || mobileAnimating) return;
    if (e.target.closest("#mobileResetBtn")) return;
    const slots = getRemainingFanSlots();
    if (!slots.length) return;

    cancelFrame();
    ctx = { slots, n: slots.length, w: slots[0].offsetWidth || 120, h: slots[0].offsetHeight || 170 };
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    startFanIndex = mobileFanIndex;
    lastHapticIdx = mobileFanIndex;
    gestureMode = null;
    try { handZone.setPointerCapture(e.pointerId); } catch (err) {}
  });

  handZone.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointerId || !ctx || !isMobileView() || !deckDealt) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!gestureMode && Math.hypot(dx, dy) > 8) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        gestureMode = "horizontal";
        deck.classList.add("is-dragging");
      } else if (dy < 0) {
        gestureMode = "vertical-up";
      }
    }

    if (gestureMode === "horizontal") {
      const maxIdx = ctx.n - 1;
      let rawIdx = startFanIndex - dx / 54;
      if (rawIdx < 0) rawIdx = rawIdx * 0.28;
      if (rawIdx > maxIdx) rawIdx = maxIdx + (rawIdx - maxIdx) * 0.28;
      pendingIdx = rawIdx;
      if (!rafId) rafId = requestAnimationFrame(flushFrame);
    }
  }, { passive: true });

  const endGesture = (e) => {
    if (e.pointerId !== pointerId) return;
    try { handZone.releasePointerCapture(e.pointerId); } catch (err) {}
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const mode = gestureMode;
    const c = ctx;
    pointerId = null;
    gestureMode = null;
    ctx = null;
    cancelFrame();
    deck.classList.remove("is-dragging");

    if (!c || !isMobileView() || !deckDealt) return;

    const remaining = c.slots;
    const maxIdx = c.n - 1;

    if (mode === "horizontal") {
      const rawIdx = startFanIndex - dx / 54;
      const snapped = Math.max(0, Math.min(maxIdx, Math.round(rawIdx)));
      if (snapped !== lastHapticIdx) haptic(15);
      mobileFanIndex = snapped;
      applyMobileFanLayout(mobileFanIndex, true, c);
      return;
    }

    if (mode === "vertical-up" && dy < -34) {
      const activeSlot = remaining[mobileFanIndex];
      if (activeSlot) openFanCardMobile(activeSlot);
      return;
    }

    if (Math.hypot(dx, dy) <= 10) {
      const tappedSlot = e.target.closest(".card-slot");
      if (!tappedSlot) return;
      const tappedIdx = remaining.indexOf(tappedSlot);
      if (tappedIdx === -1) return;

      if (tappedIdx !== mobileFanIndex) {
        setMobileFanIndex(tappedIdx, true);
      } else {
        openFanCardMobile(tappedSlot);
      }
    }
  };

  handZone.addEventListener("pointerup", endGesture);
  handZone.addEventListener("pointercancel", endGesture);

  onTap($("#mobileResetBtn"), () => {
    if (isMobileView()) resetMobileDeck();
  });
}

function renderWorks() {
  const stage = $("#stage-home");
  const list = $("#works");
  const tpl = $("#cardTpl");
  const tableTpl = $("#tableCardTpl");
  const rowTop = $("#tableRowTop");
  const rowBottom = $("#tableRowBottom");

  WORKS.forEach((w, index) => {
    const li = tpl.content.firstElementChild.cloneNode(true);
    const a = $(".tarot-card", li);
    const media = $(".card-media", li);
    const img = $("img", li);
    const isModal = w.href.startsWith("#");

    a.href = w.href;
    a.setAttribute("aria-label", `${w.roman}: ${w.title}`);
    $(".tarot-num", li).textContent = w.roman;
    $(".tarot-badge", li).textContent = w.badge || "";
    $(".tarot-suit", li).textContent = w.suit;
    $(".ph span", li).textContent = w.roman;
    $(".ph small", li).textContent = w.image;
    $("h3", li).textContent = w.title;
    $("p", li).innerHTML = w.desc;

    img.alt = w.alt || w.title;
    img.src = w.image;
    bindImage(img, media);

    li.dataset.work = w.id;
    if (!isModal) li.classList.add("is-linked");

    const mystery = document.createElement("div");
    mystery.className = "card-mystery";
    mystery.setAttribute("aria-hidden", "true");
    mystery.innerHTML = "<span>?</span>";
    a.appendChild(mystery);

    onTap(a, (e) => {
      e.preventDefault();
      if (isMobileView()) return;
      if (!deckDealt || portalActive) return;
      if (getState(w.id) === "unexplored") {
        playClickSound();
        setCardState(w.id, "revealed");
        return;
      }
      if (isModal) {
        playClickSound();
        activeWorkId = w.id;
        openCardModal(w, a);
      } else {
        setCardState(w.id, "done", false);
        launchSubPortal(li, w.href);
      }
    });

    list.appendChild(li);

    if (tableTpl && rowTop && rowBottom) {
      const tBtn = tableTpl.content.firstElementChild.cloneNode(true);
      const tMedia = $(".table-card-media", tBtn);
      const tImg = $("img", tBtn);

      tBtn.dataset.tableWork = w.id;
      tBtn.setAttribute("aria-label", `Buka kembali ${w.title}`);
      if (!isModal) tBtn.classList.add("is-linked");

      $(".table-card-num", tBtn).textContent = w.roman;
      $(".table-card-title", tBtn).textContent = w.title;
      $(".ph span", tBtn).textContent = w.roman;
      $(".ph small", tBtn).textContent = w.image;

      tImg.alt = w.alt || w.title;
      tImg.src = w.image;
      bindImage(tImg, tMedia);

      onTap(tBtn, () => {
        if (!isMobileView() || portalActive || mobileAnimating) return;
        playClickSound();
        haptic(15);
        activeWorkId = w.id;
        mobilePendingUnlockId = null;
        mobileReReadTableId = w.id;
        openCardModal(w, tBtn);
      });

      (index < 4 ? rowTop : rowBottom).appendChild(tBtn);
    }

    paintCard(w.id);
  });

  updateMobileProgress();
  initMobileFanGestures();

  onTap(stage, (e) => {
    if (currentStage !== 3 || portalActive) return;
    if (!deckDealt) {
      stage.classList.add("is-instant");
      finishDeal(true);
      return;
    }
    if (!isMobileView() && !e.target.closest(".tarot-card")) {
      stage.classList.add("is-instant");
    }
  });
}

MOBILE_MQ.addEventListener("change", () => {
  if (currentStage !== 3) return;
  if (isMobileView()) {
    const remaining = getRemainingFanSlots();
    if (remaining.length > 0) {
      mobileFanIndex = Math.max(0, Math.min(remaining.length - 1, mobileFanIndex));
      applyMobileFanLayout(mobileFanIndex, false);
    }
    updateMobileProgress();
  } else {
    clearMobileFanStyles();
  }
});

initTheme();
initIntro();
initProfile();
renderWorks();

if (CONFIG.rememberHome && location.hash === "#beranda") {
  resumeHome = true;
  goTo(3);
}

addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  restoreHomeState();
});