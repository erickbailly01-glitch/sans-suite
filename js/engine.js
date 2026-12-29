// Moteur à la première personne : rendu, marche, regard, lampe, poursuivant, plans rapprochés
import * as T from '../lib/three.min.js';
export {T};
export const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2,C=2;
export const wrap=a=>{a=(a+Math.PI)%TAU;return(a<0?a+TAU:a)-Math.PI};
export const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,lin=k=>k;
export const E={t:0,q:1,busy:0,focus:null,P:{x:0,z:0,yaw:0,pitch:0,bob:0},mv:[0,0],lamp:false,hasLamp:false,panic:0,L:null,ents:[],solids:[],lights:[],stalk:null,shade:null,dirty:1,hooks:{}};
let R,scene,cam,rt,q1,q2,qs,qc,fin,bri,blu,W=1,H=1,pr=1,cv,torch,halo,ray=new T.Raycaster(),aoM,flM,a1,a2;const FOV=68;

/* animations */
const tw=new Set();
export const tween=(d,f,e=ease)=>d<=0?(f(1),Promise.resolve()):new Promise(r=>tw.add({t:0,d,f,e,r}));
export const wait=s=>tween(s,()=>{},lin);
const runTw=dt=>{for(const a of tw){a.t+=dt;const k=Math.min(1,a.t/a.d);a.f(a.e(k),k);if(k>=1){tw.delete(a);a.r()}}};

