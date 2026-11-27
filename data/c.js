window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 19. 사람 만나기 ───────── */
window.VAMOS.chapters.push({
  id: "meeting", part: "social", no: 19, emoji: "🤝",
  ko: "사람 만나기", es: "Faire connaissance", en: "Meeting People",
  scene: "파리의 유스호스텔 공용 주방에서 다른 여행자를 처음 만났습니다. 인사하고, 이름·국적·직업을 주고받으며 자연스럽게 대화를 이어가 보세요.",
  goals: ["상황에 맞게 인사하고 작별 인사하기", "이름·출신·나이·직업 묻고 답하기", "tu(반말)와 vous(존댓말) 구분해 쓰기"],
  phrases: [
    {es: "Salut ! Ça va ?", ko: "안녕! 잘 지내?", pr: "쌀뤼! 싸 바?", mk: "short"},
    {es: "Bonjour.", ko: "안녕하세요. (낮 인사)", pr: "봉쥬르"},
    {es: "Tu t'appelles comment ?", ko: "이름이 뭐예요? (친근하게)", pr: "뛰 따뻴 꼬망", mk: "qa", ans: {es: "Je m'appelle Minji. Et toi ?", ko: "저는 민지예요. 당신은요?"}},
    {es: "Enchanté !", ko: "만나서 반가워요!", pr: "앙샹떼", mk: "short"},
    {es: "Tu viens d'où ?", ko: "어디서 왔어요?", pr: "뛰 비앵 두", mk: "qa", ans: {es: "Je viens de Corée du Sud, de Séoul.", ko: "한국 서울에서 왔어요."}},
    {es: "Qu'est-ce que tu fais dans la vie ?", ko: "무슨 일 하세요?", pr: "께스끄 뛰 페 당 라 비", mk: "listen"},
    {es: "Je travaille dans l'informatique.", ko: "IT 분야에서 일해요.", pr: "쥬 뜨라바이으 당 랭포르마띠끄"},
    {es: "Tu as quel âge ?", ko: "몇 살이에요?", pr: "뛰 아 껠 라쥬", mk: "listen"},
    {es: "Tu es marié ? / Tu es mariée ?", ko: "결혼했어요? (남/여)", pr: "뛰 에 마리에"},
    {es: "Je te présente mon amie Camille.", ko: "내 친구 카미유를 소개할게.", pr: "쥬 뜨 프레장뜨 모 나미 꺄미으"},
    {es: "À plus tard !", ko: "나중에 봐요! (가벼운 작별)", pr: "아 쁠뤼 따르", mk: "short"},
    {es: "Monsieur / Madame / Mademoiselle", ko: "~씨, ~님 (남성 / 여성 / 젊은 미혼 여성)", pr: "므씨외 / 마담 / 마드무아젤", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "프랑스어 “너”는 두 가지예요. 친구·또래·아이에게는 tu, 처음 보는 어른이나 공식적인 자리에서는 vous를 씁니다. 같은 또래 여행자끼리는 금방 tu를 쓰지만, 가게 직원이나 어른에게는 vous가 기본이에요."},
    {mk: "culture", ko: "친구나 친구의 친구와는 양 볼을 가볍게 맞대는 볼 인사(la bise)를 자주 해요. 횟수는 지역마다 달라서 파리는 보통 2번, 남부 일부 지역은 3번이기도 해요. 처음 만난 공식 자리에서는 악수가 무난하고, 어색하면 먼저 손을 내밀어도 괜찮아요."},
    {mk: "lang", ko: "“Enchanté”는 남성 화자, “Enchantée”는 여성 화자가 쓰는 “반가워요”예요. 발음은 똑같고 글로 쓸 때만 여성형에 -e를 붙입니다. 공식 서류에서는 Mademoiselle 대신 Madame을 쓰는 추세예요."}
  ],
  vocab: [
    {es: "le prénom", ko: "이름"}, {es: "le nom de famille", ko: "성"}, {es: "l'âge (m.)", ko: "나이"},
    {es: "le travail", ko: "일, 직업"}, {es: "l'étudiant / l'étudiante", ko: "학생"}, {es: "la famille", ko: "가족"},
    {es: "le frère", ko: "형제"}, {es: "la fille", ko: "딸"}, {es: "le fils", ko: "아들"},
    {es: "le pays", ko: "나라"}, {es: "la ville", ko: "도시"}, {es: "l'ami / l'amie", ko: "친구"}
  ],
  quiz: [
    {q: "처음 만난 나이 많은 호텔 지배인에게 이름을 물을 때 가장 알맞은 표현은?", opts: ["Tu t'appelles comment ?", "Comment vous appelez-vous ?", "Ça va, mec ?", "T'es qui, toi ?"], a: 1, ex: "어른·공식 상황에서는 vous 형태가 정중해요."},
    {q: "“Tu viens d'où ?”에 대한 알맞은 대답은?", opts: ["J'ai trente ans.", "Je m'appelle Jun.", "Je viens de Corée.", "Je suis professeur."], a: 2, ex: "출신을 물었으니 “Je viens de + 나라”로 답해요."},
    {q: "여성인 내가 “반가워요”를 글로 쓸 때?", opts: ["Enchanté.", "Enchantés.", "Enchantées.", "Enchantée."], a: 3, ex: "여성 화자는 -e를 붙인 Enchantée를 써요. 발음은 같아요."},
    {q: "“Qu'est-ce que tu fais dans la vie ?”는 무엇을 묻는 질문일까요?", opts: ["직업", "나이", "취미", "주소"], a: 0, ex: "직역하면 “인생에서 뭘 해?”, 즉 직업을 묻는 표현이에요."},
    {q: "“J'ai 28 ans.”의 뜻은?", opts: ["28일에 떠나요.", "저는 28살이에요.", "28년째 일해요.", "형제가 28명이에요."], a: 1, ex: "프랑스어는 나이를 avoir(가지다) 동사로 말해요."}
  ],
  poll: {q: "여행지에서 처음 만난 사람과 대화를 시작할 때 가장 먼저 꺼내는 주제는?", opts: ["🌍 어디서 왔는지", "🗺️ 여행 코스", "🍽️ 맛집 정보", "💼 하는 일", "⚽ 스포츠·취미"]},
  write: {prompt: "나를 소개하는 문장을 써 보세요. 이름·출신·직업 중 두 가지 이상을 넣어 보세요.", pattern: "Je m'appelle ___ et je viens de ___.", hint: "직업은 관사 없이 “Je suis + 직업”으로 붙여요: Je suis infirmière.", example: "Je m'appelle Jiho et je viens de Busan. Je suis infirmière."},
  dialog: {title: "유스호스텔 주방에서 첫 만남", lines: [
    {who: "npc", es: "Salut ! Moi, c'est Julien. Et toi, tu t'appelles comment ?", ko: "안녕! 난 쥘리앵이야. 너는 이름이 뭐야?"},
    {who: "me", opts: [
      {es: "J'ai vingt-cinq ans.", ko: "나는 25살이야.", ok: false, why: "이름을 물었는데 나이로 답했어요."},
      {es: "Je m'appelle Sora. Enchantée !", ko: "난 소라야. 반가워!", ok: true},
      {es: "Au revoir, Julien !", ko: "잘 가, 쥘리앵!", ok: false, why: "만나자마자 작별 인사는 어색해요."}
    ]},
    {who: "npc", es: "Enchanté ! Tu viens d'où ?", ko: "나도 반가워! 어디서 왔어?"},
    {who: "me", opts: [
      {es: "Je viens de Corée du Sud. Et toi ?", ko: "한국에서 왔어. 너는?", ok: true},
      {es: "Ça va très bien, merci.", ko: "아주 잘 지내, 고마워.", ok: false, why: "안부가 아니라 출신을 물었어요."}
    ]},
    {who: "npc", es: "Moi, je suis de Lyon. Et qu'est-ce que tu fais dans la vie ?", ko: "나는 리옹 출신이야. 너는 무슨 일 해?"},
    {who: "me", opts: [
      {es: "J'habite à Lyon avec ma famille.", ko: "가족이랑 리옹에 살아.", ok: false, why: "리옹은 쥘리앵의 고향이지 내 이야기가 아니에요."},
      {es: "J'aime le fromage.", ko: "나는 치즈를 좋아해.", ok: false, why: "직업 질문에 음식 취향으로 답했어요."},
      {es: "Je suis graphiste. Et toi ?", ko: "그래픽 디자이너야. 너는?", ok: true}
    ]},
    {who: "npc", es: "Je suis prof de musique. Bon, je vais dîner. À plus !", ko: "나는 음악 선생님이야. 자, 저녁 먹으러 갈게. 나중에 봐!"},
    {who: "me", opts: [
      {es: "À plus, Julien ! Bon appétit !", ko: "나중에 봐, 쥘리앵! 맛있게 먹어!", ok: true},
      {es: "Bonjour, Julien !", ko: "안녕하세요, 쥘리앵!", ok: false, why: "헤어지는 상황에는 작별 인사가 맞아요."}
    ]}
  ]}
});

