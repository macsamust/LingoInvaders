/* Français Invaders: French content pack for Español Invaders.
   Drafted by Claude. A native-speaker review is recommended before this is treated as final.
   Field names follow the engine: es = the language being learned (here French), en = English. */
(function(){
"use strict";
window.PACKS=window.PACKS||{};
const P={};
P.meta={code:"fr",name:"French",native:"Français",t1:"FRANÇAIS",t2:"INVADERS",loc:"fr-FR",vre:"^fr",col:"#35f3ff",test:"Le chien court vite sur la route. Rose veut du riz.",example:"le chien = dog\nla maison = house\nle livre = book"};
P.six=true;
P.elide=true;
P.bossNames={fill:"LE CAPITAINE",trans:"LA TRADUCTRICE",listen:"L'ESPION",verb:"LE CAMÉLÉON"};
P.regions={names:["France","Canada"],loc2:"fr-CA"};
/* Canadian wording: shown instead of the French word when Canada is selected */
P.ESP={"le petit-déjeuner":"le déjeuner","le déjeuner":"le dîner","le dîner":"le souper","le week-end":"la fin de semaine","les baskets":"les espadrilles","le pull":"le chandail","le maillot de bain":"le costume de bain","l'e-mail":"le courriel","le bus":"l'autobus","le canapé":"le divan","le comprimé":"la pilule","le pansement":"le bandage","le parking":"le stationnement","le portable":"le cellulaire","la voiture":"l'auto","le pare-chocs":"le pare-chocs"};

P.RAW=[
 {key:"basics",name:"Basics",w:[["salut","hello"],["au revoir","goodbye"],["merci","thank you"],["s'il vous plaît","please"],["oui","yes"],["non","no"],["bonjour","good morning / hello"],["bonne nuit","good night"],["de rien","you're welcome"],["excusez-moi","excuse me"],["bonsoir","good evening"],["ça va ?","how are you?"]]},
 {key:"food",name:"Food",w:[["le pain","bread"],["l'eau","water"],["le lait","milk"],["la pomme","apple"],["le fromage","cheese"],["le poulet","chicken"],["le riz","rice"],["la soupe","soup"],["l'œuf","egg"],["le poisson","fish"],["les pâtes","pasta"],["le café","coffee"]]},
 {key:"animals",name:"Animals",w:[["le chien","dog"],["le chat","cat"],["le cheval","horse"],["la vache","cow"],["l'oiseau","bird"],["le canard","duck"],["le lapin","rabbit"],["l'ours","bear"],["la souris","mouse"],["le cochon","pig"],["le mouton","sheep"],["le lion","lion"]]},
 {key:"colors",name:"Colors",w:[["rouge","red"],["bleu","blue"],["vert","green"],["jaune","yellow"],["noir","black"],["blanc","white"],["violet","purple"],["rose","pink"],["gris","gray"],["marron","brown"],["orange","orange"],["bleu clair","light blue"]]},
 {key:"numbers",name:"Numbers",w:[["un","one"],["deux","two"],["trois","three"],["quatre","four"],["cinq","five"],["six","six"],["sept","seven"],["huit","eight"],["neuf","nine"],["dix","ten"],["cent","one hundred"],["zéro","zero"]]},
 {key:"verbs",name:"Verbs",w:[["parler","to speak"],["manger","to eat"],["boire","to drink"],["vivre","to live"],["écrire","to write"],["courir","to run"],["lire","to read"],["dormir","to sleep"],["aller","to go"],["venir","to come"],["faire","to do / make"],["avoir","to have"]]},
 {key:"family",name:"Family",w:[["la mère","mother"],["le père","father"],["le frère","brother"],["la sœur","sister"],["le fils","son"],["la fille","daughter"],["le grand-père","grandfather"],["la grand-mère","grandmother"],["l'oncle","uncle"],["la tante","aunt"],["le cousin","cousin (male)"],["la famille","family"]]},
 {key:"travel",name:"Travel",w:[["l'aéroport","airport"],["l'avion","plane"],["le train","train"],["le bus","bus"],["le billet","ticket"],["le passeport","passport"],["la valise","suitcase"],["l'hôtel","hotel"],["la gare","station"],["la rue","street"],["la ville","city"],["la carte","map"]]},
 {key:"body",name:"Body",w:[["la tête","head"],["la main","hand"],["le pied","foot"],["le bras","arm"],["la jambe","leg"],["l'œil","eye"],["le nez","nose"],["la bouche","mouth"],["l'oreille","ear"],["le cœur","heart"],["le visage","face"],["le doigt","finger"]]},
 {key:"weather",name:"Weather",w:[["le soleil","sun"],["la pluie","rain"],["la neige","snow"],["le vent","wind"],["le nuage","cloud"],["la chaleur","heat"],["le froid","cold"],["la tempête","storm"],["le ciel","sky"],["la lune","moon"],["l'étoile","star"],["la température","temperature"]]},
 {key:"clothes",name:"Clothes",w:[["la chemise","shirt"],["le pantalon","pants"],["la robe","dress"],["la chaussure","shoe"],["le chapeau","hat"],["la veste","jacket"],["la jupe","skirt"],["le manteau","coat"],["les chaussettes","socks"],["le t-shirt","t-shirt"],["l'écharpe","scarf"],["les gants","gloves"]]},
 {key:"time",name:"Time",w:[["l'heure","hour"],["la minute","minute"],["le jour","day"],["la semaine","week"],["le mois","month"],["l'année","year"],["aujourd'hui","today"],["demain","tomorrow"],["hier","yesterday"],["le matin","morning"],["l'après-midi","afternoon"],["le soir","evening"]]},
 {key:"home",name:"Home",w:[["la maison","house"],["la porte","door"],["la fenêtre","window"],["la cuisine","kitchen"],["la salle de bain","bathroom"],["la chambre","bedroom"],["la table","table"],["la chaise","chair"],["le lit","bed"],["le canapé","sofa"],["le jardin","garden"],["le toit","roof"]]},
 {key:"work",name:"Work",w:[["le travail","job / work"],["le bureau","office"],["le patron","boss"],["le collègue","colleague"],["l'ordinateur","computer"],["la réunion","meeting"],["le salaire","salary"],["l'entreprise","company"],["l'e-mail","email"],["le client","client"],["le médecin","doctor"],["le professeur","teacher"]]},
 {key:"health",name:"Health",w:[["la santé","health"],["l'hôpital","hospital"],["le médicament","medicine"],["la douleur","pain"],["la fièvre","fever"],["le mal de tête","headache"],["la toux","cough"],["le rhume","cold (illness)"],["la pharmacie","pharmacy"],["l'ambulance","ambulance"],["malade","sick"],["en bonne santé","healthy"]]},
 {key:"emotions",name:"Emotions",w:[["heureux","happy"],["triste","sad"],["en colère","angry"],["fatigué","tired"],["effrayé","scared"],["ennuyé","bored"],["surpris","surprised"],["nerveux","nervous"],["fier","proud"],["calme","calm"],["jaloux","jealous"],["amoureux","in love"]]}
];
P.INT={
 basics:[["bienvenue","welcome"],["pareillement","likewise"],["santé","cheers"],["bien sûr","of course"],["peut-être","maybe"],["j'espère","I hope so"],["d'accord","okay / agreed"],["voici","here is"],["enchanté","pleased to meet you"],["à bientôt","see you soon"],["bon voyage","have a good trip"],["félicitations","congratulations"]],
 food:[["le légume","vegetable"],["le fruit","fruit"],["le jus","juice"],["la viande","meat"],["le sucre","sugar"],["le sel","salt"],["le dessert","dessert"],["le petit-déjeuner","breakfast"],["le déjeuner","lunch"],["le dîner","dinner"],["le beurre","butter"],["la bière","beer"]],
 animals:[["la tortue","turtle"],["le papillon","butterfly"],["le serpent","snake"],["le singe","monkey"],["l'éléphant","elephant"],["le tigre","tiger"],["la grenouille","frog"],["le loup","wolf"],["le renard","fox"],["le dauphin","dolphin"],["l'abeille","bee"],["l'araignée","spider"]],
 colors:[["doré","gold"],["argenté","silver"],["foncé","dark"],["clair","light (pale)"],["turquoise","turquoise"],["beige","beige"],["bordeaux","burgundy"],["coloré","colorful"],["transparent","transparent"],["la couleur","color"],["la nuance","shade"],["rayé","striped"]],
 numbers:[["onze","eleven"],["douze","twelve"],["quinze","fifteen"],["vingt","twenty"],["trente","thirty"],["quarante","forty"],["cinquante","fifty"],["soixante","sixty"],["soixante-dix","seventy"],["quatre-vingts","eighty"],["quatre-vingt-dix","ninety"],["mille","one thousand"]],
 verbs:[["voir","to see"],["entendre","to hear"],["comprendre","to understand"],["savoir","to know"],["pouvoir","to be able to"],["vouloir","to want"],["devoir","to have to"],["dire","to say"],["donner","to give"],["prendre","to take"],["mettre","to put"],["ouvrir","to open"]],
 family:[["le mari","husband"],["la femme","wife"],["le neveu","nephew"],["la nièce","niece"],["le gendre","son-in-law"],["la belle-fille","daughter-in-law"],["le beau-frère","brother-in-law"],["la belle-sœur","sister-in-law"],["les parents","parents"],["les jumeaux","twins"],["l'enfant","child"],["le proche","close relative"]],
 travel:[["le voyage","trip"],["la réservation","reservation"],["la douane","customs"],["le départ","departure"],["l'arrivée","arrival"],["le retard","delay"],["les bagages","luggage"],["le taxi","taxi"],["le métro","subway"],["la sortie","exit"],["le touriste","tourist"],["le guide","guide"]],
 body:[["le dos","back"],["l'épaule","shoulder"],["le genou","knee"],["le cou","neck"],["le ventre","belly"],["la dent","tooth"],["les cheveux","hair"],["la langue","tongue"],["le coude","elbow"],["la peau","skin"],["l'os","bone"],["le poignet","wrist"]],
 weather:[["le brouillard","fog"],["l'orage","thunderstorm"],["l'éclair","lightning"],["le tonnerre","thunder"],["le parapluie","umbrella"],["l'arc-en-ciel","rainbow"],["la glace","ice"],["l'humidité","humidity"],["la grêle","hail"],["le printemps","spring"],["l'été","summer"],["l'automne","autumn"]],
 clothes:[["la ceinture","belt"],["la cravate","tie"],["les lunettes","glasses"],["le sac","bag"],["le portefeuille","wallet"],["le pyjama","pajamas"],["les bottes","boots"],["le maillot de bain","swimsuit"],["la montre","watch"],["le pull","sweater"],["les baskets","sneakers"],["l'imperméable","raincoat"]],
 time:[["lundi","Monday"],["mardi","Tuesday"],["mercredi","Wednesday"],["jeudi","Thursday"],["vendredi","Friday"],["samedi","Saturday"],["dimanche","Sunday"],["maintenant","now"],["tôt","early"],["tard","late"],["toujours","always"],["la nuit","night"]],
 home:[["le salon","living room"],["le garage","garage"],["l'escalier","stairs"],["le mur","wall"],["le sol","floor"],["le plafond","ceiling"],["la lampe","lamp"],["le miroir","mirror"],["la clé","key"],["le réfrigérateur","refrigerator"],["le four","oven"],["la machine à laver","washing machine"]],
 work:[["l'entretien","job interview"],["le CV","résumé"],["l'horaire","schedule"],["le contrat","contract"],["les congés","vacation (time off)"],["l'embauche","hiring"],["le licenciement","firing"],["le stage","internship"],["l'imprimante","printer"],["le projet","project"],["l'échéance","deadline"],["l'ouvrier","worker"]],
 health:[["l'ordonnance","prescription"],["l'allergie","allergy"],["la blessure","wound"],["l'infirmier","nurse"],["le sang","blood"],["la consultation","medical visit"],["le rendez-vous","appointment"],["le comprimé","pill"],["le pansement","bandage"],["le vaccin","vaccine"],["le symptôme","symptom"],["le régime","diet"]],
 emotions:[["content","glad"],["déçu","disappointed"],["gêné","embarrassed"],["inquiet","worried"],["enthousiaste","excited"],["seul","lonely / alone"],["plein d'espoir","hopeful"],["stressé","stressed"],["soulagé","relieved"],["confus","confused"],["curieux","curious"],["reconnaissant","grateful"]]
};
P.ADV={
 basics:[["cependant","however"],["pendant ce temps","meanwhile"],["au lieu de","instead of"],["bien que","although"],["sans aucun doute","without a doubt"],["donc","therefore"]],
 food:[["l'assaisonnement","seasoning"],["la recette","recipe"],["la saveur","flavor"],["l'ingrédient","ingredient"],["la portion","portion"],["l'entrée","starter"]],
 animals:[["l'écureuil","squirrel"],["la chauve-souris","bat"],["la baleine","whale"],["l'aigle","eagle"],["le cerf","deer"],["le chameau","camel"]],
 colors:[["écarlate","scarlet"],["ocre","ochre"],["lilas","lilac"],["ivoire","ivory"],["émeraude","emerald"],["uni","solid color"]],
 numbers:[["premier","first"],["deuxième","second"],["troisième","third"],["la moitié","half"],["le double","double"],["la centaine","about a hundred"]],
 verbs:[["atteindre","to reach"],["se souvenir","to remember"],["oublier","to forget"],["choisir","to choose"],["offrir","to offer"],["maintenir","to keep / maintain"]],
 family:[["le beau-père","father-in-law / stepfather"],["la belle-mère","mother-in-law / stepmother"],["le filleul","godson"],["la marraine","godmother"],["l'arrière-petit-enfant","great-grandchild"],["la parenté","kinship"]],
 travel:[["l'itinéraire","itinerary"],["le ferry","ferry"],["l'escale","layover"],["le remboursement","refund"],["la frontière","border"],["la croisière","cruise"]],
 body:[["la cheville","ankle"],["le foie","liver"],["le poumon","lung"],["le sourcil","eyebrow"],["la mâchoire","jaw"],["l'articulation","joint"]],
 weather:[["l'hiver","winter"],["la sécheresse","drought"],["l'inondation","flood"],["le climat","climate"],["le gel","frost"],["la prévision","forecast"]],
 clothes:[["la taille","size"],["le costume","suit"],["le tissu","fabric"],["le bouton","button"],["la fermeture éclair","zipper"],["la poche","pocket"]],
 time:[["jamais","never"],["souvent","often"],["parfois","sometimes"],["le siècle","century"],["bientôt","soon"],["le week-end","weekend"]],
 home:[["le loyer","rent"],["le voisin","neighbor"],["l'immeuble","apartment building"],["les meubles","furniture"],["le chauffage","heating"],["le déménagement","move (house)"]],
 work:[["la promotion","promotion"],["la mission","assignment"],["le chiffre d'affaires","revenue"],["la négociation","negotiation"],["l'employé","employee"],["l'objectif","goal"]],
 health:[["le diagnostic","diagnosis"],["la guérison","recovery"],["les urgences","emergency room"],["la chirurgie","surgery"],["le traitement","treatment"],["la posologie","dosage"]],
 emotions:[["la mélancolie","melancholy"],["le découragement","dismay"],["l'enthousiasme","enthusiasm"],["la nostalgie","nostalgia"],["la honte","shame"],["l'anxiété","anxiety"]]
};

/* ---------- Verbs and tenses (six persons: je, tu, il/elle, nous, ils/elles, vous) ---------- */
P.PRON=["je","tu","il / elle","nous","ils / elles","vous"];
P.SPK=["je","tu","il","nous","ils","vous"];
P.CMDLBL=["","tu","","nous","","vous"];
P.TAGS={pres:"PRES",past:"PAST",fut:"FUT",imp:"IMPERFECT",sub:"SUBJUNCTIVE",cond:"CONDITIONAL",cmd:"COMMAND"};
P.TAGN={pres:"present",past:"past (passé composé)",fut:"future",imp:"imperfect",sub:"subjunctive",cond:"conditional",cmd:"command"};
P.TENSES=["pres","past","fut","imp","sub","cond","cmd"];
(function(){
  const AV=["ai","as","a","avons","ont","avez"],ET=["suis","es","est","sommes","sont","êtes"];
  const FE=["ai","as","a","ons","ont","ez"],CE=["ais","ais","ait","ions","aient","iez"],IE=["ais","ais","ait","ions","aient","iez"];
  // inf, en, present(6), past participle (string = avoir; [sg,pl] = être), future stem, imperfect stem, subjunctive(6), command(you: tu, nous, vous)
  const V=[
   ["parler","to speak",["parle","parles","parle","parlons","parlent","parlez"],"parlé","parler","parl",["parle","parles","parle","parlions","parlent","parliez"],["parle","parlons","parlez"]],
   ["manger","to eat",["mange","manges","mange","mangeons","mangent","mangez"],"mangé","manger","mange",["mange","manges","mange","mangions","mangent","mangiez"],["mange","mangeons","mangez"]],
   ["vivre","to live",["vis","vis","vit","vivons","vivent","vivez"],"vécu","vivr","viv",["vive","vives","vive","vivions","vivent","viviez"],["vis","vivons","vivez"]],
   ["boire","to drink",["bois","bois","boit","buvons","boivent","buvez"],"bu","boir","buv",["boive","boives","boive","buvions","boivent","buviez"],["bois","buvons","buvez"]],
   ["écrire","to write",["écris","écris","écrit","écrivons","écrivent","écrivez"],"écrit","écrir","écriv",["écrive","écrives","écrive","écrivions","écrivent","écriviez"],["écris","écrivons","écrivez"]],
   ["courir","to run",["cours","cours","court","courons","courent","courez"],"couru","courr","cour",["coure","coures","coure","courions","courent","couriez"],["cours","courons","courez"]],
   ["lire","to read",["lis","lis","lit","lisons","lisent","lisez"],"lu","lir","lis",["lise","lises","lise","lisions","lisent","lisiez"],["lis","lisons","lisez"]],
   ["être","to be",["suis","es","est","sommes","sont","êtes"],"été","ser","ét",["sois","sois","soit","soyons","soient","soyez"],["sois","soyons","soyez"]],
   ["avoir","to have",["ai","as","a","avons","ont","avez"],"eu","aur","av",["aie","aies","ait","ayons","aient","ayez"],["aie","ayons","ayez"]],
   ["aller","to go",["vais","vas","va","allons","vont","allez"],["allé","allés"],"ir","all",["aille","ailles","aille","allions","aillent","alliez"],["va","allons","allez"]],
   ["vouloir","to want",["veux","veux","veut","voulons","veulent","voulez"],"voulu","voudr","voul",["veuille","veuilles","veuille","voulions","veuillent","vouliez"],["veuille","voulons","veuillez"]],
   ["dormir","to sleep",["dors","dors","dort","dormons","dorment","dormez"],"dormi","dormir","dorm",["dorme","dormes","dorme","dormions","dorment","dormiez"],["dors","dormons","dormez"]],
   ["faire","to do / make",["fais","fais","fait","faisons","font","faites"],"fait","fer","fais",["fasse","fasses","fasse","fassions","fassent","fassiez"],["fais","faisons","faites"]],
   ["prendre","to take",["prends","prends","prend","prenons","prennent","prenez"],"pris","prendr","pren",["prenne","prennes","prenne","prenions","prennent","preniez"],["prends","prenons","prenez"]]
  ];
  P.VERBS=V.map(([inf,en,pres,pp,fs,is,sub,cmd])=>{
    const ess=Array.isArray(pp);
    const past=ess?ET.map((a,i)=>a+" "+(i===3||i===4||i===5?pp[1]:pp[0])):AV.map(a=>a+" "+pp);
    const imp=inf==="manger"?["mangeais","mangeais","mangeait","mangions","mangeaient","mangiez"]:IE.map(e=>is+e);
    return {inf,en,f:pres.slice(0,5),F:{pres:pres.slice(),past,fut:FE.map(e=>fs+e),imp,sub,cond:CE.map(e=>fs+e),cmd:[null,cmd[0],null,cmd[1],null,cmd[2]]}};
  });
})();

P.BUILD=[
 {t:["Je","bois","de","l'eau"],en:"I drink water."},
 {t:["Elle","mange","une","pomme"],en:"She eats an apple."},
 {t:["Nous","habitons","à","Paris"],en:"We live in Paris."},
 {t:["Tu","parles","français"],en:"You speak French."},
 {t:["Le","chat","dort","sur","le","canapé"],en:"The cat sleeps on the sofa."},
 {t:["Ma","mère","prépare","le","dîner"],en:"My mother makes dinner."},
 {t:["Aujourd'hui","il","fait","très","chaud"],en:"Today it is very hot."},
 {t:["Je","voudrais","un","café","s'il","vous","plaît"],en:"I would like a coffee, please."},
 {t:["Où","est","la","gare","?"],en:"Where is the station?"},
 {t:["Ils","vont","au","marché"],en:"They go to the market."},
 {t:["J'ai","une","sœur","et","un","frère"],en:"I have a sister and a brother."},
 {t:["Le","train","part","à","huit","heures"],en:"The train leaves at eight."},
 {t:["Vous","lisez","un","livre"],en:"You all read a book."},
 {t:["Demain","nous","allons","à","la","plage"],en:"Tomorrow we go to the beach."},
 {t:["Je","m'appelle","Marc"],en:"My name is Marc."},
 {t:["La","maison","est","très","grande"],en:"The house is very big."},
 {t:["Je","ne","comprends","pas","la","question"],en:"I do not understand the question."},
 {t:["Quelle","heure","est-il","?"],en:"What time is it?"},
 {t:["Hier","j'ai","mangé","une","pizza"],en:"Yesterday I ate pizza."},
 {t:["Le","chien","court","dans","le","jardin"],en:"The dog runs in the garden."},
 {t:["Combien","coûte","ce","chapeau","?"],en:"How much does this hat cost?"},
 {t:["Il","travaille","dans","un","bureau"],en:"He works in an office."},
 {t:["Nous","sommes","très","fatigués","ce","soir"],en:"We are very tired tonight."},
 {t:["Nous","avons","une","réservation","pour","deux"],en:"We have a reservation for two."}
];

P.STORY=[
 {name:"Airport",goal:"Check in and find your gate.",
  intro:[["Agent","Bonjour. Votre passeport, s'il vous plaît.","Good morning. Your passport, please."],["You","Voici. J'ai une valise.","Here it is. I have one suitcase."],["Agent","Votre porte est la numéro cinq.","Your gate is number five."]],
  words:[["le passeport","passport"],["la valise","suitcase"],["le billet","ticket"],["l'avion","plane"],["la porte","gate"],["le vol","flight"],["les bagages","luggage"],["la sortie","exit"],["l'arrivée","arrival"],["l'aéroport","airport"]],
  phr:[["Votre billet, s'il vous plaît","Your ticket, please"],["J'ai une valise","I have one suitcase"],["Mon vol part à huit heures","My flight leaves at eight"],["Où est la porte cinq ?","Where is gate five?"],["J'ai besoin de mon passeport","I need my passport"]],
  build:[{t:["J'ai","besoin","de","mon","passeport"],en:"I need my passport."},{t:["Où","est","la","porte","?"],en:"Where is the gate?"}],
  boss:{s:"Mon vol ___ à huit heures.",a:"part",d:["pars","partent","partir"],en:"My flight leaves at eight."}},
 {name:"Hotel",goal:"Check in and ask about your room.",
  intro:[["Clerk","Bonsoir. Vous avez une réservation ?","Good evening. Do you have a reservation?"],["You","Oui, au nom de Martin. Pour deux nuits.","Yes, under Martin. For two nights."],["Clerk","Votre chambre est au deuxième étage.","Your room is on the second floor."]],
  words:[["la chambre","room"],["la clé","key"],["la réservation","reservation"],["la nuit","night"],["l'étage","floor"],["l'ascenseur","elevator"],["le petit-déjeuner","breakfast"],["la note","bill"],["la serviette","towel"],["le lit","bed"]],
  phr:[["J'ai une réservation","I have a reservation"],["À quelle heure est le petit-déjeuner ?","What time is breakfast?"],["Je voudrais une chambre double","I would like a double room"],["La clé, s'il vous plaît","The key, please"],["La note, s'il vous plaît","The bill, please"]],
  build:[{t:["Je","voudrais","une","chambre","double"],en:"I would like a double room."},{t:["À","quelle","heure","est","le","petit-déjeuner","?"],en:"What time is breakfast?"}],
  boss:{s:"Nous ___ une réservation pour deux nuits.",a:"avons",d:["avez","ont","avoir"],en:"We have a reservation for two nights."}},
 {name:"Restaurant",goal:"Order a meal and pay.",
  intro:[["Waiter","Bonsoir. Qu'est-ce que vous désirez ?","Good evening. What would you like?"],["You","Je voudrais les pâtes et de l'eau, s'il vous plaît.","I would like the pasta and some water, please."],["Waiter","Très bien. Je vous apporte le menu.","Very good. I will bring you the menu."]],
  words:[["le menu","menu"],["la table","table"],["le serveur","waiter"],["l'addition","bill"],["la fourchette","fork"],["le couteau","knife"],["le verre","glass"],["l'assiette","plate"],["le vin","wine"],["le dessert","dessert"]],
  phr:[["Une table pour deux","A table for two"],["Le menu, s'il vous plaît","The menu, please"],["Je voudrais les pâtes","I would like the pasta"],["L'addition, s'il vous plaît","The check, please"],["C'était délicieux","It was delicious"]],
  build:[{t:["Une","table","pour","deux","personnes"],en:"A table for two people."},{t:["Je","voudrais","un","verre","de","vin"],en:"I would like a glass of wine."}],
  boss:{s:"Je ___ les pâtes, merci.",a:"prends",d:["prend","prenons","prendre"],en:"I will have the pasta, thanks."}},
 {name:"Shopping",goal:"Find the right size and pay.",
  intro:[["Clerk","Bonjour. Je peux vous aider ?","Good morning. May I help you?"],["You","Je cherche une veste noire. Quelle taille est-ce ?","I am looking for a black jacket. What size is this?"],["Clerk","C'est une taille M. Elle coûte cinquante euros.","It is a medium. It costs fifty euros."]],
  words:[["la veste","jacket"],["la taille","size"],["le magasin","shop"],["le prix","price"],["la cabine d'essayage","fitting room"],["l'argent","money"],["la carte","card"],["la réduction","discount"],["le sac","bag"],["le client","customer"]],
  phr:[["Combien ça coûte ?","How much is it?"],["Je peux l'essayer ?","May I try it on?"],["Quelle taille est-ce ?","What size is it?"],["Je paie par carte","I pay by card"],["C'est trop cher","It is too expensive"]],
  build:[{t:["Combien","coûte","cette","veste","?"],en:"How much is this jacket?"},{t:["Je","paie","par","carte"],en:"I pay by card."}],
  boss:{s:"Cette veste ___ cinquante euros.",a:"coûte",d:["coûtes","coûtent","coûter"],en:"This jacket costs fifty euros."}},
 {name:"Getting around",goal:"Ask for directions and ride the bus.",
  intro:[["You","Excusez-moi, où est la gare ?","Excuse me, where is the station?"],["Local","Allez tout droit, puis tournez à droite.","Go straight, then turn right."],["You","Merci beaucoup !","Thank you very much!"]],
  words:[["la gare","station"],["l'arrêt de bus","bus stop"],["à droite","to the right"],["à gauche","to the left"],["tout droit","straight ahead"],["la rue","street"],["le coin","corner"],["près","near"],["loin","far"],["la place","square"]],
  phr:[["Où est la gare ?","Where is the station?"],["Tournez à droite","Turn right"],["Allez tout droit","Go straight"],["C'est loin ?","Is it far?"],["C'est tout près","It is very close"]],
  build:[{t:["Où","est","l'arrêt","de","bus","?"],en:"Where is the bus stop?"},{t:["Tournez","à","gauche","sur","la","place"],en:"Turn left at the square."}],
  boss:{s:"Tu ___ tout droit jusqu'à la place.",a:"vas",d:["vais","va","aller"],en:"You go straight to the square."}},
 {name:"Health",goal:"Explain what hurts at the pharmacy.",
  intro:[["Pharmacist","Bonjour. Comment vous sentez-vous ?","Good morning. How do you feel?"],["You","J'ai mal à la tête et un peu de fièvre.","I have a headache and a little fever."],["Pharmacist","Prenez ce médicament deux fois par jour.","Take this medicine twice a day."]],
  words:[["la pharmacie","pharmacy"],["le médicament","medicine"],["la fièvre","fever"],["la douleur","pain"],["la toux","cough"],["le médecin","doctor"],["l'hôpital","hospital"],["malade","sick"],["le comprimé","pill"],["la gorge","throat"]],
  phr:[["J'ai mal à la tête","I have a headache"],["J'ai de la fièvre","I have a fever"],["Je ne me sens pas bien","I do not feel well"],["J'ai besoin d'un médecin","I need a doctor"],["Où est la pharmacie ?","Where is the pharmacy?"]],
  build:[{t:["J'ai","mal","à","la","gorge"],en:"My throat hurts."},{t:["J'ai","besoin","d'un","médecin"],en:"I need a doctor."}],
  boss:{s:"J'___ de la fièvre depuis hier.",a:"ai",d:["as","a","avoir"],en:"I have had a fever since yesterday."}},
 {name:"Meeting people",goal:"Introduce yourself and make small talk.",
  intro:[["Anne","Salut ! Je m'appelle Anne. Et toi ?","Hi! My name is Anne. And you?"],["You","Enchanté, moi c'est Marc. Je suis de Lyon.","Nice to meet you, I am Marc. I am from Lyon."],["Anne","Super ! Moi, j'habite à Paris.","Great! I live in Paris."]],
  words:[["le nom","name"],["l'ami","friend"],["la ville","city"],["le pays","country"],["le travail","job"],["la langue","language"],["enchanté","nice to meet you"],["ensemble","together"],["le monde","world"],["le temps libre","free time"]],
  phr:[["Je m'appelle Marc","My name is Marc"],["Tu es d'où ?","Where are you from?"],["Enchanté de faire ta connaissance","Nice to meet you"],["Tu parles anglais ?","Do you speak English?"],["Qu'est-ce que tu fais dans la vie ?","What do you do for work?"]],
  build:[{t:["Je","suis","de","Lyon"],en:"I am from Lyon."},{t:["Tu","fais","quoi","dans","la","vie","?"],en:"What do you do for work?"}],
  boss:{s:"Elle ___ à Paris depuis cinq ans.",a:"vit",d:["vis","vivent","vivre"],en:"She has lived in Paris for five years."}},
 {name:"Making plans",goal:"Agree on a time and place to meet.",
  intro:[["Luc","Tu es libre samedi soir ?","Are you free on Saturday night?"],["You","Oui ! Qu'est-ce qu'on fait ?","Yes! What are we doing?"],["Luc","On va au cinéma, puis on dîne. À huit heures ?","We go to the cinema, then dinner. At eight?"]],
  words:[["le programme","plan"],["libre","free"],["occupé","busy"],["le cinéma","cinema"],["le dîner","dinner"],["samedi","Saturday"],["ensemble","together"],["le rendez-vous","meeting"],["l'endroit","place"],["l'invitation","invitation"]],
  phr:[["Tu es libre ce soir ?","Are you free tonight?"],["Qu'est-ce qu'on fait ?","What are we doing?"],["On se voit à huit heures","See you at eight"],["Ça me va","That works for me"],["Malheureusement je suis occupé","Unfortunately I am busy"]],
  build:[{t:["On","se","retrouve","devant","le","cinéma"],en:"We meet in front of the cinema."},{t:["Samedi","soir","je","suis","libre"],en:"On Saturday evening I am free."}],
  boss:{s:"Demain nous ___ au cinéma.",a:"allons",d:["allez","vont","aller"],en:"Tomorrow we are going to the cinema."}},
 {name:"At work",goal:"Talk about your job and a meeting.",
  intro:[["Boss","Bonjour. La réunion est à dix heures.","Good morning. The meeting is at ten."],["You","J'ai déjà préparé les documents.","I have already prepared the documents."],["Boss","Parfait. Le client arrive bientôt.","Perfect. The client arrives soon."]],
  words:[["la réunion","meeting"],["le document","document"],["le client","client"],["le collègue","colleague"],["l'échéance","deadline"],["le projet","project"],["le salaire","salary"],["le bureau","office"],["l'ordinateur","computer"],["le patron","boss"]],
  phr:[["La réunion est à dix heures","The meeting is at ten"],["Je travaille dans un bureau","I work in an office"],["J'ai une échéance demain","I have a deadline tomorrow"],["Vous pouvez m'envoyer un e-mail ?","Can you send me an email?"],["Mon patron est très gentil","My boss is very kind"]],
  build:[{t:["J'ai","une","réunion","avec","le","client"],en:"I have a meeting with the client."},{t:["Je","travaille","avec","des","collègues","sympathiques"],en:"I work with nice colleagues."}],
  boss:{s:"Le client ___ à dix heures.",a:"arrive",d:["arrives","arrivent","arriver"],en:"The client arrives at ten."}},
 {name:"Finding a home",goal:"Ask about a flat and the rent.",
  intro:[["Agent","Bonjour. Vous cherchez un appartement ?","Good morning. Are you looking for an apartment?"],["You","Oui, avec deux chambres. Quel est le loyer ?","Yes, with two bedrooms. What is the rent?"],["Agent","Sept cents euros par mois.","Seven hundred euros a month."]],
  words:[["l'appartement","apartment"],["le loyer","rent"],["la chambre","bedroom"],["la cuisine","kitchen"],["la salle de bain","bathroom"],["le balcon","balcony"],["le voisin","neighbor"],["le contrat","contract"],["le mois","month"],["l'étage","floor"]],
  phr:[["Je cherche un appartement","I am looking for an apartment"],["Quel est le loyer ?","What is the rent?"],["Il y a un balcon ?","Is there a balcony?"],["Je peux le visiter demain ?","Can I visit it tomorrow?"],["C'est au troisième étage","It is on the third floor"]],
  build:[{t:["Je","cherche","un","appartement","au","centre"],en:"I am looking for an apartment downtown."},{t:["Le","loyer","est","de","sept","cents","euros"],en:"The rent is seven hundred euros."}],
  boss:{s:"Je ___ un appartement avec deux chambres.",a:"cherche",d:["cherches","cherchent","chercher"],en:"I am looking for an apartment with two bedrooms."}},
 {name:"Café",goal:"Order a coffee and a pastry.",
  intro:[["Barista","Bonjour ! Qu'est-ce que je vous sers ?","Hello! What can I get you?"],["You","Un café crème et un croissant, s'il vous plaît.","A coffee with milk and a croissant, please."],["Barista","Ça fait quatre euros cinquante.","That is four euros fifty."]],
  words:[["le café crème","coffee with milk"],["le croissant","croissant"],["le comptoir","counter"],["le ticket","receipt"],["le sucre","sugar"],["le lait","milk"],["le thé","tea"],["le verre","glass"],["la tasse","cup"],["le pourboire","tip"]],
  phr:[["Un café, s'il vous plaît","A coffee, please"],["Qu'est-ce que je vous sers ?","What can I get you?"],["Avec ou sans sucre ?","With or without sugar?"],["À emporter","To go"],["Ça fait combien ?","How much is it?"]],
  build:[{t:["Un","café","sans","sucre"],en:"A coffee without sugar."},{t:["Je","prends","un","café","crème","et","un","croissant"],en:"I will have a coffee with milk and a croissant."}],
  boss:{s:"Je ___ un café crème, s'il vous plaît.",a:"prends",d:["prend","prenons","prendre"],en:"I will have a coffee with milk, please."}},
 {name:"Supermarket",goal:"Buy groceries and ask where things are.",
  intro:[["You","Excusez-moi, où sont les œufs ?","Excuse me, where are the eggs?"],["Clerk","Dans le deuxième rayon, près du lait.","In the second aisle, next to the milk."],["You","Merci. Je prends aussi du pain.","Thanks. I will also take some bread."]],
  words:[["le chariot","cart"],["le rayon","aisle"],["les œufs","eggs"],["le pain","bread"],["le lait","milk"],["les fruits","fruit"],["la caisse","checkout"],["le sac","bag"],["le ticket","receipt"],["le fromage","cheese"]],
  phr:[["Où sont les œufs ?","Where are the eggs?"],["Je prends aussi du pain","I will also take some bread"],["Combien coûte le kilo ?","How much is a kilo?"],["À la caisse, s'il vous plaît","To the checkout, please"],["J'ai besoin d'un sac","I need a bag"]],
  build:[{t:["Où","puis-je","trouver","le","lait","?"],en:"Where can I find the milk?"},{t:["J'achète","des","fruits","et","des","légumes"],en:"I buy fruit and vegetables."}],
  boss:{s:"Nous ___ le pain et le lait.",a:"achetons",d:["achetez","achètent","acheter"],en:"We buy the bread and the milk."}},
 {name:"Phone and tech",goal:"Fix a phone problem and ask for the Wi-Fi.",
  intro:[["You","Excusez-moi, mon téléphone ne se charge pas.","Excuse me, my phone is not charging."],["Tech","Vous avez le chargeur ?","Do you have the charger?"],["You","Oui, mais l'écran est cassé.","Yes, but the screen is broken."]],
  words:[["le téléphone","phone"],["l'écran","screen"],["le chargeur","charger"],["la batterie","battery"],["le mot de passe","password"],["le message","message"],["l'appel","call"],["l'ordinateur","computer"],["le réseau","network"],["le numéro","number"]],
  phr:[["Quel est le mot de passe du Wi-Fi ?","What is the Wi-Fi password?"],["Mon téléphone ne marche pas","My phone does not work"],["Tu peux m'envoyer un message ?","Can you send me a message?"],["Je n'ai presque plus de batterie","My battery is almost dead"],["Je t'appelle plus tard","I will call you later"]],
  build:[{t:["Mon","téléphone","ne","marche","pas"],en:"My phone does not work."},{t:["Tu","me","donnes","ton","numéro","?"],en:"Can you give me your number?"}],
  boss:{s:"J'___ un message à ma mère.",a:"envoie",d:["envoies","envoient","envoyer"],en:"I send my mother a message."}},
 {name:"School",goal:"Talk about classes and homework.",
  intro:[["Teacher","Bonjour à tous. Ouvrez votre livre.","Good morning, everyone. Open your book."],["You","Madame, je n'ai pas compris la question.","Madam, I did not understand the question."],["Teacher","Pas de problème. Je la répète.","No problem. I will repeat it."]],
  words:[["l'école","school"],["le livre","book"],["le cahier","notebook"],["le cours","lesson"],["les devoirs","homework"],["l'examen","exam"],["l'élève","student"],["le stylo","pen"],["la classe","class"],["la question","question"]],
  phr:[["Je n'ai pas compris","I did not understand"],["Vous pouvez répéter, s'il vous plaît ?","Can you repeat, please?"],["J'ai un examen demain","I have an exam tomorrow"],["J'ai fait mes devoirs","I did my homework"],["Qu'est-ce que ça veut dire ?","What does it mean?"]],
  build:[{t:["J'étudie","le","français","tous","les","jours"],en:"I study French every day."},{t:["Les","devoirs","sont","pour","demain"],en:"The homework is for tomorrow."}],
  boss:{s:"Les élèves ___ un livre en classe.",a:"lisent",d:["lis","lisons","lire"],en:"The students read a book in class."}},
 {name:"Party",goal:"Greet friends and offer a gift.",
  intro:[["Host","Bienvenue ! Quel plaisir de te voir !","Welcome! What a pleasure to see you!"],["You","Joyeux anniversaire ! J'ai un cadeau pour toi.","Happy birthday! I have a gift for you."],["Host","Merci beaucoup ! Prends quelque chose à boire.","Thank you so much! Have something to drink."]],
  words:[["la fête","party"],["le cadeau","gift"],["l'anniversaire","birthday"],["le gâteau","cake"],["la musique","music"],["danser","to dance"],["les amis","friends"],["la boisson","drink"],["le toast","toast"],["l'invité","guest"]],
  phr:[["Joyeux anniversaire !","Happy birthday!"],["J'ai un cadeau pour toi","I have a gift for you"],["Tu veux danser ?","Do you want to dance?"],["À ta santé !","To your health!"],["Quelle belle fête !","What a nice party!"]],
  build:[{t:["Joyeux","anniversaire","à","toi"],en:"Happy birthday to you."},{t:["Le","gâteau","est","très","bon"],en:"The cake is very good."}],
  boss:{s:"Nous ___ à la fête d'Anne.",a:"allons",d:["allez","vont","aller"],en:"We are going to Anne's party."}},
 {name:"Road trip",goal:"Rent a car and ask about the road.",
  intro:[["Agent","Bonjour. Quelle voiture désirez-vous ?","Good morning. What car would you like?"],["You","Une petite, pour trois jours.","A small one, for three days."],["Agent","Voici les clés. Le réservoir est plein.","Here are the keys. The tank is full."]],
  words:[["la voiture","car"],["l'essence","gas"],["le réservoir","tank"],["l'autoroute","highway"],["le péage","toll"],["le permis de conduire","driver's license"],["le feu","traffic light"],["le parking","parking"],["la carte","map"],["la route","road"]],
  phr:[["Je voudrais louer une voiture","I would like to rent a car"],["Où est la station-service ?","Where is the gas station?"],["Le réservoir est plein","The tank is full"],["Combien coûte le péage ?","How much is the toll?"],["Où puis-je me garer ?","Where can I park?"]],
  build:[{t:["Je","voudrais","louer","une","petite","voiture"],en:"I would like to rent a small car."},{t:["Où","est","le","parking","?"],en:"Where is the parking lot?"}],
  boss:{s:"Je ___ la voiture pour trois jours.",a:"loue",d:["loues","louent","louer"],en:"I rent the car for three days."}}
];

P.CONVO=[
 ["greet","Comment ça va ?","How are you?","Ça va bien, merci","I am fine, thank you"],
 ["greet","Bonne nuit","Good night","À demain","See you tomorrow"],
 ["name","Comment tu t'appelles ?","What is your name?","Je m'appelle Anne","My name is Anne"],
 ["place","Tu viens d'où ?","Where are you from?","Je viens de Paris","I am from Paris"],
 ["place","Où est-ce que tu habites ?","Where do you live?","J'habite dans une ville","I live in a city"],
 ["age","Quel âge as-tu ?","How old are you?","J'ai vingt ans","I am twenty years old"],
 ["yesno","Tu parles anglais ?","Do you speak English?","Oui, un peu","Yes, a little"],
 ["time","Quelle heure est-il ?","What time is it?","Il est trois heures","It is three o'clock"],
 ["price","Combien ça coûte ?","How much is it?","Ça coûte dix euros","It costs ten euros"],
 ["bath","Excusez-moi, où sont les toilettes ?","Excuse me, where is the bathroom?","Au fond, à droite","At the end, on the right"],
 ["food","Qu'est-ce que tu veux manger ?","What do you want to eat?","Je voudrais une pizza","I would like a pizza"],
 ["thanks","Merci beaucoup !","Thank you so much!","De rien, pas de problème","You are welcome, no problem"],
 ["station","Où est la gare ?","Where is the station?","Allez tout droit","Go straight"],
 ["weather","Quel temps fait-il ?","What is the weather like?","Il fait froid et il pleut","It is cold and rainy"],
 ["go","Où vas-tu ?","Where are you going?","Je rentre à la maison","I am going home"],
 ["health","Comment tu te sens ?","How do you feel?","J'ai un peu de fièvre","I have a bit of a fever"],
 ["hotel","Vous avez une réservation ?","Do you have a reservation?","Oui, au nom de Martin","Yes, under Martin"],
 ["size","Quelle taille faites-vous ?","What size do you wear?","Je fais du quarante-quatre","I wear a forty-four"],
 ["color","De quelle couleur est-ce ?","What color is it?","C'est bleu","It is blue"],
 ["date","Quel jour sommes-nous ?","What day is it today?","Nous sommes lundi","Today is Monday"],
 ["cafe","Qu'est-ce que je vous sers ?","What can I get you?","Un café, s'il vous plaît","A coffee, please"],
 ["pay","Vous payez comment ?","How will you pay?","Par carte","By card"],
 ["phone","Tu me donnes ton numéro ?","Can you give me your number?","Bien sûr, le voici","Sure, here it is"],
 ["school","Qu'est-ce que tu étudies ?","What do you study?","J'étudie la médecine","I study medicine"],
 ["party","Tu viens à la fête ?","Are you coming to the party?","Oui, avec plaisir","Yes, gladly"],
 ["family","Tu as des frères et sœurs ?","Do you have siblings?","J'ai une sœur","I have one sister"],
 ["hobby","Qu'est-ce que tu aimes faire ?","What do you like to do?","J'aime lire","I like to read"],
 ["wait","Tu peux attendre ?","Can you wait?","Bien sûr, pas de problème","Sure, no problem"],
 ["help","Je peux vous aider ?","May I help you?","Oui, merci","Yes, thank you"],
 ["work","Où travailles-tu ?","Where do you work?","Je travaille dans un bureau","I work in an office"]
];

P.PHRASES=[
 {es:"Je m'appelle Anne",en:"My name is Anne"},{es:"Comment tu t'appelles ?",en:"What's your name?"},
 {es:"Combien ça coûte ?",en:"How much is it?"},{es:"L'addition, s'il vous plaît",en:"The check, please"},
 {es:"Où sont les toilettes ?",en:"Where's the toilet?"},{es:"J'ai faim",en:"I am hungry"},
 {es:"J'ai soif",en:"I am thirsty"},{es:"Je suis fatigué",en:"I am tired"},
 {es:"Je ne comprends pas",en:"I do not understand"},{es:"Vous pouvez répéter, s'il vous plaît ?",en:"Can you repeat that, please?"},
 {es:"Parlez plus lentement",en:"Speak more slowly"},{es:"Je ne parle pas bien français",en:"I do not speak French well"},
 {es:"Pouvez-vous m'aider ?",en:"Can you help me?"},{es:"Excusez-moi",en:"Excuse me"},
 {es:"Je suis désolé",en:"I am sorry"},{es:"D'accord",en:"Okay"},
 {es:"Quelle bonne idée !",en:"What a good idea!"},{es:"Bon appétit",en:"Enjoy your meal"},
 {es:"Santé !",en:"Cheers!"},{es:"Joyeux anniversaire",en:"Happy birthday"},
 {es:"Bonne chance",en:"Good luck"},{es:"À demain",en:"See you tomorrow"},
 {es:"À bientôt",en:"See you soon"},{es:"Quelle heure est-il ?",en:"What time is it?"},
 {es:"Quel temps fait-il ?",en:"What is the weather like?"},{es:"Il fait chaud",en:"It is hot"},
 {es:"Il fait froid",en:"It is cold"},{es:"Je vais bien",en:"I am fine"},
 {es:"J'aime beaucoup ça",en:"I like it a lot"},{es:"Je n'aime pas ça",en:"I do not like it"},
 {es:"Je voudrais un café",en:"I would like a coffee"},{es:"Où est la gare ?",en:"Where is the station?"},
 {es:"J'ai perdu ma clé",en:"I lost my key"},{es:"J'ai besoin d'aide",en:"I need help"},
 {es:"Appelez un médecin",en:"Call a doctor"},{es:"Vous parlez anglais ?",en:"Do you speak English?"},
 {es:"Je suis américain",en:"I am American"},{es:"Enchanté de faire votre connaissance",en:"Nice to meet you (formal)"},
 {es:"C'est très gentil",en:"Very kind of you"},{es:"Pas de problème",en:"No problem"},
 {es:"Bon voyage",en:"Have a good trip"},{es:"Ça fait longtemps !",en:"Long time no see!"}
];

P.SENTS=[
 {s:"Je ___ de l'eau.",a:"bois",d:["boit","boivent","boire"],en:"I drink water."},
 {s:"Tu ___ français.",a:"parles",d:["parle","parlons","parler"],en:"You speak French."},
 {s:"Elle ___ une pomme.",a:"mange",d:["manges","mangent","manger"],en:"She eats an apple."},
 {s:"Nous ___ à Paris.",a:"habitons",d:["habite","habitez","habiter"],en:"We live in Paris."},
 {s:"Ils ___ au marché.",a:"vont",d:["vais","vas","aller"],en:"They go to the market."},
 {s:"Je ___ fatigué aujourd'hui.",a:"suis",d:["es","sommes","être"],en:"I am tired today."},
 {s:"Tu ___ très gentil.",a:"es",d:["suis","est","être"],en:"You are very kind."},
 {s:"Le chat ___ sur le canapé.",a:"dort",d:["dors","dorment","dormir"],en:"The cat sleeps on the sofa."},
 {s:"Vous ___ un livre.",a:"lisez",d:["lis","lisons","lire"],en:"You all read a book."},
 {s:"Il ___ une sœur.",a:"a",d:["ai","as","avoir"],en:"He has a sister."},
 {s:"Nous ___ une pizza ce soir.",a:"mangeons",d:["mangez","mangent","manger"],en:"We eat pizza tonight."},
 {s:"Qu'est-ce que tu ___ ?",a:"fais",d:["fait","faisons","faire"],en:"What do you do?"},
 {s:"Je ___ un café, s'il vous plaît.",a:"prends",d:["prend","prenons","prendre"],en:"I will have a coffee, please."},
 {s:"Hier, j'___ mangé une pizza.",a:"ai",d:["as","ont","suis"],en:"Yesterday I ate pizza."},
 {s:"Demain nous ___ à la plage.",a:"allons",d:["allez","vont","aller"],en:"Tomorrow we go to the beach."},
 {s:"Hier elle ___ allée au cinéma.",a:"est",d:["a","es","sont"],en:"Yesterday she went to the cinema."},
 {s:"La maison ___ très grande.",a:"est",d:["suis","sont","être"],en:"The house is very big."},
 {s:"Les pommes ___ rouges.",a:"sont",d:["est","sommes","êtes"],en:"The apples are red."},
 {s:"Le train ___ à huit heures.",a:"part",d:["pars","partent","partir"],en:"The train leaves at eight."},
 {s:"Ma mère ___ le dîner.",a:"prépare",d:["prépares","préparent","préparer"],en:"My mother makes dinner."},
 {s:"Nous ___ très fatigués.",a:"sommes",d:["suis","êtes","être"],en:"We are very tired."},
 {s:"Vous ___ à la maison ?",a:"êtes",d:["sommes","sont","être"],en:"Are you all at home?"},
 {s:"Ils ___ deux enfants.",a:"ont",d:["avons","avez","avoir"],en:"They have two children."},
 {s:"Quand j'étais petit, j'___ à Marseille.",a:"habitais",d:["habite","habiterai","habiter"],en:"When I was little, I lived in Marseille."},
 {s:"Enfant, je ___ toujours des glaces.",a:"mangeais",d:["mange","mangerai","manger"],en:"As a child I always ate ice cream."},
 {s:"L'année prochaine, j'___ en Italie.",a:"irai",d:["allais","allons","aller"],en:"Next year I will go to Italy."},
 {s:"Si j'avais le temps, je ___ plus.",a:"lirais",d:["lis","lisais","lire"],en:"If I had time, I would read more."},
 {s:"Je pense qu'il ___ raison.",a:"a",d:["ai","avons","avoir"],en:"I think he is right."},
 {s:"Il faut que tu ___ français.",a:"parles",d:["parle","parlais","parler"],en:"You need to speak French."},
 {s:"___ maison est grande.",a:"La",d:["Le","Les","Un"],en:"The house is big."},
 {s:"___ livre est sur la table.",a:"Le",d:["La","Les","Une"],en:"The book is on the table."},
 {s:"J'ai ___ sœur et deux frères.",a:"une",d:["un","des","le"],en:"I have one sister and two brothers."},
 {s:"Je vais ___ l'école tous les jours.",a:"à",d:["en","de","sur"],en:"I go to school every day."},
 {s:"J'habite ___ France.",a:"en",d:["à","de","sur"],en:"I live in France."},
 {s:"Le café est ___ la table.",a:"sur",d:["dans","sous","chez"],en:"The coffee is on the table."},
 {s:"Je viens ___ Paris.",a:"de",d:["à","en","sur"],en:"I come from Paris."},
 {s:"Ce cadeau est ___ toi.",a:"pour",d:["de","sur","par"],en:"This gift is for you."},
 {s:"Ma sœur est ___ gentille.",a:"très",d:["beaucoup","peu","trop de"],en:"My sister is very nice."},
 {s:"Je n'___ rien compris.",a:"ai",d:["as","suis","a"],en:"I did not understand anything."},
 {s:"Quelle heure ___-il ?",a:"est",d:["sont","suis","es"],en:"What time is it?"}
];
window.PACKS.fr=P;
})();
