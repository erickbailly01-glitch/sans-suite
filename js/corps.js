// Les corps : vraie anatomie, squelette, regard, paupières, bouche. Données fabriquées à l'avance dans gens/
import {T,E,clamp} from './engine.js?v=27';
const V=(x,y,z)=>new T.Vector3(x,y,z),D={},PAR={hanche:0,ventre:'hanche',torse:'ventre',cou:'torse',tete:'cou'};
for(const s of'GD')Object.assign(PAR,{['clav'+s]:'torse',['bras'+s]:'clav'+s,['avant'+s]:'bras'+s,['main'+s]:'avant'+s,['cuisse'+s]:'hanche',['jambe'+s]:'cuisse'+s,['pied'+s]:'jambe'+s});
const NOM=Object.keys({hanche:1,ventre:1,torse:1,cou:1,tete:1}).concat(...['G','D'].map(s=>['clav','bras','avant','main','cuisse','jambe','pied'].map(n=>n+s)));
const TX={},tx=(f,c)=>TX[f]??=(()=>{const t=new T.TextureLoader().load('gens/'+f);t.colorSpace=c?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=4;t.keep=1;return t})();
export const GENS=['calme','garde','gilet','chale','salopette','blouse','pull','robe','pilote','soin'];
/* lecture d'un personnage : une seule fois, puis partagé */
export function charge(id){const d=D[id]??={};return d.p??=fetch('gens/'+id+'.bin').then(r=>{if(!r.ok)throw Error(id);return r.arrayBuffer()}).then(b=>{const n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n;h.g={};
  for(const p of h.parts){const g=new T.BufferGeometry(),A=(K,at,l)=>new K(b.slice(o+at,o+at+l*K.BYTES_PER_ELEMENT)),P=A(Int16Array,p.p,p.v*3),f=new Float32Array(P.length);for(let i=0;i<f.length;i++)f[i]=P[i]*1e-4;g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(A(Int8Array,p.no,p.v*3),3,true));g.setAttribute('uv',new T.BufferAttribute(A(Uint16Array,p.uv,p.v*2),2,true));g.setAttribute('skinIndex',new T.BufferAttribute(A(Uint8Array,p.si,p.v*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(A(Uint8Array,p.sw,p.v*4),4,true));g.setIndex(new T.BufferAttribute(A(Uint16Array,p.i,p.t),1));if(p.co!==undefined)g.setAttribute('poil',new T.BufferAttribute(A(Uint8Array,p.co,p.v*2),2,true));
    if(p.mo){g.morphTargetsRelative=true;g.morphAttributes.position=p.mo.map(([k,a,c])=>{const I=A(Uint16Array,a,k),W=A(Int16Array,c,k*3),q=new Float32Array(p.v*3);for(let i=0;i<k;i++)for(let j=0;j<3;j++)q[I[i]*3+j]=W[i*3+j]*5e-5;return new T.BufferAttribute(q,3)})}
    g.keep=1;h.g[p.n]=g}
  h.m=matieres(h);d.h=h;return h})}
const bruitT=()=>TX.poil??=(()=>{const n=256,a=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){const v=Math.random()*255;a.set([v,v,v,255],i*4)}const t=new T.DataTexture(a,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;t.keep=1;return t})();
function matieres(h){const id=h.id,m={},S=(k,o)=>{const q=new T.MeshStandardMaterial(o);q.keep=1;return m[k]=q};
  const pe=S('peau',{map:tx(id+'_p.jpg',1),normalMap:tx(id+'_n.jpg'),color:id==='calme'?0xb4b0aa:0xb2aaa4,roughness:id==='calme'?.5:.66,normalScale:new T.Vector2(.55,.55)});
  // la peau laisse passer un peu de lumière rouge dans l'ombre
  if(id!=='calme')pe.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nfloat fr_=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.5);reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(.10,.02,.0)*fr_+vec3(.35,.07,.035)*diffuseColor.rgb*reflectedLight.indirectDiffuse;')};
  for(const p of h.parts){const n=p.n;if(n.startsWith('habit')){const o={map:tx(`${id}_${n}.${p.al?'webp':'jpg'}`,1),roughness:/shoes/.test(p.tex)?.45:.88,side:T.DoubleSide,color:/shoes/.test(p.tex)?0xffffff:0xb4b2ae};if(!/elegantsuit|shoes02|shoes03/.test(p.tex)||/female/.test(p.tex)){o.normalMap=tx(p.tex+'_n.jpg');o.normalScale=new T.Vector2(.9,.9)}if(p.al)o.alphaTest=.5;S(n,o)}
    if(n==='cheveux')S(n,{map:tx(id+'_cheveux.webp',1),alphaTest:.42,side:T.DoubleSide,roughness:.9});if(n==='cheveux')S('meches',{map:tx(id+'_cheveux.webp',1),transparent:true,depthWrite:false,side:T.DoubleSide,roughness:.95});if(n==='sourcils'||n==='cils')S(n,{map:tx(`${id}_${n}.webp`,1),transparent:true,depthWrite:false,roughness:.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
    if(n.startsWith('oeil')&&!m.oeil){const o=S('oeil',{map:tx(id+'_oeil.jpg',1),roughness:.12,color:0xd8d2ca})}if(n.endsWith('teeth')&&!m.dents)S('dents',{color:0x9a8f7c,roughness:.35});
    if(n==='chaleE')S(n,{color:0x5a4636,roughness:1,normalMap:tx('female_elegantsuit01_n.jpg'),normalScale:new T.Vector2(1.6,1.6),side:T.DoubleSide});if(n==='chignon')S(n,{color:0x9d998f,roughness:.7});
    if(n==='barbe'){const q=S('barbe',{color:0x8d8781,map:tx(id+'_p.jpg',1),roughness:.95,side:T.DoubleSide});q.onBeforeCompile=s=>{s.uniforms.po_={value:bruitT()};s.vertexShader='attribute vec2 poil;varying vec2 vP_;varying vec3 vB_;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP_=poil;vB_=position;');s.fragmentShader='uniform sampler2D po_;varying vec2 vP_;varying vec3 vB_;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat n_=texture2D(po_,vMapUv*vec2(7.,5.)).r;if(n_*(.35+.65*vP_.y)<.18+vP_.x*.62)discard;diffuseColor.rgb*=.55+.85*vP_.x;')}}}
  return m}
