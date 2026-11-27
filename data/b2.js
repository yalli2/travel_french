window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 14. 돈과 은행 ───────── */
window.VAMOS.chapters.push({
  id: "money", part: "practical", no: 14, emoji: "💶",
  ko: "돈과 은행", es: "Argent et banque", en: "Money & Banking",
  scene: "파리 여행 셋째 날, 지갑 속 현금이 다 떨어졌어요. 비스트로에서 계산을 마치고, ATM과 환전소에서 돈 문제를 프랑스어로 해결해 보세요.",
  goals: ["카드·현금 결제 가능 여부를 묻고 계산서를 요청할 수 있다", "환전하고 환율·수수료를 물어볼 수 있다", "ATM이 카드를 삼켰을 때 문제 상황을 설명할 수 있다"],
  phrases: [
    {es: "Vous acceptez la carte ?", ko: "카드 받나요?", pr: "부 작셉떼 라 꺄르뜨", mk: "qa", ans: {es: "Oui, mais à partir de dix euros.", ko: "네, 하지만 10유로부터요."}},
    {es: "L'addition, s'il vous plaît.", ko: "계산서 주세요.", pr: "라디씨옹, 씰 부 쁠레", mk: "short"},
    {es: "Où est-ce qu'il y a un distributeur ?", ko: "현금인출기(ATM)가 어디 있나요?", pr: "우 에스낄 리 아 앵 디스뜨리뷔뙤르"},
    {es: "Je voudrais changer de l'argent.", ko: "환전하고 싶어요.", pr: "쥬 부드레 샹졔 드 라르쟝"},
    {es: "Quel est le taux de change ?", ko: "환율이 얼마예요?", pr: "껠 레 르 또 드 샹쥬", mk: "qa", ans: {es: "Un euro, ça fait environ mille quatre cents wons.", ko: "1유로에 약 1,400원이에요."}},
    {es: "Il y a des frais ?", ko: "수수료가 있나요?", pr: "일 리 아 데 프레"},
    {es: "Je peux payer en espèces ?", ko: "현금으로 내도 되나요?", pr: "쥬 뾔 뻬이예 아네스뻬스"},
    {es: "Je peux avoir un reçu ?", ko: "영수증 받을 수 있을까요?", pr: "쥬 뾔 아부아르 앵 르쒸", mk: "short"},
    {es: "Le distributeur a avalé ma carte.", ko: "ATM이 제 카드를 먹어 버렸어요.", pr: "르 디스뜨리뷔뙤르 아 아발레 마 꺄르뜨"},
    {es: "Bureau de change", ko: "환전소 (간판)", pr: "뷔로 드 샹쥬", mk: "look"},
    {es: "Composez votre code.", ko: "비밀번호를 입력하세요. (ATM 화면)", pr: "꽁뽀제 보뜨르 꼬드", mk: "look"},
    {es: "Vous payez par carte ou en espèces ?", ko: "카드로 하세요, 현금으로 하세요?", pr: "부 뻬이예 빠르 꺄르뜨 우 아네스뻬스", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "“현금으로”는 en espèces, “카드로”는 par carte예요. 전치사가 서로 다르니 덩어리째 외워 두세요. 카드를 단말기에 대기만 하는 비접촉 결제는 sans contact라고 해요."},
    {mk: "culture", ko: "프랑스는 빵 한 개 값도 카드로 낼 만큼 카드 결제가 일상적이에요. 다만 작은 가게나 시장 노점은 “10유로부터 카드 가능”처럼 최소 금액을 두기도 해요. 식당 가격에는 봉사료(service compris)가 이미 포함되어 있어서 팁은 의무가 아니에요."},
    {mk: "lang", ko: "ATM이나 카드 단말기에서 원화 결제(DCC)를 고르면 환율이 불리할 수 있어요. 화면에 통화 선택이 나오면 현지 통화인 euros를 고르는 편이 보통 유리합니다."}
  ],
  vocab: [
    {es: "l'argent (m.)", ko: "돈"}, {es: "les espèces (f.)", ko: "현금"}, {es: "la carte bancaire", ko: "은행 카드, 체크·신용카드"},
    {es: "le billet", ko: "지폐"}, {es: "la pièce", ko: "동전"}, {es: "la monnaie", ko: "잔돈; 통화"},
    {es: "les frais (m.)", ko: "수수료"}, {es: "le distributeur", ko: "현금인출기"}, {es: "le reçu", ko: "영수증"},
    {es: "l'addition (f.)", ko: "(식당) 계산서"}, {es: "la banque", ko: "은행"}, {es: "le pourboire", ko: "팁"}
  ],
  quiz: [
    {q: "“계산서 주세요”를 프랑스어로?", opts: ["La carte, s'il vous plaît.", "L'addition, s'il vous plaît.", "La monnaie, s'il vous plaît.", "Le billet, s'il vous plaît."], a: 1, ex: "l'addition = 계산서. la carte는 메뉴판(또는 카드)이에요."},
    {q: "“Vous acceptez la carte ?”의 뜻은?", opts: ["카드 받나요?", "카드를 잃어버렸어요.", "카드 비밀번호가 뭐예요?", "카드를 만들고 싶어요."], a: 0, ex: "accepter = 받다, 허용하다."},
    {q: "“현금으로 낼게요”에 맞는 표현은?", opts: ["Je paie par espèces.", "Je paie à espèces.", "Je paie de espèces.", "Je paie en espèces."], a: 3, ex: "현금은 en espèces, 카드는 par carte."},
    {q: "ATM 화면의 “Composez votre code”는 무슨 뜻일까요?", opts: ["카드를 빼세요", "금액을 선택하세요", "비밀번호를 입력하세요", "영수증을 받으세요"], a: 2, ex: "composer = (번호를) 누르다, 입력하다."},
    {q: "“le pourboire”는?", opts: ["환율", "팁", "잔액", "영수증"], a: 1, ex: "boire(마시다)에서 온 말로, “한잔하라고 주는 돈”이 팁이 되었어요."}
  ],
  poll: {q: "해외여행에서 주로 어떻게 결제하나요?", opts: ["💳 신용카드", "📱 모바일 페이", "💶 현지 현금", "🏧 트래블 체크카드", "🤝 섞어서 그때그때"]},
  write: {prompt: "환전소나 가게에서 쓸 “~할 수 있나요?” 문장을 만들어 보세요.", pattern: "Je peux ___ ?", hint: "payer par carte / changer des dollars / retirer de l'argent 등을 넣어 보세요.", example: "Je peux payer par carte ?"},
  dialog: { title: "환전소에서 유로 바꾸기", lines: [
    {who: "npc", es: "Bonjour, je peux vous aider ?", ko: "안녕하세요, 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Je voudrais un croissant.", ko: "크루아상 주세요.", ok: false, why: "여기는 빵집이 아니라 환전소예요."},
      {es: "Je voudrais changer des dollars en euros.", ko: "달러를 유로로 바꾸고 싶어요.", ok: true},
      {es: "L'addition, s'il vous plaît.", ko: "계산서 주세요.", ok: false, why: "계산서는 식사 후 식당에서 요청하는 말이에요."}
    ]},
    {who: "npc", es: "Bien sûr. Combien voulez-vous changer ?", ko: "물론이죠. 얼마나 바꾸실 건가요?"},
    {who: "me", opts: [
      {es: "Deux cents dollars. Il y a des frais ?", ko: "200달러요. 수수료가 있나요?", ok: true},
      {es: "Il est deux heures.", ko: "두 시예요.", ok: false, why: "시간이 아니라 금액을 묻고 있어요."}
    ]},
    {who: "npc", es: "Les frais sont de trois pour cent. J'ai besoin de votre passeport.", ko: "수수료는 3%예요. 여권이 필요합니다."},
    {who: "me", opts: [
      {es: "Non, merci.", ko: "아니요, 괜찮아요.", ok: false, why: "환전하려면 여권을 보여 줘야 해요."},
      {es: "Désolée, je n'ai pas faim.", ko: "죄송해요, 배가 안 고파요.", ok: false, why: "대화와 상관없는 말이에요."},
      {es: "Le voici.", ko: "여기 있습니다.", ok: true}
    ]},
    {who: "npc", es: "Parfait. Voici vos euros et votre reçu.", ko: "좋습니다. 여기 유로와 영수증이요."},
    {who: "me", opts: [
      {es: "Merci beaucoup. Au revoir !", ko: "정말 감사합니다. 안녕히 계세요!", ok: true},
      {es: "Vous acceptez la carte ?", ko: "카드 받나요?", ok: false, why: "이미 환전이 끝났어요. 감사 인사로 마무리해요."}
    ]}
  ]}
});