/* ───────── 20. 관심사 ───────── */
window.VAMOS.chapters.push({
  id: "interests", part: "social", no: 20, emoji: "🎨",
  ko: "관심사", es: "Centres d'intérêt", en: "Interests",
  scene: "파리의 언어교환 모임(échange linguistique)에 참석했습니다. 취미·음악·영화·책 이야기를 나누며 공통 관심사를 찾아보세요.",
  goals: ["aimer·adorer로 좋아하는 것·싫어하는 것 말하기", "여가 시간에 하는 일 묻고 답하기", "음악·영화·책 취향 표현하기"],
  phrases: [
    {es: "Qu'est-ce que tu aimes faire pendant ton temps libre ?", ko: "여가 시간에 뭐 하는 걸 좋아해?", pr: "께스끄 뛰 엠 페르 빵당 똥 땅 리브르", mk: "qa", ans: {es: "J'aime lire et faire de la randonnée.", ko: "책 읽기랑 하이킹을 좋아해."}},
    {es: "J'adore la chanson française.", ko: "프랑스 샹송을 정말 좋아해.", pr: "쟈도르 라 샹쏭 프랑쎄즈"},
    {es: "Je n'aime pas trop ça.", ko: "그건 별로 안 좋아해.", pr: "쥬 넴 빠 뜨로 싸", mk: "short"},
    {es: "Tu écoutes quel genre de musique ?", ko: "어떤 장르의 음악 들어?", pr: "뛰 에꾸뜨 껠 쟝르 드 뮈지끄", mk: "listen"},
    {es: "Tu joues d'un instrument ?", ko: "악기 연주해?", pr: "뛰 쥬 댕 냉스뜨뤼망", mk: "qa", ans: {es: "Oui, je joue un peu de la guitare.", ko: "응, 기타를 조금 쳐."}},
    {es: "Tu as vu des films français ?", ko: "프랑스 영화 본 적 있어?", pr: "뛰 아 뷔 데 필름 프랑쎄"},
    {es: "C'est qui, ton écrivain préféré ?", ko: "좋아하는 작가가 누구야?", pr: "쎄 끼, 또 네크리뱅 프레페레"},
    {es: "Moi aussi.", ko: "나도 그래. (긍정에 동의)", pr: "무아 오씨", mk: "short"},
    {es: "Moi non plus.", ko: "나도 아니야. (부정에 동의)", pr: "무아 농 쁠뤼", mk: "short"},
    {es: "Guichet", ko: "매표소, 창구", pr: "기셰", mk: "look"},
    {es: "VOST (version originale sous-titrée)", ko: "원어 상영, 자막 있음", pr: "베오에스떼 (베르지옹 오리지날 쑤띠뜨레)", mk: "look"},
    {es: "Ça te dit d'aller à un concert ?", ko: "콘서트 갈래?", pr: "싸 뜨 디 달레 아 앵 꽁쎄르"}
  ],
  tips: [
    {mk: "lang", ko: "“~를 좋아해”라고 일반적인 대상을 말할 때는 꼭 정관사를 붙여요: J'aime le cinéma, J'aime les chats. 한국어처럼 “J'aime cinéma”라고 하면 틀려요. 활동을 좋아할 때는 동사원형을 그대로: J'aime danser."},
    {mk: "culture", ko: "프랑스 영화관에서는 외국 영화를 더빙(VF, version française)으로도, 원어+자막(VOST)으로도 상영해요. 파리는 VOST 상영이 많으니 상영표의 표시를 확인하세요. 프랑스는 영화를 “제7의 예술”이라 부를 만큼 영화 사랑이 대단해요."},
    {mk: "lang", ko: "맞장구 표현이 헷갈리기 쉬워요. 상대가 “좋아해”라고 하면 Moi aussi, “안 좋아해”라고 하면 Moi non plus로 답합니다. 상대와 반대로 “나는 좋아해”라고 하려면 Moi, si !예요."}
  ],
  vocab: [
    {es: "le temps libre", ko: "여가 시간"}, {es: "le loisir", ko: "여가 활동, 취미"}, {es: "la musique", ko: "음악"},
    {es: "le cinéma", ko: "영화관, 영화(예술)"}, {es: "le film", ko: "영화 한 편"}, {es: "le livre", ko: "책"},
    {es: "le roman", ko: "소설"}, {es: "le concert", ko: "콘서트"}, {es: "la guitare", ko: "기타"},
    {es: "le théâtre", ko: "연극, 극장"}, {es: "la photo", ko: "사진"}, {es: "le bénévolat", ko: "자원봉사"}
  ],
  quiz: [
    {q: "“나는 영화를 좋아해”를 바르게 쓴 것은?", opts: ["J'aime films.", "J'aime les films.", "Je aime les films.", "J'aime de films."], a: 1, ex: "일반적인 대상에는 정관사 les를 붙이고, je는 모음 앞에서 j'가 돼요."},
    {q: "친구: “Je n'aime pas le foot.” — “나도 안 좋아해”라고 맞장구치려면?", opts: ["Moi aussi.", "Moi, si !", "Moi non plus.", "J'adore."], a: 2, ex: "부정문에 동의할 때는 non plus를 써요."},
    {q: "영화관에서 “VOST”가 의미하는 것은?", opts: ["매진", "할인 상영", "3D 상영", "원어+자막 상영"], a: 3, ex: "version originale sous-titrée의 약자예요."},
    {q: "“Tu joues d'un instrument ?”에 알맞은 대답은?", opts: ["Oui, je joue du piano.", "Oui, je joue au tennis.", "Oui, je lis des romans.", "Oui, je vais au cinéma."], a: 0, ex: "악기는 jouer de, 운동 경기는 jouer à를 써요."},
    {q: "“J'adore”의 뉘앙스로 가장 알맞은 것은?", opts: ["조금 좋아한다", "정말 좋아한다", "싫어한다", "관심 없다"], a: 1, ex: "adorer는 aimer보다 강한 “아주 좋아하다”예요."}
  ],
  poll: {q: "프랑스 여행에서 가장 체험해 보고 싶은 문화 활동은?", opts: ["🎭 오페라·발레 공연", "🎷 재즈 클럽", "🎬 동네 영화관", "🖼️ 미술관 투어", "📚 센강 변 헌책방 구경", "🤝 자원봉사"]},
  write: {prompt: "좋아하는 것과 좋아하지 않는 것을 하나씩 써 보세요.", pattern: "J'aime ___, mais je n'aime pas ___.", hint: "명사 앞엔 정관사(le, la, les), 활동은 동사원형: J'aime danser.", example: "J'aime le cinéma coréen, mais je n'aime pas les films d'horreur."},
  dialog: {title: "언어교환 모임에서 취미 이야기", lines: [
    {who: "npc", es: "Et toi, qu'est-ce que tu aimes faire pendant ton temps libre ?", ko: "너는 여가 시간에 뭐 하는 걸 좋아해?"},
    {who: "me", opts: [
      {es: "J'aime beaucoup la photo.", ko: "사진 찍는 걸 아주 좋아해.", ok: true},
      {es: "Je travaille dans une banque.", ko: "은행에서 일해.", ok: false, why: "취미가 아니라 직업을 말했어요."},
      {es: "J'aime beaucoup photo.", ko: "(문법 오류)", ok: false, why: "좋아하는 대상 앞에는 정관사 la가 필요해요."}
    ]},
    {who: "npc", es: "Génial ! Moi aussi. Et tu écoutes quelle musique ?", ko: "좋다! 나도야. 음악은 뭐 들어?"},
    {who: "me", opts: [
      {es: "Je regarde des films d'action.", ko: "액션 영화를 봐.", ok: false, why: "음악 질문에 영화로 답했어요."},
      {es: "J'écoute de la K-pop et un peu de rap français.", ko: "K팝이랑 프랑스 랩을 조금 들어.", ok: true}
    ]},
    {who: "npc", es: "Du rap ? Moi, je n'aime pas du tout, franchement.", ko: "랩? 솔직히 난 전혀 안 좋아해."},
    {who: "me", opts: [
      {es: "Moi non plus. C'est une blague !", ko: "나도 안 좋아해. 농담이야!", ok: false, why: "방금 랩을 듣는다고 했으니 앞뒤가 안 맞아요."},
      {es: "Moi non plus, je n'aime pas la photo.", ko: "나도 사진 안 좋아해.", ok: false, why: "대화 주제와 맞지 않고 앞의 말과도 모순이에요."},
      {es: "Moi, si ! J'adore, surtout pour danser.", ko: "난 좋아해! 특히 춤출 때 정말 좋아.", ok: true}
    ]},
    {who: "npc", es: "D'accord, d'accord. Dis, samedi, il y a un concert de jazz. Ça te dit ?", ko: "알았어. 근데 토요일에 재즈 공연 있는데 갈래?"},
    {who: "me", opts: [
      {es: "Oui, avec plaisir ! C'est où ?", ko: "응, 좋아! 어디서 해?", ok: true},
      {es: "Oui, je joue du jazz.", ko: "응, 나는 재즈를 연주해.", ok: false, why: "초대에 대한 답이 아니에요."}
    ]}
  ]}
});

