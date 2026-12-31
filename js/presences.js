// Ceux qui marchent : le poursuivant, les silhouettes aperçues, les neuf enfants, les parents. Personne ne reste figé.
import {T,E,C,W2,los,bfs,cell,chr,solid,clamp,wrap} from './engine.js?v=30';import {calme} from './kit.js?v=30';import {humain} from './temoin.js?v=30';import {A} from './audio.js?v=30';
const k2=(i,j)=>i+j*99,sol=(x,z)=>E.L?.sy?.(x,z)||0;
export const vu=(x,z,m=17)=>{const p=E.P,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),a=Math.abs(wrap(Math.atan2(-dx,-dz)-p.yaw));return d<m&&a<(W2()?.74:.48)&&los(p.x,p.z,x,z)};
// une case est praticable si son centre n'est pas pris par un meuble
const pris=(i,j)=>{const x=i*C,z=j*C;for(const s of E.solids)if(!s.door&&s.on()&&x+.2>s.x0&&x-.2<s.x1&&z+.2>s.z0&&z-.2<s.z1&&!(s.e&&(s.e.type==='exit')))return true;return false};
const porte=(i,j)=>{for(const s of E.solids)if(s.door&&s.on()&&s.e.i===i&&s.e.j===j)return s.e;return null};
// il ouvre les portes qui ne sont pas verrouillées
const passe=(i,j)=>{if(pris(i,j))return false;const d=porte(i,j);return!d||!!(d.ouvre_&&d.lib&&d.lib()&&d.type==='door')};
const libre=()=>E.L.free.filter(([i,j])=>!pris(i,j)&&!porte(i,j)&&!/[A-Z]/.test(chr(i,j)));
/* avance d'un pas vers une case ; rend vrai s'il a bougé */
function marche(s,but,v,dt){const c=cell(s.x,s.z);let tx,tz;const p=E.P,d=Math.hypot(but[0]-s.x,but[1]-s.z);if(d<2.6&&los(s.x,s.z,but[0],but[1])){tx=but[0];tz=but[1]}else{const r=bfs(c,cell(but[0],but[1]),(i,j)=>i===c[0]&&j===c[1]||passe(i,j));if(!r||!r[0])return false;const[i,j]=r[1],D=porte(i,j);if(D){s.po=(s.po||0)+dt;if(s.po>.7){s.po=0;D.ouvre_(1);A.s('porte')}return true}tx=i*C;tz=j*C}
  const a=tx-s.x,b=tz-s.z,l=Math.hypot(a,b);if(l<.03)return false;const m=Math.min(l,v*dt);s.x+=a/l*m;s.z+=b/l*m;s.ph=(s.ph||0)+m*3.7;s.ay=Math.atan2(a,b);s.w=(s.w||0)+m;if(s.w>.85){s.w=0;E.hooks.pas?.(Math.hypot(p.x-s.x,p.z-s.z))}return true}