/* ───────── 15. 비즈니스 ───────── */
window.VAMOS.chapters.push({
  id: "business", part: "practical", no: 15, emoji: "💼",
  ko: "비즈니스", es: "Affaires", en: "Business",
  scene: "리옹 출장 첫날, 거래처 사무실 안내 데스크(accueil)에 도착했어요. 약속을 확인하고 담당자와 인사·명함 교환을 해 보세요.",
  goals: ["회의 약속이 있음을 알리고 담당자를 찾을 수 있다", "자기소개와 명함 교환을 격식 있게 할 수 있다", "vous / Monsieur·Madame 등 존칭을 상황에 맞게 쓸 수 있다"],
  phrases: [
    {es: "J'ai rendez-vous avec Madame Martin.", ko: "마르탱 씨(여성)와 약속이 있습니다.", pr: "졔 랑데부 아베끄 마담 마르땡"},
    {es: "Je suis ici pour affaires.", ko: "출장으로 왔습니다.", pr: "쥬 쒸 이씨 뿌르 아페르", mk: "short"},
    {es: "Voici ma carte de visite.", ko: "제 명함입니다.", pr: "부아씨 마 꺄르뜨 드 비지뜨"},
    {es: "Vous avez une carte de visite ?", ko: "명함 한 장 받을 수 있을까요?", pr: "부 자베 윈 꺄르뜨 드 비지뜨"},
    {es: "Enchanté de faire votre connaissance.", ko: "만나 뵙게 되어 반갑습니다.", pr: "앙샹떼 드 페르 보뜨르 꼬네쌍스"},
    {es: "Vous avez rendez-vous ?", ko: "약속(예약) 있으세요?", pr: "부 자베 랑데부", mk: "qa", ans: {es: "Oui, à dix heures avec Monsieur Dubois.", ko: "네, 10시에 뒤부아 씨와요."}},
    {es: "Je travaille pour une entreprise coréenne.", ko: "한국 회사에서 일합니다.", pr: "쥬 뜨라바이으 뿌르 윈 앙뜨르프리즈 꼬레엔"},
    {es: "Quel est le code wifi ?", ko: "와이파이 비밀번호가 뭐예요?", pr: "껠 레 르 꼬드 위피"},
    {es: "Je vous envoie la proposition par e-mail.", ko: "제안서를 이메일로 보내드리겠습니다.", pr: "쥬 부 장부아 라 쁘로뽀지씨옹 빠르 이메일"},
    {es: "Accueil", ko: "안내 데스크 (표지판)", pr: "아꾀이으", mk: "look"},
    {es: "Asseyez-vous, je vous prie. Il arrive.", ko: "앉으세요. 곧 오실 거예요.", pr: "아쎄예 부, 쥬 부 프리. 일 라리브", mk: "listen"},
    {es: "C'était un plaisir !", ko: "즐거운 만남이었습니다!", pr: "쎄떼 땡 쁠레지르", mk: "short"}
  ],
  tips: [
    {mk: "lang", ko: "처음 만난 비즈니스 상대에게는 tu 대신 vous를 쓰세요. 상대가 “On peut se tutoyer ?”(말 편하게 할까요?)라고 먼저 제안하면 그때 tu로 바꾸면 돼요. 내가 먼저 tu를 쓰면 무례하게 들릴 수 있어요."},
    {mk: "culture", ko: "프랑스 비즈니스 자리에서는 이름보다 Monsieur / Madame + 성으로 부르는 게 기본이에요. 첫 만남 인사는 볼 인사(la bise)가 아니라 짧고 단단한 악수예요. 이메일은 “Madame, Monsieur,”로 시작해 “Cordialement”로 맺는 경우가 많아요."},
    {mk: "culture", ko: "프랑스 점심시간(보통 12~14시)은 꽤 길고, 식사를 하며 관계를 쌓는 비즈니스 점심도 중요해요. 7~8월은 긴 여름휴가(les grandes vacances) 시즌이라 담당자 회신이 늦어질 수 있어요."}
  ],
  vocab: [
    {es: "la réunion", ko: "회의"}, {es: "le rendez-vous", ko: "약속, 예약"}, {es: "l'entreprise (f.)", ko: "회사"},
    {es: "la carte de visite", ko: "명함"}, {es: "le client / la cliente", ko: "고객, 거래처"}, {es: "la proposition", ko: "제안(서)"},
    {es: "le contrat", ko: "계약서"}, {es: "le bureau", ko: "사무실; 책상"}, {es: "l'e-mail (m.)", ko: "이메일"},
    {es: "la salle de réunion", ko: "회의실"}, {es: "le directeur / la directrice", ko: "책임자, 이사"}
  ],
  quiz: [
    {q: "“출장으로 왔습니다”는?", opts: ["Je suis ici en vacances.", "Je suis ici pour affaires.", "Je suis ici avec ma famille.", "Je suis ici pour étudier."], a: 1, ex: "pour affaires = 비즈니스(업무)로."},
    {q: "처음 만난 거래처 사장님께 알맞은 질문은?", opts: ["Tu as une carte ?", "Salut, ça va, mec ?", "Vous avez une carte de visite ?", "T'as ta carte, toi ?"], a: 2, ex: "격식 있는 자리에서는 vous 형태를 써요."},
    {q: "“Vous avez rendez-vous ?”의 의미는?", opts: ["약속 있으세요?", "시간 있으세요?", "명함 있으세요?", "여권 있으세요?"], a: 0, ex: "le rendez-vous = 약속, 예약."},
    {q: "“la réunion”의 뜻은?", opts: ["계약", "사무실", "휴가", "회의"], a: 3, ex: "J'ai une réunion = 회의가 있어요."},
    {q: "헤어질 때 쓰기 좋은 격식 있는 인사는?", opts: ["C'était un plaisir !", "Bisous !", "Salut, mec !", "Ouf, enfin !"], a: 0, ex: "“즐거운 만남이었습니다”라는 정중한 인사예요. Bisous(뽀뽀)는 친한 사이에서만 써요."}
  ],
  poll: {q: "해외 출장에서 가장 긴장되는 순간은?", opts: ["🤝 첫인사·명함 교환", "🎤 프레젠테이션", "🍽️ 비즈니스 식사", "📞 전화 통화", "💬 스몰토크"]},
  write: {prompt: "프랑스어로 짧은 비즈니스 자기소개 문장을 만들어 보세요.", pattern: "Je travaille chez ___ comme ___.", hint: "회사 이름과 직무(directeur/directrice, ingénieur, professeur…)를 넣어 보세요.", example: "Je travaille chez Dain Edu comme directrice."},
  dialog: { title: "거래처 안내 데스크에서", lines: [
    {who: "npc", es: "Bonjour. Vous avez rendez-vous ?", ko: "안녕하세요. 약속 있으세요?"},
    {who: "me", opts: [
      {es: "Oui, j'ai une réunion avec Monsieur Dubois à dix heures.", ko: "네, 10시에 뒤부아 씨와 회의가 있습니다.", ok: true},
      {es: "Non, merci, je regarde seulement.", ko: "아니요, 그냥 구경 중이에요.", ok: false, why: "가게에서 쓰는 말이에요. 회의 약속을 말해야 해요."},
      {es: "Une table pour deux, s'il vous plaît.", ko: "두 명 자리 부탁해요.", ok: false, why: "식당에서 자리를 요청하는 말이에요."}
    ]},
    {who: "npc", es: "Très bien. C'est à quel nom ?", ko: "네. 성함이 어떻게 되시죠?"},
    {who: "me", opts: [
      {es: "J'ai trente ans.", ko: "서른 살이에요.", ok: false, why: "나이가 아니라 이름을 묻고 있어요."},
      {es: "Kim Minji, de la société Hanbit.", ko: "한빛 회사의 김민지입니다.", ok: true}
    ]},
    {who: "npc", es: "Asseyez-vous, je vous prie. Monsieur Dubois arrive.", ko: "앉으세요. 뒤부아 씨가 곧 오십니다."},
    {who: "npc", es: "Bonjour, Madame Kim. Je suis Pierre Dubois.", ko: "안녕하세요, 김 선생님. 피에르 뒤부아입니다."},
    {who: "me", opts: [
      {es: "Salut, Pierrot, ça roule ?", ko: "안녕, 피에로, 잘 지내?", ok: false, why: "첫 비즈니스 만남에는 너무 친근한 말투예요."},
      {es: "Au revoir, Monsieur Dubois.", ko: "안녕히 가세요, 뒤부아 씨.", ok: false, why: "만나자마자 작별 인사를 하고 있어요."},
      {es: "Enchantée, Monsieur Dubois. Voici ma carte de visite.", ko: "만나 뵙게 되어 반갑습니다. 제 명함입니다.", ok: true}
    ]},
    {who: "npc", es: "Merci. Passons dans la salle de réunion.", ko: "감사합니다. 회의실로 가시죠."}
  ]}
});

