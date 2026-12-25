"""Animate a local image using installed Wan 2.2 GGUF via ComfyUI."""
import argparse, json, time, uuid, urllib.request, urllib.parse
from pathlib import Path
from local_ai_asset import BASE, request

def animate(source, prompt, output, seed=20261226):
    info=request("/object_info")
    def choose(node,key,predicate):
        values=info[node]["input"]["required"][key][0]
        result=next((v for v in values if predicate(v.lower())),None)
        if not result: raise RuntimeError("Required installed model missing: "+key)
        return result
    unet=choose("UnetLoaderGGUF","unet_name",lambda s:"ti2v" in s and "5b" in s and "q4_k_m" in s)
    clip=choose("CLIPLoader","clip_name",lambda s:"umt5" in s)
    vae=choose("VAELoader","vae_name",lambda s:"wan2.2" in s or "wan_2.2" in s)
    source=Path(source)
    data=source.read_bytes()
    if not data.startswith(bytes.fromhex("89504e470d0a1a0a")): raise ValueError("Use a PNG input")
    boundary=uuid.uuid4().hex
    name=uuid.uuid4().hex+".png"
    body=("--"+boundary+"\r\nContent-Disposition: form-data; name=\"image\"; filename=\""+name+"\"\r\nContent-Type: image/png\r\n\r\n").encode()+data+("\r\n--"+boundary+"--\r\n").encode()
    req=urllib.request.Request(BASE+"/upload/image",data=body,headers={"Content-Type":"multipart/form-data; boundary="+boundary})
    with urllib.request.urlopen(req,timeout=60) as r: uploaded=json.load(r)
    image="/".join(filter(None,[uploaded.get("subfolder"),uploaded["name"]]))
    def n(kind,**inputs): return {"class_type":kind,"inputs":inputs}
    graph={
    "1":n("UnetLoaderGGUF",unet_name=unet),
    "2":n("CLIPLoader",clip_name=clip,type="wan",device="default"),
    "3":n("VAELoader",vae_name=vae),
    "4":n("LoadImage",image=image),
    "5":n("CLIPTextEncode",clip=["2",0],text=prompt),
    "6":n("CLIPTextEncode",clip=["2",0],text="flicker, morphing, distortion, watermark, text"),
    "7":n("Wan22ImageToVideoLatent",vae=["3",0],start_image=["4",0],width=768,height=448,length=33,batch_size=1),
    "8":n("ModelSamplingSD3",model=["1",0],shift=8),
    "9":n("KSampler",model=["8",0],positive=["5",0],negative=["6",0],latent_image=["7",0],seed=seed,steps=20,cfg=5,sampler_name="euler",scheduler="simple",denoise=1),
    "10":n("VAEDecode",samples=["9",0],vae=["3",0]),
    "11":n("CreateVideo",images=["10",0],fps=24),
    "12":n("SaveVideo",video=["11",0],filename_prefix="PROJECT_AI/motion",format="auto",codec="auto")}
    job=request("/prompt",{"prompt":graph})["prompt_id"]
    deadline=time.monotonic()+1800
    while time.monotonic()<deadline:
        entry=request("/history/"+job).get(job)
        if entry:
            if entry["status"]["status_str"]!="success": raise RuntimeError(str(entry["status"]))
            files=[f for values in entry["outputs"]["12"].values() if isinstance(values,list) for f in values if isinstance(f,dict) and f.get("filename","").lower().endswith(".mp4")]
            if not files: raise RuntimeError("No MP4 output")
            query=urllib.parse.urlencode({k:files[0][k] for k in ("filename","subfolder","type")})
            with urllib.request.urlopen(BASE+"/view?"+query,timeout=120) as r: video=r.read()
            if video[4:8]!=b"ftyp": raise RuntimeError("Invalid MP4")
            output=Path(output)
            output.parent.mkdir(parents=True,exist_ok=True)
            with output.open("xb") as f: f.write(video)
            return output
        time.sleep(4)
    raise TimeoutError("Video generation timed out")
if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("image")
    p.add_argument("prompt")
    p.add_argument("output")
    a=p.parse_args()
    print(animate(a.image,a.prompt,a.output))