/* ───────── 21. 감정과 의견 ───────── */
window.VAMOS.chapters.push({
  id: "feelings", part: "social", no: 21, emoji: "😊",
  ko: "감정과 의견", es: "Sentiments et opinions", en: "Feelings & Opinions",
  widget: "feelings",
  scene: "하루 종일 베르사유 궁전과 정원을 걸어 다닌 뒤, 함께 투어한 사람들과 카페에서 오늘 기분과 감상을 나눕니다. 감정과 의견을 정확하게 표현해 보세요.",
  goals: ["être + 형용사로 지금 기분 말하기", "avoir 표현(배고픔·추위·졸림 등) 쓰기", "의견을 묻고 동의·반대하기"],
  phrases: [
    {es: "Comment tu te sens ?", ko: "기분 어때? / 몸은 좀 어때?", pr: "꼬망 뛰 뜨 쌍", mk: "qa", ans: {es: "Un peu fatigué, mais content.", ko: "조금 피곤하지만 기분은 좋아."}},
    {es: "Je suis très heureux / heureuse.", ko: "정말 행복해. (남/여)", pr: "쥬 쒸 뜨레 죄뢰 / 죄뢰즈"},
    {es: "Je suis fatigué / fatiguée.", ko: "피곤해. (남/여)", pr: "쥬 쒸 파띠게"},
    {es: "J'ai faim.", ko: "배고파.", pr: "졔 팽", mk: "short"},
    {es: "J'ai froid. / J'ai chaud.", ko: "추워. / 더워.", pr: "졔 프루아 / 졔 쇼"},
    {es: "Je suis un peu inquiet / inquiète.", ko: "조금 걱정돼. (남/여)", pr: "쥬 쒸 앵 뾔 앵끼에 / 앵끼에뜨"},
    {es: "Tu as trouvé ça comment ?", ko: "어땠어? (감상 묻기)", pr: "뛰 아 뜨루베 싸 꼬망", mk: "qa", ans: {es: "J'ai trouvé ça incroyable !", ko: "정말 대단했어!"}},
    {es: "Je pense que tu as raison.", ko: "네 말이 맞는 것 같아.", pr: "쥬 빵스 끄 뛰 아 레종"},
    {es: "Je ne suis pas d'accord.", ko: "동의하지 않아.", pr: "쥬 느 쒸 빠 다꼬르", mk: "listen"},
    {es: "Dommage !", ko: "아쉽다! / 안됐다!", pr: "도마쥬", mk: "short"},
    {es: "Génial !", ko: "멋져! / 끝내준다!", pr: "제니알", mk: "short"},
    {es: "Ça m'est égal.", ko: "난 상관없어.", pr: "싸 메 떼갈", mk: "listen"}
  ],
  tips: [
    {mk: "lang", ko: "지금의 기분·상태는 être + 형용사로 말해요(Je suis triste). 반면 배고픔·목마름·추위·더위·졸림·무서움은 avoir + 명사로 표현합니다: J'ai faim, J'ai soif, J'ai sommeil(졸려), J'ai peur(무서워). “Je suis chaud”라고 하면 “의욕이 넘친다”는 엉뚱한 뜻이 되니 더울 땐 꼭 J'ai chaud!"},
    {mk: "lang", ko: "형용사는 말하는 사람의 성별에 맞춰요. fatigué/fatiguée는 철자만 다르고 발음이 같지만, heureux/heureuse, inquiet/inquiète처럼 발음까지 달라지는 것도 있어요. calme, triste처럼 -e로 끝나는 말은 그대로 씁니다."},
    {mk: "culture", ko: "프랑스 사람들은 토론을 즐기고 반대 의견도 솔직하게 말하는 편이에요. 투덜거리기(râler)가 “국민 스포츠”라는 농담이 있을 정도죠. 반대할 땐 “Je ne suis pas tout à fait d'accord…”(완전히 동의하진 않아…)로 부드럽게 시작해 보세요."}
  ],
  vocab: [
    {es: "la joie", ko: "기쁨"}, {es: "la tristesse", ko: "슬픔"}, {es: "la peur", ko: "두려움"},
    {es: "le sommeil", ko: "졸음, 잠"}, {es: "la soif", ko: "목마름"}, {es: "la faim", ko: "배고픔"},
    {es: "l'avis (m.)", ko: "의견"}, {es: "le problème", ko: "문제"}, {es: "l'environnement (m.)", ko: "환경"},
    {es: "la surprise", ko: "놀람"}, {es: "le stress", ko: "스트레스"}
  ],
  quiz: [
    {q: "“나 졸려”를 프랑스어로?", opts: ["Je suis sommeil.", "Je fais sommeil.", "J'ai sommeil.", "J'ai dormir."], a: 2, ex: "졸림은 avoir + sommeil로 표현해요."},
    {q: "여성 화자가 “나 피곤해”를 글로 쓸 때?", opts: ["Je suis fatiguée.", "J'ai fatiguée.", "Je suis fatigués.", "Je fais fatigue."], a: 0, ex: "지금 상태는 être, 여성은 -e를 붙여요."},
    {q: "“Je ne suis pas d'accord.”의 뜻은?", opts: ["잘 모르겠어.", "상관없어.", "정말 좋아.", "동의하지 않아."], a: 3, ex: "être d'accord = 동의하다."},
    {q: "친구가 기차를 놓쳤다고 할 때 알맞은 반응은?", opts: ["Génial !", "Dommage !", "Super !", "J'adore."], a: 1, ex: "안타까운 소식에는 Dommage ! (아쉽다!)"},
    {q: "“Ça m'est égal.”은 어떤 상황에서 쓸까요?", opts: ["선택이 상관없을 때", "깜짝 놀랐을 때", "화가 났을 때", "감사할 때"], a: 0, ex: "“어느 쪽이든 나에겐 같아”라는 뜻이에요."}
  ],
  poll: {q: "지금 이 순간, 여러분의 기분은?", opts: ["😄 Heureux / Heureuse (행복)", "😌 Calme (편안)", "😴 Fatigué(e) (피곤)", "🤩 Enthousiaste (설렘)", "😰 Stressé(e) (긴장)", "🤔 Perdu(e) (헷갈림)"]},
  write: {prompt: "오늘 기분과 그 이유를 한 문장으로 써 보세요.", pattern: "Aujourd'hui, je suis ___ parce que ___.", hint: "parce que(왜냐하면) 뒤에는 완전한 문장을 써요. 모음 앞에선 parce qu'.", example: "Aujourd'hui, je suis contente parce que c'est vendredi."},
  dialog: {title: "투어 후 카페에서 감상 나누기", lines: [
    {who: "npc", es: "Ouf, quelle journée ! Comment tu te sens ?", ko: "휴, 대단한 하루였어! 기분 어때?"},
    {who: "me", opts: [
      {es: "J'ai fatigué.", ko: "(문법 오류)", ok: false, why: "피곤한 상태는 avoir가 아니라 être로 말해요: Je suis fatigué(e)."},
      {es: "Je suis fatigué, mais très content.", ko: "피곤하지만 아주 기분 좋아.", ok: true}
    ]},
    {who: "npc", es: "Moi aussi. Tu as trouvé le château comment ?", ko: "나도. 궁전은 어땠어?"},
    {who: "me", opts: [
      {es: "J'ai faim.", ko: "배고파.", ok: false, why: "감상을 물었는데 상태만 말했어요."},
      {es: "Je ne suis pas d'accord.", ko: "동의하지 않아.", ok: false, why: "상대가 의견을 말한 게 아니라 질문했어요."},
      {es: "Je l'ai trouvé magnifique !", ko: "정말 멋졌어!", ok: true}
    ]},
    {who: "npc", es: "Oui, mais pour moi, les jardins étaient un peu ennuyeux.", ko: "응, 근데 나한텐 정원이 좀 지루했어."},
    {who: "me", opts: [
      {es: "Je ne suis pas d'accord. Moi, j'ai adoré les jardins.", ko: "난 생각이 달라. 난 정원이 정말 좋았어.", ok: true},
      {es: "Génial ! C'est ennuyeux.", ko: "멋져! 지루해.", ok: false, why: "감탄과 내용이 서로 맞지 않아요."}
    ]},
    {who: "npc", es: "Bon, chacun son avis. On commande quelque chose ? J'ai très soif.", ko: "뭐, 각자 생각이 있지. 뭐 시킬까? 너무 목말라."},
    {who: "me", opts: [
      {es: "Ça m'est égal, tu es fatigant.", ko: "상관없어, 너 피곤한 사람이야.", ok: false, why: "상대를 깎아내리는 무례한 말이에요."},
      {es: "Oui, moi aussi, j'ai soif. Deux citronnades !", ko: "응, 나도 목말라. 레모네이드 두 잔!", ok: true}
    ]}
  ]}
});