/* ───────── 16. 관광 ───────── */
window.VAMOS.chapters.push({
  id: "sightseeing", part: "practical", no: 16, emoji: "🏛️",
  ko: "관광", es: "Tourisme", en: "Sightseeing",
  scene: "파리 관광 안내소(office de tourisme)에 들렀다가 센강 변 미술관 매표소로 가요. 운영 시간·입장료·할인·투어 정보를 프랑스어로 알아내세요.",
  goals: ["관광지의 운영 시간과 입장료를 물어볼 수 있다", "학생·경로 할인, 무료 입장일을 확인할 수 있다", "가이드 투어를 예약하고 사진 촬영 가능 여부를 물어볼 수 있다"],
  phrases: [
    {es: "Vous avez un plan de la ville ?", ko: "시내 지도 있나요?", pr: "부 자베 앵 쁠랑 들 라 빌"},
    {es: "Qu'est-ce que vous me conseillez de visiter ?", ko: "어디를 가 보라고 추천하시겠어요?", pr: "께스끄 부 므 꽁쎄이예 드 비지떼"},
    {es: "Le musée ouvre à quelle heure ?", ko: "미술관은 몇 시에 열어요?", pr: "르 뮈제 우브르 아 껠 뢰르", mk: "qa", ans: {es: "Il ouvre à neuf heures et demie et ferme à dix-huit heures.", ko: "9시 반에 열고 18시에 닫아요."}},
    {es: "C'est combien, l'entrée ?", ko: "입장료가 얼마예요?", pr: "쎄 꽁비앵, 랑뜨레", mk: "short"},
    {es: "Il y a une réduction pour les étudiants ?", ko: "학생 할인 있나요?", pr: "일 리 아 윈 레뒥씨옹 뿌르 레 제뛰디앙"},
    {es: "L'entrée est gratuite quand ?", ko: "무료 입장은 언제예요?", pr: "랑뜨레 에 그라뛰뜨 깡"},
    {es: "On peut prendre des photos ?", ko: "사진 찍어도 되나요?", pr: "옹 뾔 프랑드르 데 포또", mk: "qa", ans: {es: "Oui, mais sans flash.", ko: "네, 하지만 플래시는 안 돼요."}},
    {es: "Il y a des visites guidées en anglais ?", ko: "영어 가이드 투어 있나요?", pr: "일 리 아 데 비지뜨 기데 아낭글레"},
    {es: "La visite commence à quelle heure ?", ko: "투어는 몇 시에 시작해요?", pr: "라 비지뜨 꼬망스 아 껠 뢰르"},
    {es: "Deux billets, s'il vous plaît.", ko: "입장권 두 장 주세요.", pr: "되 비예, 씰 부 쁠레", mk: "short"},
    {es: "Photos interdites", ko: "사진 촬영 금지", pr: "포또 쟁떼르디뜨", mk: "look"},
    {es: "Fermé pour travaux", ko: "공사로 휴관", pr: "페르메 뿌르 뜨라보", mk: "look"}
  ],
  tips: [
    {mk: "culture", ko: "파리의 큰 국립 미술관은 주 1회 휴관일이 있어요(예: 루브르는 화요일, 오르세는 월요일). 무료 입장일·야간 개장은 미술관마다 다르고 자주 바뀌니 공식 사이트에서 확인하고, 인기 미술관은 시간 지정 예약을 해 두세요. 만 18세 미만은 국립 미술관 입장이 대개 무료예요."},
    {mk: "lang", ko: "“On peut + 동사원형 ?”은 “~해도 되나요?”라는 만능 허락 표현이에요. On peut entrer ? (들어가도 돼요?), On peut manger ici ? (여기서 먹어도 돼요?)처럼 동사만 바꿔 끼우면 됩니다."},
    {mk: "culture", ko: "노트르담 대성당처럼 성당은 입장이 무료인 곳이 많지만 예배 공간이라 미사 중에는 조용히 해야 해요. 노출이 심한 옷은 피하는 게 예의예요."}
  ],
  vocab: [
    {es: "le musée", ko: "박물관, 미술관"}, {es: "la cathédrale", ko: "대성당"}, {es: "le château", ko: "성, 궁"},
    {es: "le billet", ko: "입장권, 표"}, {es: "l'entrée (f.)", ko: "입구; 입장"}, {es: "la visite guidée", ko: "가이드 투어"},
    {es: "les horaires (m.)", ko: "운영 시간"}, {es: "l'office de tourisme (m.)", ko: "관광 안내소"}, {es: "l'exposition (f.)", ko: "전시회"},
    {es: "la vieille ville", ko: "구시가지"}, {es: "la réduction", ko: "할인"}, {es: "l'audioguide (m.)", ko: "오디오 가이드"}
  ],
  quiz: [
    {q: "“입장료가 얼마예요?”는?", opts: ["Où est l'entrée ?", "C'est combien, l'entrée ?", "C'est quand, l'entrée ?", "Qu'est-ce que l'entrée ?"], a: 1, ex: "l'entrée = 입장(료), C'est combien ? = 얼마예요?"},
    {q: "미술관 입구의 “Photos interdites”는?", opts: ["사진 촬영 가능", "사진 판매처", "기념사진 촬영 장소", "사진 촬영 금지"], a: 3, ex: "interdit(e) = 금지된."},
    {q: "“학생 할인 있나요?”에 맞는 것은?", opts: ["Il y a une réduction pour les étudiants ?", "Il y a des étudiants ici ?", "Vous êtes étudiant ?", "Où étudiez-vous ?"], a: 0, ex: "la réduction = 할인."},
    {q: "“Fermé pour travaux”를 보면?", opts: ["오늘 무료 입장", "공사 중이라 닫혀 있음", "예술 작품 전시 중", "공연 중"], a: 1, ex: "travaux = 공사. 아쉽지만 다른 곳으로!"},
    {q: "“la visite guidée”는?", opts: ["오디오 가이드", "안내 책자", "가이드 투어", "관광 안내소"], a: 2, ex: "guidé(e) = 안내받는."}
  ],
  poll: {q: "프랑스 여행에서 가장 가 보고 싶은 관광지 유형은?", opts: ["🏛️ 박물관·미술관", "🏰 성·궁전", "🏘️ 구시가지 골목 산책", "🍇 와이너리·포도밭", "🎭 공연·축제", "🛍️ 시장·쇼핑가"]},
  write: {prompt: "관광지에서 허락을 구하는 문장을 만들어 보세요.", pattern: "On peut ___ ?", hint: "entrer avec un sac à dos / prendre des photos / toucher l'œuvre 등을 넣어 보세요.", example: "On peut entrer avec un sac à dos ?"},
  dialog: { title: "미술관 매표소에서", lines: [
    {who: "npc", es: "Bonjour. Je peux vous aider ?", ko: "안녕하세요. 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Un café crème, s'il vous plaît.", ko: "카페 크렘 한 잔 주세요.", ok: false, why: "여기는 카페가 아니라 매표소예요."},
      {es: "Deux billets, s'il vous plaît. C'est combien ?", ko: "입장권 두 장 주세요. 얼마예요?", ok: true}
    ]},
    {who: "npc", es: "C'est seize euros par personne.", ko: "1인당 16유로입니다."},
    {who: "me", opts: [
      {es: "Où sont les toilettes ?", ko: "화장실 어디예요?", ok: false, why: "지금은 표를 사는 중이에요. 할인을 물어볼 기회예요."},
      {es: "Seize ans.", ko: "열여섯 살이에요.", ok: false, why: "나이가 아니라 가격 이야기를 하고 있어요."},
      {es: "Il y a une réduction pour les étudiants ?", ko: "학생 할인 있나요?", ok: true}
    ]},
    {who: "npc", es: "Oui, avec la carte d'étudiant, c'est douze euros.", ko: "네, 학생증이 있으면 12유로예요."},
    {who: "me", opts: [
      {es: "Parfait, voici ma carte. On peut prendre des photos ?", ko: "좋아요, 학생증 여기 있어요. 사진 찍어도 되나요?", ok: true},
      {es: "Je n'ai pas faim.", ko: "배 안 고파요.", ok: false, why: "대화와 상관없는 대답이에요."}
    ]},
    {who: "npc", es: "Oui, mais sans flash. La visite guidée commence à quinze heures.", ko: "네, 하지만 플래시는 안 돼요. 가이드 투어는 오후 3시에 시작해요."},
    {who: "me", opts: [
      {es: "Désolé, c'est fermé.", ko: "죄송해요, 문 닫았어요.", ok: false, why: "그건 직원이 할 말이에요."},
      {es: "Super ! Merci beaucoup.", ko: "좋네요! 정말 감사합니다.", ok: true}
    ]}
  ]}
});

