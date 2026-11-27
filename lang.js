/* Language pack — French (travel_french) */
(function(){
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
const T={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'};
function u100(n){
  if(n<20) return U[n];
  const t=Math.floor(n/10), u=n%10;
  if(t<7) return T[t]+(u===0?'':u===1?' et un':'-'+U[u]);
  if(t===7) return 'soixante'+(u===1?' et onze':'-'+U[10+u]);
  if(t===8) return u===0?'quatre-vingts':'quatre-vingt-'+U[u];
  return 'quatre-vingt-'+U[10+u];
}
function num(n){
  if(n<100) return u100(n);
  if(n<1000){ const h=Math.floor(n/100), r=n%100; return (h===1?'cent':U[h]+' cent'+(r===0?'s':''))+(r?' '+u100(r):''); }
  const k=Math.floor(n/1000), r=n%1000; return (k===1?'mille':num(k)+' mille')+(r?' '+num(r):'');
}
const HOURS=['midi','une heure','deux heures','trois heures','quatre heures','cinq heures','six heures','sept heures','huit heures','neuf heures','dix heures','onze heures','midi'];
function time(h,m){ let hh=h, mm=m, moins=false; if(m>30){ hh=h%12+1; mm=60-m; moins=true; }
  const H=HOURS[hh]; let tail='';
  if(mm===0) tail='';
  else if(!moins && mm===15) tail=' et quart';
  else if(!moins && mm===30) tail=hh===12?' et demi':' et demie';
  else if(moins && mm===15) tail=' moins le quart';
  else tail=(moins?' moins ':' ')+num(mm);
  return `Il est ${H}${tail}.`; }
const priceWords=(e,c)=>`${num(e)} ${e===1?'euro':'euros'}${c?' '+num(c):''}`;
const fmt=(e,c)=>`${e},${String(c).padStart(2,'0')} €`;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const NB=['','une','deux','trois','quatre'];
const rues=n=>n===1?'une rue':NB[n]+' rues';
const ART={'Soupe à l\'oignon':'la ','Salade niçoise':'la ','Œufs mayonnaise':'les ','Escargots de Bourgogne':'les ',
  'Bœuf bourguignon':'le ','Steak-frites':'le ','Confit de canard':'le ','Quiche lorraine':'la ',
  'Crème brûlée':'la ','Tarte Tatin':'la ','Mousse au chocolat':'la ','Île flottante':'l\'',
  'Carafe d\'eau':'une ','Verre de vin rouge':'un ','Kir':'un ','Orange pressée':'une '};
const hourWords=h=>h===1?'une heure':num(h)+' heures';

window.LANG = {
  site:'travel_french', code:'fr', ko:'프랑스어', en:'French', ttsBase:'fr',
  voices:[{code:'fr-FR',label:'🇫🇷 프랑스 발음',hello:'Bonjour, ça va ?'},{code:'fr-CA',label:'🇨🇦 퀘벡 발음',hello:'Bonjour, comment ça va?'}],
  ui:{ name:'Passeport', accentName:'Allons-y !', heroFromTo:'공항에서 파리 비스트로까지',
    parts:['Avant le départ','Les bases','En route','Vie sociale','Voyage en sécurité','À table !'],
    icons:'Les icônes', map:'Carte du voyage', vocab:'Vocabulaire', wall:'Le mur de la classe', myPassport:'Mon passeport',
    panel:'Tableau de la classe', dict:'Dictionnaire', roomCode:'Code de la classe', dictEx:'toilettes', stamp:'VALIDÉ', passport:'PASSEPORT', mrz:'ALLONSY',
    like:'Bravo !', welcome:'Bienvenue', askName:'Écris ton prénom :', cheers:['Parfait !','Très bien !','Courage !'], chars:'é è ê ë à â ç î ï ô û ù œ « »',
    footer:'다인원격평생교육직업학원 HR 성인 외국어 프로그램', book:'프랑스어 여행회화 33개 장면 — 연습 문장·설명은 다인에듀 수업용으로 새로 작성되었습니다.' },
  w:{
    world:{ title:'🗺️ 프랑스어 세계 지도 — 가고 싶은 나라 투표 & 수도 퀴즈', voteQ:'이번 과정에서 가장 가 보고 싶은 곳을 눌러 투표하세요', quizQ:'수도 퀴즈 — 이 나라의 수도는?', quizLabel:'수도 퀴즈 순위', topLabel:'가고 싶은 곳 TOP',
      regions:{eu:'유럽',na:'북미',cb:'카리브해',af:'아프리카',oc:'인도양·태평양'},
      places:[['FR','🇫🇷','France','프랑스','Paris','eu'],['BE','🇧🇪','Belgique','벨기에','Bruxelles','eu'],['CH','🇨🇭','Suisse','스위스','Berne','eu'],['LU','🇱🇺','Luxembourg','룩셈부르크',null,'eu'],['MC','🇲🇨','Monaco','모나코',null,'eu'],
        ['CA','🇨🇦','Canada (Québec)','캐나다 (퀘벡)',null,'na'],
        ['HT','🇭🇹','Haïti','아이티','Port-au-Prince','cb'],
        ['SN','🇸🇳','Sénégal','세네갈','Dakar','af'],['CI','🇨🇮','Côte d\'Ivoire','코트디부아르','Yamoussoukro','af'],['CM','🇨🇲','Cameroun','카메룬','Yaoundé','af'],['CD','🇨🇩','RD Congo','콩고민주공화국','Kinshasa','af'],['GA','🇬🇦','Gabon','가봉','Libreville','af'],['BJ','🇧🇯','Bénin','베냉','Porto-Novo','af'],['MA','🇲🇦','Maroc','모로코 (널리 사용)','Rabat','af'],['DZ','🇩🇿','Algérie','알제리 (널리 사용)','Alger','af'],['TN','🇹🇳','Tunisie','튀니지 (널리 사용)','Tunis','af'],
        ['MG','🇲🇬','Madagascar','마다가스카르','Antananarivo','oc'],['RE','🇷🇪','La Réunion','레위니옹 (프랑스령)',null,'oc'],['PF','🇵🇫','Polynésie française','프랑스령 폴리네시아',null,'oc']],
      stat:{title:'프랑스어 사용 인구 (어림값)', pct:25, big:'3.2억', lines:['<b style="color:#c8553d">■</b> 모국어 화자 약 8천만 명','<b style="color:#e3a03a">■</b> 프랑스어 사용자 약 3억 2천만 명 (OIF 추정)','<span class="muted">5개 대륙 · 약 29개국 공용어</span>']} },
    pron:{ chart:[['é','café','에 (입을 좁게)'],['è / ê','mère','에 (입을 넓게)'],['u','tu','위 (입술 둥글게 + 이)'],['ou','vous','우'],['eu','deux','외 (입술 둥글게 + 에)'],['oi','moi','우아'],['au / eau','beau','오'],['an / en','enfant','앙 (콧소리)'],['on','bonbon','옹 (콧소리)'],['in / ain','vin','앵 (콧소리)'],['r','Paris','목젖 r (가글하듯)'],['ch','chocolat','슈'],['j / g (e·i)','jambon','쥬 (부드러운 ㅈ)'],['gn','champagne','뉴·냐'],['ill','fille','이유 (y 소리)'],['ç','garçon','ㅆ'],['h','hôtel','묵음'],['끝자음','petit','대부분 묵음']],
      pairs:[['tu','tout'],['rue','roue'],['dessus','dessous'],['poisson','poison'],['dessert','désert'],['vin','vent','vont'],['blanc','blond'],['cheveux','chevaux'],['le','les'],['beau','bon']] },
    grammar:{ title:'🧩 동사 변화표 — 빈칸 채우기',
      table:{head:['','être','avoir','aller','vouloir','pouvoir','prendre'], rows:[['je (j\')','suis','ai','vais','veux','peux','prends'],['tu','es','as','vas','veux','peux','prends'],['il / elle / on','est','a','va','veut','peut','prend'],['nous','sommes','avons','allons','voulons','pouvons','prenons'],['vous','êtes','avez','allez','voulez','pouvez','prenez'],['ils / elles','sont','ont','vont','veulent','peuvent','prennent']]},
      note:'<b>vous</b>는 존댓말(당신)이면서 복수(여러분)이기도 해요. 처음 만난 사람·직원에게는 vous를 쓰세요. 정중한 부탁은 <b>Je voudrais</b> + 명사/동사원형.',
      qs:[{s:'Je ___ coréen.',a:'suis',w:['es','est','sommes'],ko:'저는 한국인이에요.',tag:'être'},{s:'Où ___ les toilettes ?',a:'sont',w:['est','sommes','êtes'],ko:'화장실이 어디 있어요?',tag:'être'},{s:'Vous ___ une chambre libre ?',a:'avez',w:['avons','ont','as'],ko:'빈 방 있으세요?',tag:'avoir'},{s:'J\'___ une réservation.',a:'ai',w:['as','a','avez'],ko:'예약이 있어요.',tag:'avoir'},{s:'Demain, nous ___ à Versailles.',a:'allons',w:['vais','va','vont'],ko:'내일 우리는 베르사유에 가요.',tag:'aller'},{s:'Tu ___ un café ?',a:'veux',w:['veut','voulez','veulent'],ko:'커피 마실래?',tag:'vouloir'},{s:'___-vous parler plus lentement ?',a:'Pouvez',w:['Pouvons','Peux','Peuvent'],ko:'더 천천히 말씀해 주시겠어요?',tag:'pouvoir'},{s:'Nous ___ fatigués.',a:'sommes',w:['suis','êtes','sont'],ko:'우리는 피곤해요.',tag:'être'},{s:'Tu ___ quel âge ?',a:'as',w:['ai','a','avez'],ko:'너 몇 살이야?',tag:'avoir'},{s:'Ils ___ le métro.',a:'prennent',w:['prend','prenons','prenez'],ko:'그들은 지하철을 타요.',tag:'prendre'},{s:'Où ___-vous ?',a:'allez',w:['allons','vont','vas'],ko:'어디 가세요?',tag:'aller'},{s:'Je ___ payer par carte ?',a:'peux',w:['peut','pouvez','peuvent'],ko:'카드로 내도 돼요?',tag:'pouvoir'}] },
    numbers:{ num, ref:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,20,21,22,30,40,50,60,70,71,80,81,90,91,100,101,200,1000],
      note:'70 = soixante-dix(60+10), 80 = quatre-vingts(4×20), 90 = quatre-vingt-dix. 벨기에·스위스에서는 septante(70)·nonante(90)도 써요.' },
    clock:{ time, h24:false, q:'Quelle heure est-il ?', note:'기차·공연 시간표는 24시간제예요: 20 h 30 = vingt heures trente.', days:[['월','lundi'],['화','mardi'],['수','mercredi'],['목','jeudi'],['금','vendredi'],['토','samedi'],['일','dimanche']] },
    timetable:{ title:'🚉 출발 안내판 읽기 — Départs', board:'DÉPARTS · Paris Gare de Lyon', head:['HEURE','DESTINATION','VOIE','ÉTAT'], st:{ok:'À l\'heure',late:'Retardé',cancel:'Supprimé'},
      cities:['Lyon','Marseille','Nice','Avignon','Dijon','Montpellier','Grenoble','Annecy','Genève','Toulon'],
      qTime:c=>({q:`À quelle heure part le train pour ${c} ?`,ko:`${c}행 기차는 몇 시에 출발해요?`}), qPlat:c=>({q:`Le train pour ${c} part de quelle voie ?`,ko:`${c}행 기차는 몇 번 선로에서 출발해요?`}), qStat:c=>({q:`Le train pour ${c} est à l'heure ?`,ko:`${c}행 기차의 상태는?`}),
      sayTime:(c,hm,h,m)=>`Le train pour ${c} part à ${h!=null?hourWords(h)+(m?' '+num(m):''):hm}.`, sayPlat:n=>`Il part de la voie ${num(n)}.`, plat:n=>`Voie ${n}`,
      look:'<b class="notranslate">Départs</b> 출발 · <b class="notranslate">Arrivées</b> 도착 · <b class="notranslate">Voie</b> 선로(승강장) · <b class="notranslate">Retardé</b> 지연 · <b class="notranslate">Supprimé</b> 운행 취소' },
    map:{ here:'Vous êtes ici', instrTitle:'Itinéraire', straight:n=>`Allez tout droit pendant ${rues(n)}.`, turn:left=>`Tournez à ${left?'gauche':'droite'}.`, more:n=>`Continuez encore ${rues(n)}.`, arrived:'Vous y êtes !',
      places:['le musée','la banque','la pharmacie','l\'hôtel','l\'église','le marché','la gare','le restaurant','la poste','le parc','le café','l\'hôpital'],
      hints:[['tout droit','직진'],['à gauche','왼쪽'],['à droite','오른쪽'],['la rue','길/블록']] },
    price:{ titleQ:'C\'est combien ?', items:[['👕','le t-shirt',8,30],['👟','les baskets',40,95],['🧣','l\'écharpe',12,45],['🕶️','les lunettes de soleil',10,60],['👜','le sac',25,95],['🧲','l\'aimant',2,9],['📚','le livre',6,25],['🧴','le parfum',30,95],['🍷','la bouteille de vin',6,40],['🧼','le savon de Marseille',2,9],['🍪','la boîte de macarons',8,25]],
      round(it){ const pl=/^les /.test(it[1]); const lo=it[2]||1, hi=it[3]||95; const e=lo+Math.floor(Math.random()*(hi-lo+1)), c=[0,0,50,90,99,20][Math.floor(Math.random()*6)];
        const o=mkOpts(fmt(e,c),()=>fmt(Math.max(1,e+[10,-10,1,-1,20,2][Math.floor(Math.random()*6)]),[0,50,90,c][Math.floor(Math.random()*4)]));
        const v=pl?'coûtent':'coûte';
        return {q:`Combien ${v} ${it[1]} ?`, line:`${cap(it[1])} ${v} ${priceWords(e,c)}.`, opts:o.opts, a:o.a}; } },
    feelings:{ q:'Comment ça va aujourd\'hui ?', note:'(여성형: content → contente, fatigué → fatiguée)', feels:['Je suis content(e)','J\'ai hâte !','Je suis fatigué(e)','Je suis nerveux / nerveuse','Je suis détendu(e)','Je suis perdu(e)','J\'ai faim','Je suis amoureux / amoureuse de la France'], say:f=>f.replace(/\(e\)/g,'').replace(/ \/ [^ ]+/g,''),
      opinQ:'Qu\'est-ce que vous en pensez ?', opins:[['Faire la bise pour dire bonjour, c\'est sympa.','볼 인사(비주)로 인사하는 건 정겹다.'],['Deux heures pour déjeuner, c\'est parfait.','점심에 두 시간을 쓰는 건 딱 좋다.'],['Il vaut mieux voyager en solo.','혼자 여행하는 게 더 좋다.']], agree:['Je suis d\'accord.','Ça dépend.','Je ne suis pas d\'accord.'] },
    weather:{ q:'Quel temps fait-il ?', items:['Il y a du soleil.','Il fait chaud.','Il fait froid.','Il pleut.','Il neige.','Il y a du vent.','Le ciel est nuageux.','Il y a de l\'orage.','Il y a du brouillard.'], cities:['Paris','Lyon','Nice','Marseille','Bordeaux','Strasbourg','Bruxelles','Genève','Montréal'] },
    signs:{ items:['Sortie de secours','Danger','Accès interdit','Urgences','Commissariat','Toilettes','Défense de fumer','Poussez','Tirez','Pharmacie de garde','Fermé','Ouvert','Objets trouvés','Informations'] },
    body:{ q:'Où avez-vous mal ?', patient:'Patient', pattern:'J\'ai mal à (au / à la / aux) + 신체 부위', parts:[['la tête','J\'ai mal à la tête.'],['la gorge','J\'ai mal à la gorge.'],['la poitrine','J\'ai mal à la poitrine.'],['le ventre','J\'ai mal au ventre.'],['le bras','J\'ai mal au bras.'],['la main','J\'ai mal à la main.'],['la jambe','J\'ai mal à la jambe.'],['le genou','J\'ai mal au genou.'],['le pied','J\'ai mal au pied.'],['la cheville','J\'ai mal à la cheville.']] },
    menu:{ wtitle:'오늘의 정식(Menu du jour) 주문하기', title:'MENU DU JOUR', sub:'Entrée + plat + dessert + boisson · pain compris', price:19.9, priceLabel:'19,90 €', cur:n=>n.toFixed(0)+' €',
      courses:[{key:'Entrées',ko:'전채'},{key:'Plats',ko:'메인 요리'},{key:'Desserts',ko:'디저트'},{key:'Boissons',ko:'음료'}],
      items:{Entrées:[['Soupe à l\'oignon','양파 수프'],['Salade niçoise','니스식 샐러드'],['Œufs mayonnaise','마요네즈 달걀'],['Escargots de Bourgogne','부르고뉴식 달팽이 요리']],Plats:[['Bœuf bourguignon','레드와인 소고기 찜'],['Steak-frites','스테이크와 감자튀김'],['Confit de canard','오리 다리 콩피'],['Quiche lorraine','베이컨 키슈']],Desserts:[['Crème brûlée','크렘 브륄레'],['Tarte Tatin','캐러멜 사과 타르트'],['Mousse au chocolat','초콜릿 무스'],['Île flottante','머랭을 띄운 커스터드']],Boissons:[['Carafe d\'eau','수돗물 한 병 (무료)'],['Verre de vin rouge','레드 와인 한 잔'],['Kir','화이트 와인 + 카시스'],['Orange pressée','생오렌지 주스']]},
      order:(ci,name)=>`${['En entrée','Comme plat','En dessert','Comme boisson'][ci]}, je vais prendre ${(ART[name]||'')}${name[0].toLowerCase()+name.slice(1)}.`, thanks:'Merci.',
      waiter:[['Vous avez choisi ?','고르셨어요?'],['L\'addition, s\'il vous plaît.','계산서 주세요.']] }
  }
};
})();
