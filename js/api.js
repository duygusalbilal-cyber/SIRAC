/* SİRÂC — Dış servisler
   Gerçek ve anahtarsız: api.alquran.cloud (Kur'an Arapça + Diyanet meali), fawazahmed0/hadith-api (jsDelivr).
   Anahtar gerektiren: Gemini (kullanıcının kendi anahtarı, yalnız bu cihazda) veya SİRÂC Worker (sunucu tarafı anahtarlar:
   LLM + ElevenLabs + görsel üretim). Bağlı olmayan servis çalışıyormuş gibi gösterilmez. */

const SURAHS = ["Fâtiha","Bakara","Âl-i İmrân","Nisâ","Mâide","En'âm","A'râf","Enfâl","Tevbe","Yûnus","Hûd","Yûsuf","Ra'd","İbrâhîm","Hicr","Nahl","İsrâ","Kehf","Meryem","Tâhâ","Enbiyâ","Hac","Mü'minûn","Nûr","Furkân","Şuarâ","Neml","Kasas","Ankebût","Rûm","Lokmân","Secde","Ahzâb","Sebe'","Fâtır","Yâsîn","Sâffât","Sâd","Zümer","Mü'min","Fussilet","Şûrâ","Zuhruf","Duhân","Câsiye","Ahkâf","Muhammed","Fetih","Hucurât","Kâf","Zâriyât","Tûr","Necm","Kamer","Rahmân","Vâkıa","Hadîd","Mücâdele","Haşr","Mümtehine","Saf","Cuma","Münâfikûn","Teğâbün","Talâk","Tahrîm","Mülk","Kalem","Hâkka","Meâric","Nûh","Cin","Müzzemmil","Müddessir","Kıyâmet","İnsân","Mürselât","Nebe'","Nâziât","Abese","Tekvîr","İnfitâr","Mutaffifîn","İnşikâk","Bürûc","Târık","A'lâ","Gâşiye","Fecr","Beled","Şems","Leyl","Duhâ","İnşirâh","Tîn","Alak","Kadir","Beyyine","Zilzâl","Âdiyât","Kâria","Tekâsür","Asr","Hümeze","Fîl","Kureyş","Mâûn","Kevser","Kâfirûn","Nasr","Tebbet","İhlâs","Felak","Nâs"];

/* Günün ayeti için seçilmiş, bağlamı tek başına anlaşılır ayetler */
const DAILY_AYAT = ["2:186","2:286","3:139","3:173","3:190","9:40","13:28","14:7","16:97","17:23","17:80","18:10","20:25-28","21:87","24:35","25:63","28:24","29:69","31:17","33:41-42","39:10","39:53","40:60","41:30","42:36","49:10","49:13","55:13","57:4","58:11","65:2-3","67:2","93:3-5","94:5-6","103:1-3","112:1-4","2:152","2:153","2:255","3:8","7:56","8:46","11:88","12:87","16:90","16:128","20:114","23:115","35:28","50:16"];

