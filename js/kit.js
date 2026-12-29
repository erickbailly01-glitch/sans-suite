// Matières, objets et construction des lieux : tout est fabriqué ici
import {T,E,clamp,lerp,TAU,C,chr} from './engine.js?v=21';import {calme} from './corps.js?v=21';export {calme,calmeV};import {mergeGeometries} from '../lib/three.min.js';
let sd=7;export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},seed=s=>{sd=s};
export const can=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h||w;f&&f(c.getContext('2d'),w,h||w);return c};
export const tex=(c,o={})=>{const t=new T.CanvasTexture(c);t.colorSpace=o.lin?T.NoColorSpace:T.SRGBColorSpace;t.anisotropy=4;if(o.rep){t.wrapS=t.wrapT=T.RepeatWrapping}return t};
const grid=n=>{const g=new Float32Array(n*n);for(let i=0;i<g.length;i++)g[i]=rnd();return(x,y)=>{x=((x%n)+n)%n;y=((y%n)+n)%n;const a=x|0,b=y|0,c=(a+1)%n,d=(b+1)%n;let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);return lerp(lerp(g[b*n+a],g[b*n+c],u),lerp(g[d*n+a],g[d*n+c],u),v)}};
const fbm=(o=4)=>{const g=[];for(let i=0;i<o;i++)g.push(grid(4<<i));return(x,y)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*g[i](x*(4<<i),y*(4<<i));a*=.5}return s}};
const pix=(n,f)=>can(n,n,x=>{const d=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const c=f(i/n,j/n),o=(j*n+i)*4;d.data[o]=c[0];d.data[o+1]=c[1];d.data[o+2]=c[2];d.data[o+3]=255}x.putImageData(d,0,0)});
const mix=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
export const M={};
export function mats(){const N=256;
  const mk=(n,f,o={},bs=.7)=>{const b=[],c=pix(N,(u,v)=>{const r=f(u,v);b.push(r[3]??.5);return r});let i=0;const h=pix(N,()=>{const x=b[i++]*255;return[x,x,x]});const t=tex(c,{rep:1}),m=tex(h,{rep:1,lin:1});t.keep=m.keep=1;M[n]=new T.MeshStandardMaterial({map:t,bumpMap:m,bumpScale:bs,roughness:.85,metalness:0,...o});M[n].keep=1};
  seed(3);const f=fbm(5),g=fbm(4),h=grid(64),q=fbm(3);
  const stain=(u,v,k=1)=>1-clamp((g(u,v)-.46)*1.4,0,.34)*k;
  mk('platre',(u,v)=>{const k=(.72+.4*f(u,v))*stain(u,v);return[122*k,120*k,108*k,f(u,v)]});
  mk('beton',(u,v)=>{const k=(.55+.55*f(u,v))*stain(u,v),j=(Math.abs(u-.5)<.006||Math.abs(v-.5)<.006)?.45:1;return[98*k*j,98*k*j,95*k*j,f(u,v)*j]});
  mk('carrel',(u,v)=>{const a=u*8%1,b=v*8%1,j=a<.05||b<.05,k=(.8+.25*h((u*8|0)*3,(v*8|0)*5))*stain(u,v,1.2);return j?[52,50,44,.1]:[150*k,158*k,148*k,.8]},{roughness:.32});
  mk('lino',(u,v)=>{const a=(u*4|0)+(v*4|0)&1,k=(.75+.35*f(u,v))*stain(u,v),j=(u*4%1<.02||v*4%1<.02)?.6:1;return a?[78*k*j,82*k*j,74*k*j,.5*j]:[108*k*j,108*k*j,94*k*j,.5*j]},{roughness:.42});
  mk('moquette',(u,v)=>{const k=.6+.6*h(u*64,v*64)*f(v,u)*1.6,a=Math.abs(Math.sin(u*TAU*4)+Math.sin(v*TAU*4))<.35;return a?[92*k,58*k,38*k,k*.6]:[58*k,30*k,30*k,k*.6]},{roughness:1});
  mk('papier',(u,v)=>{const s=(u*8%1<.5)?1:.86,k=(.75+.35*f(u,v))*stain(u,v,1.3)*s,d=Math.hypot(u*8%1-.5,v*8%1-.5)<.16?.8:1;return[116*k*d,104*k*d,74*k*d,.5]});
  mk('bois',(u,v)=>{const w=f(u*.5%1,v),r=Math.pow(Math.sin((u*4+w*2.2)*TAU)*.5+.5,1.5),k=clamp(r*.5+h(u*64,v*4)*.35+.1,0,1),j=(u*4%1<.025)?.35:1;const c=mix([42,29,20],[96,70,47],k);return[c[0]*j,c[1]*j,c[2]*j,k*j]},{roughness:.7});
  mk('grange',(u,v)=>{const p=u*6|0,w=f(u,v*.99),k=clamp(.35+w*.7+h(u*64,v*3)*.25-.2,0,1),j=(u*6%1<.07)?.12:1,s=.7+.3*h(p*7,1);const c=mix([40,30,25],[104,84,68],k);return[c[0]*j*s,c[1]*j*s,c[2]*j*s,k*j]},{},1.2);
  mk('metal',(u,v)=>{const k=.6+.45*f(u,v),r=clamp((g(u,v)-.52)*4,0,1),j=(u*2%1<.012||v*2%1<.012)?.3:1,rv=Math.hypot(u*2%1-.06,v*4%1-.12)<.02?1.3:1;const c=mix([74*k,80*k,84*k],[92*k,50*k,26*k],r);return[c[0]*j*rv,c[1]*j*rv,c[2]*j*rv,j*.6]},{metalness:.55,roughness:.55});
  mk('neige',(u,v)=>{const k=.72+.34*f(u,v);return[150*k,160*k,174*k,f(u,v)]},{roughness:.95},1.5);
  mk('terre',(u,v)=>{const k=.35+.8*f(u,v)*(.6+.6*h(u*64,v*64));return[70*k,56*k,40*k,f(v,u)*h(u*64,v*64)]},{roughness:1},1.6);
  mk('mais',(u,v)=>{const s=Math.sin(u*TAU*9+f(u,v)*7),k=clamp(s*.5+.5,0,1)*(.4+.7*f(v,u)),d=h(u*64,v*7);const c=mix([14,17,8],[98,96,46],k*(.5+d*.6));return[c[0],c[1],c[2],k]},{roughness:1},2);
  mk('roche',(u,v)=>{const a=f(u,v),k=.3+.9*a*(.5+.7*g(v,u));return[78*k,76*k,74*k,a]},{},2);
  mk('dalle',(u,v)=>{const a=u*4%1,b=v*4%1,j=a<.03||b<.03,k=.85+.2*f(u,v);const p=h(u*128,v*128)>.86&&!j;return j?[40,40,40,.2]:p?[60*k,60*k,58*k,.3]:[116*k*stain(u,v),114*k*stain(u,v),104*k*stain(u,v),.7]});
  mk('asph',(u,v)=>{const k=.55+.4*f(u,v)+.35*(h(u*64,v*64)-.5),t=Math.abs(g(u,v)-.5)<.006?.5:1;return[52*k*t,53*k*t,57*k*t,h(u*64,v*64)*t]},{roughness:.82},1.2);
  mk('sable',(u,v)=>{const k=.6+.6*f(u,v)*(.7+.5*h(u*64,v*64));return[112*k,92*k,68*k,f(v,u)*h(u*64,v*64)]},{roughness:1},1.4);
  mk('herbe',(u,v)=>{const k=.35+.9*f(u,v)*(.5+.8*h(u*64,v*64)),d=clamp((g(u,v)-.55)*3,0,1);return[mix([46,58,30],[72,62,40],d)[0]*k,mix([46,58,30],[72,62,40],d)[1]*k,mix([46,58,30],[72,62,40],d)[2]*k,h(u*64,v*64)]},{roughness:1},2);
  mk('gravier',(u,v)=>{const q=h(u*64,v*64),k=.5+.6*q;return[104*k,100*k,92*k,q]},{roughness:1},1.6);
  mk('stuc',(u,v)=>{const k=(.86+.22*f(u,v))*stain(u,v,.7);return[176*k,160*k,130*k,h(u*64,v*64)*.6+f(u,v)*.4]},{},.9);
  mk('briq',(u,v)=>{const r=v*12|0,a=(u*5+(r%2)*.5)%1,b=v*12%1,j=a<.045||b<.12,k=(.7+.45*h(((u*5+(r%2)*.5)|0)*7+r*3,r*5))*stain(u,v,.8);return j?[78,74,68,.15]:[122*k,62*k,46*k,.8]},{},1.2);
  mk('coqueB',(u,v)=>{const k=.8+.2*f(u,v),r=clamp((g(u,v)-.57)*5,0,1),l=clamp(f(u*4%1,v*.12)*1.6-1.02,0,.5),j=(u*2%1<.01||v*2%1<.01)?.55:1,c=mix([168*k,172*k,168*k],[108,58,30],clamp(r+l,0,1));return[c[0]*j,c[1]*j,c[2]*j,j*.6]},{metalness:.2,roughness:.5});
  mk('tole',(u,v)=>{const o=.5+.5*Math.sin(u*TAU*12),k=(.62+.4*o)*(.8+.3*f(u,v)),r=clamp((g(u,v)-.6)*4,0,1),c=mix([150*k,44*k,30*k],[170,176,186],r*.5);return[c[0],c[1],c[2],o]},{roughness:.55,metalness:.2},1.8);
  mk('bardage',(u,v)=>{const o=v*8%1,k=(.72+.3*o)*(.85+.25*f(u,v))*stain(u,v,.6),j=o<.07?.45:1;return[148*k*j,150*k*j,142*k*j,o]},{},1.4);
  mk('clairM',(u,v)=>{const k=(.8+.25*f(u,v))*stain(u,v,.8),j=(u*2%1<.012||v*2%1<.012)?.5:1;return[134*k*j,142*k*j,138*k*j,j*.6]},{roughness:.5,metalness:.15},.5);
  mk('pont',(u,v)=>{const p=u*8%1,j=p<.07?.3:1,k=.55+.35*f(u*.7%1,v*.2)+.25*h((u*8|0)*5,v*6|0);return[108*k*j,92*k*j,72*k*j,k*j]},{roughness:.6},.8);
  mk('bureauP',(u,v)=>{const k=(.9+.12*f(u,v))*(.8+.2*stain(u,v,.5));return[158*k,152*k,132*k,f(u,v)]},{},.25);
  mk('blancP',(u,v)=>{const j=(u*2%1<.008||v<.006)?.62:1,k=.97+.05*f(u,v);return[186*k*j,192*k*j,196*k*j,j]},{roughness:.42},.25);
  mk('dalleT',(u,v)=>{const a=u*4%1,c=v*4%1,j=a<.014||c<.014,p=((u*4|0)+(v*4|0))%2,d=p&&Math.hypot(a*10%1-.5,c*10%1-.5)<.2&&a>.08&&a<.92&&c>.08&&c<.92,k=.97+.05*f(u,v);return j?[78,84,88,.3]:d?[44,48,52,.2]:[162*k,168*k,172*k,.8]},{roughness:.3},.4);
  mk('plafT',(u,v)=>{const j=(u*4%1<.02||v*4%1<.02)?.7:1,k=.95+.08*h(u*64,v*64);return[164*k*j,168*k*j,170*k*j,j]},{},.3);
  mk('moqG',(u,v)=>{const p=((u*4|0)+(v*4|0))%2,k=(p?.9:1)*(.75+.4*h(u*64,v*64));return[58*k,68*k,82*k,h(u*64,v*64)]},{},.8);
  mk('lambris',(u,v)=>{const p=u*8|0,w=f(u*.8%1,v*.3),j=(u*8%1<.05)?.35:1,k=.55+.5*w+.18*h(p*5,2);const c=mix([66,38,22],[128,82,48],clamp(k-.3,0,1));return[c[0]*j,c[1]*j,c[2]*j,k*j]},{roughness:.5},.8);
  mk('peintV',(u,v)=>{const k=(.85+.2*f(u,v))*stain(u,v);return[66*k,92*k,78*k,f(u,v)]},{roughness:.4},.35);
  mk('peintB',(u,v)=>{const k=(.85+.2*f(u,v))*stain(u,v);return[78*k,98*k,108*k,f(u,v)]},{roughness:.4},.35);
  mk('creme',(u,v)=>{const k=(.84+.24*f(u,v))*stain(u,v,.8);return[164*k,154*k,126*k,f(u,v)]},{},.4);
  mk('parquet',(u,v)=>{const p=v*8|0,q=(u*2+(p%3)*.33)|0,j=(v*8%1<.05||(u*2+(p%3)*.33)%1<.012)?.4:1,k=.6+.35*f(u*.3,v)+.35*h(p*3+q*11,q*5);return[118*k*j,78*k*j,46*k*j,k*j]},{roughness:.42},.6);
  mk('fleurs',(u,v)=>{const k=(.8+.25*f(u,v))*stain(u,v,.9),a=u*9%1-.5,b=v*9%1-.5,l=Math.hypot(a,b),t=Math.atan2(b,a),p=l<.24+.07*Math.cos(t*5),e=Math.abs(u*3%1-.5)<.02;return p?[140*k,104*k,84*k,.6]:l<.3&&Math.cos(t*2+1)>.7?[112*k,116*k,82*k,.55]:e?[148*k,134*k,98*k,.5]:[164*k,152*k,122*k,.5]},{},.3);
  const S=(n,c,r=.7,o={})=>{M[n]=new T.MeshStandardMaterial({color:c,roughness:r,...o});M[n].keep=1};
  S('noir',0x0c0c0d,.6);S('gris',0x4b4e50,.6);S('clair',0x9a998f,.6);S('blanc',0xb9b8b0,.6);S('beige',0x8f866f,.7);S('vert',0x38473d,.6);S('bleu',0x2c3a4a,.6);S('rouge',0x5e1a16,.5);S('acier',0x9a9ea3,.32,{metalness:.9});S('laiton',0xa5803f,.4,{metalness:.9});S('rouille',0x5b3a26,.85,{metalness:.3});S('drap',0x8e8c80,.95);S('cuir',0x35211a,.55);S('peau',0xa59c8d,.62);S('costume',0x101114,.85);S('chemise',0x8d8f8e,.8);S('cable',0x15161a,.5);S('carton',0x77603f,.9);S('porteM',0x8a3a24,.55);S('porteB',0xb4bcc0,.4);S('blancM',0xc8ced1,.4);S('betonP',0x7d8386,.6);S('pcB',0xb9ae92,.6);S('pcC',0xa2977c,.6);S('stratif',0x8d7252,.4);S('jauneP',0xc9b04a,.7);S('marineT',0x1c2a4a,.9);S('porteF',0x3c5a58,.55);
  M.verre=new T.MeshStandardMaterial({color:0x9fb4b8,roughness:.08,transparent:true,opacity:.16,depthWrite:false});M.verre.keep=1;M.nuit=new T.MeshBasicMaterial({color:0x080c12});M.nuit.keep=1}
