# Genera la tarjeta de Tesis a partir de lo que dice index.html (teléfonos, servicios y dirección).
# Lo ejecuta solo .github/workflows/tarjeta.yml cada vez que cambia la página.
import base64, html, io, itertools, os, pathlib, re, tempfile
import numpy as np, qrcode, barcode
from barcode.writer import SVGWriter
from PIL import Image
from playwright.sync_api import sync_playwright

R = pathlib.Path(__file__).resolve().parent
T = pathlib.Path(tempfile.mkdtemp())

with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(java_script_enabled=False)
    pg.route(re.compile("^https?://"), lambda r: r.abort())
    pg.goto((R / "index.html").as_uri(), wait_until="domcontentloaded")
    datos = pg.evaluate("""() => ({
      tels: [...document.querySelectorAll('#contacto li a[href^="https://wa.me/"]')].map(a => [a.textContent.trim(), a.getAttribute('href').split('?')[0]]),
      serv: [...document.querySelectorAll('#servicios ul.services > li')].flatMap(li => (li.dataset.tarjeta || li.querySelector('h3')?.textContent || '').split('|')).map(s => s.trim()).filter(Boolean),
      base: document.querySelector('link[rel=canonical]')?.href
    })""")
    nav.close()
numeros = list(dict(datos["tels"]).items())
serv, base = datos["serv"], datos["base"]
if not numeros or not serv or not base:
    raise SystemExit("No encontré teléfonos, servicios o dirección en index.html; se conserva la tarjeta anterior.")
tels = " <b>•</b> ".join(html.escape(n) for n, _ in numeros)
serv = [html.escape(s) for s in serv]
corta = base.split("://")[1].rstrip("/")

# logo para fondo oscuro: sin fondo blanco, azul -> blanco
l=np.array(Image.open(R/'logo.webp').convert('RGB')).astype(float)
dist=255-l.min(axis=2); alpha=np.clip((dist-14)*2.2,0,255)
gold=(l[...,0]>l[...,2]+30)
out=np.zeros(l.shape[:2]+(4,))
out[...,:3]=np.where(gold[...,None],l,[255,255,255]); out[...,3]=alpha
n=out.copy(); n[...,:3]=np.where(gold[...,None],l,[15,30,58])
Image.fromarray(n.astype('uint8'),'RGBA').crop(Image.fromarray(out.astype('uint8'),'RGBA').getbbox()).save(T/'logo-oscuro.png')
def b64(f,m='image/png'): return f'data:{m};base64,'+base64.b64encode(open(f,'rb').read()).decode()
# QR con puntos redondeados y esquinas doradas
q=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H,border=0)
q.add_data(base+'?c=QR-TESIS'); q.make(fit=True)
M=q.get_matrix(); N=len(M); c=N/2; hole=N*0.13
s=[]
def ojo(x,y): return (x<7 and y<7) or (x>=N-7 and y<7) or (x<7 and y>=N-7)
for y,row in enumerate(M):
    for x,v in enumerate(row):
        if v and not ojo(x,y) and not (abs(x+.5-c)<hole and abs(y+.5-c)<hole):
            s.append(f'<rect x="{x+.04}" y="{y+.04}" width=".92" height=".92" rx=".38"/>')
for x,y in ((0,0),(N-7,0),(0,N-7)):
    s.append(f'<rect x="{x+.5}" y="{y+.5}" width="6" height="6" rx="1.7" fill="none" stroke="#0F1E3A" stroke-width="1"/><rect x="{x+2}" y="{y+2}" width="3" height="3" rx=".9" fill="#7a5a1c"/>')
qr=f'<svg viewBox="0 0 {N} {N}" fill="#0F1E3A">{"".join(s)}<image href="{b64(T/"logo-oscuro.png")}" x="{c-hole+.4}" y="{c-hole+.4}" width="{2*hole-.8}" height="{2*hole-.8}"/></svg>'
code=barcode.get('code128',base+'?c=BAR-TESIS',writer=SVGWriter())
mods=code.build()[0]; x=0; bars=[]
import itertools
for k,gr in itertools.groupby(mods):
    w=len(list(gr))
    if k=='1': bars.append(f'<rect x="{x}" width="{w}" height="10"/>')
    x+=w
