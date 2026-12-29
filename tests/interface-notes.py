"""离线检查公开作品、手册、站内链接和 JavaScript 语法。需要 Python 3 和 Node。"""
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from subprocess import run
import xml.etree.ElementTree as ET
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://dinggegu-dot.github.io/"
DESIGN = ROOT / "design"
NAMES = ("bay", "leaf", "fish", "field")
PUBLIC = {
    "index.html", "library/index.html", "album.html", "coast.html", "coast.svg",
    "legacy.html", "showcase.css", "showcase.js", "dinge-ui.js", *("plates/" + n + ".jpg" for n in NAMES)
}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.scripts = {}
        self.ids = set()
        self.in_style = False
        self.css = ""
        self.collect = None
        self.path = path
        self.base = urljoin(ORIGIN, path)
        self.feed((ROOT / path).read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        att = dict(attrs)
        if "id" in att:
            assert att["id"] not in self.ids, (self.path, att["id"])
            self.ids.add(att["id"])
        if tag == "style":
            self.in_style = True
        if tag == "base":
            self.base = urljoin(self.base, att["href"])
        if tag == "script" and not att.get("src"):
            key = att.get("id", len(self.scripts))
            self.collect = key
            self.scripts[key] = [att.get("type", "text/javascript"), ""]
        for prop in ("src", "href", "data-file"):
            target = att.get(prop, "")
            if not target or target.startswith(("#", "data:", "mailto:", "tel:", "https://")):
                continue
            local = urlsplit(urljoin(self.base, target))
            assert local.hostname == "dinggegu-dot.github.io", (self.path, tag)
            assert (ROOT / unquote(local.path).lstrip("/")).exists(), (self.path, target)

    def handle_data(self, data):
        if self.in_style:
            self.css += data
        if self.collect is not None:
            self.scripts[self.collect][1] += data

    def handle_endtag(self, tag):
        if tag == "style":
            self.in_style = False
        if tag == "script":
            self.collect = None

    def check(self):
        # 内联 CSS 以文档 base 为准。不能在这里直接复用外部样式中含相对路径的纹理变量。
        css = self.css
        if "var(--yg-grain" in css:
            theme = (ROOT / "assets/yuguang.css").read_text()
            for variable, value in re.findall(r"(--yg-grain[\w-]*):\s*(url\([^)]+\))", theme):
                css = css.replace("var(" + variable + ")", value)
        for target in re.findall(r"""url\(\s*["']?([^"')\s]+)""", css):
            if target.startswith(("data:", "#", "https://")):
                continue
            local = urlsplit(urljoin(self.base, target))
            assert local.hostname == "dinggegu-dot.github.io", self.path
            assert (ROOT / unquote(local.path).lstrip("/")).is_file(), (self.path, target)
        for name, (kind, code) in self.scripts.items():
            if kind in ("application/json", "application/ld+json"):
                json.loads(code)
            else:
                run(["node", "--check", "-"], input=code, text=True, check=True)


def check_public():
    files = {f.relative_to(DESIGN).as_posix() for f in DESIGN.rglob("*") if f.is_file() and f.name != ".DS_Store"}
    assert files == PUBLIC, files.symmetric_difference(PUBLIC)
    pages = {}
    for name in sorted(files):
        path = DESIGN / name
        assert not path.is_symlink()
        if name.endswith(".jpg"):
            continue
        source = path.read_text(encoding="utf-8")
        assert not re.search(r"(/Users/|/private/|\.codex/|file:///|localhost:\d|127\.0\.0\.1:|github_pat_|ghp_[a-zA-Z0-9]{30})", source), name
        if name.endswith(".html"):
            pages[name] = Page("design/" + name)
            pages[name].check()
    ET.parse(DESIGN / "coast.svg")
    library = pages["library/index.html"].scripts
    assert json.loads(library["personal"][1]) is None
    data = json.loads(library["resources"][1])
    assert data["photos"] == ["../plates/" + n + ".jpg" for n in NAMES]
    for src in data["photos"]:
        plate = (DESIGN / "library" / src).resolve()
        assert plate.parent == DESIGN / "plates" and plate.read_bytes().startswith(b"\xff\xd8\xff")
    assert "first-edition" in pages["library/index.html"].ids
    assert "preparePlates" in library["desk"][1]
    records = re.findall(r"^ \['([a-z-]+)',[0-3],", library["data"][1], re.M)
    assert len(set(records)) == len(records) == 24, records
    app = (DESIGN / "showcase.js").read_text()
    cases = re.findall(r"^      id:'([a-z]+)',", app, re.M)
    assert cases == ["coast","album","gallery","folio","collect","daylight","archive","review"]
    refs = re.findall(r"ref:'([a-z-]+)'", app)
    assert len(refs) == 8 and set(refs).issubset(records)
    keys = re.findall(r"key:'(craft[a-z-]*)'", app)
    assert keys == ["craft","craft-folio","craft-button","craft-drag","craft-space","craft-play"]
    original = (ROOT / "assets/craft.js").read_text()
    assert all("id:'" + k + "'" in original for k in keys)
    for script in ["assets/scenes.js", "assets/craft.js", "assets/book.js", "assets/gallery.js", "design/dinge-ui.js", "design/showcase.js"]:
        run(["node", "--check", str(ROOT / script)], check=True)
    print("通过 · 公开文件清单、空白手册、四幅图版、八条路线、24 项手记、脚本语法与站内资源。")


def check_home():
    home = Page("index.html")
    home.check()
    source = (ROOT / "index.html").read_text()
    for anchor in ("entry-less", "entry-more", "entry-report", "ticket-entry", "entry-total"):
        assert anchor in home.ids
    assert len(re.findall(r'<a [^>]*href="design/"[^>]*data-notes', source)) == 4
    assert 'data-page="craft"' not in source
    # 首页脚本被延后时，原生链接和封面仍可直接显示，票价控件由绑定完成的脚本开启。
    assert re.search(r'<main id="home" class="[^"]*\bsnow-cover\b', source)
    assert re.search(r'<div id="screen"[^>]*>\s*<div class="still"><img [^>]*src="photos/DSCF3192.JPG"', source)
    assert '<a class="entry-main" href="design/"' in source and '<div class="entry-fare" hidden>' in source
    order = [source.index('src="' + s) for s in ("assets/i18n.js", "design/dinge-ui.js", "assets/ticket.js",
                                                   "assets/sandboxes.js", "assets/stage.js")]
    assert order == sorted(order)
    assert not re.search(r'<(?:script|iframe|img) [^>]*src="design/(?:library|plates|coast\.html|album\.html)', source)
    sitemap = ET.parse(ROOT / "sitemap.xml")
    urls = {node.text for node in sitemap.findall(".//{*}loc")}
    assert {ORIGIN, ORIGIN + "design/", ORIGIN + "design/library/"} <= urls
    for name in ("stage", "i18n", "ticket"):
        run(["node", "--check", str(ROOT / ("assets/" + name + ".js"))], check=True)
    print("通过 · 首屏入口、按需加载、结构化数据和站点地图。")


if __name__ == "__main__":
    check_public()
    check_home()
