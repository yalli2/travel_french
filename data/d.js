window.VAMOS = window.VAMOS || {chapters: []};

/* ===== 27. Urgences ===== */
window.VAMOS.chapters.push({
  id: "emergencies", part: "safe", no: 27, emoji: "🚨",
  ko: "긴급 상황", es: "Urgences", en: "Emergencies",
  widget: "signs",
  scene: "파리 거리에서 일행이 갑자기 쓰러졌습니다. 주변 사람에게 도움을 요청하고 구급차를 부르는 미션입니다.",
  goals: ["위급한 순간에 짧고 크게 도움을 요청할 수 있다", "구급차·경찰·소방을 불러 달라고 말할 수 있다", "비상 표지판을 읽고 의미를 파악할 수 있다"],
  phrases: [
    {es: "Au secours !", ko: "도와주세요! (위급)", pr: "오 쓰꾸르", mk: "short"},
    {es: "À l'aide, s'il vous plaît !", ko: "도와주세요, 제발!", pr: "아 레드, 씰 부 쁠레"},
    {es: "Attention !", ko: "조심해요!", pr: "아땅씨옹", mk: "short"},
    {es: "Au feu !", ko: "불이야!", pr: "오 푀"},
    {es: "Appelez une ambulance, s'il vous plaît.", ko: "구급차를 불러 주세요.", pr: "아쁠레 윈 앙뷜랑스, 씰 부 쁠레"},
    {es: "Appelez la police !", ko: "경찰을 불러 주세요!", pr: "아쁠레 라 뽈리스"},
    {es: "C'est une urgence.", ko: "긴급 상황이에요.", pr: "쎄 뛴 뉘르쟝스"},
    {es: "Il y a un médecin ici ?", ko: "여기 의사 계세요?", pr: "일 리 아 앵 메드쌩 이씨", mk: "qa", ans: {es: "Oui, moi, je suis infirmière.", ko: "네, 저는 간호사예요."}},
    {es: "Je peux utiliser votre téléphone ?", ko: "전화 좀 써도 될까요?", pr: "쥬 뾔 위띨리제 보뜨르 뗄레폰", mk: "qa", ans: {es: "Bien sûr, tenez.", ko: "물론이죠, 여기요."}},
    {es: "Je suis perdu.", ko: "길을 잃었어요.", pr: "쥬 쒸 뻬르뒤"},
    {es: "Sortie de secours", ko: "비상구", pr: "쏘르띠 드 쓰꾸르", mk: "look"},
    {es: "Vous êtes blessé ?", ko: "다치셨어요?", pr: "부 제뜨 블레쎄", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "위급할 때는 문장을 완성하려 애쓰지 말고 Au secours !, À l'aide ! 처럼 짧게 크게 외치는 것이 가장 빠릅니다. 부탁할 때는 Appelez… (~를 불러 주세요) 한 패턴만 기억해도 충분해요."},
    {mk: "culture", ko: "프랑스에서는 EU 공통 번호 112로 모든 긴급 서비스를 부를 수 있어요. 국내 번호도 알아 두세요: 15는 응급의료(SAMU), 17은 경찰, 18은 소방이에요. 프랑스 소방관(pompiers)은 화재뿐 아니라 길에서 쓰러진 사람 구조 같은 응급 출동도 많이 맡아요."},
    {mk: "culture", ko: "건물과 지하철의 비상구 표시는 초록색 바탕에 달리는 사람 그림과 “Sortie de secours”라고 적혀 있어요. 일반 출구는 그냥 Sortie예요."}
  ],
  vocab: [
    {es: "l'ambulance (f.)", ko: "구급차"}, {es: "la police", ko: "경찰"}, {es: "les pompiers (m.)", ko: "소방관"},
    {es: "l'incendie (m.)", ko: "화재"}, {es: "l'accident (m.)", ko: "사고"}, {es: "l'hôpital (m.)", ko: "병원"},
    {es: "le blessé / la blessée", ko: "부상자"}, {es: "la sortie", ko: "출구"}, {es: "l'extincteur (m.)", ko: "소화기"},
    {es: "les urgences (f.)", ko: "응급실"}
  ],
  quiz: [
    {q: "“도와주세요!”를 위급하게 외칠 때 가장 알맞은 말은?", opts: ["Santé !", "Au secours !", "Salut !", "D'accord !"], a: 1, ex: "Au secours !는 위급 상황에서 도움을 청하는 외침입니다. Santé !는 건배할 때 쓰는 말이에요."},
    {q: "“Appelez une ambulance.”의 뜻은?", opts: ["구급차를 불러 주세요.", "택시를 불러 주세요.", "경찰서가 어디예요?", "병원에 가고 싶어요."], a: 0, ex: "Appelez ~ 는 “~를 불러 주세요(존댓말 명령)”, ambulance는 구급차입니다."},
    {q: "프랑스에서 응급의료(SAMU)를 부르는 국내 번호는?", opts: ["119", "911", "17", "15"], a: 3, ex: "15는 SAMU, 17은 경찰, 18은 소방, 112는 EU 공통 번호예요."},
    {q: "건물 안에서 “Sortie de secours” 표지판이 가리키는 것은?", opts: ["화장실", "엘리베이터", "비상구", "안내 데스크"], a: 2, ex: "sortie(출구) + de secours(구조의, 비상의) = 비상구."},
    {q: "“불이야!”는 프랑스어로?", opts: ["Au feu !", "Attention !", "À l'eau !", "Au voleur !"], a: 0, ex: "le feu = 불. Attention !은 “조심해요!”, Au voleur !는 “도둑이야!”예요."}
  ],
  poll: {q: "해외여행 중 가장 걱정되는 긴급 상황은?", opts: ["🤒 갑자기 아플 때", "👜 소지품 분실·도난", "🧭 길을 잃었을 때", "🚗 교통사고", "🔥 화재·자연재해"]},
  write: {prompt: "Appelez ___ 패턴으로 누군가를 불러 달라는 문장을 만들어 보세요.", pattern: "Appelez ___, s'il vous plaît.", hint: "une ambulance / la police / les pompiers / un médecin", example: "Appelez les pompiers, s'il vous plaît."},
  dialog: {title: "길에서 일행이 쓰러졌어요", lines: [
    {who: "npc", es: "Qu'est-ce qui se passe ? Vous avez besoin d'aide ?", ko: "무슨 일이에요? 도움이 필요하세요?"},
    {who: "me", opts: [
      {es: "Oui, c'est une urgence. Mon ami s'est évanoui.", ko: "네, 긴급 상황이에요. 친구가 기절했어요.", ok: true},
      {es: "Non merci, ça va.", ko: "아니요, 괜찮아요.", ok: false, why: "친구가 쓰러진 상황인데 도움을 거절하면 안 되죠."},
      {es: "Où est le musée ?", ko: "박물관이 어디예요?", ok: false, why: "지금 상황과 전혀 관계없는 질문입니다."}
    ]},
    {who: "npc", es: "Mon Dieu ! J'appelle une ambulance ?", ko: "세상에! 구급차 부를까요?"},
    {who: "me", opts: [
      {es: "Demain, s'il vous plaît.", ko: "내일요.", ok: false, why: "응급 상황에서 내일 부르면 늦어요!"},
      {es: "Oui, s'il vous plaît, appelez le 15, vite !", ko: "네, 15번에 빨리 전화해 주세요!", ok: true},
      {es: "Je voudrais un café.", ko: "커피 주세요.", ok: false, why: "카페에서 주문할 때 쓰는 말입니다."}
    ]},
    {who: "npc", es: "Ils arrivent. Votre ami respire ? Il est blessé ?", ko: "오고 있어요. 친구분 숨은 쉬어요? 다쳤나요?"},
    {who: "me", opts: [
      {es: "Oui, il respire, mais il saigne de la tête.", ko: "네, 숨은 쉬는데 머리에서 피가 나요.", ok: true},
      {es: "Je m'appelle Minji.", ko: "제 이름은 민지예요.", ok: false, why: "질문은 친구의 상태입니다. 자기소개는 맞지 않아요."}
    ]},
    {who: "npc", es: "Restez calme, ne le bougez pas. Il y a un médecin ici ? Ah, regardez, l'ambulance arrive !", ko: "진정하세요, 움직이지 마세요. 여기 의사 있나요? 아, 보세요, 구급차가 도착해요!"},
    {who: "me", opts: [
      {es: "Au revoir !", ko: "안녕히 가세요!", ok: false, why: "도와준 사람에게 감사 인사를 먼저 해야겠죠."},
      {es: "Merci infiniment pour votre aide !", ko: "도와주셔서 정말 감사합니다!", ok: true},
      {es: "Je ne parle pas français.", ko: "프랑스어 못해요.", ok: false, why: "지금까지 잘 대화했잖아요!"}
    ]},
    {who: "npc", es: "Je vous en prie. Bon courage !", ko: "천만에요. 힘내세요!"}
  ]}
});