bar=f'<svg viewBox="0 0 {x} 10" preserveAspectRatio="none" fill="#0F1E3A" shape-rendering="crispEdges">{"".join(bars)}</svg>'
f=os.environ.get('FUENTES','node_modules/@fontsource')
faces=''.join(f"@font-face{{font-family:M;font-weight:{w};src:url({b64(f'{f}/montserrat/files/montserrat-latin-{w}-normal.woff2','font/woff2')})}}" for w in (400,500,600,700))
faces+=f"@font-face{{font-family:P;font-weight:600;src:url({b64(f'{f}/playfair-display/files/playfair-display-latin-600-normal.woff2','font/woff2')})}}"
wa='<svg viewBox="0 0 24 24" width="26" height="26"><path fill="#25D366" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Z"/><path fill="#fff" d="M8.600 7.300c.200 0 .500 0 .700.500l.900 2.100c.100.200 0 .400-.100.600l-.700.800c.800 1.500 2 2.700 3.600 3.400l.700-.900c.200-.200.400-.200.600-.100l2 1c.300.100.400.300.300.600-.200 1.100-1.200 1.800-2.200 1.800-3.500 0-7.400-3.800-7.400-7.100 0-1.100.700-2.300 1.600-2.700Z"/></svg>'
css=faces+'''
*{margin:0;padding:0;box-sizing:border-box}
body{width:960px;height:560px;overflow:hidden;font-family:M}
.card{position:relative;width:960px;height:560px;overflow:hidden}
.card>*{position:absolute}
.oro{background:linear-gradient(105deg,#8a6420 0%,#f7e3a1 18%,#b8893b 34%,#fff4c4 50%,#c49a45 66%,#f5dd98 82%,#96702a 100%)}
.txt-oro{background:linear-gradient(105deg,#d9b45f 0%,#fff1bd 25%,#c99f48 48%,#fff7d1 70%,#cfa650 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.marco{inset:50px;border-radius:20px;padding:2.500px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor}
.chi{position:absolute;width:var(--t);height:var(--t);background:radial-gradient(circle,#fff 0 6%,rgba(255,236,170,.75) 12%,transparent 34%);transform:translate(-50%,-50%)}
.chi::before,.chi::after{content:"";position:absolute;left:50%;top:50%;width:100%;height:1.500px;background:linear-gradient(90deg,transparent,#fff,transparent);transform:translate(-50%,-50%)}
.chi::after{transform:translate(-50%,-50%) rotate(90deg)}
.pol{position:absolute;border-radius:50%;background:#f7e3a1}
.brillo{inset:0;pointer-events:none;mix-blend-mode:soft-light;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 42%,transparent 50%,transparent 62%,rgba(255,255,255,.3) 68%,transparent 76%)}
'''
front=f'''<style>{css}
.f{{background:#fff;color:#0F1E3A}}
.f .txt-oro{{background-image:linear-gradient(105deg,#7d5a17,#b8893b 30%,#8a6420 55%,#c49a45 78%,#7d5a17)}}
.f .chi,.b .chi{{background:radial-gradient(circle,#c89b3c 0 7%,rgba(214,170,70,.55) 13%,transparent 34%)}}
.f .chi::before,.f .chi::after{{background:linear-gradient(90deg,transparent,#b8893b,transparent)}}
.f .pol{{background:#c9a14e}}
.ondas{{inset:0;opacity:.45}}
.logo{{left:84px;top:84px;height:150px;filter:drop-shadow(0 3px 6px rgba(15,30,58,.18))}}
h1{{left:84px;top:262px;font:600 43px/1.17 P}}
.niv{{left:84px;top:382px;font:600 15.500px M;letter-spacing:3.500px}}
.ray{{left:84px;top:418px;width:90px;height:3px;border-radius:3px}}
.tel{{left:84px;top:446px;display:flex;align-items:center;gap:12px;font:700 25px M;white-space:nowrap}}
.tel b{{color:#b8893b}}
.halo{{left:560px;top:74px;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(232,190,90,.45),rgba(232,190,90,.14) 52%,transparent 70%)}}
.aro{{left:578px;top:110px;width:306px;height:306px;border-radius:50%;border:5px solid transparent;background:radial-gradient(circle at 50% 40%,#f6e7bd,#d9b66a 100%) padding-box,linear-gradient(105deg,#8a6420,#f7e3a1 25%,#b8893b 50%,#fff4c4 70%,#96702a) border-box}}
.conejo{{right:76px;bottom:51px;height:432px;filter:drop-shadow(0 0 3px rgba(122,90,28,.55)) drop-shadow(0 12px 16px rgba(60,42,10,.35))}}
.piso{{left:600px;top:505px;width:260px;height:3px;border-radius:50%;box-shadow:0 0 22px 5px rgba(150,112,42,.28)}}
</style><div class="card f">
<svg class="ondas" viewBox="0 0 960 560" fill="none" stroke="#c9a14e" stroke-width=".8">{"".join(f'<path d="M-20 {470+i*9} C 240 {350+i*14}, 520 {640-i*6}, 990 {300+i*17}"/>' for i in range(11))}</svg>
<div class="halo"></div><div class="aro"></div><div class="piso"></div>
<img class="conejo" src="{b64(R/'tarjeta-conejo.webp','image/webp')}">
<img class="logo" src="{b64(T/'logo-oscuro.png')}">
<h1>Asesoría académica<br><span class="txt-oro">e investigación</span></h1>
<div class="niv txt-oro">GRADO · MAESTRÍA · DOCTORADO</div><div class="ray oro"></div>
<div class="tel">{wa}{tels}</div>
<div class="marco oro"></div><div class="brillo"></div>
</div>'''
back=f'''<style>{css}
.b{{background:#fff;color:#0F1E3A}}
.top{{left:0;top:0;width:960px;height:38px}} .bot{{left:0;bottom:0;width:960px;height:38px}}
.logo{{left:80px;top:74px;height:112px}}
h2{{left:236px;top:88px;font:600 31px/1.2 P}} .sub{{left:236px;top:174px;font:600 12.500px M;letter-spacing:2.800px;color:#8a6420}}
ul{{left:80px;top:226px;list-style:none;display:grid;grid-template-columns:auto auto;grid-auto-flow:column;grid-template-rows:repeat(3,auto);gap:17px 34px;font:500 19px M;white-space:nowrap}}
li::before{{content:"";display:inline-block;width:9px;height:9px;margin:0 12px 2px 0;background:#b8893b}}
.qrm{{left:660px;top:58px;width:220px;height:220px;border-radius:18px;padding:5px}}
.qri{{width:100%;height:100%;background:#fff;border-radius:14px;padding:14px}} .qri svg{{display:block;width:100%;height:100%}}
.esc{{left:644px;top:288px;width:252px;text-align:center;font:700 15px M;letter-spacing:2px}}
.cj{{left:724px;bottom:140px;height:110px;filter:drop-shadow(0 8px 10px rgba(80,55,10,.35))}}
.tel{{left:80px;top:366px;display:flex;align-items:center;gap:11px;font:700 24px M;white-space:nowrap}} .tel b{{color:#b8893b}}
.bar{{border:1px solid #eee3c4;left:80px;top:420px;width:800px;height:62px;background:#fff;border-radius:8px;padding:8px 24px}} .bar svg{{display:block;width:100%;height:100%}}
.url{{left:80px;top:490px;width:800px;text-align:center;font:500 14px M;letter-spacing:3px;color:#42506e}}
</style><div class="card b">
<div class="top oro"></div><div class="bot oro"></div>
<img class="logo" src="{b64(T/'logo-oscuro.png')}">
<h2>Asesoría académica<br>e investigación</h2><div class="sub">100 % ONLINE</div>
<ul>{"".join(f"<li>{x}</li>" for x in serv)}</ul>
<div class="qrm oro"><div class="qri">{qr}</div></div>
<div class="esc">ESCANEA Y VISÍTANOS</div>
<img class="cj" src="{b64(R/'tarjeta-conejo.webp','image/webp')}">
<div class="tel">{wa}{tels}</div>
<div class="bar">{bar}</div><div class="url">{corta}</div>
</div>'''