/* ───────── 22. 외출·약속 ───────── */
window.VAMOS.chapters.push({
  id: "goingout", part: "social", no: 22, emoji: "🌃",
  ko: "외출·약속", es: "Sortir", en: "Going Out",
  scene: "리옹에서 사귄 현지 친구가 오늘 밤 함께 나가자고 합니다. 갈 곳을 정하고, 초대에 응하거나 거절하고, 만날 시간과 장소를 약속해 보세요.",
  goals: ["오늘 밤 갈 만한 곳 묻기", "초대하고, 수락·거절하기", "만날 시간과 장소 정하기"],
  phrases: [
    {es: "Qu'est-ce qu'on peut faire ce soir ?", ko: "오늘 밤 뭐 할 수 있을까?", pr: "께스꽁 뾔 페르 쓰 쑤아르"},
    {es: "Où est-ce qu'on peut boire un verre ?", ko: "한잔하러 어디 갈 수 있어?", pr: "우 에스꽁 뾔 부아르 앵 베르"},
    {es: "Ça te dit de sortir ce soir ?", ko: "오늘 밤 나갈래?", pr: "싸 뜨 디 드 쏘르띠르 쓰 쑤아르", mk: "qa", ans: {es: "Carrément ! À quelle heure ?", ko: "완전 좋지! 몇 시에?"}},
    {es: "Avec plaisir !", ko: "좋아! (초대 수락)", pr: "아베끄 쁠레지르", mk: "short"},
    {es: "Désolé, je ne peux pas.", ko: "미안, 못 가.", pr: "데졸레, 쥬 느 뾔 빠", mk: "short"},
    {es: "On se retrouve à neuf heures ?", ko: "9시에 만날까?", pr: "옹 쓰 르뜨루브 아 뇌 뵈르", mk: "qa", ans: {es: "Plutôt à dix heures, ça te va ?", ko: "10시가 더 좋은데, 괜찮아?"}},
    {es: "On se retrouve où ?", ko: "어디서 만날까?", pr: "옹 쓰 르뜨루브 우"},
    {es: "Rendez-vous à la sortie du métro.", ko: "지하철 출구에서 만나.", pr: "랑데부 아 라 쏘르띠 뒤 메트로"},
    {es: "Je vais être un peu en retard.", ko: "나 조금 늦을 거야.", pr: "쥬 베 제뜨르 앵 뾔 앙 르따르"},
    {es: "Entrée libre", ko: "무료 입장, 자유 입장", pr: "앙뜨레 리브르", mk: "look"},
    {es: "Tu as des projets pour le week-end ?", ko: "주말에 계획 있어?", pr: "뛰 아 데 프로졔 뿌르 르 위껜드", mk: "listen"},
    {es: "C'est moi qui t'invite.", ko: "내가 살게.", pr: "쎄 무아 끼 땡비뜨", mk: "listen"}
  ],
  tips: [
    {mk: "culture", ko: "프랑스에는 저녁 식사 전 18~20시쯤 친구들과 가볍게 한잔하며 안주를 곁들이는 아페로(l'apéro) 문화가 있어요. 저녁 식사는 보통 20시 전후이고, 바는 늦게까지 붐벼요. 약속 시간을 정할 때 이 리듬을 기억하세요."},
    {mk: "lang", ko: "“만나다”는 se retrouver를 아주 자주 써요. On se retrouve où ? = 어디서 만날까?, On se retrouve à huit heures. = 8시에 만나자. “Tu veux sortir avec moi ?”는 “나랑 사귈래?”로 들릴 수 있으니 친구에겐 “Ça te dit de sortir ?”가 안전해요."},
    {mk: "culture", ko: "“C'est moi qui t'invite”는 “내가 낼게”라는 뜻이에요. 친구끼리는 돌아가며 한 잔씩 사거나(payer une tournée) 계산을 나누는 것(on partage)도 자연스러워요."}
  ],
  vocab: [
    {es: "le bar", ko: "바"}, {es: "la boîte de nuit", ko: "클럽, 나이트"}, {es: "le concert", ko: "콘서트"},
    {es: "la fête", ko: "파티, 축제"}, {es: "l'entrée (f.)", ko: "입장; 입구"}, {es: "le rendez-vous", ko: "약속, 데이트"},
    {es: "le projet", ko: "계획"}, {es: "la soirée", ko: "저녁 시간; 파티"}, {es: "le week-end", ko: "주말"},
    {es: "l'invitation (f.)", ko: "초대"}, {es: "la file d'attente", ko: "대기 줄"}
  ],
  quiz: [
    {q: "“9시에 만날까?”를 프랑스어로?", opts: ["On se retrouve à neuf heures ?", "On est à neuf heures ?", "On a neuf heures ?", "On va neuf heures ?"], a: 0, ex: "se retrouver = (약속하고) 만나다."},
    {q: "초대를 정중하게 거절하는 표현은?", opts: ["Avec plaisir !", "C'est moi qui t'invite.", "Désolé, je ne peux pas.", "Carrément !"], a: 2, ex: "Désolé(미안해) + je ne peux pas(할 수 없어)."},
    {q: "“Entrée libre” 표지판의 뜻은?", opts: ["출입 금지", "입구 없음", "자유석", "무료(자유) 입장"], a: 3, ex: "libre는 “자유로운, 무료의”라는 뜻이에요."},
    {q: "친구가 “C'est moi qui t'invite”라고 했다면?", opts: ["나를 파티에 초대했다", "자기가 계산하겠다는 뜻", "나를 기다리겠다", "늦는다는 뜻"], a: 1, ex: "inviter는 “한턱내다”의 의미로도 쓰여요."},
    {q: "“On se retrouve où ?”에 알맞은 대답은?", opts: ["À dix heures.", "Oui, ça me plaît.", "Devant l'opéra.", "Désolé."], a: 2, ex: "장소를 물었으니 장소로 답해요. devant = ~ 앞에서."}
  ],
  poll: {q: "프랑스 도시에서 보내고 싶은 밤은?", opts: ["🍷 와인 바 투어", "🎶 라이브 공연", "💃 클럽", "🌉 센강 야경 산책", "🎭 극장·카바레", "🛏️ 일찍 자기"]},
  write: {prompt: "친구를 초대하는 문장을 써 보세요. 활동과 시간을 넣어 보세요.", pattern: "Ça te dit de ___ ___ ?", hint: "활동: aller au cinéma, boire un verre / 시간: ce soir(오늘 밤), samedi(토요일에), demain(내일)", example: "Ça te dit d'aller à un concert samedi ?"},
  dialog: {title: "현지 친구와 오늘 밤 약속 잡기", lines: [
    {who: "npc", es: "Dis, tu as des projets pour ce soir ?", ko: "야, 오늘 밤 계획 있어?"},
    {who: "me", opts: [
      {es: "Non, rien. Pourquoi ?", ko: "아니, 없어. 왜?", ok: true},
      {es: "Désolé, il est neuf heures.", ko: "미안, 9시야.", ok: false, why: "질문과 상관없는 대답이에요."}
    ]},
    {who: "npc", es: "Il y a un concert de jazz dans le Vieux Lyon. Tu veux venir ?", ko: "구시가지(비유 리옹)에서 재즈 공연이 있어. 같이 갈래?"},
    {who: "me", opts: [
      {es: "Entrée libre.", ko: "무료 입장.", ok: false, why: "표지판 문구지, 초대에 대한 대답이 아니에요."},
      {es: "Avec plaisir ! Ça commence à quelle heure ?", ko: "좋아! 몇 시에 시작해?", ok: true},
      {es: "C'est moi qui t'invite au jazz.", ko: "재즈는 내가 살게.", ok: false, why: "초대받은 쪽이 갑자기 한턱낸다는 건 흐름에 맞지 않아요."}
    ]},
    {who: "npc", es: "À dix heures. On se retrouve à neuf heures et demie pour boire un verre avant ?", ko: "10시. 그 전에 한잔하게 9시 반에 만날까?"},
    {who: "me", opts: [
      {es: "D'accord, parfait. On se retrouve où ?", ko: "좋아, 완벽해. 어디서 만날까?", ok: true},
      {es: "Je ne suis pas d'accord avec le jazz.", ko: "재즈에 동의하지 않아.", ok: false, why: "약속 시간 제안에 맞지 않는 반응이에요."}
    ]},
    {who: "npc", es: "À la sortie du métro Vieux Lyon. Ne sois pas en retard !", ko: "비유 리옹 지하철역 출구에서. 늦지 마!"},
    {who: "me", opts: [
      {es: "À plus ! On se voit demain ?", ko: "나중에 봐! 내일 만날까?", ok: false, why: "방금 오늘 밤 약속을 잡았어요."},
      {es: "T'inquiète ! On se voit là-bas à neuf heures et demie.", ko: "걱정 마! 9시 반에 거기서 봐.", ok: true}
    ]}
  ]}
});

