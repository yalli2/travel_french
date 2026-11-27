window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 8. Transports ───────── */
window.VAMOS.chapters.push({
  id: "transport", part: "practical", no: 8, emoji: "🚆",
  ko: "교통", es: "Les transports", en: "Transport",
  widget: "timetable",
  scene: "파리 리옹역(Gare de Lyon)에 도착했습니다. 오늘 오후 디종행 TGV 표를 사고, 선로 번호와 출발 시간을 확인해 무사히 탑승하는 것이 미션입니다.",
  goals: ["목적지·시간을 말하며 표 구입하기", "선로·출발 시간·지연 여부 묻기", "버스·택시에서 필요한 표현 쓰기"],
  phrases: [
    {es: "Un billet pour Dijon, s'il vous plaît.", ko: "디종행 표 한 장 주세요.", pr: "앙 비예 뿌르 디종, 씰 부 쁠레", mk: "short"},
    {es: "Le prochain train part à quelle heure ?", ko: "다음 기차는 몇 시에 출발해요?", pr: "르 쁘로섕 뜨랭 빠르 아 껠 뢰르", mk: "qa", ans: {es: "Il part à quinze heures trente.", ko: "15시 30분에 출발해요."}},
    {es: "Il part de quelle voie ?", ko: "몇 번 선로에서 출발해요?", pr: "일 빠르 드 껠 부아", mk: "qa", ans: {es: "De la voie quatre.", ko: "4번 선로요."}},
    {es: "Un aller-retour, s'il vous plaît.", ko: "왕복으로 주세요.", pr: "아날레 르뚜르, 씰 부 쁠레"},
    {es: "Le trajet dure combien de temps ?", ko: "가는 데 얼마나 걸려요?", pr: "르 뜨라제 뒤르 꽁비앵 드 땅"},
    {es: "Ce bus va au centre-ville ?", ko: "이 버스 시내 가요?", pr: "쓰 뷔스 바 오 상뜨르 빌"},
    {es: "Vous pouvez me prévenir quand on arrive ?", ko: "도착하면 알려 주시겠어요?", pr: "부 뿌베 므 쁘레브니르 깡 또 나리브"},
    {es: "À cette adresse, s'il vous plaît.", ko: "이 주소로 가 주세요. (택시)", pr: "아 쎄 따드레스, 씰 부 쁠레", mk: "short"},
    {es: "Arrêtez-vous ici, s'il vous plaît.", ko: "여기 세워 주세요.", pr: "아레떼 부 이씨, 씰 부 쁠레"},
    {es: "Arrivées / Départs", ko: "도착 / 출발 (전광판)", pr: "아리베 / 데빠르", mk: "look"},
    {es: "Le train a vingt minutes de retard.", ko: "기차가 20분 지연되고 있습니다.", pr: "르 뜨랭 아 뱅 미뉘뜨 드 르따르", mk: "listen"},
    {es: "C'est complet.", ko: "만석입니다.", pr: "쎄 꽁쁠레", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "“편도”는 un aller simple, “왕복”은 un aller-retour예요. 이 두 표현만 알면 매표소 대화의 절반이 끝나요. 승강장은 le quai, 열차가 서는 선로 번호는 la voie라고 해요."},
    {mk: "culture", ko: "프랑스 큰 역에서는 열차의 선로(voie)가 보통 출발 20분 전쯤에야 전광판에 표시돼요. 그 전까지는 전광판 앞에서 기다리다가 번호가 뜨면 이동하세요. TGV는 좌석이 지정돼 있어요."},
    {mk: "lang", ko: "프랑스어 le car는 자동차가 아니라 ‘장거리 버스’예요! 자동차는 la voiture, 시내버스는 le bus, 파리 광역 급행 전철은 le RER라고 해요."}
  ],
  vocab: [
    {es: "le billet", ko: "표"}, {es: "la voie", ko: "선로 (승강장 번호)"}, {es: "le quai", ko: "플랫폼"},
    {es: "le guichet", ko: "매표소"}, {es: "la gare", ko: "기차역"}, {es: "l'arrêt", ko: "정류장 (남성)"},
    {es: "la place", ko: "좌석·자리"}, {es: "la valise", ko: "여행 가방"}, {es: "le retard", ko: "지연"},
    {es: "l'aéroport", ko: "공항 (남성)"}, {es: "le car", ko: "장거리 버스"}
  ],
  quiz: [
    {q: "“왕복표”를 프랑스어로?", opts: ["un aller simple", "un aller-retour", "un billet de sortie", "un billet d'arrivée"], a: 1, ex: "aller(가기) + retour(돌아오기) = 왕복."},
    {q: "전광판의 “Départs”는?", opts: ["도착", "환승", "출발", "취소"], a: 2, ex: "partir(떠나다)에서 온 말이에요. 도착은 Arrivées."},
    {q: "“Il part de quelle voie ?”에 알맞은 대답은?", opts: ["À cinq heures.", "Vingt euros.", "Deux heures.", "De la voie sept."], a: 3, ex: "voie = 선로 번호. 번호로 답해요."},
    {q: "택시에서 “여기 세워 주세요”는?", opts: ["Arrêtez-vous ici, s'il vous plaît.", "Allez tout droit, s'il vous plaît.", "Plus vite, s'il vous plaît.", "Ouvrez la porte."], a: 0, ex: "s'arrêter(멈추다)의 명령형 arrêtez-vous."},
    {q: "프랑스어 “le car”는 무엇일까요?", opts: ["자동차", "장거리 버스", "지하철", "트램"], a: 1, ex: "le car = 장거리·관광버스. 자동차는 la voiture."}
  ],
  poll: {q: "프랑스 여행에서 도시 간 이동, 어떤 수단을 가장 선호하세요?", opts: ["🚄 TGV 고속열차", "🚌 장거리 버스", "✈️ 국내선 비행기", "🚗 렌터카", "🚲 자전거·도보"]},
  write: {prompt: "가고 싶은 도시와 원하는 조건을 넣어 표를 사는 문장을 만들어 보세요.", pattern: "Un ___ pour ___, s'il vous plaît.", hint: "aller simple / aller-retour + 도시 이름", example: "Un aller-retour pour Bordeaux, s'il vous plaît."},
  dialog: { title: "리옹역 매표소에서 디종행 표 사기", lines: [
    {who: "npc", es: "Bonjour. Vous allez où ?", ko: "안녕하세요. 어디 가세요?"},
    {who: "me", opts: [
      {es: "Je vais bien, merci.", ko: "잘 지내요, 고마워요.", ok: false, why: "안부가 아니라 목적지를 물었어요."},
      {es: "À Dijon. Un billet, s'il vous plaît.", ko: "디종이요. 표 한 장 주세요.", ok: true},
      {es: "Il est deux heures.", ko: "두 시예요.", ok: false, why: "시간이 아니라 행선지를 말해야 해요."}
    ]},
    {who: "npc", es: "Un aller simple ou un aller-retour ?", ko: "편도요, 왕복이요?"},
    {who: "me", opts: [
      {es: "Un aller-retour, s'il vous plaît. Je reviens ce soir.", ko: "왕복이요. 오늘 밤에 돌아와요.", ok: true},
      {es: "Sur le quai, s'il vous plaît.", ko: "플랫폼에서요.", ok: false, why: "편도/왕복 중 하나를 골라야 해요."}
    ]},
    {who: "npc", es: "Très bien. Ça fait quarante-deux euros. Le train part à quinze heures dix.", ko: "좋아요. 42유로입니다. 기차는 15시 10분에 출발해요."},
    {who: "me", opts: [
      {es: "Vous avez quel âge ?", ko: "몇 살이세요?", ok: false, why: "상황과 무관한 질문이에요."},
      {es: "Je n'aime pas le train.", ko: "저는 기차가 싫어요.", ok: false, why: "표를 사는 중이니 선로를 확인해야죠."},
      {es: "D'accord. Il part de quelle voie ?", ko: "좋아요. 몇 번 선로에서 출발해요?", ok: true}
    ]},
    {who: "npc", es: "La voie sera affichée vingt minutes avant. Regardez le tableau des départs.", ko: "선로는 20분 전에 표시돼요. 출발 전광판을 보세요."},
    {who: "me", opts: [
      {es: "Merci beaucoup. Bonne journée !", ko: "정말 감사합니다. 좋은 하루 보내세요!", ok: true},
      {es: "Pardon, je n'ai pas faim.", ko: "미안해요, 배 안 고파요.", ok: false, why: "감사 인사로 마무리하면 돼요."}
    ]}
  ]}
});

