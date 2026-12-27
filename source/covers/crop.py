import sys
from PIL import Image

src, out = sys.argv[1:]


def save(im, name, size):
    im.convert("RGB").resize(size, Image.LANCZOS).save(f"{out}/{name}.jpg", quality=86)


Image.open(f"{src}/Exploded-3D/icon.png").save(f"{out}/exploded-icon.png")
save(Image.open(f"{src}/walk-west-rishon/img/neot-shikma.jpg").crop((0, 560, 1189, 1452)), "walk", (1200, 900))
save(Image.open(f"{src}/walk-west-rishon/img/c-cat.jpg").crop((90, 60, 490, 460)), "walk-icon", (256, 256))
for n in ("roulette", "cube", "graham"):
    save(Image.open(f"{out}/{n}-icon.jpg"), f"{n}-icon", (256, 256))
save(Image.open(f"{out}/toggle.jpg").crop((460, 310, 740, 590)), "toggle-icon", (256, 256))

# Exploded 3D: its link picture, cropped above the name
save(Image.open(f"{src}/Exploded-3D/preview.jpg").crop((160, 0, 1040, 490)), "exploded", (1600, 891))
