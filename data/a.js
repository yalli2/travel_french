window.VAMOS = window.VAMOS || {chapters: []};

/* ===== 1. 프랑스어 세계로 ===== */
window.VAMOS.chapters.push({
  id: "intro", part: "about", no: 1, emoji: "🌎",
  ko: "프랑스어 세계로", es: "Le monde francophone", en: "Introduction",
  widget: "world",
  scene: "인천공항 출국 게이트 앞입니다. 파리행 비행기에 오르기 전, 프랑스어가 쓰이는 5개 대륙의 나라들을 둘러보고 첫인사로 여행의 문을 열어 봅시다.",
  goals: ["프랑스어를 공용어로 쓰는 나라와 지역을 말할 수 있다", "프랑스와 퀘벡·아프리카 프랑스어의 차이를 이해한다", "자기소개 첫 문장을 말할 수 있다"],
  phrases: [
    {es: "Bonjour !", ko: "안녕하세요!", pr: "봉주르", mk: "short"},
    {es: "Vous parlez français ?", ko: "프랑스어 하세요?", pr: "부 빠를레 프랑세", mk: "qa", ans: {es: "Oui, bien sûr.", ko: "네, 물론이죠."}},
    {es: "Je viens de Corée du Sud.", ko: "저는 한국에서 왔어요.", pr: "쥬 비앵 드 꼬레 뒤 쉬드"},
    {es: "Tu viens d'où ?", ko: "어디서 왔어?", pr: "뛰 비앵 두", mk: "qa", ans: {es: "Je viens de Séoul.", ko: "서울에서 왔어요."}},
    {es: "Je parle un peu français.", ko: "프랑스어를 조금 해요.", pr: "쥬 빠를 앙 뾔 프랑세"},
    {es: "J'apprends le français.", ko: "프랑스어를 배우고 있어요.", pr: "쟈프랑 르 프랑세"},
    {es: "Bienvenue en France !", ko: "프랑스에 오신 걸 환영해요!", pr: "비앵브뉘 앙 프랑스", mk: "listen"},
    {es: "La francophonie", ko: "프랑스어권(프랑코포니)", pr: "라 프랑꼬포니", mk: "look"},
    {es: "Comment dit-on ... en français ?", ko: "…를 프랑스어로 어떻게 말해요?", pr: "꼬망 디똥 … 앙 프랑세"},
    {es: "J'aimerais visiter le Québec.", ko: "퀘벡에 가 보고 싶어요.", pr: "졔므레 비지떼 르 께벡"},
    {es: "Bon voyage !", ko: "즐거운 여행 되세요!", pr: "봉 부아야쥬", mk: "short"}
  ],
  tips: [
    {mk: "lang", ko: "프랑스어는 단어 끝 자음을 대부분 읽지 않아요. Paris는 ‘빠리’, petit는 ‘쁘띠’. 철자가 길어 보여도 소리는 생각보다 짧답니다."},
    {mk: "culture", ko: "프랑스어는 유럽·북미·아프리카·카리브해·태평양까지 5개 대륙에서 쓰여요. 오늘날 프랑스어를 매일 쓰는 사람의 절반 이상이 아프리카에 살고 있어요."},
    {mk: "lang", ko: "퀘벡 프랑스어는 발음과 어휘가 조금 달라요. 프랑스에서 ‘주말’은 le week-end, 퀘벡에서는 la fin de semaine라고 해요. 그래도 서로 대화하는 데는 문제가 없어요."}
  ],
  vocab: [
    {es: "la langue", ko: "언어"}, {es: "le pays", ko: "나라"}, {es: "la ville", ko: "도시"},
    {es: "le voyage", ko: "여행"}, {es: "le passeport", ko: "여권"}, {es: "le monde", ko: "세계"},
    {es: "la langue officielle", ko: "공용어"}, {es: "l'accent", ko: "억양·악센트 (남성)"},
    {es: "le touriste / la touriste", ko: "관광객 (남/여)"}, {es: "la frontière", ko: "국경"}
  ],
  quiz: [
    {q: "캐나다에서 프랑스어가 유일한 공용어인 주는?", opts: ["온타리오", "퀘벡", "브리티시컬럼비아", "앨버타"], a: 1, ex: "퀘벡(Québec)주는 프랑스어만 공용어로 정하고 있어요. 캐나다 연방 전체는 영어·프랑스어 이중 공용어예요."},
    {q: "“Je viens de Corée du Sud.”의 뜻은?", opts: ["한국에 살아요.", "한국에 가요.", "한국에서 왔어요.", "한국어를 해요."], a: 2, ex: "venir de + 나라 = …에서 오다(…출신이다)."},
    {q: "Paris의 마지막 s는 어떻게 발음할까?", opts: ["ㅅ으로 발음", "ㅆ으로 발음", "ㅈ으로 발음", "발음하지 않음"], a: 3, ex: "끝자음 s는 보통 묵음이라 ‘빠리’라고 읽어요."},
    {q: "“프랑스어 하세요?”를 정중하게 물으면?", opts: ["Vous parlez français ?", "Tu parles français ?", "Je parle français ?", "Il parle français ?"], a: 0, ex: "처음 만난 사람에게는 vous + parlez."},
    {q: "프랑스어는 어느 언어 계통일까?", opts: ["게르만어", "로망스어", "슬라브어", "켈트어"], a: 1, ex: "라틴어에서 갈라져 나온 로망스어로, 스페인어·이탈리아어·포르투갈어와 사촌이에요."}
  ],
  poll: {q: "가장 가 보고 싶은 프랑스어권 여행지는?", opts: ["🇫🇷 프랑스", "🇨🇦 퀘벡", "🇧🇪 벨기에", "🇨🇭 스위스", "🇲🇦 모로코", "🇵🇫 타히티"]},
  write: {prompt: "나를 소개하는 첫 문장을 써 보세요.", pattern: "Je m'appelle ___ et je viens de ___.", hint: "이름과 출신 도시·나라를 넣어요.", example: "Je m'appelle Minji et je viens de Busan."},
  dialog: { title: "파리행 비행기 옆자리 승객과 첫인사", lines: [
    {who: "npc", es: "Bonjour ! Vous allez à Paris aussi ?", ko: "안녕하세요! 파리 가세요?"},
    {who: "me", opts: [
      {es: "Oui, je vais à Paris. Et vous ?", ko: "네, 파리 가요. 그쪽은요?", ok: true},
      {es: "Au revoir, à bientôt.", ko: "안녕히 가세요, 또 봐요.", ok: false, why: "대화를 시작하는데 작별 인사는 어색해요."},
      {es: "Il est trois heures.", ko: "3시예요.", ok: false, why: "시간을 물은 게 아니에요."}
    ]},
    {who: "npc", es: "Moi aussi. Vous venez d'où ?", ko: "저도요. 어디서 오셨어요?"},
    {who: "me", opts: [
      {es: "J'ai trente ans.", ko: "서른 살이에요.", ok: false, why: "출신을 물었는데 나이를 답했어요."},
      {es: "Je viens de Corée du Sud.", ko: "한국에서 왔어요.", ok: true},
      {es: "J'aime le café.", ko: "커피를 좋아해요.", ok: false, why: "질문과 관계없는 대답이에요."}
    ]},
    {who: "npc", es: "Super ! Vous parlez très bien français.", ko: "멋져요! 프랑스어 정말 잘하시네요."},
    {who: "me", opts: [
      {es: "Non, je ne parle pas.", ko: "아뇨, 말 안 해요.", ok: false, why: "프랑스어로 말하면서 못 한다고 하면 모순이에요."},
      {es: "Merci, j'apprends encore.", ko: "고마워요, 아직 배우는 중이에요.", ok: true}
    ]},
    {who: "npc", es: "Bon courage ! Et bon voyage !", ko: "힘내세요! 그리고 즐거운 여행 되세요!"}
  ]}
});