/* ===== 28. La police ===== */
window.VAMOS.chapters.push({
  id: "police", part: "safe", no: 28, emoji: "👮",
  ko: "경찰서", es: "La police", en: "Police",
  scene: "파리 지하철에서 가방을 도둑맞았습니다. 경찰서(commissariat)에 가서 도난 신고를 하고 보험용 신고 접수증(récépissé)을 받아 오는 미션입니다.",
  goals: ["분실·도난 사실과 잃어버린 물건을 설명할 수 있다", "언제·어디서 일어났는지 말할 수 있다", "보험용 접수증과 대사관 연락을 요청할 수 있다"],
  phrases: [
    {es: "Où est le commissariat ?", ko: "경찰서가 어디예요?", pr: "우 에 르 꼬미싸리아", mk: "qa", ans: {es: "Il est au bout de cette rue.", ko: "이 길 끝에 있어요."}},
    {es: "Je voudrais porter plainte pour un vol.", ko: "도난 신고를 하고 싶어요.", pr: "쥬 부드레 뽀르떼 쁠랭뜨 뿌르 앵 볼"},
    {es: "J'ai perdu mon passeport.", ko: "여권을 잃어버렸어요.", pr: "졔 뻬르뒤 몽 빠스뽀르"},
    {es: "On m'a volé mon portefeuille.", ko: "지갑을 도둑맞았어요.", pr: "옹 마 볼레 몽 뽀르뜨푀이으"},
    {es: "Au voleur !", ko: "도둑이야!", pr: "오 볼뢰르", mk: "short"},
    {es: "C'était dans le métro, ce matin.", ko: "오늘 아침 지하철에서였어요.", pr: "쎄떼 당 르 메트로, 쓰 마땡"},
    {es: "J'ai besoin d'un récépissé pour mon assurance.", ko: "보험용 신고 접수증이 필요해요.", pr: "졔 브주앵 댕 레쎄삐쎄 뿌르 모 나쒸랑스"},
    {es: "Je voudrais contacter mon ambassade.", ko: "대사관에 연락하고 싶어요.", pr: "쥬 부드레 꽁딱떼 모 낭바싸드"},
    {es: "Quelqu'un parle anglais ?", ko: "영어 하시는 분 있나요?", pr: "껠깽 빠를 앙글레"},
    {es: "Qu'est-ce qu'on vous a volé ?", ko: "무엇을 도둑맞으셨나요?", pr: "께스꽁 부 자 볼레", mk: "listen"},
    {es: "Remplissez ce formulaire.", ko: "이 서식을 작성해 주세요.", pr: "랑쁠리쎄 쓰 포르뮐레르", mk: "listen"},
    {es: "Objets trouvés", ko: "분실물 센터", pr: "오브졔 뜨루베", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "“잃어버렸다”는 J'ai perdu ~ (내가 잃음), “도둑맞았다”는 On m'a volé ~ (누군가 훔쳐 감)로 구분합니다. on은 “누군가”를 뜻하는 편리한 주어예요. 참고로 le vol은 “도난”이기도 하고 “비행편”이기도 해서 공항에서도 자주 보여요."},
    {mk: "culture", ko: "도시에서는 국가경찰(Police nationale)의 commissariat에서, 시골 지역에서는 헌병경찰(Gendarmerie)에서 신고를 받아요. 신고하면 받는 접수증(récépissé de plainte)이 보험 청구에 필요해요. 범인을 모르는 도난은 Ma Sécurité 사이트에서 온라인 신고(plainte en ligne)도 할 수 있지만 본인 인증 등 조건이 있으니, 여행자는 가까운 경찰서를 찾는 편이 확실해요."},
    {mk: "culture", ko: "여권을 잃어버렸다면 경찰 접수증을 받은 뒤 주프랑스 대한민국 대사관에서 여행증명서나 긴급여권을 발급받아야 합니다. 프랑스어로 분실물 센터는 “찾은 물건(objets trouvés)”이라고 부르는 점도 재미있죠. 여권 사본과 사진을 따로 보관해 두면 훨씬 빨라져요."}
  ],
  vocab: [
    {es: "le commissariat", ko: "경찰서"}, {es: "le vol", ko: "도난; 비행편"}, {es: "le voleur", ko: "도둑"},
    {es: "la plainte", ko: "신고, 고소"}, {es: "le passeport", ko: "여권"}, {es: "le portefeuille", ko: "지갑"},
    {es: "le sac à main", ko: "핸드백"}, {es: "le sac à dos", ko: "배낭"}, {es: "l'assurance (f.)", ko: "보험"},
    {es: "l'ambassade (f.)", ko: "대사관"}, {es: "le pickpocket", ko: "소매치기"}
  ],
  quiz: [
    {q: "“여권을 잃어버렸어요.”를 프랑스어로?", opts: ["J'ai perdu mon passeport.", "J'ai mon passeport.", "Je cherche le passeport.", "J'aime mon passeport."], a: 0, ex: "J'ai perdu = 잃어버렸다 (복합과거)."},
    {q: "commissariat는 무엇일까요?", opts: ["약국", "대사관", "경찰서", "은행"], a: 2, ex: "commissariat (de police) = 경찰서."},
    {q: "보험 청구를 위해 경찰에게 받아야 하는 서류는?", opts: ["la carte", "le récépissé de plainte", "l'ordonnance", "le menu"], a: 1, ex: "récépissé는 신고 접수증. ordonnance는 처방전입니다."},
    {q: "경찰이 “Qu'est-ce qu'on vous a volé ?”라고 물었습니다. 알맞은 대답은?", opts: ["Dans le métro.", "Ce matin.", "Je suis coréen.", "Mon portable et mon portefeuille."], a: 3, ex: "“무엇을 도둑맞았냐”는 질문이므로 물건을 답해야 합니다."},
    {q: "“Objets trouvés” 표지판이 있는 곳은?", opts: ["분실물 센터", "출입 금지 구역", "면세점", "매표소"], a: 0, ex: "objets(물건) + trouvés(찾은) = 분실물 센터."}
  ],
  poll: {q: "여행 중 가장 잃어버리기 싫은 물건은?", opts: ["🛂 여권", "📱 휴대폰", "💳 지갑·카드", "📷 카메라", "🎒 배낭 전체"]},
  write: {prompt: "On m'a volé ___ 패턴으로 도둑맞은 물건을 말해 보세요.", pattern: "On m'a volé ___.", hint: "mon portable / mon portefeuille / mon sac / mon appareil photo / mon passeport", example: "On m'a volé mon portable sur la place."},
  dialog: {title: "경찰서에서 도난 신고하기", lines: [
    {who: "npc", es: "Bonjour. Je peux vous aider ?", ko: "안녕하세요. 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Une table pour deux, s'il vous plaît.", ko: "두 명 자리 부탁해요.", ok: false, why: "레스토랑에서 쓰는 표현입니다."},
      {es: "Je voudrais porter plainte pour un vol.", ko: "도난 신고를 하고 싶어요.", ok: true},
      {es: "Il fait beau aujourd'hui.", ko: "오늘 날씨 좋네요.", ok: false, why: "경찰서에 온 목적을 말해야 해요."}
    ]},
    {who: "npc", es: "D'accord. Qu'est-ce qu'on vous a volé ?", ko: "알겠습니다. 무엇을 도둑맞으셨죠?"},
    {who: "me", opts: [
      {es: "On m'a volé mon sac à dos avec mon passeport dedans.", ko: "여권이 든 배낭을 도둑맞았어요.", ok: true},
      {es: "On m'a volé hier.", ko: "어제 도둑맞았어요.", ok: false, why: "무엇을 잃었는지 물었는데 시간만 답했어요."}
    ]},
    {who: "npc", es: "Où et quand est-ce que ça s'est passé ?", ko: "언제 어디서 일어났나요?"},
    {who: "me", opts: [
      {es: "Je viens de Corée du Sud.", ko: "한국에서 왔어요.", ok: false, why: "국적이 아니라 장소와 시간을 말해야 합니다."},
      {es: "Très bien, merci.", ko: "잘 지내요, 감사합니다.", ok: false, why: "안부 인사에 대한 대답이에요."},
      {es: "Dans le métro, sur la ligne 1, vers dix heures du matin.", ko: "지하철 1호선에서, 오전 10시쯤이요.", ok: true}
    ]},
    {who: "npc", es: "Bien. Remplissez ce formulaire, s'il vous plaît.", ko: "좋습니다. 이 서식을 작성해 주세요."},
    {who: "me", opts: [
      {es: "D'accord. Je peux avoir un récépissé pour mon assurance ?", ko: "네. 보험용 접수증을 받을 수 있을까요?", ok: true},
      {es: "Le formulaire, c'est combien ?", ko: "서식은 얼마예요?", ok: false, why: "신고 서식은 돈을 내는 것이 아닙니다. 보험용 접수증을 요청하는 게 핵심이에요."}
    ]},
    {who: "npc", es: "Bien sûr. Et pour le passeport, contactez votre ambassade.", ko: "물론이죠. 여권은 대사관에 연락하세요."}
  ]}
});

