// ====== Data prestasi ======
// r: 1 = Juara 1, 2 = Juara 2, 3 = Juara 3, 0 = lainnya (mis. Juara Harapan)
const events = [
  {
    date: "2–3 Desember 2026",
    title: "Piala Ibu Negara (PIN) 2026",
    place: "Jakarta International Roller Track Arena, Jakarta",
    results: [{ r: 2, t: "Juara 2 Speed Team Sprint 500M+D KU-Junior Putra" }],
  },
  {
    date: "15–17 Mei 2026",
    title: "Champ of The Champ (COC) 2026",
    place: "Velodrome Sepatu Roda Jatidiri, Semarang, Jawa Tengah",
    results: [
      { r: 1, t: "Juara 1 Speed Team Sprint 500M+D KU-Junior Putra" },
      { r: 2, t: "Juara 2 Speed 1000M KU-Junior Putra" },
      { r: 3, t: "Juara 3 Speed 500M KU-Junior Putra" },
    ],
  },
  {
    date: "1–3 Mei 2026",
    title: "GWRC Roller Games 2026",
    place: "International Skating Rink Arena Grand Wisata, Bekasi, Jawa Barat",
    results: [
      { r: 1, t: "Juara 1 Speed Team Sprint 500M+D KU-Junior Putra" },
      { r: 3, t: "Juara 3 200DTT KU-Junior Putra" },
    ],
  },
  {
    date: "4–6 September 2026",
    title: "Kejuaraan Sepatu Roda Tingkat Nasional GWIS Open 2026",
    place: "International Skating Rink Arena Grand Wisata, Bekasi, Jawa Barat",
    results: [
      { r: 2, t: "Juara 2 Speed Sprint 500M+D KU-Junior Putra" },
      { r: 2, t: "Juara 2 Speed Team Sprint 500M KU-Junior Putra" },
      { r: 2, t: "Juara 2 Speed ITT 200M KU-Junior Putra" },
      { r: 3, t: "Juara 3 Speed 1000M KU-Junior Putra" },
    ],
  },
  {
    date: "9–11 April 2026",
    title: "Piala Walikota Bekasi – Bekasi Open 2026",
    place: "Track Sepatu Roda Patriot, Kota Bekasi",
    results: [{ r: 3, t: "Juara 3 Speed Relay 3000M Junior-Senior Putra" }],
  },
  {
    date: "11–13 Desember 2025 · Babak Kualifikasi",
    title: "BK Porprov XV Jawa Barat 2026",
    place: "Track Sepatu Roda Patriot, Kota Bekasi",
    results: [
      { r: 2, t: "Juara 2 Team Sprint 500M Putra" },
      { r: 3, t: "Juara 3 Relay 3.000M Putra" },
      { r: 3, t: "Juara 3 Sprint ITT 200M Putra" },
    ],
  },
  {
    date: "3–5 Desember 2025",
    title: "Kejuaraan Nasional Sepatu Roda Piala Surono Medan 2025",
    place: "Lintasan Sepatu Roda Dispora, Medan, Sumatera Utara",
    results: [
      { r: 1, t: "Juara 1 500M KU-D" },
      { r: 1, t: "Juara 1 Team Sprint 500M+D KU-D" },
      { r: 1, t: "Juara 1 Relay 3000M KU-D" },
      { r: 3, t: "Juara 3 200M DTT KU-D" },
    ],
  },
  {
    date: "29–31 Agustus 2025",
    title: "Verka Cup – V3 International Inline Skate Open 2025",
    place: "Jakarta International Roller Track Arena",
    results: [
      { r: 1, t: "Juara 1 Relay 1.800M Speed KU-D" },
      { r: 2, t: "Juara 2 Speed 1.000M KU-D" },
    ],
  },
  {
    date: "8–10 Agustus 2025",
    title: "Piala Walikota Malang XII 2025",
    place: "Alun-Alun Tugu, Kota Malang, Jawa Timur",
    results: [
      { r: 1, t: "Juara 1 Speed 1 Lap KU-D" },
      { r: 2, t: "Juara 2 Speed 12 Lap PTP KU-D" },
      { r: 0, t: "Juara Harapan 2 Speed Half Marathon KU-D" },
    ],
  },
  {
    date: "20–21 Desember 2025",
    title: "Botanical Park Inline Skate Series 3 2025",
    place: "Botanical Park, BSD, Tangerang, Banten",
    results: [
      { r: 1, t: "Juara 1 200M ITT KU-D" },
      { r: 1, t: "Juara 1 1000M KU-D" },
    ],
  },
  {
    date: "22–23 Februari 2025",
    title: "Botanical Park Inline Skate Series 1 2025",
    place: "Botanical Park, BSD, Tangerang, Banten",
    results: [
      { r: 1, t: "Juara 1 Team Sprint 500M+D KU-D" },
      { r: 2, t: "Juara 2 ITT 200M KU-D" },
      { r: 2, t: "Juara 2 1000M KU-D" },
    ],
  },
  {
    date: "17–19 April 2025",
    title: "Piala Walikota Sukabumi 2025",
    place: "Sirkuit Sepatu Roda Lapang Merdeka, Kota Sukabumi",
    results: [
      { r: 2, t: "Juara 2 Speed ITT 100M KU-D" },
      { r: 2, t: "Juara 2 Team Sprint Mix" },
      { r: 2, t: "Juara 2 Relay Mix" },
      { r: 3, t: "Juara 3 Speed 1000M KU-D" },
    ],
  },
  {
    date: "23–25 Mei 2025",
    title:
      "Botanical Park Inline Skate Series 2 International Open Championship 2025",
    place: "Botanical Park, BSD Kab. Tangerang, Banten",
    results: [
      { r: 1, t: "Juara 1 Sprint 500M+D KU-D" },
      { r: 1, t: "Juara 1 Sprint ITT 200M KU-D" },
      { r: 1, t: "Juara 1 Relay 3.000M KU-D" },
    ],
  },
];