/* ───────── 9. À la frontière ───────── */
window.VAMOS.chapters.push({
  id: "border", part: "practical", no: 9, emoji: "🛂",
  ko: "입국 심사", es: "À la frontière", en: "Border Crossing",
  scene: "파리 샤를드골(Roissy-Charles-de-Gaulle) 공항에 막 착륙했습니다. 입국 심사관의 질문에 차분히 답하고, 세관까지 통과하는 것이 미션입니다.",
  goals: ["방문 목적·체류 기간 말하기", "숙소·동행 여부에 답하기", "세관에서 신고할 물건 유무 말하기"],
  phrases: [
    {es: "Votre passeport, s'il vous plaît.", ko: "여권 주세요.", pr: "보뜨르 빠스뽀르, 씰 부 쁠레", mk: "listen"},
    {es: "Quel est le motif de votre voyage ?", ko: "여행 목적이 무엇입니까?", pr: "껠 레 르 모띠프 드 보뜨르 부아야쥬", mk: "qa", ans: {es: "Je viens pour le tourisme.", ko: "관광하러 왔습니다."}},
    {es: "Vous restez combien de temps ?", ko: "얼마나 머무를 예정입니까?", pr: "부 레스떼 꽁비앵 드 땅", mk: "qa", ans: {es: "Deux semaines.", ko: "2주요."}},
    {es: "Je suis en vacances.", ko: "휴가 중이에요.", pr: "쥬 쒸 장 바깡스", mk: "short"},
    {es: "Je suis en voyage d'affaires.", ko: "출장 중이에요.", pr: "쥬 쒸 장 부아야쥬 다페르"},
    {es: "Je loge à l'hôtel Lumière.", ko: "뤼미에르 호텔에 묵어요.", pr: "쥬 로쥬 아 로뗄 뤼미에르"},
    {es: "Je voyage seul. / Je voyage seule.", ko: "혼자 여행해요. (남/여, 발음은 같아요)", pr: "쥬 부아야쥬 쐴"},
    {es: "Je voyage avec ma famille.", ko: "가족과 함께 여행해요.", pr: "쥬 부아야쥬 아벡 마 파미유"},
    {es: "Je n'ai rien à déclarer.", ko: "신고할 물건이 없습니다.", pr: "쥬 네 리앵 나 데끌라레", mk: "short"},
    {es: "C'est pour mon usage personnel.", ko: "개인 용도예요.", pr: "쎄 뿌르 모 뉘자쥬 뻬르소넬"},
    {es: "Douane", ko: "세관", pr: "두안", mk: "look"},
    {es: "Contrôle des passeports", ko: "출입국 심사", pr: "꽁뜨롤 데 빠스뽀르", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "심사관은 존칭 vous로 말해요. 그래서 ‘당신의’가 votre로 나옵니다: votre passeport(당신의 여권), votre voyage(당신의 여행). votre가 들리면 나에 대한 질문이에요."},
    {mk: "culture", ko: "한국 여권 소지자는 프랑스를 포함한 솅겐 지역에 180일 중 최대 90일까지 비자 없이 머물 수 있어요. 2026년 4월 10일부터 EU 출입국시스템(EES)이 전면 시행되어, 처음 입국할 때 여권 정보와 얼굴 사진·지문(만 12세 미만은 지문 면제)을 등록하고 여권 도장 대신 전자 기록이 남아요. 출발 전에 최신 입국 규정을 꼭 확인하세요."}
  ],
  vocab: [
    {es: "le passeport", ko: "여권"}, {es: "le visa", ko: "비자"}, {es: "la douane", ko: "세관"},
    {es: "les bagages", ko: "수하물 (남성 복수)"}, {es: "le formulaire", ko: "서식·신고서"}, {es: "la frontière", ko: "국경"},
    {es: "le motif", ko: "목적·이유"}, {es: "le séjour", ko: "체류"}, {es: "le vol", ko: "항공편"},
    {es: "la carte d'embarquement", ko: "탑승권"}
  ],
  quiz: [
    {q: "“Quel est le motif de votre voyage ?”에 맞는 대답은?", opts: ["À l'hôtel.", "Dix jours.", "Pour le tourisme.", "Avec ma femme."], a: 2, ex: "motif = 목적. 관광/출장 등으로 답해요."},
    {q: "“신고할 물건이 없습니다”는?", opts: ["Je n'ai rien à déclarer.", "Je n'ai pas de passeport.", "Je ne parle pas français.", "Je n'ai pas de valise."], a: 0, ex: "déclarer = 신고하다. ne … rien = 아무것도 …않다."},
    {q: "여자 혼자 여행할 때 맞게 쓴 문장은?", opts: ["Je voyage seul.", "Je voyage seule.", "Je voyage seuls.", "Je voyage seules."], a: 1, ex: "발음은 같지만, 글로 쓸 때는 여성형 seule."},
    {q: "“Douane” 표지판은 무엇을 뜻할까요?", opts: ["환전소", "출구", "수하물 찾는 곳", "세관"], a: 3, ex: "douane = 세관. 수하물 찾는 곳은 Livraison des bagages."},
    {q: "“Vous restez combien de temps ?”에서 묻는 것은?", opts: ["체류 기간", "숙소", "여행 비용", "직업"], a: 0, ex: "combien de temps = 얼마 동안."}
  ],
  poll: {q: "입국 심사대 앞, 가장 긴장되는 순간은?", opts: ["😰 질문을 못 알아들을 때", "📄 서류를 찾을 때", "🧳 세관 검사", "⏳ 긴 줄", "😎 전혀 긴장 안 돼요"]},
  write: {prompt: "자신의 실제(또는 꿈의) 여행에 맞게 방문 목적과 기간을 한 문장으로 말해 보세요.", pattern: "Je viens pour ___ et je reste ___.", hint: "le tourisme / le travail / mes études + 기간 (une semaine, dix jours…)", example: "Je viens pour le tourisme et je reste dix jours."},
  dialog: { title: "샤를드골 공항 입국 심사", lines: [
    {who: "npc", es: "Bonjour. Votre passeport, s'il vous plaît.", ko: "안녕하세요. 여권 주세요."},
    {who: "me", opts: [
      {es: "Non, merci.", ko: "아니요, 괜찮아요.", ok: false, why: "여권은 거절할 수 없어요!"},
      {es: "Bonjour. Voilà.", ko: "안녕하세요. 여기 있습니다.", ok: true}
    ]},
    {who: "npc", es: "Quel est le motif de votre voyage ?", ko: "방문 목적이 무엇입니까?"},
    {who: "me", opts: [
      {es: "Je m'appelle Minsu.", ko: "제 이름은 민수예요.", ok: false, why: "이름이 아니라 목적을 물었어요."},
      {es: "En avion.", ko: "비행기로요.", ok: false, why: "교통수단이 아니라 방문 목적을 답해야 해요."},
      {es: "Je viens pour le tourisme.", ko: "관광하러 왔습니다.", ok: true}
    ]},
    {who: "npc", es: "Vous restez combien de temps en France ?", ko: "프랑스에 얼마나 머무르실 건가요?"},
    {who: "me", opts: [
      {es: "Deux semaines. Je rentre à Séoul le vingt.", ko: "2주요. 20일에 서울로 돌아가요.", ok: true},
      {es: "J'ai trente ans.", ko: "서른 살이에요.", ok: false, why: "나이가 아니라 체류 기간을 물었어요."}
    ]},
    {who: "npc", es: "Vous logez où ?", ko: "어디에 묵으세요?"},
    {who: "me", opts: [
      {es: "J'aime beaucoup.", ko: "아주 좋아해요.", ok: false, why: "숙소 이름이나 주소를 말해야 해요."},
      {es: "À l'hôtel Lumière, dans le Marais.", ko: "마레 지구에 있는 뤼미에르 호텔이요.", ok: true}
    ]},
    {who: "npc", es: "Très bien. Bienvenue en France.", ko: "좋습니다. 프랑스에 오신 것을 환영합니다."}
  ]}
});