/* formes */
const wUV=(g,s=.5)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),c=Math.abs(n.getZ(i));let x,y;if(b>=a&&b>=c){x=p.getX(i);y=p.getZ(i)}else if(a>=c){x=p.getZ(i);y=p.getY(i)}else{x=p.getX(i);y=p.getY(i)}u[i*2]=x*s;u[i*2+1]=y*s}g.setAttribute('uv',new T.BufferAttribute(u,2));return g};
export const at=(o,x=0,y=0,z=0,rx,ry,rz)=>{o.position.set(x,y,z);if(rx!==undefined)o.rotation.set(rx,ry||0,rz||0);return o};
const ms=(g,m)=>{const x=new T.Mesh(g,m);x.castShadow=!m.transparent;x.receiveShadow=true;return x};
export const box=(w,h,d,m)=>ms(wUV(new T.BoxGeometry(w,h,d)),m),cyl=(a,b,h,m,s=14)=>ms(wUV(new T.CylinderGeometry(a,b,h,s)),m),ball=(r,m,s=16)=>ms(wUV(new T.SphereGeometry(r,s,s*.7|0)),m),pln=(w,h,m)=>ms(new T.PlaneGeometry(w,h),m);
const lampM=(c,k=2.4)=>{const m=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)});return m};
export const paper=(w,h,f,bg='#b5a886')=>{const c=can(256,Math.round(256*h/w),(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);for(let i=0;i<30;i++){x.fillStyle=`rgba(60,40,15,${rnd()*.07})`;x.beginPath();x.arc(rnd()*W,rnd()*H,rnd()*60,0,7);x.fill()}x.fillStyle=x.strokeStyle='#1c1712';if(f)f(x,W,H);else{for(let i=0;i<12;i++)x.fillRect(W*.12,H*(.16+i*.062),W*(.5+rnd()*.26),2.5);x.fillRect(W*.12,H*.07,W*.4,6)}});return pln(w,h,new T.MeshStandardMaterial({map:tex(c),roughness:.95,emissive:0xffffff,emissiveMap:tex(c),emissiveIntensity:.05}))};
export const mural=(w,h,t,o={})=>{const c=can(512,Math.round(512*h/w),(x,W,H)=>{x.fillStyle=o.c||'#14100e';x.textAlign='center';x.textBaseline='middle';let s=o.s||H*.8;const L=t.split('|');s/=L.length;x.font=s+'px '+(o.f||'Main');for(const l of L)while(x.measureText(l).width>W*.94){s*=.94;x.font=s+'px '+(o.f||'Main')}L.forEach((l,i)=>x.fillText(l,W/2,H*(i+.5)/L.length));if(!o.f){x.globalCompositeOperation='destination-out';for(let i=0;i<240;i++){x.globalAlpha=rnd()*.5;x.fillRect(rnd()*W,rnd()*H,rnd()*9,1+rnd()*2)}}});const m=new T.MeshStandardMaterial({map:tex(c),transparent:true,roughness:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});if(o.e){m.emissive=new T.Color(o.e);m.emissiveMap=m.map;m.emissiveIntensity=o.k||.8}const p=pln(w,h,m);p.castShadow=false;return p};
/* le Calme : un homme en costume, le visage presque vide */
function calmeV(o={}){const g=new T.Group(),B=(x,y,z,r,l,m,rz=0,rx=0)=>{const c=ms(new T.CapsuleGeometry(r,l,5,12),m);at(c,x,y,z,rx,0,rz);g.add(c);return c},s=o.m||M.costume;
  for(const q of[-1,1]){B(q*.105,.5,0,.082,.78,s,q*.02);const f=box(.11,.07,.27,M.noir);at(f,q*.115,.04,.05);g.add(f);B(q*.262,1.13,.01,.055,.66,s,q*.05);const h=ms(new T.SphereGeometry(.05,12,10),M.peau);h.scale.set(.75,1.9,.55);at(h,q*.285,.72,.02);g.add(h);for(let i=0;i<4;i++){const d=B(q*.285+(i-1.5)*.02,.6,.025,.0085,.11,M.peau);d.castShadow=false}}
  const t=ms(new T.LatheGeometry([[0,.86],[.17,.87],[.175,1],[.17,1.16],[.215,1.42],[.2,1.52],[.09,1.585],[0,1.59]].map(p=>new T.Vector2(...p)),18),s);t.scale.z=.6;g.add(t);const ch=ms(new T.PlaneGeometry(.12,.3),M.chemise);at(ch,0,1.41,.121,-.1);g.add(ch);const cr=box(.032,.29,.012,M.noir);at(cr,0,1.4,.128,-.1);g.add(cr);B(0,1.6,0,.05,.09,M.peau);
  const H=new T.Group();at(H,0,1.67,.005);const hg=new T.SphereGeometry(.108,36,28),p=hg.attributes.position,col=new Float32Array(p.count*3);hg.scale(.83,1.2,.95);for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1;if(z>0){for(const q of[-1,1]){const d=Math.hypot((x-q*.036)/1.1,(y-.018)*1.15);const e=Math.exp(-d*d/.00036);z-=.022*e;k*=1-.94*Math.exp(-d*d/.0002)}const n=Math.exp(-(x*x/.00012+(y+.012)*(y+.012)/.0011));z+=.012*n;const mo=Math.exp(-(x*x/(o.b?.0009:.0011)+(y+.066)*(y+.066)/(o.b?.0016:.000022)));z-=.012*mo;k*=1-.9*mo}if(y<-.05)x*=1+(y+.05)*2.6;p.setXYZ(i,x,y,z);col.set([k,k*(.96+.04*k),k*(.92+.08*k)],i*3)}hg.setAttribute('color',new T.BufferAttribute(col,3));hg.computeVertexNormals();const hm=new T.MeshStandardMaterial({color:0xb5ad9f,vertexColors:true,roughness:.55});H.add(ms(hg,hm));if(!o.nu&&!o.b){const q=new T.SphereGeometry(.1115,20,14,0,TAU,0,1.5);q.rotateX(-.62);q.scale(.83,1.2,.95);H.add(ms(q,M.noir))}g.add(H);g.userData.head=H;g.userData.no=1;g.scale.setScalar(o.s||1.1);return g}