/* rendu */
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export function init(canvas){
  cv=canvas;R=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false});
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
  cam=new T.PerspectiveCamera(FOV,1,.05,90);cam.rotation.order='YXZ';qs=new T.Scene();qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
  // surfaces : la brillance est rangée avec le relief ; usure, crasse au pied des murs et poussière sur le dessus des objets
  {const K=T.ShaderChunk,W='#ifdef MAT_RB\n{vec3 wp_=cameraPosition-(vViewPosition*mat3(viewMatrix));vec3 wn_=normalize(vNormal)*mat3(viewMatrix);float a_=sin(wp_.x*1.31+1.7*sin(wp_.z*.83+wp_.y*.61))*sin(wp_.z*1.13+1.3*sin(wp_.x*.71-wp_.y*.93));\n#ifdef MAT_SOL\ndiffuseColor.rgb*=1.+.085*a_;float mu_=1.-smoothstep(.25,.6,abs(wn_.y));diffuseColor.rgb*=1.-mu_*(.34*exp(-max(wp_.y,0.)*7.)+.10*exp(-max(wp_.y,0.)*1.6));\n#else\nfloat po_=smoothstep(.75,.98,wn_.y);diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.05*a_),vec3(.17,.16,.14),po_*(.10+.07*a_));\n#endif\n}\n#endif';
  K.map_fragment+='\n'+W;K.roughnessmap_fragment='float roughnessFactor=roughness;\n#ifdef USE_ROUGHNESSMAP\n#ifdef MAT_RB\nroughnessFactor*=texture2D(roughnessMap,vRoughnessMapUv).b;\n#else\nroughnessFactor*=texture2D(roughnessMap,vRoughnessMapUv).g;\n#endif\n#endif';
  K.normal_fragment_maps=K.normal_fragment_maps.replace(/vec3 mapN\s*=\s*texture2D\(\s*normalMap,\s*vNormalMapUv\s*\)\.xyz\s*\*\s*2\.0\s*-\s*1\.0;/,'vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.0-1.0;\n#ifdef MAT_RB\nmapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));\n#endif\n');E.nmOk=K.normal_fragment_maps.includes('MAT_RB');K.nm_=1}
  const mat=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
  bri=mat('uniform sampler2D t;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb;if(!(dot(c,c)<1e8))c=vec3(0.);c=min(c,vec3(5.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.7,1.6,l),1.);}',{t:{value:null}});
  blu=mat('uniform sampler2D t;uniform vec2 d;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.38).rgb+texture2D(t,u-d*1.38).rgb)*.316;c+=(texture2D(t,u+d*3.23).rgb+texture2D(t,u-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
  // ombre de contact : combien de matière bouche la vue autour de chaque point
  aoM=mat(`uniform sampler2D d;uniform vec4 k;uniform vec2 r;varying vec2 u;
  float Z(vec2 p){float q=texture2D(d,p).r*2.-1.;return 2.*k.x*k.y/(k.y+k.x-q*(k.y-k.x));}
  vec3 P(vec2 p){float z=Z(p);return vec3((p*2.-1.)*k.zw*z,-z);}
  void main(){vec3 p=P(u);float z=-p.z;if(z>22.){gl_FragColor=vec4(1.,z,0.,1.);return;}
   vec2 e=1./r;vec3 a=P(u+vec2(e.x,0.))-p,b=p-P(u-vec2(e.x,0.)),c=P(u+vec2(0.,e.y))-p,f=p-P(u-vec2(0.,e.y));vec3 n=cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(f.z)?c:f);float nl=length(n);if(!(nl>1e-12)){gl_FragColor=vec4(1.,z,0.,1.);return;}n/=nl;
   float g=fract(52.9829189*fract(dot(floor(u*r),vec2(.06711056,.00583715))))*6.2832,R=min(.5/(z*k.w)*.5,.16),o=0.;
   for(int i=0;i<10;i++){float s=(float(i)+.5)/10.,t=g+float(i)*2.4;vec2 q=u+vec2(cos(t)*r.y/r.x,sin(t))*R*s;vec3 v=P(q)-p;float l=dot(v,v);o+=max(0.,dot(v,n)-.012*z*.35-.004)/(l+.012)*step(l,.36);}
   if(!(o<1e5))o=0.;gl_FragColor=vec4(clamp(1.-o*.052,0.,1.),z,0.,1.);}`,{d:{value:null},k:{value:new T.Vector4()},r:{value:new T.Vector2()}});
  flM=mat('uniform sampler2D t;uniform vec2 d;varying vec2 u;void main(){vec2 c=texture2D(t,u).rg;float s=0.,w=0.;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++){vec2 q=texture2D(t,u+(vec2(float(i),float(j))+.5)*d).rg;float k=exp(-abs(q.g-c.g)*9./(1.+c.g*.25));s+=q.r*k;w+=k;}float a=w>1e-6?s/w:1.;if(!(a>=0.&&a<=1.))a=1.;gl_FragColor=vec4(a,c.g,0.,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
  fin=mat(`uniform sampler2D t,b,o;uniform float oc;uniform float p,z,F,fl,rd;uniform vec2 r;varying vec2 u;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 c=u-.5;float q=dot(c,c);vec2 v=u+c*q*(-.06-.12*p*(.6+.4*sin(z*7.)));
   float ln=step(.985,h(vec2(floor(u.y*90.),floor(z*13.))))*p;v.x+=ln*.03*(h(vec2(z,u.y))-.5);
   float a=(.002+.012*p)*q*4.;vec3 s=vec3(texture2D(t,v+c*a).r,texture2D(t,v).g,texture2D(t,v-c*a).b);if(!(dot(s,s)<1e9))s=vec3(0.);
   {float A_=texture2D(o,v).r;if(!(A_>=0.&&A_<=1.))A_=1.;float L=max(s.r,max(s.g,s.b)),q_=mix(1.,A_,oc*(1.-smoothstep(.55,1.6,L)));s*=q_;}
   s+=texture2D(b,v).rgb*.6;float l=dot(s,vec3(.3,.59,.11));s=mix(vec3(l),s,.86-.5*p)*vec3(.95,1.02,1.);
   s=mix(s,s*vec3(1.5,.45,.4),rd);
   s*=1.-smoothstep(.1,.62-.16*p,q)*.85;s=ac(s*1.25)+fl;s=pow(max(s,0.),vec3(1./2.2));
   s+=(h(u*r+fract(z)*91.)-.5)*(.05+.1*p);gl_FragColor=vec4(s*F,1.);}`,{t:{value:null},b:{value:null},o:{value:null},oc:{value:0},p:{value:0},z:{value:0},F:{value:0},fl:{value:0},rd:{value:0},r:{value:new T.Vector2()}});
  E.fin=fin.uniforms;qs.add(new T.Mesh(new T.PlaneGeometry(2,2),fin));qs.children[0].frustumCulled=false;
  const es=new T.Scene(),bx=(x,y,z,a,b,c,r,g,l)=>{const m=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshBasicMaterial({color:new T.Color(r,g,l)}));m.position.set(x,y,z);es.add(m)};
  const rm=new T.Mesh(new T.BoxGeometry(20,12,20),new T.MeshBasicMaterial({color:new T.Color(.02,.022,.026),side:T.BackSide}));es.add(rm);bx(6,4,4,2,2,2,3,3,2.6);bx(-7,3,-6,.3,6,3,.7,1,1.3);bx(0,5.8,0,8,.2,2,.6,.6,.55);
  const pm=new T.PMREMGenerator(R);E.env=pm.fromScene(es,.03).texture;pm.dispose();E.R=R;E.cam=cam;resize();addEventListener('resize',resize);input();
}
export function resize(){W=innerWidth;H=innerHeight;pr=Math.max(.55,Math.min(devicePixelRatio||1,1.75)*E.q);R.setPixelRatio(pr);R.setSize(W,H,false);const w=Math.floor(W*pr),h=Math.floor(H*pr);rt?.dispose();q1?.dispose();q2?.dispose();
  rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:E.q<.62?0:4});E.ao=E.q>=.62||E.fixQ?1:0;if(E.ao){rt.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);const oa={type:T.HalfFloatType,depthBuffer:false};a1?.dispose();a2?.dispose();a1=new T.WebGLRenderTarget(w>>1,h>>1,oa);a2=new T.WebGLRenderTarget(w>>1,h>>1,oa);aoM.uniforms.r.value.set(w>>1,h>>1);flM.uniforms.d.value.set(2/w,2/h)}const o={type:T.HalfFloatType,depthBuffer:false};q1=new T.WebGLRenderTarget(w>>2,h>>2,o);q2=new T.WebGLRenderTarget(w>>2,h>>2,o);fin.uniforms.r.value.set(w,h);
  cam.aspect=W/H;cam.fov=W>H?58:74;cam.updateProjectionMatrix();if(E.focus)E.focus.pose=pose(E.focus.o,E.focus.w,E.focus.h);E.hooks.size?.(W>H)}