/* ===== 2. 여행 필수 표현 ===== */
window.VAMOS.chapters.push({
  id: "top", part: "about", no: 2, emoji: "⭐",
  ko: "여행 필수 표현", es: "Phrases clés", en: "Top Phrases",
  scene: "파리 도착 첫날, 거리로 나섰습니다. 영업시간·무료 여부·맞장구 표현 등 하루에도 몇 번씩 쓰는 생존 표현으로 무장해 봅시다.",
  goals: ["가게 영업시간과 무료 여부를 물을 수 있다", "현지인처럼 맞장구치는 표현을 쓸 수 있다", "가게에 들어설 때의 기본 인사 예절을 익힌다"],
  phrases: [
    {es: "Vous ouvrez à quelle heure ?", ko: "몇 시에 문 열어요?", pr: "부 주브레 아 껠 뢰르", mk: "qa", ans: {es: "À dix heures.", ko: "10시에요."}},
    {es: "Vous fermez à quelle heure ?", ko: "몇 시에 문 닫아요?", pr: "부 페르메 아 껠 뢰르"},
    {es: "C'est gratuit ?", ko: "무료예요?", pr: "쎄 그라뛰", mk: "short"},
    {es: "Quand est-ce que l'entrée est gratuite ?", ko: "무료 입장은 언제예요?", pr: "깡 떼스끄 랑뜨레 에 그라뛰뜨"},
    {es: "Où sont les toilettes ?", ko: "화장실이 어디예요?", pr: "우 쏭 레 뚜알레뜨", mk: "qa", ans: {es: "Au fond, à droite.", ko: "안쪽 오른편이에요."}},
    {es: "Fermé", ko: "영업 종료 / 닫힘", pr: "페르메", mk: "look"},
    {es: "C'est génial !", ko: "멋지다!", pr: "쎄 제니알", mk: "short"},
    {es: "Sérieux ?", ko: "진짜요?", pr: "쎄리외"},
    {es: "D'accord.", ko: "오케이 / 알겠어요.", pr: "다꼬르", mk: "listen"},
    {es: "Bien sûr !", ko: "물론이죠!", pr: "비앵 쒸르"},
    {es: "Vous pouvez me recommander un bon restaurant ?", ko: "괜찮은 식당 추천해 주실 수 있어요?", pr: "부 뿌베 므 르꼬망데 앙 봉 레스또랑"},
    {es: "Il y a une boulangerie près d'ici ?", ko: "이 근처에 빵집 있어요?", pr: "일리아 윈 불랑쥬리 쁘레 디씨"}
  ],
  tips: [
    {mk: "culture", ko: "프랑스에서는 가게·카페·빵집에 들어가면서 먼저 “Bonjour !”, 나올 때 “Merci, au revoir !”라고 말하는 게 기본 예절이에요. 인사 없이 바로 주문하면 무례하게 느껴질 수 있어요."},
    {mk: "culture", ko: "일요일에는 문을 닫는 상점이 많고, 박물관도 휴관일이 달라요(루브르는 화요일, 오르세는 월요일 휴관). 국립 박물관 중에는 매달 첫 일요일 등 무료 개방일을 두는 곳도 있으니 미리 확인하세요."},
    {mk: "lang", ko: "D'accord는 “오케이”처럼 정말 자주 들려요. 식당 직원이 주문을 받고 “Ça marche !”라고 하면 “네, 알겠습니다!”라는 뜻이에요."}
  ],
  vocab: [
    {es: "l'entrée", ko: "입장·입구 (여성)"}, {es: "la sortie", ko: "출구"}, {es: "les horaires", ko: "영업시간 (남성 복수)"},
    {es: "les toilettes", ko: "화장실 (여성 복수)"}, {es: "le magasin", ko: "가게"}, {es: "le musée", ko: "박물관"},
    {es: "la boulangerie", ko: "빵집"}, {es: "le billet", ko: "표·입장권"}, {es: "la boîte de nuit", ko: "클럽"}
  ],
  quiz: [
    {q: "“몇 시에 문 닫아요?”는?", opts: ["Vous ouvrez à quelle heure ?", "Vous fermez à quelle heure ?", "Quelle heure est-il ?", "C'est ouvert ?"], a: 1, ex: "fermer(닫다) → vous fermez."},
    {q: "가게 문에 “Fermé”라고 붙어 있다. 의미는?", opts: ["영업 중", "세일 중", "닫힘", "당기시오"], a: 2, ex: "Ouvert는 영업 중, Fermé는 닫힘."},
    {q: "친구 말에 “진짜?”라고 놀라며 되물을 때", opts: ["Sérieux ?", "D'accord !", "Santé !", "De rien."], a: 0, ex: "Sérieux ? = 정말이야?"},
    {q: "“C'est gratuit ?”에 대한 자연스러운 대답은?", opts: ["À huit heures.", "Au fond.", "De rien.", "Oui, le premier dimanche du mois."], a: 3, ex: "무료냐는 질문 → 네, 매달 첫 일요일에요."},
    {q: "프랑스 빵집에 들어서며 가장 먼저 할 말은?", opts: ["Au revoir !", "Bonjour !", "Bonne nuit !", "De rien !"], a: 1, ex: "들어갈 때 Bonjour, 나올 때 Au revoir가 기본 예절이에요."}
  ],
  poll: {q: "여행지에서 가장 먼저 물어볼 것 같은 질문은?", opts: ["🚻 화장실 위치", "🕘 영업시간", "💸 무료 여부", "📶 와이파이", "🥐 맛집·빵집 추천"]},
  write: {prompt: "가고 싶은 장소의 영업시간을 묻는 문장을 써 보세요.", pattern: "___ ouvre à quelle heure ?", hint: "Le musée, La pharmacie, Le marché 등", example: "Le marché ouvre à quelle heure ?"},
  dialog: { title: "오르세 미술관 매표소에서", lines: [
    {who: "npc", es: "Bonjour. Je peux vous aider ?", ko: "안녕하세요. 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Bonjour. Quand est-ce que l'entrée est gratuite ?", ko: "안녕하세요. 무료 입장은 언제예요?", ok: true},
      {es: "Une bière, s'il vous plaît.", ko: "맥주 한 잔 주세요.", ok: false, why: "미술관 매표소에서 맥주를 주문하네요."},
      {es: "Où est l'hôtel ?", ko: "호텔이 어디예요?", ok: false, why: "매표소 직원에게 할 질문으로는 엉뚱해요."}
    ]},
    {who: "npc", es: "Le premier dimanche du mois. Et c'est toujours gratuit pour les moins de dix-huit ans.", ko: "매달 첫 일요일이에요. 그리고 18세 미만은 언제나 무료예요."},
    {who: "me", opts: [
      {es: "Bien sûr !", ko: "물론이죠!", ok: false, why: "정보를 들었을 때는 “알겠어요”가 자연스러워요."},
      {es: "D'accord. Et vous fermez à quelle heure aujourd'hui ?", ko: "알겠어요. 오늘은 몇 시에 닫아요?", ok: true}
    ]},
    {who: "npc", es: "Aujourd'hui, nous fermons à dix-huit heures.", ko: "오늘은 18시에 닫아요."},
    {who: "me", opts: [
      {es: "Je suis vraiment désolé.", ko: "정말 죄송합니다.", ok: false, why: "사과할 상황이 아니에요."},
      {es: "J'ai faim.", ko: "배고파요.", ok: false, why: "대화 흐름과 상관없어요."},
      {es: "Parfait ! Alors, un billet, s'il vous plaît.", ko: "좋아요! 그럼 표 한 장 주세요.", ok: true}
    ]},
    {who: "npc", es: "Voilà. Bonne visite !", ko: "여기 있습니다. 즐거운 관람 되세요!"}
  ]}
});

