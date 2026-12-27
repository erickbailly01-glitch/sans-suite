// Construit un dossier à partir de sa carte et fait vivre ses objets
import {T,E,C,TAU,chr,light,newScene,tween,wait,focus,unfocus,cell,clamp,lerp} from './engine.js';
import {DECO,tiges,M,PR,box,cyl,ball,pln,at,paper,mural,calme,murs,fusion,can,tex,seed,rnd,cookie} from './kit.js';
import {Z,txt} from './puz.js';import {A} from './audio.js';
const TOP={bureau:.78,table:.77,etagere:1.1,caisse:.92,chariot:.9,piano:1.22,carton:.6},DIR={n:0,e:-Math.PI/2,s:Math.PI,w:Math.PI/2};let ck=null;
const wl=c=>c==='#'||c==='%';
const facing=(i,j,d)=>{if(d)return DIR[d];for(const[k,a,b]of[['n',0,-1],['e',1,0],['w',-1,0],['s',0,1]])if(wl(chr(i+a,j+b)))return DIR[k];return 0};
export function bati(c,G){const th=c.th,rows=c.map.split('\n');E.L={rows,free:[],v:c.v};ck=ck||cookie();const s=newScene(th.fog,th.dens??.085,ck);seed(c.t.length*97+rows.length);
  const hm=new T.HemisphereLight(0x9aa8b8,0x3a332c,th.hemi??.1);s.add(hm);E.hemi=hm;let S=[1,1];
  rows.forEach((r,j)=>[...r].forEach((k,i)=>{if(!wl(k)&&k!==' ')E.L.free.push([i,j]);if(k==='S')S=[i,j]}));if(c.S)S=c.S;E.L.S=S;
  murs(E.L,th);
  const fixes=[],W={ents:{},props:{},lights:[],c,G},done=i=>G.did(i);
  const solide=(g,i,j,ry,sz,e,on=()=>true)=>{let[w,d,z]=sz;if(z===undefined)z=-1+d/2;const cs=Math.cos(ry),sn=Math.sin(ry),cx=i*C+sn*z,cz=j*C+cs*z,q=Math.abs(sn)>.5?[d/2,w/2]:[w/2,d/2];E.solids.push({x0:cx-q[0],x1:cx+q[0],z0:cz-q[1],z1:cz+q[1],on,e})};
  const meuble=(n,i,j,ry)=>{n=n.replace('0','');const g=new T.Group();at(g,i*C,0,j*C,0,ry,0);const sz=PR[n](g);s.add(g);if(g.userData.cal||g.userData.ecran){}else fixes.push(g);if(sz)solide(g,i,j,ry,sz);if(sz&&sz[0]>1.2&&sz[1]>1.2)E.ents.push({i,j,o:g,block:1});return g};
  // décor
  rows.forEach((r,j)=>[...r].forEach((k,i)=>{const p=c.p?.[k];if(p){const g=meuble(p,i,j,facing(i,j)+(p==='mannequin0'||p==='epouvantail'||p==='conteneur'?0:0));W.props[k]=g;if(p==='lit'||p==='corps'||p==='chariot')0}const e=c.e[k];if(e)pose(e,i,j,k)}));
  for(const k in c.plus||{}){const[i,j]=k.split(',').map(Number);pose(c.plus[k],i,j,k)}
  function pose(d,i,j,k){const e={...d,type:d.t,i,j,k,id:d.id};const g=new T.Group();e.o=g;s.add(g);g.userData.ent=e;let ry=facing(i,j,d.d);
    if(d.t==='door'||d.t==='exit'){const hx=!(wl(chr(i-1,j))&&wl(chr(i+1,j)));ry=hx?Math.PI/2:0;at(g,i*C,0,j*C,0,ry,0);const m=d.st==='metal'?M.metal:M.bois,h=2.15,fr=d.st==='metal'?M.gris:M.cuir;for(const q of[-1,1])g.add(at(box(.44,h+.1,.3,fr),q*.78,h/2,0));const H=th.h||3;const hz=Math.max(H,...(th.z||[]).filter(z=>i>=z[0]-1&&i<=z[2]+1&&j>=z[1]-1&&j<=z[3]+1).map(z=>z[4].h||0));g.add(at(box(2,hz-h,.3,m===M.metal?M.metal:M[th.mur]),0,h+(hz-h)/2,0));
      const p=new T.Group();at(p,-.56,0,0);g.add(p);p.add(at(box(1.12,h,.07,m),.56,h/2,0));for(const q of[-1,1]){p.add(at(ball(.035,M.laiton,10),1,1.02,q*.075));if(m===M.bois)for(const y of[.55,1.5])p.add(at(box(.78,.72,.02,M.cuir),.56,y,q*.035));else p.add(at(box(.9,.06,.03,M.gris),.56,1.35,q*.04))}
      e.piv=p;e.open=0;if(d.t==='exit'){e.l=e.l||'Sortir'}else{e.l=e.l||'Porte'}
      const c0={x0:i*C-1,x1:i*C+1,z0:j*C-1,z1:j*C+1};const t=.12;const b=hx?{x0:i*C-t,x1:i*C+t,z0:j*C-1,z1:j*C+1}:{x0:i*C-1,x1:i*C+1,z0:j*C-t,z1:j*C+t};E.solids.push({...b,door:1,on:()=>!e.open,e});
      for(const q of[-1,1]){const a=q*.86;E.solids.push(hx?{x0:i*C-.15,x1:i*C+.15,z0:j*C+a-.16,z1:j*C+a+.16,on:()=>true,e:{}}:{x0:i*C+a-.16,x1:i*C+a+.16,z0:j*C-.15,z1:j*C+.15,on:()=>true,e:{}})}
      e.ouvre_=(v,dur=.7)=>{if(e.open===v)return;e.open=v;const a=p.rotation.y,q=v?1.75:0;e.c=null;tween(dur,k=>p.rotation.y=lerp(a,q,k))};
      const lib=()=>d.key?done(d.id):!d.lock||[].concat(d.lock).every(done);e.lib=lib;
      e.use=()=>{if(d.t==='exit'){if(d.if&&!done(d.if)){A.s('ferme');G.say(d.msg||'Fermé.');return}G.fin();return}
        if(!lib()){if(d.key&&G.a(d.key)){A.s('verrou');G.use(d.key);G.solve(d.id);if(d.ouvre)G.say(d.ouvre,4);e.ouvre_(1);A.s('porte',.25)}else{A.s('ferme');G.say(d.msg||'Fermée à clé.')}return}
        if(d.id&&!d.key&&d.lock&&!done(d.id))G.solve(d.id);A.s('porte');e.ouvre_(e.open?0:1)}}
    else{at(g,i*C,0,j*C,0,ry,0);let y=0,z=-.6;const on=d.on?.replace('0','');if(on){meuble(on,i,j,ry);y=TOP[on];if(on==='chariot'){z=.2}}
      if(d.t==='note'){const p=paper(.34,.46);at(p,on?(.12):0,on?y+.012:1.45,on?-.55:-.975,on?-Math.PI/2:0,0,on?.2:0);g.add(p);e.l='Lire';e.use=()=>{A.s('papier');G.doc(d.doc);if(!done('d_'+d.doc))G.solve('d_'+d.doc)}}
      if(d.t==='item'){const it=objet(d.it);at(it,0,y+.04,-.5);g.add(it);e.l=G.nom(d.it);e.id='g_'+d.it;e.refresh=()=>{g.visible=!done(e.id);e.off=!g.visible};e.use=()=>{A.s('prend');G.prend(d.it);G.solve(e.id)}}
      if(d.t==='mur'){const m=d.draw?at(pln(d.w,d.h,new T.MeshStandardMaterial({map:tex(can(420,Math.round(420*d.h/d.w),(x,W,H)=>{x.translate(W/2,H/2);d.draw(x,W,H)})),roughness:.8})),0,1.5,-.97):at(mural(d.w,d.h,d.txt,{f:d.f,c:d.c,e:d.e}),0,1.55,-.965);if(d.draw){m.material.emissive=new T.Color(0xffffff);m.material.emissiveMap=m.material.map;m.material.emissiveIntensity=.12}g.add(m);e.l=d.l||'Regarder';e.refresh=()=>{g.visible=!d.if||done(d.if);e.off=!g.visible};e.use=()=>{G.say(d.say||(d.txt?'« '+d.txt.replace('|',' ')+' »':d.l),3.5)}}
      if(d.t==='slot'||d.t==='act'){let acc=null;const n=d.p;
        if(n==='lecteur'){g.add(at(box(.42,.1,.3,M.noir),0,y+.06,-.55));for(const q of[-1,1]){const r=at(cyl(.09,.09,.03,M.acier,16),q*.1,y+.13,-.56);g.add(r);(e.rot=e.rot||[]).push(r)}}
        else if(n==='telephone'){g.add(at(box(.26,.36,.1,M.noir),0,1.35,-.93),at(box(.08,.3,.08,M.gris),-.06,1.36,-.85))}
        else if(n==='lampadaire'){g.add(at(cyl(.09,.12,.3,M.laiton),0,y+.15,-.55));const a=at(cyl(.1,.19,.22,M.drap,16),0,y+.4,-.55);g.add(a)}
        else if(n==='console'){g.add(at(box(1.5,.95,.6,M.metal),0,.48,-.6));for(const q of[-1,1])g.add(at(cyl(.06,.06,.03,M.laiton),q*.5,.97,-.5));solide(g,i,j,ry,[1.5,.7])}
        else if(n==='fanal'){const b_=ball(.11,new T.MeshBasicMaterial({color:0x221100}));at(b_,0,1.9,-.84);b_.castShadow=false;g.add(at(box(.3,.36,.14,M.noir),0,1.9,-.93),b_);e.lum=b_;e.li=light(i*C+Math.sin(ry)*-.5,1.9,j*C+Math.cos(ry)*-.5,0xffb050,5,7);e.li.on=0}
        else if(n==='place'){g.add(at(new T.Mesh(new T.CircleGeometry(.5,24),new T.MeshBasicMaterial({color:0xff6a40,transparent:true,opacity:.35})),0,.03,0,-Math.PI/2))}
        else if(n){meuble(n,i,j,ry);g.add(at(box(.3,.2,.06,M.gris),0,1.05,n==='puits'?0:-.12));if(n==='puits')g.children.at(-1).position.set(0,.9,.0)}
        e.l=d.l;const need=d.need&&[].concat(d.need);
        e.use=()=>{if(d.t==='slot'){if(done(d.id)){if(d.doc)G.doc(d.doc);else G.say('C’est fait.');return}if(d.if&&!done(d.if)&&need.every(n=>G.a(n))){A.s('non');G.say(d.msgif||d.msg);return}if(d.if&&!done(d.if)||(need[0]!=='*'&&!need.every(n=>G.a(n)))){A.s('ferme');G.say(d.msg);return}need.forEach(n=>G.use(n));A.s('verrou')}
          else{if(d.if&&!done(d.if)){A.s('ferme');G.say(d.msg);return}if(d.repeat){G.say(d.say);return}if(done(d.id)){d.doc?G.doc(d.doc):G.say('Plus rien.');return}A.s('prend')}
          const f=()=>{if(d.give)G.prend(d.give);G.solve(d.id)};if(d.say)G.say(d.say,4);d.doc?G.doc(d.doc,f):f()}}
      if(d.t==='pan'){const [t,o]=d.pz,H={ok:()=>G.ok(e),non:(m,w)=>{A.s('non');if(m)G.say(m);if(w){E.busy++;setTimeout(()=>E.busy--,1100)}},s:A.s,note:A.note,radio:A.radio,t:G.t,sale:()=>{if(E.focus===e.f)e.f.dirty=1}};let pz=Z[t](o,H);
        const ph=d.pw?d.pw*pz.h/pz.w:clamp(pz.h/800*.7,.36,.78),pw=ph*pz.w/pz.h,cv=can(pz.w,pz.h),tx=tex(cv),m=new T.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.3,roughness:.6}),pl=pln(pw,ph,m);pl.castShadow=false;const cy=on?y+ph/2+.05:Math.max(1.42,.5+ph/2),cz=on?-.62:-.93;at(pl,0,cy,cz+.032,on?-.12:0);const bk=at(box(pw+.05,ph+.05,.06,M.noir),0,cy,cz-.002,on?-.12:0);g.add(bk,pl);
        const f=e.f={o:pl,w:pw,h:ph,pz,m,ent:e,paint(){const x=cv.getContext('2d');x.save();pz.draw(x);x.restore();tx.needsUpdate=true}};f.paint();e.l=d.l;e.far=3.4;
        e.use=()=>{if(d.alt&&!done(d.alt.id)){if(G.a(d.alt.need)){G.use(d.alt.need);A.s('bip');G.say(d.alt.say,4);G.solve(d.alt.id)}else{A.s('ferme');G.say(d.msgif)}return}if(d.if&&!done(d.if)){A.s('ferme');G.say(d.msgif);return}if(done(d.id)){d.doc?G.doc(d.doc):G.say('C’est fait.');return}A.s('tic');focus(f)};
        e.refresh=()=>{const on=(!d.if||done(d.if));m.emissiveIntensity=done(d.id)?.1:on?.34:.05}}
    }
    E.ents.push(e);W.ents[k]=e;return e}
  // habillage
  {const occ=new Set();rows.forEach((r,j)=>[...r].forEach((k,i)=>{if(k!=='.'&&!wl(k))occ.add(i+','+j)}));for(const k in c.plus||{})occ.add(k);const D=(i,j)=>E.ents.some(e=>e.piv&&e.i===i&&e.j===j),lst=DECO[th.deco||'bureau'];
   for(const[i,j]of E.L.free){if(occ.has(i+','+j)||D(i+1,j)||D(i-1,j)||D(i,j+1)||D(i,j-1)||th.ciel)continue;let w=null;for(const[a,q]of[[0,-1],[1,0],[-1,0],[0,1]])if(wl(chr(i+a,j+q))){w=[a,q];break}
    if(!w){if(rnd()<.16&&!th.mur2){for(let n=0;n<3;n++){const p=paper(.2,.28);at(p,i*C+rnd()*1.6-.8,.012+n*.002,j*C+rnd()*1.6-.8,-Math.PI/2,0,rnd()*6);p.userData.no=1;s.add(p)}}continue}
    if(rnd()>.62)continue;if(th.mur2&&chr(i+w[0],j+w[1])==='%'){if(th.mur2==='neige')meuble('congere',i,j,facing(i,j));continue}if(th.mur2==='neige'&&j>4&&j<9)continue;meuble(lst[rnd()*lst.length|0],i,j,facing(i,j))}
   if(th.mur2==='mais')tiges(E.L)}
  // lumières
  for(const[i,j,col,n,d,fl,f]of c.l){const H=(th.z||[]).filter(z=>i>=z[0]&&i<=z[2]&&j>=z[1]&&j<=z[3]).map(z=>z[4].h)[0]||th.h||3,y=Math.min(H,3.4)-.25;const L=light(i*C,y,j*C,col,n*1.15,(d||9)*1.35,fl||0);L.f=f;const am=new T.MeshBasicMaterial({color:0x111111}),a=at(new T.Mesh(new T.BoxGeometry(.7,.06,.16),am),i*C,y+.2,j*C);if(th.pla||(th.z||[]).some(z=>z[4].pla&&i>=z[0]&&i<=z[2]&&j>=z[1]&&j<=z[3]))s.add(a);L.am=am;L.col=new T.Color(col);W.lights.push(L);if(f&&!done(f))L.on=L.k=0}
  if(th.ciel)ciel(s,W);fusion(fixes);
  const du=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:420},(_,i)=>i%3===1?rnd()*3:(rnd()-.5)*12),3)),new T.PointsMaterial({map:tex(can(32,32,x=>{const q=x.createRadialGradient(16,16,0,16,16,15);q.addColorStop(0,'#fff');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,32,32)})),size:c.th.mur2==='neige'?.05:.022,color:c.th.mur2==='neige'?0xdfe8f4:0x9a958a,transparent:true,opacity:.55,depthWrite:false}));du.userData.no=1;du.frustumCulled=false;s.add(du);
  const inC=(x,z)=>cell(x,z);W.zones=(c.zones||[]).map(z=>({z,f:0}));let bl=0;
  W.tick=dt=>{const p=E.P,[i,j]=inC(p.x,p.z);du.position.set(p.x,(du.position.y-dt*(c.th.mur2==='neige'?.7:.015))%1.2,p.z);
    for(const L of W.lights)L.am.color.copy(L.col).multiplyScalar(L.l.intensity/L.i*1.7+.02);
    for(const q of W.zones)if(!q.f&&!E.busy&&!E.focus&&i>=q.z[0]&&j>=q.z[1]&&i<=q.z[2]&&j<=q.z[3]&&!G.S.zo.includes(q.z[4])){q.f=1;G.S.zo.push(q.z[4]);q.z[5](G)}
    for(const e of E.ents){if(e.rot&&done(e.id))e.rot.forEach(r=>r.rotation.y+=dt*2);if(e.lum){bl+=dt;const v=morse('.|-.-.|....|---',bl);e.lum.material.color.setRGB(v?5:.12,v?2.6:.06,v?.8:.02);e.li.on=v}}
    if(W.vus)W.vus.forEach(o=>{o.userData.head.rotation.z=.2*Math.sin(E.t*.5+o.position.x)})};
  W.refresh=()=>{for(const e of E.ents)e.refresh?.();for(const L of W.lights)if(L.f)L.on=done(L.f)?1:0;const q=c.stalk;if(q&&!E.stalk&&done(q.from)&&!done(q.until)){const o=calme({b:1});s.add(o);E.stalk={o,x:q.at[0]*C,z:q.at[1]*C,v:q.v*(G.S.dur===0?.72:G.S.dur===2?1.2:1),type:q.type,on:1,mem:0,at:q.at};if(q.hide&&W.props[q.hide])hide(W,q.hide)}if(q&&E.stalk&&done(q.until)){E.stalk.on=0;E.stalk.o.visible=false;E.stalk=null}};
  W.fig=(i,j,o={})=>{const f=calme(o);at(f,i*C,0,j*C);f.lookAt(E.P.x,0,E.P.z);s.add(f);return f};W.S=S;return W}