/* pose : chaque os vise une direction, les mains vont où on leur dit */
const Q=()=>new T.Quaternion(),q0=Q(),v0=V(),v1=V(),v2=V();
class Corps{constructor(h,o){this.h=h;this.o=o;const g=this.g=new T.Group(),B=this.b={},p=this.p={};for(const n of NOM)p[n]=V(...h.os[n]);for(const n of NOM){const b=B[n]=new T.Bone();b.name=n;const pa=PAR[n];b.position.copy(p[n]);if(pa)b.position.sub(p[pa]),B[pa].add(b);else g.add(b)}
    g.updateMatrixWorld(true);const sk=new T.Skeleton(NOM.map(n=>B[n]));this.k=h.haut/1.75;this.mo=[];this.Y=[];
    for(const q of h.parts){const n=q.n,m=h.m[n.startsWith('oeil')?'oeil':n.endsWith('teeth')?'dents':n];if(o.sans?.includes(n))continue;const _=0;if(n.startsWith('oeil')){const e=new T.Mesh(h.g[n],m),c=h.yeux[n==='oeilL'?0:1];e.position.set(c[0]-p.tete.x,c[1]-p.tete.y,c[2]-p.tete.z);e.castShadow=false;e.receiveShadow=true;B.tete.add(e);this.Y.push(e);const r=new T.Mesh(rfl(),rfm());r.position.set(.0024,.003,.0142*1.02);r.castShadow=false;e.add(r);continue}
      let G_=h.g[n];if(o.buste){const y=G_.attributes.position,I=G_.index,K=[];for(let i=0;i<I.count;i+=3)if(y.getY(I.getX(i))>.93*this.k)K.push(I.getX(i),I.getX(i+1),I.getX(i+2));if(!K.length)continue;G_=G_.clone();G_.setIndex(K)}const s=new T.SkinnedMesh(G_,m);s.bind(sk,new T.Matrix4());s.frustumCulled=false;s.castShadow=!m.transparent&&n!=='barbe'&&!n.endsWith('teeth');s.receiveShadow=true;if(q.mo)this.mo.push(s);g.add(s);if(n==='cheveux'){const f=new T.SkinnedMesh(G_,h.m.meches);f.bind(sk,new T.Matrix4());f.frustumCulled=false;f.receiveShadow=true;f.renderOrder=2;g.add(f)}}
    {const e=new T.Mesh(gog(),gom());e.position.set(h.bouche[0]-p.tete.x,h.bouche[1]-p.tete.y-.004,h.bouche[2]-p.tete.z-.012);if(!h.yeux.length)e.scale.set(1.25,1.5,1.1);B.tete.add(e)}
    this.dst={};for(const n of h.mo)this.dst[n]=0;this.im=h.mo;this.vm=h.mo.map(()=>0)}
  monde(n){const q=Q();for(let a=n;a;a=PAR[a])q.premultiply(this.b[a].quaternion);return q}
  lieu(n,o){return this.b[n].getWorldPosition(o||V())}
  vise(n,en,dir,tw=0){const r=v0.copy(typeof en==='string'?this.p[en]:en).sub(this.p[n]).normalize(),d=v1.copy(dir).normalize(),q=Q().setFromUnitVectors(r,d);if(tw)q.premultiply(q0.setFromAxisAngle(d,tw));const P=PAR[n]?this.monde(PAR[n]).invert():Q();this.b[n].quaternion.copy(P.multiply(q))}
  // position de l'os dans le repère du corps
  loc(n){const v=V();const L=[];for(let a=n;a;a=PAR[a])L.push(a);const q=Q();for(const a of L.reverse()){v.add(v2.copy(this.b[a].position).applyQuaternion(q));q.multiply(this.b[a].quaternion)}return v}
  main(s,c,co,md,tw=0,tb=0){const B='bras'+s,A='avant'+s,M='main'+s,a=this.loc(B),l1=this.p[A].distanceTo(this.p[B]),l2=this.p[M].distanceTo(this.p[A]),t=c.clone().sub(a);let d=Math.min(t.length(),(l1+l2)*.995);t.normalize();const x=(l1*l1-l2*l2+d*d)/(2*d),y=Math.sqrt(Math.max(0,l1*l1-x*x)),h=co.clone().addScaledVector(t,-co.dot(t)).normalize(),e=t.clone().multiplyScalar(x).addScaledVector(h,y);this.vise(B,A,e,tb);this.vise(A,M,t.clone().multiplyScalar(d).sub(e),tw*.6);const f=V(...this.h.doigt[s==='G'?0:1]);this.vise(M,f,md,tw)}
}
let GG,GM;const gog=()=>GG??=(()=>{const g=new T.SphereGeometry(1,14,10);g.scale(.030,.026,.034);g.keep=1;return g})(),gom=()=>GM??=(()=>{const m=new T.MeshBasicMaterial({color:0x0c0303,side:T.BackSide});m.keep=1;return m})();let RG,RM;const rfl=()=>RG??=(()=>{const g=new T.CircleGeometry(.0013,8);g.keep=1;return g})(),rfm=()=>RM??=(()=>{const m=new T.MeshBasicMaterial({color:0xdfe4e2,transparent:true,opacity:.5});m.keep=1;return m})();
const S_=s=>s==='G'?1:-1;
/* attitudes : c'est le poids du corps qui fait la personne */
export const ATT={
  debout(c,t,g){for(const s of'GD'){const q=S_(s);c.main(s,V(q*.235,.80,.09+.01*q).multiplyScalar(c.k),V(q*.45,0,-1),V(q*.02,-1,.16),0,0)}},
  ceinture(c,t,g){c.main('D',V(-.185,1.045,.155).multiplyScalar(c.k),V(-1,-.1,-.35),V(.62,-.72,.3),-.5);c.main('G',V(.245,.80-.0+.10*g,.10+.16*g).multiplyScalar(c.k),V(.5,0,-1),V(.05,-1+.9*g,.2+.6*g))},
  jointes(c,t,g,o_){const y=(o_.mh||1.0)+.05*g,o=.012*Math.sin(t*2.3);c.main('G',V(.055+.05*g,y+o,.235+.03*g).multiplyScalar(c.k),V(1,-.35,-.35),V(-.85,-.28,.34),.35);c.main('D',V(-.06-.05*g,y+.012,.255+.03*g).multiplyScalar(c.k),V(-1,-.35,-.35),V(.85,-.3,.3),-.35)},
  serrees(c,t,g){const y=1.19+.03*g;c.main('G',V(.045+.03*g,y,.215).multiplyScalar(c.k),V(1,-.8,-.1),V(-.45,.72,.25),.5);c.main('D',V(-.045-.03*g,y-.012,.23).multiplyScalar(c.k),V(-1,-.8,-.1),V(.45,.72,.22),-.5)},
  bras(c,t,g){c.main('G',V(.225,.79,.10).multiplyScalar(c.k),V(.45,0,-1),V(0,-1,.18));c.main('D',V(.13-.18*g,.99+.10*g,.20+.06*g).multiplyScalar(c.k),V(-1,-.5,-.2),V(.9,-.12+.4*g,.05+.3*g),-.3)},
  croises(c,t,g){c.main('G',V(-.175,1.13,.125).multiplyScalar(c.k),V(1,-.75,-.05),V(-.35,.35,-.85),.5);c.main('D',V(.17-.14*g,1.10+.08*g,.165+.10*g).multiplyScalar(c.k),V(-1,-.75,-.05),V(.4+.3*g,.3+.2*g,-.8+.9*g),-.5)},
  genoux(c,t,g){for(const s of'GD'){const q=S_(s);c.main(s,V(q*.135,.63+(s==='D'?.07*g:0),.36).multiplyScalar(c.k),V(q*1,-.1,-.6),V(-q*.12,-.38,1),q*.2)}},
  manche(c,t,g){for(const s of'GD'){const q=S_(s);c.main(s,V(q*.125,.80,.44),V(q*1,-.9,-.2),V(-q*.35,.35,.8),q*.6)}},
  vitre(c,t,g){c.main('G',V(.235,.80,.09).multiplyScalar(c.k),V(.45,0,-1),V(0,-1,.16));c.main('D',V(-.2,1.30,.30).multiplyScalar(c.k),V(-1,-.9,-.2),V(.05,1,.12),-1.2)},
  raide(c,t,g){for(const s of'GD'){const q=S_(s);c.main(s,V(q*.215,.735,.02-q*.16*(c.bal||0)).multiplyScalar(c.k),V(q*.1,0,-1),V(0,-1,.03-q*.2*(c.bal||0)))}}
};
function jambes(c,t,o){const B=c.b;if(o.assis){for(const s of'GD'){const q=S_(s);c.vise('cuisse'+s,'jambe'+s,V(q*(s==='G'?.2:.26),-.05,1));c.vise('jambe'+s,'pied'+s,V(q*.02,-1,s==='G'?-.04:.12));B['pied'+s].quaternion.copy(c.monde('jambe'+s).invert())}return}
  if(o.marche!==undefined){const a=o.marche,am=o.amp;for(const s of'GD'){const f=a+(s==='G'?0:Math.PI),z=Math.sin(f)*.42*am,k=Math.max(0,Math.cos(f))*.75*am;c.vise('cuisse'+s,'jambe'+s,V(S_(s)*.02,-1,z+k*.25));c.vise('jambe'+s,'pied'+s,V(0,-1,z-k*.8));B['pied'+s].quaternion.copy(c.monde('jambe'+s).invert())}B.hanche.position.y=c.p.hanche.y-am*(.02+.022*Math.cos(a*2));return}
  // jambe d'appui et jambe libre, pieds au sol
  const ap=o.appui??1,w=.016*ap;for(const s of'GD'){const q=S_(s),li=q*ap<0,h=c.loc('cuisse'+s),f=c.p['pied'+s].clone();f.x*=li?1.05:.75;f.z+=li?.045:-.01;const l1=c.p['cuisse'+s].distanceTo(c.p['jambe'+s]),l2=c.p['jambe'+s].distanceTo(c.p['pied'+s]),d=f.sub(h),L=Math.min(d.length(),(l1+l2)*.9995);d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),y=Math.sqrt(Math.max(0,l1*l1-x*x)),e=d.clone().multiplyScalar(x).add(V(q*.12,0,1).addScaledVector(d,-d.dot(V(q*.12,0,1))).normalize().multiplyScalar(y));c.vise('cuisse'+s,'jambe'+s,e);c.vise('jambe'+s,'pied'+s,d.multiplyScalar(L).sub(e));B['pied'+s].quaternion.copy(c.monde('jambe'+s).invert()).multiply(q0.setFromAxisAngle(V(0,1,0),q*(li?.22:.1)))}}