const tourne=(o,a,dt,v=5)=>{o.rotation.y+=wrap(a-o.rotation.y)*Math.min(1,dt*v)};
/* naissance : une vraie case libre, loin du regard, d'où l'on peut rejoindre l'agent */
export function naitre(q,b){const S=cell(E.P.x,E.P.z),L=[q.at,...libre()];let best=null,m=-1e9;for(const c of L){if(pris(...c))continue;const r=bfs(c,S,passe);if(!r)continue;const d=Math.hypot(c[0]-S[0],c[1]-S[1]),v=(c===q.at&&d>2?6:0)+Math.min(r[0],14)-(vu(c[0]*C,c[1]*C)?9:0);if(v>m){m=v;best=c}}return best||q.at}
export function loinDe(S0){let b=null,m=-1;for(const c of libre()){const r=bfs(c,S0,passe);if(r&&r[0]>m){m=r[0];b=c}}return b||S0}
function poursuivant(dt){const s=E.stalk;if(!s)return 0;const o=s.o;
  if(s.ko>0){s.ko-=dt;const k=clamp(s.ko<1.2?s.ko/1.2:(s.k0-s.ko)/.35,0,1);o.visible=true;o.rotation.order='YXZ';o.rotation.x=-1.5*k;o.position.y=.12*k+sol(s.x,s.z);if(s.ko<=0){o.rotation.x=0;s.on=1;E.hooks.releve?.()}return .12}
  if(!s.on){if(!s.sc)o.visible=false;else o.userData.vit?.(dt,E.t,0,0,s.ph||0);return 0}
  const p=E.P,d=Math.hypot(p.x-s.x,p.z-s.z),v=vu(s.x,s.z);let go=0,sp=s.v,but=[p.x,p.z];o.visible=true;s.vt=v?(s.vt||0)+dt:0;
  if(s.type==='lampe'){const at=E.lamp&&E.hasLamp&&d<13;if(at){s.goal=[p.x,p.z];s.mem=2.5}else s.mem-=dt;if(!s.goal||(!at&&s.mem<=0&&Math.hypot(s.goal[0]-s.x,s.goal[1]-s.z)<.6))s.goal=flane(s);but=s.goal;sp=at||s.mem>0?s.v:s.v*.5;go=1;if(!at&&d<1.7&&!E.mv[0]&&!E.mv[1])go=0}
  else if(s.type==='suit'){go=1}
  else if(s.type==='ouie'){const br=!E.focus&&Math.hypot(...E.mv)>.15;if(br&&d<15){s.goal=[p.x,p.z];s.mem=1.1}else s.mem-=dt;const en=s.mem>0;if(!s.goal||(!en&&Math.hypot(s.goal[0]-s.x,s.goal[1]-s.z)<.7))s.goal=flane(s,p);if(!en&&!s.fl){s.goal=flane(s,p);s.fl=1}if(en)s.fl=0;but=s.goal;go=1;sp=en?s.v:s.v*.62;o.visible=d<2.6||!!s.montre}
  else{// regard : il fond sur vous dès qu'on détourne les yeux ; fixé trop longtemps, il avance quand même, pas à pas
    if(!v)go=1;else if(s.vt>1.5&&d>1.9){go=Math.sin(E.t*2.3)>.1?1:0;sp=s.v*.3}}
  if(E.focus){if(d<5)go=0;sp*=.5}if(E.busy)go=0;
  let b=0;if(go){b=marche(s,but,sp,dt);if(!b&&d>2){if(s.type==='lampe'||s.type==='ouie')s.goal=flane(s);else{if(!s.er||Math.hypot(s.er[0]-s.x,s.er[1]-s.z)<.6)s.er=flane(s);b=marche(s,s.er,sp*.6,dt)}}}
  const f=b&&(s.type==='lampe'&&s.mem<=0||s.type==='ouie'||s.er&&d>6)?s.ay:Math.atan2(p.x-s.x,p.z-s.z);tourne(o,f,dt,v?4:20);o.position.set(s.x,sol(s.x,s.z),s.z);o.userData.head.rotation.z=.26*Math.sin(E.t*.6)+(v?Math.sin(E.t*31)*.05:0);o.userData.head.rotation.x=v?.1*Math.sin(E.t*.9):0;o.userData.vit?.(dt,E.t,0,0,s.ph||0);
  if(d<(s.type==='ouie'?.8:.95)&&!E.busy&&!E.focus&&!(s.type==='ouie'&&s.mem<=0)&&!(E.lock))E.hooks.pris?.();return clamp(1-(d-1.5)/9,0,1)*(los(p.x,p.z,s.x,s.z)?1:.55)}
const flane=(s,p)=>{const c=cell(s.x,s.z);for(let q=0;q<14;q++){const L=libre(),f=L[Math.random()*L.length|0];if(!f)break;if(p&&Math.hypot(f[0]*C-p.x,f[1]*C-p.z)<4.5)continue;const r=bfs(c,f,(i,j)=>i===c[0]&&j===c[1]||passe(i,j));if(r&&r[0]>1)return[f[0]*C,f[1]*C]}return[s.x+.01,s.z]};
/* silhouette aperçue : elle vous a vu aussi. Elle tourne la tête, puis elle s'en va, en marchant */
function silhouettes(dt){for(const s of[...(E.vues||[])]){const p=E.P,o=s.o,d=Math.hypot(p.x-s.x,p.z-s.z),v=vu(s.x,s.z);s.t+=dt;const fini=()=>{E.scene.remove(o);E.vues.splice(E.vues.indexOf(s),1)};
  if(!s.vu){tourne(o,Math.atan2(p.x-s.x,p.z-s.z)+(s.dos?2.4:0),dt,2);if(v){s.vu=1;s.t=0;if(!s.muet)E.hooks.vu?.(s)}else if(s.t>75){fini();continue}}
  else{if(s.t<s.d)tourne(o,Math.atan2(p.x-s.x,p.z-s.z),dt,7);else{if(!s.but)s.but=fuite(s);const b=s.but&&marche(s,s.but,2.5,dt);if(s.ay!==undefined)tourne(o,s.ay,dt,8);if(!v||!b||s.t>s.d+5){E.hooks.parti?.(s);if(v)E.hooks.clin?.();fini();continue}}}
  if(d<s.r){E.hooks.clin?.();if(s.vu)E.hooks.parti?.(s);fini();continue}
  o.position.set(s.x,sol(s.x,s.z),s.z);o.userData.head.rotation.z=.2*Math.sin(E.t*.5+s.x);o.userData.vit?.(dt,E.t,0,0,s.ph||0)}}
