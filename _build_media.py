from pathlib import Path
from pypdf import PdfReader
from PIL import Image
import shutil

root = Path('.')
media = root / 'assets'
photos = media / 'images'
catalogues = media / 'catalogues'
photos.mkdir(parents=True, exist_ok=True)
catalogues.mkdir(parents=True, exist_ok=True)

sources = {
    'Vivere_Surface_Catalogue_2026_Compress.pdf': 'vivere-surface-catalogue-2026.pdf',
    'Vivere_Surface_75X225MM Catalogue_2026_Compress.pdf': 'vivere-75x225-catalogue-2026.pdf',
    'Vivere_Surface_75X300MM Catalogue_2026_Compress.pdf': 'vivere-75x300-catalogue-2026.pdf',
    'Vivere_Surface_100X500MM Catalogue_2026_Compress.pdf': 'vivere-100x500-catalogue-2026.pdf',
    'Vivere_Surface_200X200MM Catalogue_2026_Compress.pdf': 'vivere-200x200-catalogue-2026.pdf',
    'Vivere Surface Handy_Compress.pdf': 'vivere-handy-catalogue.pdf',
    'Vivere Surfaces_Mood Board_4X8FT_Compress.pdf': 'vivere-color-couture-mood-board.pdf',
}
for src, dest in sources.items():
    shutil.copy2(root/src, catalogues/dest)

def save_webp(image, filename, quality=84):
    if image.mode not in ('RGB', 'RGBA'):
        image = image.convert('RGB')
    image.save(photos/filename, 'WEBP', quality=quality, method=6)

scene_box = (475, 195, 1695, 1180)

general = PdfReader('Vivere_Surface_Catalogue_2026_Compress.pdf')
# The general catalogue's room pages are original page imagery. Crop off the
# printed footer/logo band while preserving the actual room photography.
for page, key in [(11, 'opt-rooms'), (23, 'lumina-room'), (26, 'green-bath'), (29, 'blue-room'), (35, 'tile-lounge')]:
    images = list(general.pages[page].images)
    if images:
        image = images[0].image.convert('RGB')
        image = image.crop((0, 0, image.width, int(image.height * .84)))
        save_webp(image, key + '.webp', 83)

# Extract room photographs from the separate 200 x 200 catalogue pages.
square = PdfReader('Vivere_Surface_200X200MM Catalogue_2026_Compress.pdf')
for page, key in [(3, 'opt-antigua'), (5, 'opt-garden'), (9, 'athangudi-clovers'), (11, 'athangudi-tulip')]:
    images = [im.image.convert('RGB') for im in square.pages[page].images]
    images = [im for im in images if im.width >= 600 and im.height >= 450]
    if images:
        image = max(images, key=lambda im: im.width * im.height)
        save_webp(image, key + '.webp', 83)

nervia = PdfReader('Vivere_Surface_100X500MM Catalogue_2026_Compress.pdf')
nervia_page = list(nervia.pages[4].images)[0].image.convert('RGB')
save_webp(nervia_page.crop(scene_box), 'nervia-series-room.webp', 84)

# Use the unchanged mark from a size catalogue's printed header.
tile = PdfReader('Vivere_Surface_75X300MM Catalogue_2026_Compress.pdf')
page_image = list(tile.pages[3].images)[0].image.convert('RGB')
save_webp(page_image.crop(scene_box), 'artis-room.webp', 84)
lumina_page = list(tile.pages[5].images)[0].image.convert('RGB')
save_webp(lumina_page.crop((scene_box[0], scene_box[1], scene_box[2], 575)), 'lumina-series-room.webp', 84)

isola = PdfReader('Vivere_Surface_75X225MM Catalogue_2026_Compress.pdf')
isola_page = list(isola.pages[3].images)[0].image.convert('RGB')
save_webp(isola_page.crop(scene_box), 'isola-series-room.webp', 84)

logo = page_image.crop((45, 30, 465, 150))
save_webp(logo, 'vivere-logo.webp', 90)

print('Prepared original catalogue downloads and', len(list(photos.glob('*.webp'))), 'optimized images.')
