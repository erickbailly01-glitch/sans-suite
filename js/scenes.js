// Reconstitutions : silhouettes anonymes posées au centimètre sur les vrais meubles et les vrais indices
import {attitude} from './corps.js?v=22';import {T,C} from './engine.js?v=22';import {at} from './kit.js?v=22';
const V=(x,y,z)=>new T.Vector3(x,y,z),RD=Math.PI/180,DIR={s:0,e:90,n:180,w:270};
// matière : un voile de lumière, sans les traits intérieurs (la première passe n'écrit que la profondeur)
const PRE=new T.MeshBasicMaterial({colorWrite:false,transparent:true});PRE.keep=1;
export const matF=(col,f=1)=>{const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Color(col)},a:{value:0},t:{value:0},f:{value:f}},vertexShader:'varying vec3 n,v;varying float y;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;y=(modelMatrix*vec4(position,1.)).y;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;uniform float a,t,f;varying vec3 n,v;varying float y;void main(){vec3 N=normalize(n);float d=abs(dot(N,normalize(v)));float k=.3+.22*max(0.,N.y)+pow(1.-d,2.2)*1.05;k*=.9+.1*sin(y*46.-t*2.2);gl_FragColor=vec4(c*k*f*1.15,a*clamp(.34+k*.6,0.,.95)*f);}'});return m};
const BB=[];const pose_=(g,geo,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{geo.deleteAttribute('uv');const o=at(new T.Mesh(geo),x,y,z,rx,ry,rz);g.push(o);return o};
// membre galbé le long de points [x,y,z,rayon]
const tube=(g,P)=>{const c=new T.CatmullRomCurve3(P.map(p=>V(p[0],p[1],p[2]))),n=16,R=12,A=[],I=[],fr=c.computeFrenetFrames(n);for(let i=0;i<=n;i++){const u=i/n,q=c.getPoint(u),k=u*(P.length-1),a=Math.min(P.length-2,k|0),r=P[a][3]+(P[a+1][3]-P[a][3])*(k-a);for(let j=0;j<=R;j++){const w=j/R*Math.PI*2,d=fr.normals[i].clone().multiplyScalar(Math.cos(w)*r).addScaledVector(fr.binormals[i],Math.sin(w)*r);A.push(q.x+d.x,q.y+d.y,q.z+d.z);if(i<n&&j<R){const e=i*(R+1)+j;I.push(e,e+1,e+R+1,e+1,e+R+2,e+R+1)}}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(A,3));G.setIndex(I);G.computeVertexNormals();g.push(new T.Mesh(G))};
// coude ou genou : deux os de longueur fixe entre l'attache et la cible
const pli=(a,b,l1,l2,pole)=>{const d=b.clone().sub(a);let L=d.length();const M=(l1+l2)*.995;if(L>M){d.multiplyScalar(M/L);b=a.clone().add(d);L=M}const u=d.normalize(),x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),p=pole.clone().addScaledVector(u,-pole.dot(u)).normalize();return[a.clone().addScaledVector(u,x).addScaledVector(p,h),b]};
/* p : bassin ; l : buste penché ; te : tête ; m : mains (gauche, droite) ; f : pieds ; co : coudes ; ge : genoux */
const B0={p:[0,.952,0],l:.03,te:0,m:[[-.25,.77,.06],[.25,.77,.06]],f:[[-.1,.07,0],[.1,.07,0]]},AS={p:[0,.53,0],l:.06,te:.1,m:[[-.13,.66,.36],[.13,.66,.36]],f:[[-.12,.07,.44],[.12,.07,.44]]};
const P={
 debout:B0,marche:{...B0,p:[0,.91,0],l:.08,m:[[-.24,.8,.22],[.24,.8,-.16]],f:[[-.09,.11,-.3],[.09,.07,.27]]},
 tend:{...B0,l:.08,m:[B0.m[0],[.1,1.28,.55]]},frappe:{...B0,l:.06,m:[B0.m[0],[.12,1.46,.46]]},serre:{...B0,l:.08,m:[B0.m[0],[.06,1.04,.4]]},pique:{...B0,l:.1,m:[[-.12,1.32,.46],[.06,1.5,.5]]},
 porte:{...B0,l:.12,te:.15,m:[B0.m[0],[.16,1.08,.47]]},combine:{...B0,te:.1,m:[[-.12,.95,.34],[.135,1.6,.07]]},plie:{...B0,te:.4,m:[[-.13,1.05,.3],[.13,1.05,.3]]},lit:{...B0,te:.45,m:[[-.1,1.18,.32],[.1,1.18,.32]]},
 montre:{...B0,l:.02,m:[[-.24,.8,.1],[.48,1.5,.12]]},recule:{...B0,p:[0,.91,-.04],l:-.12,m:[[-.24,1.32,.34],[.24,1.32,.34]],f:[[-.1,.07,.16],[.12,.07,-.26]]},touche:{...B0,p:[0,.88,-.08],l:-.28,te:.35,m:[[-.05,1.24,.18],[.09,1.28,.16]],f:[[-.13,.07,.16],[.14,.07,-.2]]},
 tire:{...B0,l:.04,m:[[-.02,1.4,.52],[.05,1.42,.56]],f:[[-.16,.07,.1],[.15,.07,-.1]]},opere:{...B0,l:.32,te:.5,m:[[-.11,1.02,.5],[.12,1.04,.52]]},penche:{...B0,p:[0,.88,-.1],l:.72,te:.3,m:[[-.12,.55,.6],[.12,.55,.62]]},table:{...B0,p:[0,.92,-.06],l:.38,te:.45,m:[[-.2,.8,.46],[.2,.8,.46]]},
 surlui:{p:[0,.36,-.06],l:.62,te:.3,m:[[-.12,.32,.52],[.12,.3,.55]],f:[[-.14,.07,.16],[.13,.09,-.34]],ge:[[0,1,.3],[0,-.2,1]]},tourne:{...B0,l:.2,m:[[-.17,1.12,.44],[.17,.98,.44]]},fouille:{...B0,l:.12,m:[[-.2,1.3,.44],[.2,1.12,.44]]},
 traine:{...B0,p:[0,.8,-.16],l:.55,te:-.2,m:[[-.1,.4,.42],[.1,.4,.42]],f:[[-.13,.07,.02],[.13,.07,-.34]]},court:{...B0,p:[0,.9,0],l:.24,te:-.15,m:[[-.2,1.18,.3],[.24,.98,-.3]],f:[[-.09,.38,-.42],[.09,.12,.4]],co:[[-.3,-1,-.2],[.3,-.4,-1]]},
 accroupi:{p:[0,.3,-.06],l:.5,te:.25,m:[[-.1,.14,.42],[.1,.12,.44]],f:[[-.14,.07,.12],[.14,.07,.02]],ge:[[-.35,.6,1],[.35,.6,1]]},
 grimpe:{...B0,p:[0,.93,-.02],l:.1,te:-.35,m:[[-.17,1.62,.26],[.17,1.92,.26]],f:[[-.12,.35,.24],[.12,.07,.24]],co:[[-1,-.6,-.4],[1,-.6,-.4]]},
 assis:AS,tasse:{...AS,m:[[-.13,.66,.36],[.09,.98,.28]]},ecrit:{...AS,l:.24,te:.35,m:[[-.18,.8,.42],[.14,.8,.44]]},mange:{...AS,l:.16,te:.2,m:[[-.18,.8,.4],[.07,1.02,.32]]},
 redresse:{p:[0,.12,-.1],l:.02,te:0,m:[[-.24,.08,-.12],[.24,.08,-.12]],f:[[-.1,.06,.74],[.1,.06,.74]],ge:[[0,1,0],[0,1,0]],plat:1},ligote:{p:[0,.13,-.1],l:.16,te:.5,m:[[-.07,.2,-.26],[.07,.2,-.26]],f:[[-.1,.07,.66],[.1,.07,.6]],ge:[[0,1,0],[0,1,0]],co:[[-1,0,-.6],[1,0,-.6]]}};