/* ───────── 23. 로맨스 ───────── */
window.VAMOS.chapters.push({
  id: "romance", part: "social", no: 23, emoji: "💌",
  ko: "로맨스", es: "Romance", en: "Romance",
  scene: "파리 몽마르트르 워킹 투어에서 마음이 잘 맞는 사람을 만났습니다. 예의 바르게 커피를 제안하고, 칭찬하고, 거절할 때도 상대를 존중하는 표현을 익혀 보세요.",
  goals: ["정중하게 커피·데이트 제안하기", "칭찬과 호감 표현하기", "부드럽게 거절하고 거절 받아들이기"],
  phrases: [
    {es: "Ça te dit de prendre un café ?", ko: "커피 한잔할래?", pr: "싸 뜨 디 드 프랑드르 앵 꺄페", mk: "qa", ans: {es: "Oui, avec plaisir.", ko: "응, 좋아."}},
    {es: "Je peux t'inviter à dîner ?", ko: "저녁 대접해도 될까?", pr: "쥬 뾔 땡비떼 아 디네"},
    {es: "Je t'aime bien.", ko: "너 좋은 사람 같아. (가벼운 호감)", pr: "쥬 뗌 비앵", mk: "short"},
    {es: "Tu as un très joli sourire.", ko: "미소가 정말 예뻐.", pr: "뛰 아 앵 뜨레 졸리 쑤리르"},
    {es: "Je passe un super moment avec toi.", ko: "너랑 있으니까 정말 즐거워.", pr: "쥬 빠스 앵 쒸뻬르 모망 아베끄 뚜아"},
    {es: "Tu me donnes ton numéro ?", ko: "번호 알려줄래?", pr: "뛰 므 돈 똥 뉘메로", mk: "qa", ans: {es: "Je préfère te suivre sur Instagram.", ko: "차라리 인스타 팔로우할게."}},
    {es: "Merci, mais je suis en couple.", ko: "고맙지만 애인이 있어요.", pr: "메르씨, 메 쥬 쒸 장 꾸쁠", mk: "listen"},
    {es: "Non merci, ça ne m'intéresse pas.", ko: "아니요, 괜찮아요. 관심 없어요.", pr: "농 메르씨, 싸 느 맹떼레스 빠", mk: "listen"},
    {es: "Je comprends, pas de souci.", ko: "이해해, 괜찮아.", pr: "쥬 꽁프랑, 빠 드 쑤씨"},
    {es: "Tu me manques.", ko: "보고 싶어.", pr: "뛰 므 망끄"},
    {es: "Je t'aime.", ko: "사랑해.", pr: "쥬 뗌", mk: "short"},
    {es: "mon chéri / ma chérie", ko: "자기야 (남성에게 / 여성에게)", pr: "몽 셰리 / 마 셰리", mk: "look"}
  ],
  tips: [
    {mk: "lang", ko: "“Je t'aime”는 연인 사이의 진지한 “사랑해”예요. 그런데 뒤에 bien을 붙인 “Je t'aime bien”은 오히려 약해져서 “너 괜찮은 사람이야, 마음에 들어” 정도의 호감이 돼요. 친구에게도 편하게 쓰는 말이에요."},
    {mk: "lang", ko: "“Tu me manques”(보고 싶어)는 구조가 거꾸로예요. 직역하면 “네가 나에게 부족하다”라서 그리운 대상(tu)이 주어가 됩니다. “Je te manque”라고 하면 “네가 나를 그리워한다”는 정반대 뜻이 돼요."},
    {mk: "culture", ko: "프랑스에서는 한국식 “고백” 절차 없이 자연스럽게 만나며 관계가 발전하는 경우가 많아요. 볼 인사(la bise)는 일상 인사일 뿐 연애 신호가 아니니 오해하지 마세요. 상대가 거절하면 깔끔하게 받아들이는 것이 기본 매너입니다."}
  ],
  vocab: [
    {es: "le rendez-vous", ko: "데이트, 만남"}, {es: "le couple", ko: "커플"}, {es: "le copain", ko: "남자친구"},
    {es: "la copine", ko: "여자친구"}, {es: "le bisou", ko: "뽀뽀"}, {es: "le câlin", ko: "포옹"},
    {es: "l'amour (m.)", ko: "사랑"}, {es: "le sourire", ko: "미소"}, {es: "le cœur", ko: "마음, 심장"},
    {es: "le mariage", ko: "결혼; 결혼식"}
  ],
  quiz: [
    {q: "“너랑 있으니까 즐거워”에 가장 가까운 표현은?", opts: ["Tu m'énerves.", "Je passe un super moment avec toi.", "Ça ne m'intéresse pas.", "Tu me manques."], a: 1, ex: "passer un bon moment = 즐거운 시간을 보내다."},
    {q: "“Tu me manques.”의 뜻은?", opts: ["보고 싶어.", "너를 잊었어.", "조금만 기다려.", "사랑해."], a: 0, ex: "manquer à = ~에게 그리운 존재다. 그리운 대상이 주어예요."},
    {q: "데이트 제안을 정중하게 거절하는 표현은?", opts: ["Avec plaisir !", "Je t'aime.", "Merci, mais je suis en couple.", "Tu me donnes ton numéro ?"], a: 2, ex: "감사 표현 + 이유로 부드럽게 거절해요."},
    {q: "“Je t'aime bien”의 뉘앙스로 알맞은 것은?", opts: ["열렬한 사랑 고백", "결혼하자는 말", "헤어지자는 말", "좋은 사람이라는 가벼운 호감"], a: 3, ex: "bien을 붙이면 사랑 고백이 아닌 가벼운 호감 표현이 돼요."},
    {q: "상대가 거절했을 때 매너 있는 반응은?", opts: ["Pourquoi pas ?", "Je comprends, pas de souci.", "Génial !", "Je t'aime."], a: 1, ex: "“이해해, 괜찮아”로 존중을 표현해요."}
  ],
  poll: {q: "여행지에서 새로운 사람과 친해지기 가장 좋은 장소는?", opts: ["☕ 카페 테라스", "🏨 호스텔 라운지", "🚶 워킹 투어", "🍷 와인 바", "🗣️ 언어교환 모임"]},
  write: {prompt: "여행에서 만난 친구에게 남길 다정한 메시지를 써 보세요.", pattern: "Je passe un super moment avec toi. ___", hint: "On se revoit demain ? / Tu me manques déjà. 등을 붙여 보세요.", example: "Je passe un super moment avec toi. On prend un café demain ?"},
  dialog: {title: "여행 친구에게 커피 제안하기", lines: [
    {who: "npc", es: "Bon, la visite guidée est finie. Ça passe vite !", ko: "자, 가이드 투어 끝났네. 정말 빠르다!"},
    {who: "me", opts: [
      {es: "Oui. Dis, ça te dit de prendre un café ?", ko: "응. 저기, 커피 한잔할래?", ok: true},
      {es: "Je t'aime, mon amour.", ko: "사랑해, 내 사랑.", ok: false, why: "방금 만난 사이에 너무 갑작스러워요."}
    ]},
    {who: "npc", es: "Avec plaisir ! Je connais un petit café très sympa ici à Montmartre.", ko: "좋아! 여기 몽마르트르에 정말 괜찮은 작은 카페를 알아."},
    {who: "me", opts: [
      {es: "Non merci, ça ne m'intéresse pas.", ko: "아니요, 관심 없어요.", ok: false, why: "내가 제안해 놓고 거절하는 셈이에요."},
      {es: "Parfait ! On y va.", ko: "완벽해! 가자.", ok: true}
    ]},
    {who: "npc", es: "Je t'aime bien, tu sais. J'ai passé une super journée.", ko: "너 정말 좋은 사람 같아. 오늘 너무 즐거웠어."},
    {who: "me", opts: [
      {es: "Tu m'énerves.", ko: "너 짜증 나.", ok: false, why: "호감 표현에 대한 무례한 반응이에요."},
      {es: "Désolé, je ne peux pas.", ko: "미안, 못 해.", ok: false, why: "칭찬에 대한 답이 아니에요."},
      {es: "Moi aussi. Tu me donnes ton numéro pour qu'on se revoie ?", ko: "나도. 다음에 또 보게 번호 줄래?", ok: true}
    ]},
    {who: "npc", es: "Bien sûr, note : zéro six, douze… Écris-moi !", ko: "물론이지, 적어: 06, 12… 연락해!"},
    {who: "me", opts: [
      {es: "Je t'écris ce soir ! À bientôt.", ko: "오늘 밤에 연락할게! 곧 보자.", ok: true},
      {es: "Merci, mais je suis en couple.", ko: "고맙지만 애인이 있어.", ok: false, why: "번호를 달라고 한 건 나였으니 앞뒤가 안 맞아요."}
    ]}
  ]}
});

