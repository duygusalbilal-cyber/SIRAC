"""Assemble generated local scenes with an optional narration track."""
import argparse
import shutil
import subprocess
import tempfile
from pathlib import Path

def assemble(scenes, output, narration=None, ffmpeg="ffmpeg"):
    exe=shutil.which(ffmpeg)
    if not exe: raise RuntimeError("Existing FFmpeg executable not found")
    scenes=[Path(s).resolve(strict=True) for s in scenes]
    output=Path(output).resolve()
    if output.exists(): raise FileExistsError(output)
    if narration: narration=Path(narration).resolve(strict=True)
    output.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as tmp:
        root=Path(tmp)
        for i,scene in enumerate(scenes):
            subprocess.run([exe,"-nostdin","-v","error","-i",str(scene),"-map","0:v:0","-an","-vf","scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=24","-c:v","libx264","-preset","fast","-crf","19","-pix_fmt","yuv420p",str(root/f"{i:05d}.mp4")],check=True)
        listing=root/"scenes.txt"
        listing.write_text("".join(f"file '{i:05d}.mp4'\n" for i in range(len(scenes))),encoding="utf-8")
        args=[exe,"-nostdin","-v","error","-f","concat","-safe","1","-i",str(listing)]
        if narration:
            args+=["-i",str(narration),"-map","0:v:0","-map","1:a:0","-af","apad","-shortest","-c:a","aac","-b:a","192k"]
        else: args+=["-map","0:v:0","-an"]
        final=root/"final.mp4"
        subprocess.run(args+["-c:v","copy","-movflags","+faststart",str(final)],check=True)
        with output.open("xb") as dest, final.open("rb") as src: shutil.copyfileobj(src,dest)
    return output

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("scenes",nargs="+")
    p.add_argument("--output",required=True)
    p.add_argument("--narration")
    p.add_argument("--ffmpeg",default="ffmpeg")
    a=p.parse_args()
    print(assemble(a.scenes,a.output,a.narration,a.ffmpeg))
