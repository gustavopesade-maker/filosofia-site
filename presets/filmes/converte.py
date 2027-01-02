"""Converte quatro tabelas de cor do Redlamp (https://github.com/pdcgomes/redlamp, MPL-2.0) em filmes.png.

Uso: python3 converte.py <pasta BaseLooks do Redlamp> filmes.png
As tabelas originais esperam a luz da cena em Rec.2020. Aqui cada ponto de uma grade sRGB de 33³ é levado
até lá (desfazendo a curva de tons do Redlamp), passa pela tabela e volta a sRGB. Perto do branco
a cor volta aos poucos à da foto, para fundos estourados não mancharem. Este arquivo e filmes.png seguem a MPL-2.0.
"""
import json,lzma,sys
import numpy as np
from PIL import Image
P=sys.argv[1].rstrip('/')+'/'
M=np.array([[.627403896,.329283038,.043313066],[.069097289,.919540395,.011362316],[.016391439,.088013308,.895595253]]); MI=np.linalg.inv(M)
dec=lambda v:np.where(v<=.04045,v/12.92,((np.maximum(v,0)+.055)/1.055)**2.4)
enc=lambda l:np.where(l<=.0031308,l*12.92,1.055*np.maximum(l,0)**(1/2.4)-.055)
def canal(x):
    f=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14)/.80379747; u=np.minimum(np.log2(np.maximum(x,1e-9)/.54358851)/2.40548194,1)
    return np.where(x<=.54358851,f,1-.2*np.maximum(1-u,0)**3.25537943)
gx=np.concatenate([[0],np.geomspace(1e-5,.54358851*2**2.40548194,6000)]); gy=canal(gx); gy=np.maximum.accumulate(gy)
def inversa(y):  # por canal, preservando a posição do canal do meio, como no app original
    x=np.interp(y,gy,gx); lo,hi=y.min(-1,keepdims=True),y.max(-1,keepdims=True); xl,xh=x.min(-1,keepdims=True),x.max(-1,keepdims=True)
    return np.where(hi-lo<1e-7,x,xl+(xh-xl)*(y-lo)/np.maximum(hi-lo,1e-9))
B={}
for b in json.load(open(P+'BaseLooks.json')): B[b['id']]=b
def tabela(i):
    d=lzma.decompress(open(P+B[i]['file'],'rb').read()); n=B[i]['table']['size']; u=np.frombuffer(d[-n**3*6:],'<u2').reshape(3,-1).astype('u4'); t=np.cumsum(u,1).astype('<u2').view('<f2').astype(np.float32).T.reshape(n,n,n,3)  # [b][g][r]
    return t
def amostra(t,c):
    n=t.shape[0]; p=np.clip(c,0,1)*(n-1); i=np.minimum(p.astype(int),n-2); f=p-i; o=0
    for k in range(8):
        d=[(k>>j)&1 for j in range(3)]; w=np.prod([f[...,j] if d[j] else 1-f[...,j] for j in range(3)],0); o=o+w[...,None]*t[i[...,2]+d[2],i[...,1]+d[1],i[...,0]+d[0]]
    return o
def aplica(i,rgb,ev=0):
    l=np.clip(dec(rgb)@M.T,0,1); t=tabela(i)
    if B[i]['table']['space']=='sceneLog': s=inversa(l)*2**ev; e=(np.log2(np.maximum(s,1e-9)/.18)+10)/16.5
    else: e=enc(l)
    o=dec(amostra(t,e))@MI.T; y=o@np.array([.2126,.7152,.0722]); mn=o.min(-1); k=np.where(mn<0,y/np.maximum(y-mn,1e-6),1); o=y[...,None]+(o-y[...,None])*np.clip(k,0,1)[...,None]
    return enc(np.clip(o,0,1))
def assa(i,n=33,ev=0):
    g=np.linspace(0,1,n); b,gg,r=np.meshgrid(g,g,g,indexing='ij'); return aplica(i,np.stack([r,gg,b],-1),ev)
FILMES=['redlamp/stock/velvia-100/look','redlamp/film/bleach','redlamp/stock/eterna-vivid-250d-2383/look','redlamp/film/negative-classic']
def suaviza(t):  # perto do branco volta aos poucos para a cor de entrada
    g=np.linspace(0,1,33); b,v,r=np.meshgrid(g,g,g,indexing='ij'); m=np.clip((np.minimum(np.minimum(r,v),b)-.66)/.3,0,1); k=(m*m*(3-2*m))[...,None]
    return t+(np.stack([r,v,b],-1)-t)*k
faixas=[suaviza(assa(i)).transpose(1,0,2,3).reshape(33,33*33,3) for i in FILMES]
Image.fromarray((np.clip(np.concatenate(faixas),0,1)*255+.5).astype('uint8')).save(sys.argv[2],optimize=True)