/* ───────── 24. 종교와 문화 ───────── */
window.VAMOS.chapters.push({
  id: "beliefs", part: "social", no: 24, emoji: "⛪",
  ko: "종교와 문화", es: "Croyances et culture", en: "Beliefs & Culture",
  scene: "12월 초, 리옹의 “빛의 축제(Fête des Lumières)” 기간에 도착했습니다. 현지인과 종교·전통·문화 차이에 대해 서로 존중하며 이야기 나눠 보세요.",
  goals: ["종교·신념을 묻고 정중하게 답하기", "문화 차이와 관습에 대해 묻기", "축제·전통에 관심 표현하기"],
  phrases: [
    {es: "Tu es croyant ? / Tu es croyante ?", ko: "종교가 있어요? (남/여)", pr: "뛰 에 크루아양 / 크루아양뜨", mk: "qa", ans: {es: "Pas vraiment, mais je respecte toutes les croyances.", ko: "별로요, 하지만 모든 신념을 존중해요."}},
    {es: "Je suis bouddhiste / catholique / protestant.", ko: "저는 불교 / 가톨릭 / 개신교 신자예요.", pr: "쥬 쒸 부디스뜨 / 꺄똘리끄 / 프로떼스땅"},
    {es: "Je ne suis pas croyant.", ko: "종교가 없어요.", pr: "쥬 느 쒸 빠 크루아양"},
    {es: "C'est une tradition ?", ko: "이건 전통인가요?", pr: "쎄 뛴 뜨라디씨옹", mk: "short"},
    {es: "Je peux entrer dans l'église ?", ko: "성당에 들어가도 되나요?", pr: "쥬 뾔 앙뜨레 당 레글리즈"},
    {es: "On peut prendre des photos ?", ko: "사진 찍어도 되나요?", pr: "옹 뾔 프랑드르 데 포또", mk: "qa", ans: {es: "Oui, mais sans flash.", ko: "네, 하지만 플래시는 안 돼요."}},
    {es: "Silence, s'il vous plaît", ko: "정숙해 주세요", pr: "씰랑스, 씰 부 쁠레", mk: "look"},
    {es: "Merci de porter une tenue correcte", ko: "단정한 복장을 부탁드립니다", pr: "메르씨 드 뽀르떼 윈 뜨뉘 꼬렉뜨", mk: "look"},
    {es: "Désolé, je ne savais pas.", ko: "죄송해요, 몰랐어요.", pr: "데졸레, 쥬 느 싸베 빠", mk: "short"},
    {es: "Qu'est-ce qu'on fête aujourd'hui ?", ko: "오늘은 무슨 날이에요?", pr: "께스꽁 페뜨 오쥬르뒤", mk: "listen"},
    {es: "En Corée, on fête Chuseok.", ko: "한국에서는 추석을 기념해요.", pr: "앙 꼬레, 옹 페뜨 추석"}
  ],
  tips: [
    {mk: "culture", ko: "프랑스는 국가와 종교를 엄격히 분리하는 “라이시테(laïcité)” 원칙을 중시해요. 종교를 개인의 사적인 영역으로 여기는 편이라, 처음 만난 사람에게 다짜고짜 종교를 묻는 건 실례가 될 수 있어요. 축제나 전통 이야기로 대화를 여는 게 자연스러워요."},
    {mk: "culture", ko: "가톨릭 전통에서 온 공휴일이 많아요: 만성절(Toussaint, 11월 1일), 성모승천일(Assomption, 8월 15일), 크리스마스(Noël) 등. 이날은 상점이 문을 닫기도 해요. 리옹의 빛의 축제도 12월 8일 성모 마리아에게 감사하며 창가에 촛불을 밝히던 전통에서 시작됐어요."},
    {mk: "lang", ko: "가톨릭 성당은 l'église(대성당은 la cathédrale)인데, 프랑스에서 le temple은 주로 “개신교 교회”를 뜻해요. 불교 사원은 le temple bouddhiste처럼 구체적으로 말하는 게 좋아요."}
  ],
  vocab: [
    {es: "la religion", ko: "종교"}, {es: "l'église (f.)", ko: "성당, 교회"}, {es: "la cathédrale", ko: "대성당"},
    {es: "la messe", ko: "미사"}, {es: "le temple", ko: "개신교 교회; 사원"}, {es: "la coutume", ko: "관습"},
    {es: "la tradition", ko: "전통"}, {es: "la procession", ko: "종교 행렬"}, {es: "la fête", ko: "축제, 명절"},
    {es: "la croyance", ko: "신념, 믿음"}, {es: "la laïcité", ko: "정교분리"}
  ],
  quiz: [
    {q: "“Merci de porter une tenue correcte” 안내문의 뜻은?", opts: ["입장료 있음", "사진 촬영 금지", "단정한 복장 요청", "음식물 반입 금지"], a: 2, ex: "la tenue = 복장, correct(e) = 단정한, 알맞은."},
    {q: "모르고 실수했을 때 사과하는 표현은?", opts: ["Désolé, je ne savais pas.", "Ça m'est égal.", "Génial !", "Sans flash."], a: 0, ex: "“죄송해요, 몰랐어요.”"},
    {q: "“종교가 없어요”를 프랑스어로?", opts: ["Je n'ai pas d'église.", "Je suis catholique.", "Je ne suis pas fête.", "Je ne suis pas croyant."], a: 3, ex: "croyant(e) = 믿는, 신앙이 있는."},
    {q: "축제 기간 현지인에게 자연스럽게 물을 수 있는 말은?", opts: ["Tu es riche ?", "Qu'est-ce qu'on fête aujourd'hui ?", "Tu as quel âge ?", "Tu es marié ?"], a: 1, ex: "오늘 무엇을 기념하는지 묻는 열린 질문이에요."},
    {q: "프랑스에서 “le temple”이라고 하면 주로 무엇일까요?", opts: ["개신교 교회", "불교 사원", "고대 신전 유적", "이슬람 사원"], a: 0, ex: "프랑스에서 temple은 보통 개신교 교회를 가리켜요."}
  ],
  poll: {q: "프랑스 축제 중 가장 가 보고 싶은 것은?", opts: ["💡 리옹 빛의 축제", "🎄 스트라스부르 크리스마스 마켓", "🍋 망통 레몬 축제", "🎭 니스 카니발", "🎆 7월 14일 혁명기념일", "🎶 6월 21일 음악 축제"]},
  write: {prompt: "한국의 명절이나 전통 하나를 프랑스어로 소개해 보세요.", pattern: "En Corée, on fête ___. C'est une fête ___.", hint: "형용사: familiale(가족적인), traditionnelle(전통적인), importante(중요한)", example: "En Corée, on fête Seollal. C'est une fête très familiale."},
  dialog: {title: "빛의 축제에서 현지인과 대화", lines: [
    {who: "npc", es: "C'est la première fois que tu viens à la Fête des Lumières ?", ko: "빛의 축제에 온 건 처음이에요?"},
    {who: "me", opts: [
      {es: "Oui, c'est la première fois. Qu'est-ce qu'on fête, exactement ?", ko: "네, 처음이에요. 정확히 무엇을 기념하는 거예요?", ok: true},
      {es: "Oui, je suis la fête.", ko: "네, 제가 축제예요.", ok: false, why: "의미가 통하지 않는 문장이에요."}
    ]},
    {who: "npc", es: "À l'origine, c'est une fête religieuse : le 8 décembre, les Lyonnais mettent des bougies aux fenêtres. Chez toi, il y a une tradition comme ça ?", ko: "원래는 종교 축제예요. 12월 8일에 리옹 사람들은 창가에 촛불을 놓아요. 당신 나라에도 그런 전통이 있어요?"},
    {who: "me", opts: [
      {es: "On peut prendre des photos, sans flash.", ko: "사진은 찍을 수 있어요, 플래시 없이.", ok: false, why: "질문과 관계없는 대답이에요."},
      {es: "Un peu ! En Corée, on fête l'anniversaire de Bouddha avec des lanternes.", ko: "조금요! 한국에서는 연등으로 부처님 오신 날을 기념해요.", ok: true},
      {es: "Ton pays, ça m'est égal.", ko: "당신 나라는 관심 없어요.", ok: false, why: "무례한 표현이에요."}
    ]},
    {who: "npc", es: "C'est beau ! Tu es bouddhiste ?", ko: "정말 멋지네요! 불교 신자예요?"},
    {who: "me", opts: [
      {es: "Je ne suis pas croyante, mais j'aime les traditions.", ko: "종교는 없지만 전통을 좋아해요.", ok: true},
      {es: "Silence, s'il vous plaît.", ko: "조용히 해 주세요.", ok: false, why: "대화 상대에게 갑자기 정숙을 요구하는 건 어색해요."}
    ]},
    {who: "npc", es: "Demain, tu peux visiter la basilique de Fourvière. Mais pendant la messe, on reste silencieux.", ko: "내일 푸르비에르 대성당에 가 봐요. 단, 미사 중에는 조용히 해야 해요."},
    {who: "me", opts: [
      {es: "Merci du conseil, je m'en souviendrai !", ko: "조언 고마워요. 꼭 기억할게요!", ok: true},
      {es: "Je ne suis pas d'accord, je vais parler fort.", ko: "동의 안 해요, 크게 떠들 거예요.", ok: false, why: "현지 관습을 존중하지 않는 태도예요."}
    ]}
  ]}
});

