import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Font, FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import studio from '@pmndrs/assets/hdri/studio.exr.js';
import sunset from '@pmndrs/assets/hdri/sunset.exr.js';
import warehouse from '@pmndrs/assets/hdri/warehouse.exr.js';
import bunnyUrl from '@pmndrs/assets/models/bunny.glb.js';
import helvRaw from '@pmndrs/assets/fonts/inter_black.json.js'; const helv=typeof helvRaw==='string'?JSON.parse(helvRaw.startsWith('data:')?new TextDecoder().decode(Uint8Array.from(atob(helvRaw.split(',')[1]),c=>c.charCodeAt(0))):helvRaw):helvRaw;
const V=(x,y,z)=>new T.Vector3(x,y,z);
let rnd=1; const R=()=>{rnd=(rnd*16807)%2147483647;return rnd/2147483647;};
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});
r.shadowMap.enabled=true; r.shadowMap.type=T.PCFSoftShadowMap; r.toneMapping=T.ACESFilmicToneMapping; document.body.append(r.domElement);
const pm=new T.PMREMGenerator(r); const envs={};
async function env(n){ if(!envs[n]){const t=await new EXRLoader().loadAsync({studio,sunset,warehouse}[n]); t.mapping=T.EquirectangularReflectionMapping; envs[n]=pm.fromEquirectangular(t).texture;} return envs[n]; }
const mat=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.45,metalness:0,...o});
function sh(o){o.traverse?.(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;}});return o;}
const font=new Font(helv);
export function word(s,size,depth,m){const g=new TextGeometry(s,{font,size,depth,curveSegments:10,bevelEnabled:true,bevelSize:size*.018,bevelThickness:size*.02,bevelSegments:4});g.center();return new T.Mesh(g,m);}
// The product every example uses: a steel bottle by an invented brand
function bottle(o={}){const g=new T.Group();const body=o.body||mat('#c9cbd0',{metalness:1,roughness:.28});const cap=o.cap||mat('#17181a',{roughness:.5});
 const p=[[0,0],[.78,0],[.86,.03],[.9,.1],[.9,2.5],[.88,2.68],[.8,2.86],[.62,3.02],[.52,3.08],[.5,3.12],[.5,3.3],[0,3.3]].map(a=>new T.Vector2(...a));
 g.add(new T.Mesh(new T.LatheGeometry(new T.SplineCurve(p.slice(3,11)).getPoints(1)&&p,96),body));
 const c=[[0,3.26],[.56,3.26],[.6,3.3],[.6,3.82],[.56,3.88],[0,3.9]].map(a=>new T.Vector2(...a)); g.add(new T.Mesh(new T.LatheGeometry(c,96),cap));
 const ring=new T.Mesh(new T.TorusGeometry(.3,.05,16,48),cap); ring.position.y=3.98; g.add(ring);
 if(o.label!==false){const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;const x=cv.getContext('2d');x.fillStyle=o.ink||'#111';x.font='800 210px Archivo, sans-serif';x.textAlign='center';x.save();x.translate(512,512);x.rotate(-Math.PI/2);x.fillText('NOLL',0,70);x.restore();const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  const l=new T.Mesh(new T.CylinderGeometry(.906,.906,2.2,96,1,true,-1.2,2.4),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5}));l.position.y=1.35;l.castShadow=false;g.add(l);l.userData.ns=1;}
 return sh(g);}