/* ===== 29. La santé ===== */
window.VAMOS.chapters.push({
  id: "health", part: "safe", no: 29, emoji: "🩺",
  ko: "건강·약국", es: "La santé", en: "Health",
  widget: "body",
  scene: "니스 여행 사흘째, 열이 나고 목이 아픕니다. 약국(pharmacie)에서 증상을 설명하고 필요하면 병원 진료를 받는 미션입니다.",
  goals: ["아픈 곳과 증상을 J'ai mal à ~ / J'ai ~ 로 말할 수 있다", "알레르기와 복용 중인 약을 알릴 수 있다", "약국에서 약을 사고 복용법을 이해할 수 있다"],
  phrases: [
    {es: "Je ne me sens pas bien.", ko: "몸이 안 좋아요.", pr: "쥬 느 므 쌍 빠 비앵", mk: "short"},
    {es: "J'ai mal à la tête.", ko: "머리가 아파요.", pr: "졔 말 아 라 떼뜨"},
    {es: "J'ai mal à la gorge.", ko: "목이 아파요.", pr: "졔 말 아 라 고르쥬"},
    {es: "J'ai de la fièvre.", ko: "열이 있어요.", pr: "졔 들 라 피에브르"},
    {es: "J'ai la diarrhée.", ko: "설사를 해요.", pr: "졔 라 디아레"},
    {es: "Je suis allergique à la pénicilline.", ko: "페니실린 알레르기가 있어요.", pr: "쥬 쒸 알레르지끄 아 라 뻬니씰린"},
    {es: "J'ai besoin d'un médecin.", ko: "의사가 필요해요.", pr: "졔 브주앵 댕 메드쌩"},
    {es: "Vous avez quelque chose contre le rhume ?", ko: "감기약 있나요?", pr: "부 자베 껠끄 쇼즈 꽁뜨르 르 륌", mk: "qa", ans: {es: "Oui, prenez ce sirop.", ko: "네, 이 시럽을 드세요."}},
    {es: "Depuis quand ?", ko: "언제부터요?", pr: "드쀠 깡", mk: "listen"},
    {es: "Prenez-le trois fois par jour.", ko: "하루 세 번 드세요.", pr: "프르네 르 뜨루아 푸아 빠르 쥬르", mk: "listen"},
    {es: "Pharmacie de garde", ko: "당번 약국(야간·휴일 영업)", pr: "파르마씨 드 가르드", mk: "look"},
    {es: "J'ai besoin d'une facture pour mon assurance.", ko: "보험용 영수증이 필요해요.", pr: "졔 브주앵 뒨 팍뛰르 뿌르 모 나쒸랑스"}
  ],
  tips: [
    {mk: "lang", ko: "“~가 아파요”는 J'ai mal + à + 정관사 + 신체부위예요. à와 정관사가 합쳐지는 것에 주의하세요: à la tête(머리), à l'oreille(귀), au ventre(배, à+le), aux pieds(발, à+les). 프랑스어는 “내 머리”가 아니라 la tête처럼 정관사를 써요."},
    {mk: "culture", ko: "프랑스 약국은 초록색 십자가 간판이 표시입니다. 약사가 가벼운 증상을 꽤 자세히 상담해 주니 병원보다 약국을 먼저 찾는 경우가 많아요. 해열진통제 파라세타몰(paracétamol)은 아주 흔한 상비약이에요. 밤이나 일요일엔 약국 문 앞에 붙은 pharmacie de garde(당번 약국) 안내를 확인하세요."},
    {mk: "culture", ko: "항생제 등 많은 약은 처방전(ordonnance) 없이는 살 수 없습니다. 여행자보험 청구를 위해 진료비 영수증(facture)과 진단서를 꼭 받아 두세요."}
  ],
  vocab: [
    {es: "la tête", ko: "머리"}, {es: "la gorge", ko: "목(목구멍)"}, {es: "le ventre", ko: "배"},
    {es: "le dos", ko: "등·허리"}, {es: "la dent", ko: "이(치아)"}, {es: "l'oreille (f.)", ko: "귀"},
    {es: "la fièvre", ko: "열"}, {es: "la toux", ko: "기침"}, {es: "l'ordonnance (f.)", ko: "처방전"},
    {es: "le sirop", ko: "시럽(물약)"}, {es: "le comprimé", ko: "알약"}, {es: "le pansement", ko: "반창고"}
  ],
  quiz: [
    {q: "“머리가 아파요.”를 프랑스어로?", opts: ["J'ai tête.", "J'ai mal à la tête.", "J'aime la tête.", "C'est la tête."], a: 1, ex: "J'ai mal à + 정관사 + 신체부위 = ~가 아파요."},
    {q: "“J'ai de la fièvre.”의 뜻은?", opts: ["열이 있어요.", "배고파요.", "추워요.", "피곤해요."], a: 0, ex: "la fièvre = 열. J'ai faim은 배고파요, J'ai froid는 추워요입니다."},
    {q: "발(les pieds)이 아플 때 알맞은 표현은?", opts: ["J'ai mal à les pieds.", "J'ai mal des pieds.", "J'ai mal aux pieds.", "Je suis mal pieds."], a: 2, ex: "à + les는 aux로 합쳐져요."},
    {q: "밤 11시에 약이 필요합니다. 어떤 간판을 찾아야 할까요?", opts: ["Fermé", "Soldes", "Consigne", "Pharmacie de garde"], a: 3, ex: "pharmacie de garde는 야간·휴일 당번 약국입니다."},
    {q: "약사가 “Prenez-le trois fois par jour.”라고 했습니다. 뜻은?", opts: ["하루 세 번 드세요.", "사흘 동안 쉬세요.", "세 알을 한 번에 드세요.", "3일 뒤에 다시 오세요."], a: 0, ex: "trois fois par jour = 하루에 세 번."}
  ],
  poll: {q: "여행 갈 때 꼭 챙기는 상비약은?", opts: ["💊 진통·해열제", "🤢 소화제·지사제", "🤧 감기약", "🩹 반창고·연고", "🚗 멀미약"]},
  write: {prompt: "바디 맵에서 고른 부위로 J'ai mal ___ 문장을 써 보세요. (à + le = au, à + les = aux!)", pattern: "J'ai mal ___.", hint: "à la tête / au ventre / au dos / à l'oreille / aux pieds", example: "J'ai mal au ventre depuis hier."},
  dialog: {title: "약국에서 증상 설명하기", lines: [
    {who: "npc", es: "Bonjour. Qu'est-ce qui ne va pas ?", ko: "안녕하세요. 어디가 불편하세요?"},
    {who: "me", opts: [
      {es: "J'ai très mal à la gorge et j'ai de la fièvre.", ko: "목이 많이 아프고 열이 있어요.", ok: true},
      {es: "Je m'appelle Jisoo.", ko: "제 이름은 지수예요.", ok: false, why: "“어디가 불편하냐”는 질문엔 증상을 말해야 해요."},
      {es: "Je voudrais une chambre double.", ko: "더블룸 주세요.", ok: false, why: "호텔에서 쓰는 표현입니다."}
    ]},
    {who: "npc", es: "Depuis quand ?", ko: "언제부터요?"},
    {who: "me", opts: [
      {es: "Le matin.", ko: "아침에요.", ok: false, why: "“언제부터”에는 depuis(~부터)로 답하는 게 자연스러워요."},
      {es: "Depuis hier soir.", ko: "어젯밤부터요.", ok: true}
    ]},
    {who: "npc", es: "Vous êtes allergique à un médicament ?", ko: "알레르기 있는 약이 있나요?"},
    {who: "me", opts: [
      {es: "Oui, j'aime beaucoup.", ko: "네, 아주 좋아해요.", ok: false, why: "약 알레르기 여부를 묻는 질문입니다."},
      {es: "Oui, je suis allergique à l'aspirine.", ko: "네, 아스피린 알레르기가 있어요.", ok: true},
      {es: "Trois euros.", ko: "3유로요.", ok: false, why: "가격을 묻는 게 아니에요."}
    ]},
    {who: "npc", es: "Alors je vous donne du paracétamol. Prenez-le trois fois par jour, après les repas.", ko: "그럼 파라세타몰을 드릴게요. 하루 세 번, 식후에 드세요."},
    {who: "me", opts: [
      {es: "Très bien. Je peux avoir une facture pour mon assurance ?", ko: "알겠습니다. 보험용 영수증 받을 수 있을까요?", ok: true},
      {es: "Trois fois par semaine ?", ko: "일주일에 세 번이요?", ok: false, why: "par jour(하루에)라고 했어요. 잘못 알아들었네요."}
    ]},
    {who: "npc", es: "Bien sûr. Si vous avez encore de la fièvre demain, allez voir un médecin.", ko: "물론이죠. 내일도 열이 계속되면 의사에게 진료를 받으세요."}
  ]}
});