const pass=(m,t)=>{qs.children[0].material=m;R.setRenderTarget(t);R.render(qs,qc)};
function draw(){R.setRenderTarget(rt);R.render(scene,cam);fin.uniforms.oc.value=E.ao&&!E.sansAo?1:0;if(E.ao&&!E.sansAo){const y=Math.tan(cam.fov*Math.PI/360);aoM.uniforms.d.value=rt.depthTexture;aoM.uniforms.k.value.set(cam.near,cam.far,y*cam.aspect,y);pass(aoM,a1);flM.uniforms.t.value=a1.texture;pass(flM,a2);fin.uniforms.o.value=a2.texture}bri.uniforms.t.value=rt.texture;pass(bri,q1);for(const s of[1,2.3]){blu.uniforms.t.value=q1.texture;blu.uniforms.d.value.set(s/q1.width,0);pass(blu,q2);blu.uniforms.t.value=q2.texture;blu.uniforms.d.value.set(0,s/q1.height);pass(blu,q1)}fin.uniforms.t.value=rt.texture;fin.uniforms.b.value=q1.texture;pass(fin,null)}
export function newScene(fog,dens,cookie){
  if(scene)scene.traverse(o=>{o.geometry?.dispose();for(const m of[].concat(o.material||[]))if(!m.keep){if(m.map&&!m.map.keep)m.map.dispose();m.dispose()}});
  scene=new T.Scene();scene.background=new T.Color(fog);scene.fog=new T.FogExp2(fog,dens);scene.environment=E.env;scene.environmentIntensity=.22;E.scene=scene;E.ents=[];E.solids=[];E.lights=[];E.stalk=E.shade=E.focus=null;E.panic=0;E.busy=0;tw.clear();
  torch?.shadow?.map?.dispose();torch=new T.SpotLight(0xfff0d8,0,26,.56,.5,1.35);torch.castShadow=true;torch.shadow.mapSize.set(1024,1024);torch.shadow.camera.near=.15;torch.shadow.camera.far=24;torch.shadow.bias=-.0012;torch.shadow.normalBias=.02;torch.map=cookie;scene.add(torch,torch.target);
  halo=new T.PointLight(0xcfd8e6,.32,4.5,1.6);scene.add(halo);E.uv=false;E.torch=torch;E.halo=halo;return scene}
