"""Optional local UltraSharp upscale through ComfyUI."""
import argparse, json, time, uuid, urllib.request, urllib.parse
from pathlib import Path
from local_ai_asset import BASE, request

def upscale(source, output):
    info=request("/object_info")
    models=info["UpscaleModelLoader"]["input"]["required"]["model_name"][0]
    model=next((m for m in models if "ultrasharp" in m.lower()),None)
    if not model: raise RuntimeError("Installed UltraSharp not found")
    data=Path(source).read_bytes()
    if not data.startswith(bytes.fromhex("89504e470d0a1a0a")): raise ValueError("PNG required")
    boundary=uuid.uuid4().hex
    body=("--"+boundary+"\r\nContent-Disposition: form-data; name=\"image\"; filename=\""+boundary+".png\"\r\nContent-Type: image/png\r\n\r\n").encode()+data+("\r\n--"+boundary+"--\r\n").encode()
    req=urllib.request.Request(BASE+"/upload/image",data=body,headers={"Content-Type":"multipart/form-data; boundary="+boundary})
    with urllib.request.urlopen(req,timeout=60) as r: uploaded=json.load(r)
    image="/".join(filter(None,[uploaded.get("subfolder"),uploaded["name"]]))
    def n(kind,**inputs): return {"class_type":kind,"inputs":inputs}
    graph={"1":n("LoadImage",image=image),"2":n("UpscaleModelLoader",model_name=model),"3":n("ImageUpscaleWithModel",upscale_model=["2",0],image=["1",0]),"4":n("SaveImage",images=["3",0],filename_prefix="SIRAC/upscale")}
    job=request("/prompt",{"prompt":graph})["prompt_id"]
    deadline=time.monotonic()+900
    while time.monotonic()<deadline:
        entry=request("/history/"+job).get(job)
        if entry:
            if entry["status"]["status_str"]!="success": raise RuntimeError(str(entry["status"]))
            f=entry["outputs"]["4"]["images"][0]
            query=urllib.parse.urlencode({k:f[k] for k in ("filename","subfolder","type")})
            with urllib.request.urlopen(BASE+"/view?"+query,timeout=120) as r: result=r.read()
            if not result.startswith(bytes.fromhex("89504e470d0a1a0a")): raise RuntimeError("Invalid PNG")
            with Path(output).open("xb") as dest: dest.write(result)
            return
        time.sleep(3)
    raise TimeoutError("ComfyUI timeout")
if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("source")
    p.add_argument("output")
    a=p.parse_args()
    if Path(a.output).exists(): raise FileExistsError(a.output)
    upscale(a.source,a.output)