/* ===== 30. Manger au restaurant ===== */
window.VAMOS.chapters.push({
  id: "eatingout", part: "food", no: 30, emoji: "🍽️",
  ko: "레스토랑·바", es: "Manger au restaurant", en: "Eating Out",
  widget: "menu",
  scene: "파리의 비스트로에서 점심 세트(formule)를 먹고, 저녁엔 와인 바에서 음료를 주문한 뒤 계산까지 마치는 미션입니다.",
  goals: ["자리 요청부터 주문·추가 요청까지 할 수 있다", "고기 굽기·음료 등 원하는 방식을 말할 수 있다", "계산서를 요청하고 맛에 대한 칭찬·불만을 표현할 수 있다"],
  phrases: [
    {es: "Une table pour deux, s'il vous plaît.", ko: "두 명 자리 부탁해요.", pr: "윈 따블 뿌르 되, 씰 부 쁠레"},
    {es: "La carte, s'il vous plaît.", ko: "메뉴판 주세요.", pr: "라 꺄르뜨, 씰 부 쁠레"},
    {es: "Qu'est-ce que vous me conseillez ?", ko: "뭘 추천하세요?", pr: "께스끄 부 므 꽁쎄이예", mk: "qa", ans: {es: "Le confit de canard est délicieux.", ko: "오리 콩피가 정말 맛있어요."}},
    {es: "Qu'est-ce qu'il y a dans ce plat ?", ko: "이 요리엔 뭐가 들어가요?", pr: "께스낄 리 아 당 쓰 쁠라"},
    {es: "Pour moi, la formule du midi.", ko: "저는 점심 세트로 할게요.", pr: "뿌르 무아, 라 포르뮐 뒤 미디"},
    {es: "Un demi, s'il vous plaît.", ko: "생맥주 한 잔이요.", pr: "앵 드미, 씰 부 쁠레", mk: "short"},
    {es: "Saignant / À point / Bien cuit", ko: "레어 / 미디엄 / 웰던", pr: "쎄냥 / 아 뿌앵 / 비앵 뀌"},
    {es: "Vous avez choisi ?", ko: "고르셨어요? (주문하시겠어요?)", pr: "부 자베 슈아지", mk: "listen"},
    {es: "C'est délicieux !", ko: "정말 맛있어요!", pr: "쎄 델리씨외"},
    {es: "L'addition, s'il vous plaît.", ko: "계산서 주세요.", pr: "라디씨옹, 씰 부 쁠레", mk: "short"},
    {es: "Mon plat est froid.", ko: "제 요리가 식었어요.", pr: "몽 쁠라 에 프루아"},
    {es: "Plat du jour", ko: "오늘의 요리", pr: "쁠라 뒤 쥬르", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "프랑스에서 메뉴판은 la carte이고, le menu나 la formule는 정해진 코스 세트를 뜻해요. 그리고 l'entrée는 “메인”이 아니라 “전채(애피타이저)”예요. 메인 요리는 le plat (principal)이라고 해요. 웨이터를 부를 땐 “Garçon !”이 아니라 “Monsieur / Madame, s'il vous plaît !”가 정중해요."},
    {mk: "culture", ko: "프랑스 점심은 보통 12~14시, 저녁은 19시 반 이후예요. 식당에서는 수돗물을 무료로 요청할 수 있으니 “Une carafe d'eau, s'il vous plaît.”라고 말해 보세요. 생수(eau minérale)는 따로 돈을 내요."},
    {mk: "culture", ko: "계산서는 직접 요청하기 전엔 잘 가져다주지 않아요. 손님을 재촉하지 않는 게 예의이기 때문이에요. 가격에 봉사료가 포함(service compris)되어 있어 팁은 의무가 아니며, 만족했다면 잔돈이나 몇 유로를 남기면 충분해요."}
  ],
  vocab: [
    {es: "la carte", ko: "메뉴판"}, {es: "l'entrée (f.)", ko: "전채(애피타이저)"}, {es: "le plat principal", ko: "메인 요리"},
    {es: "le dessert", ko: "디저트"}, {es: "la boisson", ko: "음료"}, {es: "le serveur / la serveuse", ko: "웨이터 / 웨이트리스"},
    {es: "l'addition (f.)", ko: "계산서"}, {es: "le pourboire", ko: "팁"}, {es: "la carafe d'eau", ko: "(무료) 물 한 병"},
    {es: "le verre", ko: "잔·컵"}, {es: "la serviette", ko: "냅킨"}, {es: "le plat du jour", ko: "오늘의 요리"}
  ],
  quiz: [
    {q: "“계산서 주세요.”는?", opts: ["La carte, s'il vous plaît.", "La table, s'il vous plaît.", "L'addition, s'il vous plaît.", "Un demi, s'il vous plaît."], a: 2, ex: "addition = 계산서, carte = 메뉴판, demi = 생맥주."},
    {q: "스테이크를 미디엄으로 원할 때?", opts: ["À point", "Saignant", "Bien cuit", "Cru"], a: 0, ex: "saignant 레어 / à point 미디엄 / bien cuit 웰던."},
    {q: "프랑스 식당 메뉴의 “entrée”는?", opts: ["메인 요리", "전채(애피타이저)", "디저트", "음료"], a: 1, ex: "entrée는 “들어가는 요리”, 즉 코스의 첫 요리예요."},
    {q: "웨이터가 “Vous avez choisi ?”라고 물으면?", opts: ["네 명이라고 답한다", "화장실 위치를 묻는다", "맛있었다고 말한다", "고르셨냐는 뜻 → 주문하면 된다"], a: 3, ex: "choisir = 고르다. 주문을 받는 말입니다."},
    {q: "무료 수돗물을 달라고 할 때?", opts: ["Une carafe d'eau, s'il vous plaît.", "Une bouteille de champagne.", "Un demi, s'il vous plaît.", "Un café crème."], a: 0, ex: "carafe d'eau = 물병에 담긴 수돗물. 보통 무료예요."}
  ],
  poll: {q: "파리 비스트로에서 제일 먼저 시켜 보고 싶은 요리는?", opts: ["🥩 스테이크 프리트", "🦆 오리 콩피", "🧅 어니언 수프", "🐌 에스카르고", "🥪 크로크 무슈"]},
  write: {prompt: "메뉴판 위젯에서 고른 음식으로 주문 문장을 만들어 보세요.", pattern: "Pour moi, ___, s'il vous plaît.", hint: "le steak-frites / la soupe à l'oignon / un verre de vin rouge", example: "Pour moi, un croque-monsieur et un demi, s'il vous plaît."},
  dialog: {title: "비스트로에서 점심 주문하기", lines: [
    {who: "npc", es: "Bonjour ! Vous êtes combien ?", ko: "안녕하세요! 몇 분이세요?"},
    {who: "me", opts: [
      {es: "Nous sommes deux. Vous avez une table en terrasse ?", ko: "두 명이에요. 테라스 자리 있나요?", ok: true},
      {es: "Il est deux heures.", ko: "두 시예요.", ok: false, why: "시간이 아니라 인원을 물었어요."},
      {es: "Deux euros.", ko: "2유로요.", ok: false, why: "가격이 아니라 인원을 말해야 합니다."}
    ]},
    {who: "npc", es: "Oui, suivez-moi. Voici la carte. Vous avez choisi ?", ko: "네, 따라오세요. 메뉴판 여기 있습니다. 고르셨어요?"},
    {who: "me", opts: [
      {es: "L'addition, s'il vous plaît.", ko: "계산서 주세요.", ok: false, why: "아직 주문도 안 했어요!"},
      {es: "Pour moi, la formule du midi. Qu'est-ce qu'il y a en entrée ?", ko: "저는 점심 세트요. 전채는 뭐가 있어요?", ok: true}
    ]},
    {who: "npc", es: "En entrée, soupe à l'oignon ou salade de chèvre chaud, et en plat, steak-frites ou poisson du jour.", ko: "전채는 어니언 수프나 따뜻한 염소 치즈 샐러드, 메인은 스테이크 프리트나 오늘의 생선 요리가 있어요."},
    {who: "me", opts: [
      {es: "Soupe à l'oignon et steak-frites, s'il vous plaît.", ko: "어니언 수프랑 스테이크 프리트 주세요.", ok: true},
      {es: "Je n'ai pas faim.", ko: "배 안 고파요.", ok: false, why: "이미 점심 세트를 시키겠다고 했잖아요."},
      {es: "J'ai mal à la tête.", ko: "머리가 아파요.", ok: false, why: "건강 상황에서 쓰는 표현이에요."}
    ]},
    {who: "npc", es: "Et pour la cuisson du steak ?", ko: "스테이크는 어떻게 구워 드릴까요?"},
    {who: "me", opts: [
      {es: "Très froid, merci.", ko: "아주 차갑게요.", ok: false, why: "굽기 정도를 물었어요. saignant / à point / bien cuit 중에 고르세요."},
      {es: "À point, s'il vous plaît. Et une carafe d'eau.", ko: "미디엄으로요. 그리고 물 한 병 주세요.", ok: true}
    ]},
    {who: "npc", es: "Parfait. Je vous apporte ça tout de suite.", ko: "좋습니다. 바로 가져다 드릴게요."}
  ]}
});

