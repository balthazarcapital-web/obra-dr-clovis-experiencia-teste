# Gera/ajusta texturas da proposta (PIL + numpy). Fontes: Poly Haven (CC0) + texturas procedurais próprias.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import os, math, random
R='/workspace/experiencia-clovis/proposta-interiores/'
SRC=R+'_ref/tex/'; OUT=R+'tex/'
rng=np.random.default_rng(7)
def hexrgb(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
def recolor(src, dst, target, contrast=1.0, size=None):
    im=Image.open(src).convert('RGB')
    if size: im=im.resize((size,size),Image.LANCZOS)
    a=np.asarray(im).astype(float)
    L=(0.299*a[...,0]+0.587*a[...,1]+0.114*a[...,2])
    m=L.mean()+1e-3; f=np.clip((L/m),0,3)**contrast
    out=np.clip(hexrgb(target)[None,None,:]*f[...,None],0,255).astype(np.uint8)
    Image.fromarray(out).save(dst,quality=90)
recolor(SRC+'rough_linen_diff.jpg', OUT+'linho_areia_diff.jpg', '#d6c6ad', 0.8)
recolor(SRC+'rough_linen_diff.jpg', OUT+'linho_aqua_diff.jpg', '#9cc3bd', 0.8)
recolor(SRC+'velour_velvet_diff.jpg', OUT+'veludo_petroleo_diff.jpg', '#2e6763', 0.9)
recolor(SRC+'velour_velvet_diff.jpg', OUT+'veludo_terracota_diff.jpg', '#b8664a', 0.9)
recolor(SRC+'poly_wool_herringbone_diff.jpg', OUT+'la_areia_diff.jpg', '#c9b89e', 0.7)
recolor(SRC+'poly_wool_herringbone_diff.jpg', OUT+'la_grafite_diff.jpg', '#4a4f52', 0.7)
PH=R+'_ref/ph/modern_arm_chair_01/textures/'
recolor(PH+'modern_arm_chair_01_pillow_diff_1k.jpg', OUT+'poltrona_couro_caramelo_diff.jpg', '#8c5a3a', 0.6)

# ---- quadros abstratos (paleta da clínica)
def quadro(path, seed, W=1200, H=900, pal=None):
    r=random.Random(seed)
    base=(239,233,222)
    im=Image.new('RGB',(W,H),base); d=ImageDraw.Draw(im)
    pal=pal or [(78,138,134),(214,198,173),(184,102,74),(46,103,99),(160,196,190),(231,214,190)]
    # grandes formas (arcos/círculos/retângulos) estilo moderno
    for i in range(6):
        c=pal[i%len(pal)]; t=r.random()
        if t<0.35:
            rr=r.randint(H//5,H//2); x=r.randint(0,W); y=r.randint(0,H)
            d.ellipse([x-rr,y-rr,x+rr,y+rr],fill=c)
        elif t<0.7:
            x0=r.randint(-W//4,W//2); y0=r.randint(-H//4,H//2); d.rectangle([x0,y0,x0+r.randint(W//5,W//2),y0+r.randint(H//4,H//1)],fill=c)
        else:
            rr=r.randint(H//3,H//1); x=r.randint(0,W); y=r.randint(H//2,H+H//3)
            d.pieslice([x-rr,y-rr,x+rr,y+rr],180,360,fill=c)
    im=im.filter(ImageFilter.GaussianBlur(1.2))
    a=np.asarray(im).astype(float)
    n=rng.normal(0,5,(H,W,1)); a=np.clip(a+n,0,255)
    # trama de tela
    yy,xx=np.mgrid[0:H,0:W]; a*= (1-0.025*((xx%4<2)^(yy%4<2)))[...,None]
    Image.fromarray(a.astype(np.uint8)).resize((W//1,H//1)).save(path,quality=90)
quadro(OUT+'quadro_1.jpg', 3)
quadro(OUT+'quadro_2.jpg', 11, W=900, H=1200)
quadro(OUT+'quadro_3.jpg', 21)
quadro(OUT+'quadro_4.jpg', 5, W=1400, H=700)

# ---- tapete (lã, areia com borda)
N=1024
a=np.ones((N,N,3))*hexrgb('#d9ccb6')
n=rng.normal(0,1,(N,N)); 
from numpy.fft import fft2, ifft2
def blur_noise(sigma):
    f=fft2(rng.normal(0,1,(N,N))); ky=np.fft.fftfreq(N)[:,None]; kx=np.fft.fftfreq(N)[None,:]
    g=np.exp(-(kx**2+ky**2)*(2*np.pi*sigma)**2/2); r=np.real(ifft2(f*g)); return r/r.std()
a*= (1+0.012*blur_noise(30)[...,None]+0.06*rng.normal(0,1,(N,N,1))+0.03*blur_noise(1.5)[...,None])
b=60; w=14
mask=np.zeros((N,N),bool); mask[b:b+w,:]=1; mask[N-b-w:N-b,:]=1; mask[:,b:b+w]=1; mask[:,N-b-w:N-b]=1
mask[:b,:]=0; mask[N-b:,:]=0; mask[:,:b]=0; mask[:,N-b:]=0
a[mask]=a[mask]*0.82*np.array([0.85,1.0,1.0])
Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(OUT+'tapete_diff.jpg',quality=90)

# ---- porcelanato polido 120x120 (textura cobre 2,4 m = 2x2 placas)
N=2048
base=hexrgb('#e7e2d9')
v=blur_noise(60); v2=blur_noise(8)
veins=np.exp(-np.abs(np.sin(v*2.2+v2*0.5))*22)    # veios finos
a=base[None,None,:]*(1-0.008*blur_noise(120)[...,None]) - 22*veins[...,None]*np.array([1,1,1.04])
a+=rng.normal(0,1.2,(N,N,1))
g=int(N*0.002/2.4)+1
for k in (0,N//2):
    a[k:k+g,:]*=0.86; a[:,k:k+g]*=0.86
Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(OUT+'porcelanato_diff.jpg',quality=92)
# rugosidade (polido: escuro) com leve variação
r=np.clip(40+10*blur_noise(40),0,255); 
for k in (0,N//2): r[k:k+g,:]=200; r[:,k:k+g]=200
Image.fromarray(r.astype(np.uint8)).save(OUT+'porcelanato_rough.jpg',quality=92)

# ---- piso vinílico/madeira carvalho em réguas 20 x 120 cm (textura = 2,4 m x 2,4 m)
src=np.asarray(Image.open(SRC+'oak_veneer_01_diff.jpg').convert('RGB').resize((1024,1024)).rotate(90)).astype(float)
N=2048; a=np.zeros((N,N,3)); px=N/2.4; pw=int(0.20*px); pl=int(1.20*px)
rows=N//pw+1
for j in range(rows):
    off=int(((j*0.37)%1)*pl)
    x=-off
    while x<N:
        sx=rng.integers(0,1024-pl//2) if pl//2<1024 else 0
        sy=rng.integers(0,1024-pw//2)
        crop=src[sy:sy+pw//2, :, :]
        crop=np.asarray(Image.fromarray(crop.astype(np.uint8)).resize((pl,pw)))
        tone=1+rng.normal(0,0.06)
        x0=max(x,0); x1=min(x+pl,N); y0=j*pw; y1=min(y0+pw,N)
        if y0<N and x1>x0:
            a[y0:y1,x0:x1]=crop[:y1-y0, x0-x:x1-x]*tone
        x+=pl
for j in range(rows):
    y=j*pw
    if y<N: a[y:y+2,:]*=0.7
Lm=a.mean(axis=2,keepdims=True); a=0.72*a+0.28*Lm; a=np.clip(a*np.array([1.12,1.08,1.02]),0,255)
Image.fromarray(a.astype(np.uint8)).save(OUT+'piso_carvalho_diff.jpg',quality=90)
print('ok')