P.couche={...B0,m:[[-.24,.78,.03],[.24,.78,.03]],f:[[-.09,.07,0],[.1,.07,.01]]};
export function silhouette(nom,rouge){const o=P[nom]||P.debout,g=[],gr=new T.Group(),at_=attitude(nom==='ligote'?{...o,plat:1}:o),p=V(...o.p),R=new T.Matrix4().makeRotationX(o.l),W=(x,y,z)=>V(x,y,z).applyMatrix4(R).add(p);
 if(at_)for(const q of at_)pose_(g,q);else{
 // buste, d'une seule pièce
 const pr=[[.02,-.1],[.13,-.085],[.158,-.01],[.142,.13],[.158,.28],[.186,.42],[.18,.49],[.118,.545],[.062,.585]],cu=new T.CatmullRomCurve3(pr.map(a=>V(a[0],a[1],0))),b=new T.LatheGeometry(cu.getPoints(26).map(q=>new T.Vector2(Math.max(0,q.x),q.y)),30);b.scale(1,1,.64);const bu=pose_(g,b,...o.p);bu.rotation.x=o.l;
 for(const q of[0,1]){const s=q?1:-1,ep=W(s*.178,.49,0),[c,m]=pli(ep,V(...o.m[q]),.285,.262,V(...(o.co?.[q]||[s*.55,-1,-.7])));tube(g,[[...W(s*.1,.505,0),.05],[...ep,.056],[...c,.041],[...m,.029]]);const d=m.clone().sub(c).normalize(),h=new T.SphereGeometry(1,12,10);h.scale(.026,.062,.038);const M=pose_(g,h,...m.clone().addScaledVector(d,.052));M.quaternion.setFromUnitVectors(V(0,1,0),d);
  const ha=p.clone().add(V(s*.088,-.03,0)),[k,f]=pli(ha,V(...o.f[q]),.43,.425,V(...(o.ge?.[q]||[s*.12,.05,1])));tube(g,[[ha.x,ha.y+.03,ha.z,.084],[...ha.clone().lerp(k,.4),.08],[...k,.056],[...k.clone().lerp(f,.35),.055],[...f,.036]]);const pi=new T.CapsuleGeometry(.04,.15,5,10);pi.rotateX(Math.PI/2);pi.scale(1,.85,1);if(o.plat||nom==='ligote')pose_(g,pi,f.x,f.y+.04,f.z+.03,-1.25);else pose_(g,pi,f.x,Math.max(.036,f.y-.03),f.z+.062)}
 const co=W(0,.56,0),R2=new T.Matrix4().makeRotationX(o.l*.55+o.te),tt=co.clone().add(V(0,.185,.012).applyMatrix4(R2));tube(g,[[...co,.056],[...co.clone().lerp(tt,.35),.05],[...co.clone().lerp(tt,.7),.05]]);const cr=new T.SphereGeometry(.1,22,18);cr.scale(.82,1.16,.96);const C1=pose_(g,cr,...tt);C1.rotation.x=o.l*.55+o.te;const ma=new T.SphereGeometry(.066,16,12);ma.scale(.92,.9,.95);const mm=pose_(g,ma,...tt.clone().add(V(0,-.062,.03).applyMatrix4(R2)));mm.rotation.x=o.l*.55+o.te;
 }const mt=matF(rouge?0xff5a3c:0x86cfff);voile(gr,g,mt);if(nom==='couche'){const h=new T.Group();while(gr.children.length)h.add(gr.children[0]);h.rotation.x=-Math.PI/2;h.position.set(0,.12,.86);gr.add(h)}gr.userData.m=mt;return gr}