/* ===== 31. Faire les courses ===== */
window.VAMOS.chapters.push({
  id: "selfcatering", part: "food", no: 31, emoji: "🛒",
  ko: "장보기·요리", es: "Faire les courses", en: "Self-Catering",
  scene: "니스의 숙소에 머물며 직접 저녁을 해 먹기로 했습니다. 구시가지 아침 시장(marché)에서 원하는 양만큼 재료를 사고 조리법을 물어보는 미션입니다.",
  goals: ["무게·개수·포장 단위로 원하는 양을 말할 수 있다", "가격과 신선도·원산지를 물어볼 수 있다", "간단한 조리 방법 표현을 이해할 수 있다"],
  phrases: [
    {es: "C'est à qui ?", ko: "누구 차례예요? (상인이 묻는 말)", pr: "쎄 따 끼", mk: "qa", ans: {es: "C'est à moi !", ko: "제 차례예요!"}},
    {es: "Une livre de tomates, s'il vous plaît.", ko: "토마토 500그램 주세요.", pr: "윈 리브르 드 또마뜨, 씰 부 쁠레"},
    {es: "Cent grammes de jambon cru.", ko: "생햄 100그램이요.", pr: "쌍 그람 드 쟝봉 크뤼"},
    {es: "Une douzaine d'œufs.", ko: "달걀 한 다스(12개)요.", pr: "윈 두젠 되"},
    {es: "Un peu plus, s'il vous plaît.", ko: "조금 더 주세요.", pr: "앵 뾔 쁠뤼스, 씰 부 쁠레"},
    {es: "C'est combien le kilo ?", ko: "1킬로에 얼마예요?", pr: "쎄 꽁비앵 르 낄로"},
    {es: "Je peux goûter ?", ko: "맛봐도 돼요?", pr: "쥬 뾔 구떼"},
    {es: "Ça vient d'où ?", ko: "어디서 온 거예요? (원산지)", pr: "싸 비앵 두"},
    {es: "Et avec ceci ?", ko: "그 밖에 더 필요하세요?", pr: "에 아베끄 쓰씨", mk: "listen"},
    {es: "Ce sera tout, merci.", ko: "그게 다예요, 감사합니다.", pr: "쓰 쓰라 뚜, 메르씨", mk: "short"},
    {es: "Ça se cuisine comment ?", ko: "이건 어떻게 요리해요?", pr: "싸 쓰 뀌진 꼬망"},
    {es: "À consommer de préférence avant le…", ko: "~까지 섭취 권장 (유통기한 표시)", pr: "아 꽁쏘메 드 프레페랑스 아방 르", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "양을 말할 때는 [수량] + de + 재료: un kilo de, cent grammes de, une bouteille de(병), une boîte de(캔·상자). 모음 앞에서는 d'가 돼요: une douzaine d'œufs. 시장에서는 500g을 옛 단위로 une livre(1리브르)라고 부르는 일이 많아요."},
    {mk: "culture", ko: "프랑스 시장 상인은 계산 전에 거의 꼭 “Et avec ceci ?”(그 밖에는요?)라고 물어요. 다 샀으면 “Ce sera tout.”라고 답하세요. 시장에서는 과일·채소를 손님이 마음대로 만지기보다 상인이 골라 담아 주는 경우가 많으니, 만지기 전에 물어보는 게 좋아요."},
    {mk: "culture", ko: "프랑스는 일회용 비닐봉지 사용이 금지되어 있어서 장바구니를 챙겨 가면 편해요. 일요일 오후에는 많은 가게가 문을 닫고, 시장은 대개 오전에만 열리니 일찍 가세요."}
  ],
  vocab: [
    {es: "le marché", ko: "시장"}, {es: "le supermarché", ko: "슈퍼마켓"}, {es: "la boulangerie", ko: "빵집"},
    {es: "la boucherie", ko: "정육점"}, {es: "la poissonnerie", ko: "생선 가게"}, {es: "les fruits (m.)", ko: "과일"},
    {es: "les légumes (m.)", ko: "채소"}, {es: "l'huile d'olive (f.)", ko: "올리브유"}, {es: "la poêle", ko: "프라이팬"},
    {es: "la casserole", ko: "냄비"}, {es: "le sac", ko: "봉투, 가방"}, {es: "la fromagerie", ko: "치즈 가게"}
  ],
  quiz: [
    {q: "시장에서 “토마토 500그램”을 달라고 할 때?", opts: ["Cinq cents tomates", "Une livre de tomates", "Un kilo de tomates", "Cinq tomates"], a: 1, ex: "une livre = 500g. 시장에서 자주 쓰는 단위예요."},
    {q: "시장 상인이 “C'est à qui ?”라고 하면 무슨 뜻?", opts: ["누구 차례예요?", "가장 싼 게 뭐예요?", "몇 시에 닫아요?", "사장님이 누구세요?"], a: 0, ex: "à qui = 누구의. 다음 순서를 묻는 말입니다."},
    {q: "une douzaine d'œufs는 달걀 몇 개?", opts: ["6개", "10개", "20개", "12개"], a: 3, ex: "douzaine = 12개(한 다스)."},
    {q: "생선을 사려면 어디로 가야 할까요?", opts: ["la boulangerie", "la boucherie", "la poissonnerie", "la pharmacie"], a: 2, ex: "poisson(생선) → poissonnerie."},
    {q: "상인이 “Et avec ceci ?”라고 물을 때 더 살 게 없다면?", opts: ["Ce sera tout, merci.", "Oui, s'il vous plaît.", "Un peu plus.", "J'aime ça."], a: 0, ex: "Ce sera tout = 그게 다예요."}
  ],
  poll: {q: "프랑스 숙소에서 직접 요리한다면 무엇을 만들고 싶나요?", opts: ["🍆 라타투이", "🍳 치즈 오믈렛", "🥗 니수아즈 샐러드", "🧀 치즈·바게트 플레이트", "🍜 결국 라면…"]},
  write: {prompt: "시장에서 원하는 재료를 양과 함께 주문해 보세요.", pattern: "___ de ___, s'il vous plaît.", hint: "un kilo / une livre / cent grammes / une douzaine / une bouteille", example: "Un kilo d'oranges et une bouteille d'huile d'olive, s'il vous plaît."},
  dialog: {title: "시장에서 재료 사기", lines: [
    {who: "npc", es: "Bonjour ! C'est à qui ?", ko: "안녕하세요! 누구 차례세요?"},
    {who: "me", opts: [
      {es: "C'est à moi. Un kilo de tomates, s'il vous plaît.", ko: "제 차례예요. 토마토 1킬로 주세요.", ok: true},
      {es: "C'est mardi.", ko: "화요일이에요.", ok: false, why: "“누구 차례냐”는 질문입니다."},
      {es: "Non, merci.", ko: "아니요, 괜찮아요.", ok: false, why: "순서를 묻는 질문에 맞지 않아요."}
    ]},
    {who: "npc", es: "Voilà. Elles sont très bonnes, elles viennent de Provence. Et avec ceci ?", ko: "여기 있어요. 프로방스산이라 아주 좋아요. 그 밖에 더 필요하세요?"},
    {who: "me", opts: [
      {es: "Oui, un morceau de fromage de chèvre. Je peux goûter ?", ko: "네, 염소 치즈 한 조각이요. 맛봐도 돼요?", ok: true},
      {es: "L'addition, s'il vous plaît.", ko: "계산서 주세요.", ok: false, why: "레스토랑 표현이에요. 시장에서는 “Ça fait combien ?”(얼마예요?)라고 물어요."}
    ]},
    {who: "npc", es: "Bien sûr, goûtez. Alors ?", ko: "물론이죠, 드셔 보세요. 어때요?"},
    {who: "me", opts: [
      {es: "J'ai mal.", ko: "아파요.", ok: false, why: "맛 평가가 필요해요."},
      {es: "Très froid.", ko: "아주 차가워요.", ok: false, why: "치즈 맛을 칭찬하는 게 어울려요."},
      {es: "Délicieux ! Un peu plus, s'il vous plaît.", ko: "정말 맛있어요! 조금 더 주세요.", ok: true}
    ]},
    {who: "npc", es: "Très bien. Et avec ceci ?", ko: "좋아요. 그 밖에는요?"},
    {who: "me", opts: [
      {es: "Ce sera tout, merci. Ça fait combien ?", ko: "그게 다예요. 얼마예요?", ok: true},
      {es: "Un peu plus, plus, plus.", ko: "조금 더, 더, 더.", ok: false, why: "이제 계산할 차례예요."}
    ]},
    {who: "npc", es: "Ça fait neuf euros cinquante. Bonne journée !", ko: "9유로 50센트입니다. 좋은 하루 보내세요!"}
  ]}
});

