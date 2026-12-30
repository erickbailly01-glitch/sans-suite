// Dossiers 13 à 8
import {txt,trait,INK} from './puz.js?v=28';import {TAU} from './engine.js?v=28';
const bandes=(P,c='#dfe8e4')=>(x,w,h)=>{x.fillStyle='#0c1418';x.fillRect(-w/2,-h/2,w,h);[...P].forEach((k,i)=>{if(+k){x.fillStyle=c;x.globalAlpha=.85;x.fillRect(-w*.3,-h/2+h*(i+.6)/(P.length+.4),w*.6,h*.055);x.globalAlpha=1}})};
export const thorax=(cote,t)=>(x,w,h)=>{x.fillStyle='#05080b';x.fillRect(0,0,w,h);const g=x.createRadialGradient(w/2,h/2,30,w/2,h/2,w*.6);g.addColorStop(0,'#4d6070');g.addColorStop(1,'#04070a');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#b9cbd6';x.lineCap='round';for(let i=0;i<9;i++)for(const s of[-1,1]){x.lineWidth=11-i*.5;x.globalAlpha=.75;x.beginPath();x.moveTo(w/2+s*14,h*(.16+i*.075));x.bezierCurveTo(w/2+s*w*.2,h*(.08+i*.075),w/2+s*w*.34,h*(.2+i*.08),w/2+s*w*(.2+.01*i),h*(.34+i*.066));x.stroke()}x.globalAlpha=.9;for(let i=0;i<15;i++){x.fillStyle='#a9bdc9';x.fillRect(w/2-13,h*(.08+i*.06),26,h*.045)}x.globalAlpha=.85;x.fillStyle='#e6eef2';x.save();x.translate(w/2+(cote==='D'?-1:1)*w*.085,h*.5);x.rotate((cote==='D'?1:-1)*.5);x.beginPath();x.ellipse(0,0,w*.075,h*.15,0,0,TAU);x.fill();x.restore();x.globalAlpha=1;txt(x,'G',w*.94,h*.09,38,'#dfe8ee');txt(x,'D',w*.06,h*.09,38,'#dfe8ee');txt(x,t,w/2,h*.95,30,'#dfe8ee',w*.9,'Mono')};
const plan=(x,w,h)=>{x.fillStyle='#b7ab88';x.fillRect(0,0,w,h);x.strokeStyle='#5a4b34';x.lineWidth=5;x.beginPath();[[.06,.24],[.2,.14],[.5,.18],[.72,.1],[.93,.2],[.88,.46],[.94,.7],[.74,.86],[.5,.8],[.3,.9],[.12,.74],[.08,.5]].forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0]*w,p[1]*h));x.closePath();x.stroke();x.lineWidth=1.5;for(let i=1;i<9;i++)trait(x,[[i*w/9,0],[i*w/9,h]],'#0002',1.5);const P=[[.2,.4,'I : 28'],[.76,.3,'II : 7'],[.5,.64,'III : 33']];trait(x,P.map(p=>[p[0]*w,p[1]*h]),'#8d1f16',4);for(const p of P){x.fillStyle='#8d1f16';x.beginPath();x.arc(p[0]*w,p[1]*h,13,0,7);x.fill();txt(x,p[2],p[0]*w,p[1]*h+42,42,'#5e120c')}txt(x,'13 lieux. Toujours dans cet ordre.',w/2,h*.95,28,'#3a2c1a')};
const dessin=k=>x=>{x.strokeStyle=x.fillStyle='#e6dfca';x.lineWidth=7;x.lineCap='round';if(k===0){x.beginPath();x.arc(0,0,20,0,7);x.stroke();for(let i=0;i<8;i++){const a=i*TAU/8;trait(x,[[Math.cos(a)*32,Math.sin(a)*32],[Math.cos(a)*44,Math.sin(a)*44]],'#e6dfca',6)}}if(k===1){trait(x,[[-32,40],[-32,-4],[0,-38],[32,-4],[32,40],[-32,40]],'#e6dfca',7)}if(k===2){trait(x,[[0,44],[0,0]],'#e6dfca',8);x.beginPath();x.arc(0,-16,27,0,7);x.stroke()}if(k===3){x.beginPath();x.arc(0,-32,12,0,7);x.fill();trait(x,[[0,-18],[0,16],[-14,46]],'#e6dfca',9);trait(x,[[0,16],[14,46]],'#e6dfca',9);trait(x,[[-19,22],[-13,-12],[13,-12],[19,22]],'#e6dfca',6)}};
export const dessinHomme=dessin(3);
export const C1=[
/* ------------------------------------------------ 13 */
{n:'Dossier 13',t:'Le sous-sol',s:'Archives fédérales, niveau −3. Minuit passé',r:46,son:{r:41,e:1},
 th:{hab:'fbi',pt:{D:'verre',E:'secu',F:'verre',X:'secours'},mob:{bureau:'bureauF',table:'tableF'},lst:['cloisonV','avis','cadres','cloisonV','plante','avis','portemanteau','horlogeM','poubelle','extincteur'],mur:'bureauP',bas:['lambris',1.02],tr:'cuir',sol:'lino',pla:'dalle',h:2.9,fog:0x0b0f14,dens:.05,hemi:.4,z:[[1,1,3,3,{sol:'moquette'}],[13,1,17,4,{bas:0,mur:'clairM'}],[13,6,17,9,{mur:'lambris',bas:0,sol:'moquette'}]]},
 map:`###################
#a.b#p.....t#c.C.r#
#..zD.......E.....#
#.S.#.......#..o..#
#####.......#q.r.Q#
    #f.....x#######
    #.......F....k#
    #v.....u#.....#
    ####X####g...h#
       ###  #.i.j.#
            #######`,
 p:{t:'classeur',r:'etagere',f:'fontaine',j:'livres',v:'casiers',o:'table'},
 l:[[2,2,0xffe2b0,5,7],[8,3,0xcfe0d8,7,10,1,'courant'],[8,6,0xcfe0d8,7,10,0,'courant'],[15,2,0xcfe0d8,6,9,1,'courant'],[15,7,0xffc070,6,8,0,'courant']],
 e:{a:{t:'item',it:'lampe',on:'bureau'},b:{t:'note',doc:'ordre',on:'bureau'},D:{t:'door'},
  p:{t:'pan',id:'courant',pz:['disj',{v:[10,15,20,25,30,40],c:75,nb:4}],l:'Tableau électrique'},
  E:{t:'door',st:'metal',lock:'courant',msg:'Serrure électrique. Il n’y a pas de courant.'},
  c:{t:'note',doc:'af91',on:'etagere'},C:{t:'note',doc:'af79',on:'etagere'},q:{t:'note',doc:'af98',on:'etagere'},Q:{t:'note',doc:'af86',on:'etagere'},
  x:{t:'pan',id:'bureau',pz:['clavier',{code:'3714',t:'BUREAU DU FOND'}],l:'Clavier'},F:{t:'door',lock:'bureau',msg:'Bureau du fond. Le nom sur la plaque a été gratté.'},
  k:{t:'mur',w:1.5,h:1,txt:'ILS N’ARRIVENT PAS|ILS SONT LÀ'},
  g:{t:'pan',id:'dia',pz:['photo',{draw:plan,n:3}],on:'table',pw:1,l:'Diapositive découpée'},h:{t:'pan',id:'coffre',pz:['coffre',{c:[28,7,33]}],give:'bande',l:'Coffre'},
  i:{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b13',l:'Magnétophone',msg:'Un magnétophone. Il me faudrait une bande à écouter.'},
  u:{t:'act',id:'tel',p:'telephone',if:'ecoute',l:'Téléphone',msg:'Il n’y a pas de tonalité.',doc:'tel13'},X:{t:'exit',if:'tel',msg:'Pas sans savoir pourquoi on m’a fait descendre ici.'}},
 docs:{ordre:['Note de service',`{N},

Vous êtes affecté aux archives du sous-sol. Treize affaires classées sans suite, un bureau condamné, deux agents disparus : Fox Mulder et Dana Scully. Leur dernier rapport date d’hier.

Hier, ils étaient disparus depuis dix-neuf ans.

Rétablissez le courant : quatre circuits, soixante-quinze ampères exactement. Le 40 est grillé, n’y touchez pas.

Lisez tout. Ne parlez à personne.`,'(signature illisible)'],
  af79:['Affaire de 1979','Une famille entière quitte la table au milieu du repas. La maison est retrouvée ouverte, le four allumé.\n\nTémoins : 6. Disparus : 3.\n\nClassé sans suite.'],af86:['Affaire de 1986','Un car s’arrête sur une route droite. Moteur en marche, portes fermées de l’intérieur.\n\nTémoins : 2. Disparus : 7.\n\nClassé sans suite.'],af91:['Affaire de 1991','Le gardien d’un barrage laisse un message : « Il a mon visage. »\n\nTémoins : 5. Disparus : 1.\n\nClassé sans suite.'],af98:['Affaire de 1998','Un équipage descend au sol. Neuf personnes montées à bord, cinq en sortent. Elles sourient.\n\nTémoins : 9. Disparus : 4.\n\n(au crayon) Code du bureau : les disparus, du plus vieux dossier au plus récent. Si vous lisez ceci, c’est que c’est à vous. D.S.'],
  b13:['Bande n° 13, voix de Mulder','« Pendant des années, j’ai regardé le ciel. C’était la mauvaise direction.\n\nIl y a treize lieux. Dans chacun, il restait quelqu’un. Un vrai. Scully tient le compte.\n\nNous n’avons pas disparu. Nous nous cachons.\n\nSi vous écoutez ça, ne nous cherchez pas. »\n\nDerrière sa voix, quelqu’un d’autre respire.'],
  tel13:['Au téléphone','« Ici le gardien, en haut. Vous êtes bien seul, au niveau −3 ?\n\nParce que sur mon écran, il y a quelqu’un juste derrière v… »\n\nLa ligne reste ouverte. On entend des pas. Puis quelqu’un raccroche, doucement.']},
 steps:[['g_lampe','Il fait noir. Il y a une lampe sur le bureau.'],['courant','Le tableau électrique est dans la grande salle. La note de service donne la règle.','Quatre disjoncteurs, 75 ampères, sans le 40.','10, 15, 20 et 30.'],['bureau','Quatre dossiers traînent dans la salle d’archives.','L’un d’eux dit comment former le code du bureau.','Les disparus, par année : 3, 7, 1, 4.'],['dia','Une diapositive découpée est posée dans le bureau du fond.','Touchez deux morceaux pour les échanger. Le cadre marron de la carte aide à trouver les bords.'],['coffre','La carte reconstituée porte trois nombres, numérotés.','28, puis 7, puis 33. « Fixer ce nombre » après chacun.'],['ecoute','La bande du coffre s’écoute sur le magnétophone.'],['tel','Un téléphone sonne dans le couloir.'],['fin','Sortez par l’escalier, sous le panneau « Sortie ».']],
 on:{courant(G){setTimeout(()=>{G.shade([8,7],{d:.7})},1500)},coffre(G){G.black(4);G.s('claque')},ecoute(G){if(G.did('ind'))G.ring('u')},ind(G){if(G.did('ecoute')&&!G.did('tel'))G.ring('u')},tel(G){G.lights(0);G.shade([5,2],{d:.5,r:3});setTimeout(()=>{if(G.S.ch===1){G.s('coupe');G.lights(1)}},7000)}},
 zones:[[13,2,17,3,'z1',G=>{G.s('toc')}],[14,7,17,8,'z2',G=>{G.voice('ne nous cherchez pas');}]],
 out:['Le poste de garde est vide. La chaise tourne encore.','Sur l’écran de surveillance, le niveau −3. Et vous, de dos. L’image est en direct.']},
/* ------------------------------------------------ 12 */
{n:'Dossier 12',t:'Chambre 12',s:'Motel Vacancy, route 6, Nevada',son:{r:38.9,v:.5,e:.7},
 th:{ext:'motel',pt:{e:'lisse'},vue:['auto','Ma voiture'],deco:'maison',lst:['cadres','radiateur','plante','cadres','poubelle','horlogeM'],mur:'lambris',sol:'moquette',pla:'platre',h:2.7,hf:3.1,fac:'stuc',hemi:.3,rc:0x8a4326,plein:[[6,0,11,0]],pm:'porteM',z:[[6,1,11,10,{air:1,sol:'asph',pla:0}],[12,9,12,9,{air:1,sol:'asph',pla:0}],[1,1,5,4,{fen:'motel',rid:'cote',tr:'cuir',fd:'en'}],[1,5,5,7,{mur:'carrel',sol:'carrel',fen:'motel',rid:'cote',fd:'e'}],[12,1,16,3,{mur:'papier',fen:'motel',rid:'clos',tr:'cuir',fd:'w'}],[12,5,16,7,{mur:'papier',fen:'motel',rid:'clos',lit:1,tr:'cuir',fd:'w'}]]},
 map:`##################
#a..b#......#c..d#
#....D......E....#
#k...#......#..m.#
######.t..v.##e###
#n..f#......#....#
#....G......H...w#
#h..z#......#i..j#
######......######
     #......X     
     #S.....#     
     ########     `,
 S:[8,10],p:{z:'machine',t:'mannequin0',v:'poubelleX'},
 l:[[3,2,0xffb060,6,8,1],[8,3,0xff5a40,5,9,1],[9,8,0xffb060,5,9],[3,6,0xbfe0d0,6,8,1,'jus'],[15,2,0x9a6cff,7,8,0,'uv'],[15,6,0xffb060,4,8,1,'lit']],
 e:{D:{t:'door'},G:{t:'door'},a:{t:'note',doc:'registre',on:'bureau'},
  b:{t:'pan',id:'tele',on:'table',pw:.8,l:'Téléviseur',pz:['radio',{min:1,max:60,pas:1,dep:12,u:'',t:'CANAL',st:[[9,'…la chambre neuf est vide depuis qu’il l’a quittée…'],[21,'…météo : ciel dégagé, ne regardez pas…'],[33,'La clé de la dix. Quatre. Zéro. Deux. Neuf. Ne le laissez pas s’asseoir près de vous.',1],[44,'…et maintenant votre visage…']]}]},
  k:{t:'pan',id:'cles',pz:['clavier',{code:'4029',t:'COFFRET À CLÉS'}],give:'cle10',l:'Coffret à clés'},
  E:{t:'door',id:'ch10',key:'cle10',msg:'Chambre 10. Fermée à clé.'},H:{t:'door',lock:'jamais',msg:'Chambre 12. La poignée est tiède. La porte est clouée.'},
  f:{t:'pan',id:'jus',pz:['tuyaux',{n:5,m:5,g:9,t:'DÉRIVATION'}],l:'Boîtier de dérivation'},n:{t:'note',doc:'linge',on:'table'},h:{t:'item',it:'ampoule',on:'etagere'},
  c:{t:'slot',id:'uv',need:'ampoule',if:'jus',on:'table',p:'lampadaire',l:'Lampe de chevet',msg:'Une lampe de chevet, sans ampoule.',msgif:'L’ampoule est en place, mais il n’y a pas de courant dans cette aile.'},
  m:{t:'mur',w:1.5,h:.42,txt:'▲ ► ▲ ◄ ▼ ►',f:'Mach',c:'#b58cff',e:'#a070ff',if:'uv'},
  d:{t:'pan',id:'lit',pz:['suite',{b:['▲','►','▼','◄'],s:[0,1,0,3,2,1],t:'LIT À PIÈCES'}],l:'Commande du lit'},e:{t:'door',lock:'lit',msg:'Une porte de communication. Elle n’a pas de poignée.'},
  w:{t:'mur',w:1.5,h:.5,txt:'ETSER',c:'#6d1512'},i:{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b12',l:'Magnétophone',msg:'Un magnétophone, chaud, comme si on venait de l’éteindre.'},
  j:{t:'pan',id:'valise',pz:['mot',{mot:'RESTE',abc:'AEILMNORST',s:'« Lis-moi dans la glace. »'}],on:'table',give:'bande',doc:'photos',l:'Valise'},
  X:{t:'exit',vue:'auto',l:'Ma voiture',if:'ecoute',msg:'La voiture est là. Le dossier n’est pas fini.'}},
 docs:{registre:['Registre du motel','Ce soir, occupées : la 4, la 7, la 10 et la 12.\nVides : la 9.\nLa 11 n’a jamais existé.\n\nLe client de la 12 est là depuis dix-neuf ans. Il n’a jamais demandé de serviettes.\n\nPour la clé, allumez la télé : le canal, c’est la somme des chambres occupées. Je ne laisse plus rien d’écrit.'],linge:['Buanderie','L’aile de droite n’a plus de lumière. J’ai retiré l’ampoule violette de la 10, elle montre des choses sur le mur.\n\nQuand je lave les draps de la 12, l’eau reste claire. Pas un cheveu. Pas une odeur. Un homme de dix-neuf ans, ça laisse quelque chose.\n\nPas lui.'],
  photos:['Dans la valise','Une cassette, et quarante photographies.\n\nVous, à l’arrêt de bus. Vous, à votre bureau. Vous, en train de dormir, prise d’en haut.\n\nLa plus ancienne a jauni. Au dos : « 1987 ». Vous y avez exactement le même âge qu’aujourd’hui.'],
  b12:['Bande n° 12, voix de Scully','« Il s’assied au bord du lit et il attend. Il ne mange pas. Il ne vieillit pas. Je l’appelle un Calme.\n\nIl n’est pas venu tuer le client de la 12. Il est venu prendre la suite. Même veste, même voix. L’épouse n’a rien vu.\n\nJ’ai demandé au Calme ce qu’il faisait là. Il m’a répondu : je complète. »']},
 steps:[['tele','Le registre de la réception dit comment trouver le canal.','4 + 7 + 10 + 12.','Canal 33. Écoutez jusqu’au bout.'],['cles','La voix du canal 33 donne quatre chiffres.','4029, sur le coffret de la réception.'],['ch10','La clé ouvre la chambre 10, à droite.'],['jus','La lumière de l’aile droite se rétablit depuis la buanderie, à gauche.','Tournez les conduits pour relier l’entrée, en haut à gauche, à la sortie, en bas à droite.'],['g_ampoule','L’ampoule violette est rangée dans la buanderie.'],['uv','Remettez l’ampoule sur la lampe de la chambre 10.'],['lit','La lumière violette fait apparaître des flèches sur le mur.','Haut, droite, haut, gauche, bas, droite.'],['valise','Dans la chambre 12, un mot est écrit à l’envers sur le mur.','ETSER, dans la glace : RESTE.'],['ecoute','Une cassette était dans la valise. Le magnétophone est dans la même chambre.'],['fin','Votre voiture attend, au bout du parking.']],
 on:{tele(G){G.shade([9,9],{d:.8})},ch10(G){G.s('neige')},lit(G){G.s('porte')},valise(G){G.black(5);G.voice('je complete',{f:70});G.shade([15,6],{d:1.1,r:1.2})},ecoute(G){G.open('H');G.slam('e')}},
 zones:[[6,3,11,4,'z1',G=>G.turn('t')],[13,5,16,6,'z2',G=>G.s('souffle')]],
 out:['Sur le parking, une seule voiture. La vôtre. Le siège passager est reculé.','Le client de la 12 a rendu sa clé ce matin, après dix-neuf ans. Il souriait.']},
/* ------------------------------------------------ 11 */
{n:'Dossier 11',t:'Ce qui pousse',s:'Ferme Harlan, Nebraska. Pas de vent',son:{r:36.7,v:1},v:1.05,
 th:{ext:'ferme',ex:'grange',bord:'grange',esc:{i:4,j:[5,6],y:-2.8,r:[1,7,6,8]},plein:[[0,4,7,6]],pt:{D:'entree',E:'grange',F:'planches'},vue:['auto','Ma voiture'],air:1,deco:'ferme',mur:'grange',mur2:'mais',sol:'terre',h:2.8,hemi:.3,z:[[1,1,7,7,{air:0,mur:'fleurs',pla:'platre',sol:'parquet',fen:'maison',rid:'cote',tr:'cuir'}],[4,5,4,6,{air:0,mur:'roche',fen:0,tr:0,rid:0}],[1,7,6,8,{air:0,mur:'roche',sol:'terre',pla:'grange',h:2.5,fen:0,tr:0,rid:0}],[23,1,29,5,{air:0,pla:'grange',h:5}]]},
 map:`########%%%%%%%%%%%%%%%########
#a..b..#%...%.......%.%#c...d.#
#......D......%%%.%...%#......#
#k.....#%.%.%...%.%%%.qE......#
####F###%.%...%...%...%#e...f.#
####.###%.%%%%%.%%%.%.%#..r...#
####.###%.....%.....%.%########
#g....h#%.%%%.%%%.%%%..%       
#......#%...%.....%..p.%       
########%S%...%w%...%%.X       
        %%%%%%%%%%%%%%%%       `,
 p:{r:'foin',w:'epouvantail'},
 l:[[3,2,0xffb060,6,9,1],[26,3,0xffb060,7,10,0,'gene'],[3,7,0xffa060,10,10,1,'cave'],[22,8,0x9fc0ff,4,9],[22,3,0xffb060,6,10]],
 e:{D:{t:'door'},a:{t:'note',doc:'journal',on:'table'},b:{t:'note',doc:'releves',on:'bureau'},k:{t:'note',doc:'graines',on:'etagere'},F:{t:'door',id:'cave',key:'clecave',msg:'La porte de la cave. Fermée à clé. De l’autre côté, ça gratte.'},
  q:{t:'pan',id:'grange',d:'n',pz:['clavier',{code:'953',t:'GRANGE'}],l:'Cadenas à code'},E:{t:'door',lock:'grange',msg:'La grange est cadenassée.'},
  c:{t:'pan',id:'dose',pz:['bidons',{c:[8,5,3],d:[8,0,0],but:[null,4,null],t:'JERRICANS',s:'4 litres dans le bidon de 5'}],give:'essence',l:'Jerricans'},d:{t:'note',doc:'moteur',on:'caisse'},
  f:{t:'slot',id:'gene',need:'essence',p:'chaudiere',l:'Groupe électrogène',msg:'C’est le groupe électrogène. Le réservoir est vide, il me faut de l’essence.'},
  e:{t:'pan',id:'pompe',if:'gene',msgif:'La pompe ne marche pas, il n’y a pas de courant. Il faut démarrer le groupe électrogène.',pz:['jauges',{m:[[2,1,0],[0,2,1],[1,0,3]],c:[8,7,12],v:[3,2,3],l:['PRESSION','NIVEAU','DÉBIT'],t:'POMPE DU PUITS'}],l:'Pompe du puits'},
  p:{t:'act',id:'puits',p:'puits',if:'pompe',give:'clecave',l:'Puits',msg:'De l’eau noire, jusqu’en haut. Quelque chose brille au fond.',say:'L’eau est descendue. Une clé, au bout d’une cordelette. Et des ongles.'},
  g:{t:'pan',id:'carte',l:'Carte d’état-major',pw:1.05,pz:['carte',{a:[50,305,165],st:[[158,486,'Harlan'],[626,472,'Église'],[320,78,'Château d’eau']]}],give:'bande'},h:{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b11',l:'Magnétophone',msg:'Un magnétophone. La cassette manque.'},
  X:{t:'exit',if:'ecoute',vue:'auto',l:'Ma voiture',msg:'La route est par là. Pas encore.'}},
 docs:{journal:['Journal de Harlan','Quatorze vaches. Ce matin, neuf étaient debout, toutes tournées vers le nord. Les autres étaient couchées, et légères. Vides, je dirais.\n\nC’est arrivé à trois heures, l’horloge s’est arrêtée.\n\nJ’ai changé le cadenas de la grange : celles qui étaient debout, celles qui étaient couchées, puis l’heure. Comme ça je n’oublierai pas.\n\nJe voudrais bien oublier.'],moteur:['Pancarte','Quatre litres, pas un de plus. Il n’y a que des bidons de 8, 5 et 3. Transvasez.\n\nQuand le moteur tourne, IL bouge. Ne lui tournez pas le dos.'],
  releves:['Trois appels au shérif','Harlan : « Je l’ai vue tomber. Azimut cinquante, depuis ma cour. »\n\nLe pasteur : « Depuis le clocher, au trois cent cinq. »\n\nLe gardien du château d’eau : « Ma boussole est montée à l’envers, elle montre le sud pour le nord. J’ai lu trois cent quarante-cinq. »'],graines:['Bocal étiqueté','« Ramassé au point d’impact. Ça ressemble à un noyau. Je l’ai mis en terre, pour voir.\n\nJour 4 : une racine.\nJour 9 : des doigts.\nJour 21 : il est sorti seul. Il m’a demandé une veste. »'],
  b11:['Bande n° 11, voix de Mulder','« Rien n’a atterri. On a semé.\n\nUn champ comme celui-ci donne deux cents Calmes par saison. Ils sortent la nuit, ils vont au bord de la route, et ils attendent qu’on leur dise qui ils sont.\n\nLe premier semis date de 1947. J’ai fait le calcul, {N}. Je l’ai refait. »\n\nVous rembobinez. Votre nom est bien sur la bande.']},
 steps:[['grange','Le journal de la maison donne le code de la grange.','Quatorze vaches dont neuf debout. Combien couchées ? Et à quelle heure ?','9, 5, 3.'],['dose','Une pancarte de la grange dit quelle quantité il faut.','Remplissez le 5, versez dans le 3, videz le 3 dans le 8, versez le reste dans le 3, remplissez le 5, complétez le 3.'],['gene','Versez l’essence dans le groupe électrogène. Ensuite, gardez les yeux ouverts.'],['pompe','La pompe du puits est dans la grange.','Chaque manette agit sur deux cadrans. Le débit ne dépend que de la première et de la troisième.','3, 2, 3.'],['puits','Le puits est dans le maïs, près de la sortie, au sud-est.'],['cave','La clé du puits ouvre la cave de la maison.'],['carte','Les trois appels au shérif donnent trois azimuts.','La boussole du château d’eau est à l’envers : enlevez 180.','Harlan 50, église 305, château d’eau 165.'],['ecoute','La cassette s’écoute dans la cave.'],['fin','Votre voiture est au sud-est, après le puits.']],
 stalk:{from:'gene',until:'ecoute',at:[15,9],type:'regard',v:1.75,hide:'w'},
 on:{gene(G){G.say('Dehors, l’épouvantail n’est plus sur son piquet.',4);G.s('choc')},cave(G){G.s('souffle');G.say('Un escalier. Ça descend loin, pour une cave de ferme.',4)},ecoute(G){G.black(3)}},zones:[[9,1,11,2,'z1',G=>G.voice('une veste',{f:80})]],
 out:['Dans le rétroviseur, au bord du champ, des hommes sont debout. Une centaine. Ils n’ont pas encore de visage.','Harlan a téléphoné au shérif : tout va bien. Tout va très bien.']},
/* ------------------------------------------------ 10 */
{n:'Dossier 10',t:'Tiroir 7',s:'Institut médico-légal, Baltimore',son:{r:43.6,e:1.2,m:.3},
 th:{pt:{'*':'battante',E:'secu',H:'frigo',X:'ascenseur'},pn:{E:'RADIOLOGIE',X:'−1'},deco:'soin',mur:'carrel',sol:'carrel',pla:'dalle',h:2.9,fog:0x050709,fen:'haut',pas:2},
 map:`#########################
#a....b#c.......d#e....f#
#......D.........E......#
#z.....#.........#......#
###G####....t....###H####
#g....h#.........#i....j#
#......#..u...U..#......#
#m.....F.........#k....l#
###########X#############`,S:[12,3],
 p:{t:'corps',u:'corps',U:'chariot',z:'livres',c:'evier',d:'casiers',i:'tiroirs',l:'tiroirs'},
 l:[[3,2,0xe8f0ff,6,9],[12,3,0xcfe4f0,8,11,1],[12,6,0xcfe4f0,6,10],[21,2,0xcfe4f0,5,9,1,'gel'],[3,6,0xcfe4f0,6,9],[21,6,0x86b8e0,5,9,1,'froid']],
 e:{D:{t:'door'},F:{t:'door'},G:{t:'door'},a:{t:'note',doc:'autopsies',on:'bureau'},
  g:{t:'pan',id:'gel',pz:['choix',{i:['10110010','01001101','01101100','11001001','01001001','10010110'].map(p=>bandes(p)),ok:1,t:'ÉLECTROPHORÈSE',non:'Non, ce n’est pas la bonne image.'}],l:'Lecteur de gels'},h:{t:'mur',w:.8,h:1.1,draw:bandes('10110010'),l:'Témoin humain',say:'« TÉMOIN HUMAIN ». Huit positions, quatre bandes.'},m:{t:'note',doc:'gelnote',on:'table'},
  E:{t:'door',st:'metal',lock:'gel',msg:'Verrou magnétique, commandé depuis le laboratoire.'},
  e:{t:'pan',id:'radio',pw:1.1,pz:['photo',{draw:thorax('D','SUJET 7. CŒUR À DROITE'),n:3,m:4,g:5}],l:'Négatoscope'},f:{t:'note',doc:'coeurs',on:'bureau'},
  H:{t:'door',st:'metal',lock:'froid',msg:'La chambre froide.'},k:{t:'note',doc:'entrees',on:'chariot0'},j:{t:'pan',id:'tiroir',pz:['choix',{i:['1','2','3','4','5','6','7','8','9'],k:3,W:170,ok:6,t:'OUVRIR LE TIROIR',non:'Le tiroir est vide. Il est encore chaud.'}],give:'badge',doc:'badge',l:'Commande des tiroirs'},
  b:{t:'pan',id:'symbole',if:'login',l:'Terminal',on:'bureau',pz:['grille',{g:['0011100','0011100','0001000','0111110','0101010','0001000','0010100','0010100'],t:'IMAGE'}],alt:{id:'login',need:'badge',say:'Le terminal accepte le badge. Il me souhaite un bon retour.'},msgif:'« Insérez votre badge. »',give:'bande'},
  X:{t:'exit',if:'ecoute',msg:'Les portes ne s’ouvrent que de l’extérieur. Pour l’instant.'}},
 plus:{'20,3':{t:'pan',id:'froid',d:'s',pz:['clavier',{code:'636',t:'CHAMBRE FROIDE'}],l:'Clavier'},'4,1':{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b10',l:'Magnétophone',msg:'Le magnétophone de Scully. Vide.'}},
 docs:{autopsies:['Rapport d’autopsie, D. Scully','Vingt-deux corps en trois mois. Identités vérifiées. Familles formelles.\n\nAucun n’a de cicatrice. Aucun plombage. Aucun nombril de travers.\n\nLeurs cellules ont toutes le même âge, à l’heure près : celui d’un nourrisson de vingt et un jours.\n\nJe ne crois pas que ces gens soient morts. Je crois qu’ils n’ont jamais commencé.'],
  gelnote:['Protocole','Le gel d’un Calme n’est pas une variante du gel humain. C’est son négatif. Là où nous avons une bande, il n’en a pas. Là où nous n’en avons pas, il en a une.\n\nSélectionnez-le : la porte de la radiologie s’ouvrira.'],
  coeurs:['Pesées','Sujet 3. Foie 1 480 g. Cœur 212 g.\nSujet 7. Foie 1 480 g. Cœur 212 g.\nSujet 15. Foie 1 480 g. Cœur 212 g.\n\nLe code de la chambre froide est la somme des trois cœurs. Le gardien de nuit aussi avait un cœur de 212 grammes. Je l’ai pesé jeudi.'],
  entrees:['Registre des entrées','1 : homme, 23 h 10, réclamé\n2 : femme, 20 h 30, non réclamée\n3 : femme, 22 h 05, non réclamée\n4 : homme, 19 h 40, non réclamé\n5 : homme, 0 h 40, non réclamé\n6 : homme, 21 h 00, réclamé\n7 : homme, 21 h 15, non réclamé\n8 : homme, 23 h 30, non réclamé\n9 : homme, 23 h 50, réclamé\n\n(de la main de Scully) C’est un homme, arrivé avant minuit, que personne n’a réclamé. Son tiroir est impair. Il porte votre badge.'],
  badge:['Dans le tiroir 7','Le corps est parti. Le drap garde sa forme.\n\nIl reste un badge fédéral. La photo est la vôtre. Le matricule est le vôtre. La date de délivrance : douze ans avant votre naissance.'],
  b10:['Bande n° 10, voix de Scully','« Leur cœur est à droite. C’est la seule erreur du modèle : comme s’ils avaient été copiés d’après un reflet.\n\nPosez la main sur votre poitrine, {N}.\n\nNon. Ne me dites pas de quel côté. »']},
 steps:[['gel','Le laboratoire est en bas à gauche. Une affiche montre le gel humain.','Le gel d’un Calme en est le négatif exact.','Le deuxième gel de la première rangée.'],['radio','Une radiographie découpée est affichée en radiologie.','La colonne est au milieu. Les lettres D et G vont dans les coins du haut, le texte en bas.'],['froid','Le code de la chambre froide est dans les pesées.','Trois fois 212.','636.'],['tiroir','Le registre des entrées, dans la chambre froide, permet d’éliminer tous les tiroirs sauf un.','Homme, avant minuit, non réclamé, impair.','Le 7.'],['login','Le badge du tiroir ouvre le terminal du bureau de Scully.'],['symbole','Chaque nombre indique une série de cases à remplir d’affilée. Une troisième touche efface.','L’image est un homme debout. Lignes, de haut en bas : 3 au milieu, 3 au milieu, 1, 5, trois cases séparées, 1, deux séparées, deux séparées.'],['ecoute','Le terminal a éjecté une cassette. Le magnétophone est dans le même bureau.'],['fin','L’ascenseur est au sud de la grande salle.']],
 on:{gel(G){G.s('toc')},tiroir(G){G.black(5);G.gone('u');G.say('Dans la grande salle, un drap vient de tomber.',4);G.s('claque')},symbole(G){G.shade([12,6],{d:.6})},ecoute(G){G.shade([12,7],{d:1,r:1.4});G.voice('de quel cote')}},zones:[[18,5,23,6,'z1',G=>G.s('souffle')]],
 out:['Dans l’ascenseur, vous posez deux doigts à gauche de votre poitrine.','Vous attendez longtemps. L’ascenseur est lent, dites-vous.','Le médecin de garde a cessé de répondre à son nom.']},
/* ------------------------------------------------ 9 */
{n:'Dossier 9',t:'La classe',s:'École élémentaire de Dunmore, fermée depuis 2012',son:{r:41.2,v:.4},
 th:{ext:'ecole',ex:'briq',cm:'blanc',pt:{'*':'classe',X:'grille'},pn:{D:'CLASSE',E:'MUSIQUE',F:'DIRECTION',G:'INFIRMERIE',H:'VESTIAIRES'},deco:'ecole',lst:['dessins','radiateur','globe','cadres','carteM','horlogeM','poubelle','dessins'],mur:'creme',bas:['peintV',1.15],tr:'cuir',sol:'lino',pla:'dalle',h:3,hemi:.2,fen:'ecole',z:[[1,1,20,4,{sol:'parquet'}],[1,10,20,11,{mur:'carrel',sol:'carrel',bas:0}]]},
 map:`######################
#a..b..#c...nd#e...f.#
#......#......#......#
#..p.p.#..s...#......#
#......#......#w.....#
###D######E######F####
#g..................h#
#S...................X
#i........j........k.#
#####G########H#######
    #.l..m# #..q.o#  
    #.....# #.....#  
    ####### #######  `,
 p:{p:'pupitres',s:'chaise',g:'casiers',i:'casiers',h:'casiers',m:'lit',w:'livres',q:'casiers',n:'etagere'},
 l:[[4,2,0xd8e4d0,6,10,1],[10,2,0xffd090,5,9,0,'latin'],[17,2,0xffd090,5,9,1,'dir'],[5,7,0xcfe0d8,5,10,1],[15,7,0xcfe0d8,5,10,1],[7,11,0xcfe0d8,5,8,0,'piano'],[14,11,0xcfe0d8,4,8,1,'horloge']],
 e:{D:{t:'door'},a:{t:'note',doc:'maitresse',on:'bureau'},b:{t:'pan',id:'latin',pw:1.2,pz:['latin',{g:['1004','0020','0100','4002'],sy:[0,1,2,3].map(k=>dessin(k)),t:'JAMAIS DEUX FOIS LE MÊME'}],l:'Tableau noir'},
  E:{t:'door',lock:'latin',msg:'Salle de musique. Fermée de l’intérieur. On chantonne.'},c:{t:'pan',id:'piano',on:'piano0',pw:.9,l:'Piano',pz:['suite',{b:['Do','Ré','Mi','Fa','Sol','La'],k:6,L:120,s:[1,4,5,4,2,0],notes:[0,1,2,3,4,5]}],give:'cledir'},d:{t:'note',doc:'comptine',on:'table'},
  F:{t:'door',id:'dir',key:'cledir',msg:'Bureau du directeur.'},e:{t:'note',doc:'photos9',on:'bureau'},f:{t:'pan',id:'coffre',pz:['coffre',{c:[25,50,9]}],doc:'appel',l:'Coffre'},
  j:{t:'pan',id:'horloge',pz:['horloge',{c:140,dep:475,non:'La cloche n’a pas sonné. Ce n’est pas la bonne heure.'}],l:'Horloge de l’école'},G:{t:'door',lock:'piano',msg:'Infirmerie. Quelqu’un, derrière, compte à voix basse.'},H:{t:'door',lock:'horloge',msg:'Vestiaires. La porte ne s’ouvre qu’à la sonnerie.'},
  o:{t:'pan',id:'casier',pz:['voyants',{n:3,p:[0,2,4,7],t:'CASIER 9'}],give:'bande',l:'Casier 9'},l:{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b9',l:'Magnétophone',msg:'Un magnétophone de classe. Vide.'},k:{t:'note',doc:'poids',on:'table'},
  X:{t:'exit',if:'ecoute',msg:'La grille est fermée. La classe n’est pas finie.'}},
 docs:{maitresse:['Cahier de la maîtresse','Ils sont neuf. Très sages. Trop.\n\nJe leur demande de dessiner ce qu’ils aiment. Ils dessinent tous la même chose : un soleil, une maison, un arbre, un homme debout. Dans chaque rangée, dans chaque colonne, dans chaque coin du tableau : jamais deux fois le même dessin.\n\nIls appellent l’homme « le Suivant ».'],comptine:['Partition, écriture d’enfant','Do, Mi, Sol, La, Sol, Ré.\n\n(en dessous)\nOn la chante à l’envers, sinon il se retourne.'],
  photos9:['Trois photos de classe','1962. 1987. 2012.\n\nLes mêmes neuf enfants. Les mêmes places. La même mèche sur le même front.\n\n(au dos, de la main du directeur) Coffre : les années entre deux photos, les années entre la première et la dernière, le nombre d’élèves.'],appel:['Dans le coffre','L’appel a lieu quand la grande aiguille est sur le 4 et que la petite a dépassé le 2.\n\nIls viennent se ranger dans le couloir. Ils ne disent pas « présent ».\n\nIls disent un nombre. Il baisse.'],
  poids:['Carnet de l’infirmière','Neuf enfants. Pesés chaque année depuis cinquante ans.\n\nToujours vingt-six kilos. Toujours un mètre vingt-huit.\n\nIls ne grandissent pas : ils attendent les parents qu’on leur a promis.'],
  b9:['Bande n° 9, voix de Mulder','« Les Calmes n’ont pas d’enfants, {N}. Ils en ont fabriqué neuf, pour qu’une ville entière ait l’air normale.\n\nLa ville comptait quatre mille habitants. Le dernier vrai s’appelait Ruth, c’était l’institutrice.\n\nIls ont levé la main tous en même temps, et ils lui ont demandé si elle avait fini. »']},
 steps:[['latin','Le tableau noir suit une règle, écrite dans le cahier de la maîtresse.','Chaque ligne, chaque colonne et chaque carré de quatre contient les quatre dessins.'],['piano','La comptine est dans la salle de musique.','On la chante à l’envers.','Ré, Sol, La, Sol, Mi, Do.'],['dir','La clé du piano ouvre le bureau du directeur.'],['coffre','Les trois photos de classe donnent les nombres du coffre.','25 ans entre deux photos, 50 entre la première et la dernière, 9 élèves.'],['horloge','La feuille du coffre donne l’heure de l’appel. L’horloge est dans le couloir.','2 h 20.'],['casier','Le casier 9 est dans les vestiaires. Chaque touche change aussi ses voisines.','Les deux coins du haut, le centre, le milieu du bas.'],['ecoute','Le magnétophone est à l’infirmerie, en bas à gauche.'],['fin','La grille est au bout du couloir, à droite.']],
 stalk:{from:'horloge',until:'ecoute',at:[19,7],type:'regard',v:1.95},
 on:{latin(G){G.s('porte')},coffre(G){G.black(3);G.voice('neuf. huit. sept.',{slow:1.6})},horloge(G){G.s('tel');G.s('choc',2.2);G.say('La cloche sonne. Au bout du couloir, le Suivant attend.',4)}},zones:[[2,1,5,3,'z1',G=>G.s('toc')],[8,2,12,4,'z2',G=>{G.shade([10,7],{d:.5})}]],
 out:['En passant devant la classe, vous voyez neuf chaises tirées. Neuf petites mains ont laissé leur trace sur la vitre.','De l’intérieur.']},
/* ------------------------------------------------ 8 */
{n:'Dossier 8',t:'Station Borée',s:'Arctique, 81° nord. Moins quarante et un',son:{r:34.6,v:1.5},
 th:{ext:'polaire',pt:{'*':'etanche'},deco:'polaire',mur:'clairM',bas:['metal',1],tr:'gris',mur2:'neige',sol:'metal',pla:'metal',h:2.7,hf:3.1,fac:'tole',hemi:.34,fen:'polaire',pas:2,z:[[1,5,22,8,{air:1,sol:0,pla:0}]]},
 map:`########################
#a...b#......#c...d#####
#.....D......E.....#####
#z....#..t...#e....#####
####F########G##########
%......................%
%..........r...........%
%.....%%%.........%%...%
%.....%%%..A......%%...%
####H###########K#######
#f...g#   #h.....i#     
#.....#   #.......#     
#S....#   #j......#     
###X###   #########     `,
 p:{t:'machine',r:'caisse',A:'antenne',z:'lit',g:'etagere'},
 l:[[3,11,0xffb870,6,9,1],[3,2,0xffb870,6,9],[9,2,0xcfe4f0,5,9,1],[16,2,0x9fd0ff,6,9,0,'intrus'],[14,11,0xffb870,6,9,1],[11,6,0x86a8d0,5,14]],
 e:{f:{t:'pan',id:'chauffage',pz:['tuyaux',{n:6,m:5,g:23,t:'CHAUFFAGE'}],l:'Circuit de chauffage'},H:{t:'door',st:'metal',lock:'chauffage',msg:'La porte est soudée par la glace.'},F:{t:'door',st:'metal'},D:{t:'door',st:'metal'},K:{t:'door',st:'metal'},
  a:{t:'note',doc:'equipage',on:'bureau'},b:{t:'pan',id:'intrus',on:'bureau',pz:['choix',{i:['Voss','Ilse','Okoye','Marten','Brandt','Sorel'],k:2,ok:3,t:'QUI NE DORT PAS ?',go:'Désigner',non:'Non, ce n’est pas lui. Je relis le journal de Voss.'}],give:'carte8',l:'Terminal de l’équipage'},
  E:{t:'door',st:'metal',id:'labo',key:'carte8',msg:'Laboratoire. Lecteur de carte.'},G:{t:'door',st:'metal',lock:'carotte',msg:'Le sas du laboratoire. Bloqué par le givre.'},
  c:{t:'pan',id:'carotte',pw:.8,pz:['glisse',{g:['s....#','...#..','#....o','..#...','......','.#..x#'],t:'FOREUSE : ELLE NE S’ARRÊTE QU’AU ROC'}],give:'glace',l:'Commande de forage'},d:{t:'slot',id:'fonte',need:'glace',p:'machine',l:'Fondoir',msg:'Un fondoir. Il attend une carotte de glace.',doc:'moule'},e:{t:'note',doc:'forage',on:'table'},
  h:{t:'pan',id:'antenne',if:'fonte',msgif:'Pas tout de suite. Il faut d’abord savoir ce qu’il y a dans la glace.',pz:['cables',{g:['Rouge','Bleu','Jaune','Vert'],d:['Terre','Antenne','Relais','Masse'],p:[2,0,1,3],t:'ÉMETTEUR'}],l:'Émetteur'},j:{t:'note',doc:'branch',on:'table'},
  i:{t:'pan',id:'freq',if:'antenne',on:'bureau',msgif:'Pas de signal. L’émetteur n’est pas branché.',pz:['radio',{min:100,max:200,pas:1,dep:100,u:'kHz',t:'RÉCEPTEUR',st:[[112,'…Borée, répondez. Borée, qui êtes-vous ?…'],[141,'Il reste huit. Il reste huit. Il reste huit. Marten, c’est toi ?',1],[178,'…allô maman. Oui. Tout est calme…']]}],give:'bande',l:'Récepteur'},
  X:{t:'exit',if:'ecoute',msg:'La motoneige attend, derrière cette porte. Mais je n’ai pas fini.'}},plus:{'1,11':{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b8',l:'Magnétophone',msg:'Un magnétophone. Le givre l’a épargné.'}},
 docs:{equipage:['Journal de Voss','L’un de nous n’est pas remonté du puits. Pourtant nous sommes toujours six. Trois choses qu’ils ne savent pas faire : la buée, le sommeil, le froid.\n\nMes lunettes sont embuées en permanence, au moins je sais que ce n’est pas moi. Sorel a perdu deux orteils à cause du gel.\n\nIlse ronfle, on l’entend du sas. Brandt souffle sur ses doigts, ça fait un nuage. Marten a passé la nuit dehors en chemise, pour regarder. Okoye a dormi quinze heures.\n\nLa carte du labo est pour celui qui trouve.'],
  forage:['Consigne de forage','À 81 mètres, la tête glisse sur la glace vive : elle file tout droit jusqu’à rencontrer un mur de roche. Évitez la crevasse.\n\nCe que nous cherchons est au fond, à droite. Ça a une forme. Ça a exactement notre forme.'],moule:['Ce que contenait la glace','La glace a quarante mille ans.\n\nDedans, il n’y a pas de corps. Il y a un creux. Un moule parfait, lisse, de la taille d’un être humain. Bras le long du corps.\n\nVous mettez votre main dans l’empreinte de la main. Chaque ligne tombe en face.'],
  branch:['Schéma, à moitié brûlé','Le bleu va à la terre, toujours.\nLe rouge n’alimente jamais l’antenne directement.\nLe vert finit à la masse.\nEt l’antenne n’est pas bleue.\n\nFréquence de veille : cent plus la moitié de quatre-vingt-deux.'],
  b8:['Bande n° 8, voix de Scully','« Ils étaient là avant nous, {N}. Le moule est plus vieux que nos villes, plus vieux que nos langues.\n\nNous pensions qu’ils nous copiaient.\n\nEt si nous étions seulement ce qui a poussé dans le jardin, pendant que le jardinier n’était pas là ? »']},
 steps:[['chauffage','La porte est gelée. Le circuit de chauffage est dans la même pièce.','Reliez l’entrée, en haut à gauche, à la sortie, en bas à droite.'],['intrus','Le journal de Voss, au dortoir, permet d’éliminer cinq personnes sur six.','Buée, sommeil, gel : qui n’en a aucun ?','Marten.'],['labo','La carte ouvre le laboratoire, à droite de la salle commune.'],['carotte','La tête de forage glisse jusqu’au prochain mur.','Bas et droite ne suffisent pas toujours : passez par la gauche et par le haut.'],['fonte','La carotte de glace va dans le fondoir.'],['antenne','L’émetteur est dans l’autre baraque, de l’autre côté de la cour. Un schéma est posé à côté.','Bleu sur terre, vert sur masse. Reste à répartir le rouge et le jaune.','Rouge : relais. Bleu : terre. Jaune : antenne. Vert : masse.'],['freq','La fréquence de veille est sur le schéma.','100 + 41.','141.'],['ecoute','Le magnétophone est dans la première baraque, là où vous êtes arrivé.'],['fin','La motoneige est devant la première baraque.']],
 stalk:{from:'carotte',until:'ecoute',at:[20,6],type:'lampe',v:2.15},
 on:{carotte(G){G.say('Quelque chose marche dehors. Il cherche la lumière. Éteignez la lampe.',5);G.s('choc')},fonte(G){G.voice('la main',{f:62})},freq(G){G.s('toc')}},zones:[[4,5,8,6,'z1',G=>{G.shade([18,6],{d:.9})}]],
 out:['Six motoneiges au départ. Vous en comptez encore cinq dans la neige, bien alignées.','Cinq silhouettes vous regardent partir, en chemise.']}
];