const API = (() => {
  const cacheGet = (k) => Store.get("c." + k, null);
  const cacheSet = (k, v) => Store.set("c." + k, v);
  async function j(url, opt) {
    const r = await fetch(url, opt);
    if (!r.ok) { let t = ""; try { t = await r.text(); } catch {} throw new Error(`HTTP ${r.status} ${t.slice(0, 3000)}`); }
    return r.json();
  }

  /* ---------- KUR'AN ---------- */
  function parseRef(ref) { const [s, a] = ref.split(":"); const [a1, a2] = a.split("-").map(Number); return { s: +s, a1, a2: a2 || a1 }; }
  function refLabel(ref) { const p = parseRef(ref); return `${SURAHS[p.s - 1]} Suresi ${p.s}:${p.a1}${p.a2 !== p.a1 ? "-" + p.a2 : ""}`; }
  async function ayat(ref, max = 14) {
    const ck = "ay2." + ref + "." + max; const c = cacheGet(ck); if (c) return c;
    const p = parseRef(ref); const lim = Math.min(p.a2 - p.a1 + 1, max);
    const q = `?offset=${p.a1 - 1}&limit=${lim}`;
    const [ar, tr] = await Promise.all([
      j(`https://api.alquran.cloud/v1/surah/${p.s}/quran-uthmani${q}`),
      j(`https://api.alquran.cloud/v1/surah/${p.s}/tr.diyanet${q}`)
    ]);
    const out = ar.data.ayahs.map((x, i) => ({ s: p.s, n: x.numberInSurah, g: x.number, ar: x.text, tr: tr.data.ayahs[i]?.text || "" }));
    const res = { ref, label: refLabel(ref), surah: SURAHS[p.s - 1], truncated: (p.a2 - p.a1 + 1) > lim, items: out };
    cacheSet(ck, res); return res;
  }
  async function searchQuran(q) {
    const kw = q.trim().split(/\s+/).sort((a, b) => b.length - a.length)[0];
    if (!kw || kw.length < 3) return [];
    try {
      const r = await j(`https://api.alquran.cloud/v1/search/${encodeURIComponent(kw.toLocaleLowerCase("tr"))}/all/tr.diyanet`);
      return (r.data?.matches || []).slice(0, 12).map(m => ({ s: m.surah.number, n: m.numberInSurah, tr: m.text, label: `${SURAHS[m.surah.number - 1]} ${m.surah.number}:${m.numberInSurah}` }));
    } catch (e) { return []; }
  }

  /* Ayet tilaveti (Mişari Raşid el-Afâsî, alquran.cloud ses CDN'i); g = ayetin Kur'an genelindeki sırası */
  const recitation = (g) => `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${g}.mp3`;
  // Eski sürüm önbelleği (ayet numarası içermiyordu) bir kez temizlenir
  try { if (!Store.get("migr.ay2", false)) { Object.keys(localStorage).filter(k => k.startsWith("sirac.v1.c.ay.")).forEach(k => localStorage.removeItem(k)); Store.set("migr.ay2", true); } } catch { }

  /* ---------- HADİS (Sahîh-i Buhârî, Türkçe) ---------- */
  async function hadith(n) {
    const ck = "hd." + n; const c = cacheGet(ck); if (c) return c;
    // jsDelivr bazı ağlarda/DNS filtrelerinde engelli olabiliyor: sırayla yedek adresleri dene
    const urls = [`https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/tur-bukhari/${n}.min.json`, `https://fastly.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/tur-bukhari/${n}.min.json`, `https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/tur-bukhari/${n}.json`];
    let r, last; for (const u of urls) { try { r = await j(u); break; } catch (e) { last = e; } } if (!r) throw last;
    const h = (r.hadiths || [])[0];
    if (!h || !h.text || h.text.length < 25) throw new Error("boş");
    const out = { n: h.hadithnumber || n, text: h.text, book: "Sahîh-i Buhârî", grade: "Sahih", ref: h.reference ? `Kitap ${h.reference.book}, Hadis ${h.reference.hadith}` : "" };
    cacheSet(ck, out); return out;
  }

  function daySeed(off = 0) { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5)) + off; }

  async function dailyAyah() { const ref = DAILY_AYAT[daySeed() % DAILY_AYAT.length]; return ayat(ref); }
  async function dailyHadith() {
    let seed = daySeed();
    for (let i = 0; i < 4; i++) { const n = 1 + ((seed * 7919 + i * 131) % 7500); try { return await hadith(n); } catch {} }
    throw new Error("Hadis servisine ulaşılamadı");
  }

  /* ---------- YAPAY ZEKÂ ---------- */
  const SYSTEM = `Sen SİRÂC'ın araştırma motoru SİRÂC AI'sın. Türkçe, saygılı, sıcak ve derinlikli cevap verirsin.
KESİN KURALLAR:
- Kur'an'dan alıntı yaptığında sure adı ve ayet numarasını ver; ayet metnini uydurma, emin değilsen yalnız numarayı ver.
- Hadis aktarırken kitap adını (Buhârî, Müslim vb.) ve biliyorsan bab/numarasını ver; sıhhat durumunu (sahih, hasen, zayıf, mevzû) açıkça belirt. Zayıf veya uydurma rivayeti sahih gibi sunma. Numaradan emin değilsen numara yazma.
- Gayb konularında (ahiret, kıyamet, cin, melek) Kur'an ve sahih hadisin bildirdiğinin ötesine geçme; doğrulanmamış ayrıntı üretme.
- Alimler veya mezhepler arasında ihtilaf varsa görüşleri adil biçimde karşılaştır.
- Kesin olmayan konularda kesin hüküm verme. Fıkhi/fetva niteliğindeki sorularda Diyanet İşleri Başkanlığı veya yetkin bir alime danışılması gerektiğini açıkça belirt.
- Acı çeken insanların acısını küçümseme, mağduru suçlama. Gerektiğinde profesyonel destek önermekten çekinme.
- Kaynakları sonunda "Kaynaklar" başlığıyla listele.
Biçim: Markdown; kısa paragraflar, gerektiğinde başlıklar.`;
  const MODES = {
    kisa: "Cevabı en fazla 120 kelimeyle, özlü ver. En az bir Kur'an referansı ekle.",
    ayrintili: "Cevabı 350-600 kelime arasında, başlıklarla ver: Kısa Cevap, Kur'an'da, Hadislerde, Alimlerin Açıklamaları, Farklı Görüşler, Çıkarılacak Ders, Kaynaklar.",
    akademik: "Akademik bir üslupla, terimleri açıklayarak, tefsir ve hadis literatürüne (İbn Kesîr, Taberî, Kurtubî, Buhârî, Müslim, TDV İslâm Ansiklopedisi) atıflarla 500-800 kelimelik bir açıklama yaz. İhtilafları ve rivayetlerin sıhhat durumunu ayrıca belirt."
  };
  function aiReady() { const s = Store.settings(); return (s.aiProvider === "gemini" && s.geminiKey) || (s.aiProvider === "worker" && s.workerUrl); }
  function workerReady() { const s = Store.settings(); return !!(s.aiProvider === "worker" && s.workerUrl); }

  async function llm({ system, prompt, search = false, json = false }) {
    const s = Store.settings();
    Store.track("ai_calls"); Store.track("ai_chars", (system + prompt).length);
    if (s.aiProvider === "worker" && s.workerUrl) {
      const r = await j(s.workerUrl.replace(/\/$/, "") + "/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ system, prompt, search, json }) });
      return { text: r.text || "", sources: r.sources || [] };
    }
    if (s.aiProvider === "gemini" && s.geminiKey) {
      const body = { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: json ? 0.6 : 0.4 } };
      if (search && !(s.noSearchUntil > Date.now())) body.tools = [{ google_search: {} }];
      if (json && !search) body.generationConfig.responseMimeType = "application/json";
      // Anahtar başlıkta gönderilir (x-goog-api-key): hem eski AIza… hem yeni AQ.… anahtarlarla çalışır
      const authH = (bearer) => bearer ? { "Authorization": "Bearer " + s.geminiKey } : { "x-goog-api-key": s.geminiKey };
      const call = async (model) => {
        const u = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
        try { return await j(u, { method: "POST", headers: { "Content-Type": "application/json", ...authH(false) }, body: JSON.stringify(body) }); }
        catch (e) { if (/^AQ\./.test(s.geminiKey) && /HTTP 401|ACCESS_TOKEN_TYPE|UNAUTHENTICATED/i.test(e.message)) return j(u, { method: "POST", headers: { "Content-Type": "application/json", ...authH(true) }, body: JSON.stringify(body) }); throw e; }
      };
      let r;
      try { r = await call(s.geminiModel || "gemini-3.5-flash-lite"); }
      catch (err) { let e = err;
        if (/HTTP 429/.test(e.message)) {
          // 1) Web araması (Google Search) ücretsiz katmanda kotasız olabilir: aramasız tekrar dene
          if (body.tools) { delete body.tools; try { r = await call(s.geminiModel || "gemini-3.5-flash-lite"); r._noSearch = true; Store.saveSettings({ ...Store.settings(), noSearchUntil: Date.now() + 6 * 3600e3 }); } catch (e2) { e = e2; } }
          // 2) Bu modelin ücretsiz kotası yoksa erişilebilir başka bir flash modeli dene
          if (!r) { try { const L = await j(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=200`, { headers: authH(false) }); const alts = (L.models || []).filter(m => (m.supportedGenerationMethods || []).includes("generateContent")).map(m => m.name.replace("models/", "")).filter(n => /^gemini-[\d.]+-flash/.test(n) && !/(image|tts|audio|live|exp)/.test(n) && n !== s.geminiModel); for (const m of alts.slice(0, 4)) { try { r = await call(m); Store.saveSettings({ ...Store.settings(), geminiModel: m }); break; } catch { } } } catch { } }
          if (!r) { const wait = (e.message.match(/retry in ([\d.]+)s/i) || [])[1]; throw new Error(/limit: ?0\b/.test(e.message) ? "Bu Google hesabının ücretsiz kotası bu model için 0 görünüyor. AI Studio'da 'Faturalandırmayı ayarla' gerekebilir ya da kota sıfırlanınca tekrar dene." : `Google ücretsiz kota sınırına ulaşıldı.${wait ? " Yaklaşık " + Math.ceil(wait) + " sn sonra" : " Biraz sonra"} tekrar dene.`); }
        }
        if (!r && /API key not valid|API_KEY_INVALID/i.test(e.message)) throw new Error("Google anahtarı geçersiz buldu. AI Studio'da anahtar satırındaki kopyala simgesiyle anahtarın tamamını kopyalayıp yeniden yapıştır.");
        if (/ACCESS_TOKEN_TYPE_UNSUPPORTED/i.test(e.message)) throw new Error("Google bu AQ. anahtar türünü bu hesap için REST erişiminde kabul etmiyor. AI Studio'da yeni anahtar oluşturmayı dene; olmazsa SİRÂC Worker kullanılmalı.");
        if (!r && !/HTTP (404|400)/.test(e.message)) throw e;
        if (!r) {
        // Model kapatıldıysa: hatadaki önerilen modeli ya da hesabın erişebildiği güncel bir flash modelini bul
        let next = (e.message.match(/models\/(gemini-[\w.-]+)/g) || []).map(x => x.replace("models/", "")).find(m => m !== s.geminiModel);
        if (!next) { try { const L = await j(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=200`, { headers: authH(false) }); const ok = (L.models || []).filter(m => (m.supportedGenerationMethods || []).includes("generateContent")).map(m => m.name.replace("models/", "")).filter(n => /^gemini-[\d.]+-flash/.test(n) && !/(image|tts|audio|live|preview|exp)/.test(n)); ok.sort((a, b) => parseFloat(b.slice(7)) - parseFloat(a.slice(7))); next = ok[0]; } catch { } }
        if (!next) throw e;
        r = await call(next); Store.saveSettings({ ...Store.settings(), geminiModel: next });
        }
      }
      const c = r.candidates?.[0];
      const text = (c?.content?.parts || []).map(p => p.text || "").join("");
      const sources = (c?.groundingMetadata?.groundingChunks || []).map(g => g.web).filter(Boolean).map(w => ({ title: w.title, url: w.uri }));
      if (!text) throw new Error(c?.finishReason ? "Model cevap vermedi: " + c.finishReason : "Boş cevap");
      return { text, sources };
    }
    throw new Error("Yapay zekâ servisi bağlı değil");
  }

  async function ask(question, mode, context) {
    const prompt = `${MODES[mode] || MODES.ayrintili}\n\nKullanıcının sorusu: ${question}\n\n${context ? "SİRÂC kütüphanesinden ve Kur'an aramasından ilgili bağlam (doğrulanmış metinler):\n" + context : ""}`;
    return llm({ system: SYSTEM, prompt, search: true });
  }

  const SCENE_IDS = ["gece","nur","firtina","ates","col","deniz","magara","magara-ic","dag","sehir","saray","mescid","bahce","kitap","safak"];
  async function script({ title, context, seconds = 90 }) {
    const n = Math.max(5, Math.min(9, Math.round(seconds / 13)));
    const prompt = `"${title}" konusu için ${seconds} saniyelik, Türkçe, sinematik bir belgesel video senaryosu yaz.
Kurallar: ${n} sahne. Her sahnede anlatıcı metni 20-34 kelime; derin, etkileyici, ölçülü bir belgesel dili. İlk sahne merak uyandırsın, son sahne ders ve etkileyici kapanış olsun.
Allah tasvir edilmez; peygamberlerin yüzü ve bedeni gösterilmez; insanlar yalnız uzak siluet olarak ima edilir. Kur'an'da bildirilmeyen isim, sayı, tarih uydurma. Ayet metni yazacaksan yalnız aşağıdaki bağlamdaki meali kullan.
Her sahne için "scene" alanını şu listeden seç: ${SCENE_IDS.join(", ")}. "cam" alanı: push, pull, pan, rise, slow. "visual": görsel üretim için İngilizce kısa sinematik betim (yüz yok).
Yalnızca şu JSON'u döndür: {"title":"...","scenes":[{"scene":"...","cam":"...","text":"...","visual":"..."}]}
Bağlam:\n${context}`;
    const r = await llm({ system: SYSTEM, prompt, json: true });
    let t = r.text.trim().replace(/^```(json)?/i, "").replace(/```$/, "").trim();
    const a = t.indexOf("{"), b = t.lastIndexOf("}");
    const o = JSON.parse(t.slice(a, b + 1));
    o.scenes = (o.scenes || []).filter(x => x.text).map(x => ({ scene: SCENE_IDS.includes(x.scene) ? x.scene : "nur", cam: x.cam || "push", text: String(x.text).trim(), visual: x.visual || "" }));
    if (!o.scenes.length) throw new Error("Senaryo boş döndü");
    return o;
  }

  /* ---------- SES (ElevenLabs — yalnız Worker üzerinden) ---------- */
  async function tts(text, style) {
    const s = Store.settings();
    if (!workerReady()) throw new Error("Worker bağlı değil");
    Store.track("tts_chars", text.length);
    const r = await fetch(s.workerUrl.replace(/\/$/, "") + "/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, style: style || s.voiceStyle, voice: s.elevenVoice || undefined }) });
    if (!r.ok) throw new Error("TTS HTTP " + r.status + " " + (await r.text()).slice(0, 160));
    return r.arrayBuffer();
  }
  /* ---------- GÖRSEL (Worker) ---------- */
  /* Sahne türüne göre gerçekçi görsel betimleri (yüz yok, peygamber/ilahi tasvir yok) */
  const SCENE_PROMPTS = {
    gece: "ancient Middle Eastern town under a vast starry night sky with a crescent moon, warm oil-lamp lit windows, distant desert mountains",
    nur: "divine-feeling golden light rays breaking through clouds over a quiet desert valley at dawn, volumetric god rays, dust in the air",
    firtina: "a huge ancient wooden ark on a stormy dark sea, towering waves, lightning, heavy rain, epic scale",
    ates: "a vast fire blazing in an ancient stone courtyard at night, embers rising, heat haze, ancient Mesopotamian architecture",
    col: "endless golden sand dunes of the Arabian desert at sunset, a small caravan of camels far in the distance as tiny silhouettes, long shadows",
    deniz: "the sea split into two towering walls of water with a dry seabed path between them, dramatic sky, epic scale, no people visible",
    magara: "a dark cave entrance in rugged rocky mountains at night, moonlight, low mist, a faint warm glow from inside",
    "magara-ic": "inside a quiet rocky cave, a shaft of soft light falling from the entrance, dust particles floating, ancient stillness",
    dag: "dramatic rocky mountain range at blue hour, mist in the valleys, crescent moon, epic wide landscape",
    sehir: "an ancient walled Roman-era city at dusk, stone buildings and columns, oil lamps, people only as tiny distant silhouettes",
    saray: "an opulent ancient palace treasury hall with gold coins and treasure chests, stone columns, warm torchlight",
    mescid: "a grand historic Ottoman-style mosque with domes and minarets at twilight, warm interior lights, peaceful sky",
    bahce: "a lush paradise-like garden with flowing streams, palm trees and fruit trees, soft golden light, serene",
    kitap: "an old illuminated manuscript book open on a wooden stand, glowing warm light, dark background, gold details, no readable text",
    safak: "sunrise over desert mountains, first golden light, mist in valleys, birds far in the sky"
  };
  const SAFE = "Ultra-realistic photograph, looks like a real photo taken on location with a full-frame camera and 35mm lens, natural light and real shadows, true-to-life colors, real materials and textures (stone, sand, fabric, wood), fine detail, subtle film grain, shallow depth of field. Not an illustration, not a painting, not CGI, not 3D render, not cartoon. Absolutely no visible human faces, no depiction of prophets, angels or God, no written text, no letters, no logos, no watermark.";
  function scenePrompt(s, aspect) { return `${s.visual || SCENE_PROMPTS[s.scene] || SCENE_PROMPTS.nur}. Mood: ${String(s.text || "").slice(0, 160)}. ${SAFE} ${aspect === "16:9" ? "Wide 16:9 landscape composition." : "Vertical 9:16 portrait composition."}`; }

  // En gerçekçi sonuç veren modeli öne al: yeni sürüm > Pro > Nano Banana > Flash; Lite ve kapanan 2.x en sona.
  const ver = n => { const m = n.match(/(\d+(?:\.\d+)?)/); return m ? parseFloat(m[1]) : 0; };
  const imgScore = n => (/^imagen/.test(n) ? -50 : 0) + ver(n) * 10 + (/pro/.test(n) ? 6 : 0) + (/nano-banana/.test(n) ? 7 : 0) - (/lite/.test(n) ? 8 : 0) - (/preview|exp/.test(n) ? 1 : 0) - (/^gemini-2\./.test(n) ? 30 : 0);
  const ttsScore = n => ver(n) * 10 + (/pro/.test(n) ? 3 : 0) - (/lite/.test(n) ? 5 : 0) - (/preview/.test(n) ? 1 : 0);
  let imgModels = null;
  async function geminiImageModels() {
    if (imgModels) return imgModels;
    const s = Store.settings(); const H = { "x-goog-api-key": s.geminiKey }; let names = [];
    try { let tok = ""; do { const L = await j(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=200${tok ? "&pageToken=" + tok : ""}`, { headers: H }); (L.models || []).forEach(m => names.push({ n: m.name.replace("models/", ""), g: m.supportedGenerationMethods || [] })); tok = L.nextPageToken || ""; } while (tok); } catch { }
    const gem = names.filter(x => /(gemini.*image|nano-banana)/.test(x.n) && x.g.includes("generateContent")).map(x => ({ n: x.n, kind: "gemini" }));
    const imagen = names.filter(x => /^imagen/.test(x.n) && x.g.includes("predict")).map(x => ({ n: x.n, kind: "imagen" }));
    const pref = Store.settings().imageModel;
    imgModels = [...gem, ...imagen].sort((a, b) => imgScore(b.n) - imgScore(a.n) || (b.n === pref) - (a.n === pref));
    return imgModels;
  }
  async function geminiImage(prompt, aspect) {
    const s = Store.settings(); const H = { "Content-Type": "application/json", "x-goog-api-key": s.geminiKey };
    const models = await geminiImageModels(); if (!models.length) throw new Error("Bu anahtarla görsel üretim modeli görünmüyor");
    let last;
    for (const m of models) {
      try {
        if (m.kind === "gemini") {
          const r = await j(`https://generativelanguage.googleapis.com/v1beta/models/${m.n}:generateContent`, { method: "POST", headers: H, body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseModalities: ["TEXT", "IMAGE"], imageConfig: { aspectRatio: aspect } } }) });
          const p = (r.candidates?.[0]?.content?.parts || []).find(x => x.inlineData || x.inline_data); const d = p?.inlineData || p?.inline_data;
          if (!d?.data) throw new Error("görsel dönmedi");
          Store.saveSettings({ ...Store.settings(), imageModel: m.n }); Store.track("images");
          return `data:${d.mimeType || d.mime_type || "image/png"};base64,${d.data}`;
        } else {
          const r = await j(`https://generativelanguage.googleapis.com/v1beta/models/${m.n}:predict`, { method: "POST", headers: H, body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1, aspectRatio: aspect } }) });
          const b = r.predictions?.[0]?.bytesBase64Encoded; if (!b) throw new Error("görsel dönmedi");
          Store.saveSettings({ ...Store.settings(), imageModel: m.n }); Store.track("images");
          return `data:${r.predictions[0].mimeType || "image/png"};base64,${b}`;
        }
      } catch (e) { last = e; if (/HTTP 401|API key/.test(e.message)) break; }
    }
    const msg = last?.message || "";
    const free0 = /limit: ?0\b|free_tier|FreeTier/i.test(msg) && /limit: ?0\b/.test(msg);
    const wait = (msg.match(/retry in ([\d.]+)s/i) || [])[1];
    throw new Error(/HTTP 429/.test(msg) ? (free0 ? "Görsel üretimi bu hesapta ücretsiz değil (Google ücretsiz görsel kotasını 0 veriyor) — faturalandırma gerekiyor" : `Görsel kotası dolu${wait ? ", " + Math.ceil(wait) + " sn sonra" : ", biraz sonra"} tekrar dene`) : "Görsel üretilemedi: " + msg.slice(0, 160));
  }
  /* ---------- Gemini ile doğal Türkçe seslendirme ---------- */
  const TTS_VOICES = { kalin: "Algenib", belgesel: "Charon", sakin: "Iapetus", duygusal: "Enceladus" };
  const TTS_STYLE = {
    kalin: "Kalın, tok, derin ve güven veren bir erkek belgesel anlatıcısı gibi; ağır tempoda, önemli kelimelerde doğal vurgu yaparak, cümle aralarında kısa duraklamalarla oku",
    belgesel: "Profesyonel bir belgesel anlatıcısı gibi; net, etkileyici ve ölçülü bir tonla oku",
    sakin: "Sakin, yumuşak ve huzur veren bir erkek sesiyle, yavaş tempoda oku",
    duygusal: "Duygulu ama ölçülü, içten bir erkek sesiyle, anlamlı duraklamalarla oku"
  };
  let ttsModels = null;
  async function geminiTTSModels() {
    if (ttsModels) return ttsModels;
    const s = Store.settings(); let names = [];
    try { let tok = ""; do { const L = await j(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=200${tok ? "&pageToken=" + tok : ""}`, { headers: { "x-goog-api-key": s.geminiKey } }); (L.models || []).forEach(m => { if (/tts/i.test(m.name) && (m.supportedGenerationMethods || []).includes("generateContent")) names.push(m.name.replace("models/", "")); }); tok = L.nextPageToken || ""; } while (tok); } catch { }
    const pref = s.ttsModel; names.sort((a, b) => ttsScore(b) - ttsScore(a) || (b === pref) - (a === pref));
    ttsModels = names; return names;
  }
  function pcmToWav(b64, rate = 24000) {
    const bin = atob(b64); const n = bin.length; const buf = new ArrayBuffer(44 + n); const v = new DataView(buf);
    const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n, true);
    const u8 = new Uint8Array(buf, 44); for (let i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
    return new Blob([buf], { type: "audio/wav" });
  }
  function ttsReady() { const s = Store.settings(); return workerReady() || !!(s.aiProvider === "gemini" && s.geminiKey); }
  async function geminiTTS(text, style = "kalin") {
    const s = Store.settings(); const models = await geminiTTSModels();
    if (!models.length) throw new Error("Bu anahtarla seslendirme modeli görünmüyor");
    const say = `${TTS_STYLE[style] || TTS_STYLE.kalin}. Doğal bir insan gibi, Türkçe telaffuzu düzgün, robotik olmadan, nefes ve duraklamalarla oku:\n${String(text).trim()}`;
    const body = { contents: [{ role: "user", parts: [{ text: say }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: TTS_VOICES[style] || TTS_VOICES.kalin } } } } };
    let last;
    for (const m of models.slice(0, 4)) {
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const r = await j(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": s.geminiKey }, body: JSON.stringify(body) });
          const p = (r.candidates?.[0]?.content?.parts || []).find(x => x.inlineData || x.inline_data); const d = p?.inlineData || p?.inline_data;
          if (!d?.data) throw new Error("ses dönmedi");
          const rate = +((d.mimeType || "").match(/rate=(\d+)/) || [])[1] || 24000;
          Store.saveSettings({ ...Store.settings(), ttsModel: m }); Store.track("tts_chars", text.length);
          return /wav|mpeg|mp3|ogg/.test(d.mimeType || "") ? new Blob([Uint8Array.from(atob(d.data), c => c.charCodeAt(0))], { type: d.mimeType }) : pcmToWav(d.data, rate);
        } catch (e) {
          last = e; const wait = +((e.message.match(/retry in ([\d.]+)s/i) || [])[1] || 0);
          if (/HTTP 429/.test(e.message) && !/limit: ?0\b/.test(e.message) && wait && wait < 65 && attempt < 2) { await new Promise(r => setTimeout(r, (wait + 1) * 1000)); continue; }
          break;
        }
      }
    }
    const msg = last?.message || "";
    throw new Error(/HTTP 429/.test(msg) ? (/limit: ?0\b/.test(msg) ? "Seslendirme için ücretsiz kota yok" : "Seslendirme kotası dolu, biraz sonra dene") : "Seslendirme başarısız: " + msg.slice(0, 120));
  }
  /* Ortak: metni ses dosyasına çevir (Worker varsa ElevenLabs, yoksa Gemini) */
  async function voice(text, style) { if (workerReady()) return new Blob([await tts(text, style)], { type: "audio/mpeg" }); return geminiTTS(text, style); }

  /* ---------- Pollinations.ai: ücretsiz FLUX görselleri ---------- */
  let lastPoll = 0;
  async function pollImage(prompt, aspect) {
    const s = Store.settings(); let key = (s.pollKey || "").trim();
    if (key && Store.get("pollKeyEmptyUntil", 0) > Date.now()) key = ""; // kredisi bitmiş anahtar: ücretsiz yola geç
    // FLUX boyutları 16'nın katı olmalı; büyük boyut başarısız olursa küçükle yeniden dene
    const sizes = aspect === "16:9" ? [[1920, 1088], [1344, 768]] : [[1088, 1920], [768, 1344]];
    const p = encodeURIComponent(prompt.slice(0, 900)); const seed = Math.floor(Math.random() * 1e9);
    const mk = (k, w, h) => k ? `https://gen.pollinations.ai/image/${p}?width=${w}&height=${h}&model=flux&nologo=true&seed=${seed}&key=${encodeURIComponent(k)}`
                              : `https://image.pollinations.ai/prompt/${p}?width=${w}&height=${h}&model=flux&nologo=true&seed=${seed}`;
    let lastErr;
    for (let i = 0; i < 4; i++) {
      const gap = key ? 2500 : 16000; const wait = lastPoll + gap - Date.now(); if (wait > 0) await new Promise(r => setTimeout(r, wait));
      lastPoll = Date.now();
      const [w, h] = sizes[i === 0 || (i === 1 && !key) ? 0 : 1];
      try {
        const r = await fetch(mk(key, w, h));
        if (key && (r.status === 402 || r.status === 401 || r.status === 403)) {
          // 402: anahtarın pollen bakiyesi bitti → 6 saat boyunca anahtarsız ücretsiz yolu kullan
          Store.set("pollKeyEmptyUntil", Date.now() + 6 * 3600e3); Store.set("pollKeyMsg", r.status === 402 ? "Pollinations anahtarının kredisi (pollen) bitti; ücretsiz anahtarsız moda geçildi." : "Pollinations anahtarı geçersiz; ücretsiz anahtarsız moda geçildi.");
          key = ""; lastErr = new Error("HTTP " + r.status); continue;
        }
        if (r.status === 429) { lastErr = new Error("HTTP 429"); await new Promise(res => setTimeout(res, 16000)); continue; }
        if (!r.ok) throw new Error("HTTP " + r.status);
        const b = await r.blob(); if (!/^image\//.test(b.type) || b.size < 5000) throw new Error("geçersiz görsel");
        Store.track("images"); lastPoll = Date.now();
        return URL.createObjectURL(b);
      } catch (e) { lastErr = e; if (/Failed to fetch|NetworkError|Load failed/i.test(e.message)) { lastPoll = 0; if (i >= 1 || navigator.onLine === false) break; } await new Promise(res => setTimeout(res, 2000)); }
    }
    throw new Error(/429/.test(lastErr?.message) ? "Pollinations yoğun, biraz sonra dene" : "Pollinations görseli alınamadı: " + (lastErr?.message || ""));
  }
  function imgProvider() { const s = Store.settings(); return s.imageProvider || "pollinations"; }
  function imageReady() { const s = Store.settings(); const p = imgProvider(); return p === "pollinations" || (p === "gemini" && (workerReady() || !!(s.aiProvider === "gemini" && s.geminiKey))); }

  async function image(prompt, aspect) {
    const s = Store.settings();
    if (imgProvider() === "pollinations") return pollImage(prompt, aspect);
    if (!workerReady()) return geminiImage(prompt, aspect);
    Store.track("images");
    const r = await j(s.workerUrl.replace(/\/$/, "") + "/image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt, aspect }) });
    if (!r.b64 && !r.url) throw new Error("Görsel dönmedi");
    return r.b64 ? "data:image/png;base64," + r.b64 : r.url;
  }
  async function workerHealth() {
    const s = Store.settings(); if (!s.workerUrl) return null;
    try { return await j(s.workerUrl.replace(/\/$/, "") + "/health"); } catch (e) { return { error: e.message }; }
  }

  /* Hesabın erişebildiği tüm Gemini modellerini tek tek dener */
  async function scanModels(onRow) {
    const s = Store.settings(); const H = { "x-goog-api-key": s.geminiKey };
    let names = [];
    try {
      let tok = "";
      do { const L = await j(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=200${tok ? "&pageToken=" + tok : ""}`, { headers: H }); (L.models || []).forEach(m => { if ((m.supportedGenerationMethods || []).includes("generateContent")) names.push(m.name.replace("models/", "")); }); tok = L.nextPageToken || ""; } while (tok);
    } catch (e) { throw new Error("Model listesi alınamadı: " + e.message.slice(0, 160)); }
    names = names.filter(n => /^gemini|^gemma/.test(n) && !/(image|tts|audio|live|embedding|aqa|robotics|computer-use)/.test(n));
    const rank = (n) => (/flash-lite/.test(n) ? 0 : /flash/.test(n) ? 1 : /^gemma/.test(n) ? 3 : 2) * 100 - (parseFloat(n.replace(/^\D+/, "")) || 0);
    names.sort((a, b) => rank(a) - rank(b));
    const out = [];
    for (const n of names) {
      onRow && onRow({ model: n, st: "run" });
      let row;
      try {
        const r = await j(`https://generativelanguage.googleapis.com/v1beta/models/${n}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", ...H }, body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Sadece 'tamam' yaz." }] }], generationConfig: { maxOutputTokens: 20 } }) });
        row = { model: n, st: "ok", note: ((r.candidates?.[0]?.content?.parts || [])[0]?.text || "cevap verdi").trim().slice(0, 30) };
      } catch (e) {
        const m = e.message; const code = (m.match(/HTTP (\d+)/) || [])[1];
        row = { model: n, st: "err", note: code === "429" ? (/limit: ?0\b/.test(m) ? "Ücretsiz kota yok (0)" : "Kota dolu") : code === "404" ? "Erişim yok / kapatılmış" : code === "403" ? "İzin yok" : code === "400" ? "Desteklenmiyor" : "Hata " + (code || "") };
      }
      out.push(row); onRow && onRow(row);
      await new Promise(r => setTimeout(r, 350));
    }
    return out;
  }

  /* ---------- GitHub: 4K sunucu render (Actions) ---------- */
  function ghRepo() {
    const s = Store.settings(); if (s.ghRepo && /^[\w.-]+\/[\w.-]+$/.test(s.ghRepo)) return s.ghRepo;
    const m = location.hostname.match(/^([\w-]+)\.github\.io$/); const seg = location.pathname.split("/").filter(Boolean)[0];
    return m && seg ? `${m[1]}/${seg}` : "duygusalbilal-cyber/SIRAC";
  }
  function ghReady() { return !!Store.settings().ghToken; }
  async function gh(path, opt = {}) {
    const r = await fetch(`https://api.github.com/repos/${ghRepo()}${path}`, { ...opt, headers: { "Accept": "application/vnd.github+json", "Authorization": "Bearer " + Store.settings().ghToken, "X-GitHub-Api-Version": "2022-11-28", ...(opt.body ? { "Content-Type": "application/json" } : {}), ...(opt.headers || {}) } });
    if (r.status === 404 && opt.allow404) return null;
    if (!r.ok) { let t = ""; try { t = (await r.json()).message || ""; } catch { } throw new Error(`GitHub ${r.status}${t ? ": " + t : ""}`); }
    return r.status === 204 ? {} : r.json();
  }
  async function ghCheck() {
    const r = await fetch(`https://api.github.com/repos/${ghRepo()}`, { headers: { "Accept": "application/vnd.github+json", "Authorization": "Bearer " + Store.settings().ghToken } });
    if (!r.ok) throw new Error(r.status === 401 ? "Anahtar geçersiz" : r.status === 404 ? "Depo bulunamadı ya da anahtarın bu depoya erişimi yok" : "GitHub " + r.status);
    const j2 = await r.json(); if (j2.permissions && !j2.permissions.push) throw new Error("Anahtarın bu depoya yazma izni yok (Contents: Read and write gerekli)");
    return j2;
  }
  async function b64(blob) { const buf = new Uint8Array(await blob.arrayBuffer()); let s = ""; const CH = 0x8000; for (let i = 0; i < buf.length; i += CH) s += String.fromCharCode.apply(null, buf.subarray(i, i + CH)); return btoa(s); }
  async function submitRender(id, files, onStep) {
    onStep && onStep("Depo hazırlanıyor");
    const main = await gh("/git/ref/heads/main"); const mainCommit = await gh(`/git/commits/${main.object.sha}`);
    let rb = await gh("/git/ref/heads/renders", { allow404: true });
    if (!rb) { await gh("/git/refs", { method: "POST", body: JSON.stringify({ ref: "refs/heads/renders", sha: main.object.sha }) }); rb = await gh("/git/ref/heads/renders"); }
    const tree = [];
    for (const [k, f] of files.entries()) { onStep && onStep(`Dosyalar yükleniyor ${k + 1}/${files.length}`); const bl = await gh("/git/blobs", { method: "POST", body: JSON.stringify({ content: await b64(f.blob), encoding: "base64" }) }); tree.push({ path: `renders/${id}/${f.name}`, mode: "100644", type: "blob", sha: bl.sha }); }
    onStep && onStep("Render başlatılıyor");
    const t = await gh("/git/trees", { method: "POST", body: JSON.stringify({ base_tree: mainCommit.tree.sha, tree }) });
    const c = await gh("/git/commits", { method: "POST", body: JSON.stringify({ message: `4K render: ${id}`, tree: t.sha, parents: [rb.object.sha] }) });
    await gh("/git/refs/heads/renders", { method: "PATCH", body: JSON.stringify({ sha: c.sha, force: true }) });
    return c.sha;
  }
  const pagesVideo = (id) => new URL(`videos/${id}.mp4`, location.href.split("#")[0]).href;
  async function pagesHas(id) { try { const r = await fetch(pagesVideo(id), { method: "HEAD", cache: "no-store" }); return r.ok; } catch { return false; } }
  async function renderStatus(id, sha) {
    const rel = await gh(`/releases/tags/render-${id}`, { allow404: true });
    if (rel && rel.assets?.length) {
      const a4 = rel.assets.find(x => /4K/i.test(x.name)) || rel.assets[0];
      if (await pagesHas(id)) return { state: "done", url: pagesVideo(id), url4k: a4.browser_download_url, size: a4.size };
      return { state: "publishing", url4k: a4.browser_download_url, size: a4.size };
    }
    const bad = await gh(`/releases/tags/render-${id}-hata`, { allow404: true }); if (bad) return { state: "failed" };
    const runs = await gh(`/actions/runs?branch=renders&per_page=20`, { allow404: true }).catch(() => null);
    const run = runs?.workflow_runs?.find(r => r.head_sha === sha);
    if (!run) return { state: "queued" };
    if (run.status === "completed") return run.conclusion === "success" ? { state: "publishing" } : { state: "failed", url: run.html_url };
    return { state: run.status === "in_progress" ? "running" : "queued", url: run.html_url };
  }

  async function caption(title, summary, refs) {
    const prompt = `Bir Instagram Reels videosu için Türkçe açıklama yaz. Konu: "${title}". Özet: ${summary}\nKaynak ayetler: ${refs.join(", ") || "-"}.
Kurallar: 1) İlk satır merak uyandıran tek cümle (emoji en fazla 1). 2) 2-3 kısa cümlede konunun özü; uydurma bilgi, hadis numarası veya rivayet ekleme, yalnız verilen özete dayan. 3) "📖 Kaynak:" satırında yalnız verilen ayet referansları. 4) Son satırda izleyiciye düşündüren kısa bir soru. Etiket (#) yazma. Toplam 450 karakteri geçme. Yalnız açıklama metnini döndür.`;
    const r = await llm({ system: SYSTEM, prompt }); return r.text.trim();
  }
  return { recitation, pagesVideo, pagesHas, caption, ghRepo, ghReady, ghCheck, submitRender, renderStatus, imgProvider, voice, ttsReady, geminiTTSModels, scanModels, scenePrompt, imageReady, geminiImageModels, ayat, refLabel, parseRef, searchQuran, hadith, dailyAyah, dailyHadith, daySeed, aiReady, workerReady, ask, script, tts, image, workerHealth, SCENE_IDS };
})();