/* ===== 3. 발음 ===== */
window.VAMOS.chapters.push({
  id: "pron", part: "about", no: 3, emoji: "🗣️",
  ko: "발음", es: "Prononciation", en: "Pronunciation",
  widget: "pron",
  scene: "호텔 체크인 전에 거리 표지판과 빵집 진열대를 소리 내어 읽어 보는 시간! 프랑스어는 철자가 길어 보여도 몇 가지 규칙만 알면 놀랄 만큼 잘 읽혀요.",
  goals: ["u·ou, é·è 등 헷갈리는 모음을 구별할 수 있다", "콧소리 모음(an·on·in)과 목젖 r을 흉내 낼 수 있다", "묵음 끝자음과 연음(liaison)을 적용해 읽을 수 있다"],
  phrases: [
    {es: "la France", ko: "프랑스", pr: "라 프랑스", mk: "short"},
    {es: "le vin", ko: "와인 (in: 콧소리 앵)", pr: "르 뱅"},
    {es: "le vent", ko: "바람 (en: 콧소리 앙)", pr: "르 방"},
    {es: "le croissant", ko: "크루아상", pr: "르 끄루아쌍", mk: "look"},
    {es: "la rue", ko: "거리 (u = 위)", pr: "라 뤼"},
    {es: "la roue", ko: "바퀴 (ou = 우)", pr: "라 루"},
    {es: "l'hôtel", ko: "호텔 (h는 묵음)", pr: "로뗄"},
    {es: "Bonjour", ko: "안녕하세요 (on: 콧소리 옹)", pr: "봉주르"},
    {es: "Comment ça se prononce ?", ko: "어떻게 발음해요?", pr: "꼬망 싸 스 쁘로농스", mk: "qa", ans: {es: "Ça se prononce comme ça : ...", ko: "이렇게 발음해요: …"}},
    {es: "Plus lentement, s'il vous plaît.", ko: "좀 더 천천히요.", pr: "쁠뤼 랑뜨망, 씰 부 쁠레", mk: "short"},
    {es: "les amis", ko: "친구들 (연음: 레자미)", pr: "레 자미", mk: "listen"},
    {es: "le café", ko: "커피 (é = 좁은 에)", pr: "르 까페"}
  ],
  tips: [
    {mk: "lang", ko: "끝자음은 대부분 묵음이지만 c·r·f·l은 끝에서도 읽는 경우가 많아요(영어 단어 CaReFuL로 외우기): avec(아벡), bonjour(봉주르), neuf(뇌프), hôtel(오뗄)."},
    {mk: "lang", ko: "연음(liaison): 평소 묵음인 끝자음이 뒤 단어의 모음과 이어지면 소리가 살아나요. les amis → 레자미, vous avez → 부자베. s·x는 이때 ㅈ(z) 소리가 나요."},
    {mk: "culture", ko: "프랑스어는 리듬 단위의 마지막 음절에 힘이 실려요. 음절을 고르게 말하다가 끝을 살짝 길게 늘이면 훨씬 프랑스어답게 들려요. 목젖 r은 가볍게 가글하듯 내 보세요."}
  ],
  vocab: [
    {es: "la voyelle", ko: "모음"}, {es: "la consonne", ko: "자음"}, {es: "la syllabe", ko: "음절"},
    {es: "l'accent", ko: "악센트 부호·억양 (남성)"}, {es: "la lettre", ko: "글자"}, {es: "le mot", ko: "단어"},
    {es: "la liaison", ko: "연음"}, {es: "la cédille", ko: "세디유 (ç의 꼬리)"}, {es: "la phrase", ko: "문장"}
  ],
  quiz: [
    {q: "hôtel의 h는 어떻게 발음할까?", opts: ["ㅎ", "소리 내지 않음", "ㅊ", "ㅋ"], a: 1, ex: "프랑스어의 h는 늘 묵음이에요: 오뗄."},
    {q: "rue의 u 소리에 가장 가까운 것은?", opts: ["우", "오", "입술을 둥글게 하고 ‘이’ → 위", "아"], a: 2, ex: "u는 ‘위’, ou는 ‘우’. rue(거리)와 roue(바퀴)는 다른 단어예요."},
    {q: "les amis를 이어서 읽으면?", opts: ["레 아미", "레스 아미", "레 사미", "레 자미"], a: 3, ex: "연음으로 s가 z 소리가 되어 ‘레자미’."},
    {q: "vin(와인)의 in 발음은?", opts: ["코로 울리는 ‘앵’", "인", "빈", "이"], a: 0, ex: "in·ain은 콧소리 모음 [ɛ̃]이에요: 뱅."},
    {q: "끝자음을 읽는 단어는?", opts: ["Paris", "avec", "petit", "beaucoup"], a: 1, ex: "avec의 c는 소리 내요(아벡). 나머지는 끝자음이 묵음이에요."}
  ],
  poll: {q: "가장 발음하기 어려운 프랑스어 소리는?", opts: ["🌀 목젖 r", "👃 콧소리 모음 (an·on·in)", "😗 u (위)", "🔗 연음(리에종)", "🤫 묵음 끝자음"]},
  write: {prompt: "가장 좋아하는 프랑스어 단어를 쓰고, 한글로 발음을 달아 보세요.", pattern: "___ (발음: ___)", hint: "croissant, chocolat, merci, champagne 등", example: "croissant (발음: 끄루아쌍)"},
  dialog: { title: "카페에서 발음 확인하기", lines: [
    {who: "npc", es: "Bonjour ! Qu'est-ce que je vous sers ?", ko: "안녕하세요! 뭘 드릴까요?"},
    {who: "me", opts: [
      {es: "Un café, s'il vous plaît.", ko: "커피 한 잔 주세요.", ok: true},
      {es: "Un poison, s'il vous plaît.", ko: "독약 하나 주세요.", ok: false, why: "poison은 ‘독’이에요! s 하나로 poisson(생선)과도 달라지니 발음 주의!"},
      {es: "Une chambre, s'il vous plaît.", ko: "방 하나 주세요.", ok: false, why: "카페에서 호텔 방을 주문할 수는 없어요."}
    ]},
    {who: "npc", es: "Un café. Et avec ça ? Un croissant ? Un pain au chocolat ?", ko: "커피요. 그리고요? 크루아상? 뺑오쇼콜라?"},
    {who: "me", opts: [
      {es: "Au revoir.", ko: "안녕히 계세요.", ok: false, why: "주문 중에 갑자기 떠나는 인사예요."},
      {es: "Pardon, plus lentement, s'il vous plaît.", ko: "죄송해요, 좀 더 천천히요.", ok: true}
    ]},
    {who: "npc", es: "Bien sûr. Un crois-sant ? Un pain-au-cho-co-lat ?", ko: "물론이죠. 크루아-상? 뺑-오-쇼-콜-라?"},
    {who: "me", opts: [
      {es: "Je ne parle pas anglais.", ko: "영어 못해요.", ok: false, why: "직원은 프랑스어로 말하고 있어요."},
      {es: "Oui, un croissant, merci.", ko: "네, 크루아상 하나요, 고마워요.", ok: true},
      {es: "Il est deux heures.", ko: "2시예요.", ok: false, why: "주문에 대한 대답이 아니에요."}
    ]},
    {who: "npc", es: "Très bonne prononciation ! Je vous apporte ça tout de suite.", ko: "발음 아주 좋네요! 바로 가져다 드릴게요."}
  ]}
});

