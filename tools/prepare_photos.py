from PIL import Image, ImageOps
from pathlib import Path

source_folder = Path("/home/w1ldhun7/Documents/Website/gallery-photos-originals")
output_folder = Path("/home/w1ldhun7/Documents/Website/my-first-website/images/gallery")

for photo_path in source_folder.iterdir():
    if photo_path.suffix.lower() not in (".jpg", ".jpeg"):
        continue
    img = Image.open(photo_path)
    img = ImageOps.exif_transpose(img)
    img.thumbnail((2000, 2000))
    output_path = output_folder / photo_path.name
    img.save(output_path, quality=85, optimize=True, progressive=True)
    print("Saved", output_path, img.size)