/* ───────── 17. 시니어·장애인 여행 ───────── */
window.VAMOS.chapters.push({
  id: "accessible", part: "practical", no: 17, emoji: "♿",
  ko: "시니어·장애인 여행", es: "Voyage accessible", en: "Senior & Disabled Travellers",
  scene: "휠체어를 쓰는 부모님과 니스를 여행해요. 호텔과 관광지에서 접근성 시설을 확인하고 필요한 도움을 정중하게 요청해 보세요.",
  goals: ["엘리베이터·경사로·장애인 화장실이 있는지 물어볼 수 있다", "자신이나 동행인의 필요(휠체어, 청각·시각 등)를 설명할 수 있다", "경로·장애인 할인과 우선 좌석을 확인할 수 있다"],
  phrases: [
    {es: "Il y a un ascenseur ?", ko: "엘리베이터 있나요?", pr: "일 리 아 앵 나쌍쐬르", mk: "short"},
    {es: "C'est accessible en fauteuil roulant ?", ko: "휠체어로 들어갈 수 있나요?", pr: "쎄 딱쎄씨블 앙 포뙤이으 룰랑", mk: "qa", ans: {es: "Oui, il y a une rampe à droite.", ko: "네, 오른쪽에 경사로가 있어요."}},
    {es: "Il y a des toilettes accessibles ?", ko: "장애인 화장실 있나요?", pr: "일 리 아 데 뚜알레뜨 작쎄씨블"},
    {es: "Ma mère est en fauteuil roulant.", ko: "어머니가 휠체어를 사용하세요.", pr: "마 메르 에 땅 포뙤이으 룰랑"},
    {es: "J'ai du mal à marcher.", ko: "걷는 게 불편해요.", pr: "졔 뒤 말 아 마르셰"},
    {es: "Je suis sourd. Vous pouvez l'écrire ?", ko: "저는 청각장애가 있어요. 써 주실 수 있나요?", pr: "쥬 쒸 쑤르. 부 뿌베 레크리르"},
    {es: "Il y a combien de marches ?", ko: "계단이 몇 개 있나요?", pr: "일 리 아 꽁비앵 드 마르슈"},
    {es: "Il y a une réduction pour les seniors ?", ko: "경로 할인 있나요?", pr: "일 리 아 윈 레뒥씨옹 뿌르 레 쎄니요르"},
    {es: "Vous pouvez m'aider, s'il vous plaît ?", ko: "좀 도와주실 수 있나요?", pr: "부 뿌베 메데, 씰 부 쁠레", mk: "short"},
    {es: "Places prioritaires", ko: "우선 좌석 (교통약자석)", pr: "쁠라스 프리오리떼르", mk: "look"},
    {es: "Accès PMR", ko: "교통약자(이동 약자) 접근 가능 출입구", pr: "악쎄 뻬엠에르", mk: "look"},
    {es: "Vous avez besoin d'aide ?", ko: "도움이 필요하세요?", pr: "부 자베 브주앵 데드", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "표지판에 자주 보이는 PMR은 personnes à mobilité réduite(이동이 불편한 사람)의 약자예요. 시설에는 accessible(접근 가능한)이나 adapté(맞춤형의)를 붙이고, 명사가 여성이면 adaptée처럼 -e를 더해요: une chambre adaptée."},
    {mk: "culture", ko: "프랑스 철도(SNCF)는 교통약자를 위한 무료 승하차 도움 서비스를 운영해요. 출발 전에 미리 신청하면 직원이 승강장까지 동행해 줘요. 파리 지하철은 오래된 역이 많아 엘리베이터 없는 곳이 많으니(14호선은 전 구간 이용 가능) 저상버스를 활용하는 편이 편해요."},
    {mk: "lang", ko: "어르신을 가리킬 때는 les vieux(늙은이들)가 아니라 les personnes âgées 또는 les seniors라고 해야 정중해요."}
  ],
  vocab: [
    {es: "l'ascenseur (m.)", ko: "엘리베이터"}, {es: "la rampe", ko: "경사로"}, {es: "le fauteuil roulant", ko: "휠체어"},
    {es: "la marche", ko: "계단(한 칸)"}, {es: "la canne", ko: "지팡이"}, {es: "le chien guide", ko: "안내견"},
    {es: "les toilettes accessibles (f.)", ko: "장애인 화장실"}, {es: "la personne âgée", ko: "어르신"}, {es: "le handicap", ko: "장애"},
    {es: "la place prioritaire", ko: "우선 좌석"}, {es: "l'aide (f.)", ko: "도움"}
  ],
  quiz: [
    {q: "“엘리베이터 있나요?”는?", opts: ["Il y a un escalier ?", "Il y a un ascenseur ?", "Il y a un bus ?", "Il y a une place ?"], a: 1, ex: "l'ascenseur = 엘리베이터, l'escalier = 계단."},
    {q: "“fauteuil roulant”은?", opts: ["흔들의자", "유모차", "휠체어", "지팡이"], a: 2, ex: "fauteuil(안락의자) + roulant(굴러가는) = 휠체어."},
    {q: "어르신 할인을 정중하게 물을 때 알맞은 말은?", opts: ["Il y a une réduction pour les vieux ?", "Il y a une réduction pour les enfants ?", "Il y a une réduction pour les groupes ?", "Il y a une réduction pour les seniors ?"], a: 3, ex: "seniors가 vieux보다 훨씬 정중해요."},
    {q: "“Vous avez besoin d'aide ?”라고 들으면 무슨 뜻일까요?", opts: ["도움이 필요하세요?", "어디 가세요?", "예약하셨어요?", "표 있으세요?"], a: 0, ex: "avoir besoin de = ~이 필요하다, l'aide = 도움."},
    {q: "건물 입구의 “Accès PMR” 표지판은?", opts: ["직원 전용 출입구", "교통약자 접근 가능 출입구", "주차장 입구", "비상구"], a: 1, ex: "PMR = personnes à mobilité réduite(이동 약자)."}
  ],
  poll: {q: "여행지를 고를 때 가장 중요하게 확인하는 편의시설은?", opts: ["🛗 엘리베이터", "🚻 깨끗한 화장실", "🪑 쉴 수 있는 벤치", "🚕 택시·교통 접근성", "🧭 안내 표지판"]},
  write: {prompt: "여행지에서 시설이 있는지 묻는 문장을 만들어 보세요.", pattern: "Il y a ___ ?", hint: "un ascenseur / une rampe / des toilettes accessibles / un banc pour se reposer 등을 넣어 보세요.", example: "Il y a des toilettes accessibles près d'ici ?"},
  dialog: { title: "호텔에서 접근성 확인하기", lines: [
    {who: "npc", es: "Bienvenue à l'hôtel. Je peux vous aider ?", ko: "호텔에 오신 것을 환영합니다. 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Mon père est en fauteuil roulant. Il y a un ascenseur ?", ko: "아버지가 휠체어를 쓰세요. 엘리베이터 있나요?", ok: true},
      {es: "Je voudrais une glace au chocolat.", ko: "초콜릿 아이스크림 주세요.", ok: false, why: "호텔 리셉션에서 할 요청이 아니에요."},
      {es: "Mon père est très grand.", ko: "아버지는 키가 아주 커요.", ok: false, why: "필요한 시설과 관련 없는 정보예요."}
    ]},
    {who: "npc", es: "Oui, l'ascenseur est au fond, à gauche.", ko: "네, 엘리베이터는 안쪽 왼편에 있어요."},
    {who: "me", opts: [
      {es: "La chambre a une salle de bains adaptée ?", ko: "객실에 장애인용 욕실이 있나요?", ok: true},
      {es: "Le train part à quelle heure ?", ko: "기차는 몇 시에 출발해요?", ok: false, why: "지금은 호텔 객실에 대해 확인하는 중이에요."}
    ]},
    {who: "npc", es: "Oui, nous avons une chambre adaptée au rez-de-chaussée.", ko: "네, 1층에 장애인용 객실이 있습니다."},
    {who: "me", opts: [
      {es: "Je n'aime pas le foot.", ko: "축구 안 좋아해요.", ok: false, why: "대화 흐름과 무관해요."},
      {es: "Désolé, je ne parle pas français.", ko: "죄송해요, 프랑스어 못해요.", ok: false, why: "이미 프랑스어로 잘 대화하고 있어요!"},
      {es: "Parfait ! Vous pouvez nous aider avec les valises ?", ko: "완벽해요! 짐 좀 도와주실 수 있나요?", ok: true}
    ]},
    {who: "npc", es: "Bien sûr, tout de suite.", ko: "물론이죠, 바로 도와드릴게요."}
  ]}
});

