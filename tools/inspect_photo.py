from PIL import Image

img = Image.open("/home/w1ldhun7/Documents/Website/my-first-website/images/gallery/Glacier.jpg")

print("Size in pixels:", img.size)

exif = img.getexif()
gps = exif.get_ifd(0x8825)
print("GPS Data:", gps)