export const light=(x,y,z,c,i,d=9,fl=0)=>{const l=new T.PointLight(c,i,d,1.6);l.position.set(x,y,z);scene.add(l);const o={l,i,fl,on:1,k:1};E.lights.push(o);return o};

/* monde */
export const cell=(x,z)=>[Math.round(x/C),Math.round(z/C)];
export const chr=(i,j)=>E.L?.rows[j]?.[i]??' ';
const wallC=c=>c==='#'||c==='%'||c===' ';
export function solid(x,z,r=.3,who){for(const[a,b]of[[-r,-r],[r,-r],[-r,r],[r,r]]){const[i,j]=cell(x+a,z+b);if(wallC(chr(i,j)))return true}
  for(const s of E.solids)if(s.on()&&s.e!==who&&x+r>s.x0&&x-r<s.x1&&z+r>s.z0&&z-r<s.z1)return true;return false}
export function los(x0,z0,x1,z1){const d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/.35);for(let k=1;k<n;k++){const x=lerp(x0,x1,k/n),z=lerp(z0,z1,k/n),[i,j]=cell(x,z);if(wallC(chr(i,j)))return false;for(const s of E.solids)if(s.door&&s.on()&&x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1)return false}return true}
export function bfs(from,to,open){const k=(a,b)=>a+b*99,q=[to],D=new Map([[k(...to),0]]);while(q.length){const[a,b]=q.shift();if(a===from[0]&&b===from[1])break;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const i=a+u,j=b+v;if(D.has(k(i,j))||wallC(chr(i,j))||(open&&!open(i,j)))continue;D.set(k(i,j),D.get(k(a,b))+1);q.push([i,j])}}const d=D.get(k(...from));if(d===undefined)return null;if(!d)return[d,from];let best=from;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const e=D.get(k(from[0]+u,from[1]+v));if(e===d-1){best=[from[0]+u,from[1]+v];break}}return[d,best]}
const doorShut=(i,j)=>{for(const s of E.solids)if(s.door&&s.on()&&s.e.i===i&&s.e.j===j)return true;for(const e of E.ents)if(e.i===i&&e.j===j&&e.block)return true;return false};
const seen=(x,z)=>{const p=E.P,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);const a=Math.abs(wrap(Math.atan2(-dx,-dz)-p.yaw));return d<17&&a<(W>H?.72:.46)&&los(p.x,p.z,x,z)};
// poursuivant : « regard » avance quand on ne le voit pas, « lampe » vient vers la lumière
function stalker(dt){const s=E.stalk;if(s?.ko>0){s.ko-=dt;const k=clamp(s.ko<1.2?s.ko/1.2:(s.k0-s.ko)/.35,0,1);s.o.rotation.order='YXZ';s.o.rotation.x=-1.5*k;s.o.position.y=.12*k+(E.L?.sy?.(s.x,s.z)||0);if(s.ko<=0){s.o.rotation.x=0;s.o.position.y=0;s.on=1;E.hooks.releve?.()}return .12}if(!s||!s.on){if(s&&!s.sc)s.o.visible=false;return 0}const p=E.P,o=s.o,dx=p.x-s.x,dz=p.z-s.z,d=Math.hypot(dx,dz);o.visible=true;
  const vu=seen(s.x,s.z);let go=false,sp=s.v;if(s.type==='lampe'){const at=E.lamp&&(d<13);if(at){s.goal=cell(p.x,p.z);s.mem=2.5}else s.mem-=dt;if(!s.goal){const f=E.L.free;s.goal=f[Math.random()*f.length|0]}go=true;sp=E.lamp?s.v:s.v*.55;if(!at&&d<1.6&&!E.lamp&&E.mv[0]===0&&E.mv[1]===0)go=false}
  else{go=!vu;s.goal=cell(p.x,p.z)}
  if(E.focus){if(d<5)go=false;sp*=.5}if(E.busy)go=false;
  if(go&&s.goal){const c=cell(s.x,s.z),r=bfs(c,s.goal,(i,j)=>!doorShut(i,j)||false);let tx,tz;if(d<2.4&&los(s.x,s.z,p.x,p.z)&&(s.type!=='lampe'||s.mem>0)){tx=p.x;tz=p.z}else if(r&&r[0]>0){tx=r[1][0]*C;tz=r[1][1]*C}else{if(s.type==='lampe'&&(!r||!r[0])){const f=E.L.free;s.goal=f[Math.random()*f.length|0]}tx=s.x;tz=s.z}
    const a=tx-s.x,b=tz-s.z,l=Math.hypot(a,b);if(l>.02){const m=Math.min(l,sp*dt);s.x+=a/l*m;s.z+=b/l*m;s.ph=(s.ph||0)+m*3.7;s.w=(s.w||0)+m;if(s.w>.85){s.w=0;E.hooks.pas?.(d)}if(s.type==='lampe')o.rotation.y=Math.atan2(a,b)}}
  if(s.type!=='lampe'||s.mem>0)o.rotation.y=Math.atan2(dx,dz);o.position.set(s.x,E.L?.sy?.(s.x,s.z)||0,s.z);o.userData.head.rotation.z=.28*Math.sin(E.t*.6)+(vu?Math.sin(E.t*31)*.05:0);o.userData.vit?.(dt,E.t,0,0,s.ph||0);
  if(d<.95&&!E.busy&&!E.focus)E.hooks.pris?.();return clamp(1-(d-1.5)/9,0,1)*(los(p.x,p.z,s.x,s.z)?1:.55)}