/* accessoires : dos au mur, origine au sol */
const b=(g,w,h,d,m,x=0,y=0,z=0,ry=0)=>{const o=at(box(w,h,d,M[m]||m),x,y,z,0,ry,0);g.add(o);return o},c_=(g,a,r,h,m,x,y,z,s)=>{const o=at(cyl(a,r,h,M[m]||m,s),x,y,z);g.add(o);return o};
const Z=-.98;// plan du mur
export const PR={
  bureau(g){b(g,1.5,.05,.72,'bois',0,.75,Z+.4);for(const x of[-.6,.6])b(g,.36,.72,.62,'bois',x,.36,Z+.38);for(const y of[.2,.42,.62])b(g,.12,.02,.02,'laiton',.6,y,Z+.7);return[1.5,.75]},
  table(g){b(g,1.3,.05,.75,'bois',0,.74,Z+.6);for(const x of[-.55,.55])for(const z of[-.28,.28])b(g,.06,.72,.06,'bois',x,.36,Z+.6+z);return[1.3,.95]},
  chaise(g){b(g,.44,.04,.44,'bois',0,.46,0);for(const x of[-.19,.19])b(g,.04,.55,.04,'bois',x,.735,-.2);b(g,.4,.42,.03,'bois',0,.78,-.2);for(const x of[-.18,.18])for(const z of[-.18,.18])b(g,.04,.46,.04,'bois',x,.23,z);return[.5,.5,0]},
  classeur(g){for(const x of[-.52,0,.52]){b(g,.5,1.42,.6,'vert',x,.71,Z+.32);for(let i=0;i<4;i++){b(g,.44,.3,.02,'vert',x,.2+i*.34,Z+.635);b(g,.12,.025,.03,'acier',x,.27+i*.34,Z+.655);b(g,.14,.06,.01,'beige',x,.17+i*.34,Z+.648)}}return[1.56,.65]},
  etagere(g){for(const x of[-.85,.85])b(g,.05,2.1,.45,'metal',x,1.05,Z+.25);for(let i=0;i<5;i++){b(g,1.7,.03,.45,'metal',0,.1+i*.49,Z+.25);if(i<4)for(let k=0;k<4;k++)if(rnd()>.25){const h=.2+rnd()*.13;b(g,.32,h,.34,'carton',-.62+k*.41+rnd()*.05,.114+i*.49+h/2,Z+.25,rnd()*.2-.1)}}return[1.75,.5]},
  livres(g){b(g,1.7,2.1,.05,'bois',0,1.05,Z+.05);for(let i=0;i<5;i++){b(g,1.7,.04,.32,'bois',0,.08+i*.5,Z+.2);if(i<4){let x=-.78;while(x<.74){const w=.04+rnd()*.05,h=.26+rnd()*.14;b(g,w,h,.22,['rouge','vert','bleu','beige','cuir','noir'][rnd()*6|0],x,.1+i*.5+h/2,Z+.19);x+=w+.006+(rnd()<.08?.12:0)}}}return[1.75,.4]},
  lit(g){b(g,.95,.28,1.95,'metal',0,.3,0);b(g,.9,.18,1.9,'drap',0,.5,0);b(g,.6,.1,.35,'blanc',0,.63,-.72);b(g,.95,.7,.05,'metal',0,.6,-.96);return[1,1.96,0]},
  tele(g){b(g,.9,.5,.45,'bois',0,.25,Z+.3);b(g,.72,.58,.5,'noir',0,.8,Z+.32);const s=at(pln(.52,.42,new T.MeshBasicMaterial({color:0x0a0f10})),-.05,.82,Z+.575);g.add(s);g.userData.ecran=s;return[.9,.6]},
  evier(g){b(g,.6,.16,.45,'blanc',0,.85,Z+.24);c_(g,.05,.07,.8,'blanc',0,.4,Z+.2);b(g,.03,.16,.03,'acier',0,1,Z+.1);return[.6,.5]},
  casiers(g){for(let i=0;i<4;i++){b(g,.4,1.85,.45,'bleu',-.63+i*.42,.93,Z+.24);for(let k=0;k<4;k++)b(g,.22,.012,.02,'noir',-.63+i*.42,1.5+k*.05,Z+.47);b(g,.03,.1,.03,'acier',-.5+i*.42,.95,Z+.47)}return[1.7,.5]},
  baril(g){c_(g,.3,.3,.9,'rouille',0,.45,-.3);for(const y of[.3,.6])c_(g,.31,.31,.03,'rouille',0,y,-.3);return[.62,.62,-.3]},
  caisse(g){b(g,1.1,.9,1,'grange',0,.45,-.2);b(g,.7,.6,.7,'grange',.1,1.2,-.25,.3);return[1.15,1.05,-.2]},
  machine(g){b(g,1.6,1.7,.8,'metal',0,.85,Z+.45);b(g,.5,.35,.05,'noir',-.35,1.3,Z+.87);for(let i=0;i<4;i++)c_(g,.05,.05,1.1,'acier',.2+i*.16,2.1,Z+.4,8);b(g,.6,.3,.06,'gris',.35,.6,Z+.87);return[1.65,.95]},
  chariot(g){b(g,.75,.05,1.9,'acier',0,.8,0);b(g,.65,.08,1.8,'drap',0,.86,0);for(const x of[-.3,.3])for(const z of[-.8,.8])c_(g,.02,.02,.78,'acier',x,.4,z,6);return[.8,1.95,0]},
  corps(g){PR.chariot(g);const s=new T.CapsuleGeometry(.23,1.25,6,14);s.rotateX(Math.PI/2);s.scale(1.05,.62,1);g.add(at(ms(wUV(s),M.drap),0,.97,.05));const h=ball(.14,M.drap);g.add(at(h,0,1.02,-.78));return[.8,1.95,0]},
  tiroirs(g){for(let i=0;i<3;i++)for(let k=0;k<3;k++){b(g,.6,.62,.1,'acier',-.62+i*.62,.4+k*.66,Z+.08);b(g,.2,.05,.06,'noir',-.62+i*.62,.4+k*.66,Z+.15);g.add(at(mural(.14,.12,String(k*3+i+1),{f:'Mach',s:50}),-.62+i*.62,.58+k*.66,Z+.135))}return[1.9,.2]},
  mannequin(g){const m=calme({nu:1});m.userData.no=0;g.add(at(m,0,0,-.2));g.userData.cal=m;return[.5,.45,-.2]},
  epouvantail(g){c_(g,.04,.05,2.1,'bois',0,1.05,0,8);const t=b(g,1.7,.06,.06,'bois',0,1.5,0);b(g,.5,.75,.22,'costume',0,1.3,0);b(g,1.5,.15,.13,'costume',0,1.5,0);const h=ball(.17,M.carton);h.scale.y=1.2;g.add(at(h,0,1.85,.02,.2,0,.15));for(const q of[-1,1])g.add(at(ball(.03,M.noir,8),q*.06,1.9,.17));c_(g,.32,.32,.03,'noir',0,2,0,16);c_(g,.15,.18,.2,'noir',0,2.1,0,12);return[.5,.4,0]},
  arbre(g){const h=5+rnd()*3;c_(g,.12,.24,h,'grange',0,h/2,0,9);for(let i=0;i<7;i++){const a=rnd()*TAU,l=.8+rnd()*1.4,q=c_(g,.02,.06,l,'grange',Math.cos(a)*l*.4,1.6+i*.55,Math.sin(a)*l*.4,5);q.rotation.set(Math.sin(a)*1.05,0,-Math.cos(a)*1.05)}return[.5,.5,0]},
  voiture(g){b(g,1.8,.55,4.1,'bleu',0,.62,0);b(g,1.6,.55,2,'noir',0,1.15,.15);b(g,1.5,.06,1.8,'bleu',0,1.45,.15);for(const x of[-.8,.8])for(const z of[-1.3,1.3]){const w=at(cyl(.33,.33,.24,M.noir,16),x,.33,z,0,0,Math.PI/2);g.add(w)}for(const x of[-.6,.6])g.add(at(box(.3,.16,.04,lampM(0xffe9b0,1.2)),x,.68,-2.07));return[1.9,4.2,0]},
  piano(g){b(g,1.5,1.2,.55,'cuir',0,.6,Z+.3);b(g,1.5,.08,.35,'cuir',0,.72,Z+.7);b(g,1.36,.03,.16,'blanc',0,.775,Z+.76);for(let i=0;i<14;i++)if(i%7!==2&&i%7!==6)b(g,.05,.03,.09,'noir',-.61+i*.095,.8,Z+.73);return[1.5,.95]},
  pupitres(g){for(const x of[-.55,.55]){b(g,.65,.04,.45,'bois',x,.68,-.1);for(const q of[-.27,.27])b(g,.03,.68,.03,'acier',x+q,.34,-.1);b(g,.36,.03,.34,'bois',x,.42,.45);b(g,.36,.24,.03,'bois',x,.72,.62);for(const q of[-.16,.16]){b(g,.025,.84,.025,'acier',x+q,.42,.62);b(g,.025,.42,.025,'acier',x+q,.21,.3)}}return[1.75,1.1,.15]},
  chaudiere(g){c_(g,.55,.55,1.86,'rouille',0,.93,-.35,20);c_(g,.12,.12,1.3,'rouille',.2,2.4,-.35);b(g,.42,.3,.1,'noir',0,.7,.2);return[1.15,1.15,-.35]},
  silhouette(g){return PR.mannequin(g)},
  serveur(g){b(g,1.9,2.25,.9,'noir',0,1.12,-.4);for(let r=0;r<2;r++)for(let i=0;i<9;i++){b(g,.8,.19,.02,'gris',-.46+r*.92,.25+i*.22,.055);for(let k=0;k<5;k++)if(rnd()>.4)g.add(at(new T.Mesh(new T.PlaneGeometry(.022,.022),LED[rnd()*3|0]),-.76+r*.92+k*.05,.25+i*.22,.068))}return[1.92,.95,-.4]},
  antenne(g){c_(g,.12,.2,1.6,'acier',0,.8,0);b(g,.09,.09,.95,'acier',0,1.58,.42);for(const x of[-.3,.3])b(g,.04,.04,.9,'acier',x*.6,1.5,.42,x*.7);const s=ms(wUV(new T.SphereGeometry(1.2,24,10,0,TAU,0,.95)),M.blanc.clone());s.material.side=T.DoubleSide;s.material.keep=0;g.add(at(s,0,2.5,.5,2.4,0,0));return[.6,.6,0]},
  missile(g){c_(g,.8,.8,9,'blanc',0,4.5,0,24);c_(g,.02,.8,1.4,'noir',0,9.7,0,24);return[1.7,1.7,0]},
  puits(g){c_(g,.75,.8,.8,'roche',0,.4,0,18);g.add(at(new T.Mesh(new T.CircleGeometry(.62,20),new T.MeshBasicMaterial({color:0})),0,.81,0,-Math.PI/2));for(const x of[-.75,.75])b(g,.09,1.9,.09,'grange',x,.95,0);b(g,1.6,.08,.08,'grange',0,1.85,0);return[1.6,1.6,0]},
  tuyaux(g){for(let i=0;i<4;i++)c_(g,.06,.06,3,'rouille',-.5+i*.33,1.5,Z+.12,8);return[1.3,.2]},
  fauteuil(g){b(g,.7,.4,.7,'cuir',0,.25,0);for(const x of[-.3,.3])for(const z of[-.28,.28])b(g,.06,.08,.06,'noir',x,.04,z);b(g,.7,.7,.16,'cuir',0,.7,-.3);for(const q of[-.37,.37])b(g,.12,.55,.7,'cuir',q,.32,0);return[.85,.8,0]},
  tombe(g){b(g,.8,1,.16,'roche',0,.5,-.4);return[.85,.25,-.4]},
  cercueil(g){b(g,.8,.55,2,'bois',0,.35,0);return[.85,2,0]},
  serre(g){b(g,1.6,.7,.7,'metal',0,.35,Z+.4);for(let i=0;i<9;i++)c_(g,.01,.03,.4+rnd()*.4,'mais',-.65+i*.16,.95,Z+.4,5);return[1.6,.8]}
};
let LED=[];
export function initLed(){LED=[[.2,2.4,1],[2.4,1.4,.1],[2.5,.2,.1]].map(c=>{const m=new T.MeshBasicMaterial({color:new T.Color(...c)});m.keep=1;return m})}
/* murs, sols, plafonds fusionnés */
export function murs(L,th){let dy=0,EN='';const G={},EF=th.fac||th.ex||(th.ext?'beton':0),put=(m,P,n,U,dos)=>{if(EF&&!dos&&!n[1]&&!EN)put(EF,[P[1],P[0],P[3],P[2]],[-n[0],0,-n[2]],[U[1],U[0],U[3],U[2]],1);const g=G[(dos?'<':EN)+m]??={p:[],n:[],u:[]};for(const i of[0,1,2,0,2,3]){g.p.push(P[i][0],P[i][1]+dy,P[i][2]);g.n.push(...n);g.u.push(...U[i])}},s=.42,zone=L.zone,w=c=>c==='#'||c==='%',air=L.air;
  const ded=(i,j)=>L.libre(i,j)&&!air(i,j)&&!L.sous(i,j),cloi=(i,j)=>chr(i,j)==='#'&&(ded(i-1,j)&&ded(i+1,j)||ded(i,j-1)&&ded(i,j+1)),corn=(i,j,a,q,h,o)=>th.bord||(L.cor??=[]).push([i*C+a*(o?1.06:.94),j*C+q*(o?1.06:.94),a,h]);
  // pan de mur, percé s'il porte une fenêtre ; bas : soubassement peint
  const pan=(i,j,a,q,m,h,bas,tr)=>{const x=i*C,y=j*C,X0=x-1,X1=x+1,Z0=y-1,Z1=y+1,[A,B]=q<0?[[X0,Z0],[X1,Z0]]:q>0?[[X1,Z1],[X0,Z1]]:a<0?[[X0,Z1],[X0,Z0]]:[[X1,Z0],[X1,Z1]],n=[-a,0,-q],k=a?1:0,o=[n[0]*.014,n[2]*.014];
    const r=(t0,t1,y0,y1,mt,of)=>{if(t1-t0<.001||y1-y0<.001)return;const L_=(t)=>[A[0]+(B[0]-A[0])*t+(of?o[0]:0),A[1]+(B[1]-A[1])*t+(of?o[1]:0)],P=L_(t0),Q=L_(t1);put(mt,[[P[0],y0,P[1]],[Q[0],y0,Q[1]],[Q[0],y1,Q[1]],[P[0],y1,P[1]]],n,[[P[k]*s,y0*s],[Q[k]*s,y0*s],[Q[k]*s,y1*s],[P[k]*s,y1*s]])};
    const f=L.baies?.get(i+','+j+','+a+','+q),bd=bas?[[0,bas[1],bas[0]],[bas[1],h,m]]:[[0,h,m]];
    for(const[y0,y1,mt]of bd){if(!f){r(0,1,y0,y1,mt);continue}const u=f.w/4,t0=.5-u,t1=.5+u,v0=f.y-f.h/2,v1=f.y+f.h/2;r(0,t0,y0,y1,mt);r(t1,1,y0,y1,mt);r(t0,t1,y0,Math.min(y1,Math.max(y0,v0)),mt);r(t0,t1,Math.max(y0,Math.min(y1,v1)),y1,mt)}
    if(tr){r(0,1,0,.11,tr,1);if(bas)r(0,1,bas[1]-.025,bas[1]+.025,tr,1);if(th.corn)r(0,1,h-.08,h,tr,1)}};
  for(let j=0;j<L.rows.length;j++)for(let i=0;i<L.rows[j].length;i++){const c=chr(i,j);dy=0;
    if(L.bat?.has(i+','+j)){if(th.fac||th.bord){EN='>';for(const[a,q]of[[0,-1],[0,1],[-1,0],[1,0]]){const k=(i+a)+','+(j+q);if(L.libre(i+a,j+q)&&!L.sous(i+a,j+q)||L.bat.has(k)||!th.fac&&chr(i+a,j+q)!==' ')continue;pan(i+a,j+q,-a,-q,th.fac||th.bord,th.hf||th.h,th.fbas)}EN=''}continue}
    if(c==='#'&&th.ex&&cloi(i,j)){const hh=Math.max(...[[0,-1],[0,1],[-1,0],[1,0]].map(([a,q])=>ded(i+a,j+q)?zone(i+a,j+q).h||th.h||3:0));EN='>';for(const[a,q]of[[0,-1],[0,1],[-1,0],[1,0]]){if(L.libre(i+a,j+q)||cloi(i+a,j+q))continue;pan(i+a,j+q,-a,-q,th.ex,hh);corn(i+a,j+q,-a,-q,hh)}EN='';continue}
    if(w(c)||c===' ')continue;const z=zone(i,j),h=z.h||th.h||3,x=i*C,y=j*C,X0=x-1,X1=x+1,Z0=y-1,Z1=y+1,ex=air(i,j);if(L.marche(i,j)){const b=th.esc.y;dy=b;for(const a of[-1,1])pan(i,j,a,0,z.mur,2.8-b,0,0);continue}if(L.sous(i,j))dy=th.esc.y;
    if(z.sol)put(z.sol,[[X0,0,Z1],[X1,0,Z1],[X1,0,Z0],[X0,0,Z0]],[0,1,0],[[X0*s,-Z1*s],[X1*s,-Z1*s],[X1*s,-Z0*s],[X0*s,-Z0*s]]);
    if(z.pla&&!ex)put(z.pla,[[X0,h,Z0],[X1,h,Z0],[X1,h,Z1],[X0,h,Z1]],[0,-1,0],[[X0*s,Z0*s],[X1*s,Z0*s],[X1*s,Z1*s],[X0*s,Z1*s]]);
    for(const[a,q]of[[0,-1],[0,1],[-1,0],[1,0]]){const k=chr(i+a,j+q);
      if(!w(k)){if(k===' '||ex)continue;const hz=zone(i+a,j+q),h2=hz.h||th.h||3;if(air(i+a,j+q)||h<=h2||!z.pla)continue;const[A,B]=q<0?[[X0,Z0],[X1,Z0]]:q>0?[[X1,Z1],[X0,Z1]]:a<0?[[X0,Z1],[X0,Z0]]:[[X1,Z0],[X1,Z1]];put(z.mur,[[A[0],h2,A[1]],[B[0],h2,B[1]],[B[0],h,B[1]],[A[0],h,A[1]]],[-a,0,-q],[[0,0],[.8,0],[.8,.4],[0,.4]]);continue}
      if(ex){if(L.clo.has((i+a)+','+(j+q)))continue;if(k==='%'){if(th.mur2!=='neige')pan(i,j,a,q,th.mur2,h);continue}EN='>';pan(i,j,a,q,z.fac||th.fac||z.mur,th.hf||h,th.fbas);EN='';continue}
      if(th.ex&&k==='#'&&!cloi(i+a,j+q)&&!L.sous(i,j))corn(i,j,a,q,h,1);pan(i,j,a,q,k==='%'?(z.mur2||th.mur2):z.mur,h,k==='%'?0:z.bas,k==='%'?0:z.tr)}}
  for(const m in G){const dos=m[0]==='<',m_=m.replace(/^[<>]/,''),g=new T.BufferGeometry(),q=G[m];g.setAttribute('position',new T.Float32BufferAttribute(q.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));const o=new T.Mesh(g,M[m_]);o.userData.mur=m;o.receiveShadow=true;o.castShadow=!dos&&m_!=='neige'&&m_!=='terre';E.scene.add(o)}}
