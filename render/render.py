#!/usr/bin/env python3
"""SİRÂC — sunucu tarafı 4K video render (GitHub Actions, FFmpeg).

Girdi klasörü (renders/<id>/):
  job.json   senaryo planı (sahne süreleri, kamera, altyazı satırları)
  s0.jpg …   sahne görselleri
  audio.wav  anlatım + müzik (uygulamada miksajı yapılmış tam ses)
Çıktı: H.264 / AAC MP4, 3840×2160 veya 2160×3840, 30 fps.
"""
import json, os, subprocess, sys, textwrap, tempfile

d, out = sys.argv[1], sys.argv[2]
J = json.load(open(os.path.join(d, "job.json"), encoding="utf-8"))
W, H, FPS = int(J["W"]), int(J["H"]), 30
U = min(W, H) / 720.0
PORTRAIT = H > W
ROOT = os.path.dirname(os.path.abspath(__file__))

def font(*cands):
    for c in cands:
        if c and os.path.exists(c):
            return c
    return "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

SANS = font("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")
SERIF = font(os.path.join(ROOT, "fonts", "Cinzel.ttf"), "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf")
ITAL = font(os.path.join(ROOT, "fonts", "Cormorant.ttf"), "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf", SERIF)
ICON = os.path.join(os.path.dirname(ROOT), "icon.png")

tmp = tempfile.mkdtemp(prefix="sirac-")
def run(cmd):
    print(">", " ".join(cmd[:6]), "…", flush=True)
    subprocess.run(cmd, check=True)

def tfile(text, name):
    p = os.path.join(tmp, name)
    with open(p, "w", encoding="utf-8") as f:
        f.write(text)
    return p

def esc_path(p):
    return p.replace("\\", "/").replace(":", "\\:").replace("'", "\\'")

ENC = ["-c:v", "libx264", "-preset", os.environ.get("X264_PRESET", "veryfast"), "-crf", "19",
       "-pix_fmt", "yuv420p", "-r", str(FPS), "-profile:v", "high", "-level", "5.2"]

CAM = {  # Z: yakınlaştırma (t/D ile), x/y: kırpma konumu
    "push":  ("1+0.15*t/{D}",  "(iw-ow)/2", "(ih-oh)/2"),
    "pull":  ("1.15-0.15*t/{D}", "(iw-ow)/2", "(ih-oh)/2"),
    "slow":  ("1.02+0.05*t/{D}", "(iw-ow)/2", "(ih-oh)/2"),
    "pan":   ("1.12", "(iw-ow)*(t/{D})", "(ih-oh)/2"),
    "rise":  ("1.12", "(iw-ow)/2", "(ih-oh)*(1-t/{D})"),
}
wrap_w = 24 if PORTRAIT else 44
clips = []

