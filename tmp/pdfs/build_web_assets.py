from pathlib import Path

from PIL import Image, ImageOps

root = Path(r"C:\Users\jackx\Desktop\YanZuoWuWebsite")
hi = root / "tmp" / "pdfs" / "hi"


def output_dir(name: str) -> Path:
    directory = root / "images" / "projects" / name
    directory.mkdir(parents=True, exist_ok=True)
    return directory


def save_webp(image: Image.Image, path: Path, max_width: int = 1600, quality: int = 84) -> None:
    image = image.convert("RGB")
    if image.width > max_width:
        height = round(image.height * max_width / image.width)
        image = image.resize((max_width, height), Image.Resampling.LANCZOS)
    image.save(path, "WEBP", quality=quality, method=6)


def crop_normalized(image: Image.Image, box: tuple[float, float, float, float]) -> Image.Image:
    left, top, right, bottom = box
    return image.crop(
        (
            round(image.width * left),
            round(image.height * top),
            round(image.width * right),
            round(image.height * bottom),
        )
    )


# Natural, full-color portrait derivative.
portrait = Image.open(root / "images" / "profile.jpg")
portrait = ImageOps.contain(portrait, (900, 1400), Image.Resampling.LANCZOS)
portrait.save(root / "images" / "profile-web.jpg", "JPEG", quality=89, optimize=True, progressive=True)

# Sekiro Scenery - preserve source PNGs and create web derivatives.
sekiro = output_dir("sekiro")
for source_name, output_name, width in [
    ("final-02.png", "cover.webp", 1800),
    ("final-01.png", "final-secondary.webp", 1600),
    ("editor.png", "editor.webp", 1500),
    ("process-01.png", "blockout-wide.webp", 1500),
    ("process-03.png", "blockout-detail.webp", 1500),
]:
    save_webp(Image.open(sekiro / source_name), sekiro / output_name, width, 84)

# Money & Happiness - system, cards, and playtesting evidence.
money = output_dir("money-happiness")
page22 = Image.open(hi / "page-22.jpg")
money_cover = crop_normalized(page22, (0.30, 0.48, 0.78, 1.0))
money_cover = ImageOps.fit(money_cover, (1600, 960), Image.Resampling.LANCZOS, centering=(0.5, 0.52))
save_webp(money_cover, money / "cover.webp", 1600, 85)
save_webp(Image.open(hi / "page-18.jpg"), money / "system.webp", 1600, 83)
save_webp(Image.open(hi / "page-20.jpg"), money / "cards.webp", 1600, 83)
save_webp(Image.open(hi / "page-21.jpg"), money / "playtesting.webp", 1600, 83)

# The Great Depression - gameplay, exploration, and structured implementation.
depression = output_dir("great-depression")
page8 = Image.open(hi / "page-8.jpg")
depression_cover = crop_normalized(page8, (0.07, 0.34, 0.93, 0.99))
depression_cover = ImageOps.fit(depression_cover, (1600, 960), Image.Resampling.LANCZOS, centering=(0.5, 0.52))
save_webp(depression_cover, depression / "cover.webp", 1600, 84)
save_webp(Image.open(hi / "page-10.jpg"), depression / "gameplay.webp", 1600, 83)
save_webp(Image.open(hi / "page-11.jpg"), depression / "exploration.webp", 1600, 83)
save_webp(Image.open(hi / "page-13.jpg"), depression / "implementation.webp", 1600, 83)

# Moonlit Penguin - a clean character cover plus storyboard and mechanic studies.
moonlit = output_dir("moonlit-penguin")
page1 = Image.open(hi / "page-1.jpg")
moonlit_cover = crop_normalized(page1, (0.60, 0.0, 1.0, 1.0))
moonlit_cover = ImageOps.fit(moonlit_cover, (1400, 1050), Image.Resampling.LANCZOS, centering=(0.72, 0.60))
save_webp(moonlit_cover, moonlit / "cover.webp", 1400, 86)
save_webp(Image.open(hi / "page-4.jpg"), moonlit / "storyboard.webp", 1600, 83)
save_webp(Image.open(hi / "page-5.jpg"), moonlit / "mechanics.webp", 1600, 83)
save_webp(Image.open(hi / "page-7.jpg"), moonlit / "art-development.webp", 1600, 83)