# Ajusta el tamaño de letra si hay más servicios o teléfonos de lo habitual
AJUSTE = """() => {
  const u = document.querySelector('ul');
  if (u) { u.style.gridTemplateRows = `repeat(${Math.ceil(u.children.length / 2)},auto)`;
    let f = 19, g = 17;
    while (f > 8 && (u.offsetLeft + u.offsetWidth > 640 || u.offsetTop + u.offsetHeight > 356)) { f -= .5; g = Math.max(2, g - 2); u.style.fontSize = f + 'px'; u.style.rowGap = g + 'px'; } }
  const t = document.querySelector('.tel'), max = u ? 640 : 570;
  let s = parseFloat(getComputedStyle(t).fontSize);
  while (s > 10 && t.offsetLeft + t.offsetWidth > max) t.style.fontSize = (s -= .5) + 'px';
}"""
caras = []
with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": 960, "height": 560}, device_scale_factor=2.4)
    for cuerpo in (front, back):
        h = T / "cara.html"
        h.write_text('<meta charset="utf-8">' + cuerpo, encoding="utf-8")
        pg.goto(h.as_uri())
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(600)
        pg.evaluate(AJUSTE)
        caras.append(Image.open(io.BytesIO(pg.screenshot())).convert("RGB"))
    nav.close()
for cara, nombre in zip(caras, ("frente", "reverso")):
    recorte = cara.crop((72, 72, 2304 - 72, 1344 - 72)).resize((1600, 889), Image.LANCZOS)
    recorte.save(R / f"tarjeta-tesis-{nombre}.jpg", quality=90, optimize=True)
    if nombre == "frente":
        recorte.resize((1200, 667), Image.LANCZOS).save(R / "tarjeta-vista.jpg", quality=88)
caras[0].save(R / "tarjeta-tesis-imprenta.pdf", resolution=2304 / (96 / 25.4), save_all=True, append_images=caras[1:])

# La página de la tarjeta usa siempre el número principal
t = (R / "tarjeta.html").read_text(encoding="utf-8")
num, enlace = numeros[0]
t = re.sub(r'(og:description" content="[^"]*?WhatsApp )[^"]*?(\.">)', lambda m: m[1] + html.escape(num) + m[2], t)
t = re.sub(r'href="https://wa\.me/\d+">Escribir a Tesis', lambda m: f'href="{html.escape(enlace)}">Escribir a Tesis', t)
(R / "tarjeta.html").write_text(t, encoding="utf-8")
print("Tarjeta generada:", [n for n, _ in numeros], serv, base)
