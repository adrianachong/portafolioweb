"""Optimiza el material de ../../FotosProporcionadas y lo copia a public/media.

Uso (desde portafolioweb/):  python scripts/optimize-media.py
Requiere Pillow. Re-ejecutable: sobrescribe las salidas. Al terminar escribe
scripts/media-manifest.json con ancho/alto de cada archivo para copiarlo a src/data.
"""

import json
import shutil
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent / "FotosProporcionadas"
OUT = ROOT / "public" / "media"
MAX_EDGE = 2400
QUALITY = 82

FILM = SRC / "FILM PORTFOLIO"
PHOTO = SRC / "PHOTO PORTFOLIO MANAGEMENT"
# Material entregado aparte: retrato actual y CV.
REFS = ROOT.parent / "references"

# Stills con barras negras (letterbox) de 33 px arriba y abajo.
LETTERBOX = 33

# slug → (carpeta, [stills en orden: portada primero], ¿letterbox?)
CINEMA = {
    "tmgq": ("TMGQ", ["173456_1.3.2", "173456_1.1.2", "173456_1.4.2"], True),
    "the-timekeeper": ("The Timekeeper", ["173047_1.3.2", "173047_1.1.1", "173047_1.4.2"], True),
    "parapsycho": ("Parapsycho", ["214110_1.1.1", "214011_1.1.1", "214115_1.2.1"], False),
    "crush-confessions": ("Crush Confessions", ["173844_2.3.1", "173844_2.2.1", "173844_2.1.1"], True),
    "dior": ("Dior", ["174247_1.1.1", "174247_1.2.1", "174247_1.3.2"], True),
    "tamagotchi": ("Tamagotchi", ["172532_1.2.3", "172532_1.1.3", "172532_1.3.2"], False),
}

# serie → (carpeta relativa a PHOTO, [archivos]). La orientación sale del EXIF
# (las B&N 000005040005 y 000005040015 vienen con Orientation=8).
# Se excluyen duplicados: Grecia Isabel/grid-0x (recortes de IMG_0449/IMG_0404-2)
# y Manzanillo/IMG_0225, IMG_0337 (son las mismas fotos de Women of Mexico).
PHOTOS = {
    "ghosts-of-savannah": ("D X Savannah/Ghosts of Savannah", ["IMG_0226", "IMG_0238", "IMG_0240", "IMG_0269", "IMG_0284", "IMG_0300", "IMG_0328", "IMG_0347"]),
    "houses-of-savannah": ("D X Savannah/Houses of Savannah", ["IMG_0022", "IMG_0040-3", "IMG_0056-3-2", "IMG_0106", "IMG_0111", "IMG_0113", "IMG_0273-2"]),
    "savannah-streets": ("D X Savannah/Savannah_s Streets", ["IMG_0003", "IMG_0050", "IMG_0108", "IMG_0131", "IMG_0179", "IMG_0193-2", "IMG_0209-2"]),
    "tybee": ("D X Savannah/Tybee", ["IMG_0046-3", "IMG_0052-3", "IMG_0056-3", "IMG_0118-2", "IMG_0193-3", "IMG_0303-Edit-2", "IMG_0324-2"]),
    "manzanillo": ("D X Mexico/Manzanillo", ["IMG_0029-3", "IMG_0054-4"]),
    "women-of-mexico": ("D X Mexico/Women of Mexico", ["IMG_0225", "IMG_0337"]),
    "road-trip": ("D Road Trip", ["IMG_0156-3", "IMG_0158-3", "IMG_0161-2", "IMG_0377", "IMG_0379", "IMG_0406", "IMG_0408"]),
    "bw-35mm": ("D B&W", ["000005040002", "000005040005", "000005040009", "000005040014", "000005040015", "000005040016", "000005040018"]),
    "holga": ("D Holga", ["3", "4", "5", "6"]),
    "long-exposure": ("D Long Exposure", ["IMG_0220", "IMG_0222", "IMG_0233", "IMG_0253"]),
    "macro": ("D Macro", ["IMG_0051-2", "IMG_0053-2", "IMG_0069", "IMG_0076", "IMG_0079-2", "IMG_0081", "IMG_0087", "IMG_0095", "IMG_0125", "IMG_0139", "IMG_0149", "IMG_0151", "IMG_0173", "IMG_0186-2", "IMG_0187"]),
    "animal-kingdom": ("D Animal Kingdom", ["IMG_0675", "IMG_0676", "IMG_0678", "IMG_0680", "IMG_0695"]),
    "street": ("Street", ["IMG_0145", "IMG_0163-2"]),
    "grecia-isabel": ("D X Product/Grecia Isabel Cosmetics", ["DSC00333-Edit-Edit", "DSC00421", "DSC00423", "IMG_0404-2", "IMG_0449"]),
    "product": ("D X Product/Standalone", ["grid-03"]),
}

