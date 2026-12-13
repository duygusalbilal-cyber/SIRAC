/* SİRÂC — Video üretim motoru (tarayıcıda gerçek render)
   Akış: araştırma → kaynaklar → senaryo → sahneler → seslendirme → altyazı → birleştirme (Canvas + WebAudio + MediaRecorder) → kalite kontrol.
   Çıktı: cihaz destekliyorsa MP4 (iOS Safari), değilse WebM. Çözünürlük üst sınırı 1080p — tarayıcıda gerçek zamanlı 4K kayıt desteklenmiyor. */
const Producer = (() => {
  const STAGES = [
    ["research", "Konu araştırılıyor"], ["sources", "Kaynaklar inceleniyor"], ["script", "Senaryo hazırlanıyor"],
    ["visuals", "Sinematik sahneler oluşturuluyor"], ["voice", "Erkek seslendirme hazırlanıyor"], ["subs", "Altyazılar senkronize ediliyor"],
    ["render", "Video birleştiriliyor"], ["qc", "Son kalite kontrolü yapılıyor"]
  ];
  let job = null; const subs = new Set();
  const emit = () => subs.forEach(f => { try { f(job); } catch {} });
  const setStage = (k, st, note) => { const s = job.stages.find(x => x.k === k); s.st = st; if (note != null) s.note = note; emit(); };

  function pickMime() {
    const c = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1,mp4a", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
    if (!window.MediaRecorder) return null;
    return c.find(m => { try { return MediaRecorder.isTypeSupported(m); } catch { return false; } }) || "";
  }
  function dims(format, q) { if (q === "4k") return format === "16:9" ? [1920, 1080] : [1080, 1920]; const big = q === "1080"; return format === "16:9" ? (big ? [1920, 1080] : [1280, 720]) : (big ? [1080, 1920] : [720, 1280]); }
  // "Hz.", "s.a.v.", "vb." gibi kısaltmalar cümle sonu sayılmaz (altyazıda "Hz." ayrı satıra düşüp kayboluyordu)
  const ABBR = /^(hz|hzr|hazret|a\.s|s\.a\.v|s\.a|r\.a|r\.anh|k\.s|vb|vs|bkz|dr|prof|doç|m\.ö|m\.s|h|sav)\.$/i;
  function words(t) { return t.trim().split(/\s+/).length; }
  function chunks(text, maxW = 8) { const w = text.split(/\s+/); const out = []; let cur = []; for (const x of w) { cur.push(x); if (cur.length >= maxW || /[.!?…:;]$/.test(x) && !ABBR.test(x) && cur.length >= 4) { out.push(cur.join(" ")); cur = []; } } if (cur.length) out.push(cur.join(" ")); return out; }
  const fmt = (s) => { const h = String(Math.floor(s / 3600)).padStart(2, "0"), m = String(Math.floor(s % 3600 / 60)).padStart(2, "0"), sec = (s % 60).toFixed(3).padStart(6, "0"); return `${h}:${m}:${sec}`; };

  /* Senaryo şablonu (AI bağlı değilken): yalnız doğrulanmış kütüphane metninden kurulur, yeni bilgi üretmez */
  function templateScript(topic, ayahs) {
    const sents = splitSentences(topic.summary);
    const cats = CATEGORIES.find(c => c.topics.includes(topic)); const sc = topic.scene || cats?.scene || "nur";
    const scenes = [{ scene: sc === "nur" ? "gece" : sc, cam: "push", text: `${topic.title}. ${topic.sub}.` }];
    let buf = "";
    sents.forEach((s, i) => { buf += s.trim() + " "; if (words(buf) > 18 || i === sents.length - 1) { scenes.push({ scene: [sc, "nur", "kitap", sc][scenes.length % 4], cam: ["pan", "slow", "rise", "push"][scenes.length % 4], text: buf.trim() }); buf = ""; } });
    const a = ayahs.find(x => x.items?.length);
    if (a) { const it = a.items[0]; let tr = it.tr; if (words(tr) > 40) tr = tr.split(/\s+/).slice(0, 38).join(" ") + "…"; scenes.push({ scene: "kitap", cam: "slow", text: `Kur'an-ı Kerim'de şöyle buyrulur: ${tr} (${a.surah} ${it.s}:${it.n})` }); }
    if (topic.lessons?.length) scenes.push({ scene: "nur", cam: "rise", text: "Bu kıssadan bize kalan: " + topic.lessons.slice(0, 3).join(" ") });
    return { title: topic.title.toLocaleUpperCase("tr") + " – " + topic.sub, scenes: scenes.slice(0, 9) };
  }

  /* ---------- Açılış sorusu ---------- */
  function questionFor(topic, query) {
    if (query) { const q = query.trim(); return /[?]$/.test(q) ? q : q + "?"; }
    if (!topic) return "";
    const cat = (CATEGORIES.find(c => c.topics.some(t => t.id === topic.id)) || {}).id;
    const t = topic.title;
    if (/\?$/.test(t)) return t;
    return ({ peygamberler: `${t} kimdir, hayatında neler yaşadı?`, kissalar: `${t} kıssasında ne anlatılır, bize ne öğretir?`, sahabe: `${t} kimdir, onu örnek yapan neydi?`,
      tarih: `${t} nasıl gerçekleşti, neden önemli?`, ahiret: `${t} hakkında Kur'an ve sahih kaynaklar ne söyler?`, iman: `${t} nedir, hayatımızda ne ifade eder?` }[cat]) || `${t} hakkında neler biliyoruz?`;
  }
  function withQuestion(sc, question) {
    if (!question || !sc?.scenes || sc.scenes.some(s => s.isQ)) return sc;
    return { ...sc, scenes: [{ scene: "gece", cam: "push", isQ: true, question, text: `Sizden gelen soru: ${question} Hadi birlikte cevaplayalım ve açıklayalım.` }, ...sc.scenes] };
  }

  /* ---------- Müzik: WebAudio ile üretilen sinematik pad (Hicaz dizisi) ---------- */
  function music(ac, out, total) {
    const master = ac.createGain(); master.gain.value = 0; master.connect(out);
    const t0 = ac.currentTime + .05;
    master.gain.setValueAtTime(0, t0); master.gain.linearRampToValueAtTime(.32, t0 + 4); master.gain.setValueAtTime(.32, t0 + total - 4); master.gain.linearRampToValueAtTime(0, t0 + total);
    // basit yankı
    const conv = ac.createConvolver(); const len = ac.sampleRate * 3.5, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    conv.buffer = ir; const wet = ac.createGain(); wet.gain.value = .55; conv.connect(wet).connect(master);
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900; lp.Q.value = .7; lp.connect(master); lp.connect(conv);
    const nodes = [];
    [73.42, 110, 146.83, 174.61].forEach((f, i) => { // D2 A2 D3 F3 drone
      ["sawtooth", "triangle"].forEach((type, k) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = f * (k ? 1.003 : .997); const g = ac.createGain(); g.gain.value = (k ? .05 : .03) / (i + 1); o.connect(g).connect(lp); o.start(t0); o.stop(t0 + total + .2); nodes.push(o); });
    });
    const lfo = ac.createOscillator(); lfo.frequency.value = .05; const lg = ac.createGain(); lg.gain.value = 350; lfo.connect(lg).connect(lp.frequency); lfo.start(t0); lfo.stop(t0 + total);
    const hijaz = [293.66, 311.13, 369.99, 392, 440, 466.16, 523.25, 587.33];
    let tt = t0 + 3;
    while (tt < t0 + total - 3) { const f = hijaz[Math.floor(Math.random() * hijaz.length)]; const o = ac.createOscillator(); o.type = "sine"; o.frequency.value = f; const g = ac.createGain(); g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(.06, tt + .08); g.gain.exponentialRampToValueAtTime(.0005, tt + 3.2); o.connect(g); g.connect(conv); g.connect(master); o.start(tt); o.stop(tt + 3.3); tt += 1.6 + Math.random() * 2.6; }
    return master;
  }
  function boom(ac, out, at) { const o = ac.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(90, at); o.frequency.exponentialRampToValueAtTime(32, at + 1.4); const g = ac.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.35, at + .03); g.gain.exponentialRampToValueAtTime(.001, at + 1.8); o.connect(g).connect(out); o.start(at); o.stop(at + 1.9); }

  /* ---------- Bir kareyi çiz (render + canlı önizleme ortak) ---------- */
  let logoImg = null; const loadLogo = () => new Promise(r => { if (logoImg) return r(logoImg); const i = new Image(); i.onload = () => { logoImg = i; r(i); }; i.onerror = () => r(null); i.src = "icon.png"; });
  function wrap(x, text, maxW) { const w = text.split(" "); const lines = []; let cur = ""; for (const t of w) { const test = cur ? cur + " " + t : t; if (x.measureText(test).width > maxW && cur) { lines.push(cur); cur = t; } else cur = test; } if (cur) lines.push(cur); return lines; }
  function frame(x, W, H, plan, T, opts = {}) {
    const { scenes, total, title, endCard } = plan; const U = Math.min(W, H) / 720;
    let i = scenes.findIndex(s => T < s.start + s.dur); if (i < 0) i = scenes.length;
    if (i >= scenes.length) { // kapanış kartı
      const p = Math.min(1, (T - (total - endCard)) / 1.2);
      Scenes.draw(x, W, H, "nur", T, .5, "slow", 3);
      x.fillStyle = `rgba(3,5,12,${.55 + .35 * p})`; x.fillRect(0, 0, W, H);
      x.save(); x.globalAlpha = p; x.textAlign = "center";
      if (logoImg) { const s = 170 * U; x.drawImage(logoImg, W / 2 - s / 2, H * .42 - s - 20 * U, s, s); }
      const g = x.createLinearGradient(W * .3, 0, W * .7, 0); g.addColorStop(0, "#c9973f"); g.addColorStop(.5, "#fff0c2"); g.addColorStop(1, "#c9973f");
      x.fillStyle = g; x.font = `700 ${84 * U}px Cinzel, serif`; x.fillText("SİRÂC", W / 2, H * .42 + 60 * U);
      x.fillStyle = "#f1d79a"; x.font = `italic 500 ${30 * U}px "Cormorant Garamond", Georgia, serif`; x.fillText("Bilginin ışığı, hakikatin sesi.", W / 2, H * .42 + 110 * U);
      x.restore(); return { scene: -1 };
    }
    const s = scenes[i]; const lt = T - s.start, p = Math.min(1, lt / s.dur);
    Scenes.draw(x, W, H, s.scene, lt + i * 3, p, s.cam, i, s.img || null);
    // sahne geçişi: kararma
    const fadeIn = Math.min(1, lt / .7), fadeOut = Math.min(1, (s.dur - lt) / .7); const a = 1 - Math.min(fadeIn, fadeOut);
    if (a > 0) { x.fillStyle = `rgba(0,0,0,${a})`; x.fillRect(0, 0, W, H); }
    // açılış başlığı
    if (s.isQ) { const q = Math.min(1, lt / .9, (s.dur - lt) / .6); x.save(); x.globalAlpha = Math.max(0, q); x.textAlign = "center";
      x.font = `700 ${(W < H ? 50 : 54) * U}px Cinzel, serif`; const ql = wrap(x, s.question || s.text, W * .8); const lh = (W < H ? 66 : 70) * U;
      const ph = 120 * U + ql.length * lh, py = H * (W < H ? .3 : .26), pw = W * .88;
      x.fillStyle = "rgba(5,7,13,.62)"; x.strokeStyle = "rgba(230,184,92,.75)"; x.lineWidth = 2 * U; const rx = W / 2 - pw / 2, r = 26 * U;
      x.beginPath(); x.moveTo(rx + r, py); x.arcTo(rx + pw, py, rx + pw, py + ph, r); x.arcTo(rx + pw, py + ph, rx, py + ph, r); x.arcTo(rx, py + ph, rx, py, r); x.arcTo(rx, py, rx + pw, py, r); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = "#e6b85c"; x.font = `800 ${24 * U}px Manrope, sans-serif`; x.fillText("❓  S İ Z D E N   G E L E N   S O R U", W / 2, py + 62 * U);
      x.fillStyle = "#fff2d6"; x.font = `700 ${(W < H ? 50 : 54) * U}px Cinzel, serif`; ql.forEach((l, k) => x.fillText(l, W / 2, py + 62 * U + (k + 1) * lh));
      x.restore(); }
    if (i === 0 && lt < 4.2 && !s.isQ) { const q = Math.min(1, lt / 1, (4.2 - lt) / .8); x.save(); x.globalAlpha = q; x.textAlign = "center"; x.fillStyle = "#e6b85c"; x.font = `700 ${22 * U}px Manrope, sans-serif`; x.fillText("S İ R Â C   B E L G E S E L", W / 2, H * .3); const parts = title.split(" – "); x.font = `700 ${(W < H ? 54 : 64) * U}px Cinzel, serif`; const g = x.createLinearGradient(0, H * .3, 0, H * .42); g.addColorStop(0, "#fff2c8"); g.addColorStop(1, "#d6a24a"); x.fillStyle = g; wrap(x, parts[0], W * .86).forEach((l, k) => x.fillText(l, W / 2, H * .38 + k * 62 * U)); if (parts[1]) { x.fillStyle = "#f1e6cf"; x.font = `italic 500 ${30 * U}px "Cormorant Garamond", serif`; wrap(x, parts[1], W * .8).forEach((l, k) => x.fillText(l, W / 2, H * .47 + k * 36 * U)); } x.restore(); }
    // altyazı
    if (opts.subs !== false) { const cue = s.cues.find(c => lt >= c.a && lt < c.b); if (cue) { x.save(); x.font = `700 ${(W < H ? 38 : 34) * U}px Manrope, sans-serif`; x.textAlign = "center"; const lines = wrap(x, cue.t, W * .84); const lh = 48 * U, by = H - (W < H ? 300 : 90) * U - (lines.length - 1) * lh; lines.forEach((l, k) => { const yy = by + k * lh; const tw = x.measureText(l).width; x.fillStyle = "rgba(0,0,0,.55)"; x.fillRect(W / 2 - tw / 2 - 14 * U, yy - 36 * U, tw + 28 * U, 48 * U); x.fillStyle = "#fff8e6"; x.fillText(l, W / 2, yy); }); x.restore(); } }
    // köşe filigran
    x.save(); x.globalAlpha = .75; x.fillStyle = "#e6b85c"; x.font = `700 ${22 * U}px Cinzel, serif`; x.textAlign = "right"; x.fillText("SİRÂC", W - 26 * U, 50 * U); x.restore();
    return { scene: i };
  }
  function plan(scenes, title, endCard = 4.5) {
    let t = 0; const out = scenes.map(s => { const d = s.audioDur ? s.audioDur + .9 : s.userDur ? s.userDur + .9 : Math.max(5, words(s.text) / 2.35 + 1.2); const ch = chunks(String(s.text || "").trim() || " "); const tot = ch.reduce((a, c) => a + c.length, 0) || 1; let acc = .35; const span = d - .8; const cues = ch.map(c => { const a = acc, b = acc + span * (c.length / tot); acc = b; return { a, b, t: c }; }); const o = { ...s, start: t, dur: d, cues }; t += d; return o; });
    return { scenes: out, total: t + endCard, endCard, title };
  }
  function vtt(pl) { let o = "WEBVTT\n\n"; let n = 1; pl.scenes.forEach(s => s.cues.forEach(c => { o += `${n++}\n${fmt(s.start + c.a)} --> ${fmt(s.start + c.b)}\n${c.t}\n\n`; })); return o; }

  /* ---------- Sahne varlıkları: bir kez üret, cihazda sakla, her yerde kullan ---------- */
  const Assets = {
    imgKey: (s, aspect) => `img:${Scenes.hash((s.visual || "") + "|" + s.scene + "|" + s.text)}:${aspect}`,
    voKey: (s, style) => `vo3:${Scenes.hash(s.text)}:${style}:${Store.settings().ttsModel || "x"}`,
    async image(s, aspect) {
      const k = this.imgKey(s, aspect); const c = await Store.getCover(k).catch(() => null);
      let blob = c?.blob;
      if (!blob) { const url = await API.image(API.scenePrompt(s, aspect), aspect); try { blob = await (await fetch(url)).blob(); } finally { if (/^blob:/.test(url)) URL.revokeObjectURL(url); } Store.saveCover(k, blob).catch(() => { }); }
      const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(blob); });
      return im;
    },
    async voice(s, style) {
      const k = this.voKey(s, style); const c = await Store.getCover(k).catch(() => null);
      if (c?.blob) return c.blob;
      const b = await API.voice(s.text, style); Store.saveCover(k, b).catch(() => { }); return b;
    },
    async duration(blob) { try { const a = new Audio(); a.preload = "metadata"; a.src = URL.createObjectURL(blob); const d = await new Promise(r => { a.onloadedmetadata = () => r(isFinite(a.duration) ? a.duration : 0); a.onerror = () => r(0); setTimeout(() => r(0), 4000); }); if (d) return d; } catch { } try { const ac = new (window.AudioContext || window.webkitAudioContext)(); const b = await ac.decodeAudioData(await blob.arrayBuffer()); ac.close?.(); return b.duration; } catch { return 0; } }
  };
  /* Önizleme için sahneleri hazırla: gerçekçi görsel + anlatıcı sesi (paralel) */
  async function prepare(scenes, { aspect = "16:9", style, onProgress, noVoice = false, ctl = null } = {}) {
    style = style || Store.settings().voiceStyle || "kalin";
    const out = scenes.map(s => ({ ...s })); let ni = 0, nv = 0, errs = [];
    const tot = out.length; const rep = () => onProgress && onProgress({ img: ni, voice: nv, total: tot, errs });
    const imgs = (async () => { if (!API.imageReady()) return; for (const s of out) { if (ctl?.skip) return; if (s.img) { ni++; continue; } try { s.img = await Assets.image(s, aspect); } catch (e) { errs.push("Görsel: " + e.message); if (/kota|faturalandırma|görünmüyor|alınamadı/.test(e.message)) break; } ni++; rep(); } })();
    const vos = (async () => { if (!API.ttsReady() || noVoice) return; for (const s of out) { if (ctl?.skip) return; if (s.userAudio) { nv++; continue; } try { s.userAudio = await Assets.voice(s, style); s.userDur = await Assets.duration(s.userAudio); s.aiVoice = true; } catch (e) { errs.push("Ses: " + e.message); if (/kota|görünmüyor/.test(e.message)) break; } nv++; rep(); } })();
    // "Beklemeden başlat": hazır olanlarla hemen dön (eksik sahneler kodla çizilir)
    const skipP = ctl ? new Promise(r => { ctl.go = () => { ctl.skip = true; r(); }; }) : null;
    rep(); await Promise.race([Promise.all([imgs, vos]), ...(skipP ? [skipP] : [])]); return { scenes: out.map(s => ({ ...s })), errs, skipped: !!ctl?.skip };
  }

  /* ---------- Ana üretim hattı ---------- */
  async function start(cfg) {
    if (job && job.status === "running") throw new Error("Zaten bir video üretiliyor");
    const st = Store.settings();
    job = { id: "v" + Date.now(), cfg, title: cfg.title, status: "running", stages: STAGES.map(([k, l]) => ({ k, l, st: "wait", note: "" })), error: null, progress: 0, result: null, startedAt: Date.now() };
    emit();
    let acRef = null; const closeAc = () => { try { if (acRef && acRef.state !== "closed") acRef.close().catch(() => { }); } catch { } };
    try {
      const topic = cfg.topic || null;
      // 1 araştırma
      setStage("research", "run");
      let context = cfg.context || ""; if (topic) context += `${topic.title} — ${topic.sub}\n${topic.summary}\nDersler: ${(topic.lessons || []).join(" ")}`;
      const lib = !topic && cfg.query ? findTopics(cfg.query).slice(0, 2) : [];
      lib.forEach(t => context += `\n${t.title}: ${t.summary}`);
      setStage("research", "done", topic ? "SİRÂC kütüphanesi" : (lib.length ? lib.length + " ilgili konu" : "Serbest konu"));
      // 2 kaynaklar (gerçek Kur'an metinleri)
      setStage("sources", "run");
      const refs = (cfg.scenesPreset?.ayat) || topic?.ayat || []; const ayahs = [];
      for (const r of refs.slice(0, 4)) { try { ayahs.push(await API.ayat(r, 6)); } catch (e) { } }
      if (!topic && cfg.query) { const qs = await API.searchQuran(cfg.query); qs.slice(0, 4).forEach(m => context += `\n[${m.label}] ${m.tr}`); }
      ayahs.forEach(a => a.items.forEach(it => context += `\n[${a.surah} ${it.s}:${it.n}] ${it.tr}`));
      setStage("sources", "done", ayahs.length ? `${ayahs.length} ayet grubu doğrulandı (Diyanet meali)` : (refs.length ? "Kur'an servisine ulaşılamadı" : "Ayet referansı yok"));
      // 3 senaryo
      setStage("script", "run");
      let sc;
      if (cfg.scenesPreset) { sc = { title: cfg.scenesPreset.title, scenes: cfg.scenesPreset.scenes.map(s => ({ ...s })) }; setStage("script", "done", "Editör senaryosu"); }
      else if (API.aiReady() && cfg.useAI !== false) { try { sc = await API.script({ title: cfg.title, context, seconds: cfg.seconds || 90 }); setStage("script", "done", "SİRÂC AI · " + sc.scenes.length + " sahne"); } catch (e) { if (!topic) throw e; sc = templateScript(topic, ayahs); setStage("script", "done", "AI hatası, kütüphane şablonu: " + e.message.slice(0, 60)); } }
      else if (topic) { sc = templateScript(topic, ayahs); setStage("script", "done", "Kütüphane şablonu (AI bağlı değil)"); }
      else throw new Error("Serbest konu için SİRÂC AI bağlantısı gerekir (Ayarlar)");
      if (cfg.editScenes) sc.scenes = cfg.editScenes;
      if (cfg.askIntro !== false) sc = withQuestion(sc, cfg.question || questionFor(topic, cfg.query));
      job.script = sc; job.title = sc.title || cfg.title;
      // 4 görseller
      setStage("visuals", "run");
      const [W, H] = dims(cfg.format, cfg.quality);
      if (API.imageReady() && cfg.aiImages) {
        let ok = 0, lastErr = "";
        for (const [i, s] of sc.scenes.entries()) {
          if (job.cancel) throw new Error("Kullanıcı iptal etti");
          setStage("visuals", "run", `Gerçekçi görsel ${i + 1}/${sc.scenes.length}`);
          try { if (!s.img) s.img = await Assets.image(s, cfg.format); ok++; }
          catch (e) { lastErr = e.message; if (/kota|faturalandırma|görünmüyor/.test(lastErr)) break; }
        }
        // Pollinations anahtarsız modda sık sık "yoğun" (429) döner: eksik kalan sahneleri bir kez daha dene
        const miss = sc.scenes.filter(s => !s.img);
        if (miss.length && ok && !/kota|faturalandırma|görünmüyor/.test(lastErr)) {
          for (const [k, s] of miss.entries()) {
            if (job.cancel) throw new Error("Kullanıcı iptal etti");
            setStage("visuals", "run", `Eksik görseller yeniden deneniyor ${k + 1}/${miss.length}`);
            try { s.img = await Assets.image(s, cfg.format); ok++; } catch (e) { lastErr = e.message; }
          }
        }
        setStage("visuals", "done", ok ? `${ok} gerçekçi AI görsel${sc.scenes.length - ok ? ", " + (sc.scenes.length - ok) + " prosedürel (" + lastErr.slice(0, 60) + ")" : ""}` : `AI görsel üretilemedi (${lastErr.slice(0, 70)}) — prosedürel sahneler`);
      } else setStage("visuals", "done", `${sc.scenes.length} prosedürel sinematik sahne`);
      // 5 ses
      setStage("voice", "run");
      const ac = acRef = cfg.ac || new (window.AudioContext || window.webkitAudioContext)();
      try { await ac.resume?.(); } catch { }
      let voiced = 0, own = 0;
      for (const [i, s] of sc.scenes.entries()) {
        if (!s.userAudio || s.aiVoice) { if (s.aiVoice) { delete s.userAudio; } continue; }
        setStage("voice", "run", `Kendi sesin ${i + 1}/${sc.scenes.length}`);
        try { const buf = await s.userAudio.arrayBuffer(); s.audio = await new Promise((res, rej) => { const p = ac.decodeAudioData(buf, res, rej); if (p && p.then) p.then(res, rej); }); s.own = true; s.rate = cfg.deepen ? .93 : 1; s.audioDur = s.audio.duration / s.rate; own++; } catch (e) { job.voiceErr = "Kayıt çözülemedi: " + e.message; }
      }
      if (!API.workerReady() && API.ttsReady() && cfg.aiVoice !== false) {
        let errMsg = "";
        for (const [i, s] of sc.scenes.entries()) {
          if (s.audio) continue; if (job.cancel) throw new Error("Kullanıcı iptal etti");
          setStage("voice", "run", `Yapay zekâ sesi ${i + 1}/${sc.scenes.length}`);
          try { const blob = await Assets.voice(s, cfg.voice); const buf = await blob.arrayBuffer(); s.audio = await new Promise((res, rej) => { const p = ac.decodeAudioData(buf, res, rej); if (p && p.then) p.then(res, rej); }); s.audioDur = s.audio.duration; voiced++; }
          catch (e) { errMsg = e.message; if (/kota|görünmüyor/.test(errMsg)) break; }
        }
        setStage("voice", (voiced || own) ? "done" : "skip", (voiced || own) ? [own ? `Kendi sesin · ${own}` : "", voiced ? `Gemini sesi · ${voiced}` : ""].filter(Boolean).join(" + ") + ` / ${sc.scenes.length} sahne` : "Seslendirme yapılamadı: " + errMsg.slice(0, 90));
      } else if (own && !API.workerReady()) setStage("voice", "done", `Kendi sesin · ${own}/${sc.scenes.length} sahne${cfg.deepen ? " · kalınlaştırıldı" : ""}`);
      if (API.workerReady()) {
        for (const [i, s] of sc.scenes.entries()) { if (s.audio) continue; setStage("voice", "run", `${i + 1}/${sc.scenes.length}`); try { const buf = await API.tts(s.text, cfg.voice); s.audio = await ac.decodeAudioData(buf.slice(0)); s.audioDur = s.audio.duration; voiced++; } catch (e) { job.voiceErr = e.message; } }
        setStage("voice", (voiced || own) ? "done" : "skip", (voiced || own) ? [own ? `Kendi sesin · ${own}` : "", voiced ? `ElevenLabs · ${voiced}` : ""].filter(Boolean).join(" + ") + ` / ${sc.scenes.length} sahne` : "Seslendirme başarısız: " + (job.voiceErr || "").slice(0, 80));
      } else if (!own && !voiced && !(API.ttsReady() && cfg.aiVoice !== false)) setStage("voice", "skip", "Seslendirme yok — video müzik ve altyazıyla üretilecek");
      // 6 altyazı
      setStage("subs", "run");
      await Promise.all([document.fonts?.load?.("700 40px Cinzel"), document.fonts?.load?.("700 30px Manrope"), document.fonts?.load?.("italic 500 30px 'Cormorant Garamond'"), loadLogo()].filter(Boolean)).catch(() => { });
      const pl = plan(sc.scenes, job.title); const vttText = vtt(pl);
      setStage("subs", "done", `${pl.scenes.reduce((a, s) => a + s.cues.length, 0)} altyazı satırı · ${Math.round(pl.total)} sn`);
      if (cfg.quality === "4k") return await serverRender(cfg, sc, pl, vttText, ayahs, topic, ac, own, voiced, W, H);
      // 7 render
      setStage("render", "run", "0%");
      const mime = pickMime(); if (mime === null) throw new Error("Bu tarayıcı video kaydını (MediaRecorder) desteklemiyor");
      const cv = document.createElement("canvas"); cv.width = W; cv.height = H; cv.style.cssText = "position:fixed;left:-99999px;top:0;width:2px;height:2px"; document.body.appendChild(cv);
      const x = cv.getContext("2d", { alpha: false });
      job.canvas = cv; emit();
      const dest = ac.createMediaStreamDestination(); const mix = ac.createGain(); mix.connect(dest); if (cfg.monitor) mix.connect(ac.destination);
      const mus = cfg.music !== false ? music(ac, mix, pl.total) : null;
      const t0 = ac.currentTime + .25;
      pl.scenes.forEach((s, i) => { if (s.audio) { const src = ac.createBufferSource(); src.buffer = s.audio; const g = ac.createGain(); g.gain.value = 1;
          if (s.own) { src.playbackRate.value = s.rate || 1; const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 70; const ls = ac.createBiquadFilter(); ls.type = "lowshelf"; ls.frequency.value = 200; ls.gain.value = cfg.deepen ? 7 : 3; const pk = ac.createBiquadFilter(); pk.type = "peaking"; pk.frequency.value = 3000; pk.gain.value = 2; const cp = ac.createDynamicsCompressor(); cp.threshold.value = -22; cp.ratio.value = 4; g.gain.value = 1.4; src.connect(hp).connect(ls).connect(pk).connect(cp).connect(g).connect(mix); } else src.connect(g).connect(mix);
          src.start(t0 + s.start + .35); if (mus) { mus.gain.setTargetAtTime(.12, t0 + s.start + .2, .3); mus.gain.setTargetAtTime(.3, t0 + s.start + .35 + (s.audioDur || s.audio.duration), .6); } } if (i > 0 && mus) boom(ac, mix, t0 + s.start); });
      const vs = cv.captureStream(30); const stream = new MediaStream([...vs.getVideoTracks(), ...dest.stream.getAudioTracks()]);
      const rec = new MediaRecorder(stream, { mimeType: mime || undefined, videoBitsPerSecond: cfg.quality === "1080" ? 9e6 : 5e6, audioBitsPerSecond: 160000 });
      const parts = []; rec.ondataavailable = e => e.data.size && parts.push(e.data);
      const stopped = new Promise(r => rec.onstop = r);
      frame(x, W, H, pl, 0, { subs: cfg.subs });
      let thumbUrl = "";
      rec.start(1000);
      await new Promise((res, rej) => {
        let last = 0, lastAc = ac.currentTime, stallAt = performance.now();
        const tick = () => {
          if (job.cancel) { rec.stop(); return rej(new Error("Kullanıcı iptal etti")); }
          // iOS ses motorunu askıya alırsa zaman ilerlemez ve render sonsuza dek bekler: önce uyandır, olmazsa açık hata ver
          if (ac.currentTime !== lastAc) { lastAc = ac.currentTime; stallAt = performance.now(); }
          else if (performance.now() - stallAt > 4000) { ac.resume?.().catch?.(() => { }); if (performance.now() - stallAt > 9000) { try { rec.stop(); } catch { } return rej(new Error("Ses motoru durdu (telefon kilitlendi ya da uygulama arka plana alındı). Ekranı açık tutup tekrar dene.")); } }
          const T = ac.currentTime - t0;
          if (T >= 0) frame(x, W, H, pl, Math.min(T, pl.total - .01), { subs: cfg.subs });
          if (!thumbUrl && T > 2.4) { try { const tc = document.createElement("canvas"); const tw = 480, th = Math.round(480 * H / W); tc.width = tw; tc.height = th; tc.getContext("2d").drawImage(cv, 0, 0, tw, th); thumbUrl = tc.toDataURL("image/jpeg", .78); } catch { } }
          const pct = Math.max(0, Math.min(100, T / pl.total * 100));
          if (pct - last >= 1) { last = pct; job.progress = pct; setStage("render", "run", `${Math.floor(pct)}% · ${Math.max(0, Math.round(T))}/${Math.round(pl.total)} sn`); }
          if (T >= pl.total) { setTimeout(() => rec.stop(), 300); return res(); }
          if (document.hidden) setTimeout(tick, 33); else requestAnimationFrame(tick);
        };
        tick();
      });
      await stopped; cv.remove(); job.canvas = null; closeAc();
      setStage("render", "done", "Gerçek zamanlı render tamamlandı");
      // 8 QC
      setStage("qc", "run");
      const realMime = (rec.mimeType || mime || "video/webm").split(";")[0];
      const blob = new Blob(parts, { type: realMime });
      if (!blob.size) throw new Error("Kayıt boş çıktı");
      const qcUrl = URL.createObjectURL(blob);
      const dur = await new Promise(r => { const v = document.createElement("video"); v.preload = "metadata"; v.muted = true; v.onloadedmetadata = () => r(isFinite(v.duration) ? v.duration : pl.total); v.onerror = () => r(0); v.src = qcUrl; setTimeout(() => r(pl.total), 4000); });
      URL.revokeObjectURL(qcUrl);
      if (!dur) throw new Error("Oluşan dosya okunamadı");
      const rec2 = { id: job.id, title: job.title, topicId: topic?.id || null, query: cfg.query || null, blob, mime: realMime, w: W, h: H, format: cfg.format, duration: pl.total, thumb: thumbUrl, vtt: vttText, script: sc.scenes.map(s => ({ scene: s.scene, cam: s.cam, text: s.text, isQ: s.isQ, question: s.question })), ayat: ayahs.map(a => a.ref), sources: topic?.sources || cfg.sources || ["kuran"], voice: own ? "Kendi sesin" + (voiced ? " + yapay zekâ sesi" : "") : voiced ? (API.workerReady() ? "ElevenLabs" : "Gemini sesi") : "Yok (müzik + altyazı)", createdAt: Date.now(), owner: Store.profile()?.name || "misafir", status: "taslak" };
      await Store.saveVideo(rec2); Store.track("videos"); Store.track("render_sec", Math.round(pl.total));
      setStage("qc", "done", `${(blob.size / 1048576).toFixed(1)} MB · ${realMime.includes("mp4") ? "MP4" : "WebM"} · ${W}×${H}`);
      job.status = "done"; job.result = rec2.id; emit();
      notify(`"${job.title}" videon hazır.`);
      return rec2.id;
    } catch (e) {
      job.status = "error"; job.error = e.message || String(e);
      const run = job.stages.find(s => s.st === "run"); if (run) { run.st = "err"; run.note = job.error; }
      if (job.canvas) { job.canvas.remove(); job.canvas = null; }
      closeAc(); emit(); throw e;
    }
  }
  /* ---------- 4K: girdileri hazırla ve GitHub'a gönder ---------- */
  function wav(buf) { const ch = buf.numberOfChannels, sr = buf.sampleRate, n = buf.length; const L = buf.getChannelData(0), R = ch > 1 ? buf.getChannelData(1) : L;
    const ab = new ArrayBuffer(44 + n * 2), v = new DataView(ab); const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const x = Math.max(-1, Math.min(1, (L[i] + R[i]) / 2)); v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true); } return new Blob([ab], { type: "audio/wav" }); }
  async function serverRender(cfg, sc, pl, vttText, ayahs, topic, ac, own, voiced, W, H) {
    if (!API.ghReady()) throw new Error("4K için Ayarlar'da GitHub anahtarı gerekli");
    setStage("render", "run", "Sahne görselleri hazırlanıyor");
    const files = [];
    for (const [i, s] of pl.scenes.entries()) {
      const c = document.createElement("canvas"); const x = c.getContext("2d");
      if (s.img) { const iw = s.img.naturalWidth || s.img.width, ih = s.img.naturalHeight || s.img.height; const sc2 = Math.max(W / iw, H / ih, 1); c.width = Math.max(W, Math.round(iw * Math.min(sc2, 1.5))); c.height = Math.round(c.width * H / W); const r = Math.max(c.width / iw, c.height / ih); x.drawImage(s.img, (c.width - iw * r) / 2, (c.height - ih * r) / 2, iw * r, ih * r); }
      else { c.width = W; c.height = H; Scenes.draw(x, W, H, s.scene, 2 + i * 3, .5, "slow", i); }
      files.push({ name: `s${i}.jpg`, blob: await new Promise(r => c.toBlob(r, "image/jpeg", .92)) });
    }
    setStage("render", "run", "Ses miksajı yapılıyor");
    const SR = 44100; const oac = new OfflineAudioContext(2, Math.ceil(pl.total * SR), SR);
    const mix = oac.createGain(); mix.connect(oac.destination);
    const mus = cfg.music !== false ? music(oac, mix, pl.total) : null; const t0 = 0;
    pl.scenes.forEach((s, i) => { if (s.audio) { const src = oac.createBufferSource(); src.buffer = s.audio; const g = oac.createGain();
        if (s.own) { src.playbackRate.value = s.rate || 1; const hp = oac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 70; const ls = oac.createBiquadFilter(); ls.type = "lowshelf"; ls.frequency.value = 200; ls.gain.value = cfg.deepen ? 7 : 3; const cp = oac.createDynamicsCompressor(); cp.threshold.value = -22; cp.ratio.value = 4; g.gain.value = 1.4; src.connect(hp).connect(ls).connect(cp).connect(g).connect(mix); } else src.connect(g).connect(mix);
        src.start(t0 + s.start + .35); if (mus) { mus.gain.setTargetAtTime(.12, t0 + s.start + .2, .3); mus.gain.setTargetAtTime(.3, t0 + s.start + .35 + (s.audioDur || s.audio.duration), .6); } }
      if (i > 0 && mus) boom(oac, mix, t0 + s.start); });
    const rendered = await oac.startRendering(); files.push({ name: "audio.wav", blob: wav(rendered) });
    // küçük resim
    let thumb = ""; try { const tc = document.createElement("canvas"); tc.width = 480; tc.height = Math.round(480 * H / W); await loadLogo(); frame(tc.getContext("2d"), tc.width, tc.height, pl, 2.4, { subs: false }); thumb = tc.toDataURL("image/jpeg", .8); } catch { }
    const [W4, H4] = cfg.format === "16:9" ? [3840, 2160] : [2160, 3840];
    const jobJson = { id: job.id, title: job.title, W: W4, H: H4, subs: cfg.subs !== false, endCard: pl.endCard, audio: "audio.wav", scenes: pl.scenes.map((s, i) => ({ img: `s${i}.jpg`, start: s.start, dur: s.dur, cam: s.cam, cues: s.cues, question: s.isQ ? (s.question || "") : undefined })) };
    files.push({ name: "job.json", blob: new Blob([JSON.stringify(jobJson)], { type: "application/json" }) });
    const sha = await API.submitRender(job.id, files, (m) => setStage("render", "run", m));
    try { if (ac.state !== "closed") ac.close().catch(() => { }); } catch { }
    setStage("render", "done", `GitHub'a gönderildi · ${(files.reduce((a, f) => a + f.blob.size, 0) / 1048576).toFixed(1)} MB`);
    Store.upd("renders", [], a => [{ id: job.id, sha, title: job.title, startedAt: Date.now(), state: "queued", w: W4, h: H4, format: cfg.format, duration: pl.total, thumb, vtt: vttText, script: sc.scenes.map(s => ({ scene: s.scene, cam: s.cam, text: s.text })), ayat: ayahs.map(a => a.ref), sources: topic?.sources || cfg.sources || ["kuran"], topicId: topic?.id || null, voice: own ? "Kendi sesin" : voiced ? "Yapay zekâ anlatıcı" : "Yok (müzik + altyazı)" }, ...a]);
    setStage("qc", "run", "GitHub sunucusunda 4K üretiliyor (genelde 5-15 dk)");
    job.status = "server"; job.renderId = job.id; emit();
    window.dispatchEvent(new Event("sirac:render"));
    return job.id;
  }
  function notify(msg) { Store.upd("notifs", [], a => [{ msg, at: Date.now(), read: false }, ...a].slice(0, 30)); try { if (document.hidden && "Notification" in window && Notification.permission === "granted") new Notification("SİRÂC", { body: msg, icon: "icon.png" }); } catch { } window.dispatchEvent(new Event("sirac:notif")); }

  /* ---------- Canlı önizleme (render etmeden; cihaz sesiyle okur) ---------- */
  function livePreview(canvas, scenes, title, { onEnd, speak = true } = {}) {
    const W = canvas.width, H = canvas.height, x = canvas.getContext("2d"); const pl = plan(scenes, title);
    let stop = false, t0 = performance.now(), spoken = -1, aud = null; loadLogo();
    const SS = window.speechSynthesis || null; let audUrl = null;
    const vs = SS?.getVoices?.() || []; const voice = vs.find(v => /tr/i.test(v.lang) && /male|erkek|cem|yelda|tolga/i.test(v.name)) || vs.find(v => /^tr/i.test(v.lang));
    const stopAud = () => { if (aud) { aud.pause(); aud = null; } if (audUrl) { URL.revokeObjectURL(audUrl); audUrl = null; } };
    const loop = () => { if (stop) return; const T = (performance.now() - t0) / 1000; const r = frame(x, W, H, pl, Math.min(T, pl.total - .01));
      if (r.scene !== spoken && r.scene >= 0 && pl.scenes[r.scene].userAudio) { spoken = r.scene; try { SS?.cancel(); } catch { } stopAud(); audUrl = URL.createObjectURL(pl.scenes[r.scene].userAudio); aud = new Audio(audUrl); aud.play().catch(() => { }); }
      if (speak && SS && r.scene !== spoken && r.scene >= 0) { spoken = r.scene; stopAud(); SS.cancel(); const u = new SpeechSynthesisUtterance(pl.scenes[r.scene].text); u.lang = "tr-TR"; if (voice) u.voice = voice; u.pitch = 1; u.rate = .95; SS.speak(u); }
      if (T >= pl.total) { stop = true; stopAud(); onEnd && onEnd(); return; } requestAnimationFrame(loop); };
    loop();
    return { stop: () => { stop = true; try { SS?.cancel(); } catch { } stopAud(); }, total: pl.total };
  }

  return { questionFor, withQuestion, notify, prepare, Assets, start, get job() { return job; }, on: (f) => { subs.add(f); return () => subs.delete(f); }, cancel: () => { if (job) job.cancel = true; }, clear: () => { if (job && job.status !== "running") { job = null; emit(); } }, livePreview, templateScript, plan, dims, pickMime, STAGES };
})();