function shade(dt){const s=E.shade;if(!s)return;s.t+=dt;const d=Math.hypot(E.P.x-s.x,E.P.z-s.z);if(!s.vu&&seen(s.x,s.z)){s.vu=1;s.t=0;E.hooks.vu?.(s)}if((s.vu&&s.t>s.d)||d<s.r||s.t>90){scene.remove(s.o);E.shade=null;if(s.vu)E.hooks.parti?.(s)}}

/* plans rapprochés */
const v3=new T.Vector3();
export function pose(o,w,h){o.updateWorldMatrix(true,false);const n=new T.Vector3(0,0,1).transformDirection(o.matrixWorld),c=o.getWorldPosition(new T.Vector3()),k=Math.tan(cam.fov*Math.PI/360),ew=W>H?W-176:W-14,eh=W>H?H-20:H-190,d=Math.max(h/2/(k*eh/H),w/2/(k*ew/H));
  const pos=c.clone().addScaledVector(n,d),m=new T.Matrix4().lookAt(pos,c,Math.abs(n.y)>.9?new T.Vector3(0,0,-1).applyQuaternion(o.getWorldQuaternion(new T.Quaternion())).setY(0).normalize():new T.Vector3(0,1,0));return{pos,q:new T.Quaternion().setFromRotationMatrix(m)}}
