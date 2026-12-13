#!/usr/bin/env python3
"""توليد أيقونات أندرويد من درع دم وذهب icons/icon-512.png
يضعها في android/app/src/main/res بكل الكثافات مع أيقونة تكيفية."""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "icons", "icon-512.png")
RES = os.path.join(ROOT, "android", "app", "src", "main", "res")
BG = (20, 9, 11, 255)  # #14090B

DENSITIES = {  # كثافة: (حجم الأيقونة, حجم المقدمة التكيفية)
    "mdpi": (48, 108),
    "hdpi": (72, 162),
    "xhdpi": (96, 216),
    "xxhdpi": (144, 324),
    "xxxhdpi": (192, 432),
}

icon = Image.open(SRC).convert("RGBA")

for density, (size, fg_size) in DENSITIES.items():
    folder = os.path.join(RES, f"mipmap-{density}")
    os.makedirs(folder, exist_ok=True)

    # أيقونة عادية على خلفية التطبيق
    base = Image.new("RGBA", (size, size), BG)
    base.alpha_composite(icon.resize((size, size), Image.LANCZOS))
    base.save(os.path.join(folder, "ic_launcher.png"))

    # أيقونة دائرية بقناع دائري
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size, size), fill=255)
    round_icon = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    round_icon.paste(base, (0, 0), mask)
    round_icon.save(os.path.join(folder, "ic_launcher_round.png"))

    # مقدمة الأيقونة التكيفية: الدرع في الوسط بهامش أمان
    fg = Image.new("RGBA", (fg_size, fg_size), (0, 0, 0, 0))
    inner = int(fg_size * 0.72)
    offset = (fg_size - inner) // 2
    fg.alpha_composite(icon.resize((inner, inner), Image.LANCZOS), (offset, offset))
    fg.save(os.path.join(folder, "ic_launcher_foreground.png"))

# تعريف الأيقونة التكيفية (أندرويد 8+)
anydpi = os.path.join(RES, "mipmap-anydpi-v26")
os.makedirs(anydpi, exist_ok=True)
adaptive = """<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
"""
for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
    with open(os.path.join(anydpi, name), "w", encoding="utf-8") as f:
        f.write(adaptive)

values = os.path.join(RES, "values")
os.makedirs(values, exist_ok=True)
with open(os.path.join(values, "ic_launcher_background.xml"), "w", encoding="utf-8") as f:
    f.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
            '    <color name="ic_launcher_background">#14090B</color>\n</resources>\n')

print("تم توليد أيقونات أندرويد من درع دم وذهب بكل الكثافات")