// regroupe les objets fixes par matière
export function fusion(list){const by=new Map();for(const g of list){g.updateWorldMatrix(true,true);g.traverse(o=>{if(!o.isMesh||!o.material.keep||o.material.transparent)return;let v=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(const k in v.attributes)if(!['position','normal','uv'].includes(k))v.deleteAttribute(k);if(!v.attributes.uv)return;v.applyMatrix4(o.matrixWorld);(by.get(o.material)||by.set(o.material,[]).get(o.material)).push(v);o.userData.x=1})}
  for(const g of list){const r=[];g.traverse(o=>{if(o.userData.x)r.push(o)});r.forEach(o=>{o.parent.remove(o);o.geometry.dispose()})}for(const[m,v]of by){const o=new T.Mesh(mergeGeometries(v),m);o.castShadow=o.receiveShadow=true;E.scene.add(o);v.forEach(x=>x.dispose())}}
export const cookie=()=>{const t=tex(can(256,256,(x,W)=>{x.fillStyle='#000';x.fillRect(0,0,W,W);const g=x.createRadialGradient(128,128,0,128,128,126);[[0,'#fff'],[.2,'#f0ecdf'],[.32,'#c4c0b4'],[.38,'#c9c5b8'],[.5,'#8d8a82'],[.72,'#474643'],[.92,'#161616'],[1,'#000']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,W,W);x.globalAlpha=.05;x.strokeStyle='#000';for(let i=0;i<9;i++){x.lineWidth=2+rnd()*5;x.beginPath();x.arc(128+rnd()*8,128+rnd()*8,18+rnd()*90,rnd()*6,rnd()*6+2);x.stroke()}}));t.keep=1;return t};
PR.conteneur=g=>{b(g,1.9,2.4,1.9,'metal',0,1.2,0);for(let i=0;i<9;i++)for(const z of[-.96,.96])b(g,.07,2.3,.05,'rouille',-.84+i*.21,1.2,z);return[1.95,1.95,0]};

