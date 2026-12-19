/* SİRÂC Worker — Cloudflare Workers üzerinde çalışan sunucu katmanı.
   API anahtarları burada "secret" olarak durur, uygulama koduna (GitHub Pages) asla girmez.
   Uç noktalar:
     GET  /health              → hangi servislerin bağlı olduğunu döner
     POST /ai     {system,prompt,search,json}  → Gemini (Google Search ile web araştırması)
     POST /tts    {text,style,voice}           → ElevenLabs MP3
     POST /image  {prompt,aspect}              → OpenAI görsel üretimi (b64)
   Gizli değişkenler (wrangler secret put …):
     GEMINI_API_KEY, ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID (kalın erkek ses), OPENAI_API_KEY (isteğe bağlı)
   Ortam değişkenleri: ALLOWED_ORIGIN (ör. https://duygusalbilal-cyber.github.io), GEMINI_MODEL, DAILY_LIMIT */

const VOICE_STYLES = {
  kalin:    { stability: 0.55, similarity_boost: 0.8, style: 0.25, speed: 0.92 },
  sakin:    { stability: 0.75, similarity_boost: 0.8, style: 0.1,  speed: 0.88 },
  belgesel: { stability: 0.6,  similarity_boost: 0.85, style: 0.35, speed: 0.95 },
  duygusal: { stability: 0.4,  similarity_boost: 0.8, style: 0.6,  speed: 0.9 }
};

const hits = new Map(); // basit IP başına hız sınırı (instance başına)
function limited(ip, max = 30, winMs = 60_000) {
  const now = Date.now(); const a = (hits.get(ip) || []).filter(t => now - t < winMs); a.push(now); hits.set(ip, a); return a.length > max;
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGIN || "https://duygusalbilal-cyber.github.io").split(",").map(s => s.trim()).filter(Boolean);
    const okOrigin = allowed.includes("*") || allowed.includes(origin);
    const cors = { "Access-Control-Allow-Origin": okOrigin ? (origin || "*") : "null", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json; charset=utf-8" } });
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (!okOrigin) return json({ error: "origin not allowed" }, 403);
    const url = new URL(req.url);
    const ip = req.headers.get("CF-Connecting-IP") || "x";

    if (url.pathname === "/health") return json({ ok: true, ai: !!env.GEMINI_API_KEY, tts: !!(env.ELEVENLABS_API_KEY && env.ELEVENLABS_VOICE_ID), image: !!(env.OPENAI_API_KEY || env.AI) });
    if (req.method !== "POST") return json({ error: "not found" }, 404);
    if (limited(ip, url.pathname === "/ai" ? 20 : 60)) return json({ error: "Çok fazla istek, biraz bekleyin." }, 429);

    let body; try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }

    try {
      if (url.pathname === "/ai") {
        if (!env.GEMINI_API_KEY) return json({ error: "GEMINI_API_KEY tanımlı değil" }, 501);
        const { system = "", prompt = "", search = false, json: wantJson = false } = body;
        if (prompt.length > 20000) return json({ error: "istem çok uzun" }, 413);
        const g = { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: wantJson ? 0.6 : 0.4 } };
        if (search) g.tools = [{ google_search: {} }];
        if (wantJson && !search) g.generationConfig.responseMimeType = "application/json";
        const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY }, body: JSON.stringify(g) });
        const d = await r.json(); if (!r.ok) return json({ error: d.error?.message || "AI hatası" }, 502);
        const c = d.candidates?.[0];
        return json({ text: (c?.content?.parts || []).map(p => p.text || "").join(""), sources: (c?.groundingMetadata?.groundingChunks || []).map(x => x.web).filter(Boolean).map(w => ({ title: w.title, url: w.uri })) });
      }
      if (url.pathname === "/tts") {
        if (!env.ELEVENLABS_API_KEY) return json({ error: "ELEVENLABS_API_KEY tanımlı değil" }, 501);
        const text = String(body.text || "").slice(0, 1200); if (!text) return json({ error: "metin yok" }, 400);
        const voice = /^[A-Za-z0-9]{8,40}$/.test(String(body.voice || "")) ? body.voice : env.ELEVENLABS_VOICE_ID;
        if (!voice) return json({ error: "ELEVENLABS_VOICE_ID tanımlı değil" }, 501);
        const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, { method: "POST", headers: { "xi-api-key": env.ELEVENLABS_API_KEY, "Content-Type": "application/json", "Accept": "audio/mpeg" },
          body: JSON.stringify({ text, model_id: env.ELEVENLABS_MODEL || "eleven_multilingual_v2", language_code: "tr", voice_settings: VOICE_STYLES[body.style] || VOICE_STYLES.kalin }) });
        if (!r.ok) return json({ error: "ElevenLabs: " + (await r.text()).slice(0, 300) }, 502);
        return new Response(r.body, { headers: { ...cors, "Content-Type": "audio/mpeg" } });
      }
      if (url.pathname === "/image" && !env.OPENAI_API_KEY && env.AI) {
        // Cloudflare Workers AI — ücretsiz günlük kota ile FLUX.1 schnell
        const out = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt: String(body.prompt || "").slice(0, 2000), steps: 6 });
        return json({ b64: out.image });
      }
      if (url.pathname === "/image") {
        if (!env.OPENAI_API_KEY) return json({ error: "Görsel servisi tanımlı değil (AI binding veya OPENAI_API_KEY)" }, 501);
        const size = body.aspect === "16:9" ? "1536x1024" : "1024x1536";
        const r = await fetch("https://api.openai.com/v1/images/generations", { method: "POST", headers: { "Authorization": "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ model: env.IMAGE_MODEL || "gpt-image-1", prompt: String(body.prompt || "").slice(0, 2000), size, n: 1 }) });
        const d = await r.json(); if (!r.ok) return json({ error: d.error?.message || "görsel hatası" }, 502);
        return json({ b64: d.data?.[0]?.b64_json, url: d.data?.[0]?.url });
      }
    } catch (e) { return json({ error: String(e.message || e) }, 500); }
    return json({ error: "not found" }, 404);
  }
};
