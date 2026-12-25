# Yerel sahne üretimi

ComfyUI mevcut Windows kurulumunda 127.0.0.1:8188 adresinde çalışmalıdır. RealVisXL V5, Wan 2.2 TI2V 5B Q4_K_M, UMT5 ve Wan VAE mevcut olmalıdır. Yeni paket veya model indirilmez.

```powershell
python tools/local_ai_scene.py --image-prompt "Cinematic landscape, realistic sunlight" --motion-prompt "Slow camera movement, stable composition" --output assets/ai/scene-01
```

Çıktılar scene.png ve scene.mp4. Çıktı klasörü yeni olmalıdır. Video 33 kare, 24 fps. Üretim hatası varsa komut başarısız olur; tamamlanmamış sahne klasörü korunur. Bu araç henüz web arayüzüne bağlanmamıştır. Windows üzerinde uçtan uca doğrulanmamıştır. OpenGL veya Blender çağırmaz.