/* ───────── 25. 스포츠 ───────── */
window.VAMOS.chapters.push({
  id: "sports", part: "social", no: 25, emoji: "⚽",
  ko: "스포츠", es: "Sports", en: "Sports",
  scene: "마르세유에서 축구 경기를 직관하기로 했습니다. 좋아하는 스포츠를 이야기하고, 경기장 표를 사고, 응원하며 점수를 물어보세요.",
  goals: ["좋아하는 스포츠 묻고 답하기 (jouer / faire / regarder)", "경기 표 구매하고 좌석 묻기", "응원 구호와 점수 표현하기"],
  phrases: [
    {es: "Tu aimes le foot ?", ko: "축구 좋아해?", pr: "뛰 엠 르 풋", mk: "qa", ans: {es: "J'adore ! Je suis supporter de l'OM.", ko: "정말 좋아해! 난 마르세유(OM) 팬이야."}},
    {es: "Tu fais quel sport ?", ko: "무슨 운동 해?", pr: "뛰 페 껠 스뽀르"},
    {es: "Je joue au tennis le week-end.", ko: "주말마다 테니스를 쳐.", pr: "쥬 쥬 오 떼니스 르 위껜드"},
    {es: "Tu es supporter de quelle équipe ?", ko: "어느 팀 팬이야?", pr: "뛰 에 쒸뽀르떼르 드 껠 레끼쁘", mk: "listen"},
    {es: "C'est combien, une place ?", ko: "표(좌석) 한 장에 얼마예요?", pr: "쎄 꽁비앵, 윈 쁠라스"},
    {es: "Qui joue ?", ko: "누가 경기해?", pr: "끼 쥬", mk: "qa", ans: {es: "L'OM contre le PSG.", ko: "마르세유 대 파리 생제르맹."}},
    {es: "Quel est le score ?", ko: "지금 점수가 어때?", pr: "껠 레 르 스꼬르", mk: "listen"},
    {es: "But !", ko: "골!", pr: "뷔뜨", mk: "short"},
    {es: "Allez, allez !", ko: "가자, 힘내!", pr: "알레, 알레", mk: "short"},
    {es: "C'est un partout.", ko: "1대1 동점이야.", pr: "쎄 땡 빠르뚜"},
    {es: "Billetterie", ko: "매표소", pr: "비예뜨리", mk: "look"},
    {es: "Quel match !", ko: "정말 끝내주는 경기다!", pr: "껠 마치"}
  ],
  tips: [
    {mk: "lang", ko: "종목에 따라 동사가 달라요. 구기 경기는 jouer à(Je joue au foot), 개인 운동은 faire de(Je fais du yoga, Je fais du vélo), 보는 것은 regarder(Je regarde le match)를 씁니다. à + le = au, de + le = du로 합쳐져요."},
    {mk: "culture", ko: "마르세유(OM)와 파리 생제르맹(PSG)의 경기는 “르 클라시크(Le Classique)”라 불리는 최대 라이벌전이에요. 경기장에서 상대 팀 유니폼을 입거나 라이벌 팀을 칭찬하는 건 피하세요. 여름(7월)에는 자전거 대회 투르 드 프랑스가 전국을 달궈요."},
    {mk: "lang", ko: "점수는 “2 à 1”(2대1)처럼 à로 말하고, 동점은 “un partout”(1대1), “deux partout”(2대2)라고 해요. 무승부는 le match nul이에요."}
  ],
  vocab: [
    {es: "le match", ko: "경기"}, {es: "l'équipe (f.)", ko: "팀"}, {es: "le joueur / la joueuse", ko: "선수"},
    {es: "le stade", ko: "경기장"}, {es: "la place", ko: "좌석, 입장권"}, {es: "le but", ko: "골"},
    {es: "l'arbitre (m.)", ko: "심판"}, {es: "les supporters (m.)", ko: "팬, 서포터"}, {es: "le match nul", ko: "무승부"},
    {es: "le ballon", ko: "공"}, {es: "le vélo", ko: "자전거"}
  ],
  quiz: [
    {q: "“나는 축구를 해”를 바르게 쓴 것은?", opts: ["Je fais au foot.", "Je joue au foot.", "Je regarde au foot.", "Je suis au foot."], a: 1, ex: "공을 쓰는 경기는 jouer à를 써요."},
    {q: "“Tu es supporter de quelle équipe ?”의 뜻은?", opts: ["어느 팀 팬이야?", "어느 팀이 이겼어?", "팀이 몇 개야?", "어느 경기장이야?"], a: 0, ex: "supporter de + 팀 = ~의 팬."},
    {q: "“C'est deux partout.”은?", opts: ["2대0으로 이기는 중", "2분 남았다", "두 팀이 떠났다", "2대2 동점"], a: 3, ex: "partout = 양쪽 모두. 동점을 뜻해요."},
    {q: "요가를 한다고 말할 때 알맞은 문장은?", opts: ["Je joue au yoga.", "Je touche le yoga.", "Je fais du yoga.", "Je regarde le yoga."], a: 2, ex: "개인 운동은 faire de를 써요."},
    {q: "“le match nul”의 뜻은?", opts: ["무승부", "연장전", "결승전", "몰수패"], a: 0, ex: "nul = 없는, 무효의. 승부가 나지 않은 경기예요."}
  ],
  poll: {q: "프랑스 여행 중 가장 직관하고 싶은 스포츠는?", opts: ["⚽ 축구 (리그 1)", "🚴 투르 드 프랑스", "🎾 롤랑가로스 테니스", "🏉 럭비", "🏎️ 르망 24시", "⛷️ 알프스 스키"]},
  write: {prompt: "내가 좋아하는 스포츠와 즐기는 방법(직접/관람)을 써 보세요.", pattern: "J'aime ___. Je joue / Je fais / Je regarde ___.", hint: "jouer au + 구기 / faire du + 운동 / regarder + 경기", example: "J'aime le baseball. Je regarde les matchs à la télé."},
  dialog: {title: "경기장 매표소와 관중석에서", lines: [
    {who: "npc", es: "Bonjour. Je vous écoute.", ko: "안녕하세요. 말씀하세요."},
    {who: "me", opts: [
      {es: "But, but, but !", ko: "골, 골, 골!", ok: false, why: "매표소에서 아직 경기 시작 전이에요."},
      {es: "Deux places pour le match de ce soir, s'il vous plaît.", ko: "오늘 밤 경기 표 두 장 주세요.", ok: true}
    ]},
    {who: "npc", es: "Il reste des places en tribune, à quarante euros chacune.", ko: "관중석 자리가 남았어요, 한 장에 40유로입니다."},
    {who: "me", opts: [
      {es: "D'accord, parfait. Je peux payer par carte ?", ko: "좋아요. 카드로 결제해도 되나요?", ok: true},
      {es: "Je joue au tennis.", ko: "저는 테니스를 쳐요.", ok: false, why: "표 구매 흐름에서 벗어났어요."},
      {es: "Vous êtes supporter de quelle équipe ?", ko: "어느 팀 팬이세요?", ok: false, why: "가격 안내에 대한 대답이 아니에요."}
    ]},
    {who: "npc", es: "(Au stade) Waouh ! Tu as vu ça ? Quel est le score ?", ko: "(경기장에서) 와! 방금 봤어? 점수가 어떻게 돼?"},
    {who: "me", opts: [
      {es: "Quarante euros chacune.", ko: "한 장에 40유로.", ok: false, why: "점수를 물었는데 가격을 말했어요."},
      {es: "C'est un partout.", ko: "1대1 동점이야.", ok: true}
    ]},
    {who: "npc", es: "BUUUT ! Deux à un ! Quel but !", ko: "골!! 2대1! 엄청난 골이다!"},
    {who: "me", opts: [
      {es: "Quel match ! Allez l'OM !", ko: "끝내주는 경기다! 가자 OM!", ok: true},
      {es: "Désolé, je ne savais pas.", ko: "죄송해요, 몰랐어요.", ok: false, why: "골 장면에 사과는 어울리지 않아요."}
    ]}
  ]}
});