CERTS = {
    "after-effects-2021": "AfterEffects.png",
    "creative-worldbuilding": "Creative Worldbuilding.png",
    "motion-graphics-after-effects": "Motion Graphics con After Effects.png",
    "adobe-photoshop": "Photoshop.png",
}

# Portadas de los videos de YouTube → public/media/video/<id>.jpg (1280×720).
# Valor = miniatura a usar: "maxresdefault" (la elegida en YouTube) o "maxres1–3" (fotogramas automáticos).
VIDEO_THUMBS = {
    "DhYOIyEbv_k": "maxresdefault",  # Reel de cinematografía (dic 2024)
    "M0mTR2BppU8": "maxres2",  # Motion Picture Reel (16 mm)
    "vL-zcP5c_eI": "maxresdefault",  # Retrato de un Perro
    "PrxU1Vt9FXw": "maxresdefault",  # TV Azteca — Andrea
    "7uUYWFp39Vc": "maxresdefault",  # Spot de práctica BIC
    "ktcwgLsnYmI": "maxresdefault",  # Super Barbie
    "D8ZJMC2a9C4": "maxresdefault",  # Chroma BIC
    "PnmDEXgBABU": "maxres2",  # The Making Of: Chocolate Flat-Lay
    "pT8c9ngH-AA": "maxresdefault",  # LOG vs RAW
    "G427izGRcA8": "maxresdefault",  # Modos de enfoque Canon
}

# Imágenes de los productos → public/media/products/<slug>.jpg.
# Kit: og:image de la página del producto. Amazon: imagen principal (#landingImage, data-old-hires).
PRODUCT_IMAGES = {
    "keyboard-pack-editable": "https://embed.filekitcdn.com/e/vNMAZ2Md5HFuCeBHmrpqqN/fdGwwm8NbTDW4epwhAi2aR",
    "storyboarding-journal": "https://m.media-amazon.com/images/I/41cRO83pmqL._SL1429_.jpg",
}

manifest: dict[str, list[int]] = {}


def save(im: Image.Image, dest: Path, max_edge: int = MAX_EDGE) -> None:
    im = im.convert("RGB")
    im.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    manifest["/" + dest.relative_to(ROOT / "public").as_posix()] = list(im.size)


