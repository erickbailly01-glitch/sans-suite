// Meubles photographiés : modèles libres de droits (CC0, Poly Haven), allégés d'avance dans mob/. S'ils manquent, les meubles du jeu restent.
import {T,TAU} from './engine.js?v=27';import {PR,M,DECO,box,at,can,tex,rnd,photo,ball} from './kit.js?v=27';
const Z=-.98,D={};export const TH={d:'',c:{}};
let P_=null;export const chargeMob=()=>P_??=fetch('mob/mob.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{const n=new DataView(b).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n,A=(K,a,l)=>new K(b.slice(o+a,o+a+l*K.BYTES_PER_ELEMENT));
  for(const h of H)D[h.n]=h.p.map(p=>{const G=new T.BufferGeometry(),q=A(Int16Array,p.p,p.v*3),f=new Float32Array(p.v*3),k=A(Int8Array,p.no,p.v*4),w=new Float32Array(p.v*3),c=A(Uint16Array,p.uv,p.v*2),u=new Float32Array(p.v*2);for(let i=0;i<p.v;i++){for(let a=0;a<3;a++){f[i*3+a]=q[i*3+a]/32767*p.s;w[i*3+a]=k[i*4+a]/127}u[i*2]=c[i*2]/65535*p.us+p.ub;u[i*2+1]=1-(c[i*2+1]/65535*p.us+p.ub)}
    G.setAttribute('position',new T.BufferAttribute(f,3));G.setAttribute('normal',new T.BufferAttribute(w,3));G.setAttribute('uv',new T.BufferAttribute(u,2));G.setIndex(new T.BufferAttribute(A(Uint16Array,p.i,p.t),1));G.keep=1;return{G,n:'m_'+h.n+(p.o||'')}})}).catch(()=>{});