export function focus(f){const a={pos:cam.position.clone(),q:cam.quaternion.clone()};f.pose=pose(f.o,f.w,f.h);f.k=0;f.a=a;E.focus=f;E.mv=[0,0];E.hooks.focus?.(f)}
export function unfocus(){if(!E.focus)return;const f=E.focus;f.pz.up?.();E.focus=null;E.back={k:0,pos:cam.position.clone(),q:cam.quaternion.clone()};E.hooks.focus?.(null)}
export function vise(c,t,from,plat){const o=new T.Mesh(new T.PlaneGeometry(t,t*.8));o.position.copy(c);const d=new T.Vector3(...from).sub(c);if(!plat&&d.y<.25*Math.hypot(d.x,d.z))d.y=.25*Math.hypot(d.x,d.z);o.lookAt(c.clone().add(d));o.updateMatrixWorld(true);const f={o,w:t,h:t*.8,pz:{w:1,h:1},paint(){},libre:1};focus(f);return f}
export const eye=()=>{const p=E.P;return[p.x,1.62+(E.L?.sy?.(p.x,p.z)||0)+Math.sin(p.bob)*.035,p.z]};
const placeCam=dt=>{const p=E.P;if(E.cine){E.cine(cam,dt);cam.updateMatrixWorld();return}if(E.focus){const f=E.focus;f.k=Math.min(1,f.k+dt/.55);const k=ease(f.k);cam.position.lerpVectors(f.a.pos,f.pose.pos,k);cam.quaternion.slerpQuaternions(f.a.q,f.pose.q,k)}
  else{const e=eye();cam.position.set(...e);cam.rotation.set(p.pitch+(E.shake||0)*(Math.random()-.5)*.05,p.yaw+(E.shake||0)*(Math.random()-.5)*.05,Math.cos(p.bob*.5)*.004+(E.houle||0));if(E.back){const b=E.back;b.k=Math.min(1,b.k+dt/.4);const q=cam.quaternion.clone(),o=cam.position.clone();cam.position.lerpVectors(b.pos,o,ease(b.k));cam.quaternion.slerpQuaternions(b.q,q,ease(b.k));if(b.k>=1)E.back=null}}
  cam.updateMatrixWorld()};

