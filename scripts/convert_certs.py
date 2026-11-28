import fitz  # PyMuPDF
import os

base = "C:/Users/Acer/Downloads/portofolio-dimas/public/certificates"
pdfs = [
    "sertifikat-kompeten-mobile.pdf",
    "sertifikat-django-intermediate.pdf",
    "sertifikat-data-science.pdf",
    "sertifikat-seminar-trc.pdf",
]

results = []
for name in pdfs:
    path = os.path.join(base, name)
    doc = fitz.open(path)
    page = doc[0]
    # start at ~1.5x zoom, then downscale so width is capped at 900px
    pix = page.get_pixmap(matrix=fitz.Matrix(1.5, 1.5), alpha=False)
    if pix.width > 900:
        zoom = 900 / pix.width
        pix = page.get_pixmap(matrix=fitz.Matrix(zoom * 1.5, zoom * 1.5), alpha=False)
    out = os.path.join(base, name.replace(".pdf", ".png"))
    pix.save(out)
    results.append((name, out, pix.width, pix.height, os.path.getsize(out)))
    doc.close()

for r in results:
    print(r[0], "->", os.path.basename(r[1]), f"{r[2]}x{r[3]}", f"{r[4]} bytes")
