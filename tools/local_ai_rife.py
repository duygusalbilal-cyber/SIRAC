"""Optional RIFE interpolation of a silent constant-24fps generated clip."""
import argparse, time, urllib.request, urllib.parse
from pathlib import Path
from local_ai_asset import BASE, request

def interpolate(source, output, checkpoint):
    # Use an existing ComfyUI VideoHelperSuite input and installed RIFE weights.
    # The source must already be in the ComfyUI input directory.
    info=request("/object_info")
    for key in ("VHS_LoadVideo","RIFE VFI","CreateVideo","SaveVideo"):
        if key not in info: raise RuntimeError("Missing installed node: "+key)
    models=info["RIFE VFI"]["input"]["required"]["ckpt_name"][0]
    if checkpoint not in models: raise RuntimeError("RIFE checkpoint not listed")
    if Path(source).name!=source: raise ValueError("Use a ComfyUI input filename")
    def n(kind,**inputs): return {"class_type":kind,"inputs":inputs}
    graph={"1":n("VHS_LoadVideo",video=source,force_rate=24,custom_width=0,custom_height=0,frame_load_cap=0,skip_first_frames=0,select_every_nth=1),"2":n("RIFE VFI",ckpt_name=checkpoint,frames=["1",0],clear_cache_after_n_frames=10,multiplier=2,fast_mode=True,ensemble=True,scale_factor=1.0),"3":n("CreateVideo",images=["2",0],fps=48),"4":n("SaveVideo",video=["3",0],filename_prefix="SIRAC/rife",format="auto",codec="auto")}
    job=request("/prompt",{"prompt":graph})["prompt_id"]
    deadline=time.monotonic()+1800
    while time.monotonic()<deadline:
        entry=request("/history/"+job).get(job)
        if entry:
            if entry["status"]["status_str"]!="success": raise RuntimeError(str(entry["status"]))
            files=[f for v in entry["outputs"]["4"].values() if isinstance(v,list) for f in v if isinstance(f,dict) and f.get("filename","").endswith(".mp4")]
            if not files: raise RuntimeError("MP4 missing")
            query=urllib.parse.urlencode({k:files[0][k] for k in ("filename","subfolder","type")})
            with urllib.request.urlopen(BASE+"/view?"+query,timeout=120) as r: data=r.read()
            if data[4:8]!=b"ftyp": raise RuntimeError("Invalid MP4")
            with Path(output).open("xb") as f: f.write(data)
            return
        time.sleep(3)
    raise TimeoutError("RIFE timeout")
if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("source")
    p.add_argument("output")
    p.add_argument("--checkpoint",required=True)
    a=p.parse_args()
    interpolate(a.source,a.output,a.checkpoint)