/* doigts */
export const proj=p=>{v3.copy(p).project(cam);return[(v3.x+1)/2*W,(1-v3.y)/2*H,v3.z]};
export const uvOf=(x,y)=>{const f=E.focus;ray.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),cam);const h=ray.intersectObject(f.o,false)[0];return h?[h.uv.x*f.pz.w,(1-h.uv.y)*f.pz.h]:null};
export const uvTo=(x,y)=>{const f=E.focus;return proj(f.o.localToWorld(new T.Vector3((x/f.pz.w-.5)*f.w,(.5-y/f.pz.h)*f.h,0)))};
export const mid=e=>e.c||(e.c=(()=>{const b=new T.Box3().setFromObject(e.o),c=b.isEmpty()?e.o.getWorldPosition(new T.Vector3()):b.getCenter(new T.Vector3());if(e.type==='door')c.y=1.3;return c})());
const RG=[[0,0],[16,0],[-16,0],[0,16],[0,-16],[26,22],[-26,22],[26,-22],[-26,-22]];
export function hit(x,y){let t=null;for(const[a,b]of RG){ray.setFromCamera(new T.Vector2((x+a)/W*2-1,1-(y+b)/H*2),cam);for(const h of ray.intersectObject(scene,true)){let o=h.object;if(o.userData.no||o.isPoints)continue;let v=o;while(v&&v.visible)v=v.parent;if(v)continue;while(o&&!o.userData.ent)o=o.parent;if(o&&h.distance<(o.userData.ent.far||3.6)&&o.userData.ent.use)t=o.userData.ent;break}if(t)return t}const n=near();if(n){const q=proj(mid(n));if(q[2]<1&&Math.hypot(q[0]-x,q[1]-y)<90)return n}return null}
export const rayon=(x,y)=>{ray.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),cam);return ray};export const dim=()=>[W,H];
export function near(){const p=E.P;let b=null,s=1e9;for(const e of E.ents){if(!e.use||!e.o.visible||e.off)continue;const m=mid(e),dx=m.x-p.x,dz=m.z-p.z,d=Math.hypot(dx,dz);if(d>(e.far?e.far*.8:2.7))continue;const a=Math.abs(wrap(Math.atan2(-dx,-dz)-p.yaw)),pt=Math.atan2(m.y-1.62-(E.L?.sy?.(p.x,p.z)||0),d)-p.pitch;if(a>.55&&d>.8)continue;if(d>1.2&&!los(p.x,p.z,lerp(p.x,m.x,1-.5/d),lerp(p.z,m.z,1-.5/d)))continue;const k=a*2+Math.abs(pt)*1.1+d*.22;if(k<s){s=k;b=e}}return b}
function input(){const Q=new Map();
  cv.addEventListener('pointerdown',e=>{E.hooks.wake?.();try{cv.setPointerCapture(e.pointerId)}catch(_){}const o={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,m:false,f:E.focus};Q.set(e.pointerId,o);if(E.focus&&!E.focus.libre&&!E.busy){o.uv=uvOf(e.clientX,e.clientY);if(o.uv){E.focus.pz.down?.(...o.uv);E.focus.dirty=1}}});
  cv.addEventListener('pointermove',e=>{const o=Q.get(e.pointerId);if(!o)return;const dx=e.clientX-o.x,dy=e.clientY-o.y;if(!o.m&&Math.hypot(e.clientX-o.x0,e.clientY-o.y0)<8)return;o.m=true;o.x=e.clientX;o.y=e.clientY;
    if(E.focus){if(E.focus.libre)return;if(o.f===E.focus&&o.uv&&!E.busy){const u=uvOf(e.clientX,e.clientY);if(u){E.focus.pz.move?.(...u);E.focus.dirty=1}}return}if(E.lock)return;const k=(W>H?.0052:.0062)*(E.sens||1);E.P.yaw=wrap(E.P.yaw-dx*k);E.P.pitch=clamp(E.P.pitch-dy*k,-1.15,1.1)});
  const up=e=>{const o=Q.get(e.pointerId);if(!Q.delete(e.pointerId))return;if(!o.m&&e.type==='pointerup'&&E.hooks.passe?.())return;if(E.focus?.libre){if(o.f===E.focus&&!o.m)E.hooks.dehors?.();return}if(E.focus){if(o.f===E.focus&&!E.busy){if(!o.m&&e.type==='pointerup'){if(o.uv)E.focus.pz.tap?.(...o.uv);else E.hooks.dehors?.()}E.focus?.pz.up?.();if(E.focus)E.focus.dirty=1}return}if(!o.m&&e.type==='pointerup'&&!o.f&&!E.busy&&!E.hooks.vise?.(o.x,o.y))E.hooks.tap?.(hit(o.x,o.y)||null)};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);for(const t of['touchstart','touchmove','contextmenu'])cv.addEventListener(t,e=>e.preventDefault(),{passive:false})}

