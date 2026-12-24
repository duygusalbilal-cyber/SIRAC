# SİRÂC yerel AI — geliştirme prototipi

İLM-İ ŞİFÂ üretimi bittikten sonra BASLAT.bat çalıştırılır. Yeni XTTS modeli indirilmez. Sunucu yalnız 127.0.0.1:8765 üzerinde dinler. `/health` sunucu durumunu, `/tts` WAV üretimini, `/ai` mevcut Ollama qwen3:8b modelini hedefler. Web araştırması istenirse açık hata verir; araştırma yapılmış gibi davranmaz.

Henüz SİRÂC arayüzüne bağlanmadı. Görsel motoru ve 4K testi tamamlanmadı. GitHub Pages tarayıcı yerel ağ izinleri ayrıca test edilmelidir. Sunucu aynı GitHub Pages origin altındaki diğer projelere de erişilebilir olduğundan yalnız güvenilir sayfalar açıkken çalıştırılmalı; internet veya LAN'a açılmamalıdır. XTTS lisansı yayın öncesi kontrol edilmelidir.