/* ===== 4. 여행 문법 ===== */
window.VAMOS.chapters.push({
  id: "grammar", part: "about", no: 4, emoji: "🧩",
  ko: "여행 문법", es: "Grammaire", en: "Grammar",
  widget: "conjugate",
  scene: "여행 중 문장을 스스로 조립하고 싶어졌어요. 존댓말(vous)과 반말(tu), 명사의 성, être/avoir, je voudrais, aller + 동사원형 같은 핵심 뼈대만 익히면 수백 개 문장을 만들 수 있어요.",
  goals: ["tu와 vous를 상황에 맞게 고를 수 있다", "être와 avoir의 쓰임(나이·배고픔은 avoir)을 구별할 수 있다", "je voudrais / aller + 동사원형으로 원하는 것과 계획을 말할 수 있다"],
  phrases: [
    {es: "Comment allez-vous ?", ko: "어떻게 지내세요? (존댓말)", pr: "꼬망 딸레 부", mk: "qa", ans: {es: "Très bien, merci. Et vous ?", ko: "아주 좋아요, 고마워요. 당신은요?"}},
    {es: "Ça va ?", ko: "잘 지내? (반말)", pr: "싸 바", mk: "short"},
    {es: "Je suis coréen. / Je suis coréenne.", ko: "저는 한국인이에요. (남/여)", pr: "쥬 쒸 꼬레앙 / 꼬레엔"},
    {es: "Je suis fatigué.", ko: "피곤해요. (여성은 fatiguée, 발음은 같아요)", pr: "쥬 쒸 파띠게"},
    {es: "J'ai une réservation.", ko: "예약이 있어요.", pr: "제 윈 레제르바씨옹"},
    {es: "J'ai faim.", ko: "배고파요.", pr: "제 팽"},
    {es: "Je voudrais une chambre.", ko: "방을 하나 원해요. (정중)", pr: "쥬 부드레 윈 샹브르"},
    {es: "Je vais visiter le Louvre.", ko: "루브르 박물관에 갈 거예요.", pr: "쥬 베 비지떼 르 루브르"},
    {es: "Je peux payer par carte ?", ko: "카드로 내도 돼요?", pr: "쥬 뾔 뻬이예 빠르 까르뜨", mk: "qa", ans: {es: "Oui, bien sûr.", ko: "네, 물론이죠."}},
    {es: "J'aime le vin rouge.", ko: "레드 와인을 좋아해요.", pr: "졤 르 뱅 루쥬"},
    {es: "Il y a un distributeur près d'ici ?", ko: "이 근처에 ATM 있어요?", pr: "일리아 앙 디스뜨리뷔뙤르 쁘레 디씨", mk: "listen"},
    {es: "le / la / les · un / une / des", ko: "정관사·부정관사 (남성/여성/복수)", pr: "르 / 라 / 레 · 앙 / 윈 / 데", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "처음 만난 어른·직원에게는 vous를 쓰면 안전해요: Vous parlez anglais ? 친구·가족·아이에게는 tu를 써요. vous는 여러 사람에게 말할 때도 쓰여요."},
    {mk: "lang", ko: "나이·배고픔·목마름·추위는 être가 아니라 avoir로 말해요: J'ai trente ans(서른 살이에요), J'ai faim, J'ai soif, J'ai froid. 영어처럼 Je suis…라고 하면 틀려요."},
    {mk: "culture", ko: "프랑스에서는 직장이나 가게에서 vous가 기본이에요. 상대가 “On se tutoie ?”(우리 말 놓을까요?)라고 물으면 tu로 바꿔도 된다는 신호예요."}
  ],
  vocab: [
    {es: "le verbe", ko: "동사"}, {es: "le nom", ko: "명사·이름"}, {es: "l'article", ko: "관사 (남성)"},
    {es: "le genre", ko: "성 (남성·여성)"}, {es: "la réservation", ko: "예약"}, {es: "la chambre", ko: "방 (호텔)"},
    {es: "la carte bancaire", ko: "은행 카드"}, {es: "le distributeur", ko: "ATM"}, {es: "le musée", ko: "박물관 (-ée지만 남성명사 주의)"}, {es: "la plage", ko: "해변 (-age지만 여성명사 주의)"}
  ],
  quiz: [
    {q: "호텔 직원에게 정중하게 “영어 하세요?”라고 할 때", opts: ["Tu parles anglais ?", "Vous parlez anglais ?", "Je parle anglais ?", "Nous parlons anglais ?"], a: 1, ex: "vous + parlez."},
    {q: "“서른 살이에요”를 프랑스어로?", opts: ["Je suis trente ans.", "Je fais trente ans.", "J'ai trente ans.", "Il y a trente ans."], a: 2, ex: "나이는 avoir. Il y a trente ans는 ‘30년 전’이라는 뜻이에요."},
    {q: "“배고파요”는?", opts: ["Je suis faim.", "Je fais faim.", "Il y a faim.", "J'ai faim."], a: 3, ex: "배고픔·목마름·추위는 avoir: avoir faim / soif / froid."},
    {q: "“내일 루브르에 갈 거예요.”", opts: ["Demain, je vais visiter le Louvre.", "Demain, je suis visité le Louvre.", "Demain, j'ai le Louvre.", "Demain, je visite à Louvre."], a: 0, ex: "aller + 동사원형 = …할 거예요(가까운 미래)."},
    {q: "여성 명사에 붙는 정관사는?", opts: ["le", "la", "les", "un"], a: 1, ex: "la gare, la plage. 남성은 le, 복수는 les, 모음 앞에서는 l'."}
  ],
  poll: {q: "프랑스어 문법에서 가장 헷갈리는 것은?", opts: ["🤝 tu vs vous", "🚹🚺 명사의 성", "🔄 동사 변화", "🔗 축약 (au, du, l')", "⏳ 과거 시제"]},
  write: {prompt: "여행 계획을 aller + 동사원형으로 써 보세요.", pattern: "Je vais ___.", hint: "visiter, manger, voir, acheter + 대상", example: "Je vais manger une bouillabaisse à Marseille."},
  dialog: { title: "호텔 프런트에서 문법 실전", lines: [
    {who: "npc", es: "Bonsoir. Je peux vous aider ?", ko: "안녕하세요(저녁). 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Je suis une réservation.", ko: "(틀린 문장) 저는 예약이에요.", ok: false, why: "“예약이 있다”는 avoir를 써요: J'ai une réservation."},
      {es: "J'ai une réservation au nom de Kim.", ko: "김(Kim) 이름으로 예약했어요.", ok: true},
      {es: "Je vais une réservation.", ko: "(틀린 문장) 저는 예약에 가요.", ok: false, why: "aller는 ‘가다’예요. 여기서는 avoir!"}
    ]},
    {who: "npc", es: "Parfait. Vous êtes coréen ?", ko: "좋습니다. 한국 분이세요?"},
    {who: "me", opts: [
      {es: "Oui, je suis coréen.", ko: "네, 한국인이에요.", ok: true},
      {es: "Oui, j'ai coréen.", ko: "(틀린 문장)", ok: false, why: "국적은 être로 말해요: je suis coréen."}
    ]},
    {who: "npc", es: "Voici votre clé. Vous avez besoin d'autre chose ?", ko: "열쇠 여기 있습니다. 더 필요한 게 있으세요?"},
    {who: "me", opts: [
      {es: "Je vais besoin un plan.", ko: "(틀린 문장)", ok: false, why: "‘…이 필요하다’는 avoir besoin de예요: J'ai besoin d'un plan."},
      {es: "Je suis un plan de la ville.", ko: "(틀린 문장) 저는 시내 지도예요.", ok: false, why: "être를 쓰면 ‘제가 지도’라는 뜻이 돼요."},
      {es: "Oui, je voudrais un plan de la ville, s'il vous plaît.", ko: "네, 시내 지도를 하나 받고 싶어요.", ok: true}
    ]},
    {who: "npc", es: "Bien sûr, voilà. Bon séjour !", ko: "물론이죠, 여기 있습니다. 즐거운 숙박 되세요!"}
  ]}
});