const fuite=s=>{const p=E.P,c=cell(s.x,s.z);let b=null,m=1e9;for(const f of libre()){const x=f[0]*C,z=f[1]*C;if(los(p.x,p.z,x,z)||Math.hypot(x-p.x,z-p.z)<3)continue;const r=bfs(c,f,(i,j)=>i===c[0]&&j===c[1]||passe(i,j));if(r&&r[0]&&r[0]<m){m=r[0];b=[x,z]}}return m<7?b:null};
export function aperçu(i,j,o={}){const f=calme({b:o.b?1:0});E.scene.add(f);f.position.set(i*C,sol(i*C,j*C),j*C);f.lookAt(E.P.x,f.position.y,E.P.z);(E.vues=E.vues||[]).push({o:f,x:i*C,z:j*C,d:o.d||.7,r:Math.min(o.r||2.2,2.2),t:0,vu:0,muet:o.muet})}
/* les neuf : un, deux, trois. Ils n'avancent que si l'on ne les regarde pas */
function enfants(dt){const L=E.enf;if(!L)return 0;const p=E.P;let m=99;for(const s of L){const d=Math.hypot(p.x-s.x,p.z-s.z),v=vu(s.x,s.z,30);m=Math.min(m,d);if(!v&&!E.busy&&!(E.focus&&d<4)&&!E.lock){const a=s.k*2.399,R=s.k?.62+.12*(s.k%3):0;let but=[p.x+Math.cos(a)*R,p.z+Math.sin(a)*R];if(d>3)but=[p.x,p.z];if(L.some(q=>q!==s&&q.k<s.k&&Math.hypot(q.x-s.x,q.z-s.z)<.5&&Math.hypot(p.x-q.x,p.z-q.z)<d)){}else marche(s,but,s.v*(E.focus?.4:1),dt)}
   s.o.position.set(s.x,0,s.z);if(!v)s.o.rotation.y=Math.atan2(p.x-s.x,p.z-s.z);s.o.userData.head.rotation.z=.16*Math.sin(E.t*.7+s.k)*(v?1:0);s.o.userData.vit?.(dt,E.t,0,0,s.ph||0)}
  if(m<.85&&!E.busy&&!E.focus&&!E.lock)E.hooks.touche?.();return clamp(1-(m-1.5)/9,0,1)*.9}
export function classe(c){const L=[];c.at.forEach((q,k)=>{const o=calme({s:.8,suit:1});E.scene.add(o);const f=()=>{const h=o.userData.corps?.b?.tete;if(h)h.scale.setScalar(1.17);else setTimeout(f,300)};f();L.push({o,k,x:q[0]*C+(k%2?.3:-.3),z:q[1]*C+(k%3-1)*.22,v:c.v*[.72,1,1.2][c.dur??1],at:q})});return L}
/* les parents : ils vous suivent de pièce en pièce, sans jamais vous toucher */
function parents(dt){const L=E.par;if(!L)return;const p=E.P;L.forEach((s,k)=>{const d=Math.hypot(p.x-s.x,p.z-s.z),lo=k?3.6:2.6;let b=0;s.at=(s.at||0)-dt;if(!E.busy){if(d>lo+1.4||s.va){s.va=d>lo;b=marche(s,[p.x,p.z],1.05,dt)}else if(d<1.05){const a=Math.atan2(s.x-p.x,s.z-p.z),m=dt*1.6,x=s.x+Math.sin(a)*m,z=s.z+Math.cos(a)*m;if(!solid(x,z,.22)){s.x=x;s.z=z}else if(!solid(s.x+Math.cos(a)*m,s.z-Math.sin(a)*m,.22)){s.x+=Math.cos(a)*m;s.z-=Math.sin(a)*m}s.ph=(s.ph||0)-m*3.7;b=1}}
   const o2=L[1-k],e=Math.hypot(o2.x-s.x,o2.z-s.z);if(e<.6&&k){s.x+=(s.x-o2.x||.1)/Math.max(e,.1)*dt*.7;s.z+=(s.z-o2.z)/Math.max(e,.1)*dt*.7}
   tourne(s.o,b&&s.ay!==undefined&&d>lo?s.ay:Math.atan2(p.x-s.x,p.z-s.z),dt,5);s.o.position.set(s.x,0,s.z);s.o.userData.vit?.(dt,E.t,0,0,s.ph||0)})}
export function foyer(c){return c.at.map((q,k)=>{const o=humain(k?{h:'gilet',ch:'gris',suit:1,marche:1}:{h:'robe',ch:'brun',f:1,suit:1,marche:1});E.scene.add(o);return{o,x:q[0]*C,z:q[1]*C,v:1}})}
export function presences(dt){silhouettes(dt);parents(dt);return Math.max(poursuivant(dt),enfants(dt))}
