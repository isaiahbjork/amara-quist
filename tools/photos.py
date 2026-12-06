"""Crop, grade and export the coach portraits (one Unsplash session, Vitaly Gariev) into public/images/photos/.
One shared warm grade, baked into the files, so the photos sit on the paper world:
saturation -12%, blacks lifted toward the ink green (#1C2B24), whites capped at bone (#F4EFE6).
Run: python3 tools/photos.py   (sources in photos-incoming/, see CREDITS.md)"""
import numpy as np
from PIL import Image, ImageEnhance
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'photos-incoming'
OUT = ROOT / 'public' / 'images' / 'photos'
OUT.mkdir(parents=True, exist_ok=True)

INK = np.array([28, 43, 36], np.float32) / 255
BONE = np.array([244, 239, 230], np.float32) / 255


def grade(im):
    im = ImageEnhance.Color(im.convert('RGB')).enhance(0.88)
    a = np.asarray(im, np.float32) / 255
    a = np.clip((a - 0.5) * 1.1 + 0.5, 0, 1)           # a touch of contrast before the lift
    a = INK + (BONE - INK) * a                           # blacks -> ink, whites -> bone
    lum = a.mean(axis=2, keepdims=True)
    warm = np.clip(1 - np.abs(lum - 0.55) * 2.2, 0, 1) * 0.035   # warm the mid-tones (walls, skin)
    a = a + warm * np.array([1.0, 0.45, -0.6])
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def crop(im, box):
    return im.crop(box)


def export(im, name, widths, q=(50, 72, 76), jpg=True):
    for w in widths:
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if w < im.width else im
        r.save(OUT / f'{name}-{w}.avif', quality=q[0], speed=4)
        r.save(OUT / f'{name}-{w}.webp', quality=q[1], method=6)
        if jpg and w == widths[len(widths) // 2]:
            r.save(OUT / f'{name}-{w}.jpg', quality=q[2], optimize=True, progressive=True)
    print(name, im.size, [(w, (OUT / f'{name}-{w}.avif').stat().st_size // 1024) for w in widths])


op = lambda n: Image.open(SRC / f'{n}.jpg')   # 3840 x 2160 sources

# A: chest-up, eye contact, slight smile (home hero arch, avatars, cohort, og)
A = grade(crop(op('1Ie0-EdPyi0'), (1150, 0, 2878, 2160)))           # 4:5
export(A, 'amara-a', [480, 720, 960])
sq = A.crop((214, 300, 1514, 1600))                                  # face + shoulders, square
export(sq, 'amara-face', [96, 160], q=(56, 76, 80))

# A2: same session, direct and unsmiling (About hero print)
A2 = grade(crop(op('vrs_LGd03UQ'), (1160, 0, 2888, 2160)))
export(A2, 'amara-a2', [480, 800])

# B: in a session, notebook on her knee, client's back in the foreground (About "How I work", Coaching CTA)
B = grade(crop(op('p-Of4ousFGc'), (2208, 120, 3840, 2160)))      # 4:5
export(B, 'amara-b', [480, 800])

# C: mid-sentence, hand up (Speaking hero)
C = grade(crop(op('RqR2pnTpmHA'), (1296, 0, 3024, 2160)))
export(C, 'amara-c', [480, 800])

# C2: tighter crop of C without the client, for the Speaking hero
C2 = grade(crop(op('RqR2pnTpmHA'), (1440, 0, 2880, 1800)))
export(C2, 'amara-c2', [480, 800])

# full-size portrait for the speaker kit download
grade(crop(op('1Ie0-EdPyi0'), (1150, 0, 2878, 2160))).resize((1440, 1800), Image.LANCZOS).save(OUT / 'amara-quist-portrait.jpg', quality=84, optimize=True, progressive=True)
