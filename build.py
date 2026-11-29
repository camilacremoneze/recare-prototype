#!/usr/bin/env python3
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FORM_URL = ""

SCREEN_FILES = {
    "home": "1_home.png",
    "scan": "2_scan.png",
    "confirm": "3_confirm.png",
    "describe": "4_describe.png",
    "repair": "5_repair.png",
    "brand": "6_brand.png",
    "local": "7_local.png",
    "request": "8_request.png",
}


def data_uri(path):
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:image/png;base64,{encoded}"


def main():
    images = {
        screen_id: data_uri(ROOT / "screens" / filename)
        for screen_id, filename in SCREEN_FILES.items()
    }
    template = (ROOT / "template.html").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    js = (ROOT / "app.js").read_text(encoding="utf-8")

    html = (
        template.replace("{{CSS}}", css)
        .replace("{{IMAGES_JSON}}", json.dumps(images))
        .replace("{{FORM_URL_JSON}}", json.dumps(FORM_URL))
        .replace("{{JS}}", js)
    )

    output = ROOT / "index.html"
    output.write_text(html, encoding="utf-8")
    publish = ROOT / "publish"
    publish.mkdir(exist_ok=True)
    publish_file = publish / "index.html"
    publish_file.write_text(html, encoding="utf-8")
    print(f"Wrote {output} ({output.stat().st_size / 1024 / 1024:.2f} MB)")
    print(f"Wrote {publish_file}")


if __name__ == "__main__":
    main()
