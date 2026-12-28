"""Download image references from the public Sunrise Engineers homepage."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
import json
import re
from concurrent.futures import ThreadPoolExecutor

DEST = Path("public/images/extracted")
BASE = "https://www.sunrise-engineers.co.in/"


class ImageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []

    def handle_starttag(self, tag, attrs):
        if tag.lower() != "img":
            return
        values = dict(attrs)
        src = values.get("src") or values.get("data-src")
        if src:
            self.images.append({"source": urljoin(BASE, src), "alt": values.get("alt", "")})


def main():
    DEST.mkdir(parents=True, exist_ok=True)
    parser = ImageParser()
    request = Request(BASE, headers={"User-Agent": "Mozilla/5.0 (compatible; SunriseSiteAssetInventory/1.0)"})
    with urlopen(request, timeout=20) as response:
        parser.feed(response.read().decode("utf-8", errors="replace"))
    manifest = []
    seen = set()
    jobs = []
    for index, image in enumerate(parser.images, start=1):
        source = image["source"]
        if source in seen:
            continue
        seen.add(source)
        parsed = urlparse(source)
        original_name = Path(parsed.path).name
        suffix = Path(original_name).suffix.lower()
        if suffix not in {".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"}:
            suffix = ".img"
        label = re.sub(r"[^a-z0-9]+", "-", image["alt"].lower()).strip("-") or "image"
        local = DEST / f"{index:02d}-{label}{suffix}"
        entry = {"source": source, "alt": image["alt"], "file": str(local)}
        jobs.append((image, source, local, entry, original_name))

    def download(job):
        image, source, local, entry, original_name = job
        try:
            if local.exists() and local.stat().st_size:
                entry["bytes"] = local.stat().st_size
                entry["status"] = "downloaded"
            else:
                request = Request(source, headers={"User-Agent": "Mozilla/5.0 (compatible; SunriseSiteAssetInventory/1.0)"})
                with urlopen(request, timeout=12) as response:
                    payload = response.read()
                if not payload:
                    raise ValueError("empty image response")
                local.write_bytes(payload)
                entry["bytes"] = len(payload)
                entry["status"] = "downloaded"
        except Exception as exc:  # Keep a complete source inventory even for blocked hosts.
            entry["status"] = f"unavailable: {type(exc).__name__}"
        return entry, image["alt"] or original_name

    with ThreadPoolExecutor(max_workers=10) as pool:
        for entry, label in pool.map(download, jobs):
            manifest.append(entry)
            print(f'{entry["status"]}: {label}')
    (DEST / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"Recorded {len(manifest)} unique image references in {DEST / 'manifest.json'}")


if __name__ == "__main__":
    main()
