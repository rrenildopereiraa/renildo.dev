# draws the pointer on the recorded frames and resamples them to a constant 60fps mp4
import json, sys, subprocess, bisect
from PIL import Image, ImageDraw
d, out, scale = sys.argv[1], sys.argv[2], 3
fr = json.load(open(f"{d}/track.json"))["frames"]
def arrow(k):
    s = 8; im = Image.new("RGBA", (24 * s, 24 * s), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    pts = [(5, 3), (19, 11), (12.8, 12.6), (10, 19)]
    g.polygon([(a * s, b * s) for a, b in pts], fill=(17, 17, 17, 255), outline=(255, 255, 255, 255), width=int(1.4 * s))
    n = int(22 * scale * k); return im.resize((n, n), Image.LANCZOS)
A = {False: arrow(1.0), True: arrow(0.9)}
ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", "60", "-i", "-",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "14", "-preset", "slow", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
ts = [f["t"] for f in fr]; t = 0.0
while t <= ts[-1]:
    i = min(max(bisect.bisect_left(ts, t), 0), len(fr) - 1)
    if i > 0 and abs(ts[i - 1] - t) < abs(ts[i] - t): i -= 1
    f = fr[i]; im = Image.open(f"{d}/{f['name']}").convert("RGB"); a = A[f["down"]]
    if f["x"] >= 0: im.paste(a, (int(f["x"] * scale - 5 / 24 * a.width), int(f["y"] * scale - 3 / 24 * a.height)), a)
    im.save(ff.stdin, "PNG", compress_level=1); t += 1 / 60
ff.stdin.close(); ff.wait()