const voile=(gr,L,mt)=>{for(const o of L){const a=new T.Mesh(o.geometry,PRE);a.position.copy(o.position);a.quaternion.copy(o.quaternion);a.scale.copy(o.scale);a.renderOrder=5;a.userData.no=1;o.material=mt;o.renderOrder=6;gr.add(a,o)}};
/* objets fantômes : seulement ce qui manque au décor */
const bx=(g,w,h,d,x,y,z,rx,ry,rz)=>pose_(g,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz),cy=(g,r,q,h,x,y,z,rx,ry,rz)=>pose_(g,new T.CylinderGeometry(r,q,h,16),x,y,z,rx,ry,rz);
const O={
 chaise(g){bx(g,.42,.035,.4,0,.43,0);bx(g,.42,.42,.03,0,.7,-.2,-.06);for(const a of[-.18,.18])for(const b of[-.17,.17])bx(g,.035,.42,.035,a,.21,b)},
 table(g){bx(g,.8,.035,.6,0,.74,0);for(const a of[-.36,.36])for(const b of[-.26,.26])bx(g,.04,.72,.04,a,.36,b)},
 tel(g){bx(g,.2,.07,.17,0,.035,0);cy(g,.055,.055,.02,0,.08,.02)},combine(g){const t=new T.TorusGeometry(.085,.013,8,16,2.4);pose_(g,t,0,0,0,0,Math.PI/2,-1.2)},
 feuille(g){bx(g,.21,.003,.29,0,0,0,.5)},tasse(g){cy(g,.035,.03,.075,0,0,0)},veste(g){bx(g,.4,.5,.05,0,0,0);for(const s of[-1,1])bx(g,.1,.46,.05,s*.24,-.02,0,0,0,s*.18)},gilet(g){bx(g,.3,.05,.24,0,0,0)},
 sac(g){const s=new T.CapsuleGeometry(.24,1.5,8,18);s.rotateX(Math.PI/2);s.scale(1.1,.62,1);pose_(g,s,0,.15,0);bx(g,.02,.012,1.6,0,.3,0)},
 echelle(g){for(const s of[-.22,.22])bx(g,.035,3.4,.035,s,1.7,0);for(let i=0;i<11;i++)bx(g,.42,.025,.025,0,.28+i*.29,0)},volant(g){pose_(g,new T.TorusGeometry(.17,.018,8,26),0,0,0);bx(g,.32,.02,.02,0,0,0);bx(g,.02,.32,.02,0,0,0)},
 feu(g){for(let i=0;i<5;i++)bx(g,.2,.004,.27,Math.sin(i*2.1)*.1,.02+i*.012,Math.cos(i*1.7)*.1,.1*i,i,.08);for(let i=0;i<4;i++)pose_(g,new T.ConeGeometry(.05,.24+.05*i,10),Math.sin(i*1.9)*.08,.17+.02*i,Math.cos(i*1.9)*.07)},
 badge(g){bx(g,.07,.1,.006,0,0,0)},seringue(g){cy(g,.012,.012,.1,0,0,0,1.57);cy(g,.003,.003,.05,0,0,.07,1.57)},pistolet(g){bx(g,.03,.035,.19,0,.02,.06);bx(g,.028,.1,.04,0,-.04,0,.2)},cle(g){bx(g,.012,.012,.08,0,0,.03);cy(g,.025,.025,.008,0,0,-.03,0,0,1.57)},corde(g){for(let i=0;i<3;i++)pose_(g,new T.TorusGeometry(.13,.014,8,20),0,.25+i*.04,-.06,1.57)},poteau(g){bx(g,.14,2.6,.14,0,1.3,0)}};
