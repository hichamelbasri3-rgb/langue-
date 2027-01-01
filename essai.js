// mot, traduction, nature, morceaux, forme de base, racine, sens racine, wazn, translittération, sens du wazn, explication
const FA=['فَعَلَ','faʿala','verbe simple au passé : « il a fait l\'action »'];
const AR='article « le, la, les »',AL=['ال','avant',AR],AQ=['الْ','avant',AR],WA=['وَ','avant','« et »'];
const D=[
['ذَهَبَ','il est allé','verbe, passé',0,'ذَهَبَ','ذ ه ب','aller, partir',...FA,'aller + « il a fait » = il est allé.'],
['الطَّالِبُ','l\'étudiant','nom',[AL,['طَّالِبُ','mot','nom']],'طَالِب','ط ل ب','chercher, demander','فَاعِل','fāʿil','celui qui fait l\'action','chercher + celui qui fait = celui qui cherche (le savoir), donc l\'étudiant.'],
['إِلَى','vers, à','préposition',0,'إِلَى','','','','','Mot-outil invariable : il n\'a ni racine ni wazn. Il indique la direction et met le nom suivant au génitif (kasra).',''],
['الْمَكْتَبَةِ','la bibliothèque','nom de lieu',[AQ,['مَكْتَبَةِ','mot','nom']],'مَكْتَبَة','ك ت ب','écrire','مَفْعَلَة','mafʿala','lieu de l\'action, ou lieu où la chose se trouve en quantité','écrire + lieu = le lieu des écrits, donc la bibliothèque.'],
['صَبَاحًا','le matin','nom employé comme adverbe de temps',0,'صَبَاح','ص ب ح','être au matin, commencer le jour','فَعَال','faʿāl','schème de nom, sans sens unique','La terminaison -an (tanwin fatha) indique ici le moment : « au matin ».'],
['جَلَسَ','il s\'est assis','verbe, passé',0,'جَلَسَ','ج ل س','s\'asseoir',...FA,'s\'asseoir + « il a fait » = il s\'est assis.'],
['فِي','dans, à','préposition',0,'فِي','','','','','Mot-outil invariable : il n\'a ni racine ni wazn. Il indique le lieu ou le moment et met le nom suivant au génitif (kasra).',''],
['مَكْتَبٍ','un bureau','nom de lieu',0,'مَكْتَب','ك ت ب','écrire','مَفْعَل','mafʿal','endroit où se fait l\'action','écrire + endroit = l\'endroit où l\'on écrit, donc le bureau.'],
['صَغِيرٍ','petit','adjectif',0,'صَغِير','ص غ ر','être petit','فَعِيل','faʿīl','celui qui possède une qualité durable','être petit + qualité durable = petit.'],
['وَفَتَحَ','et il a ouvert','verbe, passé',[WA,['فَتَحَ','mot','verbe']],'فَتَحَ','ف ت ح','ouvrir',...FA,'ouvrir + « il a fait » = il a ouvert.'],
['كِتَابًا','un livre','nom',0,'كِتَاب','ك ت ب','écrire','فِعَال','fiʿāl','schème de nom ; il désigne ici le résultat de l\'action','écrire + résultat = la chose écrite, donc le livre.'],
['قَدِيمًا','ancien','adjectif',0,'قَدِيم','ق د م','précéder, être ancien','فَعِيل','faʿīl','celui qui possède une qualité durable','précéder dans le temps + qualité durable = ancien.'],
['كَتَبَ','il a écrit','verbe, passé',0,'كَتَبَ','ك ت ب','écrire',...FA,'écrire + « il a fait » = il a écrit.'],
['الْكَلِمَاتِ','les mots','nom, féminin pluriel',[AQ,['كَلِمَ','mot','nom'],['اتِ','apres','pluriel féminin']],'كَلِمَة','ك ل م','parler, parole','فَعِلَة','faʿila','ici, une unité de la chose','parole + une unité = un mot ; -āt le met au pluriel.'],
['الْجَدِيدَةَ','nouveaux (accordé avec « les mots »)','adjectif féminin',[AQ,['جَدِيدَ','mot','adjectif'],['ةَ','apres','marque du féminin']],'جَدِيد','ج د د','être neuf','فَعِيل','faʿīl','celui qui possède une qualité durable','être neuf + qualité durable = nouveau, ici au féminin avec ة. Un pluriel de choses s\'accorde au féminin singulier.'],
['دَفْتَرِهِ','son cahier','nom avec pronom',[['دَفْتَرِ','mot','nom'],['هِ','apres','« son, sa »']],'دَفْتَر','د ف ت ر','registre, cahier (racine tirée d\'un mot emprunté, sans verbe simple)','فَعْلَل','faʿlal','schème des noms à quatre consonnes, sans sens particulier','Mot d\'origine étrangère, rangé dans un schème arabe.'],
['ثُمَّ','puis, ensuite','particule de coordination',0,'ثُمَّ','','','','','Mot-outil invariable : il n\'a ni racine ni wazn. Il relie deux actions avec un délai entre elles.',''],
['سَأَلَ','il a demandé','verbe, passé',0,'سَأَلَ','س أ ل','demander, interroger',...FA,'demander + « il a fait » = il a demandé.'],
['الْمُعَلِّمَ','l\'enseignant (complément)','nom',[AQ,['مُعَلِّمَ','mot','nom']],'مُعَلِّم','ع ل م','savoir','مُفَعِّل','mufaʿʿil','celui qui fait faire l\'action, ou la fait avec intensité','savoir + celui qui fait faire = celui qui fait savoir, donc l\'enseignant.'],
['عَنْ','au sujet de, sur','préposition',0,'عَنْ','','','','','Mot-outil invariable : il n\'a ni racine ni wazn. Avec « demander », il introduit ce sur quoi porte la question.',''],
['مَعْنَاهَا','leur sens','nom avec pronom',[['مَعْنَا','mot','nom'],['هَا','apres','« leur » (les mots)']],'مَعْنًى','ع ن ي','vouloir dire, viser','مَفْعَل','mafʿal','lieu ou objet de l\'action','vouloir dire + objet = ce que l\'on veut dire, donc le sens.'],
['اِبْتَسَمَ','il a souri','verbe dérivé (forme VIII), passé',0,'اِبْتَسَمَ','ب س م','sourire','اِفْتَعَلَ','iftaʿala','faire l\'action en s\'y impliquant ; ici le schème n\'ajoute pas de sens net','La forme VIII est la forme courante de ce verbe : il a souri.'],
['الْمُعَلِّمُ','l\'enseignant (sujet)','nom',[AQ,['مُعَلِّمُ','mot','nom']],'مُعَلِّم','ع ل م','savoir','مُفَعِّل','mufaʿʿil','celui qui fait faire l\'action, ou la fait avec intensité','savoir + celui qui fait faire = celui qui fait savoir, donc l\'enseignant.'],
['وَقَالَ','et il a dit','verbe, passé',[WA,['قَالَ','mot','verbe']],'قَالَ','ق و ل','dire',...FA,'dire + « il a fait » = il a dit. Le و de la racine est devenu un alif.'],
['مِفْتَاحُ','la clé de','nom d\'instrument',0,'مِفْتَاح','ف ت ح','ouvrir','مِفْعَال','mifʿāl','outil qui sert à faire l\'action','ouvrir + outil = l\'outil pour ouvrir, donc la clé.'],
['الْعِلْمِ','le savoir','nom d\'action',[AQ,['عِلْمِ','mot','nom']],'عِلْم','ع ل م','savoir','فِعْل','fiʿl','nom de l\'action elle-même','savoir + nom de l\'action = le savoir.'],
['السُّؤَالُ','la question','nom d\'action',[AL,['سُّؤَالُ','mot','nom']],'سُؤَال','س أ ل','demander, interroger','فُعَال','fuʿāl','nom de l\'action elle-même','demander + nom de l\'action = le fait de demander, donc la question.']];
const K=['w','fr','type','parts','lemme','racine','racineFr','wazn','waznTr','waznFr','lien','doute'];
const demo=Object.fromEntries(D.map(r=>[r[0],Object.fromEntries(K.map((k,i)=>[k,k==='parts'?(r[i]||[]).map(([ar,role,fr])=>({ar,role,fr})):r[i]??'']).concat([['ok',true],['voc',r[0]]]))]));
