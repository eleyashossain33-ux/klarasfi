from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = Path("public")
SPLASH_DIR = Path("ios/App/App/Assets.xcassets/Splash.imageset")
SIZE = 1024


def load_fonts(big_sz, small_sz):
    font_paths = [
        "C:/Windows/Fonts/arialbd.ttf",
        "C:/Windows/Fonts/seguisb.ttf",
        "C:/Windows/Fonts/calibrib.ttf",
    ]
    for fp in font_paths:
        if Path(fp).exists():
            return ImageFont.truetype(fp, big_sz), ImageFont.truetype(fp, small_sz)
    return ImageFont.load_default(), ImageFont.load_default()


def create_icon():
    img = Image.new("RGB", (SIZE, SIZE), (11, 59, 96))
    draw = ImageDraw.Draw(img)

    for y in range(SIZE):
        t = y / SIZE
        r = int(11 + t * 14)
        g = int(59 + t * 34)
        b = int(96 + t * 50)
        draw.line([(0, y), (SIZE, y)], fill=(r, g, b))

    margin = 135
    draw.ellipse([margin, margin, SIZE - margin, SIZE - margin], outline=(246, 201, 69), width=28)
    inner = 180
    draw.ellipse([inner, inner, SIZE - inner, SIZE - inner], fill=(14, 68, 110))

    big_font, small_font = load_fonts(380, 110)

    k_bbox = draw.textbbox((0, 0), "L", font=big_font)
    kw = k_bbox[2] - k_bbox[0]
    draw.text(((SIZE - kw) / 2 - k_bbox[0], 240 - k_bbox[1]), "L", fill=(246, 201, 69), font=big_font)

    sub_text = "LÄTT SFI"
    s_bbox = draw.textbbox((0, 0), sub_text, font=small_font)
    sw = s_bbox[2] - s_bbox[0]
    draw.text(((SIZE - sw) / 2 - s_bbox[0], 665 - s_bbox[1]), sub_text, fill=(255, 255, 255), font=small_font)

    icon_1024 = OUT_DIR / "app-icon-1024.png"
    img.save(icon_1024, format="PNG")
    img.resize((180, 180), Image.Resampling.LANCZOS).save(OUT_DIR / "apple-touch-icon.png", format="PNG")

    ios_icon = Path("ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png")
    if ios_icon.parent.exists():
        img.save(ios_icon, format="PNG")

    print(f"Generated {icon_1024} and iOS AppIcon.")


def create_splash():
    if not SPLASH_DIR.exists():
        return
    S = 2732
    splash = Image.new("RGB", (S, S), (11, 59, 96))
    draw = ImageDraw.Draw(splash)
    for y in range(S):
        t = y / S
        r = int(11 + t * 12)
        g = int(59 + t * 28)
        b = int(96 + t * 44)
        draw.line([(0, y), (S, y)], fill=(r, g, b))

    title_font, sub_font = load_fonts(150, 64)
    title = "LättSFI"
    tb = draw.textbbox((0, 0), title, font=title_font)
    tw = tb[2] - tb[0]
    draw.text(((S - tw) / 2 - tb[0], 1210 - tb[1]), title, fill=(246, 201, 69), font=title_font)

    sub = "Easy Swedish • Zero to SFI D"
    sb = draw.textbbox((0, 0), sub, font=sub_font)
    sw = sb[2] - sb[0]
    draw.text(((S - sw) / 2 - sb[0], 1410 - sb[1]), sub, fill=(255, 255, 255), font=sub_font)

    for fname in ["splash-2732x2732.png", "splash-2732x2732-1.png", "splash-2732x2732-2.png"]:
        splash.save(SPLASH_DIR / fname, format="PNG")
    print(f"Generated branded iOS Splash screens in {SPLASH_DIR}.")


if __name__ == "__main__":
    create_icon()
    create_splash()