function petalGeo(len,w,cup,curl){const g=new T.PlaneGeometry(1,1,24,32);const a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i)*2,v=a.getY(i)+.5;const W=w*Math.pow(Math.sin(Math.PI*Math.pow(v,.62)*.93+.12),.8)*(1);const ang=curl*v*v;const y=len*(v-.18*v*v*curl*.5);const x=u*W;const z=cup*(u*u)*W*.8+Math.sin(ang)*len*.32*v+.02*Math.sin(u*9+v*7)*v;a.setXYZ(i,x,y*Math.cos(ang*.45),z);}g.computeVertexNormals();return g;}
function flower(o={}){const g=new T.Group();const cols=o.cols||['#f3a6c4','#ee7fae','#f7c9da'];const L=o.layers||5;for(let k=0;k<L;k++){const n=o.n||7;const f=k/(L-1||1);const geo=petalGeo(1.5-.8*f,.62-.26*f,.35+.5*f,-.9+1.1*f);const m=o.mat||mat(cols[k%cols.length],{side:T.DoubleSide,roughness:.55,sheen:1,sheenColor:new T.Color('#fff'),sheenRoughness:.4});for(let i=0;i<n;i++){const p=new T.Mesh(geo,m);const h=new T.Group();p.rotation.x=(1.25-1.05*f);h.rotation.y=i/n*Math.PI*2+k*.45+R()*.12;h.add(p);h.position.y=f*.12;g.add(h);}}
 for(let i=0;i<60;i++){const s=new T.Mesh(new T.SphereGeometry(.035,10,10),o.mat||mat(o.core||'#f7c948'));const a=i*2.4,q=.03*Math.sqrt(i);s.position.set(Math.cos(a)*q*1.1,.5+.1*R(),Math.sin(a)*q*1.1);g.add(s);}
 return sh(g);}
function limb(a,b,ra,rb,m){const g=new T.Group();const d=b.clone().sub(a);const c=new T.Mesh(new T.CylinderGeometry(rb,ra,d.length(),24),m);c.position.copy(a).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());const s1=new T.Mesh(new T.SphereGeometry(ra,24,18),m);s1.position.copy(a);const s2=new T.Mesh(new T.SphereGeometry(rb,24,18),m);s2.position.copy(b);g.add(c,s1,s2);return g;}
function runner(o={}){const g=new T.Group();const skin=o.skin||mat('#8a5a3c',{roughness:.6}),top=o.top||mat('#ff5a1f'),sho=o.shorts||mat('#101113'),shoe=o.shoe||mat('#f4f4f2');
 const hip=V(0,2.1,0),chest=V(.22,2.98,0),neck=V(.3,3.28,0),head=V(.44,3.62,0);
 const hl=V(0,2.08,.14),hr=V(0,2.08,-.14),kl=V(.72,1.78,.16),al=V(.5,1.0,.16),kr=V(-.42,1.36,-.16),ar=V(-1.12,1.55,-.16);
 const sl=V(.24,3.08,.26),sr=V(.24,3.08,-.26),el=V(-.28,2.72,.36),wl=V(-.12,2.3,.3),er=V(.66,2.72,-.36),wr=V(.98,3.08,-.3);
 g.add(limb(hip,chest,.23,.27,top),limb(V(.22,2.98,.12),V(.22,2.98,-.12),.24,.24,top),limb(chest,neck,.16,.1,skin),limb(neck,head,.1,.09,skin));
 const h=new T.Mesh(new T.SphereGeometry(.2,32,24),skin);h.position.copy(head);h.scale.set(1,1.22,.88);g.add(h);const hair=new T.Mesh(new T.SphereGeometry(.21,32,24),sho);hair.position.set(.39,3.68,0);hair.scale.set(1,1.08,.92);g.add(hair,limb(V(.2,3.72,0),V(-.12,3.62,0),.09,.03,sho));
 for(const[a,b,c]of[[hl,kl,al],[hr,kr,ar]]){g.add(limb(a,a.clone().lerp(b,.62),.2,.17,sho),limb(a,b,.16,.11,skin),limb(b,b.clone().lerp(c,.35),.105,.115,skin),limb(b.clone().lerp(c,.35),c,.115,.055,skin));}
 g.add(limb(al,V(.78,.92,.16),.085,.055,shoe),limb(V(.45,.93,.16),V(.74,.89,.16),.075,.05,shoe));
 g.add(limb(ar,V(-1.24,1.28,-.16),.085,.055,shoe),limb(V(-1.18,1.6,-.16),V(-1.28,1.32,-.16),.075,.05,shoe));
 for(const[a,b,c]of[[sl,el,wl],[sr,er,wr]])g.add(limb(a,b,.095,.07,skin),limb(b,c,.07,.045,skin),limb(c,c.clone().add(c.clone().sub(b).setLength(.08)),.055,.05,skin));
 return sh(g);}