const ME={m_vaseL:.8,m_ecole:.3,m_rayon:.35,m_tabouret:.25,m_indus:.25,m_globe:.3,m_lounge:.1},FE={m_plante11:1,m_plante21:1},MT={};
const mat=(n,c)=>c?MT[n+c]??=(()=>{const m=mat(n).clone();m.defines={...mat(n).defines};m.color.set(c);m.keep=1;return m})():MT[n]??=(()=>{const b=photo(n,0),m=new T.MeshStandardMaterial({map:photo(n,1),normalMap:b,roughnessMap:b,roughness:1,metalness:ME[n]||0});m.defines={...m.defines,MAT_RB:''};if(!FE[n])m.defines.MAT_OB='';else{m.alphaTest=.45;m.side=T.DoubleSide;m.shadowSide=T.DoubleSide}m.keep=1;return m})();
export const aMob=n=>!!D[n];
// pose un modèle ; e : échelle ou [x,y,z]
export const mo=(g,n,x=0,y=0,z=0,ry=0,e=1,o={})=>{const q=new T.Group();at(q,x,y,z,o.rx||0,ry,o.rz||0);for(const p of D[n]){const m=new T.Mesh(p.G,mat(p.n,o.c));m.castShadow=m.receiveShadow=true;q.add(m)}Array.isArray(e)?q.scale.set(...e):q.scale.setScalar(e);g.add(q);return q};
const V=new T.Vector3(),minZ=q=>{let z=9;q.updateMatrix();for(const m of q.children){const p=m.geometry.attributes.position;for(let i=0;i<p.count;i+=3)z=Math.min(z,V.fromBufferAttribute(p,i).applyMatrix4(q.matrix).z)}return z};
const PI=Math.PI,R={
  canape:['sofa',g=>{mo(g,'sofa',0,0,Z+.5,PI);if(D.coussins&&/maison|polaire|navire/.test(TH.d))mo(g,'coussins',-.42,.39,Z+.42,.1,.72);return[1.95,.95]}],
  fauteuil:['classic',g=>{mo(g,'classic',0,0,0,PI);return[.85,.8,0]}],
  plante:['plante1',g=>{const k=rnd(),r=rnd()*TAU;if(k<.5&&D.plante2)mo(g,'plante2',0,0,Z+.42,r,.92);else mo(g,'plante1',0,0,Z+.38,r,.86);return[.5,.6]}],
  chaiseV:['diner',g=>{const e=/ecole|soin|asile/.test(TH.d)&&D.ecole;const q=mo(g,e?'ecole':'diner',0,e?.252:.205,0,0,e?.9:.92);q.rotation.set(0,.5,PI/2,'YXZ');q.position.z=Z+.02-minZ(q);return[1.1,1.1]}],
  // école : pupitre et chaise à coque
  pupE:['ecole',g=>{const h=new T.Group();g.add(h);AV.pupE(h);h.children.filter(o=>o.position.z>.36).forEach(o=>{h.remove(o)});mo(g,'ecole',0,0,.62,rnd()*.24-.12,.84);return[.6,.9,.3]}],
  pupitres:['ecole',g=>{const h=new T.Group();g.add(h);const s=AV.pupitres(h);h.children.filter(o=>o.position.z>.2).forEach(o=>h.remove(o));for(const x of[-.55,.55])mo(g,'ecole',x,0,.42,rnd()*.3-.15,.84);return s}],
  cadres:['cadreP',g=>{for(let i=0;i<3;i++){const x=-.58+i*.58,y=1.6+(i%2)*.1,ov=i===1&&D.cadreO,h=new T.Group();at(h,x,y,Z,0,0,i===2?.05:0);g.add(h);
    if(ov)mo(h,'cadreO',0,-.3,.022,PI,1.2);else mo(h,'cadreP',0,-.3,.016,PI,.72);const m=portrait(i),q=new T.Mesh(ov?new T.CircleGeometry(.5,32):new T.PlaneGeometry(1,1),m);q.scale.set(ov?.37:.4,ov?.5:.57,1);at(q,0,ov?0:.0,.014);h.add(q)}return null}],
  livres:['livres',g=>{const bo=(w,h,d,m,x,y,z,r=0)=>{const q=box(w,h,d,M[m]);at(q,x,y,z,0,0,r);g.add(q)};bo(1.7,2.1,.03,'bois',0,1.05,Z+.02);for(const q of[-1,1])bo(.04,2.1,.34,'bois',q*.85,1.05,Z+.18);bo(1.76,.05,.37,'bois',0,2.12,Z+.19);bo(1.7,.08,.3,'bois',0,.04,Z+.17);
    for(let i=0;i<4;i++){const y=.1+i*.5;bo(1.66,.035,.32,'bois',0,y,Z+.18);let x=-.8;while(x<.7){if(x<.24&&rnd()<.62){const c=[0xffffff,0xff9a80,0x8fb0a0,0x9aa6c8,0xe8d0a0][rnd()*5|0],k=.9+rnd()*.12;mo(g,'livres',x+.275*k,y+.018,Z+.2,PI,[k,1.22+rnd()*.22,1.3],{c});bo(.52*k,.24,.15,'beige',x+.275*k,y+.018+.125,Z+.185);x+=.56*k;continue}const w=.028+rnd()*.04,h=.24+rnd()*.13;if(rnd()<.07){x+=.1;continue}bo(w,h,.2,['rouge','vert','bleu','beige','cuir','noir'][rnd()*6|0],x+w/2,y+.018+h/2,Z+.17+rnd()*.03,rnd()<.08?-.12:0);x+=w+.004}}
    return[1.78,.4]}]
},AV={};
const PO={},portrait=i=>PO[i]??=(()=>{const m=new T.MeshStandardMaterial({roughness:.35,map:tex(can(224,320,(q,W,H)=>{const l=q.createRadialGradient(W/2,H*.38,20,W/2,H/2,H*.62);l.addColorStop(0,['#8a7a58','#76766c','#8a6a50'][i]);l.addColorStop(1,'#1c1813');q.fillStyle=l;q.fillRect(0,0,W,H);
  // épaules, col, cou, visage effacé
  q.filter='blur(2px)';q.fillStyle=['#191613','#23201c','#15171a'][i];q.beginPath();q.moveTo(10,H);q.bezierCurveTo(14,H*.7,W*.28,H*.66,W*.4,H*.62);q.lineTo(W*.6,H*.62);q.bezierCurveTo(W*.72,H*.66,W-14,H*.7,W-10,H);q.fill();q.fillStyle='#8d8166';q.beginPath();q.moveTo(W*.4,H*.6);q.lineTo(W*.5,H*.78);q.lineTo(W*.6,H*.6);q.fill();q.fillStyle='#8a785a';q.fillRect(W*.43,H*.48,W*.14,H*.15);
  q.fillStyle='#a08d6c';q.beginPath();q.ellipse(W/2,H*.4,33,45,0,0,7);q.fill();q.fillStyle='#17130f';q.beginPath();if(i===1){q.ellipse(W/2,H*.33,44,48,0,PI,0);q.ellipse(W/2,H*.4,46,60,0,PI*.98,PI*.02);q.ellipse(W/2,H*.405,33,40,0,0,7,true);q.fill('evenodd')}else{q.ellipse(W/2,H*.315,37,26,0,PI*.95,PI*.05);q.fill()}
  q.filter='blur(7px)';q.fillStyle=['#5a4c38','#4b4a44','#3d2f26'][i];q.beginPath();q.ellipse(W/2,H*.405,24,28,0,0,7);q.fill();q.filter='none';q.globalAlpha=.1;for(let k=0;k<26;k++){q.fillStyle=k%2?'#fff':'#2a1c0c';q.beginPath();q.arc((k*83)%W,(k*127)%H,(k*7)%13,0,7);q.fill()}}))});m.map.keep=1;m.keep=1;return m})();