const hide=(W,k)=>{};
const morse=(p,t)=>{const u=.24;let L=[];for(const c of p){if(c==='.')L.push([1,1],[0,1]);else if(c==='-')L.push([1,3],[0,1]);else L.push([0,4])}L.push([0,9]);const T=L.reduce((s,a)=>s+a[1],0)*u;t%=T;for(const[v,n]of L){t-=n*u;if(t<0)return v}return 0};
export function objet(n){const g=new T.Group();const k=(c,r=.5)=>{const m=new T.MeshStandardMaterial({color:c,roughness:r,metalness:.3});return m};
  if(n==='lampe'){const a=cyl(.03,.03,.2,M.noir);a.rotation.z=1.57;const b=cyl(.05,.035,.07,M.acier);b.rotation.z=1.57;g.add(a,at(b,.12,0,0,0,0,1.57))}
  else if(/^cle/.test(n)){const m=n==='clerouge'?k(0xa02a1c):n==='clenoire'?k(0x1c1c20):M.laiton;const t=new T.Mesh(new T.TorusGeometry(.03,.009,8,18),m);t.rotation.x=1.57;g.add(t,at(box(.09,.012,.014,m),.075,0,0),at(box(.012,.012,.035,m),.11,0,.018))}
  else if(n==='bande'){g.add(box(.17,.03,.11,M.noir),at(box(.13,.004,.05,M.beige),0,.017,-.01))}
  else if(n==='ampoule'){g.add(ball(.05,k(0x7a4fd0,.2)),at(cyl(.022,.022,.05,M.acier),0,-.05,0))}
  else if(n==='essence'){g.add(at(box(.24,.32,.12,k(0x8a2a1a)),0,.14,0),at(cyl(.02,.02,.08,M.noir),.07,.33,0))}
  else if(n==='badge'||n==='carte8'){g.add(box(.16,.008,.1,n==='badge'?M.cuir:M.blanc),at(box(.05,.004,.06,M.beige),-.04,.006,0))}
  else if(n==='glace'){const c=cyl(.05,.05,.34,k(0x9fd0e8,.1));c.rotation.z=1.57;g.add(c)}
  else{g.add(at(cyl(.035,.035,.1,k(0x4a5f9a,.2)),0,.04,0),at(cyl(.02,.02,.03,M.noir),0,.105,0))}return g}
