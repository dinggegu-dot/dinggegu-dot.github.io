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
    assert library["online-works"][1].strip() == app.strip()
    main = library["main"][1]
    assert '${filmHero()}${window.NotesWorks?.markup()' in main
    assert main.index('${filmHero()}') < main.index('class="frontSection bookShelf"')
    assert 'href="../../" aria-label="返回个人主页"' in main
    old_entry = (DESIGN / "index.html").read_text()
    assert 'location.replace(url)' in old_entry and 'work/' in old_entry
    assert all("'" + name + "'" in old_entry for name in cases)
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
    # UI 设计通过现有导航进入。初始页面不挂载车票，也不预加载作品素材。
    assert not any(key == "ticket-entry" or key.startswith("entry-") for key in home.ids)
    assert not re.search(r'<(?:script|link|img|iframe) [^>]*(?:src|href)="(?:design/|assets/ticket\.)', source)
    assert len(re.findall(r'<a [^>]*href="design/library/"[^>]*data-notes', source)) == 3
    assert 'data-page="craft"' not in source
    assert re.search(r'<div id="screen"[^>]*>\s*<div class="still"><img [^>]*src="photos/DSCF3192.JPG"', source)
    stage = (ROOT / "assets/stage.js").read_text()
    assert "ticket-entry" not in stage and 'href="design/library/" class="u-line" id="about-to-craft"' in stage
    sitemap = ET.parse(ROOT / "sitemap.xml")
    urls = {node.text for node in sitemap.findall(".//{*}loc")}
    assert {ORIGIN, ORIGIN + "design/library/"} <= urls and ORIGIN + "design/" not in urls
    for name in ("stage", "i18n"):
        run(["node", "--check", str(ROOT / ("assets/" + name + ".js"))], check=True)
    print("通过 · 雪山封面、作品导航、按需加载、结构化数据和站点地图。")


if __name__ == "__main__":
    check_public()
    check_home()