function terrain(o={}){const g=new T.PlaneGeometry(40,40,160,160);const a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);const d=Math.max(0,(y+2)/12);a.setZ(i,(Math.sin(x*.5+1)*Math.cos(y*.4)+Math.sin(x*1.1+y*.7)*.4+Math.sin(x*.23)*2)*d*1.4+Math.sin(x*4+y*3)*.03);}g.computeVertexNormals();const m=new T.Mesh(g,o.mat||mat('#fff',{roughness:1}));m.rotation.x=-Math.PI/2;m.receiveShadow=m.castShadow=true;return m;}
function hAt(x,z){const y=-z;const d=Math.max(0,(y+2)/12);return (Math.sin(x*.5+1)*Math.cos(y*.4)+Math.sin(x*1.1+y*.7)*.4+Math.sin(x*.23)*2)*d*1.4;}
function tree(c){const g=new T.Group();g.add(limb(V(0,0,0),V(.05,1.2,0),.09,.05,mat('#3a2028')));for(let i=0;i<150;i++){const s=new T.Mesh(new T.IcosahedronGeometry(.13+R()*.16,1),mat(c[Math.floor(R()*c.length)],{roughness:.9,flatShading:true}));const a=R()*6.28,b=Math.acos(2*R()-1),q=.75*Math.cbrt(R());s.position.set(Math.sin(b)*Math.cos(a)*q,1.75+Math.cos(b)*q*.95,Math.sin(b)*Math.sin(a)*q);g.add(s);}return sh(g);}
async function bunny(m){const g=(await new GLTFLoader().loadAsync(bunnyUrl)).scene;g.traverse(o=>{if(o.isMesh)o.material=m;});const b=new T.Box3().setFromObject(g),s=b.getSize(V(0,0,0)),c=b.getCenter(V(0,0,0));const k=3/s.y;const w=new T.Group();g.scale.multiplyScalar(k);g.position.sub(c.multiplyScalar(k));w.add(g);return sh(w);}
const S={T,V,bottle,flower,runner,terrain,hAt,tree,bunny,word,mat,limb,sh,RoundedBoxGeometry,petalGeo,R,seed:n=>rnd=n};
window.shot=async(fn,{w=1080,h=1350,e='studio',ei=1,bg=null,exp=1,depth=false}={})=>{await document.fonts.ready;S.seed(7);r.setSize(w,h,false);r.toneMappingExposure=exp;const s=new T.Scene();s.background=bg?new T.Color(bg):null;if(e){s.environment=await env(e);s.environmentIntensity=ei;}
 const cam=new T.PerspectiveCamera(30,w/h,.1,200);await fn(S,s,cam);s.traverse(o=>{if(o.isMesh&&o.userData.ns)o.castShadow=false;});cam.updateProjectionMatrix();r.render(s,cam);const url=r.domElement.toDataURL('image/png');if(!depth)return url;
 s.overrideMaterial=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{n:{value:depth[0]},f:{value:depth[1]}},vertexShader:'varying float d;void main(){vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'varying float d;uniform float n,f;void main(){gl_FragColor=vec4(vec3(clamp(1.-(d-n)/(f-n),0.,1.)),1.);}'});s.background=new T.Color(0);s.environment=null;r.render(s,cam);return[url,r.domElement.toDataURL('image/png')];};
window.sun=(s,x,y,z,i=3,c='#fff',size=6)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-size,right:size,top:size,bottom:-size,far:60});l.shadow.bias=-.0004;l.shadow.normalBias=.02;l.shadow.radius=2;s.add(l);return l;};
window.floor=(s,c,o={})=>{const f=new T.Mesh(new T.PlaneGeometry(80,80),mat(c,{roughness:.9,...o}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);const w=f.clone();w.rotation.x=0;w.position.z=o.wall||-4;s.add(w);return f;};
window.ready=true;