// Tanggal mulai (YYYY-MM-DD) dibaca OTOMATIS dari teks "date" di atas,
// jadi lomba baru cukup ditambah di daftar events tanpa daftar tanggal tambahan.
const bulan = {
  januari: 1,
  februari: 2,
  maret: 3,
  april: 4,
  mei: 5,
  may: 5,
  juni: 6,
  juli: 7,
  agustus: 8,
  september: 9,
  oktober: 10,
  november: 11,
  desember: 12,
};
function isoFromDate(d) {
  const m = d.match(/(\d{1,2})(?:\s*[–-]\s*\d{1,2})?\s+([A-Za-z]+)\s+(\d{4})/);
  if (!m) return "0000-00-00";
  return `${m[3]}-${String(bulan[m[2].toLowerCase()] || 0).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}
events.forEach((e) => (e.iso = isoFromDate(e.date)));
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// ====== Render + filter medali + urutan tanggal ======
const medalName = { 1: "Juara 1", 2: "Juara 2", 3: "Juara 3" };
let curFilter = "all",
  sortAsc = true; // default: 2025 → 2026

function renderAch(animate = false) {
  const f = curFilter === "all" ? null : +curFilter;
  const list = events
    .map((e) => ({
      ...e,
      shown: f ? e.results.filter((x) => x.r === f) : e.results,
    }))
    .filter((e) => e.shown.length)
    .sort((a, b) =>
      sortAsc ? a.iso.localeCompare(b.iso) : b.iso.localeCompare(a.iso),
    );
  let lastYear = "";
  $("#achList").innerHTML =
    list
      .map((e, i) => {
        const year = e.iso.slice(0, 4);
        const head = year !== lastYear ? `<h3 class="year">${year}</h3>` : "";
        lastYear = year;
        return (
          head +
          `
    <article class="event ${animate ? "pop" : "reveal"}" style="${animate ? `animation-delay:${Math.min(i, 6) * 40}ms` : `transition-delay:${Math.min(i, 4) * 50}ms`}">
      <div class="event-info">
        <span class="event-date">${e.date}</span>
        <h3>${e.title}</h3>
        <p>${e.place}</p>
      </div>
      <div class="pills">${e.shown.map((x) => `<span class="pill r${x.r}">${x.t}</span>`).join("")}</div>
    </article>`
        );
      })
      .join("") || `<p class="empty">Belum ada hasil untuk filter ini.</p>`;
  const total = list.reduce((n, e) => n + e.shown.length, 0);
  $("#filterHint").textContent = f
    ? `Menampilkan ${total} hasil ${medalName[f]} dari ${list.length} kejuaraan. Klik "Semua" untuk kembali.`
    : "Klik medali untuk menyaring hasil.";
  $("#sortBtn").textContent = sortAsc
    ? "↑ Terlama ke terbaru"
    : "↓ Terbaru ke terlama";
  if (!animate) $$("#achList .reveal").forEach((el) => io.observe(el));
}

// Jumlah di tiap chip
$("#c-all").textContent = events.length;
[1, 2, 3].forEach(
  (n) =>
    ($("#c-" + n).textContent = events.reduce(
      (s, e) => s + e.results.filter((x) => x.r === n).length,
      0,
    )),
);

$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  // klik medali yang sedang aktif = kembali ke Semua
  curFilter =
    b.classList.contains("active") && b.dataset.filter !== "all"
      ? "all"
      : b.dataset.filter;
  $$(".chip").forEach((c) => {
    const on = c.dataset.filter === curFilter;
    c.classList.toggle("active", on);
    c.setAttribute("aria-pressed", on);
  });
  renderAch(true);
});
$("#sortBtn").addEventListener("click", () => {
  sortAsc = !sortAsc;
  renderAch(true);
});

// Menu mobile
const burger = $("#burger"),
  menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("#menu a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", false);
  }),
);

// Header shadow + menu aktif
const sections = $$("main section[id]"),
  links = $$("#menu a:not(.btn)");
function onScroll() {
  $("#header").classList.toggle("scrolled", scrollY > 10);
  let cur = sections[0].id;
  sections.forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = s.id;
  });
  links.forEach((l) =>
    l.classList.toggle("active", l.getAttribute("href") === "#" + cur),
  );
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Scroll reveal + counter angka
function countUp(el) {
  const target = +el.dataset.count,
    suffix = el.dataset.suffix || "",
    t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / 1200, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      io.unobserve(e.target);
    }),
  { threshold: 0.15 },
);

// Form kontak (membuka aplikasi email)
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const n = $("#fName"),
    m = $("#fEmail"),
    g = $("#fMsg"),
    note = $("#formNote");
  let ok = true;
  [n, m, g].forEach((f) => {
    const bad = !f.value.trim() || (f === m && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });
  note.className = "form-note";
  if (!ok) {
    note.textContent = "Mohon lengkapi semua kolom dengan benar.";
    return;
  }
  note.textContent = "Membuka aplikasi email Anda...";
  note.classList.add("ok");
  location.href = `mailto:putrabasawan@gmail.com?subject=${encodeURIComponent("Pesan dari " + n.value)}&body=${encodeURIComponent(g.value + "\n\n" + m.value)}`;
});

$("#year").textContent = new Date().getFullYear();

// Observe semua elemen reveal & render awal
$$(".reveal").forEach((el) => io.observe(el));
renderAch();