/* ───────── 10. Demander son chemin ───────── */
window.VAMOS.chapters.push({
  id: "directions", part: "practical", no: 10, emoji: "🧭",
  ko: "길 찾기", es: "Demander son chemin", en: "Directions",
  widget: "map",
  scene: "몽마르트르 언덕의 골목에서 휴대폰 배터리가 꺼졌어요! 현지인에게 길을 묻고, 들은 설명대로 사크레쾨르 대성당까지 찾아가는 것이 미션입니다.",
  goals: ["장소 위치 묻기 (Où est… ?)", "방향 지시(직진·좌회전·우회전) 알아듣기", "거리·소요 시간 묻기"],
  phrases: [
    {es: "Excusez-moi, où est le Sacré-Cœur ?", ko: "실례합니다, 사크레쾨르 대성당이 어디 있어요?", pr: "엑스뀌제 무아, 우 에 르 싸끄레 꾀르", mk: "qa", ans: {es: "C'est tout près, à deux rues d'ici.", ko: "아주 가까워요, 두 블록 거리예요."}},
    {es: "Pour aller à la gare, s'il vous plaît ?", ko: "역에 가려면 어떻게 가요?", pr: "뿌르 알레 아 라 가르, 씰 부 쁠레"},
    {es: "C'est loin ?", ko: "멀어요?", pr: "쎄 루앵", mk: "short"},
    {es: "On peut y aller à pied ?", ko: "걸어서 갈 수 있어요?", pr: "옹 뾔 이 알레 아 삐에"},
    {es: "Vous pouvez me montrer sur le plan ?", ko: "지도에서 보여 주실 수 있어요?", pr: "부 뿌베 므 몽뜨레 쒸르 르 쁠랑", mk: "short"},
    {es: "Allez tout droit.", ko: "쭉 직진하세요.", pr: "알레 뚜 드루아", mk: "listen"},
    {es: "Tournez à gauche.", ko: "왼쪽으로 도세요.", pr: "뚜르네 아 고슈", mk: "listen"},
    {es: "Tournez à droite.", ko: "오른쪽으로 도세요.", pr: "뚜르네 아 드루아뜨", mk: "listen"},
    {es: "C'est au coin de la rue.", ko: "길모퉁이에 있어요.", pr: "쎄 또 꾸앵 드 라 뤼"},
    {es: "C'est en face de la banque.", ko: "은행 맞은편에 있어요.", pr: "쎄 땅 파스 드 라 방끄"},
    {es: "C'est à dix minutes à pied.", ko: "걸어서 10분 거리예요.", pr: "쎄 따 디 미뉘뜨 아 삐에"},
    {es: "Rue / Place / Boulevard", ko: "거리 / 광장 / 대로 (표지판)", pr: "뤼 / 쁠라스 / 불바르", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "à droite(오른쪽으로)와 tout droit(쭉 직진)는 droit가 겹쳐서 정말 헷갈려요. 끝에 ‘뜨’ 소리가 들리면(droite) 오른쪽, ‘tout’와 함께 들리면 직진이에요."},
    {mk: "culture", ko: "파리는 20개 구(arrondissement)로 나뉘고, 우편번호 750XX의 끝 두 자리가 구 번호예요(75018 = 18구, 몽마르트르). 거리 이름은 건물 모퉁이에 붙은 파란 표지판에서 찾을 수 있어요."}
  ],
  vocab: [
    {es: "la rue", ko: "거리"}, {es: "le coin", ko: "모퉁이"}, {es: "le feu", ko: "신호등"},
    {es: "la place", ko: "광장"}, {es: "le carrefour", ko: "교차로"}, {es: "le pâté de maisons", ko: "블록 (건물 한 구역)"},
    {es: "le plan", ko: "시내 지도"}, {es: "le pont", ko: "다리"}, {es: "l'escalier", ko: "계단 (남성)"},
    {es: "le nord", ko: "북쪽"}, {es: "le sud", ko: "남쪽"}
  ],
  quiz: [
    {q: "“Tournez à gauche.”의 뜻은?", opts: ["오른쪽으로 도세요", "직진하세요", "왼쪽으로 도세요", "돌아가세요"], a: 2, ex: "gauche = 왼쪽."},
    {q: "“걸어서 갈 수 있어요?”는?", opts: ["C'est loin ?", "On peut y aller à pied ?", "C'est où ?", "Ça coûte combien ?"], a: 1, ex: "à pied = 걸어서."},
    {q: "“en face de”의 뜻은?", opts: ["~옆에", "~뒤에", "~안에", "~맞은편에"], a: 3, ex: "en face de la banque = 은행 맞은편."},
    {q: "“Allez tout droit.”를 들었다면?", opts: ["쭉 직진한다", "멈춘다", "오른쪽으로 돈다", "길을 건넌다"], a: 0, ex: "tout droit = 똑바로, 곧장."},
    {q: "à droite와 tout droit의 차이는?", opts: ["둘 다 오른쪽", "둘 다 직진", "à droite는 오른쪽, tout droit는 직진", "à droite는 직진, tout droit는 오른쪽"], a: 2, ex: "droite(여성형) = 오른쪽, tout droit = 곧장."}
  ],
  poll: {q: "처음 가는 도시에서 길을 찾을 때 나는?", opts: ["📱 무조건 지도 앱", "🙋 현지인에게 묻기", "🗺️ 종이 지도", "🚶 일단 걷고 본다", "🚕 택시 탄다"]},
  write: {prompt: "가고 싶은 장소를 넣어 길을 묻는 문장을 만들어 보세요.", pattern: "Excusez-moi, où est ___ ?", hint: "le musée, la gare, la pharmacie, l'hôtel… 등", example: "Excusez-moi, où est le musée du Louvre ?"},
  dialog: { title: "몽마르트르 골목에서 사크레쾨르 가는 길 묻기", lines: [
    {who: "me", opts: [
      {es: "Excusez-moi, où est le Sacré-Cœur ?", ko: "실례합니다, 사크레쾨르가 어디 있어요?", ok: true},
      {es: "Au revoir ! Le Sacré-Cœur ?", ko: "안녕히 가세요! 사크레쾨르?", ok: false, why: "대화를 시작할 때는 Excusez-moi(실례합니다)가 자연스러워요."}
    ]},
    {who: "npc", es: "Le Sacré-Cœur... C'est tout près. Allez tout droit dans cette rue.", ko: "사크레쾨르라… 아주 가까워요. 이 길로 쭉 직진하세요."},
    {who: "me", opts: [
      {es: "J'aime le foot.", ko: "저는 축구를 좋아해요.", ok: false, why: "길 안내 중이에요. 거리를 묻는 게 자연스러워요."},
      {es: "Il fait chaud.", ko: "날씨가 덥네요.", ok: false, why: "설명을 더 듣기 위한 질문이 필요해요."},
      {es: "D'accord. C'est loin ?", ko: "네. 멀어요?", ok: true}
    ]},
    {who: "npc", es: "Non, c'est à cinq minutes à pied. Sur la place, tournez à droite.", ko: "아니요, 걸어서 5분이에요. 광장에서 오른쪽으로 도세요."},
    {who: "me", opts: [
      {es: "Sur la place, à droite ?", ko: "광장에서 오른쪽이요?", ok: true},
      {es: "Sur la place, à gauche ? Merci.", ko: "광장에서 왼쪽이요? 감사해요.", ok: false, why: "droite는 오른쪽이에요. 잘못 알아들었네요."}
    ]},
    {who: "npc", es: "C'est ça. Ensuite, montez les escaliers : vous ne pouvez pas le rater !", ko: "맞아요. 그다음 계단을 올라가세요. 못 찾을 수가 없어요!"},
    {who: "me", opts: [
      {es: "Je suis vraiment désolé.", ko: "정말 죄송합니다.", ok: false, why: "사과할 상황이 아니라 감사할 상황이에요."},
      {es: "Merci beaucoup, c'est très gentil !", ko: "정말 감사합니다, 친절하시네요!", ok: true}
    ]}
  ]}
});

