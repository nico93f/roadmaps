#!/usr/bin/env python3
"""Inline fonts, VexFlow, data and app into a single self-contained page.

Output (into the parent directory):
  index.html     full standalone document — open this in a browser

Local only. Nothing here uploads, publishes or deploys anywhere.
"""
import base64, pathlib, sys

HERE = pathlib.Path(__file__).parent
OUT = HERE.parent
A = HERE / "assets"

def read(p, binary=False):
    return (A / p).read_bytes() if binary else (HERE / p).read_text(encoding="utf-8")

def b64(name):
    return base64.b64encode((A / name).read_bytes()).decode("ascii")

css = read("style.css")
for token, fname in (("__FONT_ARCHIVO__", "archivo.woff2"),
                     ("__FONT_PIAZZOLLA__", "piazzolla.woff2"),
                     ("__FONT_JBMONO__", "jbmono.woff2")):
    css = css.replace(token, b64(fname))

vex  = (A / "vexflow-bravura.js").read_text(encoding="utf-8")
data = read("data.js")
data_es = read("data.es.js")
app  = read("app.js")
tpl  = read("index.tpl.html")

for blob, name in ((vex, "vexflow"), (data, "data"), (data_es, "data.es"), (app, "app")):
    if "</script" in blob.lower():
        sys.exit(f"refusing to inline {name}: contains a </script sequence")

page = (tpl.replace("__CSS__", css)
           .replace("__VEXFLOW__", vex)
           .replace("__DATA__", data)
           .replace("__DATA_ES__", data_es)
           .replace("__APP__", app))

(OUT / "index.html").write_text(page, encoding="utf-8")
print(f"index.html {(OUT / 'index.html').stat().st_size / 1024:.0f} KB")