/* ===== 32. Repas végétariens et spéciaux ===== */
window.VAMOS.chapters.push({
  id: "vegetarian", part: "food", no: 32, emoji: "🥗",
  ko: "채식·알레르기", es: "Repas végétariens et spéciaux", en: "Vegetarian & Special Meals",
  scene: "함께 여행하는 동료는 채식주의자이고, 나는 견과류 알레르기가 있습니다. 니스의 레스토랑에서 식단 조건을 정확히 전달하고 안전한 메뉴를 고르는 미션입니다.",
  goals: ["채식·비건 등 식단을 설명할 수 있다", "알레르기 재료와 빼 달라는 요청을 말할 수 있다", "요리에 특정 재료가 들어가는지 확인할 수 있다"],
  phrases: [
    {es: "Je suis végétarien / végétarienne.", ko: "저는 채식주의자예요. (남/여)", pr: "쥬 쒸 베제따리앵 / 베제따리엔"},
    {es: "Je suis végan / végane.", ko: "저는 비건이에요. (남/여)", pr: "쥬 쒸 베강 / 베간"},
    {es: "Je ne mange ni viande ni poisson.", ko: "고기도 생선도 안 먹어요.", pr: "쥬 느 망쥬 니 비앙드 니 뿌아쏭"},
    {es: "Vous avez des plats végétariens ?", ko: "채식 요리 있나요?", pr: "부 자베 데 쁠라 베제따리앵", mk: "qa", ans: {es: "Oui, nous avons une ratatouille et un risotto aux légumes.", ko: "네, 라타투이와 채소 리소토가 있어요."}},
    {es: "Il y a de la viande ou du bouillon de viande ?", ko: "고기나 고기 육수가 들어가요?", pr: "일 리 아 들 라 비앙드 우 뒤 부이용 드 비앙드"},
    {es: "Je suis allergique aux fruits à coque.", ko: "견과류 알레르기가 있어요.", pr: "쥬 쒸 알레르지끄 오 프뤼 아 꼬끄"},
    {es: "Vous pouvez le préparer sans œuf ?", ko: "달걀 빼고 만들어 줄 수 있어요?", pr: "부 뿌베 르 프레빠레 쌍 죄프"},
    {es: "Sans gluten", ko: "글루텐 프리", pr: "쌍 글뤼뗀", mk: "look"},
    {es: "Sans lardons, s'il vous plaît.", ko: "베이컨 조각 빼 주세요.", pr: "쌍 라르동, 씰 부 쁠레", mk: "short"},
    {es: "C'est très grave si j'en mange.", ko: "먹으면 아주 위험해요.", pr: "쎄 뜨레 그라브 씨 쟝 망쥬"},
    {es: "Il y a un peu de thon.", ko: "참치가 조금 들어가요.", pr: "일 리 아 앵 뾔 드 똥", mk: "listen"},
    {es: "C'est cuisiné au beurre ?", ko: "버터로 요리했나요?", pr: "쎄 뀌지네 오 뵈르"}
  ],
  tips: [
    {mk: "lang", ko: "sans + 재료 = “~ 없이/빼고”. Sans oignon(양파 빼고), sans crème(크림 빼고). 들어가는지 확인할 땐 “Il y a du / de la ~ dedans ?”(~가 들어가요?)를 쓰세요. 성별에 따라 végétarien / végétarienne으로 어미가 바뀌어요."},
    {mk: "culture", ko: "프랑스 요리에는 버터·크림이 기본이고, 샐러드나 키슈에 베이컨 조각(lardons)이, 수프에는 고기 육수가 들어가는 경우가 흔해요. 니스 명물 니수아즈 샐러드(salade niçoise)도 참치·달걀·안초비가 들어가니 채식주의자는 꼭 확인하세요."},
    {mk: "culture", ko: "EU 규정상 식당은 14가지 주요 알레르기 성분 정보를 제공해야 해서 “Vous avez la liste des allergènes ?”(알레르기 성분표 있나요?)라고 물으면 보여 주는 곳이 많아요. 파리 같은 대도시에는 비건 식당도 빠르게 늘고 있어요."}
  ],
  vocab: [
    {es: "la viande", ko: "고기"}, {es: "le poisson", ko: "생선"}, {es: "les fruits de mer (m.)", ko: "해산물"},
    {es: "l'œuf (m.)", ko: "달걀"}, {es: "les produits laitiers (m.)", ko: "유제품"}, {es: "les fruits à coque (m.)", ko: "견과류"},
    {es: "le gluten", ko: "글루텐"}, {es: "le bouillon", ko: "육수"}, {es: "les légumineuses (f.)", ko: "콩류"},
    {es: "les allergènes (m.)", ko: "알레르기 유발 성분"}, {es: "les lardons (m.)", ko: "베이컨 조각"}
  ],
  quiz: [
    {q: "“견과류 알레르기가 있어요.”를 프랑스어로?", opts: ["J'aime les fruits à coque.", "Je suis allergique aux fruits à coque.", "Je n'ai pas de fruits à coque.", "Je veux des fruits à coque."], a: 1, ex: "être allergique à ~ = ~에 알레르기가 있다. à + les = aux."},
    {q: "“Sans lardons, s'il vous plaît.”의 뜻은?", opts: ["베이컨 추가요.", "베이컨만 주세요.", "베이컨 빼 주세요.", "베이컨 얼마예요?"], a: 2, ex: "sans = ~ 없이."},
    {q: "요리에 고기 육수가 들어가는지 확인하는 질문은?", opts: ["Il y a du bouillon de viande ?", "Où est la viande ?", "C'est combien, la viande ?", "Vous aimez la viande ?"], a: 0, ex: "Il y a ~ ? = ~가 있어요(들어가요)?"},
    {q: "포장지에 “Sans gluten”이라고 적혀 있다면?", opts: ["글루텐 함유", "유기농", "무설탕", "글루텐 프리"], a: 3, ex: "sans gluten = 글루텐이 없음."},
    {q: "여성 채식주의자가 자신을 소개할 때 알맞은 말은?", opts: ["Je suis légume.", "Je suis végétarien.", "Je suis végétarienne.", "J'ai végétarienne."], a: 2, ex: "여성은 végétarienne. légume은 “채소”라서 “저는 채소예요”가 돼요."}
  ],
  poll: {q: "해외 식당에서 식단 요청을 해 본 적이 있나요?", opts: ["🙋 자주 해요", "🙂 한두 번", "😅 말하기 어려워 그냥 먹었어요", "🤷 필요 없었어요"]},
  write: {prompt: "sans를 넣어 나만의 식단 요청 문장을 만들어 보세요.", pattern: "Vous pouvez le préparer sans ___ ?", hint: "oignon / ail(마늘) / œuf / beurre / crème / gluten", example: "Vous pouvez le préparer sans oignon, s'il vous plaît ?"},
  dialog: {title: "채식·알레르기 조건으로 주문하기", lines: [
    {who: "npc", es: "Vous avez choisi ?", ko: "주문하실 것 고르셨어요?"},
    {who: "me", opts: [
      {es: "Ma collègue est végétarienne. Vous avez des plats végétariens ?", ko: "제 동료가 채식주의자예요. 채식 요리 있나요?", ok: true},
      {es: "Nous venons de Corée.", ko: "저희는 한국에서 왔어요.", ok: false, why: "주문을 묻는 질문엔 식단 조건부터 알려야 해요."}
    ]},
    {who: "npc", es: "Oui, la ratatouille ou la salade niçoise.", ko: "네, 라타투이나 니수아즈 샐러드가 있어요."},
    {who: "me", opts: [
      {es: "Deux salades, vite.", ko: "샐러드 두 개, 빨리요.", ok: false, why: "니수아즈 샐러드엔 보통 참치·달걀이 들어가요. 확인이 필요합니다."},
      {es: "Dans la salade niçoise, il y a du thon ou des œufs ?", ko: "니수아즈 샐러드에 참치나 달걀이 들어가요?", ok: true},
      {es: "Où sont les toilettes ?", ko: "화장실 어디예요?", ok: false, why: "주문 흐름과 관계없는 질문입니다."}
    ]},
    {who: "npc", es: "Oui, il y a du thon, des œufs et des anchois. Mais la ratatouille, c'est seulement des légumes.", ko: "네, 참치·달걀·안초비가 들어가요. 하지만 라타투이는 채소만 들어가요."},
    {who: "me", opts: [
      {es: "Parfait, une ratatouille pour elle. Et moi, je suis allergique aux fruits à coque.", ko: "좋아요, 그녀에겐 라타투이 하나요. 그리고 저는 견과류 알레르기가 있어요.", ok: true},
      {es: "Alors, la salade au thon pour elle.", ko: "그럼 그녀에겐 참치 샐러드로요.", ok: false, why: "채식주의자에게 참치가 든 샐러드는 맞지 않아요."}
    ]},
    {who: "npc", es: "C'est noté. Pour vous, le poulet rôti ? Il est servi avec une salade aux noix.", ko: "알겠습니다. 손님은 로스트 치킨 어떠세요? 호두 샐러드가 곁들여 나와요."},
    {who: "me", opts: [
      {es: "Oui, avec beaucoup de noix !", ko: "네, 호두 듬뿍이요!", ok: false, why: "호두는 견과류! 알레르기가 있다고 했잖아요."},
      {es: "Oui, mais sans noix, s'il vous plaît. Pas de fruits à coque du tout, c'est très grave.", ko: "네, 하지만 호두는 빼 주세요. 견과류는 절대 안 돼요, 아주 위험해요.", ok: true}
    ]},
    {who: "npc", es: "Ne vous inquiétez pas, je préviens le cuisinier.", ko: "걱정 마세요, 요리사에게 전달할게요."}
  ]}
});