const eul=(b,x,y,z)=>b.quaternion.setFromEuler(new T.Euler(x,y,z,'YXZ'));
/* une personne vivante */
export function personne(id,o={}){const g=new T.Group(),H=new T.Object3D(),U=g.userData;U.head=H;H.position.set(0,1.62,.05);g.add(H);let c=null;const f0=Math.random()*9,A=ATT[o.att||'debout'];
  const monte=h=>{c=U.corps=new Corps(h,o);g.add(c.g);g.remove(H);H.position.set(0,h.yeux.length?(h.yeux[0][1]-c.p.tete.y):.06,.07);c.b.tete.add(H);c.as=o.assis?.565:0;if(o.age===2)c.g.scale.setScalar(1);U.accessoires?.(c);pose(0,f0,0,0,0);U.pret=1};
  let ge=0,cl=1+Math.random()*3,re=0,cd=0,tx=0,ty=0,yx=0,yy=0,hx=0,hy=0,par=0,vi=0,am=o.appui??(Math.random()<.5?1:-1),ap=am,na=6+Math.random()*7,em=0,ea=0,ampl=0,mp=0;
  function pose(dt,t,parle,fuit,ma){if(ma===undefined&&o.droit)ma=0;const B=c.b,P=c.p,vd=o.vide,sg=o.age>1?1:0,re_=vd?0:Math.sin(t*1.45),sw=vd?0:Math.sin(t*.43)*.008;
    if(ma!==undefined){ampl+=((ma>mp?1:0)-ampl)*Math.min(1,dt*5);mp=ma;c.bal=ampl*Math.sin(ma)}
    if(!vd){na-=dt;if(na<0){na=7+Math.random()*9;am=-am}ap+=(am-ap)*Math.min(1,dt*1.3)}
    const w=o.assis||ma!==undefined?0:ap;B.hanche.position.set(P.hanche.x+w*.022,o.assis?.575:P.hanche.y-.012*Math.abs(w),P.hanche.z+(o.assis?-.02:0));
    eul(B.hanche,o.assis?-.06:0,w*.05,-w*.045);const bo=o.voute||0;eul(B.ventre,(o.assis?.10:.01)+bo*.35+re_*.004,-w*.03+sw,w*.05+sw);eul(B.torse,bo*.45+(o.assis?.05:0)-re_*.012,-w*.03,w*.018);
    for(const s of'GD')eul(B['clav'+s],0,0,S_(s)*(-.02+re_*.012-(o.epaules||0)));
    jambes(c,t,{...o,marche:ma,amp:ampl,appui:Math.abs(ap)<.12?.12:ap});
    // il parle avec les mains, par à-coups
    ea-=dt;if(ea<0){ea=.7+Math.random()*1.5;em=parle&&!vd?Math.random():0}ge+=(em-ge)*Math.min(1,dt*3.2);A(c,t,ge,o);
    // la tête cherche les yeux de l'agent, puis s'en détourne
    let a=0,b=0;if(!vd||o.suit){v0.set(E.P.x,(E.L?.sy?.(E.P.x,E.P.z)||0)+1.6,E.P.z);if(o.cible)v0.copy(o.cible);B.tete.getWorldPosition(v1);v2.copy(v0).sub(v1);const di=v2.length();g.getWorldQuaternion(q0);v2.applyQuaternion(q0.invert());a=Math.atan2(v2.x,v2.z);b=Math.atan2(v2.y-.06,Math.hypot(v2.x,v2.z));if(di>7||Math.abs(a)>1.5||o.fixe){a=0;b=0}}
    cd-=dt;if(cd<0){cd=fuit?.35+Math.random()*.8:.7+Math.random()*2.2;const r=fuit?(Math.random()<.72?1:0):Math.random()<.14?.6:0;tx=r*(Math.random()<.5?-1:1)*(.34+Math.random()*.2);ty=r?-.12-Math.random()*.16:0;if(!r){tx=(Math.random()-.5)*.05;ty=(Math.random()-.5)*.04}if(vd)tx=ty=0}
    const ha=clamp(a,-.95,.95)*.72+(fuit?tx*.55:0),hb=clamp(b,-.5,.5)*.6-(fuit?.08:0);hx+=(ha-hx)*Math.min(1,dt*3.4);hy+=(hb-hy)*Math.min(1,dt*3.4);const no=parle&&!vd?.028*Math.sin(t*4.7)*Math.sin(t*1.3)+.02*Math.sin(t*7.9):0;
    eul(B.cou,-hy*.4+bo*-.35,hx*.4,(vd?0:.02*Math.sin(t*.61))-w*.02+H.rotation.z*.4);eul(B.tete,H.rotation.x-hy*.6-bo*.42+no+(o.assis?-.04:0),hx*.6,(vd?0:.028*Math.sin(t*.47+1)+(parle?.022*Math.sin(t*2.1):0))+(o.penche||0)+H.rotation.z*.6);
    // yeux : saccades, l'axe finit le mouvement de la tête
    const ex=clamp(a-hx,-.5,.5)+tx,ey=clamp(b-hy,-.35,.35)+ty;yx+=(ex-yx)*Math.min(1,dt*26);yy+=(ey-yy)*Math.min(1,dt*26);for(const e of c.Y)e.rotation.set(-yy,yx,0,'YXZ');
    // paupières, bouche, front
    if(c.mo.length&&c.im.length){const d=c.dst;cl-=dt;if(cl<0)cl=vd?1e9:Math.random()<.18?.32:1.5+Math.random()*4;const f=cl<.17?1-Math.abs(cl-.085)/.085:0;d.cligne=vd?0:Math.max(f,clamp(-yy*.8,0,.4)+.05);
      vi-=dt;if(vi<0){vi=.075+Math.random()*.085;const r=Math.random();d.ouvre=parle?(r<.28?.02:.06+Math.random()*.27):0;d.rond=parle&&Math.random()<.3?.2+Math.random()*.4:0;d.large=parle&&Math.random()<.35?.3+Math.random()*.4:0}
      d.haut=parle&&!vd?.42*Math.max(0,Math.sin(t*1.9)*Math.sin(t*.83)):0;d.inquiet=fuit?.75:(o.inquiet||0)+.05*Math.sin(t*.4);d.dur=fuit?.15:.12*Math.max(0,Math.sin(t*.31));
      c.im.forEach((n,i)=>{const v=n==='cligne'?26:n==='ouvre'||n==='rond'||n==='large'?17:4;c.vm[i]+=((d[n]||0)-c.vm[i])*Math.min(1,dt*v);if(dt===0)c.vm[i]=d[n]||0;for(const m of c.mo)m.morphTargetInfluences[i]=c.vm[i]})}
    if(o.bouche&&c.mo.length){const i=c.im.indexOf('ouvre');if(i>=0)for(const m of c.mo)m.morphTargetInfluences[i]=o.bouche}}
  U.pose=pose;U.vit=(dt,t,parle,fuit,ma)=>{if(c)pose(Math.min(dt,.1),t+f0,parle,fuit,ma)};U.tete=()=>c;
  const h=D[id]?.h;if(h)monte(h);else charge(id).then(monte).catch(()=>{});return g}