/* nouveaux meubles d'ambiance */
// pas plus de quelques exemplaires du même meuble par dossier
const MAX={lounge:2,gueridon:2,bac:3,bras:2,banc:2,pouf:1,sellette:3,tabouret:3,rayon:4,chaiseV:3},trop=n=>(TH.c[n]=(TH.c[n]||0)+1)>(MAX[n]||99),repli=g=>/ferme|navire|indus|serveur/.test(TH.d)?PR.cartons(g):PR.radiateur(g);
const S=(n,a,f)=>PR[n]=g=>D[a]&&!trop(n)?f(g):repli(g);
S('banc','banc',g=>{mo(g,'banc',0,0,Z+.28);if(rnd()<.5){const h=box(.34,.16,.24,M.carton);at(h,-.2,.24,Z+.3,0,.2);g.add(h)}return[1.2,.55]});
S('gueridon','gueridon',g=>{mo(g,'gueridon',0,0,Z+.45,rnd()*6,.92);mo(g,'vaseC',.08,.695,Z+.42,rnd()*6,.7);return[.8,.85]});
S('sellette','sellette',g=>{mo(g,'sellette',0,0,Z+.24,rnd()*6);rnd()<.5?mo(g,'vaseL',0,.757,Z+.24,rnd()*6,.62):mo(g,'aloes',0,.757,Z+.24,rnd()*6,1.1);return[.42,.45]});
S('rayon','rayon',g=>{mo(g,'rayon',0,0,Z+.29,0,[1.35,.93,1]);for(let i=0;i<4;i++){const y=RY[i];if(rnd()<.85){const h=.2+rnd()*.1,c=box(.3,h,.3,M.carton);at(c,-.17+rnd()*.05,y+h/2,Z+.29,0,rnd()*.2-.1);g.add(c)}if(rnd()<.7){if(rnd()<.5)mo(g,'livres',.17,y,Z+.29,PI,[.5,.95,1]);else{const h=.1+rnd()*.12,c=box(.24,h,.32,[M.vert,M.beige,M.gris][rnd()*3|0]);at(c,.2,y+h/2,Z+.29);g.add(c)}}}return[.82,.56]});
S('bac','bac',g=>{const l=rnd()<.5;mo(g,l?'bacL':'bac',0,0,Z+.3,0,l?1:1.1);const t=box(l?1:.86,.05,.28,M.terre);at(t,0,.3,Z+.3);g.add(t);return[l?1.3:1.05,.55]});
S('tabouret','tabouret',g=>{mo(g,'tabouret',.1,0,Z+.45,PI+rnd()-.5,.9);return[.5,.55]});
S('lounge','lounge',g=>{mo(g,'lounge',0,0,Z+.68,PI+rnd()*.5-.25,.9);return[.95,1.2]});
S('bras','bras',g=>{mo(g,'bras',0,0,Z+.55,PI+rnd()*.3-.15,.95);return[.85,1]});
S('pouf','pouf',g=>{mo(g,'pouf',0,0,Z+.4,rnd()*.2-.1,.85);return[.8,.6]});
const RY=[.1,.6,1.1,1.6];
for(const n in R){AV[n]=PR[n];const[a,f]=R[n];PR[n]=g=>D[a]?MAX[n]&&trop(n)?repli(g):f(g):AV[n](g)}
for(const[k,l]of Object.entries({bureau:['rayon','bras','plante','rayon'],maison:['banc','gueridon','sellette','bras','sellette'],ferme:['banc','tabouret','bac','bac'],soin:['tabouret','rayon'],asile:['lounge','sellette','rayon'],ecole:['rayon','tabouret'],indus:['tabouret','rayon'],polaire:['tabouret','rayon','pouf'],navire:['tabouret','bac'],serveur:['rayon']}))DECO[k]?.push(...l);
export const BASM=['banc','gueridon','bac','tabouret','pouf','bras','lounge'];
/* suspensions : la partie en verre porte la lumière de la pièce */
const LAMPE={ferme:'indus',navire:'indus',indus:'indus',polaire:'indus',soin:'indus',ecole:'globe',maison:'globe',asile:'globe'};
export const suspension=(am,H)=>{const n=LAMPE[TH.d];if(!n||!D[n]||H<2.8)return null;if(n==='globe'&&!D.globe.ok){const G=D.globe[0].G,I=G.index.array,y=G.attributes.position,a=[],b=[];for(let i=0;i<I.length;i+=3)(y.getY(I[i])<.4&&y.getY(I[i+1])<.4&&y.getY(I[i+2])<.4?a:b).push(I[i],I[i+1],I[i+2]);const H=G.clone();H.setIndex(a);H.keep=1;G.setIndex(b);D.globe.push({G:H});D.globe.ok=1}const g=new T.Group();D[n].forEach((p,i)=>{const m=new T.Mesh(p.G,i?am:mat(p.n));m.receiveShadow=!i;g.add(m)});return g};
