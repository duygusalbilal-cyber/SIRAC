/* SİRÂC — Yerel depolama (localStorage + IndexedDB video blobları)
   Not: Supabase bağlanana kadar tüm kullanıcı verisi bu cihazda tutulur. */
const Store = (() => {
  const K = "sirac.v1.";
  const mem = {};
  const get = (k, d) => { try { const v = localStorage.getItem(K + k); return v == null ? (mem[k] ?? d) : JSON.parse(v); } catch { return mem[k] ?? d; } };
  const set = (k, v) => { mem[k] = v; try { localStorage.setItem(K + k, JSON.stringify(v)); } catch {} return v; };
  const upd = (k, d, fn) => set(k, fn(get(k, d)));

  /* ---- IndexedDB ---- */
  let dbp;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      if (!("indexedDB" in window)) return rej(new Error("IndexedDB yok"));
      const r = indexedDB.open("sirac", 2);
      r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains("videos")) d.createObjectStore("videos", { keyPath: "id" }); if (!d.objectStoreNames.contains("covers")) d.createObjectStore("covers", { keyPath: "id" }); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function idb(mode, fn, store = "videos") {
    const d = await db();
    return new Promise((res, rej) => { const tx = d.transaction(store, mode); const st = tx.objectStore(store); const out = fn(st); tx.oncomplete = () => res(out ? out.result : undefined); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error("IndexedDB işlemi iptal edildi")); });
  }

  /* Yerel tarih (YYYY-AA-GG). toISOString UTC verir; Türkiye'de gece 00-03 arası bir önceki günü gösteriyordu. */
  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  return {
    get, set, upd, today,
    settings: () => get("settings", { aiProvider: "none", geminiKey: "", geminiModel: "gemini-3.5-flash-lite", workerUrl: "", elevenVoice: "", voiceStyle: "kalin", format: "9:16", quality: "720", music: true, subs: true }),
    saveSettings: (s) => set("settings", s),
    migrate: () => { const s0 = get("settings", null); if (s0 && !s0.imageProvider && !get("migr.img", false)) { set("coverBlockedUntil", 0); set("migr.img", true); } const s = get("settings", null); if (s && (!s.geminiModel || /^gemini-(1\.|2\.)/.test(s.geminiModel))) { s.geminiModel = "gemini-3.5-flash-lite"; set("settings", s); } },
    profile: () => get("profile", null),
    // favoriler / geçmiş
    isFav: (id) => get("favs", []).includes(id),
    toggleFav: (id) => { let on; upd("favs", [], a => { on = !a.includes(id); return on ? [id, ...a] : a.filter(x => x !== id); }); return on; },
    addHistory: (item) => upd("history", [], a => [{ ...item, at: Date.now() }, ...a.filter(x => x.id !== item.id)].slice(0, 60)),
    setProgress: (id, t, d) => upd("progress", {}, o => { o[id] = { t, d, at: Date.now() }; return o; }),
    progress: (id) => get("progress", {})[id],
    addQuestion: (q) => upd("questions", [], a => [q, ...a].slice(0, 100)),
    // kullanım sayaçları (yönetici paneli maliyet takibi)
    track: (kind, n = 1) => upd("usage", {}, u => { const day = today(); u[day] = u[day] || {}; u[day][kind] = (u[day][kind] || 0) + n; return u; }),
    // video blobları
    saveVideo: (v) => idb("readwrite", st => st.put(v)),
    getVideo: (id) => idb("readonly", st => st.get(id)),
    allVideos: () => idb("readonly", st => st.getAll()).then(a => (a || []).sort((x, y) => y.createdAt - x.createdAt)),
    delVideo: (id) => idb("readwrite", st => st.delete(id)),
    getCover: (id) => idb("readonly", st => st.get(id), "covers"),
    saveCover: (id, blob) => idb("readwrite", st => st.put({ id, blob, at: Date.now() }), "covers"),
    coverIds: () => idb("readonly", st => st.getAllKeys(), "covers"),
    clearCovers: () => idb("readwrite", st => st.clear(), "covers"),
    // içerik onay durumu (yönetici)
    status: (topicId) => get("approvals", {})[topicId] || "taslak",
    setStatus: (topicId, s) => upd("approvals", {}, o => { o[topicId] = s; return o; })
  };
})();
