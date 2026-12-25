/* Italiano Invaders: Italian content pack for Español Invaders.
   Drafted by Claude. A native-speaker review is recommended before this is treated as final.
   Field names follow the engine: es = the language being learned (here Italian), en = English. */
(function(){
'use strict';
window.PACKS=window.PACKS||{};
const P={};
P.meta={code:'it',name:'Italian',native:'Italiano',t1:'ITALIANO',t2:'INVADERS',loc:'it-IT',vre:'^it',col:'#ff4a5e',test:'Il cane corre veloce sulla strada. Rosa vuole il riso.',example:'il cane = dog\nla casa = house\nil libro = book'};
P.six=true;
P.bossNames={fill:'IL CAPITANO',trans:'LA TRADUTTRICE',listen:'LA SPIA',verb:'IL CAMALEONTE'};

/* ---------- Words: beginner (w), intermediate (INT), advanced (ADV) ---------- */
P.RAW=[
 {key:'basics',name:'Basics',w:[['ciao','hello'],['arrivederci','goodbye'],['grazie','thank you'],['per favore','please'],['sì','yes'],['no','no'],['buongiorno','good morning'],['buonanotte','good night'],['prego',"you're welcome"],['scusi','excuse me'],['buonasera','good evening'],['come stai?','how are you?']]},
 {key:'food',name:'Food',w:[['il pane','bread'],["l'acqua",'water'],['il latte','milk'],['la mela','apple'],['il formaggio','cheese'],['il pollo','chicken'],['il riso','rice'],['la zuppa','soup'],["l'uovo",'egg'],['il pesce','fish'],['la pasta','pasta'],['il caffè','coffee']]},
 {key:'animals',name:'Animals',w:[['il cane','dog'],['il gatto','cat'],['il cavallo','horse'],['la mucca','cow'],["l'uccello",'bird'],["l'anatra",'duck'],['il coniglio','rabbit'],["l'orso",'bear'],['il topo','mouse'],['il maiale','pig'],['la pecora','sheep'],['il leone','lion']]},
 {key:'colors',name:'Colors',w:[['rosso','red'],['blu','blue'],['verde','green'],['giallo','yellow'],['nero','black'],['bianco','white'],['viola','purple'],['rosa','pink'],['grigio','gray'],['marrone','brown'],['arancione','orange'],['azzurro','light blue']]},
 {key:'numbers',name:'Numbers',w:[['uno','one'],['due','two'],['tre','three'],['quattro','four'],['cinque','five'],['sei','six'],['sette','seven'],['otto','eight'],['nove','nine'],['dieci','ten'],['cento','one hundred'],['zero','zero']]},
 {key:'verbs',name:'Verbs',w:[['parlare','to speak'],['mangiare','to eat'],['bere','to drink'],['vivere','to live'],['scrivere','to write'],['correre','to run'],['leggere','to read'],['dormire','to sleep'],['andare','to go'],['venire','to come'],['fare','to do / make'],['avere','to have']]},
 {key:'family',name:'Family',w:[['la madre','mother'],['il padre','father'],['il fratello','brother'],['la sorella','sister'],['il figlio','son'],['la figlia','daughter'],['il nonno','grandfather'],['la nonna','grandmother'],['lo zio','uncle'],['la zia','aunt'],['il cugino','cousin (male)'],['la famiglia','family']]},
 {key:'travel',name:'Travel',w:[["l'aeroporto",'airport'],["l'aereo",'plane'],['il treno','train'],["l'autobus",'bus'],['il biglietto','ticket'],['il passaporto','passport'],['la valigia','suitcase'],["l'hotel",'hotel'],['la stazione','station'],['la strada','street'],['la città','city'],['la mappa','map']]},
 {key:'body',name:'Body',w:[['la testa','head'],['la mano','hand'],['il piede','foot'],['il braccio','arm'],['la gamba','leg'],["l'occhio",'eye'],['il naso','nose'],['la bocca','mouth'],["l'orecchio",'ear'],['il cuore','heart'],['il viso','face'],['il dito','finger']]},
 {key:'weather',name:'Weather',w:[['il sole','sun'],['la pioggia','rain'],['la neve','snow'],['il vento','wind'],['la nuvola','cloud'],['il caldo','heat'],['il freddo','cold'],['la tempesta','storm'],['il cielo','sky'],['la luna','moon'],['la stella','star'],['la temperatura','temperature']]},
 {key:'clothes',name:'Clothes',w:[['la camicia','shirt'],['i pantaloni','pants'],['il vestito','dress'],['la scarpa','shoe'],['il cappello','hat'],['la giacca','jacket'],['la gonna','skirt'],['il cappotto','coat'],['i calzini','socks'],['la maglietta','t-shirt'],['la sciarpa','scarf'],['i guanti','gloves']]},
 {key:'time',name:'Time',w:[["l'ora",'hour'],['il minuto','minute'],['il giorno','day'],['la settimana','week'],['il mese','month'],["l'anno",'year'],['oggi','today'],['domani','tomorrow'],['ieri','yesterday'],['la mattina','morning'],['la sera','evening'],['la notte','night']]},
 {key:'home',name:'Home',w:[['la casa','house'],['la porta','door'],['la finestra','window'],['la cucina','kitchen'],['il bagno','bathroom'],['la camera da letto','bedroom'],['il tavolo','table'],['la sedia','chair'],['il letto','bed'],['il divano','sofa'],['il giardino','garden'],['il tetto','roof']]},
 {key:'work',name:'Work',w:[['il lavoro','job / work'],["l'ufficio",'office'],['il capo','boss'],['il collega','colleague'],['il computer','computer'],['la riunione','meeting'],['lo stipendio','salary'],["l'azienda",'company'],["l'email",'email'],['il cliente','client'],['il medico','doctor'],["l'insegnante",'teacher']]},
 {key:'health',name:'Health',w:[['la salute','health'],["l'ospedale",'hospital'],['la medicina','medicine'],['il dolore','pain'],['la febbre','fever'],['il mal di testa','headache'],['la tosse','cough'],['il raffreddore','cold (illness)'],['la farmacia','pharmacy'],["l'ambulanza",'ambulance'],['malato','sick'],['sano','healthy']]},
 {key:'emotions',name:'Emotions',w:[['felice','happy'],['triste','sad'],['arrabbiato','angry'],['stanco','tired'],['spaventato','scared'],['annoiato','bored'],['sorpreso','surprised'],['nervoso','nervous'],['orgoglioso','proud'],['tranquillo','calm'],['geloso','jealous'],['innamorato','in love']]}
];
P.INT={
 basics:[['benvenuto','welcome'],['altrettanto','likewise'],['salute','cheers'],['certo','of course'],['forse','maybe'],['magari','if only / hopefully'],["d'accordo",'okay / agreed'],['ecco','here is'],['piacere','pleased to meet you'],['a presto','see you soon'],['buon viaggio','have a good trip'],['congratulazioni','congratulations']],
 food:[['la verdura','vegetable'],['la frutta','fruit'],['il succo','juice'],['la carne','meat'],['lo zucchero','sugar'],['il sale','salt'],['il dolce','dessert'],['la colazione','breakfast'],['il pranzo','lunch'],['la cena','dinner'],['il burro','butter'],['la birra','beer']],
 animals:[['la tartaruga','turtle'],['la farfalla','butterfly'],['il serpente','snake'],['la scimmia','monkey'],["l'elefante",'elephant'],['la tigre','tiger'],['la rana','frog'],['il lupo','wolf'],['la volpe','fox'],['il delfino','dolphin'],["l'ape",'bee'],['il ragno','spider']],
 colors:[['oro','gold'],['argento','silver'],['scuro','dark'],['chiaro','light (pale)'],['celeste','sky blue'],['beige','beige'],['turchese','turquoise'],['bordeaux','burgundy'],['dorato','golden'],['colorato','colorful'],['trasparente','transparent'],['la sfumatura','shade']],
 numbers:[['undici','eleven'],['dodici','twelve'],['quindici','fifteen'],['venti','twenty'],['trenta','thirty'],['quaranta','forty'],['cinquanta','fifty'],['sessanta','sixty'],['settanta','seventy'],['ottanta','eighty'],['novanta','ninety'],['mille','one thousand']],
 verbs:[['vedere','to see'],['sentire','to hear / feel'],['capire','to understand'],['sapere','to know'],['potere','to be able to'],['volere','to want'],['dovere','to have to'],['dire','to say'],['dare','to give'],['prendere','to take'],['mettere','to put'],['aprire','to open']],
 family:[['il marito','husband'],['la moglie','wife'],['il nipote','nephew / grandson'],['la nipote','niece / granddaughter'],['il genero','son-in-law'],['la nuora','daughter-in-law'],['il cognato','brother-in-law'],['la cognata','sister-in-law'],['i genitori','parents'],['i gemelli','twins'],['il bambino','child'],['il parente','relative']],
 travel:[['il viaggio','trip'],['la prenotazione','reservation'],['la dogana','customs'],['la partenza','departure'],["l'arrivo",'arrival'],['il ritardo','delay'],['il bagaglio','luggage'],['il taxi','taxi'],['la metropolitana','subway'],["l'uscita",'exit'],['il turista','tourist'],['la guida','guide']],
 body:[['la schiena','back'],['la spalla','shoulder'],['il ginocchio','knee'],['il collo','neck'],['la pancia','belly'],['il dente','tooth'],['i capelli','hair'],['la lingua','tongue'],['il gomito','elbow'],['la pelle','skin'],["l'osso",'bone'],['il polso','wrist']],
 weather:[['la nebbia','fog'],['il temporale','thunderstorm'],['il fulmine','lightning'],['il tuono','thunder'],["l'ombrello",'umbrella'],["l'arcobaleno",'rainbow'],['il ghiaccio','ice'],["l'umidità",'humidity'],['la grandine','hail'],['la primavera','spring'],["l'estate",'summer'],["l'autunno",'autumn']],
 clothes:[['la cintura','belt'],['la cravatta','tie'],['gli occhiali','glasses'],['la borsa','bag'],['il portafoglio','wallet'],['il pigiama','pajamas'],['gli stivali','boots'],['il costume da bagno','swimsuit'],["l'orologio",'watch'],['il maglione','sweater'],['le scarpe da ginnastica','sneakers'],["l'impermeabile",'raincoat']],
 time:[['il lunedì','Monday'],['il martedì','Tuesday'],['il mercoledì','Wednesday'],['il giovedì','Thursday'],['il venerdì','Friday'],['il sabato','Saturday'],['la domenica','Sunday'],['il pomeriggio','afternoon'],['adesso','now'],['presto','early / soon'],['tardi','late'],['sempre','always']],
 home:[['il soggiorno','living room'],['il garage','garage'],['le scale','stairs'],['il muro','wall'],['il pavimento','floor'],['il soffitto','ceiling'],['la lampada','lamp'],['lo specchio','mirror'],['la chiave','key'],['il frigorifero','refrigerator'],['il forno','oven'],['la lavatrice','washing machine']],
 work:[['il colloquio','job interview'],['il curriculum','résumé'],["l'orario",'schedule'],['il contratto','contract'],['le ferie','vacation (time off)'],["l'assunzione",'hiring'],['il licenziamento','firing'],['la scrivania','desk'],['la stampante','printer'],['il progetto','project'],['la scadenza','deadline'],["l'operaio",'worker']],
 health:[['la ricetta medica','prescription'],["l'allergia",'allergy'],['la ferita','wound'],["l'infermiere",'nurse'],['il sangue','blood'],['la visita','medical visit'],["l'appuntamento",'appointment'],['la pastiglia','pill'],['il cerotto','bandage'],['il vaccino','vaccine'],['il sintomo','symptom'],['la dieta','diet']],
 emotions:[['contento','glad'],['deluso','disappointed'],['imbarazzato','embarrassed'],['preoccupato','worried'],['entusiasta','excited'],['solo','lonely / alone'],['fiducioso','hopeful'],['stressato','stressed'],['sollevato','relieved'],['confuso','confused'],['curioso','curious'],['grato','grateful']]
};
P.ADV={
 basics:[['tuttavia','however'],['nel frattempo','meanwhile'],['invece','instead / on the other hand'],['sebbene','although'],['senza dubbio','without a doubt'],['quindi','therefore']],
 food:[['il condimento','seasoning / dressing'],['la ricetta','recipe'],['il sapore','flavor'],["l'ingrediente",'ingredient'],['la porzione','portion'],["l'antipasto",'appetizer']],
 animals:[['lo scoiattolo','squirrel'],['il pipistrello','bat'],['la balena','whale'],["l'aquila",'eagle'],['il cervo','deer'],['il cammello','camel']],
 colors:[['scarlatto','scarlet'],['ocra','ochre'],['lilla','lilac'],['avorio','ivory'],['smeraldo','emerald'],['tinta unita','solid color']],
 numbers:[['primo','first'],['secondo','second'],['terzo','third'],['la metà','half'],['doppio','double'],['il centinaio','about a hundred']],
 verbs:[['raggiungere','to reach'],['ricordare','to remember'],['dimenticare','to forget'],['scegliere','to choose'],['offrire','to offer'],['mantenere','to keep / maintain']],
 family:[['il suocero','father-in-law'],['la suocera','mother-in-law'],['il patrigno','stepfather'],['la matrigna','stepmother'],['il pronipote','great-grandchild'],['la parentela','kinship']],
 travel:[["l'itinerario",'itinerary'],['il traghetto','ferry'],['lo scalo','layover'],['il rimborso','refund'],['la frontiera','border'],['la crociera','cruise']],
 body:[['la caviglia','ankle'],['il fegato','liver'],['il polmone','lung'],['il sopracciglio','eyebrow'],['la mascella','jaw'],["l'articolazione",'joint']],
 weather:[["l'inverno",'winter'],['la siccità','drought'],["l'alluvione",'flood'],['il clima','climate'],['il gelo','frost'],['la previsione','forecast']],
 clothes:[['la taglia','size'],["l'abito",'formal outfit / suit'],['la stoffa','fabric'],['il bottone','button'],['la cerniera','zipper'],['la tasca','pocket']],
 time:[['mai','never'],['spesso','often'],['a volte','sometimes'],['il secolo','century'],['fra poco','shortly'],['il fine settimana','weekend']],
 home:[["l'affitto",'rent'],['il vicino','neighbor'],['il condominio','apartment building'],["l'arredamento",'furniture'],['il riscaldamento','heating'],['il trasloco','move (house)']],
 work:[['la promozione','promotion'],["l'incarico",'assignment'],['il fatturato','revenue'],['la trattativa','negotiation'],['il dipendente','employee'],["l'obiettivo",'goal']],
 health:[['la diagnosi','diagnosis'],['la guarigione','recovery'],['il pronto soccorso','emergency room'],["l'intervento chirurgico",'surgery'],['la cura','treatment'],['il dosaggio','dosage']],
 emotions:[['la malinconia','melancholy'],['lo sconforto','dismay'],["l'entusiasmo",'enthusiasm'],['la nostalgia','nostalgia'],['la vergogna','shame'],["l'ansia",'anxiety']]
};

/* ---------- Verbs and tenses ---------- */
P.PRON=['io','tu','lui / lei','noi','loro','voi'];
P.SPK=['io','tu','lui','noi','loro','voi'];
P.CMDLBL=['','tu','Lei','noi','Loro','voi'];
P.TAGS={pres:'PRES',past:'PAST',fut:'FUT',imp:'IMPERFECT',sub:'SUBJUNCTIVE',cond:'CONDITIONAL',cmd:'COMMAND'};
P.TAGN={pres:'present',past:'past (passato prossimo)',fut:'future',imp:'imperfect',sub:'subjunctive',cond:'conditional',cmd:'command'};
P.TENSES=['pres','past','fut','imp','sub','cond','cmd'];
(function(){
  const AVERE=['ho','hai','ha','abbiamo','hanno','avete'],ESSERE=['sono','sei','è','siamo','sono','siete'];
  const FE=['ò','ai','à','emo','anno','ete'],CE=['ei','esti','ebbe','emmo','ebbero','este'];
  // inf, en, present(6), past participle (or [sg,pl] with essere), future stem, imperfect stem, subjunctive(6), command(6, null = none)
  const V=[
   ['parlare','to speak',['parlo','parli','parla','parliamo','parlano','parlate'],'parlato','parler','parla',['parli','parli','parli','parliamo','parlino','parliate'],[null,'parla','parli','parliamo',null,'parlate']],
   ['mangiare','to eat',['mangio','mangi','mangia','mangiamo','mangiano','mangiate'],'mangiato','manger','mangia',['mangi','mangi','mangi','mangiamo','mangino','mangiate'],[null,'mangia','mangi','mangiamo',null,'mangiate']],
   ['vivere','to live',['vivo','vivi','vive','viviamo','vivono','vivete'],'vissuto','vivr','vive',['viva','viva','viva','viviamo','vivano','viviate'],[null,'vivi','viva','viviamo',null,'vivete']],
   ['bere','to drink',['bevo','bevi','beve','beviamo','bevono','bevete'],'bevuto','berr','beve',['beva','beva','beva','beviamo','bevano','beviate'],[null,'bevi','beva','beviamo',null,'bevete']],
   ['scrivere','to write',['scrivo','scrivi','scrive','scriviamo','scrivono','scrivete'],'scritto','scriver','scrive',['scriva','scriva','scriva','scriviamo','scrivano','scriviate'],[null,'scrivi','scriva','scriviamo',null,'scrivete']],
   ['correre','to run',['corro','corri','corre','corriamo','corrono','correte'],'corso','correr','corre',['corra','corra','corra','corriamo','corrano','corriate'],[null,'corri','corra','corriamo',null,'correte']],
   ['leggere','to read',['leggo','leggi','legge','leggiamo','leggono','leggete'],'letto','legger','legge',['legga','legga','legga','leggiamo','leggano','leggiate'],[null,'leggi','legga','leggiamo',null,'leggete']],
   ['essere','to be',['sono','sei','è','siamo','sono','siete'],['stato','stati'],'sar',null,['sia','sia','sia','siamo','siano','siate'],[null,'sii','sia','siamo',null,'siate']],
   ['stare','to be / to stay (how you are)',['sto','stai','sta','stiamo','stanno','state'],['stato','stati'],'star','sta',['stia','stia','stia','stiamo','stiano','stiate'],[null,"sta'",'stia','stiamo',null,'state']],
   ['andare','to go',['vado','vai','va','andiamo','vanno','andate'],['andato','andati'],'andr','anda',['vada','vada','vada','andiamo','vadano','andiate'],[null,"va'",'vada','andiamo',null,'andate']],
   ['avere','to have',['ho','hai','ha','abbiamo','hanno','avete'],'avuto','avr','ave',['abbia','abbia','abbia','abbiamo','abbiano','abbiate'],[null,'abbi','abbia','abbiamo',null,'abbiate']],
   ['volere','to want',['voglio','vuoi','vuole','vogliamo','vogliono','volete'],'voluto','vorr','vole',['voglia','voglia','voglia','vogliamo','vogliano','vogliate'],[null,'vogli','voglia','vogliamo',null,'vogliate']],
   ['dormire','to sleep',['dormo','dormi','dorme','dormiamo','dormono','dormite'],'dormito','dormir','dormi',['dorma','dorma','dorma','dormiamo','dormano','dormiate'],[null,'dormi','dorma','dormiamo',null,'dormite']],
   ['fare','to do / make',['faccio','fai','fa','facciamo','fanno','fate'],'fatto','far','face',['faccia','faccia','faccia','facciamo','facciano','facciate'],[null,"fa'",'faccia','facciamo',null,'fate']]
  ];
  const IMPE=['vo','vi','va','vamo','vano','vate'];
  P.VERBS=V.map(([inf,en,pres,pp,fs,is,sub,cmd])=>{
    const ess=Array.isArray(pp);
    const past=ess?ESSERE.map((a,i)=>a+' '+(i>=3?pp[1]:pp[0])):AVERE.map(a=>a+' '+pp);
    const imp=is===null?['ero','eri','era','eravamo','erano','eravate']:IMPE.map(e=>is+e);
    return {inf,en,f:pres.slice(0,5),F:{pres:pres.slice(),past,fut:FE.map(e=>fs+e),imp,sub,cond:CE.map(e=>fs+e),cmd}};
  });
})();

/* ---------- Word-order puzzles ---------- */
P.BUILD=[
 {t:['Io','bevo','acqua'],en:'I drink water.'},
 {t:['Lei','mangia','una','mela'],en:'She eats an apple.'},
 {t:['Noi','abitiamo','a','Roma'],en:'We live in Rome.'},
 {t:['Tu','parli','italiano'],en:'You speak Italian.'},
 {t:['Il','gatto','dorme','sul','divano'],en:'The cat sleeps on the sofa.'},
 {t:['Mia','madre','cucina','la','cena'],en:'My mother cooks dinner.'},
 {t:['Oggi','fa','molto','caldo'],en:'Today it is very hot.'},
 {t:['Vorrei','un','caffè','per','favore'],en:'I would like a coffee, please.'},
 {t:['Dove','è','la','stazione?'],en:'Where is the station?'},
 {t:['Loro','vanno','al','mercato'],en:'They go to the market.'},
 {t:['Ho','una','sorella','e','un','fratello'],en:'I have a sister and a brother.'},
 {t:['Il','treno','parte','alle','otto'],en:'The train leaves at eight.'},
 {t:['Voi','leggete','un','libro'],en:'You all read a book.'},
 {t:['Domani','andiamo','al','mare'],en:'Tomorrow we go to the sea.'},
 {t:['Mi','chiamo','Marco'],en:'My name is Marco.'},
 {t:['La','casa','è','molto','grande'],en:'The house is very big.'},
 {t:['Non','capisco','la','domanda'],en:'I do not understand the question.'},
 {t:['Che','ore','sono?'],en:'What time is it?'},
 {t:['Ieri','ho','mangiato','la','pizza'],en:'Yesterday I ate pizza.'},
 {t:['Il','cane','corre','nel','giardino'],en:'The dog runs in the garden.'},
 {t:['Quanto','costa','questo','cappello?'],en:'How much does this hat cost?'},
 {t:['Lui','lavora','in','un','ufficio'],en:'He works in an office.'},
 {t:['Siamo','molto','stanchi','stasera'],en:'We are very tired tonight.'},
 {t:['Abbiamo','una','prenotazione','per','due'],en:'We have a reservation for two.'}
];

/* ---------- Stories (scenes) ---------- */
P.STORY=[
 {name:'Airport',goal:'Check in and find your gate.',
  intro:[['Agent','Buongiorno. Il suo passaporto, per favore.','Good morning. Your passport, please.'],['You','Ecco. Ho una valigia.','Here it is. I have one suitcase.'],['Agent','Il suo gate è il numero cinque.','Your gate is number five.']],
  words:[['il passaporto','passport'],['la valigia','suitcase'],['il biglietto','ticket'],['l\'aereo','plane'],['il gate','gate'],['il volo','flight'],['il bagaglio','luggage'],['l\'uscita','exit'],['l\'arrivo','arrival'],['l\'aeroporto','airport']],
  phr:[['Il suo biglietto, per favore','Your ticket, please'],['Ho una valigia','I have one suitcase'],['Il mio volo parte alle otto','My flight leaves at eight'],['Dov\'è il gate cinque?','Where is gate five?'],['Ho bisogno del mio passaporto','I need my passport']],
  build:[{t:['Ho','bisogno','del','mio','passaporto'],en:'I need my passport.'},{t:['Dov\'è','il','gate?'],en:'Where is the gate?'}],
  boss:{s:'Il mio volo ___ alle otto.',a:'parte',d:['parto','partono','partire'],en:'My flight leaves at eight.'}},
 {name:'Hotel',goal:'Check in and ask about your room.',
  intro:[['Clerk','Buonasera. Ha una prenotazione?','Good evening. Do you have a reservation?'],['You','Sì, a nome Rossi. Per due notti.','Yes, under Rossi. For two nights.'],['Clerk','La sua camera è al secondo piano.','Your room is on the second floor.']],
  words:[['la camera','room'],['la chiave','key'],['la prenotazione','reservation'],['la notte','night'],['il piano','floor'],['l\'ascensore','elevator'],['la colazione','breakfast'],['il conto','bill'],['l\'asciugamano','towel'],['il letto','bed']],
  phr:[['Ho una prenotazione','I have a reservation'],['A che ora è la colazione?','What time is breakfast?'],['Vorrei una camera doppia','I would like a double room'],['La chiave, per favore','The key, please'],['Il conto, per favore','The bill, please']],
  build:[{t:['Vorrei','una','camera','doppia'],en:'I would like a double room.'},{t:['A','che','ora','è','la','colazione?'],en:'What time is breakfast?'}],
  boss:{s:'Noi ___ una prenotazione per due notti.',a:'abbiamo',d:['avete','hanno','avere'],en:'We have a reservation for two nights.'}},
 {name:'Restaurant',goal:'Order a meal and pay.',
  intro:[['Waiter','Buonasera. Cosa desiderate?','Good evening. What would you like?'],['You','Vorrei la pasta e dell\'acqua, per favore.','I would like the pasta and some water, please.'],['Waiter','Subito. Vi porto il menù.','Right away. I will bring you the menu.']],
  words:[['il menù','menu'],['il tavolo','table'],['il cameriere','waiter'],['il conto','bill'],['la forchetta','fork'],['il coltello','knife'],['il bicchiere','glass'],['il piatto','plate'],['il vino','wine'],['il dolce','dessert']],
  phr:[['Un tavolo per due','A table for two'],['Il menù, per favore','The menu, please'],['Vorrei la pasta','I would like the pasta'],['Il conto, per favore','The check, please'],['Era tutto buonissimo','Everything was delicious']],
  build:[{t:['Un','tavolo','per','due','persone'],en:'A table for two people.'},{t:['Vorrei','un','bicchiere','di','vino'],en:'I would like a glass of wine.'}],
  boss:{s:'Io ___ la pasta, grazie.',a:'prendo',d:['prendi','prende','prendere'],en:'I will have the pasta, thanks.'}},
 {name:'Shopping',goal:'Find the right size and pay.',
  intro:[['Clerk','Buongiorno. Posso aiutarla?','Good morning. May I help you?'],['You','Cerco una giacca nera. Che taglia è questa?','I am looking for a black jacket. What size is this?'],['Clerk','È la quarantaquattro. Costa cinquanta euro.','It is a forty-four. It costs fifty euros.']],
  words:[['la giacca','jacket'],['la taglia','size'],['il negozio','shop'],['il prezzo','price'],['il camerino','fitting room'],['i soldi','money'],['la carta','card'],['lo sconto','discount'],['la borsa','bag'],['il cliente','customer']],
  phr:[['Quanto costa?','How much is it?'],['Posso provarlo?','May I try it on?'],['Che taglia è?','What size is it?'],['Pago con la carta','I pay by card'],['È troppo caro','It is too expensive']],
  build:[{t:['Quanto','costa','questa','giacca?'],en:'How much is this jacket?'},{t:['Pago','con','la','carta'],en:'I pay by card.'}],
  boss:{s:'Questa giacca ___ cinquanta euro.',a:'costa',d:['costo','costano','costare'],en:'This jacket costs fifty euros.'}},
 {name:'Getting around',goal:'Ask for directions and ride the bus.',
  intro:[['You','Scusi, dov\'è la stazione?','Excuse me, where is the station?'],['Local','Vada dritto e poi giri a destra.','Go straight and then turn right.'],['You','Grazie mille!','Thank you very much!']],
  words:[['la stazione','station'],['la fermata','stop'],['a destra','to the right'],['a sinistra','to the left'],['dritto','straight'],['la strada','street'],['l\'angolo','corner'],['vicino','near'],['lontano','far'],['la piazza','square']],
  phr:[['Dov\'è la stazione?','Where is the station?'],['Gira a destra','Turn right'],['Vai dritto','Go straight'],['È lontano?','Is it far?'],['È qui vicino','It is close by']],
  build:[{t:['Dov\'è','la','fermata','dell\'autobus?'],en:'Where is the bus stop?'},{t:['Giri','a','sinistra','alla','piazza'],en:'Turn left at the square.'}],
  boss:{s:'Tu ___ dritto fino alla piazza.',a:'vai',d:['vado','va','andare'],en:'You go straight to the square.'}},
 {name:'Health',goal:'Explain what hurts at the pharmacy.',
  intro:[['Pharmacist','Buongiorno. Come si sente?','Good morning. How do you feel?'],['You','Ho mal di testa e un po\' di febbre.','I have a headache and a little fever.'],['Pharmacist','Prenda questa medicina due volte al giorno.','Take this medicine twice a day.']],
  words:[['la farmacia','pharmacy'],['la medicina','medicine'],['la febbre','fever'],['il dolore','pain'],['la tosse','cough'],['il medico','doctor'],['l\'ospedale','hospital'],['malato','sick'],['la pastiglia','pill'],['la gola','throat']],
  phr:[['Mi fa male la testa','My head hurts'],['Ho la febbre','I have a fever'],['Mi sento male','I feel sick'],['Ho bisogno di un medico','I need a doctor'],['Dov\'è la farmacia?','Where is the pharmacy?']],
  build:[{t:['Mi','fa','male','la','gola'],en:'My throat hurts.'},{t:['Ho','bisogno','di','un','medico'],en:'I need a doctor.'}],
  boss:{s:'Io ___ la febbre da ieri.',a:'ho',d:['hai','ha','avere'],en:'I have had a fever since yesterday.'}},
 {name:'Meeting people',goal:'Introduce yourself and make small talk.',
  intro:[['Anna','Ciao! Mi chiamo Anna. E tu?','Hi! My name is Anna. And you?'],['You','Piacere, io sono Marco. Sono di Milano.','Nice to meet you, I am Marco. I am from Milan.'],['Anna','Che bello! Io vivo a Roma.','How nice! I live in Rome.']],
  words:[['il nome','name'],['l\'amico','friend'],['la città','city'],['il paese','country'],['il lavoro','job'],['la lingua','language'],['piacere','nice to meet you'],['insieme','together'],['il mondo','world'],['il tempo libero','free time']],
  phr:[['Mi chiamo Marco','My name is Marco'],['Di dove sei?','Where are you from?'],['Piacere di conoscerti','Nice to meet you'],['Parli inglese?','Do you speak English?'],['Che lavoro fai?','What do you do for work?']],
  build:[{t:['Sono','di','Milano'],en:'I am from Milan.'},{t:['Che','lavoro','fai?'],en:'What do you do for work?'}],
  boss:{s:'Lei ___ a Roma da cinque anni.',a:'vive',d:['vivo','vivi','vivere'],en:'She has lived in Rome for five years.'}},
 {name:'Café',goal:'Order a coffee and a pastry.',
  intro:[['Barista','Buongiorno! Cosa prende?','Good morning! What will you have?'],['You','Un cappuccino e un cornetto, per favore.','A cappuccino and a croissant, please.'],['Barista','Sono tre euro e cinquanta.','That is three euros fifty.']],
  words:[['il cappuccino','cappuccino'],['il cornetto','croissant'],['il bancone','counter'],['lo scontrino','receipt'],['lo zucchero','sugar'],['il latte','milk'],['il tè','tea'],['il bicchiere','glass'],['la tazza','cup'],['la mancia','tip']],
  phr:[['Un caffè, per favore','A coffee, please'],['Cosa prende?','What will you have?'],['Con o senza zucchero?','With or without sugar?'],['Da portare via','To go'],['Quant\'è?','How much is it?']],
  build:[{t:['Un','caffè','senza','zucchero'],en:'A coffee without sugar.'},{t:['Prendo','un','cappuccino','e','un','cornetto'],en:'I will have a cappuccino and a croissant.'}],
  boss:{s:'Io ___ un cappuccino, per favore.',a:'prendo',d:['prendi','prende','prendere'],en:'I will have a cappuccino, please.'}}
];

P.STORY.push(
 {name:'Making plans',goal:'Agree on a time and place to meet.',
  intro:[['Luca','Sei libero sabato sera?','Are you free on Saturday evening?'],['You','Sì! Che cosa facciamo?','Yes! What shall we do?'],['Luca','Andiamo al cinema, poi a cena. Alle otto?','Let us go to the cinema, then dinner. At eight?']],
  words:[['il programma','plan'],['libero','free'],['occupato','busy'],['il cinema','cinema'],['la cena','dinner'],['il sabato','Saturday'],['insieme','together'],['l\'appuntamento','appointment'],['il posto','place'],['l\'invito','invitation']],
  phr:[['Sei libero stasera?','Are you free tonight?'],['Che cosa facciamo?','What shall we do?'],['Ci vediamo alle otto','See you at eight'],['Va bene per me','That works for me'],['Purtroppo sono occupato','Unfortunately I am busy']],
  build:[{t:['Ci','vediamo','davanti','al','cinema'],en:'We meet in front of the cinema.'},{t:['Sabato','sera','sono','libero'],en:'On Saturday evening I am free.'}],
  boss:{s:'Domani noi ___ al cinema.',a:'andiamo',d:['andate','vanno','andare'],en:'Tomorrow we are going to the cinema.'}},
 {name:'At work',goal:'Talk about your job and a meeting.',
  intro:[['Boss','Buongiorno. La riunione è alle dieci.','Good morning. The meeting is at ten.'],['You','Ho già preparato i documenti.','I have already prepared the documents.'],['Boss','Perfetto. Il cliente arriva tra poco.','Perfect. The client arrives shortly.']],
  words:[['la riunione','meeting'],['il documento','document'],['il cliente','client'],['il collega','colleague'],['la scadenza','deadline'],['il progetto','project'],['lo stipendio','salary'],['l\'ufficio','office'],['il computer','computer'],['la scrivania','desk']],
  phr:[['La riunione è alle dieci','The meeting is at ten'],['Lavoro in un ufficio','I work in an office'],['Ho una scadenza domani','I have a deadline tomorrow'],['Mi può mandare un\'email?','Can you send me an email?'],['Il mio capo è molto gentile','My boss is very kind']],
  build:[{t:['Ho','una','riunione','con','il','cliente'],en:'I have a meeting with the client.'},{t:['Lavoro','con','dei','colleghi','simpatici'],en:'I work with nice colleagues.'}],
  boss:{s:'Il cliente ___ alle dieci.',a:'arriva',d:['arrivo','arrivano','arrivare'],en:'The client arrives at ten.'}},
 {name:'Finding a home',goal:'Ask about a flat and the rent.',
  intro:[['Agent','Buongiorno. Cerca un appartamento?','Good morning. Are you looking for a flat?'],['You','Sì, con due camere. Quanto costa l\'affitto?','Yes, with two bedrooms. How much is the rent?'],['Agent','Settecento euro al mese.','Seven hundred euros a month.']],
  words:[['l\'appartamento','apartment'],['l\'affitto','rent'],['la camera','bedroom'],['la cucina','kitchen'],['il bagno','bathroom'],['il balcone','balcony'],['il vicino','neighbor'],['il contratto','contract'],['il mese','month'],['il piano','floor']],
  phr:[['Cerco un appartamento','I am looking for an apartment'],['Quanto costa l\'affitto?','How much is the rent?'],['Ha il balcone?','Does it have a balcony?'],['Posso vederlo domani?','Can I see it tomorrow?'],['È al terzo piano','It is on the third floor']],
  build:[{t:['Cerco','un','appartamento','in','centro'],en:'I am looking for an apartment downtown.'},{t:['L\'affitto','è','di','settecento','euro'],en:'The rent is seven hundred euros.'}],
  boss:{s:'Io ___ un appartamento con due camere.',a:'cerco',d:['cerchi','cerca','cercare'],en:'I am looking for an apartment with two bedrooms.'}},
 {name:'Supermarket',goal:'Buy groceries and ask where things are.',
  intro:[['You','Scusi, dove sono le uova?','Excuse me, where are the eggs?'],['Clerk','Nel secondo corridoio, vicino al latte.','In the second aisle, next to the milk.'],['You','Grazie. Prendo anche del pane.','Thanks. I will also take some bread.']],
  words:[['il carrello','cart'],['il corridoio','aisle'],['le uova','eggs'],['il pane','bread'],['il latte','milk'],['la frutta','fruit'],['la cassa','checkout'],['il sacchetto','bag'],['lo scontrino','receipt'],['il formaggio','cheese']],
  phr:[['Dove sono le uova?','Where are the eggs?'],['Prendo anche del pane','I will also take some bread'],['Quanto costa un chilo?','How much is a kilo?'],['Alla cassa, per favore','To the checkout, please'],['Ho bisogno di un sacchetto','I need a bag']],
  build:[{t:['Dove','posso','trovare','il','latte?'],en:'Where can I find the milk?'},{t:['Compro','la','frutta','e','la','verdura'],en:'I buy fruit and vegetables.'}],
  boss:{s:'Noi ___ il pane e il latte.',a:'compriamo',d:['compri','comprano','comprare'],en:'We buy the bread and the milk.'}},
 {name:'Phone and tech',goal:'Fix a phone problem and ask for the Wi-Fi.',
  intro:[['You','Scusi, il mio telefono non si carica.','Excuse me, my phone is not charging.'],['Tech','Ha il caricabatterie?','Do you have the charger?'],['You','Sì, ma lo schermo è rotto.','Yes, but the screen is broken.']],
  words:[['il telefono','phone'],['lo schermo','screen'],['il caricabatterie','charger'],['la batteria','battery'],['la password','password'],['il messaggio','message'],['la chiamata','call'],['il computer','computer'],['la rete','network'],['il numero','number']],
  phr:[['Qual è la password del Wi-Fi?','What is the Wi-Fi password?'],['Il telefono non funziona','The phone does not work'],['Mi manda un messaggio?','Will you send me a message?'],['Ho poca batteria','My battery is low'],['Ti chiamo più tardi','I will call you later']],
  build:[{t:['Il','mio','telefono','non','funziona'],en:'My phone does not work.'},{t:['Mi','dai','il','tuo','numero?'],en:'Can you give me your number?'}],
  boss:{s:'Io ___ un messaggio a mia madre.',a:'mando',d:['mandi','manda','mandare'],en:'I send my mother a message.'}},
 {name:'School',goal:'Talk about classes and homework.',
  intro:[['Teacher','Buongiorno ragazzi. Aprite il libro.','Good morning, class. Open your book.'],['You','Professoressa, non ho capito la domanda.','Teacher, I did not understand the question.'],['Teacher','Nessun problema. La ripeto.','No problem. I will repeat it.']],
  words:[['la scuola','school'],['il libro','book'],['il quaderno','notebook'],['la lezione','lesson'],['il compito','homework'],['l\'esame','exam'],['lo studente','student'],['la penna','pen'],['la classe','class'],['la domanda','question']],
  phr:[['Non ho capito','I did not understand'],['Può ripetere, per favore?','Can you repeat, please?'],['Ho un esame domani','I have an exam tomorrow'],['Ho fatto i compiti','I did my homework'],['Che cosa significa?','What does it mean?']],
  build:[{t:['Studio','italiano','ogni','giorno'],en:'I study Italian every day.'},{t:['Il','compito','è','per','domani'],en:'The homework is for tomorrow.'}],
  boss:{s:'Gli studenti ___ un libro in classe.',a:'leggono',d:['leggo','leggiamo','leggere'],en:'The students read a book in class.'}},
 {name:'Party',goal:'Greet friends and offer a gift.',
  intro:[['Host','Benvenuto! Che bello vederti!','Welcome! How nice to see you!'],['You','Buon compleanno! Ho un regalo per te.','Happy birthday! I have a gift for you.'],['Host','Grazie mille! Prendi qualcosa da bere.','Thank you so much! Have something to drink.']],
  words:[['la festa','party'],['il regalo','gift'],['il compleanno','birthday'],['la torta','cake'],['la musica','music'],['ballare','to dance'],['gli amici','friends'],['la bevanda','drink'],['il brindisi','toast'],['l\'invitato','guest']],
  phr:[['Buon compleanno!','Happy birthday!'],['Ho un regalo per te','I have a gift for you'],['Vuoi ballare?','Do you want to dance?'],['Alla tua salute!','To your health!'],['Che bella festa!','What a nice party!']],
  build:[{t:['Tanti','auguri','di','buon','compleanno'],en:'Many happy returns on your birthday.'},{t:['La','torta','è','molto','buona'],en:'The cake is very good.'}],
  boss:{s:'Noi ___ alla festa di Anna.',a:'andiamo',d:['andate','vanno','andare'],en:'We are going to Anna\'s party.'}},
 {name:'Road trip',goal:'Rent a car and ask about the road.',
  intro:[['Agent','Buongiorno. Che macchina desidera?','Good morning. What car would you like?'],['You','Una piccola, per tre giorni.','A small one, for three days.'],['Agent','Ecco le chiavi. Il serbatoio è pieno.','Here are the keys. The tank is full.']],
  words:[['la macchina','car'],['la benzina','gas'],['il serbatoio','tank'],['l\'autostrada','highway'],['il pedaggio','toll'],['la patente','driver\'s license'],['il semaforo','traffic light'],['il parcheggio','parking'],['la mappa','map'],['la strada','road']],
  phr:[['Vorrei noleggiare una macchina','I would like to rent a car'],['Dov\'è il distributore?','Where is the gas station?'],['Il serbatoio è pieno','The tank is full'],['Quanto costa il pedaggio?','How much is the toll?'],['Dove posso parcheggiare?','Where can I park?']],
  build:[{t:['Vorrei','noleggiare','una','macchina','piccola'],en:'I would like to rent a small car.'},{t:['Dov\'è','il','parcheggio?'],en:'Where is the parking lot?'}],
  boss:{s:'Io ___ la macchina per tre giorni.',a:'noleggio',d:['noleggi','noleggia','noleggiare'],en:'I rent the car for three days.'}}
);

/* ---------- Conversations: [group, question, question in English, your reply, reply in English] ---------- */
P.CONVO=[
 ['greet','Come stai?','How are you?','Sto bene, grazie','I am fine, thank you'],
 ['greet','Buonanotte','Good night','A domani','See you tomorrow'],
 ['name','Come ti chiami?','What is your name?','Mi chiamo Anna','My name is Anna'],
 ['place','Di dove sei?','Where are you from?','Sono di Roma','I am from Rome'],
 ['place','Dove abiti?','Where do you live?','Abito in una città','I live in a city'],
 ['age','Quanti anni hai?','How old are you?','Ho venti anni','I am twenty years old'],
 ['yesno','Parli inglese?','Do you speak English?',"Sì, un po'",'Yes, a little'],
 ['time','Che ore sono?','What time is it?','Sono le tre',"It is three o'clock"],
 ['price','Quanto costa?','How much is it?','Costa dieci euro','It costs ten euros'],
 ['bath',"Scusi, dov'è il bagno?",'Excuse me, where is the bathroom?',"È in fondo a destra",'It is at the end on the right'],
 ['food','Cosa vuoi mangiare?','What do you want to eat?','Vorrei una pizza','I would like a pizza'],
 ['thanks','Grazie mille!','Thank you so much!','Prego, di niente','You are welcome, no problem'],
 ['station',"Dov'è la stazione?",'Where is the station?','Vada dritto','Go straight'],
 ['weather','Che tempo fa?','What is the weather like?','Fa freddo e piove','It is cold and rainy'],
 ['go','Dove vai?','Where are you going?','Vado a casa','I am going home'],
 ['health','Come ti senti?','How do you feel?',"Ho un po' di febbre",'I have a bit of a fever'],
 ['hotel','Ha una prenotazione?','Do you have a reservation?','Sì, a nome Rossi','Yes, under Rossi'],
 ['size','Che taglia porta?','What size do you wear?','Porto la quarantaquattro','I wear a forty-four'],
 ['color',"Di che colore è?",'What color is it?','È blu','It is blue'],
 ['date','Che giorno è oggi?','What day is it today?',"Oggi è lunedì",'Today is Monday'],
 ['cafe','Cosa prende?','What will you have?','Un caffè, per favore','A coffee, please'],
 ['pay','Come paga?','How will you pay?','Con la carta','By card'],
 ['phone','Mi dai il tuo numero?','Can you give me your number?','Certo, eccolo','Sure, here it is'],
 ['school','Cosa studi?','What do you study?','Studio medicina','I study medicine'],
 ['party','Vieni alla festa?','Are you coming to the party?','Sì, volentieri','Yes, gladly'],
 ['family','Hai fratelli?','Do you have siblings?','Ho una sorella','I have one sister'],
 ['hobby','Cosa ti piace fare?','What do you like to do?','Mi piace leggere','I like to read'],
 ['wait','Puoi aspettare?','Can you wait?','Certo, nessun problema','Sure, no problem'],
 ['help','Posso aiutarla?','May I help you?','Sì, grazie','Yes, thank you'],
 ['work','Dove lavori?','Where do you work?','Lavoro in un ufficio','I work in an office']
];

/* ---------- Everyday phrases ---------- */
P.PHRASES=[
 {es:'Mi chiamo Anna',en:'My name is Anna'},{es:'Come ti chiami?',en:"What's your name?"},
 {es:'Quanto costa?',en:'How much is it?'},{es:'Il conto, per favore',en:'The check, please'},
 {es:"Dov'è il bagno?",en:"Where's the toilet?"},{es:'Ho fame',en:'I am hungry'},
 {es:'Ho sete',en:'I am thirsty'},{es:'Sono stanco',en:'I am tired'},
 {es:'Non capisco',en:'I do not understand'},{es:'Può ripetere, per favore?',en:'Can you repeat that, please?'},
 {es:'Parli più lentamente',en:'Speak more slowly'},{es:'Non parlo bene italiano',en:'I do not speak Italian well'},
 {es:'Mi può aiutare?',en:'Can you help me?'},{es:'Mi scusi',en:'Excuse me'},
 {es:'Mi dispiace',en:'I am sorry'},{es:'Va bene',en:'Okay'},
 {es:'Che bello!',en:'How lovely!'},{es:'Buon appetito',en:'Enjoy your meal'},
 {es:'Salute!',en:'Cheers!'},{es:'Buon compleanno',en:'Happy birthday'},
 {es:'Buona fortuna',en:'Good luck'},{es:'A domani',en:'See you tomorrow'},
 {es:'Ci vediamo presto',en:'See you soon'},{es:'Che ore sono?',en:'What time is it?'},
 {es:'Che tempo fa?',en:'What is the weather like?'},{es:'Fa caldo',en:'It is hot'},
 {es:'Fa freddo',en:'It is cold'},{es:'Sto bene',en:'I am fine'},
 {es:'Mi piace molto',en:'I like it a lot'},{es:'Non mi piace',en:'I do not like it'},
 {es:'Vorrei un caffè',en:'I would like a coffee'},{es:"Dov'è la stazione?",en:'Where is the station?'},
 {es:'Ho perso la chiave',en:'I lost my key'},{es:'Ho bisogno di aiuto',en:'I need help'},
 {es:'Chiami un medico',en:'Call a doctor'},{es:'Parla inglese?',en:'Do you speak English?'},
 {es:'Sono americano',en:'I am American'},{es:'Piacere di conoscerla',en:'Nice to meet you (formal)'},
 {es:'Molto gentile',en:'Very kind of you'},{es:"Non c'è problema",en:'No problem'},
 {es:'Buon viaggio',en:'Have a good trip'},{es:'Quanto tempo!',en:'Long time no see!'}
];

/* ---------- Boss sentences: s = sentence with ___, a = answer, d = wrong choices, en = translation ---------- */
P.SENTS=[
 {s:'Io ___ acqua.',a:'bevo',d:['bevi','beve','bere'],en:'I drink water.'},
 {s:'Tu ___ italiano.',a:'parli',d:['parlo','parla','parlare'],en:'You speak Italian.'},
 {s:'Lei ___ una mela.',a:'mangia',d:['mangio','mangi','mangiare'],en:'She eats an apple.'},
 {s:'Noi ___ a Roma.',a:'abitiamo',d:['abito','abitate','abitare'],en:'We live in Rome.'},
 {s:'Loro ___ al mercato.',a:'vanno',d:['vado','vai','andare'],en:'They go to the market.'},
 {s:'Io ___ stanco oggi.',a:'sono',d:['sei','siamo','essere'],en:'I am tired today.'},
 {s:'Tu ___ molto gentile.',a:'sei',d:['sono','è','essere'],en:'You are very kind.'},
 {s:'Il gatto ___ sul divano.',a:'dorme',d:['dormo','dormi','dormire'],en:'The cat sleeps on the sofa.'},
 {s:'Voi ___ un libro.',a:'leggete',d:['leggo','leggono','leggere'],en:'You all read a book.'},
 {s:'Lui ___ una sorella.',a:'ha',d:['ho','hai','avere'],en:'He has a sister.'},
 {s:'Noi ___ la pizza stasera.',a:'mangiamo',d:['mangiate','mangiano','mangiare'],en:'We eat pizza tonight.'},
 {s:'Che cosa ___ tu?',a:'fai',d:['faccio','fa','fare'],en:'What do you do?'},
 {s:'Io ___ un caffè, per favore.',a:'prendo',d:['prendi','prende','prendere'],en:'I will have a coffee, please.'},
 {s:'Ieri io ___ mangiato la pizza.',a:'ho',d:['hai','ha','sono'],en:'Yesterday I ate pizza.'},
 {s:'Domani noi ___ al mare.',a:'andiamo',d:['andate','vanno','andare'],en:'Tomorrow we go to the sea.'},
 {s:'Ieri lei ___ andata al cinema.',a:'è',d:['ha','hai','sono'],en:'Yesterday she went to the cinema.'},
 {s:'La casa ___ molto grande.',a:'è',d:['sono','sei','siamo'],en:'The house is very big.'},
 {s:'Le mele ___ rosse.',a:'sono',d:['è','sei','siamo'],en:'The apples are red.'},
 {s:'Il treno ___ alle otto.',a:'parte',d:['parto','partono','partire'],en:'The train leaves at eight.'},
 {s:'Mia madre ___ la cena.',a:'cucina',d:['cucino','cucini','cucinare'],en:'My mother cooks dinner.'},
 {s:'Noi ___ molto stanchi.',a:'siamo',d:['sono','siete','essere'],en:'We are very tired.'},
 {s:'Voi ___ a casa?',a:'siete',d:['siamo','sono','essere'],en:'Are you all at home?'},
 {s:'Loro ___ due figli.',a:'hanno',d:['abbiamo','avete','avere'],en:'They have two children.'},
 {s:'Quando ero piccolo, ___ a Napoli.',a:'abitavo',d:['abito','abiterò','abitare'],en:'When I was little, I lived in Naples.'},
 {s:'Da bambino io ___ sempre il gelato.',a:'mangiavo',d:['mangio','mangerò','mangiare'],en:'As a child I always ate ice cream.'},
 {s:"L'anno prossimo io ___ in Italia.",a:'andrò',d:['andavo','andiamo','andare'],en:'Next year I will go to Italy.'},
 {s:'Se avessi tempo, ___ di più.',a:'leggerei',d:['leggo','leggevo','leggere'],en:'If I had time, I would read more.'},
 {s:'Penso che lui ___ ragione.',a:'abbia',d:['ho','hai','avere'],en:'I think he is right.'},
 {s:'È importante che tu ___ italiano.',a:'parli',d:['parlo','parla','parlare'],en:'It is important that you speak Italian.'},
 {s:'___ casa è grande.',a:'La',d:['Il','Lo','Un'],en:'The house is big.'},
 {s:'___ libro è sul tavolo.',a:'Il',d:['La','Le','Una'],en:'The book is on the table.'},
 {s:'Ho ___ sorella e due fratelli.',a:'una',d:['un','uno','le'],en:'I have one sister and two brothers.'},
 {s:'Vado ___ scuola ogni giorno.',a:'a',d:['in','di','su'],en:'I go to school every day.'},
 {s:'Abito ___ Italia.',a:'in',d:['a','di','su'],en:'I live in Italy.'},
 {s:'Il caffè è ___ tavolo.',a:'sul',d:['nel','dal','del'],en:'The coffee is on the table.'},
 {s:'Vengo ___ Roma.',a:'da',d:['a','in','su'],en:'I come from Rome.'},
 {s:'Questo regalo è ___ te.',a:'per',d:['da','su','tra'],en:'This gift is for you.'},
 {s:'Mia sorella è ___ simpatica.',a:'molto',d:['molti','tanta','troppi'],en:'My sister is very nice.'},
 {s:'Io non ___ capito niente.',a:'ho',d:['hai','ha','sono'],en:'I did not understand anything.'},
 {s:'Che ore ___?',a:'sono',d:['è','sei','siamo'],en:'What time is it?'}
];
window.PACKS.it=P;
})();
