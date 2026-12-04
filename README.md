# SİRÂC
**Bilginin ışığı, hakikatin sesi.**

Yapay zekâ destekli İslami bilgi, araştırma ve sinematik video platformu. Vanilla JS PWA — GitHub Pages'te çalışır.

- `index.html` — hareketli açılış + uygulama kabuğu
- `js/data.js` — 7 kategori, 110 konu (özet, ayet referansları, dersler, kaynaklar)
- `js/api.js` — Kur'an (alquran.cloud), hadis (hadith-api), SİRÂC AI, ElevenLabs, görsel
- `js/scenes.js` — prosedürel sinematik sahne motoru (15 sahne)
- `js/video.js` — video üretim hattı (Canvas + WebAudio + MediaRecorder → MP4/WebM)
- `js/app.js` — ekranlar: ana sayfa, kütüphane, arama, SİRÂC AI, stüdyo, oynatıcı, profil, yönetici
- `worker/` — API anahtarlarını gizli tutan Cloudflare Worker
- `supabase/schema.sql` — bulut veritabanı şeması

Kurulum ve durum: [KURULUM.md](KURULUM.md)
