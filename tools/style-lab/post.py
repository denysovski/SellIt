import cv2,numpy as np
rng=np.random.default_rng(4)
W,H=1080,1350
def rd(n): 
    a=cv2.imread(f'base/{n}.png',cv2.IMREAD_UNCHANGED); return a
def over(n,bg,scale=1,dx=0,dy=0):
    a=rd(n); 
    M=np.float32([[scale,0,(1-scale)*W/2+dx],[0,scale,(1-scale)*H/2+dy]]); a=cv2.warpAffine(a,M,(W,H),flags=cv2.INTER_AREA if scale<1 else cv2.INTER_CUBIC)
    al=a[...,3:]/255.; b=np.full((H,W,3),bg,np.float32) if not isinstance(bg,np.ndarray) else bg.astype(np.float32)
    return (a[...,:3]*al+b*(1-al)).clip(0,255).astype(np.uint8),al[...,0]
hexc=lambda h:tuple(int(h[i:i+2],16) for i in(5,3,1))
def grad(stops,vert=True):
    t=np.linspace(0,1,H)[:,None]; p=np.array([s[0] for s in stops]); c=np.array([hexc(s[1]) for s in stops],float)
    return np.repeat(np.stack([np.interp(t,p,c[:,i]) for i in range(3)],-1),W,1).astype(np.float32)
sv=lambda n,a:cv2.imwrite(f'out/{n}.png',np.clip(a,0,255).astype(np.uint8))
g=lambda a:cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype(np.float32)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
bay=np.array([[0]]); 
for _ in range(3): bay=np.block([[4*bay,4*bay+2],[4*bay+3,4*bay+1]])
bay=(bay+.5)/64
def grain(a,s): return a.astype(np.float32)+rng.normal(0,s,(a.shape[0],a.shape[1],1)).astype(np.float32)
def trail():
    a=rd('trail').astype(np.float32); a[...,:3]*=a[...,3:]/255
    acc=np.zeros_like(a)
    k=170
    ker=np.zeros((1,2*k+1),np.float32); ker[0,k:]=np.linspace(1,0,k+1)**1.2; ker/=ker.sum()
    sm=cv2.filter2D(a,-1,ker,borderType=cv2.BORDER_CONSTANT)
    v=cv2.GaussianBlur(sm,(1,9),0)*2.1
    v2=np.roll(v,-150,1); v2[:,-150:]=0; v=np.maximum(v*.9,v2*.6)
    bg=grad([(0,'#0b1220'),(.62,'#1b2a45'),(1,'#c94f24')])
    st=cv2.GaussianBlur(np.repeat(rng.random((H,1,1)).astype(np.float32),W,1)*60-30,(1,5),0)[...,None]; bg=bg+st*np.clip((yy/H)[...,None],.15,1)
    out=bg*(1-np.clip(v[...,3:]/255,0,1))+v[...,:3]
    m=cv2.GaussianBlur(a,(9,1),0); out=out*(1-m[...,3:]/255*.93)+m[...,:3]*.93
    sv('trail-blur',grain(out,7))
trail()
# crt
im,_=over('runner',grad([(0,'#1132c8'),(1,'#0a1b6b')]),1.12)
def barrel(a,k,bg=0):
    h,w=a.shape[:2]; y,x=np.mgrid[0:h,0:w].astype(np.float32); u=(x-w/2)/(w/2); v=(y-h/2)/(h/2); r2=u*u+v*v; f=1+k*r2
    return cv2.remap(a,(u*f*w/2+w/2),(v*f*h/2+h/2),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=(bg,)*3)