/* ───────── 26. 아웃도어·날씨 ───────── */
window.VAMOS.chapters.push({
  id: "outdoors", part: "social", no: 26, emoji: "🏞️",
  ko: "아웃도어·날씨", es: "En plein air", en: "Outdoors",
  widget: "weather",
  scene: "프랑스 알프스 샤모니에서 몽블랑을 바라보며 트레킹을 앞두고 있어요. 산장 직원에게 코스와 날씨를 묻고, 해변·자연에서 필요한 표현까지 익혀 보세요.",
  goals: ["하이킹 코스·난이도·소요 시간 묻기", "날씨 묻고 답하기 (il fait / il y a / il pleut)", "해변·자연 안전 표지 읽기"],
  phrases: [
    {es: "Quel temps fait-il aujourd'hui ?", ko: "오늘 날씨 어때요?", pr: "껠 땅 페띨 오쥬르뒤", mk: "qa", ans: {es: "Il fait beau, mais demain, il va pleuvoir.", ko: "맑아요, 하지만 내일은 비가 올 거예요."}},
    {es: "Il fait chaud. / Il fait froid.", ko: "더워요. / 추워요.", pr: "일 페 쇼 / 일 페 프루아", mk: "short"},
    {es: "Il y a beaucoup de vent.", ko: "바람이 많이 불어요.", pr: "일 리 아 보꾸 드 방"},
    {es: "Il pleut. / Il neige.", ko: "비가 와요. / 눈이 와요.", pr: "일 쁠뢰 / 일 네쥬"},
    {es: "Le ciel est couvert.", ko: "하늘이 흐려요.", pr: "르 씨엘 에 꾸베르", mk: "listen"},
    {es: "Il faut combien de temps pour arriver au sommet ?", ko: "정상까지 얼마나 걸려요?", pr: "일 포 꽁비앵 드 땅 뿌르 아리베 오 쏘메", mk: "qa", ans: {es: "Environ quatre heures.", ko: "네 시간 정도요."}},
    {es: "Ce sentier est difficile ?", ko: "이 코스 어려워요?", pr: "쓰 쌍띠에 에 디피씰"},
    {es: "On a besoin d'un guide ?", ko: "가이드가 필요한가요?", pr: "오 나 브주앵 댕 기드"},
    {es: "On peut se baigner ici sans danger ?", ko: "여기서 수영해도 안전해요?", pr: "옹 뾔 쓰 베녜 이씨 쌍 당졔"},
    {es: "Baignade interdite", ko: "수영 금지", pr: "베냐드 앵떼르디뜨", mk: "look"},
    {es: "Danger – Courants forts", ko: "위험 – 강한 조류", pr: "당졔 – 꾸랑 포르", mk: "look"},
    {es: "Je me suis perdu.", ko: "길을 잃었어요.", pr: "쥬 므 쒸 뻬르뒤"}
  ],
  tips: [
    {mk: "lang", ko: "날씨는 세 가지 틀로 말해요. 기온·전반적 날씨는 il fait + 형용사(Il fait beau, Il fait chaud), 바람·안개·해는 il y a + 명사(Il y a du vent, Il y a du brouillard), 비·눈은 동사 그대로 Il pleut, Il neige. 주어 il은 “그”가 아니라 날씨용 비인칭 주어예요."},
    {mk: "culture", ko: "알프스는 한여름에도 날씨가 급변하고, 오후에 뇌우(orage)가 자주 생겨요. 그래서 현지 사람들은 아침 일찍 출발해 이른 오후에 내려오는 걸 기본으로 여겨요. 방풍·방수 재킷은 계절과 상관없이 챙기세요."},
    {mk: "culture", ko: "프랑스 해변의 감시 깃발을 기억하세요: 초록(수영 가능), 주황(주의), 빨강(수영 금지). 표지판의 “interdit(e)”는 언제나 “금지”를 뜻합니다. 니스 해변은 모래가 아니라 자갈이라 아쿠아슈즈가 있으면 편해요."}
  ],
  vocab: [
    {es: "le temps", ko: "날씨; 시간"}, {es: "le soleil", ko: "해"}, {es: "la pluie", ko: "비"},
    {es: "la neige", ko: "눈"}, {es: "le vent", ko: "바람"}, {es: "le brouillard", ko: "안개"},
    {es: "le sentier", ko: "오솔길, 트레일"}, {es: "la montagne", ko: "산"}, {es: "la plage", ko: "해변"},
    {es: "la carte", ko: "지도"}, {es: "l'orage (m.)", ko: "뇌우, 폭풍우"}, {es: "le refuge", ko: "산장"}
  ],
  quiz: [
    {q: "“바람이 많이 불어요”를 바르게 쓴 것은?", opts: ["Il est beaucoup de vent.", "Il fait beaucoup vent.", "Il y a beaucoup de vent.", "Il a beaucoup de vent."], a: 2, ex: "바람·안개 같은 명사는 il y a + 명사로 말해요."},
    {q: "해변 표지판 “Baignade interdite”의 뜻은?", opts: ["수영 금지", "샤워 시설", "구조대", "수영 가능"], a: 0, ex: "la baignade = 해수욕, interdit(e) = 금지된."},
    {q: "“Le ciel est couvert.”는 어떤 날씨?", opts: ["맑음", "눈", "더움", "흐림"], a: 3, ex: "couvert = 덮인. 구름이 하늘을 덮은 상태예요."},
    {q: "“정상까지 얼마나 걸려요?”", opts: ["Où est le sommet ?", "Il faut combien de temps pour arriver au sommet ?", "Le sommet est sûr ?", "Quel temps fait-il au sommet ?"], a: 1, ex: "Il faut combien de temps ? = 시간이 얼마나 필요해요(걸려요)?"},
    {q: "알프스 여름 산행을 아침 일찍 시작하는 가장 큰 이유는?", opts: ["오후에 뇌우(orage)가 잦아서", "오후엔 산장이 모두 문을 닫아서", "아침에만 케이블카가 무료라서", "오후 등산이 법으로 금지라서"], a: 0, ex: "산악 지대는 오후에 뇌우가 자주 생겨요."}
  ],
  poll: {q: "프랑스에서 가장 해 보고 싶은 아웃도어 활동은?", opts: ["🥾 알프스 트레킹", "🏖️ 코트다쥐르 해변", "🌋 오베르뉴 화산 하이킹", "🚣 베르동 협곡 카약", "⛷️ 알프스 스키", "🌻 프로방스 라벤더 들판 산책"]},
  write: {prompt: "오늘 여러분이 있는 곳의 날씨를 프랑스어로 써 보세요.", pattern: "Aujourd'hui, il fait ___ et il y a ___.", hint: "il fait beau / chaud / froid, il y a du vent / du soleil / des nuages(구름)", example: "Aujourd'hui, il fait froid et il y a du vent à Séoul."},
  dialog: {title: "알프스 산장에서 트레킹 정보 묻기", lines: [
    {who: "npc", es: "Bienvenue au refuge ! Je peux vous aider ?", ko: "산장에 오신 걸 환영해요! 도와드릴까요?"},
    {who: "me", opts: [
      {es: "Baignade interdite.", ko: "수영 금지.", ok: false, why: "표지판 문구일 뿐, 질문이 아니에요."},
      {es: "On voudrait monter au lac Blanc. Le sentier est difficile ?", ko: "락 블랑(하얀 호수)까지 올라가고 싶어요. 코스가 어려운가요?", ok: true}
    ]},
    {who: "npc", es: "C'est de difficulté moyenne. Il y a une bonne montée à la fin.", ko: "중간 난이도예요. 마지막에 오르막이 꽤 있어요."},
    {who: "me", opts: [
      {es: "Et il faut combien de temps pour arriver ?", ko: "도착까지 얼마나 걸려요?", ok: true},
      {es: "Il fait chaud en Corée.", ko: "한국은 더워요.", ok: false, why: "대화 흐름과 관계없는 말이에요."},
      {es: "Je me suis perdu.", ko: "길을 잃었어요.", ok: false, why: "아직 출발도 안 했어요."}
    ]},
    {who: "npc", es: "Environ trois heures pour la montée. Mais attention à la météo.", ko: "올라가는 데 세 시간 정도요. 하지만 날씨를 조심하세요."},
    {who: "me", opts: [
      {es: "Quel temps va-t-il faire cet après-midi ?", ko: "오늘 오후 날씨는 어떨까요?", ok: true},
      {es: "Trois heures, s'il vous plaît.", ko: "세 시간 주세요.", ok: false, why: "시간을 주문하는 표현은 맞지 않아요."}
    ]},
    {who: "npc", es: "Ce matin, il fait beau, mais cet après-midi, il va y avoir des orages.", ko: "오전엔 맑지만 오후엔 뇌우가 올 거예요."},
    {who: "me", opts: [
      {es: "Alors on part tôt et on prend un imperméable. Merci !", ko: "그럼 일찍 출발하고 우비를 챙길게요. 감사합니다!", ok: true},
      {es: "Parfait, on part à seize heures en tee-shirt.", ko: "좋아요, 오후 4시에 반팔로 출발할게요.", ok: false, why: "뇌우가 온다는 경고를 무시한 위험한 계획이에요."}
    ]}
  ]}
});