/* ───────── 11. Hébergement ───────── */
window.VAMOS.chapters.push({
  id: "accommodation", part: "practical", no: 11, emoji: "🏨",
  ko: "숙소", es: "L'hébergement", en: "Accommodation",
  scene: "니스의 작은 호텔에 밤늦게 도착했습니다. 예약을 확인해 체크인하고, 방에 문제가 생기면 요청하고, 다음 날 체크아웃까지 마치는 것이 미션입니다.",
  goals: ["예약 확인·체크인 하기", "방 조건·편의시설 묻고 요청하기", "불편 사항 말하고 체크아웃하기"],
  phrases: [
    {es: "J'ai une réservation au nom de Kim.", ko: "김(Kim) 이름으로 예약했어요.", pr: "제 윈 레제르바씨옹 오 농 드 김", mk: "short"},
    {es: "Vous avez une chambre libre ?", ko: "빈방 있어요?", pr: "부 자베 윈 샹브르 리브르", mk: "qa", ans: {es: "Oui, pour combien de nuits ?", ko: "네, 몇 박 하실 건가요?"}},
    {es: "Une chambre double pour deux nuits.", ko: "더블룸 2박이요.", pr: "윈 샹브르 두블 뿌르 되 뉘"},
    {es: "C'est combien la nuit ?", ko: "1박에 얼마예요?", pr: "쎄 꽁비앵 라 뉘"},
    {es: "Le petit-déjeuner est compris ?", ko: "조식 포함인가요?", pr: "르 쁘띠 데쥬네 에 꽁쁘리", mk: "qa", ans: {es: "Oui, de sept heures à dix heures.", ko: "네, 7시부터 10시까지예요."}},
    {es: "Quel est le code du wifi ?", ko: "와이파이 비밀번호가 뭐예요?", pr: "껠 레 르 꼬드 뒤 위피"},
    {es: "Je peux laisser ma valise ici ?", ko: "여기에 가방 맡겨도 돼요?", pr: "쥬 뾔 레쎄 마 발리즈 이씨"},
    {es: "La climatisation ne marche pas.", ko: "에어컨이 작동하지 않아요.", pr: "라 끌리마띠자씨옹 느 마르슈 빠"},
    {es: "Il n'y a pas d'eau chaude.", ko: "뜨거운 물이 안 나와요.", pr: "일 니아 빠 도 쇼드"},
    {es: "On doit libérer la chambre à quelle heure ?", ko: "몇 시까지 방을 비워야 해요?", pr: "옹 두아 리베레 라 샹브르 아 껠 뢰르"},
    {es: "Complet", ko: "만실", pr: "꽁쁠레", mk: "look"},
    {es: "Signez ici, s'il vous plaît.", ko: "여기에 서명해 주세요.", pr: "씨녜 이씨, 씰 부 쁠레", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "1인실은 une chambre simple, 더블은 une chambre double, 트윈은 une chambre à deux lits라고 요청하면 정확해요. 고장 신고는 “… ne marche pas”(…가 작동하지 않아요) 하나로 두루 쓸 수 있어요: La douche ne marche pas."},
    {mk: "culture", ko: "프랑스 숙소는 숙박비와 별도로 1인 1박당 관광세(taxe de séjour)를 받는 경우가 많아요. 체크인 때 외국인 투숙객에게 여권을 확인하고 신고서를 작성하게 하는 것도 정상적인 절차예요."},
    {mk: "culture", ko: "수도꼭지의 C는 chaud(뜨거운 물), F는 froid(찬물)예요. C를 cold로 착각하면 깜짝 놀랄 수 있어요!"}
  ],
  vocab: [
    {es: "la chambre", ko: "방"}, {es: "la réservation", ko: "예약"}, {es: "la clé", ko: "열쇠"},
    {es: "la réception", ko: "프런트"}, {es: "le petit-déjeuner", ko: "아침 식사"}, {es: "la serviette", ko: "수건"},
    {es: "le lit", ko: "침대"}, {es: "la douche", ko: "샤워기"}, {es: "l'ascenseur", ko: "엘리베이터 (남성)"},
    {es: "l'oreiller", ko: "베개 (남성)"}, {es: "la facture", ko: "계산서·영수증"}
  ],
  quiz: [
    {q: "“J'ai une réservation.”의 뜻은?", opts: ["방이 있나요?", "예약했어요.", "취소하고 싶어요.", "열쇠를 잃어버렸어요."], a: 1, ex: "réservation = 예약."},
    {q: "“조식 포함인가요?”는?", opts: ["Où est le petit-déjeuner ?", "Il y a un ascenseur ?", "Le petit-déjeuner est compris ?", "Vous avez des serviettes ?"], a: 2, ex: "compris = 포함된."},
    {q: "프랑스 수도꼭지의 “C”는?", opts: ["chaud (뜨거운 물)", "cold (찬물)", "fermé (닫힘)", "cuisine (부엌)"], a: 0, ex: "C = chaud, F = froid."},
    {q: "“La climatisation ne marche pas.”는 어떤 상황?", opts: ["와이파이가 안 돼요", "물이 안 나와요", "방이 시끄러워요", "에어컨이 고장 났어요"], a: 3, ex: "ne marche pas = 작동하지 않는다."},
    {q: "숙소 문 앞의 “Complet”는?", opts: ["영업 중", "만실", "할인", "조식 제공"], a: 1, ex: "complet = 꽉 찬."}
  ],
  poll: {q: "여행 숙소를 고를 때 가장 중요한 기준은?", opts: ["📍 위치", "💶 가격", "🧼 청결", "🥐 조식", "📶 와이파이", "⭐ 후기 평점"]},
  write: {prompt: "호텔 프런트에 요청하는 문장을 만들어 보세요.", pattern: "Vous pouvez me donner ___, s'il vous plaît ?", hint: "une autre serviette, un autre oreiller, la clé, la facture…", example: "Vous pouvez me donner une autre serviette, s'il vous plaît ?"},
  dialog: { title: "니스 호텔 체크인", lines: [
    {who: "npc", es: "Bonsoir. Je peux vous aider ?", ko: "안녕하세요(저녁). 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Bonsoir. J'ai une réservation au nom de Lee.", ko: "안녕하세요. 이(Lee) 이름으로 예약했어요.", ok: true},
      {es: "Je voudrais un café crème.", ko: "카페 크렘 한 잔 주세요.", ok: false, why: "여기는 카페가 아니라 호텔 프런트예요."}
    ]},
    {who: "npc", es: "Oui, voilà. Une chambre double, trois nuits. Votre passeport, s'il vous plaît ?", ko: "네, 여기 있네요. 더블룸 3박이요. 여권 주시겠어요?"},
    {who: "me", opts: [
      {es: "Je ne sais pas.", ko: "모르겠어요.", ok: false, why: "체크인에는 여권 제시가 필요해요."},
      {es: "Bien sûr, voilà. Le petit-déjeuner est compris ?", ko: "물론이죠, 여기요. 조식 포함인가요?", ok: true},
      {es: "Deux nuits, s'il vous plaît.", ko: "2박이요.", ok: false, why: "이미 3박으로 예약되어 있고, 여권을 달라고 했어요."}
    ]},
    {who: "npc", es: "Oui, de sept heures à dix heures et demie, au rez-de-chaussée.", ko: "네, 7시부터 10시 반까지, 0층(한국식 1층)에서요."},
    {who: "me", opts: [
      {es: "Très bien. Et quel est le code du wifi ?", ko: "좋아요. 와이파이 비밀번호는요?", ok: true},
      {es: "Où est la cathédrale ?", ko: "대성당은 어디예요?", ok: false, why: "틀린 말은 아니지만, 체크인 흐름에 맞는 질문이 아니에요."}
    ]},
    {who: "npc", es: "Il est sur la carte, avec la clé. Chambre 305. Bonne nuit !", ko: "열쇠와 함께 드린 카드에 있어요. 305호입니다. 편히 쉬세요!"},
    {who: "me", opts: [
      {es: "Bon appétit !", ko: "맛있게 드세요!", ok: false, why: "식사 인사예요. 감사 인사가 맞아요."},
      {es: "Merci, bonne nuit !", ko: "감사합니다, 안녕히 주무세요!", ok: true}
    ]}
  ]}
});

