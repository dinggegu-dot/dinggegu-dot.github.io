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


def online_library(html, data, pics):
    # 在线使用与印相室共用的 JPEG，离线副本和样张在导出时封入需要的原图。
    for photo, path in zip(data["photos"], pics):
        html = once(html, photo, "../" + path)
    tools = Path(__file__).resolve().parent
    packing = (tools / "plate-export.js").read_text(encoding="utf-8")
    first = (tools / "library-entry.html").read_text(encoding="utf-8")
    html = once(html, '<script id="desk">', '<script id="desk">\n' + packing)
    html = once(html, '\n<main id="content" tabindex="-1"></main>',
                '\n<main id="content" tabindex="-1">' + first + '</main>')
    html = once(html, "case 'download':downloadExample(used,local.opts);break",
                """case 'download':{
   const x=deep(used),opts=deep(local.opts)
   preparePlates(b,()=>downloadExample(x,opts),examplePlates(x))
   break
  }""")
    # 用相同的图版索引构建在线样张与离线 HTML，避免另维护组件映射。
    start = html.index(" const pagePhotos=")
    end = html.index(" const images=framed?'window.frameElement.plates'", start)
    selection = html[start:end]
    html = once(html, selection, " const include=examplePlates(item)\n")
    html = once(html, "function stageSrc(item,values,framed=false){",
                "function examplePlates(item){\n const key=item.base||item.id,isCase=asset.order.includes(key)\n"
                + selection + " return include\n}\nfunction stageSrc(item,values,framed=false){")
    html = once(html, "active=i;pre.textContent=pieces[i][3]();",
                """active=i
  fillSource(pre,[$('[data-do=copyPart]'),$('[data-do=downloadPart]')],pieces[i][3],i===2?examplePlates(x):[])
  """)
    html = once(html, "$('[data-do=saveProject]').onclick=()=>saveAsFile(projectArchive(cfg(),mode),"
                "'Dinge-UI-'+(side?'B':'A')+'.zip','application/zip')",
                """$('[data-do=saveProject]').onclick=e=>{
   const snapshot=deep(cfg()),index=mode,name='Dinge-UI-'+(side?'B':'A')+'.zip'
   preparePlates(e.currentTarget,()=>saveAsFile(projectArchive(snapshot,index),name,'application/zip'))
 }""")
    html = once(html, "full?saveAsFile(kitPage(o,getKit(o)),'蓝湾印制试算.html','text/html')",
                "full?preparePlates($('[data-do=saveStudy]'),()=>saveAsFile(kitPage(o,getKit(o)),"
                "'蓝湾印制试算.html','text/html'),[0])")
    for action in ("albumDownload", "confirmPack"):
        start = "$('[data-do=" + action + "]').onclick=()=>"
        old = start + html.split(start)[1].splitlines()[0]
        body = "preparePlates(e.currentTarget,()=>" + old[len(start):] + ")"
        html = once(html, old, start.replace("=()=>", "=e=>") + body)
    return html