/* fige un corps dans sa pose : géométries ordinaires, pour les silhouettes et les foules */
export function cuit(c,noms){const R=[],v=V(),n=V(),b=V();c.g.updateMatrixWorld(true);c.g.traverse(o=>{if(!o.isSkinnedMesh||!noms(o))return;const G=o.geometry,p=G.attributes.position,N=G.attributes.normal,P=new Float32Array(p.count*3),Q_=new Float32Array(p.count*3);o.skeleton.update();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);b.copy(v);n.fromBufferAttribute(N,i).multiplyScalar(.01).add(v);o.applyBoneTransform(i,v);o.applyBoneTransform(i,n);n.sub(v).normalize();v.toArray(P,i*3);n.toArray(Q_,i*3)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q_,3));g.setAttribute('uv',G.attributes.uv.clone());g.setIndex(G.index.clone());R.push([g,o])});return R}
export const corpsNu=()=>D.calme?.h?new Corps(D.calme.h,{}):null;
// une attitude décrite par bassin, buste, tête, mains et pieds : les silhouettes des reconstitutions
export function attitude(o){const c=corpsNu();if(!c)return null;const B=c.b,s=1.73/c.h.haut,dv=a=>V(...a).divideScalar(s);B.hanche.position.copy(c.p.hanche).add(dv([o.p[0],o.p[1]-.952,o.p[2]]));eul(B.hanche,o.l*.34,0,0);eul(B.ventre,o.l*.33,0,0);eul(B.torse,o.l*.33,0,0);eul(B.cou,o.te*.45,0,0);eul(B.tete,o.te*.55,0,0);
  for(const q of[0,1]){const S=q?'G':'D',x=q?1:-1,m=dv(o.m[q]),e=c.loc('bras'+S),d=m.clone().sub(e).normalize();d.y-=.35;c.main(S,m,V(...(o.co?.[q]||[x*.55,-1,-.7])),d.normalize());
    const P=c.p,h=c.loc('cuisse'+S),f=dv(o.f[q]);f.y+=P['pied'+S].y-.07/s;const l1=P['cuisse'+S].distanceTo(P['jambe'+S]),l2=P['jambe'+S].distanceTo(P['pied'+S]),t=f.sub(h),L=Math.min(t.length(),(l1+l2)*.9995);t.normalize();const X=(l1*l1-l2*l2+L*L)/(2*L),y=Math.sqrt(Math.max(0,l1*l1-X*X)),k=V(...(o.ge?.[q]||[x*.12,.05,1])),u=k.addScaledVector(t,-k.dot(t)).normalize().multiplyScalar(y).addScaledVector(t,X);c.vise('cuisse'+S,'jambe'+S,u);c.vise('jambe'+S,'pied'+S,t.multiplyScalar(L).sub(u));B['pied'+S].quaternion.copy(c.monde('jambe'+S).invert());if(o.plat)B['pied'+S].quaternion.multiply(q0.setFromAxisAngle(V(1,0,0),-1.2));else if(o.f[q][1]>.15)B['pied'+S].quaternion.multiply(q0.setFromAxisAngle(V(1,0,0),.6))}
  const n=c.h.m,R=cuit(c,m=>m.material!==n.meches);return R.map(([g])=>{g.scale(s,s,s);return g})}
/* les hommes calmes */
export function calme(o={}){if(o.loin&&FO)return foule();const g=personne('calme',{att:'raide',vide:1,droit:1,suit:o.suit,bouche:o.b?1:0,sans:o.nu?['cheveux']:null});g.userData.no=1;g.scale.setScalar(.89*(o.s||1.1));return g}
let FO=null;export const chargeFoule=()=>fetch('gens/foule.json').then(r=>r.json()).then(j=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(j.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(j.n,3));g.setAttribute('color',new T.Float32BufferAttribute(j.c,3));g.setIndex(j.i);g.keep=1;const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.8,side:T.DoubleSide});m.keep=1;FO=[g,m]}).catch(()=>{});
function foule(){const g=new T.Group(),m=new T.Mesh(FO[0],FO[1]);m.castShadow=m.receiveShadow=true;g.add(m);g.userData.head=new T.Object3D();g.userData.no=1;g.scale.setScalar(.98);return g}