/* ───────── 12. Faire du shopping ───────── */
window.VAMOS.chapters.push({
  id: "shopping", part: "practical", no: 12, emoji: "🛍️",
  ko: "쇼핑", es: "Faire du shopping", en: "Shopping",
  widget: "price",
  scene: "파리 북쪽 생투앙 벼룩시장(Marché aux puces)과 마레 지구의 옷가게를 돌아봅니다. 가격을 묻고, 옷을 입어 보고, 벼룩시장에서는 살짝 흥정까지 해서 기념품을 사는 것이 미션입니다.",
  goals: ["가격 묻고 숫자 알아듣기", "사이즈·색상 말하고 입어 보기", "결제 수단 묻고 흥정하기"],
  phrases: [
    {es: "C'est combien, ça ?", ko: "이거 얼마예요?", pr: "쎄 꽁비앵, 싸", mk: "short"},
    {es: "Je regarde seulement, merci.", ko: "그냥 구경하는 중이에요, 고마워요.", pr: "쥬 르가르드 쐴르망, 메르씨"},
    {es: "Je peux l'essayer ?", ko: "입어 봐도 돼요?", pr: "쥬 뾔 레쎄이예", mk: "qa", ans: {es: "Oui, les cabines sont au fond.", ko: "네, 탈의실은 안쪽에 있어요."}},
    {es: "Vous l'avez dans une autre taille ?", ko: "다른 사이즈 있어요?", pr: "부 라베 당 쥔 오뜨르 따이"},
    {es: "Vous l'avez en bleu ?", ko: "파란색 있어요?", pr: "부 라베 앙 블뢰"},
    {es: "C'est trop grand. / C'est trop petit.", ko: "너무 커요. / 너무 작아요.", pr: "쎄 뜨로 그랑 / 쎄 뜨로 쁘띠"},
    {es: "Je le prends.", ko: "이걸로 살게요.", pr: "쥬 르 프랑", mk: "short"},
    {es: "Vous acceptez la carte bancaire ?", ko: "카드 돼요?", pr: "부 작쎕떼 라 까르뜨 방께르", mk: "qa", ans: {es: "Oui, à partir de dix euros.", ko: "네, 10유로부터 가능해요."}},
    {es: "C'est un peu cher. Vous pouvez me faire un prix ?", ko: "좀 비싸네요. 좀 깎아 주실 수 있어요?", pr: "쎄 땅 뾔 셰르. 부 뿌베 므 페르 앙 프리"},
    {es: "Vous pouvez me l'écrire ?", ko: "(가격을) 적어 주실 수 있어요?", pr: "부 뿌베 므 레끄리르"},
    {es: "Soldes", ko: "세일", pr: "쏠드", mk: "look"},
    {es: "Et avec ceci ?", ko: "더 필요한 거 있으세요?", pr: "에 아벡 쓰씨", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "“Ça me va bien.”은 “나한테 잘 맞아요/어울려요”라는 뜻이에요. 옷이 주어가 되어 aller 동사를 써요: Cette veste me va bien(이 재킷 나한테 잘 맞아요)."},
    {mk: "culture", ko: "프랑스의 정기 세일(soldes)은 법으로 기간이 정해져 있어 1년에 두 번, 겨울(1월)과 여름(6~7월)에 열려요. 정찰제 매장에서는 흥정하지 않지만, 벼룩시장에서는 웃으며 “Vous pouvez me faire un prix ?”라고 묻는 게 자연스러워요."},
    {mk: "culture", ko: "EU 밖에 사는 여행자는 한 매장에서 하루 100유로를 넘게 사면 부가세 환급(détaxe)을 받을 수 있어요. 계산할 때 여권을 보여 주고 환급 서류를 요청한 뒤, 출국 공항에서 처리하세요."}
  ],
  vocab: [
    {es: "le magasin", ko: "가게"}, {es: "le prix", ko: "가격"}, {es: "la taille", ko: "(옷) 사이즈"},
    {es: "la cabine d'essayage", ko: "탈의실"}, {es: "le ticket de caisse", ko: "영수증"}, {es: "la carte bancaire", ko: "은행 카드"},
    {es: "les espèces", ko: "현금 (여성 복수)"}, {es: "la réduction", ko: "할인"}, {es: "le cadeau", ko: "선물"},
    {es: "le sac", ko: "가방·봉투"}, {es: "le marché aux puces", ko: "벼룩시장"}
  ],
  quiz: [
    {q: "“이걸로 살게요.”는?", opts: ["Je regarde seulement.", "Je le prends.", "C'est trop cher.", "Et avec ceci ?"], a: 1, ex: "prendre = 잡다, 가져가다 → 사다."},
    {q: "“C'est trop petit.”의 뜻은?", opts: ["너무 작아요", "너무 커요", "잘 어울려요", "마음에 들어요"], a: 0, ex: "petit = 작은, grand = 큰."},
    {q: "가게 창문에 “Soldes”가 붙어 있다면?", opts: ["임시 휴업", "신상품", "현금만 가능", "세일 중"], a: 3, ex: "soldes = 정기 할인 판매."},
    {q: "“카드 돼요?”로 알맞은 것은?", opts: ["Vous l'avez dans une autre taille ?", "Je peux l'essayer ?", "Vous acceptez la carte bancaire ?", "Où est la caisse ?"], a: 2, ex: "accepter = 받다, 허용하다."},
    {q: "“en espèces”는?", opts: ["카드로", "현금으로", "수표로", "할부로"], a: 1, ex: "payer en espèces = 현금으로 내다."}
  ],
  poll: {q: "프랑스에서 꼭 사 오고 싶은 기념품은?", opts: ["🧴 향수·화장품", "🍷 와인", "🧀 치즈·잼 등 식료품", "👜 패션 잡화", "🧼 마르세유 비누", "🍪 마카롱·과자"]},
  write: {prompt: "가게에서 원하는 색이나 사이즈를 묻는 문장을 만들어 보세요.", pattern: "Vous l'avez en ___ ?", hint: "색(noir, rouge, vert…) 또는 사이즈(taille M, 40…)", example: "Vous l'avez en noir, en taille M ?"},
  dialog: { title: "생투앙 벼룩시장에서 빈티지 가죽 가방 사기", lines: [
    {who: "npc", es: "Bonjour ! Je peux vous aider ?", ko: "안녕하세요! 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Bonjour. C'est combien, ce sac ?", ko: "안녕하세요. 이 가방 얼마예요?", ok: true},
      {es: "Bonjour. Où sont les toilettes ?", ko: "안녕하세요. 화장실 어디예요?", ok: false, why: "쇼핑 중이니 가격을 먼저 물어보세요."}
    ]},
    {who: "npc", es: "Celui-là, c'est soixante euros. C'est du cuir véritable, des années soixante-dix.", ko: "그건 60유로예요. 진짜 가죽이고, 70년대 물건이에요."},
    {who: "me", opts: [
      {es: "Il fait froid aujourd'hui.", ko: "오늘 춥네요.", ok: false, why: "가격을 들었으니 흥정하거나 결정할 차례예요."},
      {es: "Il est très beau, mais un peu cher. Vous pouvez me faire un prix ?", ko: "정말 예쁜데 좀 비싸요. 좀 깎아 주실 수 있어요?", ok: true},
      {es: "Soixante, merci. Au revoir.", ko: "60이요, 감사해요. 안녕히.", ok: false, why: "사지도 않고 대화를 끝내 버렸어요."}
    ]},
    {who: "npc", es: "Bon... Pour vous, cinquante euros. C'est mon dernier prix.", ko: "음… 손님께는 50유로요. 이게 마지막 가격이에요."},
    {who: "me", opts: [
      {es: "D'accord, je le prends. Vous acceptez la carte ?", ko: "좋아요, 살게요. 카드 돼요?", ok: true},
      {es: "Je ne parle pas anglais.", ko: "영어 못해요.", ok: false, why: "상인은 프랑스어로 말하고 있어요."}
    ]},
    {who: "npc", es: "Je préfère les espèces, si possible.", ko: "가능하면 현금이 좋아요."},
    {who: "me", opts: [
      {es: "Pas de problème, voilà. Merci beaucoup !", ko: "문제없어요, 여기 있습니다. 감사합니다!", ok: true},
      {es: "Je peux l'essayer ?", ko: "입어 봐도 돼요?", ok: false, why: "결제 단계예요. 현금을 건네며 인사하면 돼요."}
    ]}
  ]}
});

