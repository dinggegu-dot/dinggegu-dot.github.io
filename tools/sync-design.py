"""更新公开演示。只读已构建的原版手册与两件样张，不遍历源目录。"""
import argparse
import base64
import json
import re
from pathlib import Path

DEST = Path(__file__).resolve().parents[1] / "design"


def once(s, old, new):
    if s.count(old) != 1:
        raise ValueError("请检查手册与公开版的接口 " + old[:60])
    return s.replace(old, new)


def public_files(src):
    html = (src / "index.html").read_text(encoding="utf-8")
    if re.findall(r'^<script [^>]*id="personal"[^>]*>(.*?)</script>', html, re.M | re.S) != ["null"]:
        raise ValueError("原版必须是无个人数据的空白构建")
    data = json.loads(html.split('<script id="resources" type="application/json">')[1].split("</script>")[0])
    out = {"dinge-ui.js": (src / "kit/dinge-ui.js").read_bytes()}
    pics = ["plates/" + item + ".jpg" for item in ("bay", "leaf", "fish", "field")]
    if len(data["photos"]) != len(pics):
        raise ValueError("图版数量已变化，请同步作品说明")
    for path, photo in zip(pics, data["photos"]):
        raw = base64.b64decode(photo.split("base64,")[1], validate=True)
        if not raw.startswith(b"\xff\xd8\xff") or raw != (src / path).read_bytes():
            raise ValueError("图版不匹配 " + path)
        out[path] = raw

    # 手册保持自包含，离线副本保留自己的首页。公开页的左上角返回作品。
    html = once(html, "dingegu.interface-notes/3", "dingge.interface-notes/web-1")
    html = once(html, "const brand=()=>go('home',mark()+'<span>Dinge Gu</span>',",
                """const studyRef=new URLSearchParams(location.search).get('from')
const studiesHref='../'+(['album','gallery','folio','collect','daylight','archive','review'].includes(studyRef)?'#'+studyRef:'')
const brand=()=>location.protocol==='file:' ? go('home',mark()+'<span>Dingge Gu</span>',""")
    html = once(html, "'brand','界面手记首页','back')",
                """'brand','界面手记首页','back') : '<a class="brand" data-feel="line" data-intent="back" href="'+studiesHref+'" aria-label="返回交互作品"><span data-press-face>'+mark()+'<span style="font-size:.77em">← 交互作品</span></span></a>'""")
    html = html.replace("<head>", '<head>\n<link rel="canonical" href="https://dinggegu-dot.github.io/design/library/">', 1)
    out["library/index.html"] = html.encode()
    for name in ("coast", "album"):
        page = data[name + "HTML"]
        if name == "album":
            page = once(page, "__ALBUM_STOCK__", json.dumps(pics))
        embedded = """<html lang="zh-CN" class="embedded">"""
        page = once(page, '<html lang="zh-CN">', embedded)
        page = once(page, "<head>", '<head>\n<meta name="robots" content="noindex">')
        # 页面内联于作品的版心，不另留四周边距。直接访问时仍能运行。
        page = once(page, "</style>", "\nhtml.embedded body>main{width:100%;max-width:1080px}\n</style>")
        out[name + ".html"] = page.encode()
    # 封面沿用车票里的同一段沿海铁路，仅取风景部分。
    svg = data["coastHTML"].split('<svg id="ticket"')[1].split('<path d="M24 468H756"')[0]
    svg = once(svg, 'viewBox="0 0 780 666"', 'viewBox="22 22 736 420"')
    out["coast.svg"] = ('<svg id="ticket"' + svg.rstrip() + "\n</g></svg>\n").encode()
    return out


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="已构建的界面手记目录")
    parser.add_argument("--check", action="store_true", help="仅比对")
    args = parser.parse_args()
    for name, content in public_files(args.source).items():
        target = DEST / name
        if args.check:
            if not target.is_file() or target.read_bytes() != content:
                raise SystemExit("未同步 " + name)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(content)
        print(name, len(content))