/* boucle */
let last=0,ac=0,an=0,st=0,nk=0;
export function step(dt){const p=E.P;E.t+=dt;runTw(dt);
  if(!E.focus&&!E.busy&&!E.lock){let[a,b]=E.mv;const l=Math.hypot(a,b);if(l>.08){const v=(l>.86?3.7:2.3)*Math.min(1,l)*(E.L?.v||1),s=Math.sin(p.yaw),c=Math.cos(p.yaw),dx=(a*c+b*s)/l*v*dt,dz=(-a*s+b*c)/l*v*dt;if(!solid(p.x+dx,p.z))p.x+=dx;if(!solid(p.x,p.z+dz))p.z+=dz;p.bob+=v*dt*2.9;st+=v*dt;if(st>1.5){st=0;E.hooks.marche?.(l>.86)}}}
  placeCam(dt);const d=stalker(dt);shade(dt);E.panic+=clamp((E.force||d)-E.panic,-dt*.6,dt*1.4);E.hooks.peur?.(E.panic,dt);
  const f=new T.Vector3(0,0,-1).applyQuaternion(cam.quaternion),r=new T.Vector3(1,0,0).applyQuaternion(cam.quaternion);torch.position.copy(cam.position).addScaledVector(r,.16);const vl=E.vl?.();if(vl){torch.position.addScaledVector(r,.22);torch.position.y+=.30;vl.y-=.05;torch.target.position.lerp(vl,1-Math.exp(-dt*6))}else{torch.position.y-=.14;torch.target.position.lerp(cam.position.clone().addScaledVector(f,6),1-Math.exp(-dt*13))}
  const bad=E.panic>.5?(Math.sin(E.t*37)*Math.sin(E.t*23)>.55?.25:1):1;torch.color.setHex(E.uv?0x7a3cff:0xfff0d8);torch.intensity=E.lamp&&E.hasLamp?(E.focus?(E.focus.libre?8:3.5):E.uv?46:E.stalk?.sc?1.1:58*(E.stalk?.on?clamp(Math.hypot(E.stalk.x-p.x,E.stalk.z-p.z)/5,.22,1):1))*bad:0;if(E.vl?.())torch.intensity*=.6;halo.position.copy(cam.position);
  {let d=.4;const fx=-Math.sin(p.yaw),fz=-Math.cos(p.yaw);while(d<5&&!wallC(chr(...cell(p.x+fx*d,p.z+fz*d))))d+=.4;E.pd=(E.pd??1)+(clamp(d/3.6,.3,1)-(E.pd??1))*Math.min(1,dt*6);if(!E.focus)torch.intensity*=E.pd}
  for(const L of E.lights){const n=L.fl?(Math.sin(E.t*23*L.fl+L.l.position.x)*Math.sin(E.t*7.7+L.l.position.z)>.35?.18:1):1;L.k+=((L.on?1:0)-L.k)*Math.min(1,dt*8);L.l.intensity=L.i*L.k*n}
  fin.uniforms.p.value=E.panic*.55+(E.glitch||0);fin.uniforms.z.value=E.t%100;fin.uniforms.fl.value=Math.max(0,fin.uniforms.fl.value-dt*1.4);
  if(E.focus){const F=E.focus;F.pz.tick?.(dt);if(F.dirty||F.pz.live){F.dirty=0;F.paint()}}
  if((nk+=dt)>.12){nk=0;E.near=E.focus||E.busy?null:near();E.hooks.near?.(E.near)}E.hooks.tick?.(dt)}
export function frame(ms){const raw=ms-last,dt=Math.min(.05,raw/1000||.016);last=ms;if(!scene||!E.L)return;if(!E.pause)step(dt);if(E.nd)scene.updateMatrixWorld();else draw();
  if(raw<200&&!E.fixQ){ac+=raw;if(++an>=70){const m=ac/an;ac=an=0;if(m>27&&E.q>.45){E.q*=.82;if(E.q<.6){torch.castShadow=false}resize()}}}}
export const loop=()=>{const f=t=>{requestAnimationFrame(f);if(!E.stop&&!E.nr&&!document.hidden)frame(t)};requestAnimationFrame(f)};
export const act=()=>{},only=o=>o;
