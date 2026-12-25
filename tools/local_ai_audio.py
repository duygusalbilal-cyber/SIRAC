import os
os.environ["HF_HUB_OFFLINE"]="1"
os.environ["TRANSFORMERS_OFFLINE"]="1"
import argparse
from pathlib import Path

def speak(text, output):
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    import torchaudio
    model=ChatterboxMultilingualTTS.from_pretrained(device="cuda")
    wav=model.generate(text,language_id="tr")
    torchaudio.save(str(output),wav.cpu(),model.sr)

def transcribe(source, model_dir, output):
    from faster_whisper import WhisperModel
    model=WhisperModel(str(Path(model_dir).resolve(strict=True)),device="cuda",compute_type="int8_float16",local_files_only=True)
    segments,_=model.transcribe(str(source),language="tr",vad_filter=True)
    def stamp(t):
        ms=round(t*1000)
        h,ms=divmod(ms,3600000)
        m,ms=divmod(ms,60000)
        s,ms=divmod(ms,1000)
        return f"{h:02}:{m:02}:{s:02},{ms:03}"
    with Path(output).open("x",encoding="utf-8") as f:
        for i,s in enumerate(segments,1):
            f.write(f"{i}\n{stamp(s.start)} --> {stamp(s.end)}\n{s.text.strip()}\n\n")
if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("mode",choices=["speak","transcribe"])
    p.add_argument("source")
    p.add_argument("output")
    p.add_argument("--model-dir")
    a=p.parse_args()
    if Path(a.output).exists(): raise FileExistsError(a.output)
    if a.mode=="speak": speak(a.source,a.output)
    else:
        if not a.model_dir: p.error("--model-dir required")
        transcribe(a.source,a.model_dir,a.output)