for i, s in enumerate(J["scenes"]):
    D = max(1.0, float(s["dur"]))
    z, x, y = CAM.get(s.get("cam", "push"), CAM["push"])
    z, x, y = z.format(D=D), x.format(D=D), y.format(D=D)
    img = os.path.join(d, s["img"])
    vf = [
        f"scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos",
        f"crop={W}:{H}",
        "unsharp=5:5:0.55:5:5:0",
        f"scale=w='trunc({W}*({z})/2)*2':h=-2:eval=frame:flags=bicubic",
        f"crop={W}:{H}:x='{x}':y='{y}'",
        "eq=contrast=1.06:saturation=1.08:gamma=0.98",
        "colorbalance=rs=0.03:bs=-0.03:rh=0.04:bh=-0.04",
        "vignette=angle=PI/5",
    ]
    # Açılış başlığı
    if i == 0:
        parts = J.get("title", "").split(" – ")
        tl = "\n".join(textwrap.wrap(parts[0], 16 if PORTRAIT else 26)) or " "
        a = "if(lt(t,1),t,if(gt(t,3.4),max(0,(4.2-t)/0.8),1))"
        vf.append(f"drawtext=fontfile='{esc_path(SANS)}':text='S İ R Â C   B E L G E S E L':fontsize={int(22*U)}:fontcolor=0xE6B85C:x=(w-text_w)/2:y=h*0.27:alpha='{a}':enable='lt(t,4.2)'")
        vf.append(f"drawtext=fontfile='{esc_path(SERIF)}':textfile='{esc_path(tfile(tl, 'title.txt'))}':fontsize={int((54 if PORTRAIT else 64)*U)}:fontcolor=0xFFE9B8:line_spacing={int(12*U)}:text_align=C:x=(w-text_w)/2:y=h*0.33:shadowcolor=black@0.6:shadowx={int(2*U)}:shadowy={int(2*U)}:alpha='{a}':enable='lt(t,4.2)'")
        if len(parts) > 1:
            st = "\n".join(textwrap.wrap(parts[1], 30 if PORTRAIT else 50))
            vf.append(f"drawtext=fontfile='{esc_path(ITAL)}':textfile='{esc_path(tfile(st, 'sub.txt'))}':fontsize={int(30*U)}:fontcolor=0xF1E6CF:x=(w-text_w)/2:y=h*0.49:alpha='{a}':enable='lt(t,4.2)'")
    # Altyazılar
    if J.get("subs", True):
        for k, c in enumerate(s.get("cues", [])):
            txt = "\n".join(textwrap.wrap(c["t"], wrap_w)) or " "
            fp = tfile(txt, f"c{i}_{k}.txt")
            yb = f"h-{int((300 if PORTRAIT else 90)*U)}-text_h"
            vf.append(f"drawtext=fontfile='{esc_path(SANS)}':textfile='{esc_path(fp)}':fontsize={int((38 if PORTRAIT else 34)*U)}:fontcolor=0xFFF8E6:line_spacing={int(10*U)}:text_align=C:box=1:boxcolor=black@0.55:boxborderw={int(14*U)}:x=(w-text_w)/2:y={yb}:enable='between(t,{c['a']:.3f},{c['b']:.3f})'")
    # Filigran
    vf.append(f"drawtext=fontfile='{esc_path(SERIF)}':text='SİRÂC':fontsize={int(22*U)}:fontcolor=0xE6B85C@0.75:x=w-text_w-{int(26*U)}:y={int(30*U)}")
    vf.append(f"fade=t=in:st=0:d=0.6,fade=t=out:st={D-0.6:.3f}:d=0.6")
    o = os.path.join(tmp, f"clip{i}.mp4")
    run(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-framerate", str(FPS), "-t", f"{D:.3f}", "-i", img,
         "-vf", ",".join(vf), "-t", f"{D:.3f}", *ENC, "-an", o])
    clips.append(o)

# Kapanış kartı
E = float(J.get("endCard", 4.5))
s_icon = int(170 * U)
fc = (f"[0:v]format=yuv420p[bg];[1:v]scale={s_icon}:{s_icon}[ic];[bg][ic]overlay=(W-w)/2:H*0.42-h-{int(20*U)},"
      f"drawtext=fontfile='{esc_path(SERIF)}':text='SİRÂC':fontsize={int(84*U)}:fontcolor=0xF3CF7F:x=(w-text_w)/2:y=h*0.42+{int(10*U)},"
      f"drawtext=fontfile='{esc_path(ITAL)}':text='Bilginin ışığı, hakikatin sesi.':fontsize={int(30*U)}:fontcolor=0xF1D79A:x=(w-text_w)/2:y=h*0.42+{int(110*U)},"
      f"fade=t=in:st=0:d=1.0,vignette=angle=PI/5[v]")
o = os.path.join(tmp, "end.mp4")
icon_in = ["-loop", "1", "-t", f"{E:.3f}", "-i", ICON] if os.path.exists(ICON) else ["-f", "lavfi", "-i", f"color=c=0x05070d:s=8x8:d={E:.3f}"]
run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"color=c=0x05070d:s={W}x{H}:d={E:.3f}:r={FPS}", *icon_in,
     "-filter_complex", fc, "-map", "[v]", "-t", f"{E:.3f}", *ENC, "-an", o])
clips.append(o)

# Birleştir + ses
lst = tfile("".join(f"file '{c}'\n" for c in clips), "list.txt")
silent = os.path.join(tmp, "video.mp4")
run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", silent])
audio = os.path.join(d, J.get("audio", "audio.wav"))
if os.path.exists(audio):
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", audio, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
         "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out])
else:
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-c", "copy", "-movflags", "+faststart", out])
print("OK", out, os.path.getsize(out) // 1048576, "MB")
