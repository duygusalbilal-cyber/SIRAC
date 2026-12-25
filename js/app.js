/* SİRÂC — Uygulama (router + ekranlar) */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $("#app");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toast = (m, ms = 2600) => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), ms); };
  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="15" height="14" rx="2"/><path d="m17 10 5-3v10l-5-3"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.3L21 10l-6.8 1.7L12 18l-2.2-6.3L3 10l6.8-1.7z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    heartF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v8h16v-8M12 3v13M7 8l5-5 5 5"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v13M7 11l5 5 5-5M4 21h16"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM23 9l-6 6M17 9l6 6"/></svg>',
    cc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M10 10.5a2.5 2.5 0 1 0 0 3M17 10.5a2.5 2.5 0 1 0 0 3"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22V4h13l-2 4 2 4H4"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-3px"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>',
    rw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><text x="12" y="15.5" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">10</text></svg>',
    ff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/><text x="12" y="15.5" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">10</text></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>'
  };

  Store.migrate();
  /* ---------- Kullanıcı eklenen içerikleri birleştir ---------- */
  (Store.get("customCats", [])).forEach(c => { if (!CATEGORIES.find(x => x.id === c.id)) CATEGORIES.push({ ...c, topics: [] }); });
  (Store.get("customTopics", [])).forEach(t => { const c = CATEGORIES.find(c => c.id === t.cat); if (c && !c.topics.find(x => x.id === t.id)) c.topics.push(t); });
  const overrides = Store.get("overrides", {});
  CATEGORIES.forEach(c => c.topics.forEach(t => { if (overrides[t.id]) Object.assign(t, overrides[t.id]); }));
  const ALL = () => CATEGORIES.flatMap(c => c.topics.map(t => ({ t, c })));
  const topicById = (id) => { for (const c of CATEGORIES) { const t = c.topics.find(x => x.id === id); if (t) return { t, c }; } return null; };
  const srcName = (k) => KAYNAK[k] || k;

  /* ---------- Markdown (güvenli, basit) ---------- */
  function md(s) {
    const lines = esc(s).split(/\n/); let out = "", inList = false;
    const inl = (t) => t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/\[(.+?)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    for (const l of lines) {
      const m = l.match(/^\s*[-*•]\s+(.*)/) || l.match(/^\s*\d+[.)]\s+(.*)/);
      if (m) { if (!inList) { out += "<ul>"; inList = true; } out += `<li>${inl(m[1])}</li>`; continue; }
      if (inList) { out += "</ul>"; inList = false; }
      if (/^#{1,3}\s/.test(l)) out += `<h3>${inl(l.replace(/^#+\s/, ""))}</h3>`;
      else if (/^&gt;\s?/.test(l)) out += `<blockquote>${inl(l.replace(/^&gt;\s?/, ""))}</blockquote>`;
      else if (l.trim()) out += `<p>${inl(l)}</p>`;
    }
    if (inList) out += "</ul>"; return out;
  }

  /* ---------- Kartlar ---------- */
  const fmtT = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  function topicCard(t, c, label) {
    const pr = Store.progress("t:" + t.id);
    return `<div class="card vcard" data-go="#/konu/${t.id}"><div class="vthumb"><canvas data-scene="${t.scene || c.scene}" data-seed="${Scenes.hash(t.id) % 9}"></canvas>${coverImg(t.id)}${label ? `<span class="lbl">${label}</span>` : ""}<span class="dur">${t.video ? "Editör senaryosu" : (t.ayat?.length ? t.ayat.length + " ayet grubu" : "Belgesel")}</span><div class="play">${ICON.play}</div></div>${pr ? `<div class="prog"><i style="width:${Math.min(100, pr.t / pr.d * 100)}%"></i></div>` : ""}<div class="vbody"><h3>${esc(t.title)}</h3><p>${esc(t.sub)}</p></div></div>`;
  }
  function videoCard(v) {
    const pr = Store.progress(v.id);
    return `<div class="card vcard" data-go="#/izle/${v.id}"><div class="vthumb">${v.thumb ? `<img src="${v.thumb}" alt="" style="object-position:center 35%">` : `<canvas data-scene="nur"></canvas>`}<span class="lbl">${v.format === "9:16" ? "DİKEY" : "YATAY"}</span><span class="dur">${fmtT(v.duration)}</span><div class="play">${ICON.play}</div></div>${pr ? `<div class="prog"><i style="width:${Math.min(100, pr.t / pr.d * 100)}%"></i></div>` : ""}<div class="vbody"><h3>${esc(v.title)}</h3><p>${new Date(v.createdAt).toLocaleDateString("tr-TR")} · ${esc(v.voice === "ElevenLabs" ? "Seslendirmeli" : "Müzik + altyazı")}</p></div></div>`;
  }
  /* ---------- Gerçekçi kapaklar (AI görsel, cihazda saklanır) ---------- */
  const coverURL = new Map(); let coverIdSet = null;
  const Covers = {
    queue: [], running: false, done: 0, listeners: new Set(),
    async ids() { if (!coverIdSet) coverIdSet = new Set(await Store.coverIds().catch(() => [])); return coverIdSet; },
    async url(id) { if (coverURL.has(id)) return coverURL.get(id); const r = await Store.getCover(id).catch(() => null); if (!r) return null; const u = URL.createObjectURL(r.blob); coverURL.set(id, u); return u; },
    blocked() { return (Store.get("coverBlockedUntil", 0) > Date.now()); },
    enqueue(list) { list.forEach(x => { if (!this.queue.find(q => q.t.id === x.t.id)) this.queue.push(x); }); this.run(); },
    async run() {
      if (this.running || !API.imageReady() || this.blocked()) return; this.running = true;
      const ids = await this.ids();
      while (this.queue.length) {
        const { t, c } = this.queue.shift(); if (ids.has(t.id)) continue;
        this.emit({ t, st: "run" });
        try {
          const prompt = API.scenePrompt({ scene: t.scene || c.scene, text: `${t.title} — ${t.sub}`, visual: (t.cover || "") }, "16:9") + " Symbolic landscape or setting only, evoking the theme; no people in the foreground.";
          const src = await API.image(prompt, "16:9");
          const blob = await shrink(src, 768, 432);
          await Store.saveCover(t.id, blob); ids.add(t.id); this.done++;
          this.emit({ t, st: "ok", url: await this.url(t.id) });
        } catch (e) {
          this.emit({ t, st: "err", msg: e.message });
          if (/kota|faturalandırma|görünmüyor|401/i.test(e.message)) { Store.set("coverBlockedUntil", Date.now() + (/faturalandırma|görünmüyor/.test(e.message) ? 24 : 1) * 3600e3); Store.set("coverBlockMsg", e.message); this.queue = []; break; }
        }
        await new Promise(r => setTimeout(r, 1200));
      }
      this.running = false; this.emit({ st: "idle" });
    },
    emit(ev) { this.listeners.forEach(f => { try { f(ev); } catch { } }); }
  };
  async function shrink(src, W, H) { const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); const r = Math.max(W / im.width, H / im.height); x.drawImage(im, (W - im.width * r) / 2, (H - im.height * r) / 2, im.width * r, im.height * r); return new Promise(res => c.toBlob(res, "image/jpeg", .82)); }
  function applyCover(img, url) { img.onload = () => img.classList.add("on"); img.src = url; }
  async function paintCovers(root = app) {
    const ids = await Covers.ids();
    $$("img.cover[data-cover]", root).forEach(async img => { if (img.src) return; const id = img.dataset.cover; if (ids.has(id)) { const u = await Covers.url(id); if (u) applyCover(img, u); } });
  }
  Covers.listeners.add(ev => { if (ev.st === "ok") $$(`img.cover[data-cover="${ev.t.id}"]`).forEach(img => applyCover(img, ev.url)); });
  const coverImg = (id) => `<img class="cover" data-cover="${id}" alt="">`;

  function paintThumbs(root = app) { paintCovers(root); requestAnimationFrame(() => $$("canvas[data-scene]", root).forEach(cv => { if (cv._p) return; cv._p = 1; try { Scenes.thumb(cv, cv.dataset.scene, +cv.dataset.seed || 0, 2 + (+cv.dataset.seed || 0)); } catch (e) { } })); }
  const empty = (msg, cta = "") => `<div class="empty">${ICON.film}<div>${msg}</div>${cta}</div>`;

  /* ---------- Router ---------- */
  let cleanup = [];
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  async function render() {
    cleanup.forEach(f => { try { f(); } catch { } }); cleanup = [];
    try { speechSynthesis?.cancel(); } catch { } if (curAudio) { curAudio.pause(); curAudio = null; }
    const hash = location.hash.slice(1) || "/"; const [path, qs] = hash.split("?"); const q = new URLSearchParams(qs || "");
    let hit = false;
    for (const [re, fn] of routes) { const m = path.match(re); if (m) { hit = true; app.innerHTML = ""; const v = document.createElement("div"); v.className = "view"; app.appendChild(v); window.scrollTo(0, 0); try { await fn(v, m, q); } catch (e) { console.error(e); v.innerHTML = empty("Bu sayfa açılırken bir hata oluştu: " + esc(e.message || e), `<div style="margin-top:12px"><button class="btn btn-gold btn-sm" onclick="location.reload()">Yenile</button> <a class="btn btn-ghost btn-sm" href="#/">Ana sayfa</a></div>`); } paintThumbs(); break; } }
    if (!hit) { app.innerHTML = `<div class="view">${empty("Sayfa bulunamadı.", `<div style="margin-top:12px"><a class="btn btn-gold btn-sm" href="#/">Ana sayfaya dön</a></div>`)}</div>`; }
    const tab = path.split("/")[1] || "home"; const map = { "": "home", kesfet: "kesfet", kategori: "kesfet", konu: "kesfet", sor: "sor", studyo: "studyo", uretim: "studyo", profil: "profil", ayarlar: "profil", yonetici: "profil", izle: "studyo", ara: "home", bildirimler: "profil" };
    $$(".tab").forEach(t => t.classList.toggle("on", t.dataset.t === (map[tab] || "home")));
  }
  let navDepth = 0; addEventListener("hashchange", () => { navDepth++; render(); });
  window.siracBack = () => { if (navDepth > 0) { navDepth -= 2; history.back(); } else location.hash = "#/"; };
  document.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"); if (g && !e.target.closest("[data-act]")) { location.hash = g.dataset.go; } });
  $("#btnSearchTop").onclick = () => location.hash = "#/ara";
  $("#btnBell").onclick = () => location.hash = "#/bildirimler";
  const bell = () => { $("#bellDot").hidden = !Store.get("notifs", []).some(n => !n.read); }; bell(); addEventListener("sirac:notif", bell);

  function modal(html, onMount) {
    const bg = document.createElement("div"); bg.className = "modal-bg"; bg.innerHTML = `<div class="modal"><div class="grab"></div>${html}</div>`;
    bg.addEventListener("click", e => { if (e.target === bg || e.target.closest("[data-close]")) bg.remove(); });
    document.body.appendChild(bg); onMount && onMount(bg.firstElementChild, () => bg.remove()); return () => bg.remove();
  }
  let curAudio = null; const voiceCache = new Map();
  function deviceSpeak(text) { if (!("speechSynthesis" in window)) return toast("Bu cihaz sesli okumayı desteklemiyor"); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "tr-TR"; const v = speechSynthesis.getVoices().find(v => /^tr/i.test(v.lang)); if (v) u.voice = v; u.rate = .95; speechSynthesis.speak(u); }
  async function speak(text) {
    try { speechSynthesis?.cancel(); } catch { } if (curAudio) { const was = curAudio; curAudio.pause(); curAudio = null; if (was._text === text) return; }
    text = String(text).slice(0, 1800);
    if (API.ttsReady()) {
      toast("Anlatıcı sesi hazırlanıyor…", 6000);
      try { let url = voiceCache.get(text); if (!url) { url = URL.createObjectURL(await API.voice(text, Store.settings().voiceStyle || "kalin")); voiceCache.set(text, url); } const a = new Audio(url); a._text = text; curAudio = a; await a.play(); toast("Yapay zekâ anlatıcı okuyor · tekrar dokun: durdur"); return; }
      catch (e) { toast(e.message + " — cihaz sesine geçildi", 4000); }
    }
    deviceSpeak(text);
  }
  async function shareText(title, text) { try { if (navigator.share) await navigator.share({ title, text: text + "\n\n— SİRÂC · Bilginin ışığı, hakikatin sesi." }); else { await navigator.clipboard.writeText(text); toast("Panoya kopyalandı"); } } catch { } }

  /* ================= ANA SAYFA ================= */
  route(/^\/$/, async (v) => {
    const seed = API.daySeed();
    const kissa = CATEGORIES.find(c => c.id === "kissalar").topics; const dk = kissa[seed % kissa.length];
    const sah = CATEGORIES.find(c => c.id === "sahabe").topics; const ds = sah[(seed * 3) % sah.length];
    const dq = DAILY_QUESTIONS[seed % DAILY_QUESTIONS.length];
    const vids = await Store.allVideos().catch(() => []);
    const hist = Store.get("history", []); const views = Store.get("views", {});
    const cont = hist.filter(h => { const p = Store.progress(h.id); return p && p.t / p.d < .95 && p.t > 3; }).slice(0, 8);
    const favCats = {}; hist.forEach(h => { if (h.cat) favCats[h.cat] = (favCats[h.cat] || 0) + 1; });
    const topCat = Object.entries(favCats).sort((a, b) => b[1] - a[1])[0]?.[0];
    const recos = ALL().filter(({ t, c }) => (topCat ? c.id === topCat : true) && !hist.find(h => h.id === "t:" + t.id)).sort(() => .5 - Math.random()).slice(0, 8);
    const mostViewed = Object.entries(views).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id]) => id.startsWith("t:") ? topicById(id.slice(2)) : vids.find(x => x.id === id)).filter(Boolean);
    const featured = ["ashab-i-kehf", "deniz", "yunus-dua", "nuh-gemi", "ibrahim-ates", "sebe", "ilk-vahiy", "hicret"].map(topicById).filter(Boolean);

    v.innerHTML = `
    <section class="hero"><div class="hero-bg" style="background-image:url(img/hero.jpg)"></div>
      <div class="hero-in">
        <h1>SİRÂC</h1><div class="tag">Bilginin ışığı, hakikatin sesi.</div>
        <p class="motto">Bir soru sor. Hakikati keşfet. Bilginin ışığında yol al.</p>
        <form class="searchbox" id="hs"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e6b85c" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input name="q" placeholder="Bugün ne öğrenmek istersin?" autocomplete="off" enterkeyhint="search"><button class="btn btn-gold btn-sm">Keşfet</button></form>
      </div></section>

    <section class="sec"><div class="ask-card"><h2>${ICON.spark.replace("<svg", '<svg width="18" height="18" style="vertical-align:-3px;color:#e6b85c"')} Yapay zekâya sor</h2><p>Aklındaki soruyu yaz; SİRÂC AI Kur'an, sahih hadis ve alimlerin açıklamalarıyla kaynaklı cevap versin.</p>
      <div class="chips">${SAMPLE_QUESTIONS.slice(0, 4).map(s => `<button class="chip" data-go="#/sor?q=${encodeURIComponent(s)}">${esc(s)}</button>`).join("")}</div></div></section>

    ${cont.length ? `<section class="sec"><div class="sec-h"><h2>İzlemeye <em>devam et</em></h2></div><div class="rail">${cont.map(h => h.id.startsWith("t:") ? (topicById(h.id.slice(2)) ? topicCard(topicById(h.id.slice(2)).t, topicById(h.id.slice(2)).c) : "") : (vids.find(x => x.id === h.id) ? videoCard(vids.find(x => x.id === h.id)) : "")).join("")}</div></section>` : ""}

    <section class="sec"><div class="sec-h"><h2>Günün <em>içerikleri</em></h2><span style="font-size:12px;color:var(--dim)">${new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long" })}</span></div>
      <div class="daily-grid">
        <div class="daily" id="dAyet"><div class="k">Günün ayeti</div><div class="skel" style="width:70%"></div><div class="skel"></div><div class="skel" style="width:85%"></div></div>
        <div class="daily" id="dHadis"><div class="k">Günün hadisi</div><div class="skel"></div><div class="skel" style="width:80%"></div></div>
        <div class="daily"><div class="k">Günün kıssası</div><h3>${esc(dk.title)}</h3><div class="tr">${esc(splitSentences(dk.summary).slice(0, 2).join(" "))}</div><div class="acts"><button class="btn btn-gold btn-sm" data-go="#/konu/${dk.id}">${ICON.film} İzle / Oluştur</button><button class="btn btn-ghost btn-sm" data-act="speak" data-text="${esc(dk.summary)}">${ICON.speaker} Dinle</button></div></div>
        <div class="daily"><div class="k">Günün sahabesi</div><h3>${esc(ds.title)} <span class="pill gold">${esc(ds.sub)}</span></h3><div class="tr">${esc(splitSentences(ds.summary).slice(0, 2).join(" "))}</div><div class="acts"><button class="btn btn-gold btn-sm" data-go="#/konu/${ds.id}">Hayatını keşfet</button></div></div>
        <div class="daily"><div class="k">Günün sorusu</div><h3>${esc(dq)}</h3><div class="acts"><button class="btn btn-gold btn-sm" data-go="#/sor?q=${encodeURIComponent(dq)}">${ICON.spark} SİRÂC AI cevaplasın</button></div></div>
      </div></section>

    <section class="sec"><div class="sec-h"><h2>Öne çıkan <em>belgeseller</em></h2><a href="#/kesfet">Tümü</a></div><div class="rail">${featured.map(({ t, c }, i) => topicCard(t, c, i === 0 ? "ÖRNEK VİDEO" : "")).join("")}</div></section>

    <section class="sec"><div class="sec-h"><h2>Yeni <em>yayınlanan</em></h2><a href="#/profil?tab=videolar">Videolarım</a></div>${vids.length ? `<div class="rail">${vids.slice(0, 10).map(videoCard).join("")}</div>` : `<div class="pad">${empty("Henüz video üretilmedi. İlk sinematik videonu Stüdyo'da oluştur.", `<div style="margin-top:12px"><a class="btn btn-gold btn-sm" href="#/studyo">${ICON.film} Video oluştur</a></div>`)}</div>`}</section>

    ${mostViewed.length ? `<section class="sec"><div class="sec-h"><h2>En çok <em>izlenen</em></h2><span style="font-size:11.5px;color:var(--dim)">bu cihazda</span></div><div class="rail">${mostViewed.map(x => x.t ? topicCard(x.t, x.c) : videoCard(x)).join("")}</div></section>` : ""}

    <section class="sec"><div class="sec-h"><h2>Sana özel <em>öneriler</em></h2></div><div class="rail">${recos.map(({ t, c }) => topicCard(t, c)).join("")}</div></section>

    <section class="sec"><div class="sec-h"><h2>Kategoriler</h2><a href="#/kesfet">Kütüphane</a></div><div class="cat-grid">${CATEGORIES.map(c => `<div class="cat" data-go="#/kategori/${c.id}"><canvas data-scene="${c.scene}" data-seed="${Scenes.hash(c.id) % 5}"></canvas>${c.topics[0] ? coverImg(c.topics[0].id) : ""}<small>${esc(c.harf || "")} · ${c.topics.length} KONU</small><b>${esc(c.name)}</b></div>`).join("")}</div></section>
    <div class="foot"><b>SİRÂC</b> · Bilginin ışığı, hakikatin sesi.<br>Kur'an metinleri: api.alquran.cloud (Diyanet meali) · Hadis: Sahîh-i Buhârî (hadith-api)</div>`;

    $("#hs", v).onsubmit = (e) => { e.preventDefault(); const q = e.target.q.value.trim(); if (q) location.hash = "#/ara?q=" + encodeURIComponent(q); };
    API.dailyAyah().then(a => { const it = a.items; ($("#dAyet") || {}).innerHTML = `<div class="k">Günün ayeti</div><div class="ar">${it.map(x => esc(x.ar)).join(" ۝ ")}</div><div class="tr">${it.map(x => esc(x.tr)).join(" ")}</div><div class="src">${esc(a.label)} · Diyanet meali</div><div class="acts"><button class="btn btn-ghost btn-sm" data-act="speak" data-text="${esc(it.map(x => x.tr).join(" "))}">${ICON.speaker} Dinle</button><button class="btn btn-ghost btn-sm" data-act="share" data-title="Günün ayeti" data-text="${esc(it.map(x => x.tr).join(" ") + " (" + a.label + ")")}">${ICON.share} Paylaş</button><button class="btn btn-line btn-sm" data-go="#/sor?q=${encodeURIComponent(a.label + " ayetini açıklar mısın?")}">Tefsirini sor</button></div>`; })
      .catch(e => { ($("#dAyet") || {}).innerHTML = `<div class="k">Günün ayeti</div><div class="tr">Kur'an servisine şu an ulaşılamadı. İnternet bağlantını kontrol et.</div><div class="acts"><button class="btn btn-ghost btn-sm" onclick="location.reload()">Tekrar dene</button></div>`; });
    API.dailyHadith().then(h => { ($("#dHadis") || {}).innerHTML = `<div class="k">Günün hadisi</div><div class="tr">${esc(h.text.length > 520 ? h.text.slice(0, 520) + "…" : h.text)}</div><div class="src">${esc(h.book)} · Hadis no ${h.n} ${h.ref ? "· " + esc(h.ref) : ""} · <span class="pill ok">${h.grade}</span></div><div class="src" style="font-size:11px">Türkçe çeviri: hadith-api topluluk çevirisi; metin editör kontrolünden geçmemiştir.</div><div class="acts"><button class="btn btn-ghost btn-sm" data-act="speak" data-text="${esc(h.text.slice(0, 900))}">${ICON.speaker} Dinle</button><button class="btn btn-ghost btn-sm" data-act="share" data-title="Günün hadisi" data-text="${esc(h.text.slice(0, 700) + " (" + h.book + ", " + h.n + ")")}">${ICON.share} Paylaş</button></div>`; })
      .catch(() => { ($("#dHadis") || {}).innerHTML = `<div class="k">Günün hadisi</div><div class="tr">Hadis servisine şu an ulaşılamadı.</div>`; });
  });
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-act]"); if (!a) return; if (a.dataset.act === "speak") speak(a.dataset.text); if (a.dataset.act === "share") shareText(a.dataset.title, a.dataset.text); });

  /* ================= KÜTÜPHANE ================= */
  route(/^\/kesfet$/, (v) => {
    v.innerHTML = `<div class="page-h"><h1>Kütüphane</h1><p>${ALL().length} konu · Peygamberler, kıssalar, sahabe, tarih, ahiret, iman ve merak edilenler</p></div>
    <div class="pad" style="margin:10px 0 4px"><form class="searchbox" id="ks"><input name="q" placeholder="Kütüphanede ya da Kur'an'da ara…"><button class="btn btn-gold btn-sm">Ara</button></form></div>
    ${CATEGORIES.map(c => `<section class="sec"><div class="sec-h"><h2><em>${esc(c.harf || "")}</em> ${esc(c.name)}</h2><a href="#/kategori/${c.id}">Tümü</a></div><div class="rail">${c.topics.map(t => topicCard(t, c)).join("")}</div></section>`).join("")}`;
    $("#ks", v).onsubmit = (e) => { e.preventDefault(); location.hash = "#/ara?q=" + encodeURIComponent(e.target.q.value); };
    coverBar(v.querySelector(".page-h"));
  });
  async function coverBar(after) {
    if (!API.imageReady()) return;
    const all = ALL(); const bar = document.createElement("div"); bar.className = "cover-bar"; after.after(bar);
    const draw = async (live) => {
      const ids = await Covers.ids(); const n = all.filter(({ t }) => ids.has(t.id)).length;
      const blocked = Covers.blocked();
      bar.innerHTML = `<div class="tx"><b>Gerçekçi kapaklar ${n}/${all.length}</b>${blocked ? esc(Store.get("coverBlockMsg", "Görsel kotası dolu")) + " · Kapaklar kodla çizilmiş sahnelerle gösteriliyor." : Covers.running ? "Oluşturuluyor… " + esc(live || "") + " Sayfada gezinmeye devam edebilirsin." : n >= all.length ? "Tüm kapaklar hazır." : "Her konu için yapay zekâ ile gerçekçi kapak görseli üretilir ve cihazda saklanır."}<div class="bar"><i style="width:${n / all.length * 100}%"></i></div></div>${blocked ? `<button class="btn btn-ghost btn-sm" id="cbRetry">Tekrar dene</button>` : Covers.running ? `<button class="btn btn-ghost btn-sm" id="cbStop">Durdur</button>` : n < all.length ? `<button class="btn btn-gold btn-sm" id="cbGo">Oluştur</button>` : ""}`;
      $("#cbGo", bar)?.addEventListener("click", () => { Covers.enqueue(all.filter(({ t }) => !ids.has(t.id))); draw(); });
      $("#cbStop", bar)?.addEventListener("click", () => { Covers.queue = []; toast("Mevcut görsel bitince duracak"); });
      $("#cbRetry", bar)?.addEventListener("click", () => { Store.set("coverBlockedUntil", 0); Covers.enqueue(all.filter(({ t }) => !ids.has(t.id))); draw(); });
    };
    const l = (ev) => { if (!bar.isConnected) return; draw(ev.st === "run" ? ev.t.title : ""); };
    Covers.listeners.add(l); cleanup.push(() => Covers.listeners.delete(l)); draw();
  }
  route(/^\/kategori\/([\w-]+)$/, (v, m) => {
    const c = CATEGORIES.find(x => x.id === m[1]); if (!c) return v.innerHTML = empty("Kategori bulunamadı");
    v.innerHTML = `<div class="topic-hero" style="height:200px"><canvas data-scene="${c.scene}"></canvas><button class="icon-btn back" onclick="siracBack()">${ICON.back}</button><div class="t"><h1>${esc(c.name)}</h1><p>${c.topics.length} konu</p></div></div>
    <p class="prose" style="color:var(--muted)">${esc(c.desc)}</p><div id="cbHere"></div>
    <div class="list">${c.topics.map(t => `<div class="row" data-go="#/konu/${t.id}"><div class="th"><canvas data-scene="${t.scene || c.scene}" data-seed="${Scenes.hash(t.id) % 9}"></canvas>${coverImg(t.id)}</div><div class="tx"><b>${esc(t.title)}</b><span>${esc(t.sub)}</span></div>${statusPill(t.id)}</div>`).join("")}</div>`;
    coverBar($("#cbHere", v));
  });
  function statusPill(id) { const s = Store.status(id); return s === "onayli" ? `<span class="pill ok">Onaylı</span>` : s === "inceleme" ? `<span class="pill warn">İncelemede</span>` : `<span class="pill">Taslak</span>`; }

  /* ================= KONU ================= */
  route(/^\/konu\/([\w-]+)$/, async (v, m) => {
    const r = topicById(m[1]); if (!r) return v.innerHTML = empty("Konu bulunamadı");
    const { t, c } = r; Store.addHistory({ id: "t:" + t.id, cat: c.id, title: t.title }); Store.upd("views", {}, o => { o["t:" + t.id] = (o["t:" + t.id] || 0) + 1; return o; });
    const fav = Store.isFav("t:" + t.id); const st = Store.status(t.id);
    const vids = (await Store.allVideos().catch(() => [])).filter(x => x.topicId === t.id);
    const related = c.topics.filter(x => x.id !== t.id).slice(0, 8);
    v.innerHTML = `<div class="topic-hero"><canvas id="tc"></canvas>${coverImg(t.id)}<button class="icon-btn back" onclick="siracBack()">${ICON.back}</button><div class="t"><span class="pill gold">${esc(c.name)}</span><h1>${esc(t.title)}</h1><p>${esc(t.sub)}</p></div></div>
      ${st !== "onayli" ? `<div class="notice">Bu içerik SİRÂC editör taslağıdır; uzman onayı ${st === "inceleme" ? "incelemede" : "bekliyor"}. Ayet metinleri doğrudan Kur'an kaynağından gelir.</div>` : `<div class="notice info">Bu içerik editör ve uzman kontrolünden geçmiştir.</div>`}
      <div class="prose"><p>${esc(t.summary)}</p></div>
      <div class="pad" style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 4px">
        <button class="btn btn-gold" data-go="#/studyo?konu=${t.id}">${ICON.film} Video oluştur</button>
        <button class="btn btn-line" data-go="#/studyo?konu=${t.id}&ses=ben">${ICON.mic} Kendi sesimle</button>
        <button class="btn btn-ghost" id="prev">${ICON.play} Canlı önizleme</button>
        <button class="btn btn-ghost" data-act="speak" data-text="${esc(t.summary)}">${ICON.speaker} Dinle</button>
        <button class="btn btn-ghost" id="fav">${fav ? ICON.heartF : ICON.heart}</button>
        <button class="btn btn-ghost" data-go="#/sor?q=${encodeURIComponent(t.title + " hakkında ayrıntılı bilgi verir misin?")}">${ICON.spark} Sor</button>
      </div>
      <div class="preview-stage" id="pvWrap" style="display:none;margin:12px 16px;aspect-ratio:16/9"><canvas id="pv" width="1280" height="720"></canvas></div>
      ${vids.length ? `<section class="sec"><div class="sec-h"><h2>Bu konudaki <em>videolar</em></h2></div><div class="rail">${vids.map(videoCard).join("")}</div></section>` : ""}
      ${t.lessons?.length ? `<div class="box"><h3>Çıkarılabilecek dersler</h3><ul>${t.lessons.map(l => `<li>${esc(l)}</li>`).join("")}</ul></div>` : ""}
      ${t.ayat?.length ? `<div class="box"><h3 style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">Kur'an-ı Kerim'de <button class="btn btn-ghost btn-sm" id="rcAll" style="margin-left:auto">${ICON.play} Tilaveti dinle</button></h3><div id="ayat">${t.ayat.map(() => `<div class="skel"></div><div class="skel" style="width:70%"></div>`).join("")}</div></div>` : ""}
      <div class="box"><h3>Kaynaklar</h3><ul class="src-list">${(t.sources || []).map(s => `<li>${esc(srcName(s))}</li>`).join("")}${(t.ayat || []).map(a => `<li>${esc(API.refLabel(a))}</li>`).join("")}</ul></div>
      <div class="pad" style="display:flex;gap:8px;margin:6px 0"><button class="btn btn-ghost btn-sm" id="rep">${ICON.flag} İçerik bildir</button><button class="btn btn-ghost btn-sm" data-act="share" data-title="${esc(t.title)}" data-text="${esc(t.title + " — " + t.summary)}">${ICON.share} Paylaş</button></div>
      ${(() => { const i = c.topics.indexOf(t), pv = c.topics[i - 1], nx = c.topics[i + 1]; return (pv || nx) ? `<div class="pad topic-nav" style="display:flex;gap:8px;margin:14px 0 4px">${pv ? `<a class="btn btn-ghost btn-sm" style="flex:1;justify-content:flex-start;min-width:0" href="#/konu/${pv.id}">${ICON.back}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(pv.title)}</span></a>` : `<span style="flex:1"></span>`}${nx ? `<a class="btn btn-ghost btn-sm" style="flex:1;justify-content:flex-end;min-width:0" href="#/konu/${nx.id}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(nx.title)}</span>${ICON.back.replace("<svg", '<svg style="transform:scaleX(-1)"')}</a>` : `<span style="flex:1"></span>`}</div>` : ""; })()}
      <div class="box" id="sinav"></div>
      <section class="sec"><div class="sec-h"><h2>İlgili <em>konular</em></h2></div><div class="rail">${related.map(x => topicCard(x, c)).join("")}</div></section>`;
    Covers.ids().then(ids => { if (!ids.has(t.id) && API.imageReady() && !Covers.blocked()) { Covers.queue.unshift({ t, c }); Covers.run(); } });
    const tc = $("#tc", v); Scenes.thumb(tc, t.scene || c.scene, Scenes.hash(t.id) % 9);
    let anim = true, t0 = performance.now(); const tick = () => { if (!anim || !tc.isConnected) return; const x = tc.getContext("2d"); Scenes.draw(x, tc.width, tc.height, t.scene || c.scene, (performance.now() - t0) / 1000 + 2, ((performance.now() - t0) / 14000) % 1, "slow", Scenes.hash(t.id) % 9); requestAnimationFrame(tick); }; tick(); cleanup.push(() => anim = false);
    $("#fav", v).onclick = (e) => { const on = Store.toggleFav("t:" + t.id); e.currentTarget.innerHTML = on ? ICON.heartF : ICON.heart; toast(on ? "Favorilere eklendi" : "Favorilerden çıkarıldı"); };
    $("#rep", v).onclick = () => reportModal("t:" + t.id, t.title);
    sinavKur($("#sinav", v), t, c);
    let lp = null;
    $("#prev", v).onclick = async () => {
      if (lp) { lp.stop(); lp = null; $("#pvWrap").style.display = "none"; return; }
      const ayahs = []; for (const r of (t.ayat || []).slice(0, 2)) { try { ayahs.push(await API.ayat(r, 6)); } catch { } }
      let sc = t.video && HANDCRAFTED[t.video] ? HANDCRAFTED[t.video] : Producer.templateScript(t, ayahs);
      if (Store.get("askIntro", true)) sc = Producer.withQuestion(sc, Producer.questionFor(t));
      const wrap = $("#pvWrap"); wrap.style.display = "block"; wrap.style.position = "relative"; wrap.scrollIntoView({ behavior: "smooth", block: "center" });
      let ov = $("#pvOv"); if (!ov) { ov = document.createElement("div"); ov.id = "pvOv"; ov.style.cssText = "position:absolute;inset:0;display:grid;place-items:center;text-align:center;background:rgba(5,7,13,.78);font-size:13.5px;padding:16px;z-index:2"; wrap.appendChild(ov); }
      ov.style.display = "grid"; ov.innerHTML = `<div><div class="typing"><i></i><i></i><i></i></div><div id="pvSt" style="margin-top:10px">Sahneler hazırlanıyor…</div><button class="btn btn-ghost btn-sm" id="pvSkip" style="margin-top:12px">Beklemeden başlat</button></div>`;
      const btn = $("#prev", v); btn.disabled = true; const ctl = {}; $("#pvSkip").onclick = () => ctl.go?.();
      const prep = await Producer.prepare(sc.scenes, { aspect: "16:9", ctl, onProgress: (p) => { const e = $("#pvSt"); if (e) e.innerHTML = `${API.imageReady() ? `Gerçekçi görseller ${p.img}/${p.total}` : ""}${API.ttsReady() ? `<br>Anlatıcı sesi ${p.voice}/${p.total}` : ""}<br><span style="color:var(--dim);font-size:12px">İlk seferde biraz sürer; sonra cihazda saklanır, anında açılır.</span>` } });
      btn.disabled = false; if (!wrap.isConnected) return; ov.style.display = "none";
      lp = Producer.livePreview($("#pv"), prep.scenes, sc.title, { onEnd: () => { lp = null; } });
      Store.setProgress("t:" + t.id, 1, 2);
      if (prep.errs.length) toast(prep.errs[0], 5000);
    };
    cleanup.push(() => lp && lp.stop());
    if (t.ayat?.length) {
      const out = []; for (const r of t.ayat) { try { out.push(await API.ayat(r)); } catch (e) { out.push({ err: r }); } }
      const el = $("#ayat"); if (el) el.innerHTML = out.map(a => a.err ? `<div class="ayah"><div class="ref">${esc(API.refLabel(a.err))}</div><div class="tr" style="color:var(--dim)">Metin yüklenemedi (bağlantı).</div></div>` : a.items.map(it => `<div class="ayah" ${it.g ? `data-g="${it.g}"` : ""}><div class="ar">${esc(it.ar)}</div><div class="tr">${esc(it.tr)}</div><div class="ref" style="display:flex;align-items:center;gap:8px">${esc(a.surah)} Suresi, ${it.s}:${it.n}${it.g ? `<button class="btn btn-ghost btn-sm" data-rc="${it.g}" style="margin-left:auto;padding:3px 10px;font-size:12px">${ICON.play} Dinle</button>` : ""}</div></div>`).join("") + (a.truncated ? `<div class="ref" style="padding:8px 0;color:var(--dim)">${esc(a.label)} — devamı Kur'an'da.</div>` : "")).join("");
      if (el) setupRecitation(el, $("#rcAll"));
    }
  });
  /* ---------- Konu sonu mini sınav ---------- */
  function sinavKur(el, t, c) {
    const en = Store.get("sinav", {})[t.id];
    el.innerHTML = `<h3>Mini sınav</h3><p style="margin:0 0 12px;color:var(--muted);font-size:14px">${en ? `En iyi sonucun: ${en}/5. Yeniden denersen tekrar soruları değişir.` : "Okuduğunu beş soruda yokla. Son sorular aynı kategorideki diğer konulardan gelir."}</p><button class="btn btn-gold">${en ? "Yeniden çöz" : "Sınavı başlat"}</button>`;
    $("button", el).onclick = () => {
      const qs = sinavSorulari(t, c); let i = 0, puan = 0; const yan = [];
      const ciz = () => {
        if (i >= qs.length) {
          Store.upd("sinav", {}, o => { o[t.id] = Math.max(o[t.id] || 0, puan); return o; });
          el.innerHTML = `<h3>${puan}/${qs.length} doğru</h3><p style="margin:0 0 10px;color:var(--muted);font-size:14px">${puan === qs.length ? "Hepsi doğru, maşallah." : "Yanlışların konularına dönüp bir daha okuyabilirsin."}</p>${yan.map(y => { const x = topicById(y.k); return `<div class="sn-y"><b>${esc(y.q)}</b><span>${esc(y.d)}</span>${x && x.t.id !== t.id ? `<a href="#/konu/${y.k}">${esc(x.t.title)}</a>` : ""}</div>`; }).join("")}<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn btn-line" id="snT">Tekrar çöz</button>${(() => { const nx = c.topics[c.topics.indexOf(t) + 1]; return nx ? `<a class="btn btn-gold" href="#/konu/${nx.id}">Sıradaki: ${esc(nx.title)}</a>` : ""; })()}</div>`;
          $("#snT", el).onclick = () => { sinavKur(el, t, c); $("button", el).click(); }; return;
        }
        const s = qs[i], x = topicById(s.k);
        el.innerHTML = `<div class="sn-h"><span>Soru ${i + 1}/${qs.length}</span><span>${s.k === t.id ? "" : "Tekrar: " + esc(x.t.title)}</span></div><h3>${esc(s.q)}</h3><div class="sn-a">${s.a.map(a => `<button>${esc(a)}</button>`).join("")}</div>`;
        $$(".sn-a button", el).forEach((b, k) => b.onclick = () => {
          const ok = s.a[k] === s.d; if (ok) puan++; else yan.push(s);
          $$(".sn-a button", el).forEach((y, j) => { y.disabled = true; if (s.a[j] === s.d) y.classList.add("ok"); else if (y === b) y.classList.add("no"); });
          const n = document.createElement("button"); n.className = "btn btn-gold"; n.style.marginTop = "12px"; n.textContent = i + 1 < qs.length ? "Sonraki soru" : "Sonucu gör"; n.onclick = () => { i++; ciz(); }; el.append(n); n.focus({ preventScroll: true });
        });
      };
      ciz();
    };
  }
  /* ---------- Seri: oynatma listesi (l0, l1…) ya da kategori (k-peygamberler) ---------- */
  function seriBul(key, vids) {
    if (!key) return null;
    if (key.startsWith("l")) { const p = Store.get("playlists", [])[+key.slice(1)]; return p && { ad: p.name, v: p.items.map(id => vids.find(x => x.id === id)).filter(Boolean) }; }
    const c = CATEGORIES.find(x => "k-" + x.id === key); if (!c) return null;
    const sira = c.topics.map(t => t.id);
    return { ad: c.name, v: vids.filter(x => sira.includes(x.topicId)).sort((a, b) => sira.indexOf(a.topicId) - sira.indexOf(b.topicId) || a.createdAt - b.createdAt) };
  }
  const seriKart = (s, key) => { const bit = s.v.filter(x => { const p = Store.progress(x.id); return p && p.t / p.d > .95; }).length, ilk = s.v.find(x => { const p = Store.progress(x.id); return !p || p.t / p.d <= .95; }) || s.v[0]; return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><button class="btn btn-gold btn-sm" data-go="#/izle/${ilk.id}?seri=${key}">${ICON.play} ${bit ? "Devam et" : "Seriyi oynat"}</button><span style="font-size:13px;color:var(--muted)">${bit}/${s.v.length} izlendi</span></div>`; };
  /* ---------- Ayet tilaveti: tek ayet ya da sırayla tümü ---------- */
  function setupRecitation(root, allBtn) {
    const rows = $$(".ayah[data-g]", root); if (!rows.length) { if (allBtn) allBtn.hidden = true; return; }
    let idx = -1, seq = false;
    const mark = () => { rows.forEach((r, k) => { r.classList.toggle("reciting", k === idx); const b = $("[data-rc]", r); if (b) b.innerHTML = k === idx ? `${ICON.pause} Durdur` : `${ICON.play} Dinle`; }); if (allBtn) allBtn.innerHTML = seq && idx >= 0 ? `${ICON.pause} Tilaveti durdur` : `${ICON.play} Tilaveti dinle`; };
    const stop = () => { if (curAudio?._rc) { curAudio.pause(); curAudio = null; } idx = -1; seq = false; mark(); };
    const play = (k) => {
      try { speechSynthesis?.cancel(); } catch { } if (curAudio) { curAudio.pause(); curAudio = null; }
      idx = k; const a = new Audio(API.recitation(rows[k].dataset.g)); a._rc = true; curAudio = a; mark();
      if (seq) rows[k].scrollIntoView({ behavior: "smooth", block: "center" });
      a.onended = () => { if (curAudio !== a) return; if (seq && k + 1 < rows.length) play(k + 1); else stop(); };
      a.onerror = () => { if (curAudio !== a) return; toast("Tilavet yüklenemedi (internet bağlantısı?)"); stop(); };
      a.play().catch(() => { if (curAudio === a) stop(); });
    };
    rows.forEach((r, k) => { const b = $("[data-rc]", r); if (b) b.onclick = () => { if (idx === k) return stop(); seq = false; play(k); }; });
    if (allBtn) allBtn.onclick = () => { if (seq && idx >= 0) return stop(); seq = true; play(0); };
    cleanup.push(stop);
  }
  function reportModal(id, title) {
    modal(`<h2>İçerik bildir</h2><p style="color:var(--muted);font-size:13.5px;margin-top:-6px">"${esc(title)}"</p><form class="form" id="rf"><div class="field"><label>Sebep</label><select name="r"><option>Kaynak hatası</option><option>Yanlış veya eksik bilgi</option><option>Ayet / hadis metni hatası</option><option>Dini hassasiyete aykırı görsel</option><option>Diğer</option></select></div><div class="field"><label>Açıklama</label><textarea name="d" rows="3" placeholder="Ne düzeltilmeli?"></textarea></div><button class="btn btn-gold">Gönder</button></form>`, (m, close) => {
      $("#rf", m).onsubmit = (e) => { e.preventDefault(); Store.upd("reports", [], a => [{ id, title, reason: e.target.r.value, desc: e.target.d.value, at: Date.now(), by: Store.profile()?.name || "misafir", st: "acik" }, ...a]); close(); toast("Bildirimin yönetici paneline iletildi"); };
    });
  }

  /* ================= ARAMA ================= */
  route(/^\/ara$/, async (v, m, q) => {
    const query = q.get("q") || "";
    v.innerHTML = `<div class="page-h"><h1>Ara</h1></div><div class="pad"><form class="searchbox" id="sf"><input name="q" value="${esc(query)}" placeholder="Ashab-ı Kehf, sabır, Bedir, kader…" autofocus><button class="btn btn-gold btn-sm">Ara</button></form></div><div id="res"></div>`;
    $("#sf", v).onsubmit = (e) => { e.preventDefault(); location.hash = "#/ara?q=" + encodeURIComponent(e.target.q.value.trim()); };
    if (!query) { const recent = Store.get("searches", []).slice(0, 10); $("#res").innerHTML = (recent.length ? `<section class="sec"><div class="sec-h"><h2>Son <em>aramaların</em></h2><a href="#" id="clrS">Temizle</a></div><div class="pad chips">${recent.map(s => `<button class="chip" data-go="#/ara?q=${encodeURIComponent(s)}">${esc(s)}</button>`).join("")}</div></section>` : "") + `<section class="sec"><div class="sec-h"><h2>Popüler aramalar</h2></div><div class="pad chips">${["Ashab-ı Kehf", "Sabır", "Hz. Yusuf", "Kabir hayatı", "Bedir", "Tövbe", "Zülkarneyn", "Dua", "Kader"].map(s => `<button class="chip" data-go="#/ara?q=${encodeURIComponent(s)}">${s}</button>`).join("")}</div></section>`; $("#clrS")?.addEventListener("click", (e) => { e.preventDefault(); Store.set("searches", []); render(); }); return; }
    Store.upd("searches", [], a => [query, ...a.filter(x => x !== query)].slice(0, 20));
    const tops = findTopics(query).slice(0, 12);
    const vids = (await Store.allVideos().catch(() => [])).filter(x => x.title.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr")));
    const res = $("#res");
    res.innerHTML = `
      <div class="pad" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><a class="btn btn-gold btn-sm" href="#/studyo?q=${encodeURIComponent(query)}">${ICON.film} "${esc(query)}" için video oluştur</a><a class="btn btn-line btn-sm" href="#/sor?q=${encodeURIComponent(query)}">${ICON.spark} SİRÂC AI'ya sor</a></div>
      ${vids.length ? `<section class="sec"><div class="sec-h"><h2>Mevcut <em>videolar</em></h2></div><div class="rail">${vids.map(videoCard).join("")}</div></section>` : ""}
      <section class="sec"><div class="sec-h"><h2>Kütüphane & <em>kıssalar</em></h2><span style="font-size:12px;color:var(--dim)">${tops.length} sonuç</span></div>${tops.length ? `<div class="list">${tops.map(t => `<div class="row" data-go="#/konu/${t.id}"><div class="th"><canvas data-scene="${t.scene || t.cat.scene}" data-seed="${Scenes.hash(t.id) % 9}"></canvas>${coverImg(t.id)}</div><div class="tx"><b>${esc(t.title)}</b><span>${esc(t.cat.name)} · ${esc(t.sub)}</span></div></div>`).join("")}</div>` : `<div class="pad">${empty("Bu konu kütüphanede henüz işlenmedi. Araştırma motoru Kur'an'da arıyor; SİRÂC AI ile araştırıp video oluşturabilirsin.")}</div>`}</section>
      <section class="sec"><div class="sec-h"><h2>Kur'an'daki <em>ilgili ayetler</em></h2></div><div class="box" id="qr" style="margin-top:0"><div class="skel"></div><div class="skel" style="width:70%"></div></div></section>
      ${tops.length ? `<section class="sec"><div class="sec-h"><h2>Bunlar da <em>ilgini çekebilir</em></h2></div><div class="rail">${ALL().filter(({ t, c }) => c.id === tops[0].cat.id && !tops.find(x => x.id === t.id)).slice(0, 8).map(({ t, c }) => topicCard(t, c)).join("")}</div></section>` : ""}`;
    paintThumbs(res);
    const qr = await API.searchQuran(query); const el = $("#qr"); if (!el) return;
    el.innerHTML = qr.length ? qr.map(x => `<div class="ayah"><div class="tr">${esc(x.tr)}</div><div class="ref">${esc(x.label)} · Diyanet meali</div></div>`).join("") + `<div class="ref" style="padding-top:8px;color:var(--dim)">Arama, mealdeki kelime eşleşmesine dayanır (api.alquran.cloud).</div>` : `<div style="color:var(--dim);font-size:13.5px">Mealde "${esc(query)}" kelimesiyle doğrudan eşleşen ayet bulunamadı. Farklı bir kelime dene (ör. "sabır", "mağara").</div>`;
  });

  /* ================= SİRÂC AI ================= */
  route(/^\/sor$/, (v, m, q) => {
    const ready = API.aiReady(); let mode = "ayrintili";
    const hist = Store.get("questions", []).slice(0, 5);
    v.innerHTML = `<div class="page-h"><h1>${ICON.spark.replace("<svg", '<svg width="22" height="22" style="vertical-align:-3px;color:#e6b85c"')} SİRÂC AI</h1><p>Kur'an, sahih hadis ve alimlerin açıklamalarıyla araştırır, kaynak gösterir.</p></div>
      ${ready ? "" : `<div class="notice">SİRÂC AI'nın yapay zekâ bağlantısı henüz kurulmadı. Şimdilik kütüphane ve Kur'an aramasından kaynaklı sonuç gösterilir. <a href="#/ayarlar">Bağlantıyı kur →</a></div>`}
      <div class="ai-wrap"><div class="ai-input"><textarea id="qi" placeholder="Örn: Allah dualarımızı neden hemen kabul etmiyor?">${esc(q.get("q") || "")}</textarea>
        <div class="seg" id="modes"><button data-m="kisa">Kısa</button><button data-m="ayrintili" class="on">Ayrıntılı</button><button data-m="akademik">Akademik</button><button data-m="video">Video</button></div>
        <button class="btn btn-gold" id="go">${ICON.spark} Araştır ve cevapla</button></div>
        <div class="chips" style="margin-top:12px">${SAMPLE_QUESTIONS.map(s => `<button class="chip" data-q="${esc(s)}">${esc(s)}</button>`).join("")}</div>
        <div id="out"></div>
        ${hist.length ? `<div class="sec-h" style="padding:0;margin-top:22px"><h2 style="font-size:15px">Son sorduklarım</h2><a href="#/profil?tab=sorular">Tümü</a></div><div class="list" style="padding:0">${hist.map(h => `<div class="row" data-q="${esc(h.q)}"><div class="tx"><b>${esc(h.q)}</b><span>${new Date(h.at).toLocaleString("tr-TR")}</span></div></div>`).join("")}</div>` : ""}
      </div>`;
    $$("#modes button", v).forEach(b => b.onclick = () => { mode = b.dataset.m; $$("#modes button", v).forEach(x => x.classList.toggle("on", x === b)); });
    $$("[data-q]", v).forEach(b => b.onclick = () => { $("#qi").value = b.dataset.q; $("#go").click(); });
    $("#go", v).onclick = () => run($("#qi").value.trim(), mode);
    if (q.get("q")) setTimeout(() => run(q.get("q"), mode), 50);
    async function run(question, mode) {
      if (!question) return toast("Bir soru yaz");
      if (mode === "video") { location.hash = "#/studyo?q=" + encodeURIComponent(question); return; }
      const out = $("#out"); const box = document.createElement("div");
      box.innerHTML = `<div class="msg q">${esc(question)}</div><div class="msg"><div class="typing"><i></i><i></i><i></i></div> <span style="color:var(--muted);font-size:13px" class="st">Soru anlaşılıyor…</span></div>`;
      out.prepend(box); const ans = box.lastElementChild; const st = (s) => { const e = ans.querySelector(".st"); if (e) e.textContent = s; };
      const tops = findTopics(question).slice(0, 3);
      st("Kur'an'da araştırılıyor…"); const qr = await API.searchQuran(question);
      let ctx = tops.map(t => `[SİRÂC: ${t.title}] ${t.summary}`).join("\n") + "\n" + qr.slice(0, 6).map(x => `[${x.label}] ${x.tr}`).join("\n");
      for (const t of tops.slice(0, 1)) for (const r of (t.ayat || []).slice(0, 2)) { try { const a = await API.ayat(r, 5); a.items.forEach(it => ctx += `\n[${a.surah} ${it.s}:${it.n}] ${it.tr}`); } catch { } }
      const qrec = { q: question, mode, at: Date.now() };
      if (!API.aiReady()) {
        ans.innerHTML = `<div class="md"><h3>Kütüphaneden ilgili içerikler</h3>${tops.length ? `<ul>${tops.map(t => `<li><a href="#/konu/${t.id}"><b>${esc(t.title)}</b></a> — ${esc(splitSentences(t.summary)[0])}</li>`).join("")}</ul>` : "<p>Kütüphanede doğrudan eşleşen konu yok.</p>"}
          <h3>Kur'an'da geçen ilgili ayetler</h3>${qr.length ? qr.slice(0, 5).map(x => `<blockquote>${esc(x.tr)}<br><b style="color:var(--gold)">${esc(x.label)}</b></blockquote>`).join("") : "<p>Mealde kelime eşleşmesi bulunamadı.</p>"}
          <p style="color:var(--dim);font-size:12.5px">Yorumlu, karşılaştırmalı cevap için yapay zekâ bağlantısı gerekir.</p></div><div class="acts"><a class="btn btn-gold btn-sm" href="#/ayarlar">SİRÂC AI'yı bağla</a></div>`;
        qrec.a = "(AI bağlı değil — kütüphane sonuçları)"; Store.addQuestion(qrec); return;
      }
      st("Hadisler ve alim görüşleri araştırılıyor…");
      try {
        const r = await API.ask(question, mode, ctx);
        qrec.a = r.text; qrec.sources = r.sources; Store.addQuestion(qrec);
        ans.innerHTML = `<div class="md">${md(r.text)}</div>${r.sources?.length ? `<div class="box" style="margin:10px 0 0"><h3>Web kaynakları</h3><ul class="src-list">${r.sources.slice(0, 8).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title || s.url)}</a></li>`).join("")}</ul></div>` : ""}
          <div style="font-size:11.5px;color:var(--dim);margin-top:10px">SİRÂC AI bir yapay zekâdır, hata yapabilir. Fetva niteliğindeki konularda Diyanet İşleri Başkanlığı'na (Alo 190) veya yetkin bir alime danışın.</div>
          <div class="acts"><a class="btn btn-gold btn-sm" href="#/studyo?q=${encodeURIComponent(question)}">${ICON.film} Videoya dönüştür</a><button class="btn btn-ghost btn-sm" data-act="speak" data-text="${esc(r.text.replace(/[#*>]/g, "").slice(0, 2500))}">${ICON.speaker} Dinle</button><button class="btn btn-ghost btn-sm" data-act="share" data-title="SİRÂC AI" data-text="${esc(question + "\n\n" + r.text.replace(/[#*>]/g, "").slice(0, 1500))}">${ICON.share} Paylaş</button></div>`;
      } catch (e) { ans.innerHTML = `<div style="color:var(--err)">Cevap alınamadı: ${esc(e.message)}</div><div class="acts"><a class="btn btn-ghost btn-sm" href="#/ayarlar">Bağlantı ayarları</a></div>`; }
    }
  });

  /* ================= STÜDYO ================= */
  route(/^\/studyo$/, async (v, m, q) => {
    const job = Producer.job; const s = Store.settings();
    const pre = q.get("konu") ? topicById(q.get("konu")) : null; const freeQ = q.get("q") || "";
    const cfg = { format: s.format || "9:16", quality: s.quality || "720", music: s.music !== false, subs: s.subs !== false, aiImages: API.imageReady(), deepen: true, askIntro: Store.get("askIntro", true), voice: s.voiceStyle || "kalin" };
    const mime = Producer.pickMime();
    v.innerHTML = `<div class="page-h"><h1>Video Stüdyosu</h1><p>Konuyu seç; SİRÂC araştırsın, senaryolaştırsın ve 1-2 dakikalık sinematik videoya dönüştürsün.</p></div>
      ${location.origin === "http://127.0.0.1:8765" ? '<div class="box" id="localWan"><h3>Yerel sinematik sahne · RealVisXL + Wan 2.2</h3><div class="field"><label>Görsel açıklaması</label><textarea id="wanPrompt"></textarea></div><div class="field"><label>Hareket açıklaması</label><textarea id="wanMotion">Slow cinematic camera movement, stable composition</textarea></div><button class="btn btn-gold" id="wanGo">AI sahnesi üret</button><p id="wanStatus"></p><video id="wanPreview" controls style="width:100%" hidden></video><a id="wanDownload" download="sirac-scene.mp4" hidden>MP4 indir</a></div>' : ""}
      ${job && job.status === "running" ? `<div class="notice info">Şu an "${esc(job.title)}" üretiliyor. <a href="#/uretim">Üretim ekranına git →</a></div>` : ""}
      <div class="pad form">
        <div class="field"><label>Konu</label><select id="tsel"><option value="">— Serbest konu / soru —</option>${CATEGORIES.map(c => `<optgroup label="${esc(c.name)}">${c.topics.map(t => `<option value="${t.id}" ${pre?.t.id === t.id ? "selected" : ""}>${esc(t.title)}</option>`).join("")}</optgroup>`).join("")}</select></div>
        <div class="field" id="freeF" ${pre ? 'style="display:none"' : ""}><label>Serbest konu veya soru</label><input id="free" value="${esc(freeQ)}" placeholder="Örn: Hz. Yunus'un duası bize ne anlatır?"></div>
        <div class="field"><label>Format</label><div class="seg" id="fmt"><button data-v="9:16">9:16 Dikey</button><button data-v="16:9">16:9 Yatay</button></div></div>
        <div class="field"><label>Kalite</label><div class="seg" id="qual"><button data-v="720">720p</button><button data-v="1080">1080p</button><button data-v="4k">4K · sunucu</button></div><div style="font-size:11.5px;color:var(--dim);margin-top:5px">720p/1080p telefonda üretilir. <b>4K</b> GitHub sunucusunda FFmpeg ile üretilir (5-15 dk; bu sırada uygulamayı kapatabilirsin).${API.ghReady() ? "" : ` <a href="#/ayarlar">4K için GitHub anahtarını ekle →</a>`}</div></div>
        <div class="field"><label>Anlatıcı sesi</label><div class="seg" id="voice"><button data-v="kalin">Kalın</button><button data-v="sakin">Sakin</button><button data-v="belgesel">Belgesel</button><button data-v="duygusal">Duygusal</button><button data-v="ben">🎙 Kendi sesim</button></div>
          <div style="font-size:11.5px;margin-top:5px;color:${API.ttsReady() ? "var(--ok)" : "var(--warn)"}">${API.workerReady() ? "ElevenLabs Worker bağlı — ses videoya gömülür." : API.ttsReady() ? "Gemini yapay zekâ anlatıcısı videoya gömülür (kalın: Algenib, belgesel: Charon, sakin: Iapetus, duygusal: Enceladus). Kendi sesini kaydettiğin sahnelerde senin sesin kullanılır." : "Kendi sesini her sahneye kaydedebilirsin (senaryo editöründe). ElevenLabs bağlanırsa kayıt yapmadığın sahneleri o seslendirir. <a href='#/ayarlar'>Bağla</a>"}</div></div>
        <div class="chips"><button class="chip ${cfg.music ? "on" : ""}" data-tg="music">Müzik</button><button class="chip ${cfg.subs ? "on" : ""}" data-tg="subs">Altyazıyı göm</button>${API.imageReady() ? `<button class="chip on" data-tg="aiImages">Gerçekçi AI görseller</button>` : ""}<button class="chip ${Store.get("askIntro", true) ? "on" : ""}" data-tg="askIntro">❓ Soruyla başla</button><button class="chip on" data-tg="deepen">Sesimi kalınlaştır</button><button class="chip" data-tg="monitor">Render sırasında dinle</button></div>
        ${API.imageReady() ? `<div style="font-size:12px;color:var(--dim);margin-top:-4px">Gerçekçi AI görseller: her sahne için Gemini ile fotoğraf kalitesinde görsel üretilir (yüz, peygamber ve ilahi tasvir yasak). Kota yoksa prosedürel sahnelere düşer. <a href="#/ayarlar">Görsel testini yap</a></div>` : ""}
        <div id="ownNote" class="notice info" style="margin:0;display:none">🎙 <b>Kendi sesinle video:</b> aşağıda <b>"Sesimi kaydet"</b>e dokun, ekrandaki metni baştan sona oku, <b>Bitir</b>'e bas. Ses sahnelere otomatik bölünür.</div>
        <div id="scriptBox"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-ghost" id="mkScript">${ICON.list} Senaryoyu hazırla / düzenle</button><button class="btn btn-gold" id="start" ${job && job.status === "running" ? "disabled" : ""}>${ICON.film} Videoyu üret</button></div>
        <div style="font-size:12px;color:var(--dim)">Çıktı: ${mime == null ? "<b style='color:var(--err)'>Bu tarayıcı video kaydını desteklemiyor</b>" : (mime.includes("mp4") ? "MP4 (H.264)" : "WebM — bu tarayıcı MP4 kaydı desteklemiyor; iPhone Safari MP4 verir")} · Render gerçek zamanlıdır: 90 sn'lik video ≈ 90 sn sürer.</div>
      </div>`;
    const wanButton = v.querySelector("#wanGo");
    if (wanButton) wanButton.onclick = async () => {
      const prompt=v.querySelector("#wanPrompt").value.trim(), motion=v.querySelector("#wanMotion").value.trim(), status=v.querySelector("#wanStatus");
      if (!prompt || !motion) { status.textContent="Açıklamaları doldurun."; return; }
      wanButton.disabled=true; status.textContent="RTX üzerinde sahne üretiliyor…";
      try { const r=await fetch("/local-media/video",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt,motion})}); if(!r.ok) throw Error(await r.text()); const video=v.querySelector("#wanPreview"), link=v.querySelector("#wanDownload"); if(video.src.startsWith("blob:")) URL.revokeObjectURL(video.src); const url=URL.createObjectURL(await r.blob()); video.src=url; video.hidden=false; link.href=url; link.hidden=false; status.textContent="Sahne hazır."; } catch(e){status.textContent=e.message;} finally{wanButton.disabled=false;}
    };
    const seg = (id, key) => { $$(`#${id} button`, v).forEach(b => { b.classList.toggle("on", b.dataset.v === cfg[key]); b.onclick = () => { if (b.disabled) return; cfg[key] = b.dataset.v; $$(`#${id} button`, v).forEach(x => x.classList.toggle("on", x === b)); if (!(key === "voice" && cfg[key] === "ben")) Store.saveSettings({ ...Store.settings(), [key === "voice" ? "voiceStyle" : key]: cfg[key] }); if (key === "voice") onVoiceMode(); }; }); };
    const onVoiceMode = () => { const ben = cfg.voice === "ben"; v.classList.toggle("own-voice", ben); const n = $("#ownNote"); if (n) n.style.display = ben ? "" : "none"; if (ben && !edited) $("#mkScript")?.click(); if (ben) setTimeout(() => $("#scriptBox")?.scrollIntoView({ behavior: "smooth", block: "start" }), 400); };
    seg("fmt", "format"); seg("qual", "quality"); seg("voice", "voice");
    $$("[data-tg]", v).forEach(b => b.onclick = () => { const k = b.dataset.tg; cfg[k] = !cfg[k]; b.classList.toggle("on", cfg[k]);
      if (k === "askIntro") { Store.set("askIntro", cfg.askIntro); if (edited) { if (!cfg.askIntro) edited.scenes = edited.scenes.filter(s => !s.isQ); else { const tid = $("#tsel").value; const r = tid ? topicById(tid) : null; edited = Producer.withQuestion(edited, Producer.questionFor(r?.t, r ? null : $("#free").value.trim())); } drawEditor(); } } });
    $("#tsel", v).onchange = (e) => { $("#freeF").style.display = e.target.value ? "none" : ""; edited = null; $("#scriptBox").innerHTML = ""; };
    let edited = null, recState = null;
    $("#mkScript", v).onclick = async () => {
      const tid = $("#tsel").value; const r = tid ? topicById(tid) : null; const fq = $("#free").value.trim();
      const box = $("#scriptBox"); if (!box) return; box.innerHTML = `<div class="skel"></div><div class="skel" style="width:60%"></div>`;
      try {
        let sc;
        if (r && r.t.video && HANDCRAFTED[r.t.video]) sc = structuredClone(HANDCRAFTED[r.t.video]);
        else if (API.aiReady()) { const ctx = r ? `${r.t.summary}\n${(r.t.lessons || []).join(" ")}` : fq; sc = await API.script({ title: r ? r.t.title : fq, context: ctx, seconds: 90 }); }
        else if (r) { const ay = []; for (const x of (r.t.ayat || []).slice(0, 2)) { try { ay.push(await API.ayat(x, 6)); } catch { } } sc = Producer.templateScript(r.t, ay); }
        else { box.innerHTML = `<div class="notice">Serbest konu için senaryo yazımı SİRÂC AI bağlantısı gerektirir. Kütüphaneden bir konu seç ya da <a href="#/ayarlar">AI'yı bağla</a>.</div>`; return; }
        edited = cfg.askIntro !== false ? Producer.withQuestion(sc, Producer.questionFor(r?.t, r ? null : fq)) : sc;
        let restored = 0; for (const s of edited.scenes) { if (s.userAudio || !s.text?.trim()) continue; const c = await Store.getCover("own:" + Scenes.hash(s.text.trim())).catch(() => null); if (c?.blob) { s.userAudio = c.blob; s.userDur = await Producer.Assets.duration(c.blob); restored++; } }
        drawEditor(); if (restored) toast(`🎙 Bu konu için daha önce kaydettiğin ses yüklendi (${restored} sahne)`, 4000);
      } catch (e) { box.innerHTML = `<div class="notice">Senaryo hazırlanamadı: ${esc(e.message)}</div>`; }
    };
    /* ---- Tek seferde kayıt: teleprompter + otomatik sahne bölme ---- */
    async function recordAll() {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return toast("Bu tarayıcı mikrofon kaydını desteklemiyor; 'Hazır kaydı yükle'yi kullan");
      let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch { modal(`<h2>Mikrofon izni kapalı</h2><p style="color:var(--muted);font-size:14px">Safari'de izin daha önce reddedildi. Açmak için:</p><ol style="font-size:14px;padding-left:18px;line-height:1.7"><li>Adres çubuğunun solundaki <b>aA</b> (ya da ⋯) simgesine dokun</li><li><b>Web Sitesi Ayarları</b>'nı seç</li><li><b>Mikrofon</b> → <b>Sor</b> ya da <b>İzin Ver</b></li><li>Sayfayı yenile ve tekrar <b>Sesimi kaydet</b>'e bas</li></ol><p style="font-size:13px;color:var(--dim)">Bulamazsan: iPhone <b>Ayarlar → Safari → Mikrofon → Sor</b>.</p><button class="btn btn-gold" data-close>Tamam</button>`); return; }
      const list = edited.scenes.filter(s => s.text.trim());
      const nW = list.reduce((a, s) => a + s.text.trim().split(/\s+/).length, 0); const estS = Math.round(nW / 2.2 + list.length * 0.6); const est = estS >= 60 ? `${Math.floor(estS / 60)} dk ${estS % 60} sn` : `${estS} sn`;
      const ov = document.createElement("div");
      ov.style.cssText = "position:fixed;inset:0;z-index:1500;background:#05070d;display:flex;flex-direction:column;padding:calc(14px + env(safe-area-inset-top)) 18px calc(18px + env(safe-area-inset-bottom))";
      ov.innerHTML = `<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span class="rec-dot" style="width:12px;height:12px;border-radius:50%;background:#ff4d4d;animation:recp 1s infinite"></span><b id="rt">00:00</b><span style="color:var(--dim);font-size:13px">/ ~${est}</span><span style="flex:1"></span><button class="btn btn-ghost btn-sm" id="rc">Vazgeç</button></div>
        <div id="tp" style="flex:1;overflow:auto;font-size:24px;line-height:1.6;color:#fff6dc;padding:6px 2px 40vh">${list.map((s, i) => `<p style="margin:0 0 22px"><span style="display:block;font-size:12px;color:var(--gold);letter-spacing:.12em;font-weight:800">SAHNE ${i + 1}</span>${esc(s.text)}</p>`).join("")}</div>
        <button class="btn btn-gold" id="rd" style="font-size:17px;padding:16px">⏹ Bitir ve sahnelere böl</button>`;
      document.body.appendChild(ov);
      const rec = new MediaRecorder(stream); const parts = []; rec.ondataavailable = e => e.data.size && parts.push(e.data);
      const t0 = Date.now(); const tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $("#rt", ov).textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }, 250);
      let cancelled = false;
      const done = new Promise(r => rec.onstop = r); rec.start();
      $("#rc", ov).onclick = () => { cancelled = true; rec.stop(); };
      $("#rd", ov).onclick = () => rec.stop();
      await done; clearInterval(tick); stream.getTracks().forEach(t => t.stop()); ov.remove();
      if (cancelled) return;
      await applyFull(new Blob(parts, { type: rec.mimeType || "audio/mp4" }), (Date.now() - t0) / 1000);
    }
    async function applyFull(blob, expectSec = 0) {
      const list = edited.scenes.filter(s => s.text.trim());
      toast("Kayıt sahnelere bölünüyor…", 4000);
      try {
        const ac2 = new (window.AudioContext || window.webkitAudioContext)();
        const buf = await new Promise((res, rej) => { blob.arrayBuffer().then(ab => { const p = ac2.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); }, rej); });
        if (expectSec > 3 && buf.duration < expectSec * 0.6) throw new Error(`kayıt eksik okundu (${buf.duration.toFixed(1)} / ${expectSec.toFixed(0)} sn). Lütfen tekrar kaydet`);
        if (buf.duration < 1.5) throw new Error("kayıt çok kısa");
        const sr = buf.sampleRate, data = buf.getChannelData(0), N = data.length;
        // 20 ms enerji penceresi
        const win = Math.round(sr * 0.02), E = new Float32Array(Math.ceil(N / win));
        for (let i = 0; i < E.length; i++) { let s = 0; const a = i * win, b = Math.min(N, a + win); for (let j = a; j < b; j++) s += data[j] * data[j]; E[i] = Math.sqrt(s / Math.max(1, b - a)); }
        const sorted = [...E].sort((a, b) => a - b); const noise = sorted[Math.floor(sorted.length * 0.1)] || 0; const thr = noise + (sorted[Math.floor(sorted.length * 0.6)] - noise) * 0.25;
        // başta/sonda sessizliği kırp
        let st = 0; while (st < E.length && E[st] < thr) st++; let en = E.length - 1; while (en > st && E[en] < thr) en--;
        st = Math.max(0, st - 8); en = Math.min(E.length - 1, en + 10);
        const words = list.map(s => s.text.trim().split(/\s+/).length + 2); const W = words.reduce((a, b) => a + b, 0);
        const cuts = [st]; let acc = 0;
        for (let k = 0; k < list.length - 1; k++) {
          acc += words[k]; const guess = Math.round(st + (en - st) * acc / W); const rad = Math.round(1.6 / 0.02);
          // tahmini sınırın çevresinde en uzun sessizliğin ortasını bul
          let best = guess, bestScore = -1;
          for (let i = Math.max(cuts[cuts.length - 1] + 10, guess - rad); i <= Math.min(en - 10, guess + rad); i++) {
            if (E[i] >= thr) continue; let a = i, b = i; while (a > 0 && E[a - 1] < thr) a--; while (b < E.length - 1 && E[b + 1] < thr) b++;
            const len = b - a, mid = (a + b) >> 1, score = len - Math.abs(mid - guess) * 0.15; if (score > bestScore) { bestScore = score; best = mid; }
          }
          cuts.push(best);
        }
        cuts.push(en);
        const toWav = (f32) => { const n = f32.length, ab = new ArrayBuffer(44 + n * 2), v2 = new DataView(ab); const w = (o, s) => [...s].forEach((c, i) => v2.setUint8(o + i, c.charCodeAt(0)));
          w(0, "RIFF"); v2.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v2.setUint32(16, 16, true); v2.setUint16(20, 1, true); v2.setUint16(22, 1, true); v2.setUint32(24, sr, true); v2.setUint32(28, sr * 2, true); v2.setUint16(32, 2, true); v2.setUint16(34, 16, true); w(36, "data"); v2.setUint32(40, n * 2, true);
          for (let i = 0; i < n; i++) { const x = Math.max(-1, Math.min(1, f32[i])); v2.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true); } return new Blob([ab], { type: "audio/wav" }); };
        list.forEach((s, k) => { const a = cuts[k] * win, b = Math.min(N, cuts[k + 1] * win); const seg = data.slice(a, b); const fade = Math.min(seg.length >> 1, Math.round(sr * 0.015)); for (let i = 0; i < fade; i++) { seg[i] *= i / fade; seg[seg.length - 1 - i] *= i / fade; } s.userAudio = toWav(seg); s.userDur = seg.length / sr; delete s.aiVoice; Store.saveCover("own:" + Scenes.hash(s.text.trim()), s.userAudio).catch(() => { }); });
        ac2.close?.();
        const tiny = list.filter(s => s.userDur < 0.8).length;
        drawEditor(); toast(tiny ? `⚠ ${tiny} sahne çok kısa kaldı; o sahneleri ayrıca "Yeniden kaydet" ile düzeltebilirsin` : `✓ Sesin ${list.length} sahneye bölündü (${(buf.duration).toFixed(0)} sn)`, 5000); $("#scriptBox")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (e) { toast("Kayıt işlenemedi: " + e.message, 5000); }
    }
    function drawEditor() {
      const box = $("#scriptBox"); if (!box) return;
      const hasAll = edited.scenes.filter(s => s.text.trim()).every(s => s.userAudio);
      const nW = edited.scenes.reduce((a, s) => a + (s.text.trim() ? s.text.trim().split(/\s+/).length : 0), 0);
      const estS = Math.round(nW / 2.2 + edited.scenes.length * 0.6); const est = estS >= 60 ? `${Math.floor(estS / 60)} dk ${estS % 60} sn` : `${estS} sn`;
      box.innerHTML = `<div class="box" style="margin:0 0 12px;border-color:var(--line)"><h3>${ICON.mic} Kendi sesinle anlat</h3>
        <p style="margin:0 0 10px;font-size:13.5px;color:var(--muted)">Tek tuşla kaydet: ekrana gelen metnin tamamını baştan sona oku, bitince <b>Bitir</b>'e bas. Uygulama sesini sahnelere kendisi böler.<br><b style="color:var(--gold2)">Gereken kayıt süresi: yaklaşık ${est}</b> (${nW} kelime, sakin tempoda). Sahne aralarında kısa bir nefes al.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-gold" id="recAll">${ICON.mic} ${hasAll ? "Yeniden kaydet" : "Sesimi kaydet"}</button><label class="btn btn-ghost">${ICON.dl.replace("M12 3v13M7 11l5 5 5-5", "M12 16V3M7 8l5-5 5 5")} Hazır kaydı yükle<input type="file" accept="audio/*" id="upAll" hidden></label>${hasAll ? `<button class="btn btn-ghost" id="clrAll">Kayıtları sil</button>` : ""}</div>
        ${hasAll ? `<div style="margin-top:8px;font-size:12.5px;color:var(--ok)">✓ Sesin ${edited.scenes.filter(s => s.userAudio).length} sahneye bölündü · toplam ${edited.scenes.reduce((a, s) => a + (s.userDur || 0), 0).toFixed(0)} sn. Beğenmezsen "Yeniden kaydet".</div>` : ""}
</div><div class="field"><label>Başlık</label><input id="stitle" value="${esc(edited.title)}"></div>${edited.scenes.map((s, i) => `<div class="scene-edit" data-i="${i}"><div class="h">Sahne ${i + 1} <select data-k="scene">${API.SCENE_IDS.map(id => `<option value="${id}" ${s.scene === id ? "selected" : ""}>${Scenes.SCENE_NAMES[id]}</option>`).join("")}</select><select data-k="cam">${["push", "pull", "pan", "rise", "slow"].map(c => `<option ${s.cam === c ? "selected" : ""}>${c}</option>`).join("")}</select><button class="btn btn-ghost btn-sm" data-del="${i}" style="margin-left:auto;padding:4px 8px">Sil</button></div>${s.isQ ? `<div class="field" style="margin-bottom:6px"><label>❓ Ekranda yazacak soru</label><input data-q="${i}" value="${esc(s.question || "")}"></div>` : ""}<textarea data-k="text">${esc(s.text)}</textarea>
        <div class="rec-row"><button class="btn btn-ghost btn-sm" data-rec="${i}">${ICON.mic} ${s.userAudio ? "Bu sahneyi yeniden kaydet" : "Bu sahneyi kaydet"}</button><label class="btn btn-ghost btn-sm">Dosya<input type="file" accept="audio/*" data-up="${i}" hidden></label>${s.userAudio ? `<button class="btn btn-ghost btn-sm" data-pl="${i}">${ICON.play} Sesin · ${s.userDur ? s.userDur.toFixed(1) + " sn" : "Dinle"}</button><button class="btn btn-ghost btn-sm" data-rm="${i}">Sesi sil</button>` : ""}</div></div>`).join("")}
      <div style="display:flex;gap:8px"><button class="btn btn-ghost btn-sm" id="addS">+ Sahne ekle</button><button class="btn btn-line btn-sm" id="pvS">${ICON.play} Önizle</button></div>
      <div class="preview-stage" id="pvW" style="display:none;margin-top:10px;${cfg.format === "16:9" ? "aspect-ratio:16/9" : "aspect-ratio:9/16;max-width:300px"}"><canvas id="pvC"></canvas></div>`;
      $("#stitle").oninput = (e) => edited.title = e.target.value;
      $$(".scene-edit", box).forEach(el => { const i = +el.dataset.i; $$("[data-k]", el).forEach(f => f.oninput = f.onchange = () => edited.scenes[i][f.dataset.k] = f.value); });
      $$("[data-del]", box).forEach(b => b.onclick = () => { edited.scenes.splice(+b.dataset.del, 1); drawEditor(); });
      $("#recAll", box)?.addEventListener("click", () => recordAll());
      $("#upAll", box)?.addEventListener("change", (e) => { const f = e.target.files[0]; if (f) applyFull(f); });
      $("#clrAll", box)?.addEventListener("click", () => { edited.scenes.forEach(s => { delete s.userAudio; delete s.userDur; }); drawEditor(); });
      const setAudio = async (i, blob) => { const sc = edited.scenes[i]; sc.userAudio = blob; delete sc.aiVoice; if (sc.text?.trim()) Store.saveCover("own:" + Scenes.hash(sc.text.trim()), blob).catch(() => { }); try { const a = new Audio(); a.preload = "metadata"; a.src = URL.createObjectURL(blob); sc.userDur = await new Promise(r => { a.onloadedmetadata = () => r(isFinite(a.duration) ? a.duration : 0); a.onerror = () => r(0); setTimeout(() => r(0), 3000); }); if (!sc.userDur) { const ac2 = new (window.AudioContext || window.webkitAudioContext)(); const b = await ac2.decodeAudioData(await blob.arrayBuffer()); sc.userDur = b.duration; ac2.close?.(); } } catch { } drawEditor(); toast(`Sahne ${i + 1} için sesin eklendi`); };
      $$("[data-rec]", box).forEach(b => b.onclick = async () => {
        const i = +b.dataset.rec;
        if (recState && recState.i === i) { recState.rec.stop(); return; }
        if (recState) return toast("Önce diğer kaydı bitir");
        if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return toast("Bu tarayıcı mikrofon kaydını desteklemiyor; 'Dosya' ile yükle");
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
          const rec = new MediaRecorder(stream); const parts = [];
          rec.ondataavailable = e => e.data.size && parts.push(e.data);
          rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); const blob = new Blob(parts, { type: rec.mimeType || "audio/mp4" }); recState = null; setAudio(i, blob); };
          rec.start(); recState = { i, rec };
          b.innerHTML = "⏺ Kaydediliyor… bitirmek için dokun"; b.classList.add("rec-on");
          const ta = b.closest(".scene-edit").querySelector("textarea"); ta.classList.add("teleprompter");
        } catch (e) { toast("Mikrofon izni verilmedi"); }
      });
      $$("[data-up]", box).forEach(inp => inp.onchange = () => { const f = inp.files[0]; if (f) setAudio(+inp.dataset.up, f); });
      $$("[data-pl]", box).forEach(b => b.onclick = () => { const u = URL.createObjectURL(edited.scenes[+b.dataset.pl].userAudio); const a = new Audio(u); a.onended = a.onerror = () => URL.revokeObjectURL(u); a.play().catch(() => { }); });
      $$("[data-rm]", box).forEach(b => b.onclick = () => { delete edited.scenes[+b.dataset.rm].userAudio; delete edited.scenes[+b.dataset.rm].userDur; drawEditor(); });
      $$("[data-q]", box).forEach(inp => inp.oninput = () => { const sc0 = edited.scenes[+inp.dataset.q]; const old = sc0.question || ""; sc0.question = inp.value; const ta = inp.closest(".scene-edit").querySelector("textarea"); if (old && ta.value.includes(old)) { ta.value = ta.value.replace(old, inp.value); sc0.text = ta.value; } });
      $("#addS").onclick = () => { edited.scenes.push({ scene: "nur", cam: "push", text: "" }); drawEditor(); };
      let lp; const pvClick = async () => { if (lp) { lp.stop(); lp = null; return; } const c = $("#pvC"); const [W, H] = Producer.dims(cfg.format, "720"); c.width = W / 2; c.height = H / 2; $("#pvW").style.display = "block";
        const b = $("#pvS"); b.textContent = "Hazırlanıyor… (dokun: beklemeden başlat)"; const list = edited.scenes.filter(s => s.text.trim()); const ctl = {}; let waiting = true;
        b.onclick = () => { if (waiting) ctl.go?.(); };
        const prep = await Producer.prepare(list, { aspect: cfg.format, style: cfg.voice, noVoice: cfg.voice === "ben", ctl, onProgress: (p) => { if (waiting) b.textContent = `Hazırlanıyor · görsel ${p.img}/${p.total} · ses ${p.voice}/${p.total} · dokun: beklemeden başlat`; } });
        waiting = false; b.onclick = pvClick; b.innerHTML = `${ICON.play} Önizle`; if (prep.errs.length) toast(prep.errs[0], 5000);
        lp = Producer.livePreview(c, prep.scenes, edited.title, { onEnd: () => lp = null }); }; $("#pvS").onclick = pvClick;
      cleanup.push(() => lp && lp.stop());
    }
    $("#start", v).onclick = async () => {
      const tid = $("#tsel").value; const r = tid ? topicById(tid) : null; const fq = $("#free").value.trim();
      if (!r && !fq) return toast("Bir konu seç veya yaz");
      if (!r && !API.aiReady() && !edited) return toast("Serbest konu için SİRÂC AI bağlantısı gerekir");
      if (Producer.pickMime() == null) return toast("Bu tarayıcı video kaydını desteklemiyor");
      if (cfg.quality === "4k" && !API.ghReady()) { toast("4K için önce Ayarlar'da GitHub anahtarını ekle", 4000); location.hash = "#/ayarlar"; return; }
      if (cfg.voice === "ben") { if (!edited) return toast("Önce senaryo hazırlansın, sonra sahnelere sesini kaydet"); if (!edited.scenes.some(s => s.userAudio)) return toast("Henüz hiçbir sahneye sesini kaydetmedin"); }
      const ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.();
      try { if ("Notification" in window && Notification.permission === "default") Notification.requestPermission(); } catch { }
      const preset = edited ? { title: edited.title, scenes: edited.scenes.filter(s => s.text.trim()), ayat: r?.t.ayat || [] } : (r?.t.video && HANDCRAFTED[r.t.video] ? HANDCRAFTED[r.t.video] : null);
      Producer.start({ ...cfg, aiVoice: cfg.voice !== "ben", voice: cfg.voice === "ben" ? (Store.settings().voiceStyle || "kalin") : cfg.voice, ac, title: r ? r.t.title : fq, topic: r?.t || null, query: r ? null : fq, scenesPreset: preset, sources: r ? r.t.sources : ["kuran"] }).catch(() => { });
      location.hash = "#/uretim";
    };
    if (q.get("ses") === "ben") { cfg.voice = "ben"; $$("#voice button", v).forEach(x => x.classList.toggle("on", x.dataset.v === "ben")); $("#ownNote").style.display = ""; v.classList.add("own-voice"); }
    if (pre || freeQ) setTimeout(async () => { await $("#mkScript")?.onclick?.(); if (cfg.voice === "ben") $("#scriptBox")?.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30);
  });

  /* ================= ÜRETİM İLERLEME ================= */
  route(/^\/uretim$/, (v) => {
    const draw = (job) => {
      if (!job) { v.innerHTML = `<div class="page-h"><h1>Üretim</h1></div>${empty("Şu anda üretilen video yok.", `<div style="margin-top:12px"><a class="btn btn-gold btn-sm" href="#/studyo">Stüdyoya git</a></div>`)}`; return; }
      const done = job.stages.filter(s => s.st === "done" || s.st === "skip").length;
      v.innerHTML = `<div class="page-h"><h1>${job.status === "done" ? "Videon hazır" : job.status === "error" ? "Üretim durdu" : job.status === "server" ? "4K sunucuda üretiliyor" : "Video üretiliyor"}</h1><p>${esc(job.title)}</p></div>
        <div class="box"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px"><span>${done}/${job.stages.length} aşama</span><span style="color:var(--dim)">${job.cfg.format} · ${job.cfg.quality === "4k" ? "4K" : job.cfg.quality + "p"}</span></div>
        <ul class="stages">${job.stages.map(s => `<li class="${s.st}"><span class="ic">${s.st === "done" ? "✓" : s.st === "err" ? "!" : s.st === "skip" ? "–" : ""}</span><span>${esc(s.l)}</span><small>${esc(s.note || (s.st === "wait" ? "Bekliyor" : ""))}</small></li>`).join("")}</ul></div>
        ${job.status === "running" && job.canvas ? `<div class="preview-stage" id="live" style="margin:0 16px;${job.cfg.format === "16:9" ? "aspect-ratio:16/9" : "aspect-ratio:9/16;max-width:280px;margin:0 auto"}"></div><p style="text-align:center;font-size:12px;color:var(--dim)">Canlı render görüntüsü</p>` : ""}
        ${job.status === "running" ? `<div class="notice info">Başka sayfalara geçebilirsin; üretim arka planda sürer. Render tarayıcıda gerçek zamanlı yapıldığı için uygulamayı/sekmeyi kapatma.</div><div class="pad"><button class="btn btn-ghost" id="cancel">İptal et</button></div>` : ""}
        ${job.status === "server" ? `<div class="notice info">Görseller, ses ve senaryo GitHub'a gönderildi; 4K video GitHub sunucusunda üretiliyor. <b>Uygulamayı kapatabilirsin.</b> Bittiğinde <a href="#/profil?tab=videolar">Videolarım</a>'a eklenir ve bildirim gelir.</div><div id="rstat" class="pad" style="font-size:13px;color:var(--muted)"></div><div class="pad" style="margin-top:8px"><a class="btn btn-ghost" href="#/studyo" id="newv">Yeni video</a></div>` : ""}
        ${job.status === "done" ? `<div class="pad" style="display:flex;gap:10px"><a class="btn btn-gold" href="#/izle/${job.result}">${ICON.play} İzle</a><a class="btn btn-ghost" href="#/studyo" id="newv">Yeni video</a></div>` : ""}
        ${job.status === "error" ? `<div class="notice">${esc(job.error)}</div><div class="pad"><a class="btn btn-ghost" href="#/studyo" id="newv">Stüdyoya dön</a></div>` : ""}`;
      $("#cancel")?.addEventListener("click", () => Producer.cancel());
      $("#newv")?.addEventListener("click", () => Producer.clear());
      const live = $("#live"); if (live && job.canvas) { const c = document.createElement("canvas"); c.width = job.canvas.width / 3; c.height = job.canvas.height / 3; live.appendChild(c); const cx = c.getContext("2d"); let on = true; const lp = () => { if (!on || !c.isConnected || !job.canvas) return; cx.drawImage(job.canvas, 0, 0, c.width, c.height); requestAnimationFrame(lp); }; lp(); cleanup.push(() => on = false); }
    };
    let lastShape = "";
    const off = Producer.on((j) => {
      const shape = j ? j.status + "|" + !!j.canvas + "|" + j.stages.map(s => s.st).join() : "none";
      if (j && shape === lastShape && $(".stages")) { $$(".stages li").forEach((li, i) => { const s = j.stages[i]; li.className = s.st; li.querySelector("small").textContent = s.note || ""; }); return; }
      lastShape = shape; draw(j);
    });
    cleanup.push(off); draw(Producer.job);
  });

  /* ================= OYNATICI ================= */
  route(/^\/izle\/([\w-]+)$/, async (v, m, q) => {
    const rec = await Store.getVideo(m[1]).catch(() => null);
    if (!rec) { v.innerHTML = empty("Video bulunamadı (bu cihazda kayıtlı değil)."); return; }
    Store.addHistory({ id: rec.id, title: rec.title, cat: rec.topicId ? topicById(rec.topicId)?.c.id : null }); Store.upd("views", {}, o => { o[rec.id] = (o[rec.id] || 0) + 1; return o; });
    if (!rec.blob) { const pv = API.pagesVideo(rec.id); if (await API.pagesHas(rec.id)) { if (!rec.url4k && rec.url !== pv) rec.url4k = rec.url; rec.url = pv; Store.saveVideo(rec).catch(() => { }); } }
    const url = rec.blob ? URL.createObjectURL(rec.blob) : rec.url; const vtt = URL.createObjectURL(new Blob([rec.vtt || "WEBVTT\n"], { type: "text/vtt" }));
    cleanup.push(() => { if (rec.blob) URL.revokeObjectURL(url); URL.revokeObjectURL(vtt); });
    const all = await Store.allVideos().catch(() => []); const rel = all.filter(x => x.id !== rec.id).slice(0, 8);
    const seriK = q?.get("seri"), seri = seriBul(seriK, all), si = seri ? seri.v.findIndex(x => x.id === rec.id) : -1, sonraki = si >= 0 ? seri.v[si + 1] : null;
    const topic = rec.topicId ? topicById(rec.topicId) : null; const relTopics = topic ? topic.c.topics.filter(x => x.id !== topic.t.id).slice(0, 6) : [];
    const portrait = rec.h > rec.w; rec.mime = rec.mime || (rec.blob?.type) || "video/mp4"; const ext = rec.mime.includes("webm") ? "webm" : "mp4";
    if (!url) { v.innerHTML = empty("Bu videonun dosyasına ulaşılamadı (bulut bağlantısı yok)."); return; }
    v.innerHTML = `<div class="player ${portrait ? "portrait" : ""}" id="pl"><video id="vid" playsinline preload="metadata" src="${esc(url)}"><track kind="subtitles" srclang="tr" label="Türkçe" src="${vtt}"></video>
      <div class="pctl"><div class="pbar" id="bar"><div class="tr"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div></div>
      <div class="prow"><button class="pb" id="pp">${ICON.play}</button><button class="pb" id="rw" title="10 sn geri">${ICON.rw}</button><button class="pb" id="ff" title="10 sn ileri">${ICON.ff}</button><button class="pb" id="mu">${ICON.vol}</button><span class="t" id="tm">0:00 / ${fmtT(rec.duration)}</span><span class="sp"></span><button class="pb" id="cc" title="Altyazı">${ICON.cc}</button><button class="pb" id="st" title="Ayarlar">${ICON.gear}</button><button class="pb" id="fs" title="Tam ekran">${ICON.full}</button></div></div></div>
      <div class="vmeta"><h1>${esc(rec.title)}</h1><div style="font-size:12.5px;color:var(--muted);margin-top:4px">${new Date(rec.createdAt).toLocaleDateString("tr-TR")} · ${rec.w}×${rec.h} · ${ext.toUpperCase()} · Ses: ${esc(rec.voice)} · ${statusLabel(rec.status)}</div>
        <div class="acts"><button class="btn btn-ghost btn-sm" id="fav">${Store.isFav(rec.id) ? ICON.heartF : ICON.heart} Favori</button><button class="btn btn-ghost btn-sm" id="shr">${ICON.share} Paylaş</button><button class="btn btn-gold btn-sm" id="igB">📸 Instagram için hazırla</button><button class="btn btn-ghost btn-sm" id="phB">${ICON.dl} Fotoğraflar'a kaydet</button>${rec.url4k ? `<a class="btn btn-ghost btn-sm" href="${esc(rec.url4k)}" target="_blank" rel="noopener">${ICON.dl} 4K indir</a>` : ""}<a class="btn btn-ghost btn-sm" href="${esc(url)}" ${rec.blob ? "" : 'target="_blank" rel="noopener"'} download="SIRAC-${rec.title.replace(/[^\wğüşıöçĞÜŞİÖÇ -]/g, "").slice(0, 40).trim().replace(/\s+/g, "-")}.${ext}">${ICON.dl} İndir</a><button class="btn btn-ghost btn-sm" id="srcB">${ICON.book} Kaynaklar</button><button class="btn btn-ghost btn-sm" id="plB">${ICON.list} Listeye ekle</button><button class="btn btn-ghost btn-sm" id="rep">${ICON.flag} Bildir</button></div>
        <div class="box" style="margin:0"><h3>Özet</h3><p style="margin:0;font-size:14px;color:#e2ddd0">${esc(topic ? topic.t.summary : (rec.script || []).map(s => s.text).join(" ").slice(0, 600))}</p></div></div>
      ${si >= 0 ? `<div class="box seri"><h3>${esc(seri.ad)} · ${si + 1}/${seri.v.length}</h3>${seri.v.map((x, k) => `<a href="#/izle/${x.id}?seri=${seriK}" class="${k === si ? "on" : ""}"><b>${k + 1}</b>${esc(x.title)}</a>`).join("")}</div>` : ""}
      ${rel.length ? `<section class="sec"><div class="sec-h"><h2>İlgili <em>videolar</em></h2></div><div class="rail">${rel.map(videoCard).join("")}</div></section>` : ""}
      ${relTopics.length ? `<section class="sec"><div class="sec-h"><h2>Devam <em>konuları</em></h2></div><div class="rail">${relTopics.map(t => topicCard(t, topic.c)).join("")}</div></section>` : ""}`;
    const vid = $("#vid"), pl = $("#pl"); const tr = vid.textTracks[0]; if (tr) tr.mode = "hidden";
    // kaldığın yerden devam: Safari süre bilgisi gelmeden konumu yok sayar
    const pr = Store.progress(rec.id); if (pr && pr.t > 3 && pr.t / pr.d < .95) { const go = () => { try { vid.currentTime = pr.t; } catch { } }; if (vid.readyState >= 1) go(); else vid.addEventListener("loadedmetadata", go, { once: true }); }
    vid.onerror = () => { const n = document.createElement("div"); n.className = "notice"; n.innerHTML = rec.blob ? "Video bu tarayıcıda oynatılamadı. İndir düğmesiyle dosyayı kaydedip başka oynatıcıda açabilirsin." : `Video yüklenemedi. GitHub Pages yayını birkaç dakika sürebilir; biraz sonra tekrar dene.`; $(".vmeta")?.prepend(n); };
    vid.onended = () => {
      Store.setProgress(rec.id, vid.duration || rec.duration, vid.duration || rec.duration);
      if (!sonraki || !pl.isConnected) return;
      let n = 6; const k = document.createElement("div"); k.className = "sonraki"; k.innerHTML = `<div><small>Sıradaki</small><b>${esc(sonraki.title)}</b><button class="btn btn-gold btn-sm">Oynat (<i>${n}</i>)</button><button class="btn btn-ghost btn-sm">Vazgeç</button></div>`; pl.append(k);
      const git = () => { clearInterval(iv); location.hash = `#/izle/${sonraki.id}?seri=${seriK}`; }, iv = setInterval(() => { if (--n <= 0) git(); else $("i", k).textContent = n; }, 1000);
      const [a, b] = $$("button", k); a.onclick = git; b.onclick = () => { clearInterval(iv); k.remove(); }; cleanup.push(() => clearInterval(iv));
    };
    const upd = () => { const p = vid.duration ? vid.currentTime / vid.duration : 0; $("#fill").style.width = p * 100 + "%"; $("#knob").style.left = p * 100 + "%"; $("#tm").textContent = `${fmtT(vid.currentTime)} / ${fmtT(isFinite(vid.duration) ? vid.duration : rec.duration)}`; };
    vid.ontimeupdate = () => { upd(); if (Math.floor(vid.currentTime) % 3 === 0) Store.setProgress(rec.id, vid.currentTime, vid.duration || rec.duration); };
    vid.onplay = () => $("#pp").innerHTML = ICON.pause; vid.onpause = () => $("#pp").innerHTML = ICON.play;
    $("#pp").onclick = () => vid.paused ? vid.play() : vid.pause(); vid.onclick = () => vid.paused ? vid.play() : vid.pause();
    const skip = (d) => { vid.currentTime = Math.max(0, Math.min((vid.duration || rec.duration) - .1, vid.currentTime + d)); upd(); };
    $("#rw").onclick = () => skip(-10); $("#ff").onclick = () => skip(10);
    let lastTap = 0; vid.addEventListener("touchend", (e) => { const now = Date.now(); if (now - lastTap < 300) { const r = vid.getBoundingClientRect(); const x = e.changedTouches[0].clientX - r.left; skip(x < r.width / 2 ? -10 : 10); toast(x < r.width / 2 ? "⏪ 10 sn" : "10 sn ⏩", 900); e.preventDefault(); } lastTap = now; });
    const onKey = (e) => { if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) return; if (e.key === " " || e.key === "k") { e.preventDefault(); vid.paused ? vid.play() : vid.pause(); } else if (e.key === "ArrowLeft" || e.key === "j") skip(-10); else if (e.key === "ArrowRight" || e.key === "l") skip(10); else if (e.key === "m") $("#mu").click(); else if (e.key === "f") $("#fs").click(); else if (e.key === "c") $("#cc").click(); };
    document.addEventListener("keydown", onKey); cleanup.push(() => document.removeEventListener("keydown", onKey));
    $("#mu").onclick = () => { vid.muted = !vid.muted; $("#mu").innerHTML = vid.muted ? ICON.mute : ICON.vol; };
    $("#cc").onclick = () => { if (!tr) return; tr.mode = tr.mode === "showing" ? "hidden" : "showing"; $("#cc").classList.toggle("on", tr.mode === "showing"); toast(tr.mode === "showing" ? "Altyazı açık (video içine de gömülü olabilir)" : "Altyazı kapalı"); };
    const seek = (e) => { const r = $("#bar .tr").getBoundingClientRect(); const x = (e.touches ? e.touches[0].clientX : e.clientX); vid.currentTime = Math.max(0, Math.min(1, (x - r.left) / r.width)) * (vid.duration || rec.duration); };
    $("#bar").addEventListener("click", seek); $("#bar").addEventListener("touchmove", seek, { passive: true });
    $("#fs").onclick = () => { if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen(); else (pl.requestFullscreen || pl.webkitRequestFullscreen).call(pl); };
    $("#st").onclick = (e) => { e.stopPropagation(); const old = $(".pmenu"); if (old) return old.remove(); const mnu = document.createElement("div"); mnu.className = "pmenu"; mnu.innerHTML = `<div class="h">Hız</div>${[.75, 1, 1.25, 1.5, 2].map(s => `<button data-sp="${s}" class="${vid.playbackRate === s ? "on" : ""}">${s}x</button>`).join("")}<div class="h">Kalite</div><button class="on">${rec.blob ? (rec.h > rec.w ? rec.w : rec.h) + "p (orijinal)" : "1080p (oynatma)"}</button>${rec.url4k ? `<div class="h">4K dosya için alttaki "4K indir"</div>` : ""}`; pl.appendChild(mnu); $$("[data-sp]", mnu).forEach(b => b.onclick = () => { vid.playbackRate = +b.dataset.sp; mnu.remove(); toast("Hız " + b.dataset.sp + "x"); }); };
    let idle; pl.addEventListener("pointermove", () => { pl.classList.remove("idle"); clearTimeout(idle); idle = setTimeout(() => !vid.paused && pl.classList.add("idle"), 2500); });
    $("#fav").onclick = (e) => { const on = Store.toggleFav(rec.id); e.currentTarget.innerHTML = (on ? ICON.heartF : ICON.heart) + " Favori"; };
    $("#shr").onclick = async () => { if (!rec.blob) { try { if (navigator.share) await navigator.share({ title: rec.title, text: rec.title + " — SİRÂC 4K", url: rec.url }); else { await navigator.clipboard.writeText(rec.url); toast("Bağlantı kopyalandı"); } } catch { } return; } const f = new File([rec.blob], `SIRAC.${ext}`, { type: rec.mime }); try { if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], title: rec.title, text: rec.title + " — SİRÂC" }); else { toast("Bu cihaz dosya paylaşımını desteklemiyor; İndir'i kullan."); } } catch { } };
    $("#srcB").onclick = () => modal(`<h2>Kaynaklar</h2><ul class="src-list">${(rec.sources || []).map(s => `<li>${esc(srcName(s))}</li>`).join("")}${(rec.ayat || []).map(a => `<li>${esc(API.refLabel(a))}</li>`).join("")}</ul><h2 style="margin-top:16px">Senaryo</h2>${(rec.script || []).map((s, i) => `<p style="font-size:13.5px"><b style="color:var(--gold)">Sahne ${i + 1}</b> · ${esc(Scenes.SCENE_NAMES[s.scene] || s.scene)}<br>${esc(s.text)}</p>`).join("")}<p style="font-size:12px;color:var(--dim)">Görseller temsilidir; tarihî gerçeklikle hayalî sahneler ayrıdır. Peygamberler ve Allah tasvir edilmez.</p><button class="btn btn-ghost" data-close>Kapat</button>`);
    $("#plB").onclick = () => playlistModal(rec.id);
    /* ---- Fotoğraflar'a kaydet (iOS: paylaşım menüsü → "Videoyu Kaydet") ---- */
    let fileCache = null;
    const getFile = async (onP) => {
      if (fileCache) return fileCache;
      let blob = rec.blob;
      if (!blob) { const r = await fetch(rec.url); if (!r.ok) throw new Error("HTTP " + r.status); const len = +r.headers.get("content-length") || rec.size || 0; const rd = r.body.getReader(); const parts = []; let got = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onP && onP(len ? Math.round(got / len * 100) + "%" : (got / 1048576).toFixed(0) + " MB"); } blob = new Blob(parts, { type: "video/mp4" }); }
      const safe = rec.title.replace(/[^\wğüşıöçĞÜŞİÖÇ -]/g, "").slice(0, 40).trim().replace(/\s+/g, "-") || "SIRAC";
      fileCache = new File([blob], `SIRAC-${safe}.${(rec.mime || "").includes("webm") ? "webm" : "mp4"}`, { type: blob.type || rec.mime || "video/mp4" }); return fileCache;
    };
    const shareFile = async (f) => { if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); return true; } const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); toast("Bu cihaz doğrudan Fotoğraflar'a kaydetmeyi desteklemiyor; dosya indirildi."); return false; };
    const photosFlow = async () => {
      if (rec.blob) { try { toast("Açılan menüde \"Videoyu Kaydet\"e dokun", 5000); await shareFile(await getFile()); } catch (e) { if (e.name !== "AbortError") toast("Kaydedilemedi: " + e.message); } return; }
      // 4K bulut videosu: önce indir, sonra yeni bir dokunuşla kaydet (iOS bunu şart koşuyor)
      modal(`<h2>Fotoğraflar'a kaydet</h2><p style="color:var(--muted);font-size:14px" id="dlSt">4K video telefona indiriliyor…</p><button class="btn btn-gold" id="dlGo" disabled style="width:100%">Hazırlanıyor…</button><p style="font-size:12.5px;color:var(--dim);margin-top:10px">Açılan menüde <b>"Videoyu Kaydet"</b>e dokun. Video Fotoğraflar'a kaydedilir.</p>`, async (m, close) => {
        try { await getFile(p => { const e = $("#dlSt", m); if (e) e.textContent = "İndiriliyor… " + p; }); $("#dlSt", m).textContent = "✓ İndirildi. Şimdi kaydet:"; const b = $("#dlGo", m); b.disabled = false; b.textContent = "📥 Fotoğraflar'a kaydet"; b.onclick = async () => { try { await shareFile(fileCache); close(); } catch (e) { if (e.name !== "AbortError") toast(e.message); } }; }
        catch (e) { $("#dlSt", m).innerHTML = `İndirme başarısız (${esc(e.message)}). <a href="${esc(rec.url)}" target="_blank" rel="noopener">Videoyu yeni sekmede aç</a>, sonra paylaş simgesinden <b>Videoyu Kaydet</b>.`; }
      });
    };
    $("#phB").onclick = photosFlow;

    /* ---- Instagram için hazırla ---- */
    $("#igB").onclick = () => {
      const tp = rec.topicId ? topicById(rec.topicId) : null;
      const summary = tp ? tp.t.summary : (rec.script || []).map(s => s.text).join(" ");
      const refs = ((rec.ayat && rec.ayat.length) ? rec.ayat : (tp?.t.ayat || [])).slice(0, 4).map(a => API.refLabel(a));
      const first = splitSentences(summary).slice(0, 2).map(x => x.trim()).join(" ");
      const tag = (s) => "#" + s.toLocaleLowerCase("tr").normalize("NFC").replace(/[^a-zçğıöşüâîû0-9]/g, "");
      const topicTags = (tp ? [tp.t.title.replace(/^Hz\.\s*/, ""), tp.c.name.split(" ")[0]] : []).map(x => x.split(/\s+/).slice(0, 2).join("")).filter(Boolean).map(tag);
      const tags = [...new Set(["#sirac", "#islam", "#kuran", "#kuranıkerim", "#kıssa", "#islamitarih", "#dinibilgiler", ...topicTags, "#reels", "#keşfet"])].slice(0, 14).join(" ");
      const aiNote = `🤖 Görseller${rec.voice && /yapay|Gemini|ElevenLabs/.test(rec.voice) ? " ve anlatım" : ""} yapay zekâ ile oluşturulmuştur; temsilîdir.`;
      const base = () => `✨ ${rec.title}\n\n${first}\n\n${refs.length ? "📖 Kaynak: " + refs.join(" · ") + " (Diyanet meali)\n\n" : ""}${aiNote}\n\n🔔 Daha fazlası için takip et.\n.\n${tags}`;
      let cap = base();
      modal(`<h2>📸 Instagram için hazırla</h2>
        <div class="field"><label>Açıklama (düzenleyebilirsin)</label><textarea id="capT" rows="12" style="font-size:14px;line-height:1.5">${esc(cap)}</textarea><div id="capN" style="font-size:12px;color:var(--dim);margin-top:4px"></div></div>
        ${API.aiReady() ? `<button class="btn btn-line btn-sm" id="capAI" style="margin-bottom:10px">${ICON.spark} SİRÂC AI ile daha etkileyici yaz</button>` : ""}
        <div style="display:flex;flex-direction:column;gap:8px">
          <button class="btn btn-gold" id="capGo">1️⃣ Açıklamayı kopyala ve videoyu paylaş</button>
          <button class="btn btn-ghost" id="capCopy">Yalnız açıklamayı kopyala</button>
        </div>
        <ol style="font-size:13px;color:var(--muted);padding-left:18px;margin:12px 0 0;line-height:1.6"><li>Açılan menüde <b>Instagram</b>'ı seç (ya da <b>Videoyu Kaydet</b> deyip Instagram'dan Reels olarak yükle)</li><li><b>Reels</b>'i seç</li><li>Açıklama alanına uzun basıp <b>Yapıştır</b></li><li>Mümkünse gönderi ayarlarında yapay zekâ etiketini aç</li></ol>
        ${tp && Store.status(tp.t.id) !== "onayli" ? `<div class="notice" style="margin:12px 0 0">Bu konunun metni henüz uzman onaylı değil. Yayınlamadan önce videodaki bilgileri kontrol et.</div>` : ""}`, (m) => {
        const ta = $("#capT", m); const cnt = () => { $("#capN", m).textContent = `${ta.value.length} / 2200 karakter`; }; ta.oninput = cnt; cnt();
        const copy = async () => { try { await navigator.clipboard.writeText(ta.value); return true; } catch { ta.select(); try { document.execCommand("copy"); return true; } catch { return false; } } };
        $("#capCopy", m).onclick = async () => { toast((await copy()) ? "✓ Açıklama kopyalandı" : "Kopyalanamadı; metni elle seç"); };
        $("#capGo", m).onclick = async () => {
          const p = copy(); // aynı dokunuşta başlat
          if (!fileCache && !rec.blob) { await p; toast("✓ Açıklama kopyalandı. 4K video önce indirilecek."); photosFlow(); return; }
          try { const f = await getFile(); await p; toast("✓ Açıklama kopyalandı · menüden Instagram'ı seç", 5000); await shareFile(f); } catch (e) { if (e.name !== "AbortError") toast(e.message); }
        };
        $("#capAI", m)?.addEventListener("click", async (e) => { const b = e.currentTarget; b.disabled = true; b.textContent = "Yazılıyor…"; try { const t = await API.caption(rec.title, summary.slice(0, 1200), refs); ta.value = `${t}\n\n${aiNote}\n.\n${tags}`; cnt(); } catch (er) { toast(er.message); } b.disabled = false; b.innerHTML = `${ICON.spark} Yeniden yaz`; });
      });
    };
    $("#rep").onclick = () => reportModal(rec.id, rec.title);
    vid.play().catch(() => { });
  });
  const statusLabel = (s) => s === "onayli" ? "Yayında (onaylı)" : s === "inceleme" ? "Editör incelemesinde" : "Taslak (kişisel)";
  function playlistModal(vid) {
    const pls = Store.get("playlists", []);
    modal(`<h2>Oynatma listesine ekle</h2><div class="list" style="padding:0">${pls.map((p, i) => `<div class="row" data-pi="${i}"><div class="tx"><b>${esc(p.name)}</b><span>${p.items.length} video</span></div>${p.items.includes(vid) ? '<span class="pill ok">Ekli</span>' : ""}</div>`).join("") || "<p style='color:var(--dim)'>Henüz listen yok.</p>"}</div><form class="form" id="npf" style="margin-top:12px"><div class="field"><input name="n" placeholder="Yeni liste adı"></div><button class="btn btn-gold">Oluştur ve ekle</button></form>`, (m, close) => {
      $$("[data-pi]", m).forEach(r => r.onclick = () => { Store.upd("playlists", [], a => { const p = a[+r.dataset.pi]; if (!p.items.includes(vid)) p.items.push(vid); return a; }); close(); toast("Listeye eklendi"); });
      $("#npf", m).onsubmit = (e) => { e.preventDefault(); const n = e.target.n.value.trim(); if (!n) return; Store.upd("playlists", [], a => [...a, { name: n, items: [vid] }]); close(); toast("Liste oluşturuldu"); };
    });
  }

  /* ================= PROFİL ================= */
  route(/^\/profil$/, async (v, m, q) => {
    const p = Store.profile();
    if (!p) {
      v.innerHTML = `<div class="page-h"><h1>Hesap</h1><p>Favorilerin, geçmişin, videoların ve soruların hesabında saklansın.</p></div>
      <div class="notice info">Bulut hesabı (Supabase) henüz bağlanmadı. Şimdilik hesabın bu cihazda oluşturulur ve veriler yalnızca bu cihazda saklanır.</div>
      <div class="pad"><div class="seg" id="am"><button class="on" data-m="k">Kayıt ol</button><button data-m="g">Giriş yap</button></div>
      <form class="form" id="af" style="margin-top:14px"><div class="field"><label>Ad</label><input name="n" required placeholder="Adın"></div><div class="field"><label>E-posta (isteğe bağlı)</label><input name="e" type="email"></div><div class="field"><label>Cihaz şifresi (en az 4 karakter)</label><input name="p" type="password" minlength="4" required></div><button class="btn btn-gold">Devam et</button></form></div>
      <hr class="g"><div class="list"><div class="row" data-go="#/yonetici"><div class="tx"><b>Yönetici paneli</b><span>Hesap gerekmez · yönetici PIN'i ile girilir</span></div></div><div class="row" data-go="#/ayarlar"><div class="tx"><b>Ayarlar & bağlantılar</b><span>SİRÂC AI, seslendirme, görsel üretim, aktarım kodu</span></div></div></div>`;
      let mode = "k"; $$("#am button").forEach(b => b.onclick = () => { mode = b.dataset.m; $$("#am button").forEach(x => x.classList.toggle("on", x === b)); $("#af .field").style.display = mode === "g" ? "none" : ""; $("#af [name=n]").required = mode === "k"; });
      $("#af").onsubmit = async (e) => { e.preventDefault(); const f = e.target; const h = await sha(f.p.value);
        if (mode === "g") { const acc = Store.get("account", null); if (!acc) { toast("Bu cihazda (tarayıcıda) henüz hesap yok. Hesaplar cihaza özel: burada 'Kayıt ol' ile aynı adla yeni hesap aç ya da telefondan aktarım kodu getir.", 6500); $$("#am button")[0].click(); return; } if (acc.h !== h) return toast("Şifre yanlış"); Store.set("profile", acc.p); }
        else { const prof = { name: f.n.value.trim(), email: f.e.value.trim(), since: Date.now() }; Store.set("account", { h, p: prof }); Store.set("profile", prof); }
        toast("Hoş geldin " + Store.profile().name); render(); };
      return;
    }
    const tab = q.get("tab") || "videolar";
    const vids = await Store.allVideos().catch(() => []);
    v.innerHTML = `<div class="page-h" style="display:flex;align-items:center;gap:12px"><div style="width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#ffe2a0,#b07a24);color:#1b1305;font-weight:800;font-size:22px">${esc(p.name[0] || "S").toUpperCase()}</div><div style="flex:1"><h1 style="font-size:20px">${esc(p.name)}</h1><p>${esc(p.email || "Cihaz hesabı")} · ${vids.length} video</p></div><a class="icon-btn" href="#/ayarlar">${ICON.gear}</a></div>
      <div class="tabs-h">${[["videolar", "Videolarım"], ["favoriler", "Favoriler"], ["gecmis", "Geçmiş"], ["sorular", "Sorularım"], ["listeler", "Listelerim"]].map(([k, l]) => `<button data-go="#/profil?tab=${k}" class="${tab === k ? "on" : ""}">${l}</button>`).join("")}</div><div id="pc"></div>
      <hr class="g"><div class="list"><div class="row" data-go="#/bildirimler"><div class="tx"><b>Bildirimler</b><span>Video hazır, günlük içerik</span></div></div><div class="row" data-go="#/ayarlar"><div class="tx"><b>Ayarlar & bağlantılar</b><span>SİRÂC AI, seslendirme, görsel üretim</span></div></div><div class="row" data-go="#/yonetici"><div class="tx"><b>Yönetici paneli</b><span>İçerik onayı, yayın planı, şikâyetler, maliyet</span></div></div><div class="row" id="out"><div class="tx"><b style="color:var(--err)">Çıkış yap</b></div></div></div>`;
    $("#out").onclick = () => { Store.set("profile", null); render(); };
    const pc = $("#pc");
    const pend = Store.get("renders", []);
    if (tab === "videolar" && pend.length) pc.insertAdjacentHTML("beforebegin", `<div class="list" style="margin-bottom:10px">${pend.map(r => `<div class="row"><div class="th">${r.thumb ? `<img src="${r.thumb}" style="width:100%;height:100%;object-fit:cover">` : ""}</div><div class="tx"><b>${esc(r.title)}</b><span>4K · ${esc(r.label || "Sırada")} · ${Math.round((Date.now() - r.startedAt) / 60000)} dk</span></div><span class="pill warn">Sunucuda</span></div>`).join("")}</div>`);
    if (tab === "videolar") pc.innerHTML = vids.length ? `<div class="list">${vids.map(x => `<div class="row" data-go="#/izle/${x.id}"><div class="th">${x.thumb ? `<img src="${x.thumb}" style="width:100%;height:100%;object-fit:cover">` : ""}</div><div class="tx"><b>${esc(x.title)}</b><span>${fmtT(x.duration)} · ${x.w}×${x.h} · ${x.blob ? (x.blob.size / 1048576).toFixed(1) + " MB" : "4K · bulutta"}</span></div><button class="btn btn-ghost btn-sm" data-act="del" data-id="${x.id}">Sil</button></div>`).join("")}</div>` : empty("Henüz video oluşturmadın.", `<div style="margin-top:12px"><a class="btn btn-gold btn-sm" href="#/studyo">Video oluştur</a></div>`);
    if (tab === "favoriler") { const f = Store.get("favs", []); pc.innerHTML = f.length ? `<div class="list">${f.map(id => { if (id.startsWith("t:")) { const r = topicById(id.slice(2)); return r ? `<div class="row" data-go="#/konu/${r.t.id}"><div class="th"><canvas data-scene="${r.t.scene || r.c.scene}"></canvas></div><div class="tx"><b>${esc(r.t.title)}</b><span>${esc(r.c.name)}</span></div></div>` : ""; } const x = vids.find(y => y.id === id); return x ? `<div class="row" data-go="#/izle/${x.id}"><div class="th">${x.thumb ? `<img src="${x.thumb}" style="width:100%;height:100%;object-fit:cover">` : ""}</div><div class="tx"><b>${esc(x.title)}</b><span>Video</span></div></div>` : ""; }).join("")}</div>` : empty("Favorin yok."); }
    if (tab === "gecmis") { const h = Store.get("history", []); pc.innerHTML = h.length ? `<div class="list">${h.map(x => `<div class="row" data-go="${x.id.startsWith("t:") ? "#/konu/" + x.id.slice(2) : "#/izle/" + x.id}"><div class="tx"><b>${esc(x.title)}</b><span>${new Date(x.at).toLocaleString("tr-TR")}</span></div></div>`).join("")}</div><div class="pad" style="margin-top:10px"><button class="btn btn-ghost btn-sm" id="clrH">Geçmişi temizle</button></div>` : empty("İzleme geçmişin boş."); $("#clrH")?.addEventListener("click", () => { Store.set("history", []); Store.set("progress", {}); render(); }); }
    if (tab === "sorular") { const s = Store.get("questions", []); pc.innerHTML = s.length ? `<div class="list">${s.map((x, i) => `<div class="row" data-qi="${i}"><div class="tx"><b>${esc(x.q)}</b><span>${new Date(x.at).toLocaleString("tr-TR")} · ${esc(x.mode)}</span></div></div>`).join("")}</div>` : empty("Henüz soru sormadın."); $$("[data-qi]", pc).forEach(r => r.onclick = () => { const x = s[+r.dataset.qi]; modal(`<h2>${esc(x.q)}</h2><div class="msg" style="margin:0"><div class="md">${md(x.a || "")}</div></div><div style="display:flex;gap:8px;margin-top:12px"><a class="btn btn-gold btn-sm" href="#/sor?q=${encodeURIComponent(x.q)}" data-close>Tekrar sor</a><button class="btn btn-ghost btn-sm" data-close>Kapat</button></div>`); }); }
    if (tab === "listeler") { const pls = Store.get("playlists", []); const ks = CATEGORIES.map(c => ["k-" + c.id, seriBul("k-" + c.id, vids)]).filter(([, s]) => s.v.length > 1); pc.innerHTML = ks.map(([k, s]) => `<div class="box"><h3>${esc(s.ad)} serisi</h3>${seriKart(s, k)}</div>`).join("") + (pls.length ? pls.map((pl, i) => `<div class="box"><h3 style="display:flex;justify-content:space-between">${esc(pl.name)}<button class="btn btn-ghost btn-sm" data-dpl="${i}">Sil</button></h3>${(() => { const sr = seriBul("l" + i, vids); return sr && sr.v.length ? seriKart(sr, "l" + i) : ""; })()}${pl.items.map(id => { const x = vids.find(y => y.id === id); return x ? `<div class="row" data-go="#/izle/${x.id}?seri=l${i}" style="margin-bottom:6px"><div class="tx"><b>${esc(x.title)}</b></div></div>` : ""; }).join("") || "<span style='color:var(--dim)'>Boş</span>"}</div>`).join("") : ks.length ? "" : empty("Oynatma listen yok. Bir videoyu izlerken 'Listeye ekle'ye dokun.")); $$("[data-dpl]", pc).forEach(b => b.onclick = () => { Store.upd("playlists", [], a => a.filter((_, i) => i !== +b.dataset.dpl)); render(); }); }
    $$("[data-act=del]", pc).forEach(b => b.onclick = async (e) => { e.stopPropagation(); if (!confirm("Video silinsin mi?")) return; await Store.delVideo(b.dataset.id); toast("Silindi"); render(); });
    paintThumbs(pc);
  });
  async function sha(s) { try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("sirac:" + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); } catch { return btoa(unescape(encodeURIComponent(s))); } }

  route(/^\/bildirimler$/, (v) => {
    const n = Store.get("notifs", []); Store.set("notifs", n.map(x => ({ ...x, read: true }))); bell();
    const plan = Store.get("schedule", []).filter(s => s.date === Store.today() && s.st === "onayli");
    v.innerHTML = `<div class="page-h"><h1>Bildirimler</h1></div>${plan.length ? `<div class="list" style="margin-bottom:10px">${plan.map(s => `<div class="row" ${s.topic ? `data-go="#/konu/${s.topic}"` : ""}><div class="tx"><b>${esc(s.type)}: ${esc(s.title)}</b><span>Bugün yayında</span></div></div>`).join("")}</div>` : ""}${n.length ? `<div class="list">${n.map(x => `<div class="row"><div class="tx"><b>${esc(x.msg)}</b><span>${new Date(x.at).toLocaleString("tr-TR")}</span></div></div>`).join("")}</div>` : empty("Bildirim yok.")}`;
  });

  /* ================= AYARLAR ================= */
  route(/^\/ayarlar$/, async (v) => {
    const s = Store.settings();
    v.innerHTML = `<div class="page-h"><h1>Ayarlar & Bağlantılar</h1><p>Bağlanmamış servisler çalışıyormuş gibi gösterilmez.</p></div>
      <div class="box"><h3>Durum</h3>
        <div class="kv"><span>Kur'an metinleri (alquran.cloud)</span><span id="s1">…</span></div>
        <div class="kv"><span>Hadis (Buhârî, hadith-api)</span><span id="s2">…</span></div>
        <div class="kv"><span>SİRÂC AI (LLM + web araştırma)</span><span>${API.aiReady() ? '<span class="pill ok">Bağlı</span>' : '<span class="pill warn">Bağlı değil</span>'}</span></div>
        <div class="kv"><span>Anlatıcı sesi</span><span id="s3">${API.workerReady() ? "…" : API.ttsReady() ? '<span class="pill ok">Gemini</span>' : '<span class="pill warn">Bağlı değil</span>'}</span></div>
        <div class="kv"><span>Gerçekçi görsel</span><span id="s4">${API.imageReady() ? '<span class="pill ok">Gemini</span>' : '<span class="pill warn">Bağlı değil</span>'}</span></div>
        <div class="kv"><span>Video kaydı</span><span>${Producer.pickMime() == null ? '<span class="pill">Desteklenmiyor</span>' : `<span class="pill ok">${Producer.pickMime().includes("mp4") ? "MP4" : "WebM"}</span>`}</span></div>
        <div class="kv"><span>4K sunucu render (GitHub)</span><span>${API.ghReady() ? '<span class="pill ok">Anahtar var</span>' : '<span class="pill warn">Bağlı değil</span>'}</span></div>
        <div class="kv"><span>Bulut hesabı (Supabase)</span><span class="pill">Kurulmadı</span></div></div>
      <div class="box"><h3>4K video için GitHub anahtarı</h3>
        <p style="font-size:13px;color:var(--muted);margin:0 0 10px">4K videolar <b>${esc(API.ghRepo())}</b> deposunun GitHub sunucusunda üretilir. Bunun için yalnız bu depoya erişebilen bir anahtar gerekir; anahtar sadece bu cihazın tarayıcısında saklanır (telefon ve bilgisayar ayrı ayrıdır; aşağıdaki aktarım koduyla taşıyabilirsin).</p>
        <details style="font-size:13px;margin-bottom:10px"><summary style="color:var(--gold2)">Anahtar nasıl alınır? (2 dk)</summary><ol style="padding-left:18px;margin:8px 0;color:var(--muted)"><li>github.com → sağ üst profil → <b>Settings</b> → en altta <b>Developer settings</b></li><li><b>Personal access tokens → Fine-grained tokens → Generate new token</b></li><li>Name: <b>SIRAC 4K</b>, Expiration: istediğin süre</li><li>Repository access: <b>Only select repositories → SIRAC</b></li><li>Permissions → Repository permissions: <b>Contents: Read and write</b>, <b>Actions: Read-only</b></li><li><b>Generate token</b> → çıkan <b>github_pat_…</b> anahtarını kopyala, aşağıya yapıştır</li></ol></details>
        <div class="field"><input id="ghk" class="secret" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" value="${esc(s.ghToken || "")}"></div>
        <div style="display:flex;gap:8px;margin-top:8px"><button class="btn btn-gold btn-sm" id="ghSave">Kaydet ve kontrol et</button></div><div id="ghOut" style="font-size:13px;margin-top:8px"></div></div>
      <div class="pad form">
        <div class="field"><label>Yapay zekâ sağlayıcısı</label><div class="seg" id="prov"><button data-v="none">Kapalı</button><button data-v="worker">SİRÂC Worker (önerilen)</button><button data-v="gemini">Kendi Gemini anahtarım</button></div></div>
        <div id="wF"><div class="field"><label>SİRÂC Worker adresi</label><input id="wu" value="${esc(s.workerUrl)}" placeholder="https://sirac-worker.<hesap>.workers.dev"></div><div style="font-size:12px;color:var(--dim);margin-top:6px">API anahtarları (LLM, ElevenLabs, görsel) Worker'da gizli kalır; uygulama koduna girmez. Kurulum: depo içindeki <b>worker/</b> klasörü ve KURULUM.md.</div></div>
        <div id="gF"><div class="field"><label>Gemini API anahtarı</label><div style="display:flex;gap:8px"><input id="gk" type="text" class="secret" value="${esc(s.geminiKey)}" placeholder="AQ.… veya AIza…" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1"><button type="button" class="btn btn-ghost btn-sm" id="eye">Göster</button></div><div id="kchk" style="font-size:12px;margin-top:6px"></div></div><div class="field" style="margin-top:8px"><label>Model</label><input id="gm" value="${esc(s.geminiModel)}"></div><div style="font-size:12px;color:var(--warn);margin-top:6px">Anahtar yalnızca bu cihazın tarayıcısında saklanır, GitHub'daki koda girmez. Herkese açık kullanım için Worker'ı kullan.</div></div>
        <div style="display:flex;gap:10px"><button class="btn btn-gold" id="sv">Kaydet</button><button class="btn btn-ghost" id="ts">Bağlantıyı test et</button></div>
        <button class="btn btn-line" id="scan">${ICON.spark} Tüm modelleri tara ve çalışanı seç</button>
        <div id="scanOut"></div>
        <button class="btn btn-ghost" id="ttsTest">Yapay zekâ anlatıcı sesini dinle</button>
        <div id="ttsOut"></div>
        <div class="field"><label>Gerçekçi görsel kaynağı</label><div style="font-size:13px">Gemini (ücretli) — görseller yukarıdaki Gemini anahtarınla üretilir.</div></div>
        <button class="btn btn-ghost" id="imgTest">Gerçekçi görsel üretimini test et</button>
        <div id="imgOut"></div>
        <div id="tres" style="font-size:13px"></div>
        <hr class="g" style="margin:10px 0">
        <div class="box" style="margin:0 0 10px"><h3>🔐 Ayarları başka cihaza taşı</h3>
          <p style="font-size:13px;color:var(--muted);margin:0 0 10px">Anahtarlar güvenlik için yalnız bu cihazda saklanır. Başka cihazda (PC, tablet) kullanmak için burada <b>şifreli bir aktarım kodu</b> oluştur (hesabın ve yönetici PIN'in de taşınır), diğer cihazda yapıştır. Kod hiçbir sunucuya gitmez.</p>
          <div class="field"><label>Aktarım şifresi (en az 4 karakter; diğer cihazda da gerekecek)</label><input id="xpw" type="text" class="secret" autocomplete="off" placeholder="Örn: 2580"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn btn-gold btn-sm" id="xExp">Kodu oluştur ve kopyala</button><button class="btn btn-ghost btn-sm" id="xImpB">Kod yapıştır (bu cihaza al)</button></div>
          <div id="xOut" style="margin-top:8px;font-size:13px"></div></div>
        <button class="btn btn-ghost" id="wipe">Önbelleği temizle</button>
        <button class="btn btn-ghost" id="wipeCov">Gerçekçi kapakları sil ve yeniden üret</button>
      </div>`;
    let prov = s.aiProvider; const sw = () => { $$("#prov button").forEach(b => b.classList.toggle("on", b.dataset.v === prov)); $("#wF").style.display = prov === "worker" ? "" : "none"; $("#gF").style.display = prov === "gemini" ? "" : "none"; };
    $$("#prov button").forEach(b => b.onclick = () => { prov = b.dataset.v; sw(); }); sw();
    const kchk = () => { const k = $("#gk").value.replace(/\s+/g, ""); const el = $("#kchk"); if (!k) { el.textContent = ""; return; } const ok = /^AIza[\w-]{35}$/.test(k) || /^AQ\.[\w.-]{20,}$/.test(k); el.innerHTML = ok ? `<span style="color:var(--ok)">✓ Biçim doğru (${k.startsWith("AQ.") ? "yeni AQ. anahtar" : "AIza anahtar"}, ${k.length} karakter, …${esc(k.slice(-4))})</span>` : `<span style="color:var(--warn)">⚠ Beklenmeyen biçim (${k.length} karakter, başı "${esc(k.slice(0, 3))}…"). Gemini anahtarları "AQ." ya da "AIza" ile başlar. Yine de kaydedip test edebilirsin.</span>`; };
    $("#gk").addEventListener("input", kchk); kchk();
    $("#eye").onclick = () => { const i = $("#gk"); i.classList.toggle("secret"); $("#eye").textContent = i.classList.contains("secret") ? "Göster" : "Gizle"; };
    const save = () => { Store.saveSettings({ ...Store.settings(), imageProvider: "gemini", aiProvider: prov, workerUrl: $("#wu").value.trim(), geminiKey: $("#gk").value.replace(/\s+/g, ""), geminiModel: $("#gm").value.trim() || "gemini-3.5-flash-lite" }); };
    $("#sv").onclick = () => { save(); toast("Kaydedildi"); render(); };
    $("#scan").onclick = async () => {
      save(); if (!Store.settings().geminiKey) return toast("Önce anahtarı yapıştır");
      const out = $("#scanOut"), b = $("#scan"); b.disabled = true; b.textContent = "Modeller deneniyor…";
      out.innerHTML = `<div class="box" style="margin:0"><h3>Model taraması</h3><div id="rows"></div><div id="sum" style="margin-top:8px;font-size:13px"></div></div>`;
      const rows = {}; const rowsEl = $("#rows");
      const paint = (r) => { let el = rows[r.model]; if (!el) { el = rows[r.model] = document.createElement("div"); el.className = "kv"; rowsEl.appendChild(el); }
        el.innerHTML = `<span style="font-family:monospace;font-size:12.5px;color:var(--text)">${esc(r.model)}</span><span>${r.st === "run" ? '<span class="pill">deneniyor…</span>' : r.st === "ok" ? `<span class="pill ok">✓ Çalışıyor</span>` : `<span class="pill" style="color:var(--err)">✗ ${esc(r.note)}</span>`}</span>`;
        if (r.st === "ok") el.style.cursor = "pointer", el.onclick = () => { $("#gm").value = r.model; save(); toast(r.model + " seçildi"); }; };
      try {
        const res = await API.scanModels(paint);
        const ok = res.filter(r => r.st === "ok");
        if (ok.length) { $("#gm").value = ok[0].model; save(); $("#sum").innerHTML = `<span style="color:var(--ok)">✓ ${ok.length}/${res.length} model çalışıyor. <b>${esc(ok[0].model)}</b> otomatik seçildi ve kaydedildi.</span> Başka birini seçmek için satırına dokun.`; }
        else $("#sum").innerHTML = `<span style="color:var(--err)">✗ ${res.length} modelin hiçbiri cevap vermedi.</span> ${res.some(r => /kota yok/.test(r.note)) ? "Google bu hesaba ücretsiz kota tanımıyor: AI Studio → 'Faturalandırmayı ayarla' gerekiyor." : "Birkaç dakika sonra yeniden tara."}`;
      } catch (e) { $("#sum").innerHTML = `<span style="color:var(--err)">✗ ${esc(e.message)}</span>`; }
      b.disabled = false; b.innerHTML = `${ICON.spark} Tüm modelleri yeniden tara`;
    };
    $("#ghSave").onclick = async () => { const k = $("#ghk").value.trim(); Store.saveSettings({ ...Store.settings(), ghToken: k }); const o = $("#ghOut"); if (!k) { o.textContent = "Anahtar silindi"; return; } o.textContent = "Kontrol ediliyor…"; try { const r = await API.ghCheck(); o.innerHTML = `<span style="color:var(--ok)">✓ ${esc(r.full_name)} deposuna yazma izni var. Stüdyo'da 4K'yı seçebilirsin.</span>`; setTimeout(render, 1500); } catch (e) { o.innerHTML = `<span style="color:var(--err)">✗ ${esc(e.message)}</span>`; } };
    $("#ttsTest").onclick = async () => {
      save(); const o = $("#ttsOut"), b = $("#ttsTest"); b.disabled = true; o.innerHTML = `<div style="font-size:13px;color:var(--dim)">Ses üretiliyor…</div>`;
      try { const ms = await API.geminiTTSModels(); const blob = await API.voice("Bir zamanlar, inançlarından vazgeçmek yerine, bilinmeyene doğru yol almayı seçen gençler vardı.", Store.settings().voiceStyle || "kalin"); const url = URL.createObjectURL(blob); o.innerHTML = `<div class="box" style="margin:0"><h3>✓ Anlatıcı sesi çalışıyor</h3><audio controls src="${url}" style="width:100%"></audio><div style="font-size:12px;color:var(--dim);margin-top:6px">Model: ${esc(Store.settings().ttsModel || "")} · Bulunan ses modelleri: ${ms.map(esc).join(", ") || "—"}</div></div>`; $("audio", o).play().catch(() => { }); }
      catch (e) { o.innerHTML = `<div class="notice" style="margin:0">✗ ${esc(e.message)}</div>`; }
      b.disabled = false;
    };
    $("#imgTest").onclick = async () => {
      save(); const o = $("#imgOut"), b = $("#imgTest"); b.disabled = true; o.innerHTML = `<div class="box" style="margin:0"><div class="skel"></div><div style="font-size:12.5px;color:var(--dim)">Görsel üretiliyor (10-40 sn)…</div></div>`;
      try {
        const ms = API.workerReady() ? [] : await API.geminiImageModels();
        const url = await API.image(API.scenePrompt({ scene: "magara", text: "Gençler mağaraya sığındı" }, "9:16"), "9:16");
        o.innerHTML = `<div class="box" style="margin:0"><h3>✓ Görsel üretimi çalışıyor</h3><img src="${url}" style="width:100%;max-width:280px;border-radius:12px;margin:0 auto"><div style="font-size:12px;color:var(--dim);margin-top:8px">${API.workerReady() ? "Kaynak: SİRÂC Worker" : "Model: " + esc(Store.settings().imageModel || "") + " · Bulunan görsel modelleri: " + ms.map(m => esc(m.n)).join(", ")}</div></div>`;
      } catch (e) { o.innerHTML = `<div class="notice" style="margin:0">✗ ${esc(e.message)}</div>`; }
      b.disabled = false;
    };
    $("#ts").onclick = async () => { save(); const o = $("#tres"); o.textContent = "Test ediliyor…"; try { const r = await API.ask("Tek cümleyle: Fatiha suresi kaç ayettir?", "kisa", ""); o.innerHTML = `<span style="color:var(--ok)">✓ SİRÂC AI çalışıyor:</span> ${esc(r.text.slice(0, 200))}`; } catch (e) { o.innerHTML = `<span style="color:var(--err)">✗ ${esc(e.message)}</span>`; } if (API.workerReady()) { const h = await API.workerHealth(); o.innerHTML += `<br>Worker: ${esc(JSON.stringify(h))}`; } };
    /* ---- Şifreli ayar aktarımı (AES-GCM, PBKDF2) ---- */
    const XKEYS = ["aiProvider", "geminiKey", "geminiModel", "workerUrl", "elevenVoice", "voiceStyle", "imageProvider", "ghToken", "ghRepo", "ttsModel", "imageModel", "format", "quality"];
    const kdf = async (pw, salt) => { const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]); return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]); };
    const b64e = (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const b64d = (s2) => Uint8Array.from(atob(s2.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s2.length + 3) % 4)), c => c.charCodeAt(0));
    $("#xExp").onclick = async () => {
      const pw = $("#xpw").value.trim(); if (pw.length < 4) return toast("En az 4 karakterlik bir aktarım şifresi yaz");
      save(); const st = Store.settings(); const data = {}; XKEYS.forEach(k => { if (st[k]) data[k] = st[k]; }); data.askIntro = Store.get("askIntro", true); data.account = Store.get("account", null); data.adminPin = Store.get("adminPin", null);
      const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await kdf(pw, salt), new TextEncoder().encode(JSON.stringify(data))));
      const code = "SIRAC1." + b64e(salt) + "." + b64e(iv) + "." + b64e(ct);
      let ok = false; try { await navigator.clipboard.writeText(code); ok = true; } catch { }
      $("#xOut").innerHTML = `<div style="color:var(--ok)">${ok ? "✓ Kod kopyalandı." : "Kodu aşağıdan kopyala."} Diğer cihazda SİRÂC → Ayarlar → <b>Kod yapıştır</b> ile aynı şifreyi kullan.</div><textarea readonly rows="3" style="width:100%;margin-top:6px;background:#0b1226;border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:8px;font-size:12px;word-break:break-all">${esc(code)}</textarea><div style="font-size:12px;color:var(--warn);margin-top:4px">Kodu ve şifreyi aynı yerde paylaşma; ikisi birlikte anahtarlarını açar.</div>`;
    };
    $("#xImpB").onclick = () => modal(`<h2>Ayarları bu cihaza al</h2><div class="field"><label>Aktarım kodu (SIRAC1. ile başlar)</label><textarea id="xc" rows="4" style="font-size:12px"></textarea></div><div class="field" style="margin-top:8px"><label>Aktarım şifresi</label><input id="xp2" type="text" class="secret" autocomplete="off"></div><button class="btn btn-gold" id="xGo" style="margin-top:10px;width:100%">Ayarları al</button><div id="xr" style="margin-top:8px;font-size:13px"></div>`, (m, close) => {
      $("#xGo", m).onclick = async () => {
        try {
          const parts = $("#xc", m).value.trim().split("."); if (parts[0] !== "SIRAC1" || parts.length !== 4) throw new Error("Kod biçimi hatalı");
          const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(parts[2]) }, await kdf($("#xp2", m).value.trim(), b64d(parts[1])), b64d(parts[3])).catch(() => { throw new Error("Şifre yanlış ya da kod bozuk"); });
          const data = JSON.parse(new TextDecoder().decode(pt)); const st = { ...Store.settings() }; XKEYS.forEach(k => { if (data[k] != null) st[k] = data[k]; }); if ((!st.aiProvider || st.aiProvider === "none") && st.geminiKey) st.aiProvider = "gemini"; else if ((!st.aiProvider || st.aiProvider === "none") && st.workerUrl) st.aiProvider = "worker"; Store.saveSettings(st); if (data.askIntro != null) Store.set("askIntro", data.askIntro); if (data.account?.h) { Store.set("account", data.account); Store.set("profile", data.account.p); } if (data.adminPin) Store.set("adminPin", data.adminPin);
          const L = { geminiKey: "Gemini anahtarı", workerUrl: "Worker adresi", ghToken: "GitHub anahtarı" }; const got = Object.keys(L).filter(k => data[k]).map(k => L[k]); if (data.account?.h) got.push("hesap"); if (data.adminPin) got.push("yönetici PIN'i");
          const miss = Object.keys(L).filter(k => !data[k] && k !== "workerUrl").map(k => L[k]);
          close(); render(); setTimeout(() => modal(`<h2>✓ Ayarlar bu cihaza alındı</h2><p style="font-size:14px">Gelenler: <b>${esc(got.join(", ") || "yalnız genel ayarlar")}</b></p>${miss.length ? `<div class="notice" style="margin:8px 0">Kodda olmayanlar: <b>${esc(miss.join(", "))}</b>. Bunlar kodu oluşturduğun cihazda da kayıtlı değil; o cihazda girip kodu yeniden oluştur ya da burada elle gir.</div>` : ""}<p style="font-size:13px;color:var(--muted)">Yapay zekâ sağlayıcısı: <b>${esc({ none: "Kapalı", worker: "SİRÂC Worker", gemini: "Kendi Gemini anahtarım" }[data.aiProvider] || "Kapalı")}</b></p><button class="btn btn-gold" data-close>Tamam</button>`), 200);
        } catch (e) { $("#xr", m).innerHTML = `<span style="color:var(--err)">✗ ${esc(e.message)}</span>`; }
      };
    });
    $("#wipeCov").onclick = async () => { await Store.clearCovers(); coverIdSet = null; coverURL.clear(); Store.set("coverBlockedUntil", 0); toast("Kapaklar silindi; Kütüphane'den yeniden oluşturabilirsin"); };
    $("#wipe").onclick = () => { Object.keys(localStorage).filter(k => k.startsWith("sirac.v1.c.")).forEach(k => localStorage.removeItem(k)); toast("Önbellek temizlendi"); };
    // Yanıt gelmeden sayfadan çıkılmış olabilir; öğe yoksa sessizce geç
    const stat = (sel, cls, txt) => { const el = $(sel); if (el) el.innerHTML = `<span class="pill${cls ? " " + cls : ""}">${txt}</span>`; };
    API.ayat("1:1", 1).then(() => stat("#s1", "ok", "Çalışıyor"), () => stat("#s1", "", "Ulaşılamadı"));
    API.hadith(1).then(() => stat("#s2", "ok", "Çalışıyor"), () => stat("#s2", "", "Ulaşılamadı"));
    if (location.origin === "http://127.0.0.1:8765") { stat("#s3", "warn", "Chatterbox · doğrulanmadı"); stat("#s4", "warn", "RealVisXL · doğrulanmadı"); }
    else if (API.workerReady()) API.workerHealth().then(h => { stat("#s3", h?.tts ? "ok" : "warn", h?.tts ? "Bağlı" : "Anahtar yok"); stat("#s4", h?.image ? "ok" : "warn", h?.image ? "Bağlı" : "Anahtar yok"); }).catch(() => { stat("#s3", "", "Ulaşılamadı"); stat("#s4", "", "Ulaşılamadı"); });
  });

  /* ================= YÖNETİCİ PANELİ ================= */
  route(/^\/yonetici$/, async (v, m, q) => {
    const pinH = Store.get("adminPin", null);
    if (!sessionStorage.getItem("sirac.admin")) {
      v.innerHTML = `<div class="page-h"><h1>Yönetici paneli</h1><p>${pinH ? "PIN ile giriş yap." : "İlk kurulum: yönetici PIN'i belirle."}</p></div><div class="pad"><form class="form" id="pf"><div class="field"><label>PIN</label><input name="p" type="password" inputmode="numeric" minlength="4" required></div><button class="btn btn-gold">${pinH ? "Giriş" : "PIN'i belirle"}</button></form><p style="font-size:12px;color:var(--dim)">Not: Supabase bağlanana kadar panel bu cihazdaki verileri yönetir; rol tabanlı yetkilendirme sunucu kurulumuyla gelir (supabase/schema.sql).</p></div>`;
      $("#pf").onsubmit = async (e) => { e.preventDefault(); const h = await sha("pin" + e.target.p.value); if (!pinH) Store.set("adminPin", h); else if (h !== pinH) return toast("PIN yanlış"); sessionStorage.setItem("sirac.admin", "1"); render(); };
      return;
    }
    const tab = q.get("tab") || "onay";
    const T = [["onay", "İçerik onayı"], ["icerik", "İçerik ekle"], ["video", "Videolar"], ["plan", "Yayın planı"], ["sikayet", "Şikâyetler"], ["kullanici", "Kullanıcılar"], ["maliyet", "Maliyet & API"]];
    v.innerHTML = `<div class="page-h"><h1>Yönetici paneli</h1><p>Dini içerikler uzman onayı olmadan "onaylı" yayınlanmaz.</p></div><div class="tabs-h">${T.map(([k, l]) => `<button data-go="#/yonetici?tab=${k}" class="${tab === k ? "on" : ""}">${l}</button>`).join("")}</div><div id="ac"></div>`;
    const ac = $("#ac");
    if (tab === "onay") {
      const flt = q.get("f") || "hepsi";
      const items = ALL().filter(({ t }) => flt === "hepsi" || Store.status(t.id) === flt);
      const cnt = (s) => ALL().filter(({ t }) => Store.status(t.id) === s).length;
      ac.innerHTML = `<div class="statgrid"><div class="stat"><b>${cnt("taslak")}</b><span>Taslak</span></div><div class="stat"><b>${cnt("inceleme")}</b><span>Uzman incelemesinde</span></div><div class="stat"><b>${cnt("onayli")}</b><span>Onaylı</span></div><div class="stat"><b>${cnt("red")}</b><span>Reddedildi</span></div></div>
        <div class="tabs-h" style="margin-top:12px">${["hepsi", "taslak", "inceleme", "onayli", "red"].map(f => `<button data-go="#/yonetici?tab=onay&f=${f}" class="${flt === f ? "on" : ""}">${f}</button>`).join("")}</div>
        <div class="list">${items.map(({ t, c }) => `<div class="row" data-ed="${t.id}"><div class="tx"><b>${esc(t.title)}</b><span>${esc(c.name)} · ${(t.ayat || []).length} ayet ref · ${(t.sources || []).length} kaynak</span></div>${statusPill(t.id)}</div>`).join("")}</div>`;
      $$("[data-ed]", ac).forEach(r => r.onclick = () => editTopic(r.dataset.ed));
    }
    if (tab === "icerik") {
      ac.innerHTML = `<div class="pad form"><h3 style="margin:0;color:var(--gold2)">Yeni konu</h3><form class="form" id="nt"><div class="field"><label>Kategori</label><select name="c">${CATEGORIES.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></div><div class="field"><label>Başlık</label><input name="t" required></div><div class="field"><label>Alt başlık</label><input name="s"></div><div class="field"><label>Özet (kaynaklı)</label><textarea name="m" rows="5" required></textarea></div><div class="field"><label>Ayet referansları (ör. 18:9-26, 2:255)</label><input name="a"></div><div class="field"><label>Dersler (her satıra bir)</label><textarea name="l" rows="3"></textarea></div><div class="field"><label>Sahne</label><select name="sc">${API.SCENE_IDS.map(id => `<option value="${id}">${Scenes.SCENE_NAMES[id]}</option>`).join("")}</select></div><button class="btn btn-gold">Taslak olarak ekle</button></form>
        <h3 style="margin:18px 0 0;color:var(--gold2)">Yeni kategori</h3><form class="form" id="nc"><div class="field"><label>Kategori adı</label><input name="n" required></div><div class="field"><label>Açıklama</label><input name="d"></div><button class="btn btn-ghost">Kategori oluştur</button></form></div>`;
      $("#nt").onsubmit = (e) => { e.preventDefault(); const f = e.target; const refs = f.a.value.split(/[,\s]+/).filter(x => /^\d{1,3}:\d{1,3}(-\d{1,3})?$/.test(x)); const t = { id: "u-" + Date.now().toString(36), cat: f.c.value, title: f.t.value.trim(), sub: f.s.value.trim(), summary: f.m.value.trim(), ayat: refs, lessons: f.l.value.split("\n").map(x => x.trim()).filter(Boolean), sources: ["kuran"], scene: f.sc.value };
        Store.upd("customTopics", [], a => [...a, t]); CATEGORIES.find(c => c.id === t.cat).topics.push(t); toast("Konu taslak olarak eklendi"); location.hash = "#/konu/" + t.id; };
      $("#nc").onsubmit = (e) => { e.preventDefault(); const c = { id: "uc-" + Date.now().toString(36), harf: "+", name: e.target.n.value.trim(), desc: e.target.d.value.trim(), scene: "nur", topics: [] }; Store.upd("customCats", [], a => [...a, c]); CATEGORIES.push(c); toast("Kategori oluşturuldu"); render(); };
    }
    if (tab === "video") {
      const vids = await Store.allVideos().catch(() => []);
      ac.innerHTML = vids.length ? `<div class="list">${vids.map(x => `<div class="row"><div class="th">${x.thumb ? `<img src="${x.thumb}" style="width:100%;height:100%;object-fit:cover">` : ""}</div><div class="tx"><b>${esc(x.title)}</b><span>${esc(x.owner)} · ${statusLabel(x.status)}</span></div><select data-vs="${x.id}" style="background:#0b1226;border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:6px"><option value="taslak" ${x.status === "taslak" ? "selected" : ""}>Taslak</option><option value="inceleme" ${x.status === "inceleme" ? "selected" : ""}>İnceleme</option><option value="onayli" ${x.status === "onayli" ? "selected" : ""}>Onaylı</option></select></div>`).join("")}</div>` : empty("Video yok.");
      $$("[data-vs]", ac).forEach(s => s.onchange = async () => { const r = await Store.getVideo(s.dataset.vs); r.status = s.value; await Store.saveVideo(r); toast("Durum güncellendi"); });
    }
    if (tab === "plan") {
      const sch = Store.get("schedule", []);
      ac.innerHTML = `<div class="pad form"><form class="form" id="sf"><div class="field"><label>Tarih</label><input name="d" type="date" required value="${Store.today()}"></div><div class="field"><label>Tür</label><select name="t">${["Günün kıssası", "Günün ayeti", "Günün hadisi", "Günün sahabesi", "Günün sorusu", "Günün ibretlik olayı", "İslam alimlerinden hayat dersleri"].map(x => `<option>${x}</option>`).join("")}</select></div><div class="field"><label>Konu</label><select name="k">${ALL().map(({ t }) => `<option value="${t.id}">${esc(t.title)}</option>`).join("")}</select></div><button class="btn btn-gold">Plana ekle</button></form>
        <div class="notice" style="margin:0">Yayın öncesi kaynak kontrolü ve editör onayı zorunludur: plan satırı "onaylı" olmadan kullanıcılara gösterilmez.</div></div>
        <div class="list" style="margin-top:12px">${sch.sort((a, b) => a.date.localeCompare(b.date)).map((s, i) => `<div class="row"><div class="tx"><b>${esc(s.date)} · ${esc(s.type)}</b><span>${esc(s.title)} · konu durumu: ${esc(Store.status(s.topic))}</span></div><button class="btn btn-sm ${s.st === "onayli" ? "btn-ghost" : "btn-gold"}" data-ap="${i}">${s.st === "onayli" ? "Onaylı ✓" : "Onayla"}</button><button class="btn btn-ghost btn-sm" data-rm="${i}">Sil</button></div>`).join("")}</div>`;
      $("#sf").onsubmit = (e) => { e.preventDefault(); const f = e.target; const r = topicById(f.k.value); Store.upd("schedule", [], a => [...a, { date: f.d.value, type: f.t.value, topic: f.k.value, title: r.t.title, st: "bekliyor" }]); render(); };
      $$("[data-ap]", ac).forEach(b => b.onclick = () => { const s = sch[+b.dataset.ap]; if (Store.status(s.topic) !== "onayli" && !confirm("Konunun içeriği henüz uzman onaylı değil. Yine de yayına onaylansın mı?")) return; Store.upd("schedule", [], a => { a.sort((x, y) => x.date.localeCompare(y.date)); a[+b.dataset.ap].st = "onayli"; return a; }); render(); });
      $$("[data-rm]", ac).forEach(b => b.onclick = () => { Store.upd("schedule", [], a => { a.sort((x, y) => x.date.localeCompare(y.date)); a.splice(+b.dataset.rm, 1); return a; }); render(); });
    }
    if (tab === "sikayet") {
      const rp = Store.get("reports", []);
      ac.innerHTML = rp.length ? `<div class="list">${rp.map((r, i) => `<div class="row" style="align-items:flex-start"><div class="tx"><b>${esc(r.title)}</b><span style="white-space:normal">${esc(r.reason)} — ${esc(r.desc || "")}</span><span>${esc(r.by)} · ${new Date(r.at).toLocaleString("tr-TR")}</span></div><button class="btn btn-sm ${r.st === "acik" ? "btn-gold" : "btn-ghost"}" data-cl="${i}">${r.st === "acik" ? "Çözüldü" : "Kapalı"}</button></div>`).join("")}</div>` : empty("Şikâyet yok.");
      $$("[data-cl]", ac).forEach(b => b.onclick = () => { Store.upd("reports", [], a => { a[+b.dataset.cl].st = a[+b.dataset.cl].st === "acik" ? "kapali" : "acik"; return a; }); render(); });
    }
    if (tab === "kullanici") {
      const p = Store.profile(), acc = Store.get("account", null);
      ac.innerHTML = `<div class="notice info">Kullanıcı yönetimi (rol atama, engelleme, tüm kullanıcı listesi) Supabase Auth bağlandığında çalışır. Bu cihazda kayıtlı hesap:</div><div class="box"><div class="kv"><span>Ad</span><span>${esc(acc?.p.name || "—")}</span></div><div class="kv"><span>E-posta</span><span>${esc(acc?.p.email || "—")}</span></div><div class="kv"><span>Kayıt</span><span>${acc ? new Date(acc.p.since).toLocaleDateString("tr-TR") : "—"}</span></div><div class="kv"><span>Oturum</span><span>${p ? "Açık" : "Kapalı"}</span></div></div><div class="pad"><button class="btn btn-ghost" id="rmacc">Bu cihazdaki hesabı sil</button></div>`;
      $("#rmacc").onclick = () => { if (confirm("Hesap ve profil silinsin mi? (Videolar kalır)")) { Store.set("account", null); Store.set("profile", null); render(); } };
    }
    if (tab === "maliyet") {
      const u = Store.get("usage", {}); const pr = Store.get("prices", { ai_call: 0.002, tts_1k: 0.18, image: 0.04 });
      const sum = (k) => Object.values(u).reduce((a, d) => a + (d[k] || 0), 0);
      const cost = sum("ai_calls") * pr.ai_call + sum("tts_chars") / 1000 * pr.tts_1k + sum("images") * pr.image;
      ac.innerHTML = `<div class="statgrid"><div class="stat"><b>${sum("ai_calls")}</b><span>AI çağrısı</span></div><div class="stat"><b>${(sum("tts_chars") / 1000).toFixed(1)}k</b><span>Seslendirilen karakter</span></div><div class="stat"><b>${sum("images")}</b><span>Üretilen görsel</span></div><div class="stat"><b>${sum("videos")}</b><span>Video · ${Math.round(sum("render_sec") / 60)} dk</span></div></div>
        <div class="box"><h3>Tahmini maliyet: $${cost.toFixed(2)}</h3><p style="font-size:12.5px;color:var(--dim);margin:0 0 10px">Bu cihazdan yapılan çağrılara göre; birim fiyatları sağlayıcı faturanıza göre güncelleyin.</p><form class="form" id="pf"><div class="field"><label>AI çağrısı başına $</label><input name="a" value="${pr.ai_call}"></div><div class="field"><label>1000 TTS karakteri başına $</label><input name="t" value="${pr.tts_1k}"></div><div class="field"><label>Görsel başına $</label><input name="i" value="${pr.image}"></div><button class="btn btn-ghost btn-sm">Fiyatları kaydet</button></form></div>
        <div class="box"><h3>Günlük kullanım</h3>${Object.entries(u).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 14).map(([d, x]) => `<div class="kv"><span>${d}</span><span>${x.ai_calls || 0} AI · ${x.tts_chars || 0} krk · ${x.images || 0} görsel · ${x.videos || 0} video</span></div>`).join("") || "<span style='color:var(--dim)'>Kayıt yok</span>"}</div>`;
      $("#pf").onsubmit = (e) => { e.preventDefault(); const f = e.target; Store.set("prices", { ai_call: +f.a.value || 0, tts_1k: +f.t.value || 0, image: +f.i.value || 0 }); render(); };
    }
  });
  function editTopic(id) {
    const { t } = topicById(id); const st = Store.status(id);
    modal(`<h2>${esc(t.title)}</h2><form class="form" id="ef"><div class="field"><label>Durum</label><select name="st">${[["taslak", "Taslak"], ["inceleme", "Uzman incelemesinde"], ["onayli", "Onaylı (uzman onayı verildi)"], ["red", "Reddedildi"]].map(([k, l]) => `<option value="${k}" ${st === k ? "selected" : ""}>${l}</option>`).join("")}</select></div><div class="field"><label>Onaylayan uzman / not</label><input name="by" value="${esc(Store.get("approvalNotes", {})[id] || "")}"></div><div class="field"><label>Özet</label><textarea name="s" rows="6">${esc(t.summary)}</textarea></div><div class="field"><label>Ayet referansları</label><input name="a" value="${esc((t.ayat || []).join(", "))}"></div><button class="btn btn-gold">Kaydet</button></form>`, (m, close) => {
      $("#ef", m).onsubmit = (e) => { e.preventDefault(); const f = e.target; if (f.st.value === "onayli" && !f.by.value.trim()) return toast("Onay için uzman adı/notu gerekli"); Store.setStatus(id, f.st.value); Store.upd("approvalNotes", {}, o => { o[id] = f.by.value.trim(); return o; }); const ay = f.a.value.split(/[,\s]+/).filter(x => /^\d{1,3}:\d{1,3}(-\d{1,3})?$/.test(x)); Store.upd("overrides", {}, o => { o[id] = { summary: f.s.value.trim(), ayat: ay }; return o; }); t.summary = f.s.value.trim(); t.ayat = ay; close(); toast("Kaydedildi"); render(); };
    });
  }

  /* ---------- 4K sunucu render takibi (uygulama açıkken, arka planda) ---------- */
  let polling = false;
  async function pollRenders() {
    if (polling) return; const list = Store.get("renders", []); if (!list.length || !API.ghReady()) return; polling = true;
    try {
      for (const r of list) {
        let st; try { st = await API.renderStatus(r.id, r.sha); } catch (e) { st = { state: r.state, err: e.message }; }
        const label = { queued: "Sırada bekliyor", running: "Sunucuda render ediliyor", publishing: "Yayınlanıyor", done: "Hazır", failed: "Başarısız" }[st.state] || st.state;
        Store.upd("renders", [], a => a.map(x => x.id === r.id ? { ...x, state: st.state, label: st.state === "publishing" ? "Uygulamaya ekleniyor (1-2 dk)" : label, url: st.url || x.url, url4k: st.url4k || x.url4k } : x));
        if (st.state === "done") {
          await Store.saveVideo({ id: r.id, title: r.title, remote: true, url: st.url, url4k: st.url4k, mime: "video/mp4", w: r.w, h: r.h, format: r.format, duration: r.duration, thumb: r.thumb, vtt: r.vtt, script: r.script, ayat: r.ayat, sources: r.sources, topicId: r.topicId, voice: r.voice, createdAt: Date.now(), owner: Store.profile()?.name || "misafir", status: "taslak", size: st.size });
          Store.upd("renders", [], a => a.filter(x => x.id !== r.id)); Producer.notify(`4K videon hazır: "${r.title}"`);
          if (Producer.job?.renderId === r.id) { Producer.job.status = "done"; Producer.job.result = r.id; const q = Producer.job.stages.find(s => s.k === "qc"); q.st = "done"; q.note = `4K MP4 · ${((st.size || 0) / 1048576).toFixed(0)} MB`; }
          if (location.hash.startsWith("#/uretim") || location.hash.startsWith("#/profil")) render();
        } else if (st.state === "failed") {
          Store.upd("renders", [], a => a.filter(x => x.id !== r.id)); Producer.notify(`4K render başarısız: "${r.title}"`);
          if (Producer.job?.renderId === r.id) { Producer.job.status = "error"; Producer.job.error = "GitHub sunucusunda render başarısız oldu" + (st.url ? " (Actions kaydına bak)" : ""); }
          if (location.hash.startsWith("#/uretim")) render();
        }
        const el = document.getElementById("rstat"); if (el && Producer.job?.renderId === r.id) el.textContent = `Durum: ${label} · ${Math.round((Date.now() - r.startedAt) / 60000)} dk geçti`;
      }
    } finally { polling = false; }
  }
  setInterval(pollRenders, 25000); setTimeout(pollRenders, 4000);
  addEventListener("sirac:render", () => setTimeout(pollRenders, 8000));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) pollRenders(); });

  /* ---------- başlat ---------- */
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => { });
})();