/* ===== 5. 알아듣기 ===== */
window.VAMOS.chapters.push({
  id: "understanding", part: "basics", no: 5, emoji: "👂",
  ko: "알아듣기", es: "Comprendre", en: "Understanding",
  scene: "프로방스의 아침 시장에서 상인이 빠른 프랑스어로 말을 쏟아냅니다. 당황하지 말고 다시 말해 달라고, 천천히 말해 달라고 요청하며 대화를 이어가 봅시다.",
  goals: ["못 알아들었을 때 반복·천천히를 요청할 수 있다", "뜻과 철자를 물어볼 수 있다", "이해 여부를 확인하는 표현을 알아듣는다"],
  phrases: [
    {es: "Vous parlez anglais ?", ko: "영어 하세요?", pr: "부 빠를레 앙글레", mk: "qa", ans: {es: "Non, désolé. Seulement français.", ko: "아뇨, 죄송해요. 프랑스어만 해요."}},
    {es: "Quelqu'un parle anglais ici ?", ko: "여기 영어 하시는 분 있나요?", pr: "껠깡 빠를 앙글레 이씨"},
    {es: "Je ne comprends pas.", ko: "이해 못 했어요.", pr: "쥬 느 꽁프랑 빠", mk: "short"},
    {es: "Vous comprenez ?", ko: "이해하셨어요?", pr: "부 꽁프르네", mk: "listen"},
    {es: "Vous pouvez répéter, s'il vous plaît ?", ko: "다시 말씀해 주시겠어요?", pr: "부 뿌베 레뻬떼, 씰 부 쁠레"},
    {es: "Vous pouvez parler plus lentement ?", ko: "좀 더 천천히 말씀해 주시겠어요?", pr: "부 뿌베 빠를레 쁠뤼 랑뜨망"},
    {es: "Qu'est-ce que ça veut dire, ... ?", ko: "…는 무슨 뜻이에요?", pr: "께스끄 싸 뵈 디르 …", mk: "qa", ans: {es: "Ça veut dire « pas cher ».", ko: "‘싸다’라는 뜻이에요."}},
    {es: "Ça s'écrit comment ?", ko: "어떻게 써요? (철자)", pr: "싸 쎄끄리 꼬망"},
    {es: "Vous pouvez me l'écrire ?", ko: "그걸 적어 주시겠어요?", pr: "부 뿌베 므 레끄리르"},
    {es: "Pardon ?", ko: "네? (다시 말해 달라는 뜻)", pr: "빠르동", mk: "short"},
    {es: "Accueil", ko: "안내 데스크", pr: "아꾀이", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "못 알아들었을 때 “Quoi ?”(뭐?)는 퉁명스럽게 들려요. “Pardon ?”이나 “Comment ?”이 한국어의 “네?”처럼 부드러워요."},
    {mk: "culture", ko: "다짜고짜 영어로 묻기보다 “Bonjour, excusez-moi…”로 시작한 뒤 “Vous parlez anglais ?”라고 물으면 훨씬 친절한 반응이 돌아와요. 프랑스어로 먼저 노력하는 모습이 좋은 인상을 줘요."}
  ],
  vocab: [
    {es: "le mot", ko: "단어"}, {es: "le sens", ko: "의미"}, {es: "la question", ko: "질문"},
    {es: "la réponse", ko: "대답"}, {es: "l'anglais", ko: "영어 (남성)"}, {es: "le dictionnaire", ko: "사전"},
    {es: "le traducteur", ko: "번역기·통역사"}, {es: "l'accueil", ko: "안내·접수처 (남성)"}
  ],
  quiz: [
    {q: "상대가 너무 빨리 말할 때 쓰는 표현은?", opts: ["Vous pouvez parler plus lentement ?", "C'est où ?", "Ça coûte combien ?", "À plus tard !"], a: 0, ex: "plus lentement = 더 천천히."},
    {q: "“Je ne comprends pas.”의 뜻은?", opts: ["몰라요 (정보)", "이해 못 했어요", "안 들려요", "필요 없어요"], a: 1, ex: "comprendre = 이해하다. ne … pas = 부정."},
    {q: "단어의 뜻을 물을 때", opts: ["Tu t'appelles comment ?", "Quelle heure est-il ?", "Qu'est-ce que ça veut dire, « gratuit » ?", "Tu viens d'où ?"], a: 2, ex: "vouloir dire = 의미하다."},
    {q: "직원이 “Vous comprenez ?”라고 물었다. 무슨 뜻일까?", opts: ["들어오세요?", "기다리세요?", "주문하시겠어요?", "이해하셨어요?"], a: 3, ex: "확인 질문이에요. “Oui, je comprends.”로 답해요."},
    {q: "주소를 받아 적고 싶을 때 가장 알맞은 표현은?", opts: ["Vous pouvez me l'écrire ?", "Je ne parle pas français.", "Il y a du wifi ?", "Je suis désolé."], a: 0, ex: "적어 달라고 부탁하는 표현이에요."}
  ],
  poll: {q: "말을 못 알아들었을 때 나의 생존 전략은?", opts: ["🔁 다시 말해 달라고 한다", "🐢 천천히 부탁한다", "📱 번역 앱을 켠다", "✍️ 적어 달라고 한다", "😅 웃으며 Oui라고 한다"]},
  write: {prompt: "모르는 단어의 뜻을 묻는 문장을 써 보세요.", pattern: "Qu'est-ce que ça veut dire, « ___ » ?", hint: "여행 중 본 간판이나 메뉴 단어를 넣어 보세요.", example: "Qu'est-ce que ça veut dire, « plat du jour » ?"},
  dialog: { title: "프로방스 시장에서 말 빠른 상인과 대화하기", lines: [
    {who: "npc", es: "Bonjour ! Elles sont belles, mes pêches, hein ? Bien sucrées, trois euros le kilo !", ko: "안녕하세요! 제 복숭아 예쁘죠? 아주 달아요, 1킬로에 3유로!"},
    {who: "me", opts: [
      {es: "Pardon, vous pouvez parler plus lentement ?", ko: "죄송해요, 좀 더 천천히 말씀해 주시겠어요?", ok: true},
      {es: "J'ai vingt ans.", ko: "스무 살이에요.", ok: false, why: "나이를 묻지 않았어요."},
      {es: "Bon voyage !", ko: "즐거운 여행 되세요!", ok: false, why: "여행자는 바로 나예요!"}
    ]},
    {who: "npc", es: "Bien sûr. Les pê-ches... trois euros... le kilo.", ko: "물론이죠. 복-숭-아… 3유로… 1킬로에."},
    {who: "me", opts: [
      {es: "Non merci, je ne comprends rien.", ko: "아뇨, 하나도 모르겠어요.", ok: false, why: "이번에는 천천히 말해 줬으니 이어서 질문해 봐요."},
      {es: "D'accord. Qu'est-ce que ça veut dire, « sucrées » ?", ko: "알겠어요. ‘sucrées’는 무슨 뜻이에요?", ok: true}
    ]},
    {who: "npc", es: "Sucrées... comme le sucre. Mmm !", ko: "Sucrées는… 설탕처럼요. 음~! (달다는 뜻)"},
    {who: "me", opts: [
      {es: "Ah, d'accord ! Un kilo, s'il vous plaît.", ko: "아, 알겠어요! 1킬로 주세요.", ok: true},
      {es: "Tu t'appelles comment ?", ko: "이름이 뭐야?", ok: false, why: "물건을 사는 흐름에서 갑자기 반말로 이름을 묻네요."},
      {es: "Où sont les toilettes ?", ko: "화장실 어디예요?", ok: false, why: "대화 흐름과 맞지 않아요."}
    ]},
    {who: "npc", es: "Voilà ! Vous parlez bien français, dites donc !", ko: "여기요! 프랑스어 잘하시네요, 정말!"}
  ]}
});

