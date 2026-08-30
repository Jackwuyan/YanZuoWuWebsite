from pathlib import Path

from PIL import Image, ImageDraw

root = Path(__file__).parent
files = sorted(root.glob("page-*.jpg"))
thumb = (480, 240)
margin = 24
label_height = 28
columns = 2
rows = 4

for batch in range(4):
    items = []
    for path in files[batch * 8 : (batch + 1) * 8]:
        image = Image.open(path).convert("RGB")
        image.thumbnail(thumb)
        items.append((path, image.copy()))

    sheet = Image.new(
        "RGB",
        (
            columns * (thumb[0] + margin) + margin,
            rows * (thumb[1] + label_height + margin) + margin,
        ),
        (245, 245, 242),
    )
    draw = ImageDraw.Draw(sheet)
    for index, (path, image) in enumerate(items):
        x = margin + (index % columns) * (thumb[0] + margin)
        y = margin + (index // columns) * (thumb[1] + label_height + margin)
        sheet.paste(image, (x, y))
        draw.text((x, y + thumb[1] + 5), path.stem, fill=(10, 10, 10))

    sheet.save(root / f"contact-{batch + 1}.jpg", quality=90)