def download(url: str, dest: Path) -> None:
    """Descarga una imagen remota y la guarda optimizada (algunos CDN rechazan el user agent de Python)."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request) as r:
        dest.write_bytes(r.read())
    save(Image.open(dest), dest)


def find(folder: Path, stem: str) -> Path:
    images = [p for p in folder.iterdir() if p.suffix.lower() in (".jpg", ".jpeg", ".png")]
    # Coincidencia exacta primero; los stills de DaVinci se buscan por el final del nombre.
    matches = [p for p in images if p.stem == stem] or [p for p in images if p.stem.endswith(stem)]
    if len(matches) != 1:
        raise SystemExit(f"No se encontró un único archivo para {folder / stem}: {matches}")
    return matches[0]


def og_image() -> None:
    """Imagen Open Graph 1200×630 (convención de Next: src/app/opengraph-image.jpg).

    Panel oscuro con el nombre en Bodoni a la izquierda y el retrato de Adriana a la derecha, fundido
    hacia el panel. La cara queda cerca del centro, porque WhatsApp recorta la vista previa a un cuadrado
    central. Las fuentes son las Bodoni MT de Windows; si no están, la imagen sale sin texto.
    """
    w, h = 1200, 630
    photo = ImageOps.exif_transpose(Image.open(REFS / "AdrianaChongPersonalPhoto.jpg")).convert("RGB")
    # Del pelo al pecho (la cara ocupa ~10–42 % del alto), a lo ancho completo.
    top, bottom = round(photo.height * 0.04), round(photo.height * 0.53)
    portrait = photo.crop((0, top, photo.width, bottom))
    portrait = portrait.resize((round(portrait.width * h / portrait.height), h), Image.Resampling.LANCZOS)
    left = w - portrait.width

    og = Image.new("RGB", (w, h), (7, 7, 7))
    # Borde izquierdo del retrato fundido al negro (#070707) en sus primeros 300 px.
    fade = Image.new("L", portrait.size, 255)
    fade.paste(Image.linear_gradient("L").rotate(90).resize((300, h)), (0, 0))
    og.paste(portrait, (left, 0), fade)

    fonts = Path("C:/Windows/Fonts")
    if (fonts / "BOD_R.TTF").exists():
        draw = ImageDraw.Draw(og)
        draw.text((64, 452), "Adriana", font=ImageFont.truetype(str(fonts / "BOD_R.TTF"), 72), fill=(245, 245, 245))
        draw.text((64, 520), "Chong", font=ImageFont.truetype(str(fonts / "BOD_I.TTF"), 72), fill=(245, 245, 245))
        eyebrow = ImageFont.truetype(str(fonts / "BOD_R.TTF"), 17)
        draw.text((66, 424), "F O T O G R A F Í A   ·   C I N E M A T O G R A F Í A   ·   E D I C I Ó N", font=eyebrow, fill=(242, 201, 76))

    og.save(ROOT / "src" / "app" / "opengraph-image.jpg", "JPEG", quality=85, optimize=True, progressive=True)


def main() -> None:
    if OUT.exists():
        shutil.rmtree(OUT)

    for slug, (folder, stills, letterbox) in CINEMA.items():
        for i, stem in enumerate(stills, 1):
            im = Image.open(find(FILM / folder, stem))
            if letterbox:
                im = im.crop((0, LETTERBOX, im.width, im.height - LETTERBOX))
            save(im, OUT / "cinema" / slug / f"{i}.jpg")

    for series, (folder, files) in PHOTOS.items():
        for i, stem in enumerate(files, 1):
            im = ImageOps.exif_transpose(Image.open(find(PHOTO / folder, stem)))
            save(im, OUT / "photo" / series / f"{i:02d}.jpg")

    save(ImageOps.exif_transpose(Image.open(REFS / "AdrianaChongPersonalPhoto.jpg")), OUT / "about" / "portrait.jpg")

    for name, file in CERTS.items():
        save(Image.open(SRC / "POST PORTFOLIO" / "Certifications" / file), OUT / "certs" / f"{name}.jpg", 1600)

    for video_id, variant in VIDEO_THUMBS.items():
        download(f"https://i.ytimg.com/vi/{video_id}/{variant}.jpg", OUT / "video" / f"{video_id}.jpg")

    for slug, url in PRODUCT_IMAGES.items():
        download(url, OUT / "products" / f"{slug}.jpg")

    cv = OUT / "cv" / "adriana-chong-cv.pdf"
    cv.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(REFS / "Adriana Chong Cinematographer 2025.pdf", cv)

    zine = OUT / "zine" / "ghosts-of-savannah.pdf"
    zine.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(PHOTO / "D X Savannah" / "Ghosts of Savannah" / "Zine-AdrianaChongGarcia.pdf", zine)

    og_image()

    (ROOT / "scripts" / "media-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    total = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file())
    print(f"{len(manifest)} imágenes · {total / 1024 / 1024:.1f} MB en public/media")


if __name__ == "__main__":
    main()