def integrate_portfolio(html):
    """公开页在手记封面下挂载作品。单文件导出不依赖站点和嵌入页。"""
    html = once(html, "dingegu.interface-notes/3", "dingge.interface-notes/web-1")
    html = once(html, "const brand=()=>go('home',mark()+'<span>Dinge Gu</span>',",
                """const brand=()=>!window.NotesWorks ? go('home',mark()+'<span>Dingge Gu</span>',""")
    html = once(html, "'brand','界面手记首页','back')",
                """'brand','界面手记首页','back') : '<a class="brand" data-feel="line" data-intent="back" href="../../" aria-label="返回个人主页"><span data-press-face>'+mark()+'<span style="font-size:.77em">← 个人主页</span></span></a>'""")
    html = once(html, "{id:'patterns',title:'交互案例'", "{id:'patterns',title:'交互模式'")
    html = html.replace("交互精选", "组件练习")
    html = once(html, '<div class="heroButtons">',
                """<div class="heroButtons">${window.NotesWorks?go('work/coast','体验 8 件作品 '+ico('right',18),'primary seeWorks','体验 8 件交互作品','next'):''}""")
    html = once(html, "'primary enterSample','使用雾蓝调校海岸电车'",
                "window.NotesWorks?'labLink proofLink':'primary enterSample','使用雾蓝调校海岸电车'")
    html = once(html, "cta.style.setProperty('--f-fill',color.action)",
                "if(!window.NotesWorks)cta.style.setProperty('--f-fill',color.action)")
    html = once(html, "${go('all','浏览目录 '", "${window.NotesWorks?'':go('all','浏览目录 '")
    html = once(html, '${filmHero()}', '${filmHero()}${window.NotesWorks?.markup()||""}')
    html = once(html, "const [part,key,shade]=route.split('/')",
                """const [rawPart,key,shade]=route.split('/')
 const part=rawPart==='work'&&window.NotesWorks?'home':rawPart""")
    html = once(html, "if(part==='home'){startRoll();startStudies()}",
                """if(part==='home'){
   startRoll();startStudies()
   local.workJump=window.NotesWorks?.mount({
     flow:own,reserve,restore,start:rawPart==='work'?key:null,
     quiet:()=>book.quiet,
     selected:id=>{
       route='work/'+id
       history.replaceState(history.state,'','#'+route)
     }
   })
 }""")
    html = once(html, "if(a.hash==='#content'){screen.focus();return}",
                """if(a.hash==='#content'){screen.focus();return}
  if(a.hash.startsWith('#work/')&&local.workJump){local.workJump(a.hash.slice(6));return}""")
    css = (DEST / "showcase.css").read_text(encoding="utf-8")
    script = (DEST / "showcase.js").read_text(encoding="utf-8")
    html = html.replace("<head>", """<head>
<link rel="canonical" href="https://dinggegu-dot.github.io/design/library/">
<meta property="og:image" content="https://dinggegu-dot.github.io/design/plates/bay.jpg">""", 1)
    html = html.replace("</head>", '<style id="works-style">\n' + css + '</style>\n</head>', 1)
    return once(html, '<script id="main">',
                '<script id="online-works">\n' + script + '</script>\n<script id="main">')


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

    html = integrate_portfolio(online_library(html, data, pics))
    out["library/index.html"] = html.encode()
    for name in ("coast", "album"):
        page = data[name + "HTML"]
        page = once(page, "DingeUI.mount(root)", "DingeUI.mount(root,window.frameElement?.studyQuiet?{rate:0}:{})")
        page = once(page, "</style>", """html[data-still] *{transition:none!important;animation:none!important}
</style><script>if(window.frameElement?.studyQuiet)document.documentElement.dataset.still=''</script>""")
        if name == "album":
            page = once(page, "__ALBUM_STOCK__", json.dumps(pics))
            page = once(page, "img.alt=titles[i];img.src=url;", """const ink=['blue','green','red','yellow'][i]
   item.style.setProperty('--proof-ink','var(--dg-'+ink+')')
   item.dataset.proofLabel=folio(i+1)+'  /  04'
   item.dataset.waiting=''
   img.onload=()=>item.removeAttribute('data-waiting')
   img.onerror=()=>{item.dataset.proofLabel='图版暂时无法加载'}
   img.fetchPriority=i===state.index?'high':'auto'
   img.alt=titles[i];img.src=url;""")
            page = once(page, "sample.ariaHidden='true'", """sample.ariaHidden='true'
   sample.style.backgroundColor='var(--dg-'+ink+')'""")
            page = once(page, "</style>", """#plates>div[data-proof-label]::before{
  content:attr(data-proof-label);content:attr(data-proof-label) / "";
  position:absolute;inset:0;display:grid;place-items:center;z-index:1;opacity:0;pointer-events:none;
  color:#343f3e;font:italic 18px var(--dg-folio);letter-spacing:.09em;background:var(--dg-board);
  background:var(--dg-tooth),linear-gradient(140deg,#f1ece1,color-mix(in srgb,var(--proof-ink) 54%,white))
}
@media(prefers-reduced-motion:no-preference){
  #plates>div[data-proof-label]::before{transition:opacity .32s cubic-bezier(.18,.66,.26,1)}
}
#plates>div[data-waiting]::before{opacity:1;transition:none}
</style>""")
        embedded = """<html lang="zh-CN" class="embedded">"""
        page = once(page, '<html lang="zh-CN">', embedded)
        page = once(page, "<head>", '<head>\n<meta name="robots" content="noindex">')
        # 页面内联于作品的版心，不另留四周边距。直接访问时仍能运行。
        page = once(page, "</style>", "\nhtml.embedded body>main{width:100%;max-width:1080px}\n</style>")
        page = once(page, "</body>", "<script>window.frameElement?.studyReady?.()</script>\n</body>")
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