function ciel(s,W){const c=can(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#160404');g.addColorStop(.42,'#5a130a');g.addColorStop(.52,'#d9562a');g.addColorStop(.56,'#200806');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=`rgba(255,200,170,${rnd()*.7})`;x.fillRect(rnd()*w,rnd()*h*.45,1.5,1.5)}x.globalAlpha=.16;for(let i=0;i<60;i++){x.fillStyle=rnd()<.5?'#2a0805':'#8a2a16';x.beginPath();x.ellipse(rnd()*w,h*(.2+rnd()*.28),60+rnd()*170,5+rnd()*13,0,0,7);x.fill()}});const d=new T.Mesh(new T.SphereGeometry(70,32,20),new T.MeshBasicMaterial({map:tex(c),side:T.BackSide,fog:false}));d.userData.no=1;d.position.set(28,0,20);s.add(d);
  // la déchirure
  const f=can(256,1024,(x,w,h)=>{x.filter='blur(5px)';for(const[a,k]of[['#ff8a4a',46],['#ffd9b0',22],['#ffffff',9]]){x.fillStyle=a;x.beginPath();x.moveTo(w/2,8);for(let i=0;i<=30;i++){const t=i/30;x.lineTo(w/2+Math.sin(t*Math.PI)*k+Math.sin(i*.55)*14,8+t*(h-16))}for(let i=30;i>=0;i--){const t=i/30;x.lineTo(w/2-Math.sin(t*Math.PI)*k*.8+Math.sin(i*.55)*14,8+t*(h-16))}x.fill()}});const p=new T.Mesh(new T.PlaneGeometry(16,46),new T.MeshBasicMaterial({map:tex(f),transparent:true,fog:false,depthWrite:false,blending:T.AdditiveBlending}));p.material.color.setScalar(2.4);at(p,6,34,-44,.3,0,.12);p.userData.no=1;s.add(p);W.dech=p;
  const l=new T.DirectionalLight(0xff7a48,2.6);l.position.set(6,24,-30);s.add(l);
  // la foule, instanciée
  const m=calme({s:1});m.updateMatrixWorld(true);const parts=[];m.traverse(o=>{if(o.isMesh)parts.push(o)});const P=[];for(let j=1;j<12;j++)for(let i=1;i<28;i++){if((i===13&&j===7)||(Math.abs(i-14)<2&&j>7))continue;for(let q=0;q<2;q++)P.push([i*C-.5+q+rnd()*.25,j*C+rnd()*.3])}const D=new T.Object3D();for(const o of parts){const I=new T.InstancedMesh(o.geometry,o.material,P.length);I.userData.no=1;P.forEach(([x,z],k)=>{D.position.set(x,0,z);D.rotation.set(0,Math.PI,0);D.scale.setScalar(.95+(k*37%11)/80);D.updateMatrix();I.setMatrixAt(k,D.matrix.clone().multiply(o.matrixWorld))});I.frustumCulled=false;s.add(I)}}
