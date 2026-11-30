#!/usr/bin/env python3
"""Re-export the supplied sundial unchanged, with web icon padding and sizes.

Only needed when branding changes: python3 -m pip install Pillow
The ordinary Node build uses committed exports and original app screenshots.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import argparse

root = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--font', help='Path to a bold TrueType font for the social preview', required=True)
args = parser.parse_args()
original = Image.open(root.parent / 'Artwork/logo-horologium.png').convert('RGBA')
public = root / 'public'
icons = public / 'icons'
assets = public / 'assets'
icons.mkdir(parents=True, exist_ok=True)
assets.mkdir(parents=True, exist_ok=True)
navy = (9, 20, 34, 255)

def icon(size, inset=0.04, opaque=False):
    canvas = Image.new('RGBA', (size, size), navy if opaque else (0, 0, 0, 0))
    art = original.copy()
    art.thumbnail((round(size * (1 - 2 * inset)),) * 2, Image.Resampling.LANCZOS)
    canvas.alpha_composite(art, ((size - art.width) // 2, (size - art.height) // 2))
    return canvas

icon(48, 0).save(public / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
for size in [16, 32, 48]:
    icon(size, 0).save(icons / f'favicon-{size}.png', optimize=True)
icon(180, 0.04, True).convert('RGB').save(public / 'apple-touch-icon.png', optimize=True)
for size in [192, 512]:
    icon(size).save(icons / f'android-{size}.png', optimize=True)
# Keep all identifying artwork inside the central 80% maskable safe circle.
icon(512, 0.13, True).convert('RGB').save(icons / 'android-maskable-512.png', optimize=True)
icon(256, 0).save(assets / 'logo.webp', lossless=True, method=6)

social = Image.new('RGBA', (1200, 630), navy)
draw = ImageDraw.Draw(social)
for radius in [220, 310, 400]:
    draw.ellipse((935-radius, 315-radius, 935+radius, 315+radius), outline=(232, 197, 139, 30), width=1)
font = lambda size: ImageFont.truetype(args.font, size)
draw.text((76, 75), 'Horologium', font=font(27), fill=(232, 197, 139))
draw.text((72, 185), 'A small place for', font=font(57), fill=(245, 245, 245))
draw.text((72, 255), 'a world of time.', font=font(57), fill=(245, 245, 245))
draw.text((76, 382), 'Calendar & world clocks for your Mac.', font=font(21), fill=(172, 184, 200))
draw.line((76, 470, 1124, 470), fill=(50, 65, 84), width=1)
draw.text((76, 509), 'horologium.app', font=font(21), fill=(232, 197, 139))
art = icon(280, 0)
social.alpha_composite(art, (845, 174))
social.convert('RGB').save(assets / 'social-preview.png', optimize=True)
print('Exported favicon, touch, Android, maskable, logo, and social artwork.')
