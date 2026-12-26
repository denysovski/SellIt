HERE=__import__('os').path.dirname(__import__('os').path.abspath(__file__))
import cv2,numpy as np,sys
from playwright.sync_api import sync_playwright
F=f'file://{HERE}/node_modules/'
ff=lambda n,p,w='100 900':f"@font-face{{font-family:'{n}';font-weight:{w};src:url({F}{p})}}"
CSS=ff('Archivo','@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2')+ff('ArchivoX','@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2').replace('100 900;','100 900;font-stretch:62% 125%;')+ff('IS','@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2')+ff('Inter','@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')+ff('VT','@fontsource/vt323/files/vt323-latin-400-normal.woff2')+ff('Unb','@fontsource/unbounded/files/unbounded-latin-800-normal.woff2')+ff('Syne','@fontsource/syne/files/syne-latin-800-normal.woff2')+'*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:Archivo;background-size:cover}.a{position:absolute}'
KR=''.join(f"@import url({F}@fontsource/black-han-sans/{x});" for x in ['400.css','index.css'][:1])
def bg(n): return f"<style>body{{background-image:url(file://{HERE}/{n})}}</style>"
P={}
P['_crt']=bg('out/_crt.png')+"""<div class=a style="font:86px VT;color:#fff;left:96px;top:80px">CH 04</div><div class=a style="font:86px VT;color:#fff;right:96px;top:80px">PLAY ▶</div><div class=a style="font:230px/0.8 VT;color:#ffe84a;left:92px;bottom:110px;letter-spacing:-6px">RUN<br>LATE</div>"""
P['trail-blur']=bg('out/trail-blur.png')+"""<div class=a style="font:900 italic 176px/.84 ArchivoX;font-stretch:125%;color:#f4f1ea;left:56px;top:64px;letter-spacing:-8px;transform:skewX(-9deg);transform-origin:0 100%">Early.</div><div class=a style="font:500 34px/1.3 Inter;color:#f4f1ea;left:60px;bottom:64px;width:520px">The 6 a.m. shoe.<br>Out on 12 March.</div>"""
P['risograph']=bg('out/risograph.png')+"""<div class=a style="font:900 190px/.8 ArchivoX;font-stretch:75%;color:#0f5fd6;mix-blend-mode:multiply;left:54px;top:52px;letter-spacing:-6px">SPRING<br>MARKET</div><div class=a style="font:700 34px/1.2 Archivo;color:#0f5fd6;left:60px;bottom:22px">Saturday, 9 to 2, the old tram depot</div>"""
P['dithering']=bg('out/dithering.png')+"""<div class=a style="font:120px/.8 VT;color:#ffe9b8;left:56px;bottom:56px">night<br>garden</div><div class=a style="font:44px/1 VT;color:#ffe9b8;right:56px;bottom:62px;text-align:right">open until<br>midnight</div>"""
P['one-bit-dither']=bg('out/one-bit-dither.png')+"""<div class=a style="font:88px/1 VT;color:#101010;left:52px;top:44px">Keeps cold.</div><div class=a style="font:88px/1 VT;color:#101010;right:52px;top:44px">24 h</div>"""
P['infrared']=bg('out/infrared.png')+"""<div class=a style="font:200px/.82 IS;color:#fff;left:56px;top:56px;letter-spacing:-6px">Another<br>kind of green</div>"""
P['silhouette']=bg('out/silhouette.png')+"""<div class=a style="font:900 142px/.82 ArchivoX;font-stretch:75%;color:#ffc65a;left:54px;bottom:44px;letter-spacing:-3px">FIRST LIGHT 10K</div>"""
P['datamosh']=bg('out/datamosh.png')+"""<div class=a style="font:800 150px/.86 Syne;color:#fff;mix-blend-mode:difference;left:50px;bottom:56px;letter-spacing:-7px">Between<br>frames</div>"""
P['z-depth']="""<style>body{background:#0a0820}</style><img class=a src=out/z-depth.png style="inset:0"><div class=a style="font:900 330px/.8 ArchivoX;font-stretch:75%;color:#fff;left:0;width:1080px;text-align:center;top:430px;letter-spacing:-14px">DEEP<br>FIELD</div><img class=a src=out/_zfront.png style="inset:0">"""
P['halftone']=bg('out/halftone.png')+"""<div class=a style="font:900 250px/.78 ArchivoX;font-stretch:62%;color:#e0261b;mix-blend-mode:multiply;left:44px;top:46px;letter-spacing:-6px">COLD<br>TILL<br>FIVE</div>"""
P['hyperbloom']=bg('out/hyperbloom.png')+"""<div class=a style="font:300px/.8 IS;color:#fff;left:0;width:1080px;text-align:center;top:520px;letter-spacing:-12px;text-shadow:0 0 60px #ff2e8888">Bloom</div>"""
P['acidwave']=bg('out/acidwave.png')+"""<svg class=a style="inset:0" width=1080 height=1350><path id=p d="M40 1180 C 260 1040 420 1330 640 1200 S 960 1100 1060 1210" fill=none /><text font-family=Unb font-weight=800 font-size=112 fill=#0b0b0d stroke=#c6ff00 stroke-width=14 paint-order=stroke textLength=1000><textPath href=#p>AFTER&#160;&#160;HOURS</textPath></text></svg>"""
P['y2k-futurism']="""<style>body{background:radial-gradient(60% 40% at 50% 46%,#f7fcff,#a9d6ff 45%,#2f7de0 82%,#0d3f9e)}</style><div class=a style="inset:90px;border:3px solid #ffffffb0;border-radius:90px"></div><div class=a style="width:900px;height:900px;border-radius:50%;left:90px;top:225px;background:radial-gradient(circle at 32% 24%,#ffffffcc,#ffffff22 40%,#1b5cc033 78%,#ffffff99);"></div><img class=a src=base/y2k.png style="inset:0;clip-path:inset(0 0 300px 0)"><div class=a style="font:800 44px Unb;color:#fff;left:0;width:1080px;text-align:center;top:1105px">hello, tomorrow</div>"""
P['k-design']=f"""<style>@import url({F}@fontsource/black-han-sans/index.css);body{{background:#1d39c4}}</style><div class=a style="width:900px;height:900px;border-radius:50%;background:#ffd6e4;left:90px;top:170px"></div><div class=a style="font:560px/1 'Black Han Sans';color:#ff4b2e;left:22px;top:20px">꽃</div><div class=a style="font:560px/1 'Black Han Sans';color:#ffb31a;right:22px;bottom:30px">집</div><img class=a src=base/kflower.png style="left:150px;top:210px;width:780px"><div class=a style="font:700 38px/1.25 Archivo;color:#fff;left:60px;bottom:60px">Flower house<br>Seoul, every morning</div>"""
P['dreamspace']=bg('out/dreamspace.png')+"""<div class=a style="font:128px/.9 IS;color:#7a4a72;left:0;width:1080px;text-align:center;top:64px;letter-spacing:-3px">Stay a little longer</div>"""
P['fish-eye']=bg('out/fish-eye.png')+"""<div class=a style="font:900 120px/.8 ArchivoX;font-stretch:125%;color:#ffe23d;left:40px;bottom:36px;letter-spacing:-6px">UP CLOSE</div>"""
P['wireframe-render']=bg('out/wireframe-render.png')+"""<div class=a style="font:500 200px/.8 Inter;color:#e9f1ff;left:52px;top:64px;letter-spacing:-12px">noll</div><div class=a style="font:400 32px/1.35 Inter;color:#b8c4d6;left:60px;bottom:60px">One wall of steel,<br>one of vacuum,<br>one of steel.</div>"""
P['neo-brutalism']="""<style>body{background:#8ee3c8}.b{border:9px solid #111;box-shadow:18px 18px 0 #111}</style><div class="a b" style="left:54px;top:54px;width:940px;height:700px;background:#ff90c2;overflow:hidden"><img src=base/swiss.png style="position:absolute;width:760px;left:300px;top:-120px"></div><div class="a b" style="left:54px;top:690px;background:#fff;padding:22px 34px 30px;font:900 150px/.86 Archivo;letter-spacing:-7px">Water,<br>but loud.</div><div class="a b" style="right:68px;bottom:70px;background:#ffd400;padding:30px 44px;font:900 62px/1 Archivo">Buy it, 39 €</div><div class="a b" style="left:54px;bottom:70px;background:#6d5cff;color:#fff;padding:30px 36px;font:800 44px/1.05 Archivo">Dishwasher?<br>Yes.</div>"""
P['neo-swiss']="""<style>body{background:#ececea}</style><div class=a style="font:600 330px/.76 Inter;letter-spacing:-26px;left:34px;top:70px;color:#0e0e0f">Noll<br><span style="margin-left:266px;color:#ff3a20">500</span></div><img class=a src=base/swiss.png style="width:860px;left:235px;top:330px"><div class=a style="left:54px;right:54px;bottom:54px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;font:500 27px/1.3 Inter;color:#0e0e0f"><div>Steel bottle</div><div>500 ml<br>312 g</div><div></div><div>From 12 March<br>39 €</div></div>"""
P['embossing']=None;P['typographic-lines']=None
only=sys.argv[1:]
# front layer for z depth
z=cv2.imread('base/depth_z.png')[...,0]; im=cv2.imread('out/z-depth.png'); m=(z>222).astype(np.uint8)*255; cv2.imwrite('out/_zfront.png',np.dstack([im,m]))
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1350})
    def snap(h,o):
        open('t.html','w').write(f'<!doctype html><meta charset=utf-8><style>{CSS}</style>{h}'); pg.goto(f'file://{HERE}/t.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=o)
    for k,h in P.items():
        if only and k not in only: continue
        if k=='embossing':
            snap("""<style>body{background:#fff}</style><div class=a style="font:900 470px/.74 ArchivoX;font-stretch:75%;left:0;width:1080px;text-align:center;top:190px;letter-spacing:-18px">NO<br>LL</div><div class=a style="left:120px;right:120px;top:1010px;height:10px;background:#000"></div><div class=a style="font:italic 84px/1 IS;left:0;width:1080px;text-align:center;top:1060px">keeps its word</div>""",'t.png')
            a=1-cv2.imread('t.png',0).astype(np.float32)/255; hh=cv2.GaussianBlur(a,(0,0),3)*13+cv2.GaussianBlur(a,(0,0),9)*8
            n=np.random.default_rng(2).random((1350,1080)).astype(np.float32); hh+=cv2.GaussianBlur(n,(0,0),1.1)*1.6+cv2.GaussianBlur(n,(0,0),4)*4
            gx=cv2.Sobel(hh,-1,1,0)/8; gy=cv2.Sobel(hh,-1,0,1)/8; q=np.sqrt(gx*gx+gy*gy+1); L=(-gx*-.55-gy*-.65+.62)/q/1.05
            L=np.clip(.52+L*.62,0,1.12); ao=1-.10*(cv2.GaussianBlur(a,(0,0),26)-a*.4); c=np.array([222,232,238],np.float32); o=L[...,None]*c*ao[...,None]; cv2.imwrite(f'fin/{k}.png',np.clip(o,0,255)); continue
        if k=='typographic-lines':
            im=cv2.imread('base/bottle_cut.png',-1); al=im[...,3]/255.; l=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2GRAY)/255.; v=np.clip(al*(1.35-l),0,1); R_,C=62,96; v=np.clip(al*(1.1-l*1.15)+al*.22,0,1); v=cv2.warpAffine(v,np.float32([[1.32,0,-173],[0,1.32,-165]]),(1080,1350)); v=cv2.resize(v,(C,R_),interpolation=cv2.INTER_AREA)
            t='still cold at five in the afternoon and still yours in ten years '; i=0; rows=''
            for r in range(R_):
                s=''
                for c in range(C):
                    ch=t[i%len(t)]; i+=1; w=v[r,c]; s+=f"<b style='font-weight:{int(100+800*min(1,w**1.5*1.3))};color:rgba(20,16,60,{.13+.87*min(1,w**1.3*1.25):.2f})'>{'&nbsp;' if ch==' ' else ch}</b>"
                rows+=f'<div>{s}</div>'
            snap(f"<style>body{{background:#ff6d4a}}.g{{left:36px;top:36px;width:1008px}}.g div{{display:grid;grid-template-columns:repeat({C},10.5px);height:20.6px;font:20px/20.6px Archivo}}.g b{{text-align:center}}</style><div class='a g'>{rows}</div>",f'fin/{k}.png'); continue
        o=f'fin/{k}.png'; snap(h,o)
        if k=='_crt':
            src=open('post.py').read(); pre=src[:src.index('trail()\n')]; ns={}; exec(pre+src[src.index('def barrel'):src.index("cv2.imwrite('out/_crt")]+src[src.index('def crt'):src.index('# riso')],ns); cv2.imwrite('fin/crt-distortion.png',np.clip(ns['crt'](cv2.imread(o)),0,255))
