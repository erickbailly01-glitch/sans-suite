# X-File Héritage : À la recherche de la vérité

Enquête d'épouvante à la première personne, en 3D, seul, pour téléphone (portrait et paysage) et ordinateur.

Treize affaires classées, deux agents disparus, et quelqu'un qui compte. Douze dossiers, une fin, et un dossier sans numéro, qui raconte une tout autre histoire. Le jeu contient des sursauts et des cris.

Hommage non commercial d'un fan : les noms de Fox Mulder et Dana Scully appartiennent à leurs ayants droit. Aucune image, musique ou logo de la série n'est utilisé.

## Mettre en ligne

1. Settings > General > Change visibility > Public
2. Settings > Pages > Branch : `main`, dossier `/ (root)` > Save

## Fichiers

- `index.html` : page, boutons et fenêtres
- `js/engine.js` : rendu, marche, regard, lampe, poursuivant
- `js/audio.js` : bande sonore, entièrement générée
- `js/kit.js`, `js/world.js` : matières, objets, construction des lieux
- `js/lieux.js` : plein air, façades, fenêtres, ciel et paysages de chaque dossier
- `js/decor.js` : objets détaillés, bâtiments, silhouettes
- `js/enq.js` : indices, reconstitutions, rapports, pensées et dialogues
- `js/recit.js` : prologue, témoins, trajets, énigmes remplacées
- `js/refonte.js` : version 27, le déroulement propre à chaque dossier et tous les dialogues
- `js/presences.js` : ceux qui marchent (poursuivant, silhouettes, les neuf, les parents)
- `js/epreuves.js` : viseur, parabole, froid, naufrage, un-deux-trois, voix qui guide
- `js/temoin.js` : visages, vêtements, arme de service
- `js/cine.js` : décors des trajets
- `js/voix.js`, `audio/` : voix enregistrées et leur index
- `js/aff.js` : six affaires secondaires originales (pièces, déductions, choix) et le bureau d'Ada Lorne
- `js/gen.js` : générique original, dessiné et mis en musique par le code
- `js/puz.js` : mécanismes des énigmes
- `js/c1.js`, `js/c2.js` : cartes, textes, solutions et indices des dossiers
- `lib/` : three.js (MIT) et polices Special Elite (Apache 2.0), IBM Plex Mono, Reenie Beanie, Barlow Condensed (OFL)

## Bruits

Les cris, rires, pas, bris de verre, portes, souffles et sirènes (`audio/fx.mp3`) sont de vrais enregistrements du domaine public (CC0), choisis dans la collection [FSD50K](https://zenodo.org/record/4060432) de Freesound, puis coupés et égalisés. Merci à leurs auteurs : Splushionsindasky, Yin_Yang_Jake007, pushkin, Voices_Of_Marz, OBXJohn, reasanka, thenudo, MadamVicious, craiggroshek, 13F_Panska_Tlolkova_Matilda, 221Beimesche, SpliceSound, sturmankin, TheCurlyOne, jawbutch, geoneo0, jmr_online, jemburyturner, CastIronCarousel, tlcolbe, Ubehag, Zovex, qubodup.

## Voix

Voix de synthèse, aucune voix d'acteur n'est imitée. Modèle [Chatterbox](https://huggingface.co/ResembleAI/chatterbox) (Resemble AI, licence MIT), à partir de timbres de lecteurs du corpus [CML-TTS](https://openslr.org/146/) (CC BY 4.0) et d'une voix CC0. Seule la machine de l'épisode caché garde une voix Supertonic 3 (licence BigScience Open RAIL-M). Enregistrements modifiés (souffle, effets de bande, de radio et de téléphone).

La partie est sauvegardée sur le téléphone. Aucune installation.


## Personnages

Les corps, les peaux, les cheveux et les vêtements sont fabriqués à partir des éléments fournis avec [MakeHuman](http://www.makehumancommunity.org), placés par leurs auteurs dans le domaine public (CC0). Les visages, les couleurs, les attitudes et les animations sont propres à ce jeu et ne représentent aucune personne réelle.

## Matières et objets

Les surfaces (dossier `mat/`) et la plupart des objets sont calculés spécialement pour ce jeu.

Une vingtaine de meubles (fichiers `mob/mob.bin` et `mat/m_*.webp`) viennent de [Poly Haven](https://polyhaven.com/license), domaine public (CC0), repris du paquet `fitout-assets`, puis allégés, vieillis et parfois reteintés. Auteurs : Caspian Fortune, Ethan Place, Flo Tasser, James Ray Cock, John Malcolm, Kirill Sannikov, Kuutti Siitonen, Rico Cilliers, Serhii Khromov, Ulan Cabanilla, Vibrant Nordic.

Les bras et les mains de l'agent (`gens/bras*`, `gens/mains.bin`) viennent des données libres MakeHuman (CC0).