export function objetF(n){const g=[],gr=new T.Group(),m=matF(0xcfe6ee,.62);O[n](g);voile(gr,g,m);gr.userData.m=m;return gr}
/* scènes : positions en cases (fractions comprises). f = [pose, x, z, direction, rouge, hauteur] ; o = [objet, x, z, direction, hauteur] ; c = repère */
export const SC={
1:[{f:[['marche',13.15,6,'e']],o:[]},
 {f:[['tasse',14.3,6,'e'],['tasse',15.72,6,'w']],o:[['chaise',14.3,6,'e'],['chaise',15.72,6,'w'],['tasse',14.49,6.045,'s',1.0],['tasse',15.53,5.955,'s',1.0]]},
 {f:[['court',16.35,7.75,'s'],['accroupi',16,8.9,'s']],o:[]},
 {f:[['assis',14,7,'w',1]],o:[]}],
2:[{f:[['assis',14.66,5.1,'w']],o:[]},
 {f:[['frappe',11.42,6,'e',1]],o:[]},
 {f:[['couche',14.62,7.0,'e'],['surlui',14.72,6.62,'s',1]],o:[]},
 {f:[['marche',8.3,9.35,'s'],['tend',8.22,8.98,'s',1]],o:[]}],
3:[{f:[['accroupi',16.6,8,'w']],o:[]},
 {f:[['ligote',25.2,2.35,'s',1],['tend',25.2,3.45,'n']],o:[['poteau',25.2,2.15,'s'],['corde',25.2,2.3,'s'],['veste',25.15,3.13,'s',1.02]],l:'Un homme attaché, un autre devant lui'},
 {f:[['court',15.3,8,'e'],['marche',14.2,8,'e',1]],o:[]},
 {f:[['combine',5,2.4,'n',1]],o:[['tel',5.06,1.85,'s','T'],['combine',4.93,2.37,'n',1.64]]}],
4:[{f:[['opere',9.6,5.9,'e']],o:[]},
 {f:[['redresse',14,6,'s',1,'R'],['debout',15,6,'e']],o:[]},
 {f:[['pique',13,3,'e'],['debout',13.34,3,'w',1]],o:[['seringue',13.27,3.03,'e',1.5]]},
 {f:[['marche',20,5.3,'s',1]],o:[]}],
5:[{f:[['montre',3,1.12,'s'],['assis',2.725,3.23,'n',1],['assis',3.275,3.23,'n',1],['assis',5.275,3.23,'n',1]],o:[]},
 {f:[['ecrit',15,1.22,'n']],o:[['chaise',15,1.22,'n'],['feuille',15.06,.86,'n',.78]]},
 {f:[['debout',5,7.4,'e'],['debout',4.3,6.9,'c',1],['debout',5.6,6.75,'c',1],['debout',5.85,7.6,'c',1],['debout',4.35,7.9,'c',1]],o:[]},
 {f:[['plie',8.45,10.1,'e',1]],o:[['gilet',8.62,10.1,'e',1.05]]}],
6:[{f:[['tend',14,.98,'n']],o:[]},
 {f:[['marche',20.8,6.9,'s',1]],o:[]},
 {f:[['traine',3.5,6.5,'e',1],['couche',4.35,6.5,'e']],o:[]},
 {f:[['assis',1.38,1.78,'e',1],['mange',2.62,1.78,'w'],['mange',2,2.38,'n']],o:[['chaise',1.38,1.78,'e'],['chaise',2.62,1.78,'w'],['chaise',2,2.38,'n']]}],
7:[{f:[['mange',18,1.38,'n']],o:[['chaise',18,1.38,'n']]},
 {f:[['tourne',1.1,8,'w']],o:[['volant',.87,8,'e',1.05]]},
 {f:[['recule',8.6,2.6,'w'],['debout',7.5,2.1,'e',1],['debout',7.4,2.6,'e',1],['debout',7.5,3.1,'e',1]],o:[]},
 {f:[['debout',15,6.1,'w',1],['debout',15,6.55,'w',1],['debout',15,7,'w'],['debout',15,7.45,'w',1]],o:[]}],
8:[{f:[['couche',12,6,'s',1,'L'],['opere',11.6,5.85,'e']],o:[]},
 {f:[['ecrit',19.55,9,'e'],['assis',20.55,9,'w',1]],o:[['table',20.03,9,'e'],['chaise',19.55,9,'e'],['chaise',20.55,9,'w'],['feuille',19.9,9,'e',.77]]},
 {f:[['serre',18.85,1.7,'w'],['debout',18.42,1.7,'e',1]],o:[['badge',18.61,1.68,'e',1.04]]},
 {f:[['marche',21.5,5,'e',1]],o:[]}],
9:[{f:[['ecrit',15,5.24,'n']],o:[['chaise',15,5.24,'n']]},
 {f:[['grimpe',10,4.56,'n',0,.45]],o:[['echelle',10,4.42,'n']]},
 {f:[['accroupi',16,6.5,'s'],['debout',17.1,6.2,'c',1]],o:[['feu',16,6.76,'s']]},
 {f:[['marche',4.4,6.65,'w'],['marche',4.5,7.15,'w']],o:[],l:'Deux personnes arrivent ensemble'}],
10:[{f:[['table',3.8,1.25,'n'],['table',4.24,1.25,'n']],o:[['feuille',4.02,.9,'n','T']]},
 {f:[['porte',15.15,2.76,'w'],['porte',15.15,3.24,'w',1]],o:[['cle',14.9,2.68,'w',1.08],['cle',14.9,3.16,'w',1.08]]},
 {f:[['tire',8,2.8,'w'],['touche',6.9,2.8,'e',1]],o:[['pistolet',7.71,2.79,'w',1.42]]},
 {f:[['tend',21,5.02,'n']],o:[['cle',20.95,4.73,'n',1.28]]}],
11:[{f:[['debout',7.5,7.5,'s',1],['debout',8,7.5,'s',1]],o:[]},
 {f:[],o:[['sac',15.1,6.6,'e']],l:'Un sac, posé par terre'},
 {f:[['serre',8.9,2.2,'w'],['serre',8.5,2.2,'e',1],['debout',8.35,2.75,'e',1]],o:[]},
 {f:[['ecrit',4,5.24,'n']],o:[['chaise',4,5.24,'n'],['feuille',4.06,4.86,'n',.78]]}],
12:[{f:[['lit',11,5,'s',1]],o:[['feuille',11,5.17,'s',1.2]]},
 {f:[['fouille',19,1.15,'n',1]],o:[]},
 {f:[['marche',8.2,6.9,'w'],['marche',9,6.6,'w',1],['marche',9.3,7.15,'w',1],['marche',9.9,6.8,'w',1]],o:[]},
 {f:[['porte',10,8.72,'s',1]],o:[]}]};
