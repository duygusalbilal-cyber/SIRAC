# SİRÂC — Kurulum ve Durum

**Bilginin ışığı, hakikatin sesi.**

## Şu an gerçekten çalışanlar (anahtar gerekmez)
| Modül | Durum |
|---|---|
| Hareketli açılış, 192×192 ikon, PWA (ana ekrana eklenebilir) | ✅ |
| Ana sayfa, kategoriler (A–G, 110 konu), konu sayfaları | ✅ |
| Kur'an ayetleri (Arapça + Diyanet meali) — api.alquran.cloud | ✅ canlı |
| Ayet tilaveti (Mişari Raşid el-Afâsî) — tek ayet veya sırayla tümü | ✅ canlı |
| Günün ayeti / hadisi (Sahîh-i Buhârî, Türkçe) | ✅ canlı |
| Akıllı arama: kütüphane + Kur'an meali araması + video oluşturma | ✅ |
| Video motoru: senaryo → sahneler → müzik → altyazı → **gerçek MP4/WebM** | ✅ tarayıcıda |
| **Kendi sesinle anlatım** (sahne başına mikrofon kaydı veya ses dosyası, kalınlaştırma efekti) | ✅ |
| Video oynatıcı (hız, altyazı, ±10 sn, çift dokunuş, klavye kısayolları, kaldığın yerden devam, paylaş, indir) | ✅ |
| Hesap, favoriler, geçmiş, oynatma listeleri, bildirimler, içerik bildirme | ✅ cihaz içinde |
| Yönetici paneli (uzman onayı, yayın planı, şikâyet, maliyet takibi) | ✅ cihaz içinde |

## Anahtar gerektirenler
| Özellik | Gerekli | Nereye |
|---|---|---|
| SİRÂC AI soru-cevap + AI senaryo | Gemini API anahtarı | Worker secret `GEMINI_API_KEY` (veya kişisel kullanım: Ayarlar → kendi anahtarım) |
| Kalın erkek sesli anlatım | ElevenLabs anahtarı + ses ID | Worker secrets `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID` |
| AI ile üretilmiş sahne görselleri | OpenAI anahtarı (isteğe bağlı) | Worker secret `OPENAI_API_KEY` |
| Bulut hesabı, herkese açık yayın | Supabase projesi | `supabase/schema.sql` |

Anahtarlar **hiçbir zaman** GitHub'daki koda yazılmaz; Cloudflare Worker'da gizli tutulur.

## Worker kurulumu (5 dk)
```bash
cd worker
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put ELEVENLABS_API_KEY
npx wrangler secret put ELEVENLABS_VOICE_ID
npx wrangler deploy
```
Çıkan adresi uygulamada **Profil → Ayarlar → SİRÂC Worker** alanına yapıştır.

## Dürüst sınırlar
- **4K yok:** Tarayıcıda gerçek zamanlı kayıt en fazla 1080p. 4K için sunucuda FFmpeg render kuyruğu gerekir (Worker + kuyruk servisi; bir sonraki aşama).
- **Render süresi = video süresi:** 90 sn'lik video ≈ 90 sn'de üretilir; bu sürede uygulama açık kalmalı.
- **Model:** Varsayılan Gemini modeli `gemini-3.5-flash-lite`. Google bir modeli kapatırsa uygulama önerilen/erişilebilir güncel modele otomatik geçer.
- **Seslendirme olmadan:** Video müzik + gömülü altyazıyla üretilir. "Canlı önizleme" cihazın Türkçe sesiyle okur ama bu ses dosyaya gömülemez.
- **Görseller:** Varsayılan sahneler prosedürel (kod ile çizilen) sinematik sahnelerdir; gerçekçi 3D için görsel API'si gerekir.
- **İçerik onayı:** 110 konunun özetleri editör taslağıdır; yönetici panelinden uzman onayı verilene kadar "Taslak" etiketiyle gösterilir.
- **Hesaplar:** Supabase bağlanana kadar veriler yalnızca kullanılan cihazda durur.

## 4K video (GitHub Actions)
- Stüdyo → Kalite: **4K · sunucu**. Uygulama sahne görsellerini, miksajı yapılmış sesi ve senaryoyu `renders` dalına gönderir.
- `.github/workflows/render-4k.yml` FFmpeg ile 3840×2160 / 2160×3840 MP4 üretir (`render/render.py`) ve **Releases**'a `render-<id>` olarak yükler; uygulama bitince Videolarım'a ekler.
- Gerekli: Ayarlar'da yalnız bu depoya erişen *fine-grained* GitHub anahtarı (Contents: Read and write, Actions: Read-only).
- Not: Kaynak görseller yapay zekâdan ~1-2K gelir; 4K'ya lanczos + keskinleştirme ile büyütülür.
