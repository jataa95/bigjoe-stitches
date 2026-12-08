"""Edit Drive photos for the site: remove TikTok watermark, crop, grade, sharpen, export WebP."""
import glob, json, sys
import cv2, numpy as np
from PIL import Image, ImageEnhance, ImageFilter

SRC = "/tmp/claude-0/s/206311881168/scratchpad/media"
OUT = "/home/user/bigjoe-stitches/public/images"

def load(key):
    f = glob.glob(f"{SRC}/{key}*.webp")[0]
    return np.array(Image.open(f).convert("RGB"))

def dewatermark(a):
    h, w, _ = a.shape
    if not (1.7 <= h / w <= 1.8):
        return a
    k = w / 1290
    x0, x1, y0, y1 = int(925 * k), int(1280 * k), int(1650 * k * (h / w) / (2292 / 1290)), int(1737 * k * (h / w) / (2292 / 1290))
    roi = a[y0:y1, x0:x1].astype(np.int16)
    gray = roi.mean(axis=2)
    bg = cv2.medianBlur(gray.astype(np.uint8), 21).astype(np.int16)
    text = (gray > 185) & (gray - bg > 22)
    ys, xs = np.nonzero(text)
    if len(xs) < 40:
        return a
    # Solid box around the text (plus its drop shadow), feathered.
    bx0, bx1 = x0 + xs.min() - 10, min(w, x0 + xs.max() + 12)
    by0, by1 = y0 + ys.min() - 9, y0 + ys.max() + 11
    mask = np.zeros(a.shape[:2], np.float32)
    mask[by0:by1, bx0:bx1] = 1
    mask = cv2.GaussianBlur(mask, (0, 0), 5)[..., None]
    shift = (by1 - by0) + 10
    src = a.copy()
    src[shift:] = a[:-shift]
    # Blend the cloned band with a soft blur so seams read as fabric, not edits.
    srcb = cv2.GaussianBlur(src, (0, 0), 0.8)
    return (a * (1 - mask) + srcb * mask).astype(np.uint8)

def crop(im, ratio, t):
    w, h = im.size
    if ratio is None:
        return im
    tw, th = (w, round(w / ratio)) if w / h < ratio else (round(h * ratio), h)
    if th > h:
        th, tw = h, round(h * ratio)
    x0 = (w - tw) // 2
    y0 = round((h - th) * t)
    return im.crop((x0, y0, x0 + tw, y0 + th))

def grade(im):
    im = ImageEnhance.Contrast(im).enhance(1.07)
    im = ImageEnhance.Color(im).enhance(1.06)
    im = ImageEnhance.Brightness(im).enhance(1.02)
    return im.filter(ImageFilter.UnsharpMask(radius=1.4, percent=55, threshold=2))

def run(spec):
    done = {}
    for name, key, ratio, t, width in spec:
        im = Image.fromarray(dewatermark(load(key)))
        im = grade(crop(im, ratio, t))
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(f"{OUT}/{name}.webp", "WEBP", quality=82, method=6)
        done[name] = im.size
    return done

if __name__ == "__main__":
    spec = json.load(open(sys.argv[1]))
    print(json.dumps(run(spec)))