function findTopics(q) {
  const n = (s) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[ıİ]/g, "i").replace(/[^a-z0-9ğüşöç ]/g, " ");
  const qq = n(q).split(/\s+/).filter(w => w.length > 1); if (!qq.length) return [];
  const res = [];
  CATEGORIES.forEach(c => c.topics.forEach(t => { const hay = n(t.title + " " + t.sub + " " + c.name); const body = n(t.summary); let s = 0; qq.forEach(w => { if (hay.includes(w)) s += 5; else if (body.includes(w)) s += 1; }); if (s) res.push({ ...t, cat: c, score: s, _ref: t }); }));
  return res.sort((a, b) => b.score - a.score);
}

/* Metni cümlelere böler; "Hz. Âdem", "s.a.v." gibi kısaltmalarda bölmez */
function splitSentences(text) {
  const parts = String(text || "").trim().split(/(?<=[.!?…])\s+/); const out = [];
  const abbr = /(^|\s)(Hz|Hzr|Hazret|a\.s|s\.a\.v|s\.a|r\.a|vb|vs|bkz|Dr|Prof|M\.Ö|M\.S)\.$/i;
  for (const p of parts) { if (out.length && abbr.test(out[out.length - 1])) out[out.length - 1] += " " + p; else if (p) out.push(p); }
  return out.length ? out : [String(text || "")];
}
