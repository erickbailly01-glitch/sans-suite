// Ce que l'agent dit quand il a peur, et ce qu'il se demande sur lui-même
import {VOIX,QUI} from './enq.js?v=30';
QUI.Cm='Un Calme';
Object.assign(VOIX,{
 r_pas:['Quelqu’un court, dans la pièce d’à côté.','Ces pas… Ils ne viennent pas de moi.','Qui est là ? Répondez !'],
 r_rire:['On vient de rire. Il n’y a pourtant personne d’autre ici.','Ce rire est tout près. Je ne veux pas savoir d’où il vient.'],
 r_verre:['Du verre vient de se briser, juste à côté.','Quelque chose est tombé. Je n’ai pourtant rien touché.'],
 r_claque:['Une porte vient de claquer. Je ne suis pas seul.'],
 r_murmure:['Quelqu’un chuchote, tout près. Je crois que c’est de moi qu’on parle.'],
 r_pleure:['Quelqu’un pleure derrière ce mur. Ou bien c’est un piège.'],
 r_ongles:['On gratte derrière le mur. Ça se rapproche.'],
 r_grince:['Cette porte était fermée. J’en suis certain.'],
 r_vitre:['Il y avait quelqu’un derrière moi, dans la vitre !','Ce visage, dans la vitre… Ce n’était pas le mien.','J’ai vu quelqu’un ! Là, dans le reflet !'],
 r_miroir:['Dans le miroir, il y avait quelqu’un juste derrière moi !','Mon reflet n’a pas bougé en même temps que moi.'],
 r_calme:['Il était là, dans le reflet. Il me regardait, et il ne disait rien.']});
/* ce que l'agent se demande sur lui-même, les mains devant les yeux */
export const DOUTE={
 1:['g_uv',['Mes mains tremblent. C’est ridicule, je suis un agent du FBI.','Depuis que je suis descendu, j’ai l’impression que quelqu’un me regarde.']],
 2:['d_photos',['Et si ces photos n’étaient pas truquées ? Alors, qui est cet homme qui a mon visage ?','J’ai peur de la réponse. Je préfère continuer à chercher.']],
 3:['harlan',['La copie de Harlan n’avait pas peur. Elle ne tremblait pas, elle ne transpirait même pas.','Moi, je tremble. Donc je suis humain. C’est bien une preuve, non ?']],
 4:['autopsie',['Une copie n’a jamais peur. Scully l’a écrit. Et moi, regardez mes mains.','Tant que je tremble, je suis humain. Il faut que je m’accroche à cette idée.']],
 5:['d_photos9',['Les enfants n’ont pas peur de moi. Ils me sourient, comme si j’étais l’un des leurs.','Pourquoi est-ce qu’ils me reconnaissent tous ? Qu’est-ce que je suis, pour eux ?']],
 6:['fonte',['Ma main est entrée dans ce moule comme dans un gant. J’ai froid, et ce n’est pas à cause de la neige.','Si je suis sorti d’un moule, est-ce que ma peur a été fabriquée, elle aussi ?']],
 7:['telsat',['Quatre cents copies, et aucune ne tremble. Dans cette cale, je suis le seul à trembler.','Qu’est-ce qui ne va pas, chez moi ?']],
 8:['portrait',['Ils m’ont appris à avoir peur. Alors, même ma peur leur appartient ?','Non. Personne ne tremble comme ça sur commande. Ces mains sont à moi. Cette peur est à moi.']],
 9:['voix',['Et si j’étais l’un d’eux ? Rien que d’y penser, je n’arrive plus à respirer.','Mais eux, ils ne ressentent rien. Est-ce que ça existe, une copie qui a peur ?']],
 10:['refus',['La machine n’a compté qu’un seul humain dans ce silo. C’est Reyes. Ce n’est pas moi.','Je crois que je le savais déjà. Alors, pourquoi est-ce que je suis terrifié ?']],
 11:['telmere',['Je suis un Calme, et pourtant je n’ai jamais été calme. On a dû se tromper en me fabriquant.','Cette erreur, c’est tout ce que je possède. C’est elle qui a peur. C’est elle qui les a aimés.']],
 12:['sang',['J’entends des pas derrière moi. Ils marchent exactement au même rythme que les miens.','J’ai peur pour Mulder et Scully. J’ai peur de moi. Aucun autre Calme n’a jamais eu peur. Je suis le seul.']]};
/* quand un Calme l'attrape, il s'étonne de sa peur */
export const ETONNE=['Pourquoi est-ce que tu trembles ?','Tu as peur. Aucun de nous n’a peur.','Ton cœur bat trop vite. Le nôtre ne change jamais.','Tu es comme nous. Alors, pourquoi est-ce que tu cries ?','Arrête d’avoir peur. Ce n’est pas prévu.'];
