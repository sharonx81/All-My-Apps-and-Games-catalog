"""Makes the resistor calculator's cover and logo from its link picture.
Usage: python3 calc.py <resistor-calculator folder> <img folder>"""
import sys
from PIL import Image

src, out = sys.argv[1:]
TEAL = (15, 100, 116)
band = Image.open(f"{src}/preview.png").convert("RGB").crop((0, 60, 1200, 332))
cover = Image.new("RGB", (1200, 900), TEAL)
cover.paste(band, (0, 314))
cover.save(f"{out}/calc.jpg", quality=86)
icon = Image.new("RGB", (800, 800), TEAL)
icon.paste(band.crop((200, 0, 1000, 272)), (0, 264))
icon.resize((256, 256), Image.LANCZOS).save(f"{out}/calc-icon.jpg", quality=90)