const TOPS={T:.77,L:.86,R:.86};
export function monte(ch,k,sy=()=>0){const S=SC[ch]?.[k];if(!S)return null;const g=new T.Group(),f=[],pts=[...S.f,...S.o];const tx=S.f.length?S.f:S.o,cx=tx.reduce((a,q)=>a+q[1],0)/tx.length,cz=tx.reduce((a,q)=>a+q[2],0)/tx.length;at(g,cx*C,sy(cx*C,cz*C),cz*C);const h=v=>typeof v==='string'?TOPS[v]:v||0;let top=0;
 for(const[n,x,z,d,ro,y]of S.f){const o=silhouette(n,ro),c0=S.f[0],a=d==='c'?Math.atan2(c0[1]-x,c0[2]-z):DIR[d]*RD;at(o,(x-cx)*C,h(y),(z-cz)*C,0,a,0);g.add(o);f.push(o);const s=new T.Mesh(OMB.g,OMB.m(ro));at(s,(x-cx)*C,.014,(z-cz)*C,-Math.PI/2);if(n==='couche')s.scale.set(1.2,1.2,1);s.userData.no=1;if(!h(y))g.add(s);top=Math.max(top,h(y)+(/assis|tasse|ecrit|mange/.test(n)?1.38:/accroupi|surlui|ligote|redresse/.test(n)?1.05:n==='couche'?.35:n==='grimpe'?2.05:1.82))}
 for(const[n,x,z,d,y]of S.o){const o=objetF(n);at(o,(x-cx)*C,h(y),(z-cz)*C,0,DIR[d]*RD,0);g.add(o);f.push(o)}
 return{g,f,c:V(cx*C,sy(cx*C,cz*C)+Math.min(1.1,Math.max(.35,top*.62)),cz*C),top:Math.max(top,.7),l:S.l,i:Math.round(cx),j:Math.round(cz)}}
const OMB={g:new T.CircleGeometry(.42,28),m(ro){return this[ro?'r':'b']??=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.keep=1;const m=new T.MeshBasicMaterial({map:t,color:ro?0xff5a3c:0x6fbfff,transparent:true,opacity:.34,depthWrite:false});m.keep=1;return m})()}};