/* ===== 6. 숫자와 수량 ===== */
window.VAMOS.chapters.push({
  id: "numbers", part: "basics", no: 6, emoji: "🔢",
  ko: "숫자와 수량", es: "Les nombres", en: "Numbers & Amounts",
  widget: "numbers",
  scene: "시장과 빵집에서 가격을 듣고, 개수와 무게를 말해야 합니다. 프랑스어 특유의 70·80·90 세는 법과 서수·수량 표현을 익혀 계산대 앞에서 당황하지 않도록 해요.",
  goals: ["0~1000까지의 기수를 듣고 말할 수 있다 (70·80·90 포함)", "첫 번째·두 번째 등 서수를 쓸 수 있다", "조금·많이·반·킬로 등 수량을 표현할 수 있다"],
  phrases: [
    {es: "Ça coûte combien ?", ko: "얼마예요?", pr: "싸 꾸뜨 꽁비앵", mk: "qa", ans: {es: "Ça coûte cinq euros.", ko: "5유로예요."}},
    {es: "Vous en voulez combien ?", ko: "몇 개 드릴까요?", pr: "부 장 불레 꽁비앵", mk: "listen"},
    {es: "Deux, s'il vous plaît.", ko: "두 개 주세요.", pr: "되, 씰 부 쁠레", mk: "short"},
    {es: "Un demi-kilo de tomates.", ko: "토마토 반 킬로요.", pr: "앙 드미 낄로 드 또마뜨"},
    {es: "Un peu plus.", ko: "조금 더요.", pr: "앙 뾔 쁠뤼스"},
    {es: "C'est trop.", ko: "너무 많아요.", pr: "쎄 뜨로"},
    {es: "Une douzaine d'œufs.", ko: "달걀 한 다스(12개).", pr: "윈 두젠 되"},
    {es: "la première rue", ko: "첫 번째 거리", pr: "라 프르미에르 뤼"},
    {es: "le premier étage", ko: "1층(한국식 2층)", pr: "르 프르미에 레따쥬", mk: "look"},
    {es: "Ça fait vingt euros cinquante.", ko: "20유로 50센트입니다.", pr: "싸 페 뱅 뙤로 쌩깡뜨", mk: "listen"},
    {es: "Une tranche, s'il vous plaît.", ko: "(얇게 썬) 한 조각 주세요.", pr: "윈 뜨랑슈, 씰 부 쁠레"},
    {es: "Vous êtes combien ?", ko: "몇 분이세요?", pr: "부 제뜨 꽁비앵", mk: "qa", ans: {es: "Nous sommes quatre.", ko: "네 명이에요."}}
  ],
  tips: [
    {mk: "lang", ko: "70은 soixante-dix(60+10), 80은 quatre-vingts(4×20), 90은 quatre-vingt-dix(4×20+10)예요. 벨기에·스위스에서는 septante(70), nonante(90)를 쓰고, 스위스 일부 지역은 80을 huitante라고 해요."},
    {mk: "culture", ko: "프랑스는 소수점에 쉼표(,), 천 단위에는 띄어쓰기를 써요. 1 500,50 €는 ‘천오백 유로 50센트’입니다. 가격은 보통 “vingt euros cinquante”처럼 유로 뒤에 센트를 붙여 읽어요."},
    {mk: "culture", ko: "프랑스의 rez-de-chaussée(0층)가 한국의 1층이에요. premier étage는 한국식 2층이니 호텔 엘리베이터 버튼(0, RDC)을 볼 때 주의하세요."}
  ],
  vocab: [
    {es: "le nombre", ko: "수·숫자"}, {es: "le kilo", ko: "킬로그램"}, {es: "le gramme", ko: "그램"},
    {es: "la douzaine", ko: "다스 (12개)"}, {es: "la moitié", ko: "반·절반"}, {es: "la tranche", ko: "(얇은) 조각"},
    {es: "la bouteille", ko: "병"}, {es: "la canette", ko: "캔"}, {es: "le paquet", ko: "봉지·꾸러미"}, {es: "la paire", ko: "켤레·쌍"}
  ],
  quiz: [
    {q: "“quinze”는 몇일까?", opts: ["5", "15", "50", "500"], a: 1, ex: "cinq 5, quinze 15, cinquante 50, cinq cents 500."},
    {q: "프랑스에서 80을 프랑스어로?", opts: ["huit-dix", "soixante-vingt", "quatre-vingts", "huitdix"], a: 2, ex: "4×20 = quatre-vingts. (스위스 일부에서는 huitante)"},
    {q: "“un demi-kilo”는?", opts: ["1킬로", "2킬로", "100그램", "반 킬로"], a: 3, ex: "demi = 절반."},
    {q: "“세 번째 거리”를 프랑스어로?", opts: ["la troisième rue", "la trois rue", "la tierce rue", "la troisième rues"], a: 0, ex: "서수는 숫자 + -ième: trois → troisième. 첫 번째만 premier/première."},
    {q: "가격표에 “12,50 €”라고 적혀 있다. 얼마일까?", opts: ["1 250유로", "12유로 50센트", "125유로", "12.5센트"], a: 1, ex: "쉼표는 소수점! douze euros cinquante."}
  ],
  poll: {q: "여행 중 숫자를 가장 많이 듣게 되는 곳은?", opts: ["🛒 시장·마트", "🍽️ 식당 계산", "🏨 호텔 방 번호", "🚆 기차 선로 번호", "🚕 택시 요금"]},
  write: {prompt: "시장에서 원하는 물건과 수량을 주문해 보세요.", pattern: "Je voudrais ___ de ___, s'il vous plaît.", hint: "un kilo, un demi-kilo, une douzaine, deux bouteilles…", example: "Je voudrais un demi-kilo de fraises, s'il vous plaît."},
  dialog: { title: "과일 가게에서 장보기", lines: [
    {who: "npc", es: "Bonjour ! Qu'est-ce qu'il vous faut ?", ko: "안녕하세요! 뭐가 필요하세요?"},
    {who: "me", opts: [
      {es: "Bonjour. Un kilo de pommes, s'il vous plaît.", ko: "안녕하세요. 사과 1킬로 주세요.", ok: true},
      {es: "Nous sommes quatre.", ko: "네 명이에요.", ok: false, why: "식당 인원을 말하는 표현이에요."},
      {es: "Le premier étage.", ko: "1층(한국식 2층)이요.", ok: false, why: "과일 가게에서 층수를 말하네요."}
    ]},
    {who: "npc", es: "Voilà. Et avec ceci ?", ko: "여기 있습니다. 그리고요?"},
    {who: "me", opts: [
      {es: "Un demi-kilo de raisin, aussi.", ko: "포도 반 킬로도요.", ok: true},
      {es: "Cent kilos de raisin.", ko: "포도 100킬로요.", ok: false, why: "100킬로는 여행자에게 너무 많아요! cent = 100."}
    ]},
    {who: "npc", es: "Très bien. Ça fait trois euros vingt.", ko: "좋아요. 3유로 20센트입니다."},
    {who: "me", opts: [
      {es: "Trente euros ? C'est cher !", ko: "30유로요? 비싸요!", ok: false, why: "trois(3)와 trente(30)를 혼동했어요."},
      {es: "Voilà cinq euros.", ko: "여기 5유로요.", ok: true},
      {es: "Vous en voulez combien ?", ko: "몇 개 원하세요?", ok: false, why: "그건 상인이 하는 질문이에요."}
    ]},
    {who: "npc", es: "Merci. Je vous rends un euro quatre-vingts.", ko: "감사합니다. 거스름돈 1유로 80센트입니다."}
  ]}
});

