#!/usr/bin/env python3
"""Add search/share metadata to every page and regenerate sitemap.xml + robots.txt.

For each HTML page this inserts, right after <title>:
  meta description, canonical link, Open Graph tags, Twitter card.
Descriptions come from data/*.json so they stay in step with the directory cards.
Pages that already have a meta description are left alone (safe to re-run).

Run from the repo root:  python3 scripts/add-seo-meta.py
"""
import html
import json
import re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://" + (ROOT / "CNAME").read_text().strip()
SITE_NAME = "Ohio Native Plant Guide"

# Pages with no data entry. Keep these short, plain, and true to the page.
MANUAL = {
    "index.html": "A field guide to Ohio native plants, the wildlife they support, and the habitats they build, with a QR-linked garden project.",
    "about.html": "About the Ohio Native Plant Guide: who made it, why it exists, and how the profiles are researched.",
    "contact.html": "Contact the Ohio Native Plant Guide with questions, corrections, or garden photos.",
    "plants/index.html": "Browse every Ohio native plant profile. Search by name, or filter by sun, moisture, bloom season, wildlife value, and garden use.",
    "wildlife/index.html": "Ohio native wildlife profiles: pollinators, birds, and other animals, and the native plants each one depends on.",
    "habitats/index.html": "Habitat guides for Ohio gardens, from woodland edge to rain garden, with the native plants that suit each one.",
    "plants/catmint.html": "Catmint is not native to Ohio, but it is a long-blooming bee and butterfly magnet. A candid look at its garden and wildlife value.",
}


def load(name):
    return json.loads((ROOT / "data" / name).read_text(encoding="utf-8"))


def clip(text, limit=158):
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return text
    cut = text[:limit]
    # prefer ending on a sentence
    m = max(cut.rfind(". "), cut.rfind("? "), cut.rfind("! "))
    if m > 70:
        return cut[: m + 1]
    cut = cut[: cut.rfind(" ")].rstrip(",;:-–— ")
    return cut + "…"


descriptions = dict(MANUAL)
for e in load("plants.json"):
    descriptions[f"plants/{e['url']}"] = e["description"]
for e in load("wildlife.json"):
    descriptions[f"wildlife/{e['url']}"] = e["description"]
for e in load("habitats.json"):
    descriptions[f"habitats/{e['url']}"] = e["summary"]


def pick_image(page: Path, text: str):
    """Absolute URL of a shareable image for this page, or None."""
    if page.parent.name != "plants":
        return None  # wildlife plates are inline SVG; habitats have no image
    cands = re.findall(r"images/[A-Za-z0-9._-]+\.(?:png|jpe?g)", text)
    plates = [c for c in cands if "plate" in c]
    gardens = [c for c in cands if "garden" in c]
    for c in plates + gardens:
        if (ROOT / c).is_file():
            return f"{BASE}/{quote(c)}"
    return None


def page_url(rel: str) -> str:
    if rel == "index.html":
        return BASE + "/"
    if rel.endswith("/index.html"):
        return f"{BASE}/{rel[:-10]}"
    return f"{BASE}/{rel}"


pages = sorted(
    p for p in ROOT.rglob("*.html")
    if not any(part in {".git", "node_modules"} for part in p.parts)
    and "images" not in p.relative_to(ROOT).parts[:1]
)

added, skipped, missing = 0, 0, []
sitemap = []
for page in pages:
    rel = page.relative_to(ROOT).as_posix()
    text = page.read_text(encoding="utf-8")
    m = re.search(r"<title>(.*?)</title>", text, re.S)
    if not m:
        continue
    if 'content="noindex' in text:  # redirect stubs for old QR codes
        continue
    sitemap.append(rel)
    if 'property="og:title"' in text:
        skipped += 1
        continue
    has_desc = 'name="description"' in text
    desc = descriptions.get(rel)
    if has_desc:  # keep share text identical to the page's own description
        dm = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', text)
        desc = html.unescape(dm.group(1)) if dm else desc
    if not desc:
        missing.append(rel)
        continue
    title = html.unescape(m.group(1)).strip()
    url = page_url(rel)
    img = pick_image(page, text)
    e = lambda s: html.escape(s, quote=True)
    lines = [] if has_desc else [f'  <meta name="description" content="{e(clip(desc))}" />']
    if 'rel="canonical"' not in text:
        lines.append(f'  <link rel="canonical" href="{e(url)}" />')
    lines += [
        f'  <meta property="og:site_name" content="{e(SITE_NAME)}" />',
        '  <meta property="og:type" content="website" />',
        f'  <meta property="og:title" content="{e(title)}" />',
        f'  <meta property="og:description" content="{e(clip(desc))}" />',
        f'  <meta property="og:url" content="{e(url)}" />',
    ]
    if img:
        lines += [
            f'  <meta property="og:image" content="{e(img)}" />',
            '  <meta name="twitter:card" content="summary_large_image" />',
        ]
    else:
        lines.append('  <meta name="twitter:card" content="summary" />')
    block = "\n".join(lines) + "\n"
    new = text[: m.end()] + "\n" + block.rstrip("\n") + text[m.end():]
    page.write_text(new, encoding="utf-8")
    added += 1

(ROOT / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{html.escape(page_url(r))}</loc></url>\n" for r in sitemap)
    + "</urlset>\n",
    encoding="utf-8",
)
(ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {BASE}/sitemap.xml\n")

print(f"metadata added: {added}; already had it: {skipped}; sitemap urls: {len(sitemap)}")
if missing:
    print("NO DESCRIPTION SOURCE for:", *missing, sep="\n  ")