/* ───────── 13. Communications ───────── */
window.VAMOS.chapters.push({
  id: "communications", part: "practical", no: 13, emoji: "📱",
  ko: "통신·인터넷", es: "Les communications", en: "Communications",
  scene: "리옹에 도착해 현지 유심(SIM)이 필요합니다. 휴대폰 매장에서 데이터 요금제를 고르고, 카페에서 와이파이를 연결하고, 숙소 주인에게 전화로 도착 시간을 알리는 것이 미션입니다.",
  goals: ["유심·데이터 요금제 구입하기", "와이파이·충전 관련 질문하기", "전화 통화의 기본 표현 쓰기"],
  phrases: [
    {es: "Je voudrais une carte SIM.", ko: "유심 카드를 사고 싶어요.", pr: "쥬 부드레 윈 까르뜨 씸", mk: "short"},
    {es: "Combien de gigas sont inclus ?", ko: "데이터가 몇 기가 포함돼요?", pr: "꽁비앵 드 지가 쏭 땡끌뤼"},
    {es: "Il y a du wifi ici ?", ko: "여기 와이파이 있어요?", pr: "일리아 뒤 위피 이씨", mk: "qa", ans: {es: "Oui, le code est sur le ticket.", ko: "네, 비밀번호는 영수증에 있어요."}},
    {es: "Je n'ai pas de connexion.", ko: "인터넷 연결이 안 돼요.", pr: "쥬 네 빠 드 꼬넥씨옹"},
    {es: "Où est-ce que je peux recharger mon portable ?", ko: "휴대폰 어디서 충전할 수 있어요?", pr: "우 에스끄 쥬 뾔 르샤르제 몽 뽀르따블"},
    {es: "Je n'ai plus de batterie.", ko: "배터리가 다 됐어요.", pr: "쥬 네 쁠뤼 드 바뜨리"},
    {es: "Allô ?", ko: "여보세요?", pr: "알로", mk: "listen"},
    {es: "Je pourrais parler à… ?", ko: "…와 통화할 수 있을까요?", pr: "쥬 뿌레 빠를레 아", mk: "qa", ans: {es: "Ne quittez pas, s'il vous plaît.", ko: "끊지 말고 기다리세요."}},
    {es: "Je vous rappelle plus tard.", ko: "나중에 다시 전화드릴게요.", pr: "쥬 부 라뻴 쁠뤼 따르"},
    {es: "Vous pouvez parler plus lentement ?", ko: "좀 더 천천히 말씀해 주시겠어요?", pr: "부 뿌베 빠를레 쁠뤼 랑뜨망", mk: "short"},
    {es: "Ça a coupé.", ko: "전화가 끊겼어요.", pr: "싸 아 꾸뻬"},
    {es: "Hors service", ko: "고장 / 사용 불가", pr: "오르 쎄르비스", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "휴대폰은 프랑스에서 le portable(또는 le mobile), 퀘벡에서는 le cellulaire라고 해요. 전화는 “Allô ?”로 받고, “Ne quittez pas”는 ‘떠나지 마세요’가 아니라 “끊지 말고 기다리세요”라는 뜻이에요."},
    {mk: "culture", ko: "프랑스 휴대폰 번호는 06이나 07로 시작하는 10자리예요(국제 형식 +33 6…). 현지 유심을 개통할 때는 신분 확인이 필요하니 여권을 챙기세요. 전압은 230V라 한국 충전기를 대부분 그대로 쓸 수 있어요."}
  ],
  vocab: [
    {es: "le portable", ko: "휴대폰"}, {es: "le chargeur", ko: "충전기"}, {es: "la batterie", ko: "배터리"},
    {es: "le mot de passe", ko: "비밀번호"}, {es: "l'appel", ko: "통화·전화 (남성)"}, {es: "le texto", ko: "문자 메시지"},
    {es: "le réseau", ko: "(통신) 망·신호"}, {es: "la prise", ko: "콘센트"}, {es: "les données", ko: "데이터 (여성 복수)"},
    {es: "le forfait", ko: "요금제"}, {es: "le courriel", ko: "이메일 (e-mail)"}
  ],
  quiz: [
    {q: "“Je n'ai plus de batterie.”는 어떤 상황?", opts: ["와이파이가 없어요", "배터리가 다 됐어요", "충전기를 잃어버렸어요", "전화가 끊겼어요"], a: 1, ex: "ne … plus = 더 이상 …없다."},
    {q: "프랑스에서 휴대폰을 주로 뭐라고 할까요?", opts: ["le fixe", "le chargeur", "le portable", "la prise"], a: 2, ex: "le portable. le fixe는 유선 전화예요."},
    {q: "전화로 “Ne quittez pas.”를 들으면?", opts: ["다시 걸어 주세요", "잘못 거셨어요", "통화 중입니다", "끊지 말고 기다리세요"], a: 3, ex: "quitter = 떠나다 → 전화를 떠나지 마세요 = 끊지 마세요."},
    {q: "“Hors service” 표지가 붙은 자판기는?", opts: ["고장 (사용 불가)", "무료", "카드 전용", "신상품"], a: 0, ex: "hors service = 서비스 밖 = 사용 불가."},
    {q: "“le mot de passe”의 뜻은?", opts: ["요금제", "비밀번호", "충전기", "메시지"], a: 1, ex: "le mot de passe du wifi = 와이파이 비밀번호."}
  ],
  poll: {q: "해외여행 중 인터넷, 어떻게 쓰세요?", opts: ["📶 현지 유심", "🌐 eSIM", "📡 포켓 와이파이", "💳 통신사 로밍", "☕ 무료 와이파이만"]},
  write: {prompt: "카페나 숙소에서 필요한 것을 묻는 문장을 만들어 보세요.", pattern: "Où est-ce que je peux ___ ?", hint: "recharger mon portable, me connecter au wifi, acheter une carte SIM…", example: "Où est-ce que je peux acheter une carte SIM ?"},
  dialog: { title: "리옹 휴대폰 매장에서 유심 사기", lines: [
    {who: "npc", es: "Bonjour ! Qu'est-ce que je peux faire pour vous ?", ko: "안녕하세요! 무엇을 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Je voudrais une grande pizza.", ko: "라지 피자 하나 주세요.", ok: false, why: "휴대폰 매장이에요!"},
      {es: "Bonjour. Je voudrais une carte SIM avec des données.", ko: "안녕하세요. 데이터 되는 유심을 사고 싶어요.", ok: true}
    ]},
    {who: "npc", es: "Bien sûr. On a un forfait de vingt gigas pour un mois.", ko: "물론이죠. 한 달 20기가 요금제가 있어요."},
    {who: "me", opts: [
      {es: "C'est combien ? Les appels sont inclus ?", ko: "얼마예요? 통화도 포함인가요?", ok: true},
      {es: "C'est trop petit.", ko: "너무 작아요.", ok: false, why: "옷 사이즈 표현이에요. 가격이나 조건을 물어보세요."},
      {es: "Allez tout droit.", ko: "쭉 직진하세요.", ok: false, why: "길 안내 표현이에요."}
    ]},
    {who: "npc", es: "C'est quinze euros, avec les appels illimités en France. Il me faut votre passeport pour l'activer.", ko: "15유로이고 프랑스 국내 통화 무제한이에요. 개통하려면 여권이 필요해요."},
    {who: "me", opts: [
      {es: "Parfait. Voilà mon passeport.", ko: "좋아요. 여기 제 여권이요.", ok: true},
      {es: "Je n'ai rien à déclarer.", ko: "신고할 물건이 없어요.", ok: false, why: "세관에서 쓰는 표현이에요."}
    ]},
    {who: "npc", es: "C'est bon, vous avez du réseau. Redémarrez votre portable, s'il vous plaît.", ko: "다 됐습니다. 이제 신호가 잡혀요. 휴대폰을 재부팅해 주세요."},
    {who: "me", opts: [
      {es: "Ça marche ! Merci beaucoup.", ko: "돼요! 정말 감사합니다.", ok: true},
      {es: "Allô ?", ko: "여보세요?", ok: false, why: "전화를 받는 표현이에요. 감사 인사로 마무리하세요."}
    ]}
  ]}
});
