"""Builds the AD logo set from source-concept-1.svg (underline) + a swash-free favicon from Instrument Serif A/D.
Run: python3 build_logo.py  (needs fontTools+brotli, Pillow, google-chrome for PNG raster)"""
import re, subprocess, os, tempfile
from fontTools.svgLib.path import parse_path
from fontTools.pens.boundsPen import ControlBoundsPen, BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image

HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(os.path.dirname(HERE))
INK='#26221c'; CREAM='#f4ede2'; NIGHT='#0e1c2b'

src=open(HERE+'/source-concept-1.svg').read()
D=re.search(r' d="([^"]*)"',src).group(1)

def bbox_of_svgpath(d):
    bp=BoundsPen(None); parse_path(d,bp); return bp.bounds
bx0,by0,bx1,by1=bbox_of_svgpath(D)
BW,BH=bx1-bx0,by1-by0
print('mark bbox',bx0,by0,bx1,by1,BW,BH)

def mark_svg(fill,pad=0.0,bg=None,rx=0,size=None,title='AD monogram'):
    """tight-cropped mark with fractional padding (relative to width); bg tile optional (square)."""
    if bg:
        S=1000; inner=S*(1-2*pad); sc=inner/BW
        w=BW*sc; h=BH*sc; tx=(S-w)/2-bx0*sc; ty=(S-h)/2-by0*sc
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" role="img" aria-label="{title}"><title>{title}</title>'
                f'<rect width="{S}" height="{S}" rx="{rx}" fill="{bg}"/>'
                f'<path fill="{fill}" transform="translate({tx:.2f} {ty:.2f}) scale({sc:.5f})" d="{D}"/></svg>')
    p=pad*BW
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{bx0-p:.1f} {by0-p:.1f} {BW+2*p:.1f} {BH+2*p:.1f}" role="img" aria-label="{title}"><title>{title}</title>'
            f'<path fill="{fill}" d="{D}"/></svg>')

# ---- favicon (swash-free): Instrument Serif A + D, outlines
font=TTFont(ROOT+'/dist/fonts/instrument-serif-latin-400-normal.woff2'); gs=font.getGlyphSet()
def glyph_d(ch,dx):
    pen=SVGPathPen(gs); tp=TransformPen(pen,(1,0,0,-1,dx,0)); gs[ch].draw(tp); return pen.getCommands()
A_D=glyph_d('A',0); D_D=glyph_d('D',478)
fav_path=A_D+D_D
fb=BoundsPen(None); parse_path(fav_path,fb); fx0,fy0,fx1,fy1=fb.bounds
FW,FH=fx1-fx0,fy1-fy0
def fav_svg(bg=NIGHT,fg=CREAM,rx=0.22,pad=0.17,S=1000):
    inner=S*(1-2*pad); sc=min(inner/FW, inner/FH*1.0); w=FW*sc; h=FH*sc
    tx=(S-w)/2-fx0*sc; ty=(S-h)/2-fy0*sc
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" role="img" aria-label="AD"><title>AD</title>'
            f'<rect width="{S}" height="{S}" rx="{S*rx:.0f}" fill="{bg}"/>'
            f'<path fill="{fg}" transform="translate({tx:.2f} {ty:.2f}) scale({sc:.5f})" d="{fav_path}"/></svg>')

def raster(svg_text,out,w,h,transparent=True,scale=1):
    """render via headless chrome at 4x then downsample (lanczos)."""
    k=4
    with tempfile.TemporaryDirectory() as t:
        f=t+'/a.html'; open(f,'w').write(f'<!doctype html><style>html,body{{margin:0;background:transparent}}svg{{display:block;width:{w*k}px;height:{h*k}px}}</style>'+svg_text)
        png=t+'/a.png'
        subprocess.run(['google-chrome','--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--default-background-color=00000000',
            f'--window-size={w*k},{h*k}',f'--screenshot={png}',f'file://{f}'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=90)
        im=Image.open(png).convert('RGBA').crop((0,0,w*k,h*k)).resize((w,h),Image.LANCZOS); im.save(out)

def W(name,txt): open(HERE+'/'+name,'w').write(txt)
out={}
# primary lockups (tight crop, small safe pad)
W('ad-ink.svg',mark_svg(INK,pad=0.04)); W('ad-cream.svg',mark_svg(CREAM,pad=0.04))
W('ad-tile-night.svg',mark_svg(CREAM,pad=0.17,bg=NIGHT,rx=220,title='AD monogram on night blue'))
raster(mark_svg(INK,pad=0.04),HERE+'/ad-ink.png',1200,int(1200*(BH+0.08*BW)/(BW*1.08)))
raster(mark_svg(CREAM,pad=0.04),HERE+'/ad-cream.png',1200,int(1200*(BH+0.08*BW)/(BW*1.08)))
raster(mark_svg(CREAM,pad=0.17,bg=NIGHT,rx=220),HERE+'/ad-tile-night.png',1024,1024)
# avatar: 128 circle on night blue (+512 for upload)
def avatar_svg(S=1000,pad=0.2):
    inner=S*(1-2*pad); sc=inner/BW; w=BW*sc; h=BH*sc
    tx=(S-w)/2-bx0*sc; ty=(S-h)/2-by0*sc
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" role="img" aria-label="AD avatar"><title>AD avatar</title>'
            f'<circle cx="{S/2}" cy="{S/2}" r="{S/2}" fill="{NIGHT}"/><path fill="{CREAM}" transform="translate({tx:.2f} {ty:.2f}) scale({sc:.5f})" d="{D}"/></svg>')
W('avatar-night.svg',avatar_svg())
raster(avatar_svg(),HERE+'/avatar-night-128.png',128,128); raster(avatar_svg(),HERE+'/avatar-night-512.png',512,512)
# favicon
W('favicon.svg',fav_svg())
raster(fav_svg(),HERE+'/favicon-32.png',32,32)
raster(fav_svg(rx=0,pad=0.18),HERE+'/apple-touch-icon-180.png',180,180)
W('favicon-plain-ink.svg',fav_svg(bg=CREAM,fg=INK))
print('done')
