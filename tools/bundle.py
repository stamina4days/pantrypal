#!/usr/bin/env python3
"""Makes the published site load faster by joining files together.

Usage:   python3 tools/bundle.py <site folder>

It changes the copy in <site folder> only, never the files you edit:
  - every script in index.html becomes one file, js/app.js, in the same order
  - every style sheet in index.html becomes one file, css/app.css, with picture paths fixed
  - every page in js/boot/manifest.js goes into one file, screens/bundle.json
  - index.html loads the two joined files instead of the separate ones
  - offline-files.js lists the joined files instead of the separate ones

The GitHub workflow in .github/workflows/publish.yml runs this on every push, so the live site gets the joined
files while the repo keeps the separate ones for editing. The app still works without this step: the loader falls
back to fetching each page on its own when screens/bundle.json isn't there."""
import json, os, posixpath, re, sys

if len(sys.argv) != 2:
    sys.exit(__doc__)
site = os.path.abspath(sys.argv[1])

def read(p):
    with open(os.path.join(site, p), encoding="utf-8") as f:
        return f.read()

def write(p, s):
    with open(os.path.join(site, p), "w", encoding="utf-8") as f:
        f.write(s)

def need(p):
    if not os.path.isfile(os.path.join(site, p)):
        sys.exit("Missing file: " + p)

html = read("index.html")

# Scripts, in the order index.html runs them. Outside scripts (like analytics) stay as they are.
script_re = re.compile(r'[ \t]*<script src="(?!https?:)([^"]+)" defer></script>\n')
scripts = script_re.findall(html)
if len(scripts) < 20:
    sys.exit("Found only %d scripts in index.html. Has its layout changed?" % len(scripts))
parts = ['"use strict";\n']
for p in scripts:
    need(p)
    parts.append("\n/* ---- %s ---- */\n%s\n;" % (p, read(p).rstrip()))
write("js/app.js", "".join(parts) + "\n")
first = [True]
def one_script(m):
    if first[0]:
        first[0] = False
        return '<script src="js/app.js" defer></script>\n'
    return ""
html = script_re.sub(one_script, html)

# Style sheets, in order, with url(...) paths rewritten to work from css/app.css
link_re = re.compile(r'[ \t]*<link rel="stylesheet" href="(css/[^"]+)">\n')
sheets = link_re.findall(html)
if len(sheets) < 10:
    sys.exit("Found only %d style sheets in index.html." % len(sheets))
# A quoted url("...") is matched whole, so a picture written inline (data:...) keeps the url(#n) inside it as is
url_re = re.compile(r'url\(\s*(?:"([^"]*)"|\'([^\']*)\'|([^)\s"\']*))\s*\)')
css = []
for p in sheets:
    need(p)
    base = posixpath.dirname(p)
    def fix(m, base=base):
        if m.group(1) is not None: q, u = '"', m.group(1)
        elif m.group(2) is not None: q, u = "'", m.group(2)
        else: q, u = "", m.group(3)
        if not u or re.match(r"^(data:|https?:|/|#|%23)", u):
            return m.group(0)
        target = posixpath.normpath(posixpath.join(base, u))
        return "url(%s%s%s)" % (q, posixpath.relpath(target, "css"), q)
    css.append("/* ---- %s ---- */\n%s\n" % (p, url_re.sub(fix, read(p))))
write("css/app.css", "".join(css))
first = [True]
def one_sheet(m):
    if first[0]:
        first[0] = False
        return '<link rel="stylesheet" href="css/app.css">\n'
    return ""
html = link_re.sub(one_sheet, html)
write("index.html", html)

# Pages: the same lists the loader uses
man = read("js/boot/manifest.js")
pages = []
for name in ("PP_TABS", "PP_PAGES"):
    m = re.search(name + r"\s*=\s*\[(.*?)\]", man, re.S)
    if not m:
        sys.exit("Couldn't read %s in js/boot/manifest.js" % name)
    pages += re.findall(r'"([^"]+)"', m.group(1))
bundle = {}
for p in pages:
    need(p)
    bundle[p] = read(p)
write("screens/bundle.json", json.dumps(bundle, ensure_ascii=False, separators=(",", ":")))

# Offline list: the joined files take the place of the separate ones
off = read("offline-files.js")
m = re.search(r"OFFLINE_FILES = (\[.*?\]);", off, re.S)
files = json.loads(m.group(1))
joined_js, joined_css, joined_pages = set(scripts), set(sheets), set(pages)
files = [f for f in files if f not in joined_js and f not in joined_css and f not in joined_pages]
files += ["js/app.js", "css/app.css", "screens/bundle.json"]
files = sorted(set(files), key=lambda f: (f != "./", f))
write("offline-files.js", off[:m.start(1)] + json.dumps(files, indent=1) + off[m.end(1):])

print("Joined %d scripts, %d style sheets, and %d pages." % (len(scripts), len(sheets), len(pages)))
