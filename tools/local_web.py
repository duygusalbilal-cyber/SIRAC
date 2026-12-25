import base64, json, os, subprocess, tempfile, threading, webbrowser
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from local_ai_asset import generate
ROOT=Path(__file__).resolve().parent.parent
ORIGIN="http://127.0.0.1:8765"
LOCK=threading.Lock()
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(ROOT),**kwargs)
    def reply(self,status,data,mime):
        self.send_response(status);self.send_header("Content-Type",mime);self.send_header("Content-Length",str(len(data)));self.send_header("Cache-Control","no-store");self.end_headers();self.wfile.write(data)
    def do_POST(self):
        if self.headers.get("Host")!="127.0.0.1:8765" or self.headers.get("Origin")!=ORIGIN:
            self.send_error(403);return
        if self.path not in ("/local-media/image","/local-media/tts"):
            self.send_error(404);return
        try:
            size=int(self.headers.get("Content-Length","0"))
            if not 0<size<=65536: raise ValueError("Invalid request size")
            body=json.loads(self.rfile.read(size))
            with LOCK,tempfile.TemporaryDirectory() as tmp:
                if self.path.endswith("/image"):
                    prompt=body["prompt"]
                    if not isinstance(prompt,str) or not 0<len(prompt)<=12000: raise ValueError("Invalid prompt")
                    p=Path(tmp)/"image.png"
                    generate(prompt,p,int.from_bytes(os.urandom(4),"little"))
                    self.reply(200,json.dumps({"b64":base64.b64encode(p.read_bytes()).decode()}).encode(),"application/json")
                else:
                    text=body["text"]
                    if not isinstance(text,str) or not 0<len(text)<=10000: raise ValueError("Invalid text")
                    py=os.environ.get("SIRAC_CHATTERBOX_PYTHON")
                    if not py: raise RuntimeError("Set SIRAC_CHATTERBOX_PYTHON to existing Chatterbox Python executable")
                    p=Path(tmp)/"voice.wav"
                    subprocess.run([py,str(ROOT/"tools/local_ai_audio.py"),"speak",text,str(p)],check=True,timeout=900)
                    self.reply(200,p.read_bytes(),"audio/wav")
        except Exception as e: self.reply(500,str(e).encode(),"text/plain; charset=utf-8")
if __name__=="__main__":
    server=ThreadingHTTPServer(("127.0.0.1",8765),Handler)
    webbrowser.open(ORIGIN+"/")
    server.serve_forever()
