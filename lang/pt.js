/* Português Invaders: Portuguese (Brazilian) content pack for Español Invaders.
   Drafted by Claude. A native-speaker review is recommended before this is treated as final.
   Field names follow the engine: es = the language being learned (here Portuguese), en = English. */
(function(){
'use strict';
window.PACKS=window.PACKS||{};
const P={};
P.meta={code:'pt',name:'Portuguese',native:'Português',t1:'PORTUGUÊS',t2:'INVADERS',loc:'pt-BR',vre:'^pt',col:'#4dff7a',test:'O cachorro corre rápido pela estrada. Rosa quer arroz.',example:'o cachorro = dog\na casa = house\no livro = book'};
P.bossNames={fill:'O CAPITÃO',trans:'A TRADUTORA',listen:'O ESPIÃO',verb:'O CAMALEÃO'};
P.regions={names:['Brazil','Portugal'],loc2:'pt-PT',alt:{PRON:{1:'tu'},SPK:{1:'tu'},CMDLBL:{1:'tu'}}};
/* Portugal wording: shown instead of the Brazilian word when Portugal is selected */
P.ESP={'o ônibus':'o autocarro','o trem':'o comboio','o café da manhã':'o pequeno-almoço','o suco':'o sumo','o celular':'o telemóvel','o banheiro':'a casa de banho','a geladeira':'o frigorífico','o cachorro':'o cão','o tênis':'os ténis','a calça':'as calças','a sacola':'o saco','o suéter':'a camisola','o maiô':'o fato de banho','o ponto de ônibus':'a paragem de autocarro','o aluguel':'o aluguer','a passagem':'o bilhete','o garçom':'o empregado de mesa','o cardápio':'a ementa','a xícara':'a chávena','a rodovia':'a autoestrada','o pedágio':'a portagem','a carteira de motorista':'a carta de condução','o estacionamento':'o parque de estacionamento','a tela':'o ecrã','a senha':'a palavra-passe','a ligação':'a chamada','a lição de casa':'o trabalho de casa','o caixa':'a caixa','o e-mail':'o email'};

P.RAW=[
 {key:'basics',name:'Basics',w:[['oi','hello'],['tchau','goodbye'],['obrigado','thank you'],['por favor','please'],['sim','yes'],['não','no'],['bom dia','good morning'],['boa noite','good night'],['de nada',"you're welcome"],['desculpe','excuse me / sorry'],['boa tarde','good afternoon'],['tudo bem?','how are you?']]},
 {key:'food',name:'Food',w:[['o pão','bread'],['a água','water'],['o leite','milk'],['a maçã','apple'],['o queijo','cheese'],['o frango','chicken'],['o arroz','rice'],['a sopa','soup'],['o ovo','egg'],['o peixe','fish'],['o macarrão','pasta'],['o café','coffee']]},
 {key:'animals',name:'Animals',w:[['o cachorro','dog'],['o gato','cat'],['o cavalo','horse'],['a vaca','cow'],['o pássaro','bird'],['o pato','duck'],['o coelho','rabbit'],['o urso','bear'],['o rato','mouse'],['o porco','pig'],['a ovelha','sheep'],['o leão','lion']]},
 {key:'colors',name:'Colors',w:[['vermelho','red'],['azul','blue'],['verde','green'],['amarelo','yellow'],['preto','black'],['branco','white'],['roxo','purple'],['rosa','pink'],['cinza','gray'],['marrom','brown'],['laranja','orange'],['azul-claro','light blue']]},
 {key:'numbers',name:'Numbers',w:[['um','one'],['dois','two'],['três','three'],['quatro','four'],['cinco','five'],['seis','six'],['sete','seven'],['oito','eight'],['nove','nine'],['dez','ten'],['cem','one hundred'],['zero','zero']]},
 {key:'verbs',name:'Verbs',w:[['falar','to speak'],['comer','to eat'],['beber','to drink'],['viver','to live'],['escrever','to write'],['correr','to run'],['ler','to read'],['dormir','to sleep'],['ir','to go'],['vir','to come'],['fazer','to do / make'],['ter','to have']]},
 {key:'family',name:'Family',w:[['a mãe','mother'],['o pai','father'],['o irmão','brother'],['a irmã','sister'],['o filho','son'],['a filha','daughter'],['o avô','grandfather'],['a avó','grandmother'],['o tio','uncle'],['a tia','aunt'],['o primo','cousin (male)'],['a família','family']]},
 {key:'travel',name:'Travel',w:[['o aeroporto','airport'],['o avião','plane'],['o trem','train'],['o ônibus','bus'],['a passagem','ticket'],['o passaporte','passport'],['a mala','suitcase'],['o hotel','hotel'],['a estação','station'],['a rua','street'],['a cidade','city'],['o mapa','map']]},
 {key:'body',name:'Body',w:[['a cabeça','head'],['a mão','hand'],['o pé','foot'],['o braço','arm'],['a perna','leg'],['o olho','eye'],['o nariz','nose'],['a boca','mouth'],['a orelha','ear'],['o coração','heart'],['o rosto','face'],['o dedo','finger']]},
 {key:'weather',name:'Weather',w:[['o sol','sun'],['a chuva','rain'],['a neve','snow'],['o vento','wind'],['a nuvem','cloud'],['o calor','heat'],['o frio','cold'],['a tempestade','storm'],['o céu','sky'],['a lua','moon'],['a estrela','star'],['a temperatura','temperature']]},
 {key:'clothes',name:'Clothes',w:[['a camisa','shirt'],['a calça','pants'],['o vestido','dress'],['o sapato','shoe'],['o chapéu','hat'],['a jaqueta','jacket'],['a saia','skirt'],['o casaco','coat'],['as meias','socks'],['a camiseta','t-shirt'],['o cachecol','scarf'],['as luvas','gloves']]},
 {key:'time',name:'Time',w:[['a hora','hour'],['o minuto','minute'],['o dia','day'],['a semana','week'],['o mês','month'],['o ano','year'],['hoje','today'],['amanhã','tomorrow'],['ontem','yesterday'],['a manhã','morning'],['a tarde','afternoon'],['a noite','night']]},
 {key:'home',name:'Home',w:[['a casa','house'],['a porta','door'],['a janela','window'],['a cozinha','kitchen'],['o banheiro','bathroom'],['o quarto','bedroom'],['a mesa','table'],['a cadeira','chair'],['a cama','bed'],['o sofá','sofa'],['o jardim','garden'],['o telhado','roof']]},
 {key:'work',name:'Work',w:[['o trabalho','job / work'],['o escritório','office'],['o chefe','boss'],['o colega','colleague'],['o computador','computer'],['a reunião','meeting'],['o salário','salary'],['a empresa','company'],['o e-mail','email'],['o cliente','client'],['o médico','doctor'],['o professor','teacher']]},
 {key:'health',name:'Health',w:[['a saúde','health'],['o hospital','hospital'],['o remédio','medicine'],['a dor','pain'],['a febre','fever'],['a dor de cabeça','headache'],['a tosse','cough'],['o resfriado','cold (illness)'],['a farmácia','pharmacy'],['a ambulância','ambulance'],['doente','sick'],['saudável','healthy']]},
 {key:'emotions',name:'Emotions',w:[['feliz','happy'],['triste','sad'],['bravo','angry'],['cansado','tired'],['assustado','scared'],['entediado','bored'],['surpreso','surprised'],['nervoso','nervous'],['orgulhoso','proud'],['calmo','calm'],['ciumento','jealous'],['apaixonado','in love']]}
];
P.INT={
 basics:[['bem-vindo','welcome'],['igualmente','likewise'],['saúde','cheers'],['claro','of course'],['talvez','maybe'],['tomara','hopefully'],['combinado','agreed'],['aqui está','here is'],['prazer','pleased to meet you'],['até logo','see you soon'],['boa viagem','have a good trip'],['parabéns','congratulations']],
 food:[['o legume','vegetable'],['a fruta','fruit'],['o suco','juice'],['a carne','meat'],['o açúcar','sugar'],['o sal','salt'],['a sobremesa','dessert'],['o café da manhã','breakfast'],['o almoço','lunch'],['o jantar','dinner'],['a manteiga','butter'],['a cerveja','beer']],
 animals:[['a tartaruga','turtle'],['a borboleta','butterfly'],['a cobra','snake'],['o macaco','monkey'],['o elefante','elephant'],['o tigre','tiger'],['o sapo','frog'],['o lobo','wolf'],['a raposa','fox'],['o golfinho','dolphin'],['a abelha','bee'],['a aranha','spider']],
 colors:[['dourado','gold'],['prateado','silver'],['escuro','dark'],['pálido','pale'],['turquesa','turquoise'],['bege','beige'],['bordô','burgundy'],['colorido','colorful'],['transparente','transparent'],['a cor','color'],['o tom','shade'],['listrado','striped']],
 numbers:[['onze','eleven'],['doze','twelve'],['quinze','fifteen'],['vinte','twenty'],['trinta','thirty'],['quarenta','forty'],['cinquenta','fifty'],['sessenta','sixty'],['setenta','seventy'],['oitenta','eighty'],['noventa','ninety'],['mil','one thousand']],
 verbs:[['ver','to see'],['ouvir','to hear'],['entender','to understand'],['saber','to know'],['poder','to be able to'],['querer','to want'],['dever','to have to / owe'],['dizer','to say'],['dar','to give'],['pegar','to take'],['pôr','to put'],['abrir','to open']],
 family:[['o marido','husband'],['a esposa','wife'],['o sobrinho','nephew'],['a sobrinha','niece'],['o genro','son-in-law'],['a nora','daughter-in-law'],['o cunhado','brother-in-law'],['a cunhada','sister-in-law'],['os pais','parents'],['os gêmeos','twins'],['a criança','child'],['o parente','relative']],
 travel:[['a viagem','trip'],['a reserva','reservation'],['a alfândega','customs'],['a partida','departure'],['a chegada','arrival'],['o atraso','delay'],['a bagagem','luggage'],['o táxi','taxi'],['o metrô','subway'],['a saída','exit'],['o turista','tourist'],['o guia','guide']],
 body:[['as costas','back'],['o ombro','shoulder'],['o joelho','knee'],['o pescoço','neck'],['a barriga','belly'],['o dente','tooth'],['o cabelo','hair'],['a língua','tongue'],['o cotovelo','elbow'],['a pele','skin'],['o osso','bone'],['o pulso','wrist']],
 weather:[['a neblina','fog'],['a trovoada','thunderstorm'],['o relâmpago','lightning'],['o trovão','thunder'],['o guarda-chuva','umbrella'],['o arco-íris','rainbow'],['o gelo','ice'],['a umidade','humidity'],['o granizo','hail'],['a primavera','spring'],['o verão','summer'],['o outono','autumn']],
 clothes:[['o cinto','belt'],['a gravata','tie'],['os óculos','glasses'],['a bolsa','bag'],['a carteira','wallet'],['o pijama','pajamas'],['as botas','boots'],['o maiô','swimsuit'],['o relógio','watch'],['o suéter','sweater'],['o tênis','sneakers'],['a capa de chuva','raincoat']],
 time:[['a segunda-feira','Monday'],['a terça-feira','Tuesday'],['a quarta-feira','Wednesday'],['a quinta-feira','Thursday'],['a sexta-feira','Friday'],['o sábado','Saturday'],['o domingo','Sunday'],['agora','now'],['cedo','early'],['tarde','late'],['sempre','always'],['depois','afterwards']],
 home:[['a sala','living room'],['a garagem','garage'],['a escada','stairs'],['a parede','wall'],['o chão','floor'],['o teto','ceiling'],['o abajur','lamp'],['o espelho','mirror'],['a chave','key'],['a geladeira','refrigerator'],['o forno','oven'],['a máquina de lavar','washing machine']],
 work:[['a entrevista','job interview'],['o currículo','résumé'],['o horário','schedule'],['o contrato','contract'],['as férias','vacation (time off)'],['a contratação','hiring'],['a demissão','firing'],['a escrivaninha','desk'],['a impressora','printer'],['o projeto','project'],['o prazo','deadline'],['o trabalhador','worker']],
 health:[['a receita médica','prescription'],['a alergia','allergy'],['o ferimento','wound'],['o enfermeiro','nurse'],['o sangue','blood'],['a consulta','medical visit'],['o agendamento','appointment'],['o comprimido','pill'],['o curativo','bandage'],['a vacina','vaccine'],['o sintoma','symptom'],['a dieta','diet']],
 emotions:[['contente','glad'],['decepcionado','disappointed'],['envergonhado','embarrassed'],['preocupado','worried'],['animado','excited'],['sozinho','lonely / alone'],['esperançoso','hopeful'],['estressado','stressed'],['aliviado','relieved'],['confuso','confused'],['curioso','curious'],['grato','grateful']]
};
P.ADV={
 basics:[['porém','however'],['enquanto isso','meanwhile'],['em vez disso','instead'],['embora','although'],['sem dúvida','without a doubt'],['portanto','therefore']],
 food:[['o tempero','seasoning'],['a receita','recipe'],['o sabor','flavor'],['o ingrediente','ingredient'],['a porção','portion'],['a entrada','appetizer']],
 animals:[['o esquilo','squirrel'],['o morcego','bat'],['a baleia','whale'],['a águia','eagle'],['o cervo','deer'],['o camelo','camel']],
 colors:[['escarlate','scarlet'],['ocre','ochre'],['lilás','lilac'],['marfim','ivory'],['esmeralda','emerald'],['liso','solid color']],
 numbers:[['primeiro','first'],['segundo','second'],['terceiro','third'],['a metade','half'],['o dobro','double'],['cerca de cem','about a hundred']],
 verbs:[['alcançar','to reach'],['lembrar','to remember'],['esquecer','to forget'],['escolher','to choose'],['oferecer','to offer'],['manter','to keep / maintain']],
 family:[['o sogro','father-in-law'],['a sogra','mother-in-law'],['o padrasto','stepfather'],['a madrasta','stepmother'],['o bisneto','great-grandchild'],['o parentesco','kinship']],
 travel:[['o roteiro','itinerary'],['a balsa','ferry'],['a escala','layover'],['o reembolso','refund'],['a fronteira','border'],['o cruzeiro','cruise']],
 body:[['o tornozelo','ankle'],['o fígado','liver'],['o pulmão','lung'],['a sobrancelha','eyebrow'],['a mandíbula','jaw'],['a articulação','joint']],
 weather:[['o inverno','winter'],['a seca','drought'],['a enchente','flood'],['o clima','climate'],['a geada','frost'],['a previsão','forecast']],
 clothes:[['o tamanho','size'],['o terno','suit'],['o tecido','fabric'],['o botão','button'],['o zíper','zipper'],['o bolso','pocket']],
 time:[['nunca','never'],['frequentemente','often'],['às vezes','sometimes'],['o século','century'],['daqui a pouco','shortly'],['o fim de semana','weekend']],
 home:[['o aluguel','rent'],['o vizinho','neighbor'],['o prédio','apartment building'],['a mobília','furniture'],['o aquecimento','heating'],['a mudança','move (house)']],
 work:[['a promoção','promotion'],['a tarefa','assignment'],['o faturamento','revenue'],['a negociação','negotiation'],['o funcionário','employee'],['o objetivo','goal']],
 health:[['o diagnóstico','diagnosis'],['a recuperação','recovery'],['o pronto-socorro','emergency room'],['a cirurgia','surgery'],['o tratamento','treatment'],['a dosagem','dosage']],
 emotions:[['a melancolia','melancholy'],['o desânimo','dismay'],['o entusiasmo','enthusiasm'],['a saudade','longing / nostalgia'],['a vergonha','shame'],['a ansiedade','anxiety']]
};

/* ---------- Verbs and tenses (five persons: eu, você, ele/ela, nós, eles/elas) ---------- */
P.PRON=['eu','você','ele / ela','nós','eles / elas'];
P.SPK=['eu','você','ele','nós','eles'];
P.CMDLBL=['','você','','nós','vocês'];
P.TAGS={pres:'PRES',past:'PAST',fut:'FUT',imp:'IMPERFECT',sub:'SUBJUNCTIVE',cond:'CONDITIONAL',cmd:'COMMAND'};
P.TAGN={pres:'present',past:'past (pretérito perfeito)',fut:'future',imp:'imperfect',sub:'subjunctive',cond:'conditional',cmd:'command'};
P.TENSES=['pres','past','fut','imp','sub','cond','cmd'];
(function(){
  const FE=['ei','á','á','emos','ão'],CE=['ia','ia','ia','íamos','iam'];
  // inf, en, present, past, subjunctive, future stem (default = infinitive), imperfect (explicit if irregular)
  const V=[
   ['falar','to speak',['falo','fala','fala','falamos','falam'],['falei','falou','falou','falamos','falaram'],['fale','fale','fale','falemos','falem']],
   ['comer','to eat',['como','come','come','comemos','comem'],['comi','comeu','comeu','comemos','comeram'],['coma','coma','coma','comamos','comam']],
   ['viver','to live',['vivo','vive','vive','vivemos','vivem'],['vivi','viveu','viveu','vivemos','viveram'],['viva','viva','viva','vivamos','vivam']],
   ['beber','to drink',['bebo','bebe','bebe','bebemos','bebem'],['bebi','bebeu','bebeu','bebemos','beberam'],['beba','beba','beba','bebamos','bebam']],
   ['escrever','to write',['escrevo','escreve','escreve','escrevemos','escrevem'],['escrevi','escreveu','escreveu','escrevemos','escreveram'],['escreva','escreva','escreva','escrevamos','escrevam']],
   ['correr','to run',['corro','corre','corre','corremos','correm'],['corri','correu','correu','corremos','correram'],['corra','corra','corra','corramos','corram']],
   ['ler','to read',['leio','lê','lê','lemos','leem'],['li','leu','leu','lemos','leram'],['leia','leia','leia','leiamos','leiam']],
   ['ser','to be (what you are)',['sou','é','é','somos','são'],['fui','foi','foi','fomos','foram'],['seja','seja','seja','sejamos','sejam'],null,['era','era','era','éramos','eram']],
   ['estar','to be (how / where you are)',['estou','está','está','estamos','estão'],['estive','esteve','esteve','estivemos','estiveram'],['esteja','esteja','esteja','estejamos','estejam']],
   ['ir','to go',['vou','vai','vai','vamos','vão'],['fui','foi','foi','fomos','foram'],['vá','vá','vá','vamos','vão']],
   ['ter','to have',['tenho','tem','tem','temos','têm'],['tive','teve','teve','tivemos','tiveram'],['tenha','tenha','tenha','tenhamos','tenham'],null,['tinha','tinha','tinha','tínhamos','tinham']],
   ['querer','to want',['quero','quer','quer','queremos','querem'],['quis','quis','quis','quisemos','quiseram'],['queira','queira','queira','queiramos','queiram']],
   ['dormir','to sleep',['durmo','dorme','dorme','dormimos','dormem'],['dormi','dormiu','dormiu','dormimos','dormiram'],['durma','durma','durma','durmamos','durmam']],
   ['fazer','to do / make',['faço','faz','faz','fazemos','fazem'],['fiz','fez','fez','fizemos','fizeram'],['faça','faça','faça','façamos','façam'],'far']
  ];
  // second person singular "tu" (used in Portugal): present, past, subjunctive, command
  const TU={falar:['falas','falaste','fales','fala'],comer:['comes','comeste','comas','come'],viver:['vives','viveste','vivas','vive'],beber:['bebes','bebeste','bebas','bebe'],escrever:['escreves','escreveste','escrevas','escreve'],correr:['corres','correste','corras','corre'],ler:['lês','leste','leias','lê'],ser:['és','foste','sejas','sê'],estar:['estás','estiveste','estejas','está'],ir:['vais','foste','vás','vai'],ter:['tens','tiveste','tenhas','tem'],querer:['queres','quiseste','queiras','quer'],dormir:['dormes','dormiste','durmas','dorme'],fazer:['fazes','fizeste','faças','faz']};
  const IA=['ava','ava','ava','ávamos','avam'],IE=['ia','ia','ia','íamos','iam'];
  P.VERBS=V.map(([inf,en,pres,past,sub,fs,imp0])=>{
    const stem=inf.slice(0,-2),ar=inf.endsWith('ar');
    const imp=imp0||(ar?IA:IE).map(e=>stem+e);
    const fst=fs||inf;
    const tu=TU[inf];
    const G={pres:tu[0],past:tu[1],fut:fst+'ás',imp:imp[1]+'s',sub:tu[2],cond:fst+'ias',cmd:tu[3]};
    return {inf,en,f:pres.slice(),G,F:{pres:pres.slice(),past,fut:FE.map(e=>fst+e),imp,sub,cond:CE.map(e=>fst+e),cmd:[null,sub[1],null,sub[3],sub[4]]}};
  });
})();

P.BUILD=[
 {t:['Eu','bebo','água'],en:'I drink water.'},
 {t:['Ela','come','uma','maçã'],en:'She eats an apple.'},
 {t:['Nós','moramos','em','São','Paulo'],en:'We live in São Paulo.'},
 {t:['Você','fala','português'],en:'You speak Portuguese.'},
 {t:['O','gato','dorme','no','sofá'],en:'The cat sleeps on the sofa.'},
 {t:['Minha','mãe','faz','o','jantar'],en:'My mother makes dinner.'},
 {t:['Hoje','está','muito','quente'],en:'Today it is very hot.'},
 {t:['Eu','queria','um','café','por','favor'],en:'I would like a coffee, please.'},
 {t:['Onde','fica','a','estação?'],en:'Where is the station?'},
 {t:['Eles','vão','ao','mercado'],en:'They go to the market.'},
 {t:['Eu','tenho','uma','irmã','e','um','irmão'],en:'I have a sister and a brother.'},
 {t:['O','trem','sai','às','oito'],en:'The train leaves at eight.'},
 {t:['Vocês','leem','um','livro'],en:'You all read a book.'},
 {t:['Amanhã','vamos','à','praia'],en:'Tomorrow we go to the beach.'},
 {t:['Meu','nome','é','Marcos'],en:'My name is Marcos.'},
 {t:['A','casa','é','muito','grande'],en:'The house is very big.'},
 {t:['Eu','não','entendo','a','pergunta'],en:'I do not understand the question.'},
 {t:['Que','horas','são?'],en:'What time is it?'},
 {t:['Ontem','eu','comi','pizza'],en:'Yesterday I ate pizza.'},
 {t:['O','cachorro','corre','no','jardim'],en:'The dog runs in the garden.'},
 {t:['Quanto','custa','este','chapéu?'],en:'How much does this hat cost?'},
 {t:['Ele','trabalha','em','um','escritório'],en:'He works in an office.'},
 {t:['Estamos','muito','cansados','hoje','à','noite'],en:'We are very tired tonight.'},
 {t:['Temos','uma','reserva','para','dois'],en:'We have a reservation for two.'}
];

P.STORY=[
 {name:'Airport',goal:'Check in and find your gate.',
  intro:[['Agent','Bom dia. Seu passaporte, por favor.','Good morning. Your passport, please.'],['You','Aqui está. Tenho uma mala.','Here it is. I have one suitcase.'],['Agent','Seu portão é o número cinco.','Your gate is number five.']],
  words:[['o passaporte','passport'],['a mala','suitcase'],['a passagem','ticket'],['o avião','plane'],['o portão','gate'],['o voo','flight'],['a bagagem','luggage'],['a saída','exit'],['a chegada','arrival'],['o aeroporto','airport']],
  phr:[['Sua passagem, por favor','Your ticket, please'],['Tenho uma mala','I have one suitcase'],['Meu voo sai às oito','My flight leaves at eight'],['Onde fica o portão cinco?','Where is gate five?'],['Preciso do meu passaporte','I need my passport']],
  build:[{t:['Preciso','do','meu','passaporte'],en:'I need my passport.'},{t:['Onde','fica','o','portão?'],en:'Where is the gate?'}],
  boss:{s:'Meu voo ___ às oito.',a:'sai',d:['saio','saem','sair'],en:'My flight leaves at eight.'}},
 {name:'Hotel',goal:'Check in and ask about your room.',
  intro:[['Clerk','Boa noite. O senhor tem reserva?','Good evening. Do you have a reservation?'],['You','Sim, em nome de Silva. Para duas noites.','Yes, under Silva. For two nights.'],['Clerk','Seu quarto fica no segundo andar.','Your room is on the second floor.']],
  words:[['o quarto','room'],['a chave','key'],['a reserva','reservation'],['a noite','night'],['o andar','floor'],['o elevador','elevator'],['o café da manhã','breakfast'],['a conta','bill'],['a toalha','towel'],['a cama','bed']],
  phr:[['Tenho uma reserva','I have a reservation'],['A que horas é o café da manhã?','What time is breakfast?'],['Queria um quarto duplo','I would like a double room'],['A chave, por favor','The key, please'],['A conta, por favor','The bill, please']],
  build:[{t:['Queria','um','quarto','duplo'],en:'I would like a double room.'},{t:['A','que','horas','é','o','café','da','manhã?'],en:'What time is breakfast?'}],
  boss:{s:'Nós ___ uma reserva para duas noites.',a:'temos',d:['têm','tem','ter'],en:'We have a reservation for two nights.'}},
 {name:'Restaurant',goal:'Order a meal and pay.',
  intro:[['Waiter','Boa noite. O que vão querer?','Good evening. What will you have?'],['You','Queria o macarrão e uma água, por favor.','I would like the pasta and a water, please.'],['Waiter','Já trago o seu pedido.','I will bring your order right away.']],
  words:[['o cardápio','menu'],['a mesa','table'],['o garçom','waiter'],['a conta','bill'],['o garfo','fork'],['a faca','knife'],['o copo','glass'],['o prato','plate'],['o vinho','wine'],['a sobremesa','dessert']],
  phr:[['Uma mesa para dois','A table for two'],['O cardápio, por favor','The menu, please'],['Queria o macarrão','I would like the pasta'],['A conta, por favor','The check, please'],['Estava tudo delicioso','Everything was delicious']],
  build:[{t:['Uma','mesa','para','duas','pessoas'],en:'A table for two people.'},{t:['Queria','uma','taça','de','vinho'],en:'I would like a glass of wine.'}],
  boss:{s:'Eu ___ o macarrão, obrigado.',a:'quero',d:['quer','querem','querer'],en:'I want the pasta, thanks.'}},
 {name:'Shopping',goal:'Find the right size and pay.',
  intro:[['Clerk','Bom dia. Posso ajudar?','Good morning. May I help?'],['You','Procuro uma jaqueta preta. Qual é o tamanho desta?','I am looking for a black jacket. What size is this?'],['Clerk','É tamanho M. Custa cem reais.','It is a medium. It costs one hundred reais.']],
  words:[['a jaqueta','jacket'],['o tamanho','size'],['a loja','shop'],['o preço','price'],['o provador','fitting room'],['o dinheiro','money'],['o cartão','card'],['o desconto','discount'],['a bolsa','bag'],['o cliente','customer']],
  phr:[['Quanto custa?','How much is it?'],['Posso experimentar?','May I try it on?'],['Qual é o tamanho?','What size is it?'],['Pago com cartão','I pay by card'],['É muito caro','It is too expensive']],
  build:[{t:['Quanto','custa','esta','jaqueta?'],en:'How much is this jacket?'},{t:['Eu','pago','com','cartão'],en:'I pay by card.'}],
  boss:{s:'Esta jaqueta ___ cem reais.',a:'custa',d:['custo','custam','custar'],en:'This jacket costs one hundred reais.'}},
 {name:'Getting around',goal:'Ask for directions and ride the bus.',
  intro:[['You','Com licença, onde fica a estação?','Excuse me, where is the station?'],['Local','Siga em frente e vire à direita.','Go straight and turn right.'],['You','Muito obrigado!','Thank you very much!']],
  words:[['a estação','station'],['o ponto de ônibus','bus stop'],['à direita','to the right'],['à esquerda','to the left'],['em frente','straight ahead'],['a rua','street'],['a esquina','corner'],['perto','near'],['longe','far'],['a praça','square']],
  phr:[['Onde fica a estação?','Where is the station?'],['Vire à direita','Turn right'],['Siga em frente','Go straight'],['É longe?','Is it far?'],['Fica aqui perto','It is close by']],
  build:[{t:['Onde','fica','o','ponto','de','ônibus?'],en:'Where is the bus stop?'},{t:['Vire','à','esquerda','na','praça'],en:'Turn left at the square.'}],
  boss:{s:'Você ___ em frente até a praça.',a:'segue',d:['sigo','seguem','seguir'],en:'You go straight ahead to the square.'}},
 {name:'Health',goal:'Explain what hurts at the pharmacy.',
  intro:[['Pharmacist','Bom dia. Como o senhor está se sentindo?','Good morning. How are you feeling?'],['You','Estou com dor de cabeça e um pouco de febre.','I have a headache and a little fever.'],['Pharmacist','Tome este remédio duas vezes por dia.','Take this medicine twice a day.']],
  words:[['a farmácia','pharmacy'],['o remédio','medicine'],['a febre','fever'],['a dor','pain'],['a tosse','cough'],['o médico','doctor'],['o hospital','hospital'],['doente','sick'],['o comprimido','pill'],['a garganta','throat']],
  phr:[['Estou com dor de cabeça','I have a headache'],['Estou com febre','I have a fever'],['Não estou me sentindo bem','I am not feeling well'],['Preciso de um médico','I need a doctor'],['Onde fica a farmácia?','Where is the pharmacy?']],
  build:[{t:['Minha','garganta','está','doendo'],en:'My throat hurts.'},{t:['Eu','preciso','de','um','médico'],en:'I need a doctor.'}],
  boss:{s:'Eu ___ com febre desde ontem.',a:'estou',d:['está','estamos','estar'],en:'I have had a fever since yesterday.'}},
 {name:'Meeting people',goal:'Introduce yourself and make small talk.',
  intro:[['Ana','Oi! Meu nome é Ana. E o seu?','Hi! My name is Ana. And yours?'],['You','Prazer, eu sou o Marcos. Sou de Curitiba.','Nice to meet you, I am Marcos. I am from Curitiba.'],['Ana','Que legal! Eu moro em Salvador.','How nice! I live in Salvador.']],
  words:[['o nome','name'],['o amigo','friend'],['a cidade','city'],['o país','country'],['o trabalho','job'],['a língua','language'],['prazer','nice to meet you'],['juntos','together'],['o mundo','world'],['o tempo livre','free time']],
  phr:[['Meu nome é Marcos','My name is Marcos'],['De onde você é?','Where are you from?'],['Prazer em conhecer você','Nice to meet you'],['Você fala inglês?','Do you speak English?'],['O que você faz?','What do you do for work?']],
  build:[{t:['Eu','sou','de','Curitiba'],en:'I am from Curitiba.'},{t:['Qual','é','o','seu','trabalho?'],en:'What is your job?'}],
  boss:{s:'Ela ___ em Salvador há cinco anos.',a:'mora',d:['moro','moram','morar'],en:'She has lived in Salvador for five years.'}},
 {name:'Making plans',goal:'Agree on a time and place to meet.',
  intro:[['Lucas','Você está livre no sábado à noite?','Are you free on Saturday night?'],['You','Estou! O que vamos fazer?','I am! What shall we do?'],['Lucas','Vamos ao cinema e depois jantar. Às oito?','Let us go to the cinema and then dinner. At eight?']],
  words:[['o plano','plan'],['livre','free'],['ocupado','busy'],['o cinema','cinema'],['o jantar','dinner'],['o sábado','Saturday'],['juntos','together'],['o encontro','meeting up'],['o lugar','place'],['o convite','invitation']],
  phr:[['Você está livre hoje à noite?','Are you free tonight?'],['O que vamos fazer?','What shall we do?'],['A gente se vê às oito','See you at eight'],['Fica bom para mim','That works for me'],['Infelizmente estou ocupado','Unfortunately I am busy']],
  build:[{t:['A','gente','se','encontra','no','cinema'],en:'We meet at the cinema.'},{t:['No','sábado','eu','estou','livre'],en:'On Saturday I am free.'}],
  boss:{s:'Amanhã nós ___ ao cinema.',a:'vamos',d:['vão','vou','ir'],en:'Tomorrow we are going to the cinema.'}},
 {name:'At work',goal:'Talk about your job and a meeting.',
  intro:[['Boss','Bom dia. A reunião é às dez.','Good morning. The meeting is at ten.'],['You','Eu já preparei os documentos.','I have already prepared the documents.'],['Boss','Ótimo. O cliente chega daqui a pouco.','Great. The client arrives shortly.']],
  words:[['a reunião','meeting'],['o documento','document'],['o cliente','client'],['o colega','colleague'],['o prazo','deadline'],['o projeto','project'],['o salário','salary'],['o escritório','office'],['o computador','computer'],['a escrivaninha','desk']],
  phr:[['A reunião é às dez','The meeting is at ten'],['Eu trabalho em um escritório','I work in an office'],['Tenho um prazo amanhã','I have a deadline tomorrow'],['Pode me mandar um e-mail?','Can you send me an email?'],['Meu chefe é muito simpático','My boss is very nice']],
  build:[{t:['Tenho','uma','reunião','com','o','cliente'],en:'I have a meeting with the client.'},{t:['Eu','trabalho','com','colegas','simpáticos'],en:'I work with nice colleagues.'}],
  boss:{s:'O cliente ___ às dez.',a:'chega',d:['chego','chegam','chegar'],en:'The client arrives at ten.'}},
 {name:'Finding a home',goal:'Ask about a flat and the rent.',
  intro:[['Agent','Bom dia. O senhor procura um apartamento?','Good morning. Are you looking for an apartment?'],['You','Sim, com dois quartos. Quanto é o aluguel?','Yes, with two bedrooms. How much is the rent?'],['Agent','Mil e quinhentos reais por mês.','One thousand five hundred reais a month.']],
  words:[['o apartamento','apartment'],['o aluguel','rent'],['o quarto','bedroom'],['a cozinha','kitchen'],['o banheiro','bathroom'],['a varanda','balcony'],['o vizinho','neighbor'],['o contrato','contract'],['o mês','month'],['o andar','floor']],
  phr:[['Procuro um apartamento','I am looking for an apartment'],['Quanto é o aluguel?','How much is the rent?'],['Tem varanda?','Does it have a balcony?'],['Posso ver amanhã?','Can I see it tomorrow?'],['Fica no terceiro andar','It is on the third floor']],
  build:[{t:['Procuro','um','apartamento','no','centro'],en:'I am looking for an apartment downtown.'},{t:['O','aluguel','é','mil','reais'],en:'The rent is a thousand reais.'}],
  boss:{s:'Eu ___ um apartamento com dois quartos.',a:'procuro',d:['procura','procuram','procurar'],en:'I am looking for an apartment with two bedrooms.'}},
 {name:'Café',goal:'Order a coffee and a pastry.',
  intro:[['Barista','Bom dia! O que vai ser?','Good morning! What will it be?'],['You','Um cappuccino e um pão de queijo, por favor.','A cappuccino and a cheese bread, please.'],['Barista','Dá doze reais.','That is twelve reais.']],
  words:[['o cappuccino','cappuccino'],['o pão de queijo','cheese bread'],['o balcão','counter'],['o recibo','receipt'],['o açúcar','sugar'],['o leite','milk'],['o chá','tea'],['o copo','glass'],['a xícara','cup'],['a gorjeta','tip']],
  phr:[['Um café, por favor','A coffee, please'],['O que vai ser?','What will it be?'],['Com ou sem açúcar?','With or without sugar?'],['Para viagem','To go'],['Quanto é?','How much is it?']],
  build:[{t:['Um','café','sem','açúcar'],en:'A coffee without sugar.'},{t:['Eu','quero','um','cappuccino','e','um','pão','de','queijo'],en:'I want a cappuccino and a cheese bread.'}],
  boss:{s:'Eu ___ um cappuccino, por favor.',a:'quero',d:['quer','querem','querer'],en:'I want a cappuccino, please.'}},
 {name:'Supermarket',goal:'Buy groceries and ask where things are.',
  intro:[['You','Com licença, onde ficam os ovos?','Excuse me, where are the eggs?'],['Clerk','No segundo corredor, perto do leite.','In the second aisle, next to the milk.'],['You','Obrigado. Vou levar também um pão.','Thanks. I will also take some bread.']],
  words:[['o carrinho','cart'],['o corredor','aisle'],['os ovos','eggs'],['o pão','bread'],['o leite','milk'],['a fruta','fruit'],['o caixa','checkout'],['a sacola','bag'],['o recibo','receipt'],['o queijo','cheese']],
  phr:[['Onde ficam os ovos?','Where are the eggs?'],['Vou levar também um pão','I will also take some bread'],['Quanto custa o quilo?','How much is a kilo?'],['No caixa, por favor','At the checkout, please'],['Preciso de uma sacola','I need a bag']],
  build:[{t:['Onde','posso','encontrar','o','leite?'],en:'Where can I find the milk?'},{t:['Eu','compro','frutas','e','verduras'],en:'I buy fruit and vegetables.'}],
  boss:{s:'Nós ___ o pão e o leite.',a:'compramos',d:['compro','compram','comprar'],en:'We buy the bread and the milk.'}},
 {name:'Phone and tech',goal:'Fix a phone problem and ask for the Wi-Fi.',
  intro:[['You','Com licença, meu celular não carrega.','Excuse me, my phone is not charging.'],['Tech','O senhor tem o carregador?','Do you have the charger?'],['You','Tenho, mas a tela está quebrada.','Yes, but the screen is broken.']],
  words:[['o celular','phone'],['a tela','screen'],['o carregador','charger'],['a bateria','battery'],['a senha','password'],['a mensagem','message'],['a ligação','call'],['o computador','computer'],['a rede','network'],['o número','number']],
  phr:[['Qual é a senha do Wi-Fi?','What is the Wi-Fi password?'],['O celular não funciona','The phone does not work'],['Pode me mandar uma mensagem?','Can you send me a message?'],['Estou com pouca bateria','My battery is low'],['Ligo para você mais tarde','I will call you later']],
  build:[{t:['Meu','celular','não','funciona'],en:'My phone does not work.'},{t:['Você','me','passa','seu','número?'],en:'Can you give me your number?'}],
  boss:{s:'Eu ___ uma mensagem para a minha mãe.',a:'mando',d:['manda','mandam','mandar'],en:'I send my mother a message.'}},
 {name:'School',goal:'Talk about classes and homework.',
  intro:[['Teacher','Bom dia, pessoal. Abram o livro.','Good morning, everyone. Open your book.'],['You','Professora, eu não entendi a pergunta.','Teacher, I did not understand the question.'],['Teacher','Sem problema. Eu repito.','No problem. I will repeat it.']],
  words:[['a escola','school'],['o livro','book'],['o caderno','notebook'],['a aula','lesson'],['a lição de casa','homework'],['a prova','exam'],['o aluno','student'],['a caneta','pen'],['a turma','class'],['a pergunta','question']],
  phr:[['Eu não entendi','I did not understand'],['Pode repetir, por favor?','Can you repeat, please?'],['Tenho prova amanhã','I have an exam tomorrow'],['Fiz a lição de casa','I did my homework'],['O que significa?','What does it mean?']],
  build:[{t:['Eu','estudo','português','todo','dia'],en:'I study Portuguese every day.'},{t:['A','lição','é','para','amanhã'],en:'The homework is for tomorrow.'}],
  boss:{s:'Os alunos ___ um livro na aula.',a:'leem',d:['leio','lemos','ler'],en:'The students read a book in class.'}},
 {name:'Party',goal:'Greet friends and offer a gift.',
  intro:[['Host','Bem-vindo! Que bom ver você!','Welcome! How nice to see you!'],['You','Parabéns! Tenho um presente para você.','Congratulations! I have a gift for you.'],['Host','Muito obrigado! Pegue algo para beber.','Thank you so much! Have something to drink.']],
  words:[['a festa','party'],['o presente','gift'],['o aniversário','birthday'],['o bolo','cake'],['a música','music'],['dançar','to dance'],['os amigos','friends'],['a bebida','drink'],['o brinde','toast'],['o convidado','guest']],
  phr:[['Feliz aniversário!','Happy birthday!'],['Tenho um presente para você','I have a gift for you'],['Quer dançar?','Do you want to dance?'],['À sua saúde!','To your health!'],['Que festa legal!','What a nice party!']],
  build:[{t:['Feliz','aniversário','para','você'],en:'Happy birthday to you.'},{t:['O','bolo','está','muito','gostoso'],en:'The cake is very tasty.'}],
  boss:{s:'Nós ___ à festa da Ana.',a:'vamos',d:['vão','vai','ir'],en:'We are going to Ana\'s party.'}},
 {name:'Road trip',goal:'Rent a car and ask about the road.',
  intro:[['Agent','Bom dia. Que carro o senhor quer?','Good morning. What car would you like?'],['You','Um pequeno, por três dias.','A small one, for three days.'],['Agent','Aqui estão as chaves. O tanque está cheio.','Here are the keys. The tank is full.']],
  words:[['o carro','car'],['a gasolina','gas'],['o tanque','tank'],['a rodovia','highway'],['o pedágio','toll'],['a carteira de motorista','driver\'s license'],['o semáforo','traffic light'],['o estacionamento','parking'],['o mapa','map'],['a estrada','road']],
  phr:[['Queria alugar um carro','I would like to rent a car'],['Onde fica o posto de gasolina?','Where is the gas station?'],['O tanque está cheio','The tank is full'],['Quanto custa o pedágio?','How much is the toll?'],['Onde posso estacionar?','Where can I park?']],
  build:[{t:['Queria','alugar','um','carro','pequeno'],en:'I would like to rent a small car.'},{t:['Onde','fica','o','estacionamento?'],en:'Where is the parking lot?'}],
  boss:{s:'Eu ___ o carro por três dias.',a:'alugo',d:['aluga','alugam','alugar'],en:'I rent the car for three days.'}}
];

P.CONVO=[
 ['greet','Como vai você?','How are you?','Vou bem, obrigado','I am fine, thank you'],
 ['greet','Boa noite','Good night','Até amanhã','See you tomorrow'],
 ['name','Qual é o seu nome?','What is your name?','Meu nome é Ana','My name is Ana'],
 ['place','De onde você é?','Where are you from?','Sou de São Paulo','I am from São Paulo'],
 ['place','Onde você mora?','Where do you live?','Moro em uma cidade','I live in a city'],
 ['age','Quantos anos você tem?','How old are you?','Tenho vinte anos','I am twenty years old'],
 ['yesno','Você fala inglês?','Do you speak English?','Sim, um pouco','Yes, a little'],
 ['time','Que horas são?','What time is it?','São três horas','It is three o\'clock'],
 ['price','Quanto custa?','How much is it?','Custa dez reais','It costs ten reais'],
 ['bath','Com licença, onde fica o banheiro?','Excuse me, where is the bathroom?','Fica lá no fundo, à direita','It is at the back, on the right'],
 ['food','O que você quer comer?','What do you want to eat?','Queria uma pizza','I would like a pizza'],
 ['thanks','Muito obrigado!','Thank you so much!','De nada, imagina','You are welcome, no problem'],
 ['station','Onde fica a estação?','Where is the station?','Siga em frente','Go straight'],
 ['weather','Como está o tempo?','What is the weather like?','Está frio e chovendo','It is cold and raining'],
 ['go','Aonde você vai?','Where are you going?','Vou para casa','I am going home'],
 ['health','Como você está se sentindo?','How do you feel?','Estou com um pouco de febre','I have a bit of a fever'],
 ['hotel','O senhor tem reserva?','Do you have a reservation?','Tenho, em nome de Silva','Yes, under Silva'],
 ['size','Que tamanho você usa?','What size do you wear?','Uso tamanho M','I wear a medium'],
 ['color','De que cor é?','What color is it?','É azul','It is blue'],
 ['date','Que dia é hoje?','What day is it today?','Hoje é segunda-feira','Today is Monday'],
 ['cafe','O que vai ser?','What will it be?','Um café, por favor','A coffee, please'],
 ['pay','Como vai pagar?','How will you pay?','No cartão','By card'],
 ['phone','Pode me passar seu número?','Can you give me your number?','Claro, aqui está','Sure, here it is'],
 ['school','O que você estuda?','What do you study?','Estudo medicina','I study medicine'],
 ['party','Você vem à festa?','Are you coming to the party?','Sim, com prazer','Yes, gladly'],
 ['family','Você tem irmãos?','Do you have siblings?','Tenho uma irmã','I have one sister'],
 ['hobby','O que você gosta de fazer?','What do you like to do?','Gosto de ler','I like to read'],
 ['wait','Você pode esperar?','Can you wait?','Claro, sem problema','Sure, no problem'],
 ['help','Posso ajudar?','May I help you?','Sim, obrigado','Yes, thank you'],
 ['work','Onde você trabalha?','Where do you work?','Trabalho em um escritório','I work in an office']
];

P.PHRASES=[
 {es:'Meu nome é Ana',en:'My name is Ana'},{es:'Qual é o seu nome?',en:"What's your name?"},
 {es:'Quanto custa?',en:'How much is it?'},{es:'A conta, por favor',en:'The check, please'},
 {es:'Onde fica o banheiro?',en:"Where's the toilet?"},{es:'Estou com fome',en:'I am hungry'},
 {es:'Estou com sede',en:'I am thirsty'},{es:'Estou cansado',en:'I am tired'},
 {es:'Não entendo',en:'I do not understand'},{es:'Pode repetir, por favor?',en:'Can you repeat that, please?'},
 {es:'Fale mais devagar',en:'Speak more slowly'},{es:'Não falo bem português',en:'I do not speak Portuguese well'},
 {es:'Pode me ajudar?',en:'Can you help me?'},{es:'Com licença',en:'Excuse me'},
 {es:'Sinto muito',en:'I am sorry'},{es:'Tudo bem',en:'Okay'},
 {es:'Que legal!',en:'How cool!'},{es:'Bom apetite',en:'Enjoy your meal'},
 {es:'Saúde!',en:'Cheers!'},{es:'Feliz aniversário',en:'Happy birthday'},
 {es:'Boa sorte',en:'Good luck'},{es:'Até amanhã',en:'See you tomorrow'},
 {es:'A gente se vê em breve',en:'See you soon'},{es:'Que horas são?',en:'What time is it?'},
 {es:'Como está o tempo?',en:'What is the weather like?'},{es:'Está calor',en:'It is hot'},
 {es:'Está frio',en:'It is cold'},{es:'Estou bem',en:'I am fine'},
 {es:'Gosto muito',en:'I like it a lot'},{es:'Não gosto',en:'I do not like it'},
 {es:'Queria um café',en:'I would like a coffee'},{es:'Onde fica a estação?',en:'Where is the station?'},
 {es:'Perdi a minha chave',en:'I lost my key'},{es:'Preciso de ajuda',en:'I need help'},
 {es:'Chame um médico',en:'Call a doctor'},{es:'Você fala inglês?',en:'Do you speak English?'},
 {es:'Sou americano',en:'I am American'},{es:'Muito prazer em conhecê-lo',en:'Nice to meet you (formal)'},
 {es:'Muito gentil da sua parte',en:'Very kind of you'},{es:'Sem problema',en:'No problem'},
 {es:'Boa viagem',en:'Have a good trip'},{es:'Quanto tempo!',en:'Long time no see!'}
];

P.SENTS=[
 {s:'Eu ___ água.',a:'bebo',d:['bebe','bebem','beber'],en:'I drink water.'},
 {s:'Você ___ português.',a:'fala',d:['falo','falamos','falar'],en:'You speak Portuguese.'},
 {s:'Ela ___ uma maçã.',a:'come',d:['como','comem','comer'],en:'She eats an apple.'},
 {s:'Nós ___ em São Paulo.',a:'moramos',d:['moro','mora','morar'],en:'We live in São Paulo.'},
 {s:'Eles ___ ao mercado.',a:'vão',d:['vou','vai','ir'],en:'They go to the market.'},
 {s:'Eu ___ cansado hoje.',a:'estou',d:['está','estamos','estar'],en:'I am tired today.'},
 {s:'Você ___ muito simpático.',a:'é',d:['sou','somos','ser'],en:'You are very nice.'},
 {s:'O gato ___ no sofá.',a:'dorme',d:['durmo','dormem','dormir'],en:'The cat sleeps on the sofa.'},
 {s:'Vocês ___ um livro.',a:'leem',d:['leio','lemos','ler'],en:'You all read a book.'},
 {s:'Ele ___ uma irmã.',a:'tem',d:['tenho','temos','ter'],en:'He has a sister.'},
 {s:'Nós ___ pizza hoje à noite.',a:'comemos',d:['como','come','comer'],en:'We eat pizza tonight.'},
 {s:'O que você ___ hoje?',a:'faz',d:['faço','fazem','fazer'],en:'What are you doing today?'},
 {s:'Eu ___ um café, por favor.',a:'quero',d:['quer','querem','querer'],en:'I want a coffee, please.'},
 {s:'Ontem eu ___ pizza.',a:'comi',d:['comeu','comemos','comer'],en:'Yesterday I ate pizza.'},
 {s:'Amanhã nós ___ à praia.',a:'vamos',d:['vão','vai','ir'],en:'Tomorrow we go to the beach.'},
 {s:'Ontem ela ___ ao cinema.',a:'foi',d:['fui','fomos','ir'],en:'Yesterday she went to the cinema.'},
 {s:'A casa ___ muito grande.',a:'é',d:['sou','somos','ser'],en:'The house is very big.'},
 {s:'As maçãs ___ vermelhas.',a:'são',d:['é','sou','somos'],en:'The apples are red.'},
 {s:'O trem ___ às oito.',a:'sai',d:['saio','saem','sair'],en:'The train leaves at eight.'},
 {s:'Minha mãe ___ o jantar.',a:'faz',d:['faço','fazem','fazer'],en:'My mother makes dinner.'},
 {s:'Nós ___ muito cansados.',a:'estamos',d:['estou','estão','estar'],en:'We are very tired.'},
 {s:'Eles ___ em casa?',a:'estão',d:['está','estamos','estar'],en:'Are they at home?'},
 {s:'Eles ___ dois filhos.',a:'têm',d:['tem','temos','ter'],en:'They have two children.'},
 {s:'Quando eu era criança, ___ em Recife.',a:'morava',d:['moro','morarei','morar'],en:'When I was a child, I lived in Recife.'},
 {s:'Quando criança, eu ___ sempre sorvete.',a:'comia',d:['como','comerei','comer'],en:'As a child I always ate ice cream.'},
 {s:'No ano que vem eu ___ à Itália.',a:'irei',d:['ia','vamos','ir'],en:'Next year I will go to Italy.'},
 {s:'Se eu tivesse tempo, ___ mais.',a:'leria',d:['leio','li','ler'],en:'If I had time, I would read more.'},
 {s:'Acho que ele ___ razão.',a:'tem',d:['tenho','temos','ter'],en:'I think he is right.'},
 {s:'É importante que você ___ português.',a:'fale',d:['falo','fala','falar'],en:'It is important that you speak Portuguese.'},
 {s:'___ casa é grande.',a:'A',d:['O','Os','Um'],en:'The house is big.'},
 {s:'___ livro está na mesa.',a:'O',d:['A','As','Uma'],en:'The book is on the table.'},
 {s:'Eu tenho ___ irmã e dois irmãos.',a:'uma',d:['um','uns','os'],en:'I have one sister and two brothers.'},
 {s:'Eu vou ___ escola todo dia.',a:'à',d:['em','de','por'],en:'I go to school every day.'},
 {s:'Eu moro ___ Brasil.',a:'no',d:['na','do','ao'],en:'I live in Brazil.'},
 {s:'O café está ___ mesa.',a:'na',d:['no','da','pela'],en:'The coffee is on the table.'},
 {s:'Eu venho ___ Recife.',a:'de',d:['a','em','por'],en:'I come from Recife.'},
 {s:'Este presente é ___ você.',a:'para',d:['de','em','com'],en:'This gift is for you.'},
 {s:'Minha irmã é ___ simpática.',a:'muito',d:['muitos','muita','muitas'],en:'My sister is very nice.'},
 {s:'Eu não ___ entendido nada.',a:'tinha',d:['tem','temos','têm'],en:'I had not understood anything.'},
 {s:'Que horas ___?',a:'são',d:['é','sou','somos'],en:'What time is it?'}
];
window.PACKS.pt=P;
})();