cv2.imwrite('out/_crt.png',im)
def crt(a):
    j=(np.sin(yy[:,0]/9)*2+np.where((yy[:,0]>820)&(yy[:,0]<905),26*np.sin((yy[:,0]-820)/85*3.14),0)).astype(np.float32)
    a=cv2.remap(a,xx+j[:,None],yy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    a=np.dstack([np.roll(a[...,0],-7,1),a[...,1],np.roll(a[...,2],7,1)]).astype(np.float32)
    a=a+cv2.GaussianBlur(a,(0,0),14)*.55
    m=np.full((H,W,3),.45,np.float32); xi=(xx.astype(int)//2)%3
    for c in range(3): m[...,2-c][xi==c]=1.35
    a*=m*(.62+.38*np.abs(np.sin(yy*np.pi/6)))[...,None]*1.25
    a=barrel(a,.075); vg=1-.5*(((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)/2; return a*vg[...,None]
# riso
def riso():
    a,al=over('flower',(255,255,255),1.0,0,40); l=g(a)/255; paper=np.array(hexc('#f3ecdd'),np.float32)
    def ht(v,ang,p):
        t=np.deg2rad(ang); u=(xx*np.cos(t)+yy*np.sin(t))/p; w=(-xx*np.sin(t)+yy*np.cos(t))/p
        d=.5+.25*(np.cos(2*np.pi*u)+np.cos(2*np.pi*w)); return cv2.GaussianBlur(((1-v)>d).astype(np.float32),(3,3),0)
    noise=lambda: np.clip(cv2.GaussianBlur(rng.random((H,W)).astype(np.float32),(3,3),0)*1.6-.05,.55,1)
    out=np.ones((H,W,3),np.float32)*paper/255
    sun=(np.hypot(xx-700,yy-430)<330).astype(np.float32)
    ink=[('#ff5a3c',np.maximum(sun*.92,0)*(1-al*.0)),('#ff48b0',np.roll(al*(.25+.75*ht(np.clip(l*1.25-.35,0,1),15,7)),(5,-6),(0,1))),('#0f5fd6',np.roll(al*ht(np.clip(l*1.75-.42,0,1),75,8),(-4,7),(0,1)))]
    ink.append(('#0f5fd6',((yy>1130)&(yy<1290)).astype(np.float32)*ht(np.clip((yy-1130)/190,0,1)*.0+np.clip(1-(yy-1120)/150,0,1),75,9)))
    for h,m in ink:
        c=np.array(hexc(h),np.float32)/255; k=(m*noise())[...,None]; out*=1-k*(1-c)
    sv('risograph',out*255)
riso()
# colour dither
def dith():
    a,al=over('kflower',grad([(0,'#1b0f3b'),(.55,'#6a2fa0'),(1,'#ff9b6a')]),1.12,0,-40); s=5
    q=cv2.resize(a,(W//s,H//s),interpolation=cv2.INTER_AREA).astype(np.float32); h,w=q.shape[:2]
    pal=np.array([hexc(c) for c in['#140a2b','#4b1f8a','#e0374f','#ff8a2b','#ffe9b8']],np.float32); L=g(q.astype(np.uint8)); L=(L-L.min())/(L.max()-L.min())
    t=np.tile(bay,(h//8+1,w//8+1))[:h,:w]; i=np.clip(np.floor(L*1.02*(len(pal)-1)+t),0,len(pal)-1).astype(int)
    sv('dithering',cv2.resize(pal[i].astype(np.uint8),(W,H),interpolation=cv2.INTER_NEAREST))
dith()
def onebit():
    a,_=over('bottle_cut',grad([(0,'#ffffff'),(.5,'#dddddd'),(1,'#6a6a6a')]),1.15,0,0); s=4
    q=g(cv2.resize(a,(W//s,H//s),interpolation=cv2.INTER_AREA))/255; q=np.clip((q-.05)*1.15,0,1); h,w=q.shape
    for y in range(h):
        for x in range(w):
            o=q[y,x]; n=1. if o>.5 else 0.; q[y,x]=n; e=(o-n)/8
            for dx,dy in((1,0),(2,0),(-1,1),(0,1),(1,1),(0,2)):
                if 0<=x+dx<w and y+dy<h: q[y+dy,x+dx]+=e
    o=np.where(q[...,None]>.5,np.array(hexc('#f4f1e6')),np.array(hexc('#101010'))).astype(np.uint8); sv('one-bit-dither',cv2.resize(o,(W,H),interpolation=cv2.INTER_NEAREST))
onebit()
# infrared
a=rd('infra')[...,:3].astype(np.float32); m=(yy/H)[...,None]; sky=(np.abs(a-np.array(hexc('#5fb7bd'))).sum(-1)<60)[...,None]
n=sum(cv2.resize(rng.random((4*2**i,3*2**i)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*.55**i for i in range(6)); n=(n-n.min())/(n.max()-n.min()); cl=np.clip(n*2.6-1.25,0,1)[...,None]*(np.clip(yy/520,0.12,1)*np.clip(1.5-yy/800,0,1))[...,None]
a=np.where(sky,grad([(0,'#0e5a6b'),(.55,'#7fc6c4')])*(1-cl)+cl*245,a); a=a+cv2.GaussianBlur(np.clip(a-150,0,255),(0,0),24)*.55; sv('infrared',grain(a*.97,8))
# silhouette
bg=grad([(0,'#ff3d1f'),(.55,'#ff7a2a'),(1,'#ffc65a')]); d=np.hypot(xx-560,yy-600); sn=np.clip((372-d)/3,0,1)[...,None]; bg=bg*(1-sn)+np.array(hexc('#fff0c4'))*sn
_,al=over('runner',(0,0,0),1.12,0,-20); al=np.maximum(al,np.clip((yy-(1068-xx*.05))/2,0,1)); sv('silhouette',grain(bg*(1-al[...,None])+np.array(hexc('#17070a'))*al[...,None],6))
# datamosh
def mosh():
    a,_=over('flower',grad([(0,'#0b0b10'),(1,'#232a52')]),1.12,0,0); b,_=over('runner',grad([(0,'#1d1147'),(1,'#ff5a36')]),1.25,40,0); a=a.astype(np.float32);b=b.astype(np.float32); s=18; o=a.copy()
    f=lambda k:cv2.resize(cv2.resize(rng.random((k,k)).astype(np.float32),(W//s,H//s),interpolation=cv2.INTER_CUBIC),(W//s*s+s,H//s*s+s),interpolation=cv2.INTER_NEAREST)[:H,:W]
    vx=(f(6)-.5)*560; vy=(f(5)-.35)*640
    for i in range(5):
        k=(i+1)/5; o=np.where((f(9)>.62-.07*i)[...,None],cv2.remap(b if i%2 else a,xx-vx*k,yy-vy*k,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT),o)
    e=cv2.remap(b,xx-vx*.12,yy-vy*.12,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT); mk=(f(12)>.5)[...,None]&(np.hypot(xx-560,yy-560)<430)[...,None]; o=np.where(mk,e,o)
    y=cv2.cvtColor(np.clip(o,0,255).astype(np.uint8),cv2.COLOR_BGR2YCrCb); 
    for c in(1,2): y[...,c]=np.roll(cv2.resize(cv2.resize(y[...,c],(W//s,H//s),interpolation=cv2.INTER_AREA),(W,H),interpolation=cv2.INTER_NEAREST),(0,18*(c*2-3)),(0,1))
    o=cv2.cvtColor(y,cv2.COLOR_YCrCb2BGR); sv('datamosh',o)
mosh()
# z depth
z=cv2.imread('base/depth_z.png')[...,0].astype(np.float32)/255; st=[(0,'#0a0820'),(.18,'#2a1a78'),(.4,'#7a2ee0'),(.6,'#ff3f8e'),(.8,'#ff9a3c'),(1,'#fff3c9')]
z=np.clip(z*1.1,0,1); p=[s[0] for s in st]; c=np.array([hexc(s[1]) for s in st],float); o=np.stack([np.interp(z,p,c[:,i]) for i in range(3)],-1); o=np.where((z<.02)[...,None],np.array(hexc('#0a0820')),o); sv('z-depth',grain(o,4))
# halftone
def half():
    a,al=over('swiss',(255,255,255),1.0,0,0); l=np.clip(g(a)/255*1.15,0,1); t=np.deg2rad(22);p=17.
    u=(xx*np.cos(t)+yy*np.sin(t))/p; v=(-xx*np.sin(t)+yy*np.cos(t))/p; cu,cv_=np.floor(u)+.5,np.floor(v)+.5
    X=(cu*np.cos(t)-cv_*np.sin(t))*p; Y=(cu*np.sin(t)+cv_*np.cos(t))*p
    L=cv2.remap(cv2.GaussianBlur(l,(0,0),4),X.astype(np.float32),Y.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    rr=np.sqrt(1-L)*.74*p; d=np.hypot(xx-X,yy-Y); k=np.clip(rr-d+.5,0,1)[...,None]
    bg=np.full((H,W,3),hexc('#ffd400'),np.float32); sv('halftone',bg*(1-k)+np.array(hexc('#1a1208'))*k)
half()
# hyperbloom
a=rd('bloom')[...,:3].astype(np.float32); hs=cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32); hs[...,1]=np.clip(hs[...,1]*1.35,0,255); a=cv2.cvtColor(hs.astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32)
q=cv2.resize(np.clip(a-90,0,255),(W//4,H//4)); b=cv2.resize(cv2.GaussianBlur(q,(0,0),9)+cv2.GaussianBlur(q,(0,0),28),(W,H)); sv('hyperbloom',255-(255-np.clip(a,0,255))*(255-np.clip(b*.75,0,255))/255)
# acid
u=xx/W*3.2;v=yy/H*4
for i in range(4): u,v=u+.55*np.sin(v*1.7+i*1.3),v+.5*np.cos(u*1.5+i*.7)
t=(np.sin(u*1.6+v)+1)/2; sts=[(0,'#0b0b0d'),(.3,'#4a19ff'),(.55,'#c6ff00'),(.72,'#f2ffd0'),(.86,'#ff3df0'),(1,'#0b0b0d')]; o=np.stack([np.interp(t,[s[0] for s in sts],[hexc(s[1])[i] for s in sts]) for i in range(3)],-1).astype(np.float32)
k,al=over('acid',o,.9,0,-10); L=g(k)/255; ch=np.stack([np.interp(np.clip(L*1.2-.1,0,1),[0,.35,.6,1],[hexc(c)[i] for c in['#050508','#6a7a96','#d9ffe0','#ffffff']]) for i in range(3)],-1); al=al[...,None]; sv('acidwave',grain(o*(1-al)+ch*al,9))
# dream
a=rd('dream')[...,:3].astype(np.float32); b=cv2.GaussianBlur(a,(0,0),22); sv('dreamspace',grain((255-(255-a)*(255-b*.25)/255-128)*1.12+112,3))
# fisheye
a=cv2.resize(rd('fish')[...,:3],(1600,1600)); h=w=1600; y,x=np.mgrid[0:1240,0:1240].astype(np.float32); un=(x-620)/620; vn=(y-620)/620; r=np.hypot(un,vn); f=np.tan(np.clip(r,0,1)*1.02)/np.tan(1.02)/np.maximum(r,1e-4)
c=cv2.remap(a,(un*f*784+800).astype(np.float32),(vn*f*784+800).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32); mk=np.clip((1-r)*620/2,0,1)[...,None]; c=c*(1-.55*np.clip(r-.72,0,1)[...,None]*2)*mk+(1-mk)*np.array(hexc('#0d0d0e'))
o=np.full((H,W,3),hexc('#0d0d0e'),np.float32); o[55:1295]=c[:,80:1160]; sv('fish-eye',o)
# wire
a=cv2.resize(cv2.GaussianBlur(cv2.dilate(rd('wire')[...,:3],np.ones((2,2),np.uint8)),(0,0),.7),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32); sv('wireframe-render',a*1.5+cv2.GaussianBlur(a,(0,0),10)*1.1)
