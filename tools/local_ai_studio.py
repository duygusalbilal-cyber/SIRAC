"""Local SIRAC studio: desktop GUI, no web server or extra dependencies."""
import sys, subprocess, threading, queue
from pathlib import Path
import tkinter as tk
from tkinter import ttk, filedialog, messagebox

ROOT=Path(__file__).resolve().parent
app=tk.Tk()
app.title("SİRÂC | Yerel AI Stüdyo")
app.geometry("820x620")
mode=tk.StringVar(value="Sahne")
fields={}
ttk.Label(app,text="SİRÂC — Yerel AI Stüdyo",font=("Segoe UI",20)).pack(pady=12)
ttk.Combobox(app,textvariable=mode,state="readonly",values=["Sahne","Görsel","Video","Seslendirme","Altyazı","UltraSharp","RIFE"]).pack(fill="x",padx=20)
frame=ttk.Frame(app,padding=20)
frame.pack(fill="x")
spec={"Sahne":["Görsel açıklaması","Hareket açıklaması","Yeni çıktı klasörü"],"Görsel":["Görsel açıklaması","PNG çıktı"],"Video":["PNG kaynak","Hareket açıklaması","MP4 çıktı"],"Seslendirme":["Metin","WAV çıktı","Chatterbox Python yolu"],"Altyazı":["Ses kaynağı","SRT çıktı","Whisper model klasörü","Whisper Python yolu"],"UltraSharp":["PNG kaynak","PNG çıktı"],"RIFE":["ComfyUI input video adı","MP4 çıktı","RIFE checkpoint adı"]}
def rebuild(*_):
    for w in frame.winfo_children(): w.destroy()
    fields.clear()
    for i,label in enumerate(spec[mode.get()]):
        ttk.Label(frame,text=label).grid(row=i,column=0,sticky="w",pady=5)
        var=tk.StringVar()
        fields[label]=var
        ttk.Entry(frame,textvariable=var,width=65).grid(row=i,column=1,sticky="ew",padx=8)
    frame.columnconfigure(1,weight=1)
mode.trace_add("write",rebuild)
rebuild()
events=queue.Queue()
log=tk.Text(app,height=14,wrap="word")
def start():
    m=mode.get()
    v=[x.get().strip() for x in fields.values()]
    if not all(v): messagebox.showerror("Eksik bilgi","Tüm alanları doldurun.");return
    py=sys.executable
    if m=="Sahne": args=["local_ai_scene.py","--image-prompt",v[0],"--motion-prompt",v[1],"--output",v[2]]
    elif m=="Görsel": args=["local_ai_asset.py",*v]
    elif m=="Video": args=["local_ai_video.py",*v]
    elif m=="Seslendirme": py=v[2];args=["local_ai_audio.py","speak",v[0],v[1]]
    elif m=="Altyazı": py=v[3];args=["local_ai_audio.py","transcribe",v[0],v[1],"--model-dir",v[2]]
    elif m=="UltraSharp": args=["local_ai_enhance.py",*v]
    else: args=["local_ai_rife.py",v[0],v[1],"--checkpoint",v[2]]
    button.config(state="disabled")
    def worker():
        try:
            proc=subprocess.Popen([py,"-u",str(ROOT/args[0]),*args[1:]],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,errors="replace")
            for line in proc.stdout: events.put(("log",line))
            events.put(("log",f"Exit code: {proc.wait()}\n"))
        except Exception as e: events.put(("log",str(e)+"\n"))
        finally: events.put(("done",""))
    threading.Thread(target=worker,daemon=True).start()
def poll():
    while not events.empty():
        kind,value=events.get()
        if kind=="done": button.config(state="normal")
        else: log.insert("end",value);log.see("end")
    app.after(150,poll)
button=ttk.Button(app,text="Üretimi başlat",command=start)
button.pack(pady=8)
log.pack(fill="both",expand=True,padx=20,pady=10)
poll()
app.mainloop()