/* ===== 33. Décoder le menu ===== */
window.VAMOS.chapters.push({
  id: "decoder", part: "food", no: 33, emoji: "📜",
  ko: "메뉴판 해독", es: "Décoder le menu", en: "Menu Decoder",
  scene: "그림 하나 없는 프랑스어 메뉴판을 받았습니다. 요리 이름과 조리법 단어를 해독해서 프랑스 대표 요리를 골라 보는 미션입니다.",
  goals: ["프랑스 대표 요리 이름과 특징을 알 수 있다", "grillé, rôti, au four 등 조리법 단어를 해독할 수 있다", "메뉴판 구조(entrée·plat·fromage·dessert)를 이해할 수 있다"],
  phrases: [
    {es: "croque-monsieur", ko: "크로크 무슈: 햄과 치즈를 식빵 사이에 넣고 위에 베샤멜·치즈를 얹어 구운 따뜻한 샌드위치", pr: "크로끄 므씨외", mk: "look"},
    {es: "bœuf bourguignon", ko: "뵈프 부르기뇽: 소고기를 부르고뉴 레드와인에 양파·버섯·베이컨과 함께 오래 끓인 스튜", pr: "뵈프 부르기뇽"},
    {es: "ratatouille", ko: "라타투이: 가지·애호박·피망·토마토를 올리브유에 뭉근히 익힌 프로방스 채소 요리", pr: "라따뚜이"},
    {es: "quiche lorraine", ko: "키슈 로렌: 달걀·생크림·베이컨 조각을 파이 반죽에 부어 구운 로렌 지방의 타르트", pr: "끼슈 로렌"},
    {es: "soupe à l'oignon gratinée", ko: "어니언 수프: 갈색으로 볶은 양파 수프에 바게트와 치즈를 올려 오븐에 구운 요리", pr: "쑤쁘 아 로뇽 그라띠네"},
    {es: "escargots de Bourgogne", ko: "부르고뉴식 달팽이: 마늘·파슬리 버터를 채워 오븐에 구운 달팽이 요리", pr: "에스까르고 드 부르고뉴"},
    {es: "confit de canard", ko: "오리 콩피: 오리 다리를 자기 기름에 천천히 익힌 뒤 껍질을 바삭하게 구운 남서부 요리", pr: "꽁피 드 꺄나르"},
    {es: "steak-frites", ko: "스테이크 프리트: 구운 스테이크에 감자튀김을 곁들인 비스트로 대표 메뉴", pr: "스떼끄 프리뜨"},
    {es: "crème brûlée", ko: "크렘 브륄레: 바닐라 커스터드 위에 뿌린 설탕을 불로 그을려 바삭하게 만든 디저트", pr: "크렘 브륄레"},
    {es: "Qu'est-ce que c'est, exactement ?", ko: "이건 정확히 뭐예요?", pr: "께스끄 쎄, 에그작뜨망", mk: "qa", ans: {es: "C'est un ragoût de haricots blancs avec du canard et de la saucisse.", ko: "오리고기와 소시지를 넣은 흰 강낭콩 스튜예요."}},
    {es: "C'est épicé ?", ko: "매워요?", pr: "쎄 떼삐쎄", mk: "short"},
    {es: "C'est la spécialité de la maison.", ko: "저희 집 대표 요리예요.", pr: "쎄 라 스뻬씨알리떼 들 라 메종", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "메뉴 이름은 [재료] + [조리법·소스] 공식으로 해독하세요. poulet rôti(통닭구이), saumon grillé(연어 그릴구이), tomates farcies(속을 채운 토마토). “à la ~”는 “~식으로”라는 뜻이라 à la provençale은 토마토·마늘·허브를 쓴 프로방스식이에요. 메뉴에 maison이 붙으면 “직접 만든(수제)”이라는 뜻이에요."},
    {mk: "culture", ko: "프랑스 요리는 지역색이 뚜렷해요. 부르고뉴는 뵈프 부르기뇽과 달팽이, 남서부는 오리 콩피와 카술레, 마르세유는 생선 스튜 부야베스(bouillabaisse), 알자스는 슈크루트로 유명해요. 여행하는 지역의 명물을 메뉴에서 찾아보세요."},
    {mk: "lang", ko: "코스 순서는 entrée(전채) → plat(메인) → fromage(치즈) → dessert(디저트)예요. 치즈가 디저트보다 먼저 나온다는 점이 한국과 달라요. 식사 끝엔 보통 에스프레소(un café)를 마셔요."}
  ],
  vocab: [
    {es: "grillé", ko: "그릴에 구운"}, {es: "frit", ko: "튀긴"}, {es: "rôti", ko: "(오븐·불에) 통째로 구운"},
    {es: "au four", ko: "오븐에 구운"}, {es: "à la vapeur", ko: "찐"}, {es: "mijoté", ko: "뭉근히 오래 끓인"},
    {es: "farci", ko: "속을 채운"}, {es: "cru", ko: "날것의"}, {es: "gratiné", ko: "치즈를 올려 노릇하게 구운"},
    {es: "le porc", ko: "돼지고기"}, {es: "l'agneau (m.)", ko: "양고기"}, {es: "le canard", ko: "오리고기"}
  ],
  quiz: [
    {q: "poulet rôti는 어떤 요리일까요?", opts: ["닭고기 수프", "오븐에 통째로 구운 닭", "닭튀김", "닭고기 회"], a: 1, ex: "rôti = (오븐·불에) 통째로 구운."},
    {q: "소고기를 레드와인에 오래 끓인 부르고뉴 스튜는?", opts: ["ratatouille", "crème brûlée", "bœuf bourguignon", "croque-monsieur"], a: 2, ex: "bœuf(소고기) + bourguignon(부르고뉴식)."},
    {q: "escargots de Bourgogne의 주재료와 조리법은?", opts: ["문어 / 삶기", "감자 / 튀기기", "돼지고기 / 굽기", "달팽이 / 마늘 파슬리 버터로 오븐 구이"], a: 3, ex: "escargot = 달팽이. 마늘·파슬리 버터를 채워 구워요."},
    {q: "프랑스 정찬에서 치즈(fromage)가 나오는 순서는?", opts: ["메인 요리 뒤, 디저트 앞", "전채보다 먼저", "디저트 다음 맨 마지막", "식전주와 함께 맨 처음"], a: 0, ex: "entrée → plat → fromage → dessert 순서예요."},
    {q: "마르세유를 대표하는 생선 스튜는?", opts: ["quiche lorraine", "bouillabaisse", "confit de canard", "soupe à l'oignon"], a: 1, ex: "부야베스는 여러 생선을 사프란과 끓여 루유(rouille) 소스와 빵을 곁들이는 요리예요."}
  ],
  poll: {q: "메뉴판에서 가장 먹어 보고 싶은 요리는?", opts: ["🥩 bœuf bourguignon", "🦆 confit de canard", "🐌 escargots de Bourgogne", "🍆 ratatouille", "🥧 quiche lorraine", "🍮 crème brûlée"]},
  write: {prompt: "[재료] + [조리법] 공식으로 나만의 메뉴 이름을 만들고 뜻을 적어 보세요.", pattern: "___ grillé / ___ au four / ___ à la provençale", hint: "poulet / porc / saumon / légumes + grillé(s) / rôti / au four / à la crème", example: "Saumon grillé et légumes à la provençale."},
  dialog: {title: "낯선 메뉴판 해독하기", lines: [
    {who: "npc", es: "Voici la carte. Aujourd'hui, la spécialité de la maison, c'est le cassoulet.", ko: "메뉴판 여기 있습니다. 오늘 대표 요리는 카술레예요."},
    {who: "me", opts: [
      {es: "Le cassoulet, qu'est-ce que c'est exactement ?", ko: "카술레가 정확히 뭐예요?", ok: true},
      {es: "L'addition, s'il vous plaît.", ko: "계산서 주세요.", ok: false, why: "이제 막 메뉴판을 받았어요!"},
      {es: "Je suis allergique à l'eau.", ko: "물 알레르기가 있어요.", ok: false, why: "맞지 않는 말이에요. 모르는 요리는 무엇인지 물어보세요."}
    ]},
    {who: "npc", es: "C'est un ragoût de haricots blancs avec du canard confit et de la saucisse.", ko: "오리 콩피와 소시지를 넣은 흰 강낭콩 스튜예요."},
    {who: "me", opts: [
      {es: "C'est frit ?", ko: "튀긴 거예요?", ok: false, why: "ragoût는 스튜, 끓인 요리라고 이미 설명했어요."},
      {es: "Ça a l'air bon. Et la « soupe à l'oignon gratinée », c'est quoi ?", ko: "맛있겠네요. 그럼 “수프 아 로뇽 그라티네”는 뭐예요?", ok: true}
    ]},
    {who: "npc", es: "C'est une soupe à l'oignon avec du pain et du fromage gratiné au four.", ko: "빵과 치즈를 올려 오븐에 노릇하게 구운 양파 수프예요."},
    {who: "me", opts: [
      {es: "Alors, une soupe à l'oignon en entrée et le cassoulet en plat.", ko: "그럼 전채로 어니언 수프, 메인으로 카술레 주세요.", ok: true},
      {es: "Alors, le dessert d'abord et l'entrée à la fin.", ko: "그럼 디저트 먼저, 전채는 마지막에요.", ok: false, why: "메뉴 순서는 entrée → plat → dessert예요."},
      {es: "Je n'aime pas manger.", ko: "먹는 거 안 좋아해요.", ok: false, why: "식당에서 주문하는 상황이에요."}
    ]},
    {who: "npc", es: "Très bien. Et en dessert ? Il y a une crème brûlée ou une tarte Tatin.", ko: "좋습니다. 디저트는요? 크렘 브륄레나 타르트 타탱이 있어요."},
    {who: "me", opts: [
      {es: "Une crème brûlée, bien sûr !", ko: "크렘 브륄레요, 당연하죠!", ok: true},
      {es: "Des escargots en dessert.", ko: "디저트로 달팽이 요리요.", ok: false, why: "에스카르고는 디저트가 아니라 전채 요리예요."}
    ]},
    {who: "npc", es: "Excellent choix ! Bon appétit !", ko: "탁월한 선택이에요! 맛있게 드세요!"}
  ]}
});
