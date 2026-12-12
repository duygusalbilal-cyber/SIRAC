// SİRÂC Masaüstü — SİRÂC web uygulamasını kendi penceresinde (adres çubuğu olmadan) açar.
// Edge ya da Chrome'un "uygulama modu" kullanılır; tarayıcının varsayılan profili kullanıldığı için
// Edge'de girdiğin anahtarlar, hesap ve videolar bu pencerede de aynen görünür.
package main

import (
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
	"unsafe"
)

const appURL = "https://duygusalbilal-cyber.github.io/SIRAC/"

func exists(p string) bool { _, err := os.Stat(p); return err == nil }

func browsers() []string {
	pf := os.Getenv("ProgramFiles")
	pf86 := os.Getenv("ProgramFiles(x86)")
	local := os.Getenv("LOCALAPPDATA")
	return []string{
		filepath.Join(pf86, `Microsoft\Edge\Application\msedge.exe`),
		filepath.Join(pf, `Microsoft\Edge\Application\msedge.exe`),
		filepath.Join(local, `Microsoft\Edge\Application\msedge.exe`),
		filepath.Join(pf, `Google\Chrome\Application\chrome.exe`),
		filepath.Join(pf86, `Google\Chrome\Application\chrome.exe`),
		filepath.Join(local, `Google\Chrome\Application\chrome.exe`),
		filepath.Join(pf, `BraveSoftware\Brave-Browser\Application\brave.exe`),
		filepath.Join(local, `BraveSoftware\Brave-Browser\Application\brave.exe`),
	}
}

func messageBox(title, text string) {
	u := syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW")
	t, _ := syscall.UTF16PtrFromString(text)
	c, _ := syscall.UTF16PtrFromString(title)
	u.Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(c)), 0x40)
}

func main() {
	url := appURL
	if len(os.Args) > 1 && len(os.Args[1]) > 1 && os.Args[1][0] == '#' {
		url += os.Args[1] // ör. SIRAC.exe "#/studyo"
	}
	for _, b := range browsers() {
		if exists(b) {
			cmd := exec.Command(b, "--app="+url, "--window-size=1280,880", "--new-window")
			cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
			if cmd.Start() == nil {
				return
			}
		}
	}
	// Edge/Chrome bulunamazsa varsayılan tarayıcıda aç
	if exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start() != nil {
		messageBox("SİRÂC", "Tarayıcı bulunamadı. SİRÂC'ı şu adresten açabilirsin:\n"+url)
	}
}
