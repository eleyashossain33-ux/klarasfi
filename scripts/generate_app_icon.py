from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = Path("public")
SIZE = 1024


def create_icon():
    # Opaque RGB image (Apple App Store forbids alpha/transparency in 1024x1024 icon)
    img = Image.new("RGB", (SIZE, SIZE), (11, 59, 96))
    draw = ImageDraw.Draw(img)

    # Subtle vertical Nordic Navy gradient
    for y in range(SIZE):
        t = y / SIZE
        r = int(11 + t * 14)
        g = int(59 + t * 34)
        b = int(96 + t * 50)
        draw.line([(0, y), (SIZE, y)], fill=(r, g, b))

    # Warm gold Swedish-inspired emblem ring
    margin = 135
    draw.ellipse(
        [margin, margin, SIZE - margin, SIZE - margin],
        outline=(246, 201, 69),
        width=28,
    )

    # Inner subtle dark shield circle
    inner = 180
    draw.ellipse(
        [inner, inner, SIZE - inner, SIZE - inner],
        fill=(14, 68, 110),
    )

    # Bold K + SFI text
    font_paths = [
        "C:/Windows/Fonts/arialbd.ttf",
        "C:/Windows/Fonts/seguisb.ttf",
        "C:/Windows/Fonts/calibrib.ttf",
    ]
    big_font = None
    small_font = None
    for fp in font_paths:
        if Path(fp).exists():
            big_font = ImageFont.truetype(fp, 380)
            small_font = ImageFont.truetype(fp, 110)
            break

    if big_font is None:
        big_font = ImageFont.load_default()
        small_font = ImageFont.load_default()

    # Center "K"
    k_bbox = draw.textbbox((0, 0), "K", font=big_font)
    kw = k_bbox[2] - k_bbox[0]
    kh = k_bbox[3] - k_bbox[1]
    draw.text(
        ((SIZE - kw) / 2 - k_bbox[0], 240 - k_bbox[1]),
        "K",
        fill=(246, 201, 69),
        font=big_font,
    )

    # Center "SFI D" badge below K
    sub_text = "SFI D"
    s_bbox = draw.textbbox((0, 0), sub_text, font=small_font)
    sw = s_bbox[2] - s_bbox[0]
    draw.text(
        ((SIZE - sw) / 2 - s_bbox[0], 665 - s_bbox[1]),
        sub_text,
        fill=(255, 255, 255),
        font=small_font,
    )

    icon_1024 = OUT_DIR / "app-icon-1024.png"
    img.save(icon_1024, format="PNG")

    touch_180 = img.resize((180, 180), Image.Resampling.LANCZOS)
    touch_180.save(OUT_DIR / "apple-touch-icon.png", format="PNG")
    print(f"Generated {icon_1024} (mode={img.mode}, size={img.size}) and apple-touch-icon.png")


if __name__ == "__main__":
    create_icon()
