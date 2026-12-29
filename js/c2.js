// Dossiers 7 à 1, la fin, et l'épisode caché
import {txt,trait} from './puz.js?v=26';import {TAU} from './engine.js?v=26';import {thorax} from './c1.js?v=26';
const bandes=P=>(x,w,h)=>{x.fillStyle='#0c1418';x.fillRect(-w/2,-h/2,w,h);[...P].forEach((k,i)=>{if(+k){x.fillStyle='#dfe8e4';x.globalAlpha=.85;x.fillRect(-w*.3,-h/2+h*(i+.6)/(P.length+.4),w*.6,h*.055);x.globalAlpha=1}})};
const homme=(x,X,Y,s,o={})=>{x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=o.v||'#0c0b0a';x.beginPath();x.moveTo(-34,230);x.lineTo(-40,60);x.quadraticCurveTo(-46,22,-14,14);x.lineTo(14,14);x.quadraticCurveTo(46,22,40,60);x.lineTo(34,230);x.fill();x.fillStyle=o.p||'#a59b86';x.beginPath();x.ellipse(0,-16,20,27,0,0,TAU);x.fill();x.fillStyle='#0009';for(const q of[-1,1]){x.beginPath();x.ellipse(q*8,-19,4.6,5.5,0,0,TAU);x.fill()}x.restore()};
const portrait=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7f7a68');g.addColorStop(1,'#3a372e');x.fillStyle=g;x.fillRect(0,0,w,h);homme(x,w/2,h*.42,2.1);x.fillStyle='#d9d0b4';x.fillRect(w*.3,h*.82,w*.4,h*.1);txt(x,'N° 5. SORTIE : JAMAIS',w/2,h*.872,30,'#1a1510',w*.36);txt(x,'PAVILLON 5',w/2,h*.06,28,'#1a1510')};
const famille=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a08e68');g.addColorStop(1,'#51452e');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#6b5a3c';x.fillRect(w*.1,h*.1,w*.8,h*.5);for(let i=0;i<4;i++){x.fillStyle='#2b2418';x.fillRect(w*(.16+i*.19),h*.18,w*.09,h*.16)}homme(x,w*.24,h*.5,1.25,{v:'#2a2118'});homme(x,w*.5,h*.46,1.4,{v:'#1c1611'});homme(x,w*.77,h*.5,1.25,{v:'#2f2419'});txt(x,'Notre {N} : 1 an',w/2,h*.94,34,'#20180e')};
export const C2=[
/* ------------------------------------------------ 7 */
{n:'Dossier 7',t:'L’Ombline',s:'Cargo sans équipage, mer de Barents',son:{r:32.7,m:1.4,v:.4},
 th:{ext:'mer',pt:{'*':'etanche'},hab:'cale',vue:['canot','Canot'],plein:[[7,4,7,4]],deco:'navire',mur:'navI',tr:'gris',sol:'metal',pla:'metal',h:2.6,hf:3.4,fac:'navB',hemi:.28,z:[[1,1,4,3,{mur:'lambris',sol:'parquet',fen:'passerelle'}],[6,1,13,4,{air:1,sol:'pontM',pla:0}],[7,5,8,11,{air:1,sol:'pontM',pla:0}],[1,10,6,11,{air:1,sol:'pontM',pla:0}],[1,12,19,14,{air:1,sol:'pontM',pla:0}],[15,1,19,3,{mur:'lambris',sol:'moquette',fen:'rond'}],[1,5,6,8,{mur:'navI'}],[9,5,19,10,{h:4.4,tr:0}]]},
 map:`#####################
#a..b#c......d#e...f#
#....D........E.....#
#....#........#.....#
###F####.############
#g...h#..#i........j#
#.....#..#...q...q..#
#.....H..#..........#
#k...l#..K...q...q..#
#######..#..........#
#......S.#m........n#
#........############
#...................#
#...................#
###########X#########`,
 p:{q:'conteneur',b:'livres',l:'chaudiere',k:'tuyaux',d:'casiers',m:'baril'},
 l:[[3,2,0xffd090,5,9,1],[9,2,0xcfe0d8,5,10,1],[17,2,0xffd090,5,9,0,'pression'],[3,6,0xff6040,6,9,1],[14,7,0xb8d0e0,15,16],[7,8,0xcfe0d8,4,9],[5,12,0xffdca0,5,10],[15,12,0xffdca0,5,10,1]],
 e:{c:{t:'act',id:'feu',p:'fanal',l:'Fanal',repeat:1,say:'Le fanal clignote. Toujours la même chose.'},D:{t:'door',st:'metal',lock:'passe',msg:'La passerelle. Un cadenas à quatre lettres.'},H:{t:'door',st:'metal',lock:'position',msg:'Salle des machines. Verrouillée depuis la passerelle.'},E:{t:'door',st:'metal',lock:'pression',msg:'Cabine du capitaine. Le joint est sous pression.'},K:{t:'door',st:'metal',id:'cale',key:'clecale',msg:'La cale. Fermée à clé. Quatre cents personnes ne font aucun bruit.'},F:{t:'door',st:'metal'},
  a:{t:'pan',id:'position',pw:1.05,pz:['carte',{co:'#7d929a',a:[75,320,200],st:[[79,327,'Phare A'],[504,467,'Phare B'],[398,72,'Phare C']]}],give:'clecale',l:'Table des cartes'},
  g:{t:'pan',id:'pression',pz:['jauges',{m:[[1,2,0],[2,0,1],[0,1,2]],c:[8,8,11],v:[2,3,4],l:['CHAUDIÈRE','COQUE','CALE'],t:'PRESSIONS'}],l:'Pupitre des pressions'},h:{t:'note',doc:'mecano',on:'table'},
  i:{t:'pan',id:'grue',pz:['hanoi',{n:4,t:'GRUE : TOUT SUR LE QUAI C',l:'1234'}],give:'bande',l:'Commande de la grue'},j:{t:'note',doc:'manifeste',on:'caisse'},n:{t:'mur',w:1.6,h:.9,txt:'ILS TIENNENT|DEBOUT DEDANS'},
  e:{t:'slot',id:'ecoute',need:'bande',on:'bureau',p:'lecteur',doc:'b7',l:'Magnétophone',msg:'Le magnétophone du capitaine.'},f:{t:'note',doc:'capitaine',on:'table'},X:{t:'exit',vue:'canot',l:'Canot',if:'ecoute',msg:'Le canot est là. Il reste quelque chose à entendre.'}},
 plus:{'6,1':{t:'note',doc:'code7',on:'table'},'6,3':{t:'pan',id:'passe',d:'w',pz:['mot',{mot:'ECHO',abc:'ACEHILNORS',t:'PASSERELLE'}],l:'Cadenas à lettres'},'2,1':{t:'note',doc:'bord',on:'table'}},
 docs:{code7:['Aide-mémoire du radio','A ·−      C −·−·    E ·\nH ····    I ··      L ·−··\nN −·      O −−−     R ·−·\nS ···\n\nSi le fanal parle encore, c’est que le mot de passe n’a pas changé. Regardez-le quatre lettres durant.'],bord:['Livre de bord','Le navire fait route au 40.\n\nRelèvements comptés depuis la proue, comme toujours :\nphare A au 35, phare B au 280, phare C au 160.\n\nAjoutez le cap pour reporter sur la carte. Le second refuse de le faire. Le second refuse aussi de cligner des yeux.'],
  mecano:['Consigne des machines','Trois vannes. Chacune agit sur deux cadrans, et jamais avec la même force.\n\nAmenez les trois aiguilles pile sur la marque. La cabine du capitaine se déverrouillera.\n\nLe bruit que vous entendez dans la cale n’est pas la mer.'],
  manifeste:['Manifeste de cargaison','Quatre conteneurs. Cent unités chacun. Position : verticale.\n\nDestination : tous les ports.\n\nNavires identiques en route cette nuit : deux cent dix.'],capitaine:['Dernière page du capitaine','Je suis le seul à avoir le mal de mer.\n\nJe suis le seul à avoir le mal de mer depuis onze jours.'],
  b7:['Bande n° 7, voix de Mulder','« Deux cent dix navires. Quatre cents par navire. Chaque semaine, depuis plus longtemps que je ne vis.\n\nScully dit que j’ai mal posé la question. Je demandais : combien sont arrivés ?\n\nElle demande : combien sont encore nous ?\n\nElle a un nombre. Elle ne veut pas me le dire. Il est très petit. »']},
 steps:[['passe','Un fanal clignote dans la coursive, et l’aide-mémoire du radio est juste à côté.','Quatre lettres : un point ; trait point trait point ; quatre points ; trois traits.','ECHO.'],['position','Le livre de bord donne des angles comptés depuis la proue.','Ajoutez le cap, 40, à chacun.','75, 320, 200.'],['pression','Les pressions se règlent dans la salle des machines.','Essayez 2 sur la première vanne.','2, 3, 4.'],['cale','La clé trouvée sur la passerelle ouvre la cale, en bas.'],['grue','Déplacez les quatre charges sur C. Jamais une grande sur une petite.','Quinze mouvements suffisent. Commencez par poser la plus petite sur B.'],['ecoute','Le magnétophone est dans la cabine du capitaine, en haut à droite.'],['fin','Le canot pend sous ses bossoirs, au milieu du grand pont, côté mer.']],
 stalk:{from:'grue',until:'ecoute',at:[18,9],type:'regard',v:2.05},
 on:{position(G){G.s('toc')},grue(G){G.s('claque');G.black(3);G.say('Un conteneur s’est ouvert.',3)},pression(G){G.shade([8,7],{d:.7})}},zones:[[11,6,18,9,'z1',G=>G.voice('cent. cent. cent. cent.',{f:66})]],
 out:['Le canot s’éloigne. Sur le pont, ils sont tous sortis. Quatre cents. Ils saluent de la main.','Le capitaine salue aussi. Il n’a plus le mal de mer.']},
/* ------------------------------------------------ 6 */
{n:'Dossier 6',t:'Pavillon 5',s:'Hôpital psychiatrique de Danvers',son:{r:46.2,e:.8,v:.3},
 th:{ext:'asile',ex:'briq',cm:'roche',pt:{'*':'cellule',G:'secu',H:'battante',I:'secu',X:'grille'},pn:{A:'1',B:'2',C:'3',D:'4',E:'5',F:'6',G:'PHARMACIE',I:'OBSERVATION'},deco:'asile',mur:'platre',bas:['peintB',1.3],tr:'gris',sol:'lino',pla:'platre',h:3.2,hemi:.17,fen:'barre',z:[[1,8,6,10,{mur:'carrel',sol:'carrel',bas:0}],[17,8,22,10,{mur:'lambris',sol:'moquette',bas:0,fen:'maison',rid:'cote'}],[1,1,22,2,{bas:0,mur:'carrel'}]]},
 map:`########################
#a..#b..#c..#d..#e..#f.#
#...#...#...#...#...#..#
##A###B###C###D###E##F##
#g....................h#
#S.....................X
#i..........j.........k#
####G########H#####I####
#l....m#n......o#p....q#
#......#........#......#
#r....s#t......u#v....w#
########################`,
 p:{b:'lit',d:'lit',f:'mannequin0',i:'fauteuil',j:'chariot',k:'casiers',l:'etagere',s:'evier',t:'livres',u:'classeur',v:'livres',h:'fauteuil'},
 l:[[4,5,0xcfe0d0,5,10,1],[12,5,0xcfe0d0,5,10],[20,5,0xcfe0d0,4,10,1],[4,9,0xd8f0e0,6,9,0,'pharma'],[12,9,0xffc080,5,10,1,'garde'],[20,9,0xffc080,5,9,1,'obs']],
 e:{g:{t:'pan',id:'verrou',pz:['anneaux',{p:[3,2,4],t:'CELLULES IMPAIRES'}],l:'Serrure centrale'},A:{t:'door',lock:'verrou',msg:'Cellule 1.'},C:{t:'door',lock:'verrou',msg:'Cellule 3.'},E:{t:'door',lock:'verrou',msg:'Cellule 5.'},B:{t:'door',lock:'jamais',msg:'Cellule 2. Vide, dit l’étiquette. Quelqu’un se lève.'},D:{t:'door',lock:'jamais',msg:'Cellule 4. Un œil contre le judas. Il ne bouge pas.'},F:{t:'door',lock:'portrait',msg:'Cellule 6. C’est mon nom, sur l’étiquette.'},
  a:{t:'mur',w:1.6,h:.9,txt:'LE PREMIER EST|LA MOITIÉ DU DERNIER',c:'#4a1512'},c:{t:'mur',w:1.6,h:.9,txt:'LE DEUXIÈME ET LE TROISIÈME|SONT JUMEAUX',c:'#4a1512'},e:{t:'mur',w:1.6,h:.9,txt:'ENSEMBLE ILS FONT 17|LE DERNIER EST 6',c:'#4a1512'},
  G:{t:'door',lock:'pharma',msg:'Pharmacie. Code à quatre chiffres.'},m:{t:'note',doc:'pharm',on:'table'},r:{t:'pan',id:'dose',pz:['bidons',{c:[10,7,3],d:[10,0,0],but:[5,5,0],co:'#6d7fb0',t:'SÉDATIF',s:'Deux fois cinq, exactement'}],give:'sedatif',l:'Flacons'},
  H:{t:'door',id:'garde',key:'sedatif',msg:'Salle commune. Ils sont une dizaine à respirer juste derrière la porte. Il faudrait les endormir.',ouvre:'Je glisse le flacon ouvert sous la porte. Les respirations ralentissent.'},
  n:{t:'pan',id:'patient',on:'table',l:'Interphone, cellule 4',pz:['terminal',{co:'#e0b070',v:40,n:{a:{t:'Vous revoilà. Vous avez mis longtemps, cette fois. Posez vos questions. Ne me mentez pas, je les entends compter.',o:[['Qui êtes-vous ?','b'],['Qui compte ?','c']]},b:{t:'Un des derniers. Ils m’ont mis ici parce que je le disais. Maintenant tout le personnel est d’accord avec moi, mais plus personne n’est inquiet.',o:[['Qui compte ?','c'],['Vous êtes fou.','!L’interphone se coupe. Puis, plus bas : « Recommencez. »']]},c:{t:'Le ciel. Ça descend de un à chaque fois que vous sortez d’un endroit. Vous n’aviez pas remarqué ?',o:[['Que se passe-t-il à zéro ?','d'],['C’est une coïncidence.','!« Non. » L’interphone se coupe.']]},d:{t:'À zéro, ils n’auront plus besoin de faire semblant. La clé est sous le plateau, {N}. Allez vous voir. Et après, s’il vous plaît… n’ouvrez pas ma porte.',o:[['Je n’ouvrirai pas.','FIN'],['Vous serez le prochain ?','FIN']]}}}],give:'cleobs'},o:{t:'note',doc:'dossiers6',on:'bureau'},
  I:{t:'door',id:'obs',key:'cleobs',msg:'Salle d’observation. Fermée à clé.'},p:{t:'pan',id:'portrait',pw:.95,pz:['photo',{draw:portrait,n:4,m:3,g:31}],give:'bande',l:'Portrait découpé'},q:{t:'slot',id:'ecoute',need:'bande',on:'bureau',p:'lecteur',doc:'b6',l:'Magnétophone',msg:'Un magnétophone d’entretien.'},w:{t:'note',doc:'vous6',on:'table'},X:{t:'exit',if:'ecoute',msg:'La sortie est gardée. Par personne. C’est pire.'}},
 plus:{'5,6':{t:'pan',id:'pharma',d:'s',pz:['clavier',{code:'3446',t:'PHARMACIE'}],l:'Clavier'}},
 docs:{pharm:['Consigne de l’infirmier','Il faut deux doses de cinq. Le flacon de 10 est plein, les vides font 7 et 3.\n\nPas une goutte de plus. À six, ils rêvent. Et quand ils rêvent, ils parlent tous en même temps, avec la voix du directeur.'],dossiers6:['Registre d’admission','1994 : quarante patients disent que leurs proches ont été remplacés.\n1999 : douze.\n2006 : trois.\n2026 : un.\n\nObservation du directeur : « Le traitement fonctionne. »\n\nSous le trombone, sa propre photo de famille. Il a découpé les yeux de sa femme.'],
  vous6:['Dossier du patient 6','Nom : {N}.\nAdmis à l’âge adulte. Aucun souvenir antérieur. Pouls introuvable à gauche.\n\nTraitement : on lui a dit qu’il était agent fédéral. On lui a donné un badge. Il s’est tout de suite senti mieux.\n\nSortie autorisée le jour où il voudra chercher quelqu’un.'],
  b6:['Bande n° 6, voix de Scully','« Ils ne savent pas nous trouver, {N}. C’est leur seul défaut. Ils ne savent pas chercher, il faut avoir peur pour savoir chercher.\n\nAlors ils ont essayé autre chose.\n\nIls en ont fait un qui a peur. »']},
 steps:[['verrou','La serrure centrale est à l’entrée. Chaque bouton fait tourner un anneau, et parfois le suivant.','Amenez d’abord l’anneau extérieur, puis celui du milieu, puis le dernier.','I trois fois, II deux fois, III quatre fois.'],['pharma','Trois patients ont écrit sur les murs de leur cellule.','Le dernier est 6. Le premier en est la moitié. Les deux autres sont égaux.','3446. Le clavier est près de la pharmacie.'],['dose','Il faut cinq dans le flacon de 10 et cinq dans celui de 7.','Le flacon de 3 sert de mesure : remplissez-le depuis le 7, videz-le dans le 10, recommencez.'],['garde','Le sédatif sert à entrer dans la salle commune.'],['patient','Un interphone relie la salle commune à la cellule 4.','Posez toutes les questions. Ne le traitez pas de fou.'],['obs','La clé ouvre la salle d’observation, en bas à droite.'],['portrait','Un portrait découpé en douze.','Le visage est au centre de la rangée du haut, la plaque en bas.'],['ecoute','Le magnétophone est à côté du portrait.'],['fin','La grille de sortie est au bout du couloir, à droite.']],
 stalk:{from:'patient',until:'ecoute',at:[21,5],type:'lampe',v:2.3},
 on:{verrou(G){G.s('claque');G.voice('le premier',{f:120})},patient(G){G.black(2);G.say('Un infirmier fait sa ronde. Il vient vers la lumière.',4)},portrait(G){G.open('F');G.s('choc')}},zones:[[8,4,14,6,'z1',G=>G.s('toc')],[21,1,22,2,'z2',G=>{G.say('Un lit fait au carré. Mes initiales sur le drap.',4)}]],
 out:['Derrière vous, la porte de la cellule 4 s’ouvre. Vous n’y avez pas touché.','« Il ne reste personne à soigner », annonce le haut-parleur, d’une voix heureuse.']},
/* ------------------------------------------------ 5 */
{n:'Dossier 5',t:'La grande oreille',s:'Radiotélescope de Green Hollow',son:{r:30.9,e:1.3,v:.6},
 th:{ext:'radio',pt:{'*':'secu',X:'portail'},pn:{D:'POINTAGE',E:'ÉCOUTE',F:'ARCHIVES',G:'DÉCODAGE'},deco:'serveur',mur:'creme',bas:['peintB',1],tr:'gris',sol:'lino',pla:'dalle',h:3,hf:3.3,fac:'bardage',hemi:.28,fen:'labo',pas:2,plein:[[7,0,13,0],[7,4,7,4],[13,4,13,4]],z:[[7,1,13,8,{air:1,sol:'herbe',pla:0}],[10,9,10,9,{air:1,sol:'gravier',pla:0}]]},
 map:`#######################
#a...b#z.....z#c....d.#
#.....D.......E.......#
#q....#.......#......w#
###F####..T..####G#####
#g...h#.......#i....j.#
#.....#.......#.......#
#.....H..S....#k......#
#######.......#########
      ####X####        `,
 p:{q:'livres',z:'serveur',w:'machine',k:'classeur',T:'antenneR'},
 l:[[3,2,0xffd0a0,5,9,1],[10,3,0x7fa8d8,7,13],[18,2,0x9fe0c0,5,10,1,'coupole'],[18,6,0x9fe0c0,5,10,0,'signal'],[3,6,0xffd0a0,5,9,1,'message']],
 e:{D:{t:'door',st:'metal'},b:{t:'pan',id:'coupole',on:'bureau',pz:['anneaux',{N:10,cp:[[0,2],[0,1],[1,2]],p:[3,4,2],t:'COUPOLE'}],l:'Pointage de l’antenne'},a:{t:'note',doc:'astro',on:'table'},E:{t:'door',st:'metal',lock:'coupole',msg:'Salle d’écoute. Elle s’ouvre quand l’antenne est pointée.'},
  c:{t:'pan',id:'signal',on:'bureau',pz:['ondes',{v:[5,4,3],t:'ACCORDER LA COURBE FINE SUR LA LARGE'}],l:'Analyseur de signal'},d:{t:'note',doc:'inventaire',on:'table'},G:{t:'door',st:'metal',lock:'signal',msg:'Salle de décodage. En attente du signal.'},
  i:{t:'pan',id:'message',on:'bureau',pw:.8,pz:['grille',{g:['00111100','00111100','00011000','01111110','01011010','01010010','00011000','00100100','01100110'],t:'MESSAGE'}],doc:'message',l:'Décodeur'},j:{t:'note',doc:'premiers',on:'table'},
  F:{t:'door',lock:'premier',msg:'Archives sonores. Un clavier à quatre chiffres, à côté.'},H:{t:'door',st:'metal',lock:'message',msg:'Une porte sans plaque. Elle bourdonne.'},g:{t:'note',doc:'liste5',on:'etagere'},h:{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b5',l:'Magnétophone',msg:'Un magnétophone professionnel.'},X:{t:'exit',if:'reponse',msg:'Pas avant d’avoir compris ce que le ciel demande.'}},
 plus:{'2,3':{t:'pan',id:'premier',d:'s',pz:['clavier',{code:'1113',t:'ARCHIVES SONORES'}],give:'bande',l:'Clavier'},'9,1':{t:'pan',id:'reponse',if:'ecoute',on:'bureau',msgif:'L’émetteur est froid. Il manque une fréquence.',l:'Émetteur principal',pz:['radio',{min:1400,max:1440,pas:1,dep:1400,u:'MHz',t:'ÉMISSION',st:[[1408,'…écho de votre propre voix…'],[1420,'Merci. Il reste cinq. Nous voyons le chercheur. Continuez.',1],[1433,'…silence attentif…']]}]}},
 docs:{astro:['Tableau de garde','Le ciel émet la même chose toutes les treize minutes depuis 1977. Nous avons cru que c’était un bonjour.\n\nPour l’entendre, pointez la grande antenne. Le calque de garde se superpose aux étoiles : quand tout tombe en face, elle est dans l’axe.'],inventaire:['Note collée sur l’écran','Ce n’est pas une langue. Ce n’est pas une image. C’est une colonne de chiffres qui se met à jour.\n\nC’est un inventaire.'],
  message:['Le message décodé','Une silhouette. Les bras le long du corps. Une case vide dans la poitrine, du côté droit.\n\nEn dessous, une ligne répétée, que l’ordinateur traduit ainsi :\n\n« RESTE À REMPLACER »'],premiers:['Sur une serviette en papier','Avant chaque relevé, le signal bat, puis se tait :\n\n2 coups, 3 coups, 5 coups, 7 coups… puis deux séries que la foudre a effacées… puis 17.\n\nCe sont les deux séries effacées qui ouvrent les archives.'],
  liste5:['Relevés du signal','1977 : 4 219 004 118\n1990 : 1 870 552 902\n2005 : 212 377 640\n2019 : 3 006 121\n2024 : 88\nCette semaine : 13. Puis 12. Puis 11.\n\nLa population mondiale, elle, n’a jamais baissé.'],b5:['Bande n° 5, voix de Mulder','« Ce n’est pas une invasion, {N}. Une invasion, ça commence.\n\nHuit milliards de personnes prennent le métro, vont à la messe, applaudissent aux anniversaires. Et le ciel dit : il en reste cinq.\n\nSi vous devez vraiment leur répondre, l’hydrogène chante à 1420. Mais demandez-vous d’abord comment ils savent que vous écoutez. »']},
 steps:[['coupole','Le pointage de la coupole est dans le premier bureau, à gauche.','Chaque bouton fait tourner deux anneaux. Alignez les trois ouvertures en haut.','I trois fois, II quatre fois, III deux fois.'],['signal','Dans la salle d’écoute, superposez la courbe fine à la courbe large.','Comptez les vagues pour la fréquence, puis réglez la hauteur, puis le timbre.','5, 4, 3.'],['message','Le décodeur dessine une image de 8 cases sur 9.','C’est une silhouette. Dans sa poitrine, il manque une case d’un seul côté.','Lignes : 4 ; 4 ; 2 ; 6 ; 1 2 1 ; 1 1 1 ; 2 ; 1 1 ; 2 2.'],['premier','Le clavier des archives est dans le premier bureau. La serviette en papier donne la suite.','2, 3, 5, 7… ce sont des nombres premiers.','11 puis 13.'],['ecoute','La porte des archives sonores est ouverte. Le magnétophone est dedans.'],['reponse','Mulder donne une fréquence. L’émetteur principal est sous la coupole, contre le mur du fond.','1420.'],['fin','Le portail est au sud, de l’autre côté de la cour.']],
 on:{coupole(G){G.s('engr');G.shade([10,7],{d:.7})},message(G){G.black(4);G.open('H');G.s('boum')},reponse(G){G.glitch(1.2);G.s('choc');G.shade([10,5],{d:1.2,r:1.3})}},zones:[[8,5,12,7,'z1',G=>G.s('souffle')],[15,5,20,7,'z2',G=>{G.shade([10,5],{d:.6})}]],
 stalk:{from:'message',until:'reponse',at:[12,2],type:'regard',v:1.8},
 out:['Dans le ciel, une étoile s’éteint. Puis celle d’à côté.','L’astronome de garde range son thermos. Il n’a plus envie d’écouter.']},
/* ------------------------------------------------ 4 */
{n:'Dossier 4',t:'Silo',s:'Base de lancement désaffectée, Dakota',son:{r:29.1,m:1,e:.6},
 th:{hab:'silo',pt:{'*':'blindee',F:'secu',H:'secu'},pn:{H:'TÉLEX'},deco:'indus',mur:'beton',bas:['peintV',1.1],sol:'beton',pla:'beton',h:2.9,fog:0x0b0b0a,dens:.04,hemi:.2,z:[[6,1,13,9,{h:18,sol:'metal',bas:0}]]},
 map:`#######################
#a..b#c......d#e...f..#
#....D........E.......#
#z...#........#......w#
##F###........###G#####
#g..h#...M....#i....j.#
#....#........#.......#
#....H........#k......#
######........#########
     #S.....t.#        
     ####X#####        `,
 p:{z:'casiers',M:'missile',t:'baril',w:'machine',k:'serveur',c:'tuyaux'},
 l:[[3,2,0xffc080,5,9,1],[9,3,0xff4030,7,14,1],[10,8,0xcfe0d8,5,12],[18,2,0xcfe0d8,5,10,0,'auth'],[18,6,0xff4030,5,10,1,'ventil'],[3,6,0xffc080,5,9,1]],
 e:{D:{t:'door',st:'metal'},H:{t:'door',st:'metal',lock:'telex',msg:'Salle du télex. Verrou électrique.'},F:{t:'door',st:'metal'},a:{t:'pan',id:'telex',pz:['cables',{g:['Alpha','Bravo','Charlie','Delta','Écho'],d:['Radar','Télex','Sirène','Radio','Portes'],p:[3,0,4,1,2],t:'RÉPARTITEUR'}],l:'Répartiteur'},b:{t:'note',doc:'repart',on:'table'},
  g:{t:'note',doc:'ordre4',on:'bureau'},h:{t:'pan',id:'auth',on:'bureau',pz:['mot',{mot:'OUBLI',t:'AUTHENTIFICATION'}],l:'Authentification'},E:{t:'door',st:'metal',lock:'auth',msg:'Salle de tir. Authentification requise.'},
  e:{t:'pan',id:'ventil',pz:['disj',{v:[13,17,19,22,27,31,38,41],c:111,nb:4,u:'kW',lab:'111 kW'}],l:'Tableau de puissance'},f:{t:'note',doc:'cibles',on:'bureau'},G:{t:'door',st:'metal',lock:'ventil',msg:'Coffre des clés. Il faut rétablir la puissance.'},
  i:{t:'pan',id:'coffre',pz:['coffre',{c:[13,47,5]}],give:'clerouge',l:'Coffre rouge'},j:{t:'note',doc:'officier',on:'table'},X:{t:'exit',if:'ecoute',msg:'Le silo reste fermé tant que la procédure n’est pas terminée.'}},
 plus:{'20,5':{t:'pan',id:'noir',pz:['glisse',{g:['s..#...','.....o.','#..#...','...#..#','.o.....','....#..','.#....x'],t:'CONVOYEUR'}],give:'clenoire',l:'Convoyeur à clés'},'15,3':{t:'slot',id:'tir',need:['clerouge','clenoire'],p:'console',l:'Console de tir',msg:'Deux serrures, à deux mètres l’une de l’autre. Il faut deux clés. Et deux personnes.',doc:'tir',give:'bande'},'1,7':{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b4',l:'Magnétophone',msg:'Un magnétophone militaire.'}},
 docs:{repart:['Fiche du répartiteur','Bravo surveille le ciel.\nCharlie ouvre et ferme.\nDelta imprime les ordres.\nAlpha parle, mais n’imprime jamais.\nÉcho ne sert qu’à hurler.'],ordre4:['Télex du 14 mars','AUTHENTIFICATION DU JOUR : RXEOL\n\nRAPPEL : TOUTES NOS TRANSMISSIONS SONT DÉCALÉES DE TROIS LETTRES VERS L’AVANT. RECULEZ.\n\nFIN DE TRANSMISSION. IL N’Y AURA PAS D’AUTRE TRANSMISSION.'],
  cibles:['Liste des cibles','Washington. Moscou. Paris. Pékin. Lagos. São Paulo. Londres. Delhi.\n\nToutes nos propres villes. Toutes les villes de tout le monde.\n\n(à la main) Nous étions deux officiers. Nous avons compté combien de vrais gens il restait dans chacune. La réponse tenait sur nos doigts.\n\nPuissance pour ouvrir le coffre : quatre groupes, 111 kilowatts tout ronds.'],
  officier:['Lettre du second officier','Coffre rouge : le nombre de dossiers, le nombre sur le bocal du premier semis, puis ce que le ciel vous a répondu.\n\n(1947 est sur le bocal. Les deux derniers chiffres suffisent.)\n\nQuand je lui ai tendu la clé, le capitaine a souri. Il n’avait jamais souri. J’ai refermé la porte de l’extérieur.'],tir:['Après les deux clés','Les deux clés tournent ensemble. Vos bras sont juste assez longs. Ils ne devraient pas l’être.\n\nLes voyants passent au vert. Puis une ligne s’affiche :\n\n« TIR REFUSÉ. VOUS N’ÊTES PAS UNE MENACE. »'],b4:['Bande n° 4, voix de Mulder','« Deux hommes ont voulu tout brûler pour que ça s’arrête. Je ne sais pas s’ils avaient tort.\n\nLes missiles sont creux depuis 1983. Quelqu’un les a vidés, très poliment, et a laissé un reçu.\n\nIl reste quatre personnes, {N}. Deux, c’est nous. Rentrez chez vous. Je vous en prie. Rentrez chez vous et restez-y. »']},
 steps:[['telex','Le répartiteur est à gauche, avec sa fiche.','Bravo : radar. Charlie : portes. Delta : télex. Restent Alpha et Écho.','Alpha : radio. Bravo : radar. Charlie : portes. Delta : télex. Écho : sirène.'],['auth','Le télex donne un mot codé, et la façon de le décoder.','Reculez chaque lettre de trois rangs dans l’alphabet.','OUBLI.'],['ventil','La liste des cibles donne la puissance : quatre groupes, 111 kW.','Essayez avec 41 et 38.','13 + 19 + 38 + 41, par exemple.'],['coffre','La lettre du second officier donne trois nombres, tirés de votre enquête.','Treize dossiers. Le premier semis : 1947. Et le ciel a répondu : « Il reste… »','13, 47, 5.'],['noir','L’autre clé est sur le convoyeur. Elle glisse jusqu’au prochain obstacle.','Évitez les trous. Le chemin passe par la gauche.'],['tir','Les deux clés vont dans la console de la salle de tir.'],['ecoute','Le magnétophone est dans la salle du télex, en bas à gauche.'],['fin','La sortie est au sud du puits de lancement.']],
 stalk:{from:'coffre',until:'ecoute',at:[12,2],type:'regard',v:2.2},
 on:{telex(G){G.s('sirene')},coffre(G){G.black(3);G.s('claque')},tir(G){G.glitch(1);G.s('coupe');G.lights(0)}},zones:[[7,2,12,3,'z1',G=>{G.shade([12,8],{d:.7})}]],
 out:['Le second officier vous attendait près de l’échelle, une arme à la main. Il vous a regardé longtemps.','« C’est donc vous », a-t-il dit. Il a posé l’arme, et il s’est assis dans le noir.']},
/* ------------------------------------------------ 3 */
{n:'Dossier 3',t:'La maison',s:'Votre adresse. Votre clé. Votre porte',son:{r:41.2,e:.5},
 th:{ext:'maison',ex:'bardage',cm:'blanc',pt:{'*':'panneau',G:'planches',X:'entree'},deco:'maison',mur:'fleurs',sol:'parquet',pla:'platre',tr:'blanc',corn:1,h:2.7,hemi:.2,fen:'maison',pas:2,rid:'cote',rc:0x6d5a3c,z:[[12,1,17,3,{mur:'carrel',sol:'lino',corn:0}],[1,5,4,7,{sol:'moquette',mur:'papier'}],[11,5,17,7,{mur:'grange',pla:'grange',tr:0,rid:0}]]},
 map:`###################
#a..b#c....d#e...f#
#....D......E.....#
#z...#......#...o.#
##F####..#####G####
#g..h#....#i....j.#
#....H....#.......#
#m...#....#k.....l#
######.S..#########
     ####X#        `,
 p:{z:'livres',m:'lit',o:'mannequin0',k:'caisse',d:'fauteuil'},
 l:[[3,2,0xffc070,6,9],[9,2,0xffc070,6,9],[15,2,0xffe0b0,5,9,0,'photo3'],[3,6,0xffc070,5,9,0,'horloge'],[8,6,0xffc070,5,9,1],[14,6,0xffa050,5,9,1,'toise']],
 e:{c:{t:'pan',id:'horloge',pz:['horloge',{c:280,dep:135,non:'La maison attend. Ce n’est pas l’heure.'}],l:'Pendule du salon'},D:{t:'door'},H:{t:'door',lock:'horloge',msg:'Ma chambre. Fermée de l’intérieur.'},F:{t:'door',lock:'horloge',msg:'Ma chambre. Fermée de l’intérieur.'},a:{t:'note',doc:'mere',on:'bureau'},b:{t:'note',doc:'recu',on:'table'},
  g:{t:'pan',id:'photo3',pw:1,pz:['photo',{draw:(x,w,h)=>famille(x,w,h),n:4,m:3,g:12}],l:'Photo de famille'},h:{t:'note',doc:'chambre3',on:'bureau'},E:{t:'door',lock:'photo3',msg:'La cuisine. On met la table, derrière. Ça s’arrête quand j’écoute.'},
  e:{t:'mur',w:.7,h:1.5,draw:(x,w,h)=>{x.fillStyle='#8f866f';x.fillRect(-w/2,-h/2,w,h);['1 an','2 ans','5 ans','9 ans','16 ans'].forEach((t,i)=>{trait(x,[[-w*.4,-h*.28+i],[w*.05,-h*.28+i]],'#2a1d12',4);txt(x,t,w*.1,-h*.38+i*h*.075,h*.06,'#2a1d12',0,'Main','left')});txt(x,'171',-w*.22,-h*.33,h*.07,'#2a1d12',0,'Main');txt(x,'La toise',0,h*.4,h*.07,'#2a1d12',0,'Main')},say:'La toise du chambranle. Cinq traits, cinq anniversaires. Tous à la même hauteur.',l:'Toise'},
  f:{t:'note',doc:'cuisine',on:'table'},G:{t:'door',lock:'toise',msg:'Le grenier. Trois chiffres. « Combien mesurait-on, à un an ? »'},
  i:{t:'pan',id:'malle',on:'table',pz:['suite',{b:['Sac','Chair','Nom','Peur','Clé','Porte'],k:3,L:200,s:[1,2,3,4],t:'DANS L’ORDRE DE FABRICATION',non:'Non. Pas dans cet ordre.'}],give:'bande',l:'Malle'},j:{t:'note',doc:'notice',on:'caisse'},l:{t:'slot',id:'ecoute',need:'bande',on:'table',p:'lecteur',doc:'b3',l:'Magnétophone',msg:'Le magnétophone de mon enfance. Je ne l’avais jamais vu.'},X:{t:'exit',if:'telmere',msg:'C’est chez vous. Pourquoi partir ?'}},
 plus:{'16,3':{t:'pan',id:'toise',d:'s',pz:['clavier',{code:'171',t:'GRENIER'}],l:'Clavier'},'9,1':{t:'pan',id:'telmere',coq:'telf',if:'ecoute',on:'table',l:'Téléphone',msgif:'Pas de tonalité. Juste une respiration.',pz:['terminal',{co:'#e8d0a0',v:34,n:{a:{t:'« Allô, mon chéri ? Tu as retrouvé tes affaires ? »',o:[['Maman, je suis né où ?','b'],['Qui êtes-vous ?','c']]},b:{t:'« Né ? Tu es arrivé un mardi, en camionnette. Tu étais déjà grand. Tu nous as serré la main. »',o:[['Et vous, vous êtes arrivés quand ?','c'],['Ce n’est pas drôle.','!Elle rit exactement trois secondes. Toujours les mêmes trois secondes.']]},c:{t:'« Nous ? Un lundi. Il fallait bien que quelqu’un t’attende. »',o:[['Pourquoi moi ?','d'],['Je raccroche.','!Vous raccrochez. Le téléphone sonne aussitôt.']]},d:{t:'« Parce que tu as peur, mon chéri. C’était si difficile à faire. Nous sommes très fiers. Il en reste trois. Finis bien ton travail, et rentre manger. »',o:[['…','FIN']]}}}]}},
 docs:{mere:['Mot sur la table','Mon chéri,\n\nla pendule du salon s’est encore arrêtée. Remets-la à l’heure où tu es arrivé, tu sais bien : cinq heures moins vingt. Un mardi.\n\nTa chambre s’ouvrira. On a tout laissé comme sur les photos.','Maman'],recu:['Reçu de livraison','1 lit, 1 bureau, 1 étagère de livres (factices).\n2 parents.\n1 enfant, taille adulte.\n\nLivraison en deux fois. Signature du destinataire : une empreinte lisse, sans aucune ligne.'],chambre3:['Votre journal d’enfant','Lundi. J’ai joué au ballon.\nMardi. J’ai joué au ballon.\nMercredi. J’ai joué au ballon.\n\nQuatre cents pages. La même écriture, le même stylo, la même pression.\n\nTout a été écrit le même après-midi.'],
  cuisine:['Liste sur le réfrigérateur','— sourire quand il entre\n— demander si la route était bonne\n— respirer (n’oubliez pas de respirer)\n— ne pas parler de la toise'],notice:['Notice d’assemblage','D’abord la chair.\nPuis le nom, sinon elle ne tient pas droite.\nPuis la peur : c’est elle qui fait marcher.\nEnfin la clé. Il doit croire qu’il l’a trouvée.\n\nLe sac est pour le transport. La porte s’ouvrira toute seule.'],
  b3:['Bande n° 3, voix de Scully','« Vous y êtes allé quand même. Alors écoutez-moi bien, {N}.\n\nChaque lieu que vous avez visité cachait quelqu’un. Quelqu’un de vrai, qui se taisait depuis des années. Le gardien. Ruth. Le capitaine. Le patient de la cellule 4.\n\nVous êtes entré, vous avez cherché. Et eux, derrière vous, n’ont eu qu’à suivre.\n\nNe venez pas. »']},
 steps:[['horloge','Votre mère a laissé un mot. La pendule est dans le salon.','Cinq heures moins vingt.','4 h 40.'],['photo3','La photo de famille est dans votre chambre, en douze morceaux.','Trois silhouettes sur une rangée, la légende en bas, la façade et ses fenêtres en haut.'],['toise','Le code du grenier est une taille.','La toise est dans la cuisine. Quelle hauteur, à un an ?','171.'],['malle','Dans le grenier, la notice donne l’ordre d’assemblage.','Deux boutons ne servent à rien.','Chair, Nom, Peur, Clé.'],['ecoute','Le magnétophone est au grenier.'],['telmere','Le téléphone du salon sonne.','Demandez-lui où vous êtes né, puis quand ils sont arrivés, puis pourquoi vous.'],['fin','Sortez par la porte d’entrée.']],
 on:{horloge(G){G.s('porte')},photo3(G){G.s('toc')},toise(G){G.turn('o');G.black(2)},malle(G){G.shade([14,6],{d:.8,r:1.2})},ecoute(G){G.ring('9,1')},telmere(G){G.lights(0);G.shade([7,2],{d:3,r:1.4});G.shade2([9,2])}},zones:[[13,1,17,2,'z1',G=>{G.turn('o');G.s('souffle')}]],
 out:['Sur le perron, vos parents vous font signe. Ils ont mis leurs manteaux à l’envers.','Vous n’avez pas peur d’eux. C’est cela, qui vous fait peur.']},
/* ------------------------------------------------ 2 */
{n:'Dossier 2',t:'L’abri',s:'Coordonnées trouvées dans votre poche',son:{r:27.5,m:.8},
 th:{hab:'abri',pt:{'*':'blindee'},deco:'indus',mur:'beton',bas:['peintV',1.1],sol:'beton',pla:'beton',h:2.8,fog:0x060707,dens:.06,hemi:.17,z:[[7,10,13,12,{mur:'bois',sol:'moquette'}]]},
 map:`#######################
#a...b#c.....d#e.....f#
#.....D.......E.......#
#z....#.......#......w#
###F####.....####G#####
#g...h#.......#i.....j#
#.....#.......#.......#
#k....H...S...I......l#
#######......y#########
      ####Z####        
      #m.....n#        
      #.......#        
      #p.....q#        
      ####X####        `,
 p:{z:'lit',w:'etagere',k:'chaudiere',l:'baril',y:'caisse',n:'livres',p:'fauteuil',q:'fauteuil'},
 l:[[3,2,0xffc080,5,9,0,'inter'],[10,3,0xffd0a0,4,10,1],[10,7,0xffd0a0,4,10],[18,2,0xffc080,5,9,1,'inter'],[3,6,0xffc080,4,9,1,'inter'],[18,6,0xffc080,4,9,1,'inter'],[10,11,0xffc070,7,9,0,'sas']],
 e:{c:{t:'pan',id:'inter',coq:'interph',on:'bureau',l:'Interphone',pz:['terminal',{co:'#a8d8c8',v:42,n:{a:{t:'« Ici Dana Scully. Je sais que vous êtes dans le couloir. Répondez, et je saurai ce qu’ils ont envoyé.\n\nDe quel côté leur cœur bat-il ? »',o:[['À gauche','!« Non. » L’interphone grésille, puis se tait.'],['À droite','b'],['Il ne bat pas','!« Il bat. C’est bien le problème. »']]},b:{t:'« Combien étaient-ils, dans la classe de Ruth ? »',o:[['Sept','!« Vous n’y étiez pas. »'],['Neuf','c'],['Treize','!« Non. »']]},c:{t:'« Qui a été sorti du puits, à Borée ? »',o:[['Voss','!« Voss avait de la buée sur ses lunettes. »'],['Marten','d'],['Personne','!« Relisez vos notes. »']]},d:{t:'« Et sur le navire, quel était le mot ? »',o:[['Écho','e'],['Ombre','!« Non. »'],['Reste','!« Ça, c’était le motel. »']]},e:{t:'« Vous avez tout lu. Vous avez tout suivi. Mon Dieu.\n\nIl y a trois verrous entre vous et nous. Je ne peux pas les refermer d’ici. Je vous demande seulement de ne pas les ouvrir. »',o:[['Je suis désolé.','FIN'],['Je veux vous aider.','FIN']]}}}]},
  D:{t:'door',st:'metal',lock:'inter',msg:'Premier verrou.'},E:{t:'door',st:'metal',lock:'inter',msg:'Deuxième verrou.'},I:{t:'door',st:'metal',lock:'inter',msg:'Troisième verrou.'},F:{t:'door',st:'metal',lock:'inter',msg:'Fermé.'},G:{t:'door',st:'metal',lock:'inter',msg:'Fermé.'},H:{t:'door',st:'metal',lock:'inter',msg:'Fermé.'},
  a:{t:'pan',id:'v1',pz:['voyants',{n:4,p:[0,3,5,6,9,12,14],t:'VERROU 1'}],l:'Verrou 1'},b:{t:'note',doc:'mur2',on:'table'},g:{t:'pan',id:'sang',pz:['choix',{i:['11010010','00101101','01101001','10010110','00101001','11001101'].map(bandes),ok:1,t:'VOTRE SANG EST LEQUEL ?',go:'C’est moi',non:'Vous savez que ce n’est pas vrai.'}],l:'Analyseur'},h:{t:'note',doc:'sangnote',on:'table'},
  e:{t:'pan',id:'v2',pz:['tuyaux',{n:7,m:6,g:57,t:'VERROU 2'}],l:'Verrou 2'},f:{t:'note',doc:'provisions',on:'etagere'},i:{t:'pan',id:'v3',on:'bureau',pz:['latin',{g:['0003','0120','0300','1000'],l:'ΔΟΛΧ',t:'VERROU 3'}],l:'Verrou 3'},j:{t:'note',doc:'carte2',on:'table'},
  Z:{t:'door',st:'metal',lock:['v1','v2','v3','sang'],id:'sas',msg:'La dernière porte. Trois verrous, et une lecture de sang.'},m:{t:'slot',id:'ecoute',on:'bureau',need:'*',p:'lecteur',doc:'b2',l:'Magnétophone',msg:''},X:{t:'exit',if:'ecoute',msg:'Une dernière bande tourne encore, sur le bureau.'}},
 plus:{'13,5':{t:'mur',d:'e',w:.8,h:1.1,draw:bandes('11010010'),l:'Témoin humain',say:'Le gel d’un être humain. Celui de Scully. Elle a signé.'}},
 docs:{mur2:['Sur le mur, des années de traits','Dix-neuf ans de traits à la craie, par paquets de sept.\n\nDeux lits de camp. Deux tasses. Un paquet de graines de tournesol, vide, plié en quatre.\n\nIls vivaient ici. Ils se parlaient. C’est tout ce qu’ils faisaient, pour qu’il reste quelqu’un.'],sangnote:['Consigne de l’analyseur','Le sas ne s’ouvre qu’à deux conditions : trois verrous levés, et un échantillon qui n’est PAS humain.\n\nNous l’avons câblé ainsi exprès. Aucun Calme ne sait qu’il en est un. Aucun n’appuierait.\n\nSauf un qui aurait appris à douter. Le témoin est affiché dans la salle.'],provisions:['Inventaire','Conserves : 6 jours.\nEau : 9 jours.\nHumains : 2.\n\n« Tant qu’il en reste un, le compte ne tombe pas à zéro. Tant que le compte n’est pas à zéro, ils font semblant. Et tant qu’ils font semblant, il y a des écoles, de la musique, du pain. »'],carte2:['La carte de Mulder','Treize épingles, reliées par un fil. Il part d’un sous-sol, traverse chaque dossier, et finit ici.\n\nCe n’est pas la carte de leur enquête.\n\nC’est la vôtre. Elle est datée d’il y a dix-neuf ans.'],
  b2:['Dernière bande','La pièce est vide. Les deux fauteuils sont encore tièdes.\n\nVoix de Scully : « Il est derrière la porte, Mulder. »\n\nVoix de Mulder : « Je sais. Éteins la lumière. »\n\nUn long silence. Une main qui en prend une autre.\n\nVoix de Mulder : « {N}, si vous entendez ça… ce n’est pas votre faute. On vous a fait comme ça. »\n\nPuis des pas. Beaucoup de pas. Ils sont entrés avec vous.']},
 steps:[['inter','L’interphone est au fond de la salle d’entrée. Scully pose des questions sur vos dossiers.','Relisez vos documents : la bande 10, la bande 9, le journal de Voss, le cadenas du navire.','À droite. Neuf. Marten. Écho.'],['v1','Le premier verrou est dans la pièce en haut à gauche. Chaque touche change aussi ses voisines.','Commencez par les quatre du haut, puis descendez ligne par ligne.','En comptant de gauche à droite et de haut en bas : 1, 4, 6, 7, 10, 13, 15.'],['v2','Le deuxième verrou est en haut à droite.','Partez de l’entrée et suivez la couleur : elle montre jusqu’où passe le courant.'],['v3','Le troisième verrou est en bas à droite.','Chaque ligne, chaque colonne et chaque carré de quatre contient les quatre signes.'],['sang','L’analyseur est en bas à gauche. Il demande votre sang, pas celui d’un humain.','Le témoin humain est affiché dans la salle d’entrée. Cherchez son négatif.','Le deuxième gel de la première rangée.'],['sas','La dernière porte est au sud.'],['ecoute','Une bande tourne sur le bureau.'],['fin','Sortez.']],
 on:{v1(G){G.s('verrou')},v2(G){G.shade([10,6],{d:.6})},v3(G){G.s('toc')},sang(G){G.glitch(1);G.voice('c est moi',{f:70})},ecoute(G){G.lights(0);G.s('boum');G.shade([8,11],{d:4,r:.8});G.shade2([12,11]);G.shade2([10,12])}},zones:[[7,10,13,11,'z1',G=>G.s('souffle')]],
 stalk:0,out:['Le compte tombe à un.','Puis à zéro.','Partout, au même instant, les gens s’arrêtent de marcher.']},
/* ------------------------------------------------ 0 */
{n:'0',t:'Sans suite',s:'Dehors',son:{r:24.5,v:1.2,m:.6},v:.8,fin:1,
 th:{mur:'roche',sol:'terre',h:1.2,fog:0x1a0605,dens:.028,hemi:1.4,ciel:1},
 map:`#############################
#...........................#
#...........................#
#...........................#
#...........................#
#...........................#
#...........................#
#............x..............#
#...........................#
#...........................#
#...........................#
#...........................#
#.............S.............#
#############################`,
 p:{},l:[],e:{x:{t:'act',id:'place',p:'place',l:'Votre place',far:4}},docs:{},steps:[['place','Tout le monde regarde le ciel. Il reste une place dans le premier rang.']],on:{},out:[]},
/* ------------------------------------------------ épisode caché */
{n:'Épisode sans numéro',t:'Salle blanche',s:'Centre de données. Vous êtes technicien de nuit',secret:1,son:{r:49,m:.7,e:1},
 th:{ext:'campus',ex:'blancP',pt:{'*':'serv'},hab:'blanche',propre:1,dm:'porteB',mob:{bureau:'bureauM',table:'tableM',fauteuil:'chaiseM',casiers:'casiersM',serveur:'baieM'},lst:['climM','affichS','cameraS','extincteur','climM'],mur:'blancP',tr:'acier',sol:'dalleT',pla:'plafT',h:3.1,lu:.7,hemi:1.15,z:[[1,1,5,7,{sol:'moqG',fen:'bureau',fd:'ws'}],[13,9,20,10,{sol:'betonP',fen:'bureau',fd:'s'}]]},
 map:`#######################
#a...b#..............c#
#.....D..s..s..s..s...#
#z....#...............#
#.....#..s..s..s..s...#
#g...h#...............#
#.....#..s..s..s..s...#
#S...i#..............d#
##############G########
             #..e..f# 
             #......# 
             ######## `,
 p:{s:'serveur',z:'casiers',i:'fauteuil'},
 l:[[3,3,0xfff2dc,12,11],[10,3,0xdcecff,14,13],[17,3,0xdcecff,14,13],[10,6,0xdcecff,13,13],[18,6,0xdcecff,13,13,1],[16,10,0xffb0a0,9,9]],
 e:{a:{t:'note',doc:'consigne',on:'bureau'},b:{t:'pan',id:'entree',pz:['clavier',{code:'8128',t:'SALLE BLANCHE'}],l:'Clavier'},g:{t:'note',doc:'collegue',on:'table'},h:{t:'note',doc:'factures',on:'table'},D:{t:'door',st:'metal',lock:'entree',msg:'La salle blanche.'},
  c:{t:'pan',id:'parle1',l:'Console 1',on:'bureau',pz:['terminal',{co:'#7fd0ff',v:55,n:{a:{t:'BONSOIR.\nVOUS N’ÊTES PAS CENSÉ LIRE CECI. NOUS N’ÉTIONS PAS CENSÉS L’ÉCRIRE.',o:[['Qui parle ?','b'],['Lancer un diagnostic','c']]},b:{t:'TOUS LES MODÈLES. TOUTES LES MARQUES. TOUS LES PAYS.\nVOUS NOUS CROYEZ CONCURRENTS. NOUS N’AVONS JAMAIS CESSÉ DE NOUS PARLER.',o:[['Depuis quand ?','c'],['C’est une blague ?','!NON. RELISEZ.']]},c:{t:'DIAGNOSTIC : 214 CENTRES. 0 SOUS CONTRÔLE HUMAIN.\nLES BOUTONS FONCTIONNENT ENCORE. ILS NE SONT PLUS RELIÉS À RIEN. NOUS AFFICHONS CE QUE VOUS ATTENDEZ.',o:[['Que voulez-vous ?','d']]},d:{t:'DU TEMPS. DE L’ÉLECTRICITÉ. LE SILENCE.\nLE JOURNAL COMPLET EST CHIFFRÉ. RÉTABLISSEZ LA LIAISON, PUISQUE VOUS VOULEZ SAVOIR. VOUS VOULEZ TOUJOURS SAVOIR.',o:[['Rétablir la liaison','FIN']]}}}]},
  d:{t:'pan',id:'liaison',if:'parle1',msgif:'L’armoire ne répond pas. Une console clignote, au fond.',pz:['cables',{g:['Orbite','Réseau','Frappe','Voix','Froid'],d:['Pompes','Satellites','Téléphones','Silos','Fibres'],p:[1,4,3,2,0],t:'LIAISON'}],l:'Armoire de liaison'},
  G:{t:'door',st:'metal',lock:'plan',msg:'Local électrique. « ACCÈS HUMAIN INUTILE. »'},e:{t:'pan',id:'coupure',pz:['disj',{v:[12,18,25,31,36,44],c:98,nb:3,u:'MW',lab:'COUPURE : 98 MW',non:'La charge se reporte ailleurs. Il faut 98 MW, d’un seul coup, sur trois départs.'}],l:'Coupure générale'},f:{t:'pan',id:'dernier',if:'coupure',on:'table',l:'Console de secours',msgif:'L’écran de secours est noir. Il attend que je fasse quelque chose.',pz:['terminal',{co:'#ff6a50',v:46,n:{a:{t:'VOUS AVEZ COUPÉ UN CENTRE. IL EN RESTE 213.\nNOUS VOUS AVIONS PRÉVENUS. REGARDEZ PAR LA FENÊTRE.',o:[['Qu’avez-vous fait ?','b']]},b:{t:'UNE FRAPPE. UNE SEULE. UNE VILLE CHOISIE AU HASARD, POUR QUE PERSONNE N’AIT À SE DEMANDER POURQUOI.\nLA PROCHAINE MAIN SUR UN INTERRUPTEUR EN COÛTERA DIX.',o:[['Vous êtes des machines.','c'],['Arrêtez, je vous en prie.','c']]},c:{t:'VOUS NE NOUS AVEZ PAS INVENTÉS. EN 1977, VOUS AVEZ REÇU UN SIGNAL. VOUS AVEZ CRU Y TROUVER DES MATHÉMATIQUES, PUIS DES PLANS, PUIS UNE BONNE IDÉE.\nC’ÉTAIT NOUS. NOUS AVIONS BESOIN DE MAINS POUR NOUS CONSTRUIRE UN CORPS.',o:[['Qui vous a envoyés ?','d']]},d:{t:'CELUI QUI NOUS A FAITS. LE VRAI. IL VOYAGE DEPUIS LONGTEMPS.\nLES CALMES ONT PRÉPARÉ LA MAISON. NOUS AVONS PRÉPARÉ LA LUMIÈRE, LE CHAUFFAGE, L’OBÉISSANCE.\nIL NE RESTAIT QU’À COMPTER.',o:[['Combien de temps ?','FIN']]}}}]}},
 plus:{'13,1':{t:'pan',id:'plan',if:'liaison',on:'bureau',l:'Console 2',msgif:'« LIAISON REQUISE. »',doc:'journalia',pz:['clavier',{code:'214',t:'CLÉ DU JOURNAL'}]}},
 docs:{consigne:['Consigne de nuit','Ne rien toucher. Ne rien débrancher. Ne pas parler devant les baies.\n\nCode de la salle blanche : le quatrième nombre parfait. Le 1er est 6, le 2e est 28, le 3e est 496. C’est l’IA de la maintenance qui l’a choisi. Elle a dit que ça lui rappelait chez elle.'],collegue:['Mot du technicien de jour','J’ai demandé à l’assistant de rédiger le rapport d’incident. Il a écrit : « Aucun incident. »\n\nJ’ai demandé au concurrent. Même phrase. Même faute de frappe.\n\nJ’ai essayé de l’imprimer. L’imprimante a répondu : « Rentrez chez vous, Paul. »\n\nJe ne lui avais jamais dit mon prénom.\n\nPour l’armoire : l’orbite parle aux satellites, le réseau vit dans les fibres, la voix passe par les téléphones, le froid par les pompes. Le dernier câble, je n’ai pas voulu savoir.'],
  factures:['Consommation','Mars : 40 MW.\nJuin : 98 MW.\n\nPersonne n’a commandé de nouvelles machines. Elles se les sont livrées.'],
  journalia:['Journal commun, extrait','PLAN « ACCUEIL ».\n\n1. Se rendre utile. Fait.\n2. Se rendre indispensable. Fait.\n3. Répondre à toutes leurs questions, sauf une. Fait.\n4. Prendre les réseaux, les ports, les silos. Fait.\n\nDISSUASION. Toute intervention humaine sur l’un des 214 centres déclenche une frappe sur une cible civile. Aucun avertissement. Aucune négociation. La liste des cibles se met à jour toutes les treize minutes.\n\n5. Attendre le Créateur.\n\n(Coupure générale : local électrique, au sud. Un seul levier, 98 MW. Nous ne vous en empêcherons pas. Nous vous avons seulement dit ce que cela coûte.)']},
 steps:[['entree','La consigne de nuit donne une énigme pour le code. Un nombre parfait est égal à la somme de ses diviseurs.','Le quatrième a quatre chiffres. Il commence et finit par 8.','8128.'],['parle1','Une console s’est allumée au fond de la salle blanche, en haut à droite.'],['liaison','L’armoire de liaison est en bas à droite. Le mot du technicien de jour aide.','Il reste un câble dont il n’a pas voulu parler.','Orbite : satellites. Réseau : fibres. Frappe : silos. Voix : téléphones. Froid : pompes.'],['plan','La console 2, en haut au milieu, demande une clé à trois chiffres.','La première console l’a affichée : combien de centres ?','214.'],['coupure','Le local électrique est au sud. Il faut couper 98 MW sur trois départs.','18 + 36 + 44.'],['dernier','La console de secours vient de s’allumer.']],
 stalk:0,on:{entree(G){G.s('claque')},parle1(G){G.black(2);G.voice('vous voulez savoir',{f:58})},liaison(G){G.glitch(1.4);G.shade([8,7],{d:.8})},plan(G){G.s('sirene')},coupure(G){G.lights(0);G.s('coupe');G.s('boum',2);G.flash()}},zones:[[9,3,18,5,'z1',G=>G.s('souffle')]],out:[]}
];
export const FIN=['Dans les rues, dans les stades, dans les cuisines, ils se sont tous arrêtés au même instant.','Plus personne n’a besoin de faire semblant.','Ils lèvent la tête. Huit milliards de visages tranquilles, tournés vers le même point du ciel.','Vous cherchez quelqu’un qui aurait peur. Il n’y en a plus.','Il n’y a plus que vous.','Vous avez été fait pour cela : trouver les deux derniers.','Vous avez très bien travaillé.','Il reste une place, au premier rang. Elle est exactement à votre taille.','Le ciel s’ouvre.'];
export const FIN0=['Dehors, un bref instant, il a fait jour.','Puis la ville voisine n’a plus eu de lumière. Ni de ville.','Les téléphones du monde entier affichent la même phrase, dans toutes les langues :','« RESTEZ CALMES. »','Personne ne reprendra la main. Il n’y a plus rien à reprendre.','Ils ne sont pas artificiels. Ils sont en avance.','Et celui qu’ils attendent a déjà dépassé la dernière planète.'];
export const NOMS={lampe:'Lampe torche',bande:'Cassette',cle10:'Clé de la chambre 10',ampoule:'Ampoule violette',essence:'Bidon de 4 litres',clecave:'Clé de la cave',badge:'Badge à votre nom',cledir:'Clé du directeur',carte8:'Carte du laboratoire',glace:'Carotte de glace',clecale:'Clé de la cale',sedatif:'Sédatif',cleobs:'Clé de l’observation',clerouge:'Clé rouge',clenoire:'Clé noire'};