/* ───────── 18. 아이와 함께 여행 ───────── */
window.VAMOS.chapters.push({
  id: "children", part: "practical", no: 18, emoji: "🧸",
  ko: "아이와 함께 여행", es: "Voyager avec des enfants", en: "Travel with Children",
  scene: "다섯 살 아이와 함께 마르세유로 가족 여행 중이에요. 식당·호텔·공원에서 아이에게 필요한 것들을 프랑스어로 요청해 보세요.",
  goals: ["유아용 의자·아기 침대 등 아이 용품을 요청할 수 있다", "어린이 요금·할인과 아이에게 맞는 장소를 물어볼 수 있다", "아이의 나이와 필요(기저귀, 알레르기 등)를 설명할 수 있다"],
  phrases: [
    {es: "Vous avez une chaise haute ?", ko: "유아용 의자 있나요?", pr: "부 자베 윈 셰즈 오뜨"},
    {es: "Il y a un menu enfant ?", ko: "어린이 메뉴 있나요?", pr: "일 리 아 앵 므뉘 앙팡", mk: "qa", ans: {es: "Oui, steak haché-frites ou pâtes, avec un jus de fruits.", ko: "네, 햄버그스테이크와 감자튀김이나 파스타에 주스가 나와요."}},
    {es: "Il y a un tarif enfant ?", ko: "어린이 요금 있나요?", pr: "일 리 아 앵 따리프 앙팡", mk: "short"},
    {es: "Vous pouvez mettre un lit bébé dans la chambre ?", ko: "객실에 아기 침대를 넣어 주실 수 있나요?", pr: "부 뿌베 메뜨르 앵 리 베베 당 라 샹브르"},
    {es: "Où est-ce que je peux changer la couche ?", ko: "기저귀를 어디서 갈 수 있나요?", pr: "우 에스끄 쥬 뾔 샹졔 라 꾸슈"},
    {es: "Il y a une aire de jeux près d'ici ?", ko: "근처에 놀이터 있나요?", pr: "일 리 아 윈 에르 드 쥬 프레 디씨"},
    {es: "C'est adapté aux enfants ?", ko: "아이들이 가도(해도) 괜찮은가요?", pr: "쎄 따답떼 오 장팡", mk: "short"},
    {es: "Mon fils a cinq ans.", ko: "제 아들은 다섯 살이에요.", pr: "몽 피스 아 쌩 깡"},
    {es: "Ma fille est allergique aux fruits à coque.", ko: "제 딸은 견과류 알레르기가 있어요.", pr: "마 피으 에 딸레르지끄 오 프뤼 아 꼬끄"},
    {es: "Il a quel âge ?", ko: "(아이가) 몇 살이에요?", pr: "일 라 껠 라쥬", mk: "listen"},
    {es: "Gratuit pour les moins de 4 ans", ko: "4세 미만 무료", pr: "그라뛰 뿌르 레 무앵 드 꺄트 랑", mk: "look"},
    {es: "Qu'il est mignon !", ko: "아이가 정말 귀엽네요!", pr: "낄 레 미뇽", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "프랑스 식당 대부분은 어린이 메뉴(menu enfant)를 갖추고 있어요. 아이들도 식탁에 앉아 코스대로 차분히 식사하는 것을 기대하는 편이라, 색칠 도구나 작은 장난감을 챙기면 도움이 돼요. 프랑스 저녁 식사는 보통 19시 반 이후에 시작해요."},
    {mk: "lang", ko: "fils(아들)는 끝의 s를 발음해 “피스”, fille(딸)는 “피으”라고 읽어요. 나이는 être가 아니라 avoir를 써서 Il a cinq ans(다섯 살이에요)라고 해요. 직역하면 “다섯 해를 가지고 있다”예요."},
    {mk: "culture", ko: "파리 대중교통은 4세 미만 무료, 4~9세는 할인 요금이 있어요. 국립 박물관과 기념물도 18세 미만은 대개 무료라 가족 여행 경비를 꽤 아낄 수 있어요. 기준 나이가 곳마다 다르니 “moins de … ans”(…세 미만) 표시를 확인하세요."}
  ],
  vocab: [
    {es: "le garçon / la fille", ko: "남자아이 / 여자아이(딸)"}, {es: "le bébé", ko: "아기"}, {es: "la chaise haute", ko: "유아용 식탁 의자"},
    {es: "le lit bébé", ko: "아기 침대"}, {es: "la couche", ko: "기저귀"}, {es: "la poussette", ko: "유모차"},
    {es: "l'aire de jeux (f.)", ko: "놀이터"}, {es: "le menu enfant", ko: "어린이 메뉴"}, {es: "le biberon", ko: "젖병"},
    {es: "la baby-sitter", ko: "베이비시터"}, {es: "la tétine", ko: "공갈젖꼭지"}
  ],
  quiz: [
    {q: "식당에서 “유아용 의자 있나요?”는?", opts: ["Vous avez un lit bébé ?", "Vous avez une table ?", "Vous avez une chaise haute ?", "Vous avez une couche ?"], a: 2, ex: "la chaise haute = 유아용 식탁 의자, le lit bébé = 아기 침대."},
    {q: "“제 딸은 여섯 살이에요”를 바르게 말한 것은?", opts: ["Ma fille a six ans.", "Ma fille est six ans.", "Ma fille fait six ans.", "Ma fille y a six ans."], a: 0, ex: "나이는 avoir로 말해요."},
    {q: "“Gratuit pour les moins de 4 ans”의 뜻은?", opts: ["4세 이상 무료", "어린이 4명까지 무료", "4시까지 어린이 무료", "4세 미만 어린이 무료"], a: 3, ex: "moins de = ~보다 적은, ~미만."},
    {q: "“la couche”는?", opts: ["젖병", "기저귀", "유모차", "장난감"], a: 1, ex: "Où est-ce que je peux changer la couche ? = 기저귀 어디서 갈아요?"},
    {q: "“C'est adapté aux enfants ?”는 언제 쓸까요?", opts: ["아이 나이를 물을 때", "아이를 칭찬할 때", "아이가 가도(해도) 괜찮은 곳인지 물을 때", "아이를 잃어버렸을 때"], a: 2, ex: "adapté = 알맞은, 적합한."}
  ],
  poll: {q: "아이와 여행할 때 가장 챙기기 어려운 것은?", opts: ["🍽️ 아이 입맛에 맞는 식사", "😴 낮잠·수면 시간", "🚻 화장실·기저귀", "🎡 아이가 즐길 거리", "🚌 이동·교통"]},
  write: {prompt: "아이(또는 가족)에 대해 소개하는 문장을 만들어 보세요.", pattern: "Mon / Ma ___ a ___ ans.", hint: "남성 명사는 Mon fils, Mon neveu(조카), 여성 명사는 Ma fille, Ma nièce처럼 써요.", example: "Ma fille a sept ans."},
  dialog: { title: "가족 식당에서 주문하기", lines: [
    {who: "npc", es: "Bonsoir. Vous êtes combien ?", ko: "안녕하세요. 몇 분이세요?"},
    {who: "me", opts: [
      {es: "Trois : deux adultes et un enfant. Vous avez une chaise haute ?", ko: "세 명이요: 어른 둘, 아이 하나. 유아용 의자 있나요?", ok: true},
      {es: "J'ai trente-cinq ans.", ko: "저는 서른다섯 살이에요.", ok: false, why: "나이가 아니라 인원수를 묻고 있어요."}
    ]},
    {who: "npc", es: "Oui, bien sûr. Il a quel âge, le petit ?", ko: "네, 물론이죠. 아이는 몇 살이에요?"},
    {who: "me", opts: [
      {es: "Il est très mignon.", ko: "아주 귀여워요.", ok: false, why: "나이를 묻는 질문에 대한 답이 아니에요."},
      {es: "Il a quatre ans.", ko: "네 살이에요.", ok: true},
      {es: "Il est quatre heures.", ko: "4시예요.", ok: false, why: "시간을 말하는 표현이에요. 나이는 avoir를 써요."}
    ]},
    {who: "npc", es: "Nous avons un menu enfant : pâtes ou steak haché-frites.", ko: "어린이 메뉴가 있어요: 파스타나 햄버그스테이크와 감자튀김이요."},
    {who: "me", opts: [
      {es: "L'addition, s'il vous plaît.", ko: "계산서 주세요.", ok: false, why: "아직 주문도 안 했어요."},
      {es: "Des pâtes, s'il vous plaît. Il est allergique aux fruits à coque.", ko: "파스타로 주세요. 아이가 견과류 알레르기가 있어요.", ok: true}
    ]},
    {who: "npc", es: "C'est noté, il n'y a pas de fruits à coque. Qu'il est mignon !", ko: "알겠습니다, 견과류는 안 들어가요. 아이가 참 귀엽네요!"},
    {who: "me", opts: [
      {es: "Merci beaucoup ! Il est très sage aujourd'hui.", ko: "정말 감사해요! 오늘은 아주 얌전하네요.", ok: true},
      {es: "Non, merci.", ko: "아니요, 괜찮아요.", ok: false, why: "칭찬에는 감사 인사로 답하는 게 자연스러워요."}
    ]}
  ]}
});
