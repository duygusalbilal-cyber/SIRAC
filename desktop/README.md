# SİRÂC Masaüstü (Windows)

`SIRAC.exe` SİRÂC'ı Edge (yoksa Chrome/Brave) uygulama modunda, adres çubuğu olmadan kendi penceresinde açar.
Tarayıcının varsayılan profili kullanıldığı için Edge'de girilen anahtarlar, hesap ve videolar aynen görünür.

- İndir: https://duygusalbilal-cyber.github.io/SIRAC/desktop/SIRAC.exe
- Belirli sayfa: `SIRAC.exe "#/studyo"`

Derleme (Linux/macOS/Windows, Go 1.21+):
```bash
x86_64-w64-mingw32-windres --preprocessor=cat -O coff -i sirac.rc -o rsrc_windows_amd64.syso
GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -trimpath -ldflags "-s -w -H windowsgui" -o SIRAC.exe .
```
