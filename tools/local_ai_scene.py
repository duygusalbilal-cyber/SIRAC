"""Generate a local cinematic scene with existing RealVisXL and Wan models."""
import argparse
from pathlib import Path
from local_ai_asset import generate
from local_ai_video import animate

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--image-prompt",required=True)
    p.add_argument("--motion-prompt",required=True)
    p.add_argument("--output",required=True,help="New scene directory")
    p.add_argument("--seed",type=int,default=20261226)
    a=p.parse_args()
    out=Path(a.output)
    out.mkdir(parents=True,exist_ok=False)
    image=generate(a.image_prompt,out/"scene.png",a.seed)
    print("Image ready:",image,flush=True)
    video=animate(image,a.motion_prompt,out/"scene.mp4",a.seed)
    print("Video ready:",video,flush=True)

if __name__=="__main__":
    main()