/* habillage automatique : étroit, le long des murs, jamais devant une porte */
Object.assign(PR,{
  radiateur(g){for(let i=0;i<9;i++)b(g,.07,.6,.12,'beige',-.4+i*.1,.45,Z+.1);for(const y of[.24,.66]){b(g,.96,.05,.05,'beige',0,y,Z+.1);for(const x of[-.3,.3])b(g,.04,.05,.1,'gris',x,y,Z+.04)}for(const x of[-.4,.4])b(g,.04,.17,.06,'beige',x,.085,Z+.1);return[1,.24]},
  cartons(g){let y=0;for(let i=0;i<2+rnd()*2;i++){const h=.26+rnd()*.14;b(g,.46-i*.04,h,.38,'carton',rnd()*.08,y+h/2,Z+.24,rnd()*.3-.15);y+=h}if(rnd()<.6)b(g,.4,.3,.36,'carton',.52,.15,Z+.24,rnd()*.4);return[1.1,.48]},
  portemanteau(g){c_(g,.02,.02,1.75,'cuir',0,.88,Z+.25,8);c_(g,.18,.2,.03,'cuir',0,.02,Z+.25);if(rnd()<.7){const m=b(g,.42,.95,.16,'costume',0,1.15,Z+.27);b(g,.5,.12,.17,'costume',0,1.6,Z+.27)}return[.45,.45]},
  extincteur(g){c_(g,.08,.08,.42,'rouge',0,1,Z+.12);c_(g,.02,.04,.1,'noir',0,1.26,Z+.12,8);for(const y of[.88,1.12])b(g,.15,.035,.08,'gris',0,y,Z+.035);return null},
  affiche(g){for(let i=0;i<1+rnd()*3;i++){const w=.24+rnd()*.3,p=paper(w,w*1.35);at(p,-.55+rnd()*1.1,1.35+rnd()*.5,Z+.012+i*.003,0,0,rnd()*.2-.1);g.add(p)}return null},
  conduite(g){c_(g,.07,.07,2.6,'rouille',rnd()-.5,1.3,Z+.1,10);const t=at(cyl(.05,.05,1.9,M.acier,10),0,2.2,Z+.12,0,0,Math.PI/2);g.add(t);return null},
  coffret(g){b(g,.4,.55,.16,'gris',0,1.4,Z+.08);b(g,.03,1.1,.03,'cable',.05,2.2,Z+.04);b(g,.03,.9,.03,'cable',-.08,.65,Z+.04);return null},
  chaiseV(g){const h=new T.Group();b(h,.44,.04,.44,'bois',0,.46,0);b(h,.44,.55,.04,'bois',0,.735,-.2);for(const x of[-.18,.18])for(const z of[-.18,.18])b(h,.04,.46,.04,'bois',x,.23,z);at(h,0,.24,Z+.55,Math.PI/2,0,.5);g.add(h);return[.7,.7]},
  seau(g){c_(g,.16,.12,.3,'gris',rnd()*.6-.3,.15,Z+.3);c_(g,.012,.012,1.4,'bois',.4,.7,Z+.12,6);return null},
  gravats(g){for(let i=0;i<7;i++){const s=.05+rnd()*.14;const o=b(g,s*1.6,s,s*1.2,'beton',rnd()*1.4-.7,s/2,Z+.15+rnd()*.5,rnd()*3)}return null},
  bottes(g){for(let i=0;i<3;i++){const o=at(cyl(.3,.3,.7,M.beige,12),-.6+i*.62,.3,Z+.4,Math.PI/2,0,0);g.add(o)}return[1.9,.75]},
  congere(g){const o=ball(.8,M.neige,12);o.scale.set(1.2,.35,.7);g.add(at(o,0,0,Z+.3));return null}
});
export const DECO={bureau:['radiateur','cartons','portemanteau','extincteur','affiche','affiche','coffret','chaiseV','seau','gravats'],indus:['conduite','conduite','coffret','cartons','extincteur','seau','gravats'],maison:['radiateur','cartons','portemanteau','affiche','chaiseV'],ferme:['cartons','seau','bottes','chaiseV'],soin:['radiateur','extincteur','seau','chaiseV','coffret','affiche','gravats'],serveur:['coffret','conduite','cartons','extincteur']};
// tiges de maïs devant les murs de feuilles
export function tiges(L){const c=can(128,256,(x,w,h)=>{x.strokeStyle='#6f7338';x.lineWidth=5;x.beginPath();x.moveTo(64,h);x.quadraticCurveTo(58,h*.5,66,8);x.stroke();for(let i=0;i<9;i++){const y=30+i*24,s=i%2?1:-1;x.fillStyle=['#585f2c','#7b7a3a','#494f25'][i%3];x.beginPath();x.moveTo(64,y+20);x.quadraticCurveTo(64+s*26,y-20,64+s*(44+rnd()*18),y+6+rnd()*26);x.quadraticCurveTo(64+s*26,y-4,64,y+30);x.fill()}x.fillStyle='#8a7a48';x.beginPath();x.ellipse(66,20,6,22,0,0,7);x.fill()});
  const m=new T.MeshStandardMaterial({map:tex(c),alphaTest:.45,side:T.DoubleSide,roughness:1}),P=[];for(const[i,j]of L.free)for(const[a,q]of[[0,-1],[0,1],[1,0],[-1,0]])if(chr(i+a,j+q)==='%')for(let k=0;k<7;k++){const u=(k+.5)/7*2-1+rnd()*.2-.1,d=.84+rnd()*.12;P.push([i*C+(a?a*d:u),j*C+(q?q*d:u)])}
  const I=new T.InstancedMesh(new T.PlaneGeometry(1.05,2.7),m,P.length),D=new T.Object3D();P.forEach(([x,z],k)=>{D.position.set(x,1.3+rnd()*.25,z);D.rotation.set(rnd()*.16-.08,rnd()*6.28,rnd()*.16-.08);D.updateMatrix();I.setMatrixAt(k,D.matrix)});I.userData.no=1;I.castShadow=I.receiveShadow=true;I.frustumCulled=false;E.scene.add(I)}