/* ===== 7. 시간과 날짜 ===== */
window.VAMOS.chapters.push({
  id: "times", part: "basics", no: 7, emoji: "🕰️",
  ko: "시간과 날짜", es: "L'heure et la date", en: "Times & Dates",
  widget: "clock",
  scene: "내일 리옹행 TGV를 타야 하고, 오페라 가르니에 발레 공연도 예약하고 싶어요. 시각을 묻고 답하고, 요일·월·날짜와 어제·내일을 말하는 법을 익혀요.",
  goals: ["지금 몇 시인지 묻고 답할 수 있다", "요일·월·날짜를 말할 수 있다", "오늘·내일·지난주 등 시간 표현으로 일정을 말할 수 있다"],
  phrases: [
    {es: "Quelle heure est-il ?", ko: "몇 시예요?", pr: "껠 뢰르 에띨", mk: "qa", ans: {es: "Il est trois heures et quart.", ko: "3시 15분이에요."}},
    {es: "Il est une heure.", ko: "1시예요.", pr: "일 레 윈 뇌르"},
    {es: "Il est huit heures et demie.", ko: "8시 반이에요.", pr: "일 레 위 뙤르 에 드미"},
    {es: "Il est dix heures moins le quart.", ko: "10시 15분 전이에요. (9:45)", pr: "일 레 디 죄르 무앵 르 꺄르"},
    {es: "Le train part à quelle heure ?", ko: "기차가 몇 시에 출발해요?", pr: "르 뜨랭 빠르 아 껠 뢰르", mk: "qa", ans: {es: "À neuf heures du matin.", ko: "오전 9시에요."}},
    {es: "On est quel jour aujourd'hui ?", ko: "오늘 무슨 요일이에요?", pr: "옹 네 껠 주르 오주르뒤"},
    {es: "On est le quatorze juillet.", ko: "오늘은 7월 14일(혁명 기념일)이에요.", pr: "옹 네 르 까또르즈 쥐이예"},
    {es: "demain matin", ko: "내일 아침", pr: "드맹 마땡", mk: "short"},
    {es: "Du lundi au vendredi", ko: "월요일~금요일", pr: "뒤 랑디 오 방드르디", mk: "look"},
    {es: "la semaine dernière", ko: "지난주", pr: "라 스멘 데르니에르"},
    {es: "Le train a du retard.", ko: "기차가 지연되고 있어요.", pr: "르 뜨랭 아 뒤 르따르", mk: "listen"},
    {es: "Tout de suite !", ko: "지금 당장! / 곧바로!", pr: "뚜 드 쒸뜨", mk: "short"}
  ],
  tips: [
    {mk: "lang", ko: "시각은 “Il est + 숫자 + heure(s)”예요. 15분은 et quart, 30분은 et demie, 15분 전은 moins le quart, 20분 전은 moins vingt. 정오는 midi, 자정은 minuit라고 해요."},
    {mk: "lang", ko: "날짜는 le + 숫자 + 월: le quatorze juillet. 1일만 서수를 써서 le premier mai라고 해요. 요일과 월 이름은 소문자로 씁니다."},
    {mk: "culture", ko: "기차·공연 시간은 24시간제(20 h 30 = vingt heures trente)로 표기돼요. 프랑스의 점심은 보통 12~14시, 저녁은 19시 30분 이후라 그 사이에는 주방을 닫는 식당이 많아요."}
  ],
  vocab: [
    {es: "l'heure", ko: "시간·시각 (여성)"}, {es: "la minute", ko: "분"}, {es: "le jour", ko: "날·하루"},
    {es: "la semaine", ko: "주"}, {es: "le mois", ko: "달·월"}, {es: "l'année", ko: "해·년 (여성)"},
    {es: "le matin", ko: "아침·오전"}, {es: "l'après-midi", ko: "오후 (남성)"}, {es: "le soir", ko: "저녁"},
    {es: "le week-end", ko: "주말"}, {es: "l'horaire", ko: "시간표 (남성)"}
  ],
  quiz: [
    {q: "“Il est quatre heures et demie.”는 몇 시?", opts: ["4:15", "4:30", "4:45", "3:30"], a: 1, ex: "et demie = 30분."},
    {q: "1:00을 올바르게 말한 것은?", opts: ["Il est un heure.", "Il est une heures.", "Il est une heure.", "Ils sont une heure."], a: 2, ex: "heure는 여성명사라 une heure. 2시부터는 heures(복수)."},
    {q: "“Il est sept heures moins le quart.”는?", opts: ["7:15", "7:45", "6:15", "6:45"], a: 3, ex: "7시 15분 전 = 6시 45분."},
    {q: "“내일 아침”은 프랑스어로?", opts: ["demain matin", "hier soir", "cet après-midi", "le matin dernier"], a: 0, ex: "demain(내일) + matin(아침)."},
    {q: "역 전광판에 “Retardé”가 떴다. 의미는?", opts: ["정시", "지연", "취소", "탑승 중"], a: 1, ex: "retard = 지연. 운행 취소는 supprimé."}
  ],
  poll: {q: "여행 중 나는 어떤 타입?", opts: ["🌅 아침형 (8시 전 출발)", "☀️ 느긋한 오전형", "🌇 오후 활동형", "🌙 밤이 진짜 여행", "🍷 긴 저녁 식사가 하이라이트"]},
  write: {prompt: "내일 일정을 시간과 함께 써 보세요.", pattern: "Demain, à ___, je vais ___.", hint: "시간(dix heures, trois heures et demie…) + 할 일(visiter, manger…)", example: "Demain, à dix heures, je vais visiter le château de Versailles."},
  dialog: { title: "파리 리옹역 매표소에서 시간 확인", lines: [
    {who: "npc", es: "Bonjour. Vous allez où ?", ko: "안녕하세요. 어디 가세요?"},
    {who: "me", opts: [
      {es: "À Lyon. Le prochain train part à quelle heure ?", ko: "리옹이요. 다음 기차는 몇 시에 출발해요?", ok: true},
      {es: "Aujourd'hui, c'est lundi.", ko: "오늘은 월요일이에요.", ok: false, why: "목적지를 물었는데 요일을 답했어요."},
      {es: "Il est trois heures.", ko: "3시예요.", ok: false, why: "목적지를 말해야 해요."}
    ]},
    {who: "npc", es: "Il part à cinq heures et quart et il arrive à sept heures et demie.", ko: "5시 15분에 출발해서 7시 반에 도착해요."},
    {who: "me", opts: [
      {es: "À cinq heures moins le quart ?", ko: "4시 45분이요?", ok: false, why: "et quart(15분 후)와 moins le quart(15분 전)를 혼동했어요."},
      {es: "Parfait. Et demain matin, il y a un train ?", ko: "좋아요. 그럼 내일 아침에도 기차 있어요?", ok: true}
    ]},
    {who: "npc", es: "Oui, demain il y en a un à huit heures et un autre à dix heures.", ko: "네, 내일 8시에 하나, 10시에 하나 있어요."},
    {who: "me", opts: [
      {es: "La semaine dernière, s'il vous plaît.", ko: "지난주 걸로 주세요.", ok: false, why: "과거의 기차표는 살 수 없어요!"},
      {es: "Demain, c'est dimanche.", ko: "내일은 일요일이에요.", ok: false, why: "어떤 기차로 할지 선택해야 해요."},
      {es: "Un billet pour demain à dix heures, s'il vous plaît.", ko: "내일 10시 표 한 장 주세요.", ok: true}
    ]},
    {who: "npc", es: "Voilà. La voie sera affichée vingt minutes avant le départ. Bon voyage !", ko: "여기 있습니다. 선로 번호는 출발 20분 전에 전광판에 나와요. 좋은 여행 되세요!"}
  ]}
});
