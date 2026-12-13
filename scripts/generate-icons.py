#!/usr/bin/env python3
"""توليد أيقونات أندرويد وشاشات بداية دم وذهب من icons/icon-512.png
يضعها في android/app/src/main/res بكل الكثافات مع أيقونة تكيفية،
وشاشة بداية بخلفية #14090B والدرع في الوسط حتى لا تومض بيضاء."""
import os
import re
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

# ---- شاشات البداية: خلفية داكنة والدرع في الوسط، دون وميض أبيض ----
# قصّ الدرع وحده من الأيقونة بقناع على شكله حتى لا تظهر حواف مربعة
shield = icon.crop((88, 44, 424, 476))
_mask = Image.new("L", shield.size, 0)
ImageDraw.Draw(_mask).polygon([
    (12, 14), (324, 14), (324, 200), (310, 262), (268, 330),
    (216, 390), (168, 422), (120, 390), (68, 330), (26, 262), (12, 200),
], fill=255)
shield.putalpha(_mask)

SPLASH_SIZES = {  # مجلد drawable: (العرض, الارتفاع)
    "drawable": (480, 800),
    "drawable-port-mdpi": (320, 480),
    "drawable-port-hdpi": (480, 800),
    "drawable-port-xhdpi": (720, 1280),
    "drawable-port-xxhdpi": (960, 1600),
    "drawable-port-xxxhdpi": (1280, 1920),
    "drawable-land-mdpi": (480, 320),
    "drawable-land-hdpi": (800, 480),
    "drawable-land-xhdpi": (1280, 720),
    "drawable-land-xxhdpi": (1600, 960),
    "drawable-land-xxxhdpi": (1920, 1280),
}

for folder_name, (w, h) in SPLASH_SIZES.items():
    folder = os.path.join(RES, folder_name)
    os.makedirs(folder, exist_ok=True)
    splash = Image.new("RGBA", (w, h), BG)
    # الدرع بارتفاع يقارب 42% من أصغر بعد، في الوسط تمامًا
    target_h = int(min(w, h) * 0.62)
    target_w = int(shield.width * target_h / shield.height)
    resized = shield.resize((target_w, target_h), Image.LANCZOS)
    splash.alpha_composite(resized, ((w - target_w) // 2, (h - target_h) // 2))
    splash.convert("RGB").save(os.path.join(folder, "splash.png"))

# لون خلفية الإطلاق في values حتى لا تومض بيضاء قبل رسم الشاشة
with open(os.path.join(values, "splash_background.xml"), "w", encoding="utf-8") as f:
    f.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
            '    <color name="splash_background">#14090B</color>\n</resources>\n')

# تثبيت خلفية نافذة الإطلاق على شاشة البداية الداكنة في styles.xml إن وُجد
styles_path = os.path.join(values, "styles.xml")
if os.path.exists(styles_path):
    with open(styles_path, encoding="utf-8") as f:
        styles = f.read()
    if "AppTheme.NoActionBarLaunch" in styles:
        if "android:windowBackground" in styles:
            styles = re.sub(
                r'(<item name="android:windowBackground">)[^<]*(</item>)',
                r"\g<1>@drawable/splash\g<2>", styles, count=1)
        else:
            styles = styles.replace(
                '<style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">',
                '<style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">\n'
                '        <item name="android:windowBackground">@drawable/splash</item>',
                1)
        with open(styles_path, "w", encoding="utf-8") as f:
            f.write(styles)

# أندرويد 12+: خلفية شاشة النظام داكنة وأيقونتها الدرع، دون وميض أبيض
values_v31 = os.path.join(RES, "values-v31")
os.makedirs(values_v31, exist_ok=True)
with open(os.path.join(values_v31, "styles.xml"), "w", encoding="utf-8") as f:
    f.write('''<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="android:windowBackground">@drawable/splash</item>
        <item name="android:windowSplashScreenBackground">@color/splash_background</item>
        <item name="android:windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>
    </style>
</resources>
''')

print("تم توليد أيقونات أندرويد وشاشات بداية دم وذهب بكل الكثافات")
