#!/usr/bin/env python3
"""Builds the downloadable CV PDFs from cv/*.md with headless Chrome."""
import html, re, subprocess, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAME = "Jose-Angel-Sanchez-Morales-CV"
CSS = """@page { size: Letter; margin: 13mm 15mm; }
body { font: 9.6pt/1.4 'Roboto Slab', Georgia, serif; color: #111; margin: 0; }
h1 { font-size: 20pt; margin: 0 0 1mm; } h2 { font-size: 11.5pt; text-transform: uppercase; border-bottom: 1.5px solid #111; margin: 4mm 0 2mm; }
h3 { font-size: 10pt; margin: 2.5mm 0 0; } h2, h3 { break-after: avoid; } p { margin: 0 0 1mm; } ul { margin: 1mm 0; padding-left: 4.5mm; } li { break-inside: avoid; }
.date { color: #555; break-after: avoid; }"""


def inline(text):
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", html.escape(text, quote=False))


def to_html(markdown):
    out, in_list, after_job = [], False, False
    for line in markdown.splitlines():
        if not line.strip():
            continue
        item = line.startswith("- ")
        if item != in_list:
            out.append("<ul>" if item else "</ul>")
            in_list = item
        heading = re.match(r"(#{1,3}) (.+)", line)
        if item:
            out.append(f"<li>{inline(line[2:])}</li>")
        elif heading:
            level = len(heading[1])
            out.append(f"<h{level}>{inline(heading[2])}</h{level}>")
        else:
            # the line right under a job title is its dates
            out.append(f'<p{" class=date" if after_job else ""}>{inline(line)}</p>')
        after_job = line.startswith("### ")
    if in_list:
        out.append("</ul>")
    return "\n".join(out)


assert to_html("### A\nx\n- **b**") == "<h3>A</h3>\n<p class=date>x</p>\n<ul>\n<li><strong>b</strong></li>\n</ul>"

with tempfile.TemporaryDirectory() as tmp:
    for lang, suffix in (("en", ""), ("es", "-ES")):
        page = Path(tmp, f"{lang}.html")
        body = to_html((ROOT / "cv" / f"cv.{lang}.md").read_text())
        page.write_text(f'<!doctype html><html lang="{lang}"><meta charset="utf-8"><title>Jose Angel Sanchez Morales CV</title><style>{CSS}</style>{body}')
        pdf = ROOT / "public" / f"{NAME}{suffix}.pdf"
        subprocess.run(["google-chrome", "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                        f"--print-to-pdf={pdf}", page.as_uri()], check=True, capture_output=True, timeout=90)
        print(pdf.name, len(re.findall(rb"/Type\s*/Page\b", pdf.read_bytes())), "pages")
