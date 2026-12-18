/* !!!
 * oioeh.com/reading/ 지문 데이터 (총 60개 · 30일치 · 하루 2지문)
 * - 2026-12-18(KST) = 1일차. 매일 00:00 KST에 2개 지문 공개.
 * - text 안의 {{단어}}는 어휘 문제의 밑줄 표시, _____는 빈칸 추론 문제의 빈칸.
 * - 각 지문: title, titleKo, topic, level, text, translation, vocab(6~8),
 *   grammar(2~3), questions(3: main / detail / vocab|blank).
 * build: tmp/build_reading.py (parts: tmp/reading_parts/part01..12.js)
 */
window.READING_PASSAGES = [
  {
    "id": 1,
    "day": 1,
    "slot": 1,
    "topic": "과학",
    "level": "A2",
    "title": "Why Do We Yawn?",
    "titleKo": "우리는 왜 하품을 할까?",
    "text": "Have you ever noticed that when one person yawns, others around them often yawn too? Yawning is something almost all animals with backbones do, including humans, monkeys, and even dogs. For a long time, scientists believed that yawning helped people take in more oxygen when they were tired. However, new studies show that this idea may not be true.\n\nSo why do we yawn? One popular theory says that yawning helps cool the brain. When we yawn, we open our mouths wide and take a deep breath. This brings cool air into the body and helps the brain stay at the right temperature. That is why we often yawn when we are sleepy or bored.\n\nAnother interesting fact is that yawning is {{contagious}}. Seeing or even hearing someone yawn can make us yawn, too. Scientists think this shows that people who yawn together may feel closer to each other.",
    "translation": "한 사람이 하품을 하면 주위의 다른 사람들도 자주 하품하는 것을 본 적이 있나요? 하품은 인간, 원숭이, 심지어 개까지 척추가 있는 거의 모든 동물이 하는 행동입니다. 오랫동안 과학자들은 하품이 피곤할 때 사람들이 산소를 더 많이 들이마시도록 돕는다고 믿었습니다. 그러나 새로운 연구들은 이 생각이 사실이 아닐 수도 있다는 것을 보여 줍니다.\n\n그렇다면 우리는 왜 하품을 할까요? 한 유력한 가설은 하품이 뇌를 식히는 데 도움이 된다고 말합니다. 우리가 하품을 할 때, 우리는 입을 크게 벌리고 깊게 숨을 들이마십니다. 이것은 몸 안으로 시원한 공기를 들여보내 뇌가 적정 온도를 유지하도록 돕습니다. 그래서 우리는 졸리거나 지루할 때 자주 하품을 하는 것입니다.\n\n또 다른 흥미로운 사실은 하품이 전염된다는 것입니다. 누군가 하품하는 것을 보거나 심지어 듣기만 해도 우리도 하품을 하게 됩니다. 과학자들은 이것이 함께 하품하는 사람들이 서로 더 가깝게 느낄 수 있다는 것을 보여 준다고 생각합니다.",
    "vocab": [
      {
        "word": "yawn",
        "pos": "동사",
        "meaning": "하품하다",
        "tip": "제목과 첫 문장에 나오며, 명사로도 '하품'이라는 뜻으로 쓰여요."
      },
      {
        "word": "notice",
        "pos": "동사",
        "meaning": "알아차리다, 눈치채다",
        "tip": "Have you ever noticed that ~? '~을 본 적 있나요?'라는 경험 묻기 표현이에요."
      },
      {
        "word": "backbone",
        "pos": "명사",
        "meaning": "척추",
        "tip": "with backbones는 '척추가 있는'이라는 뜻으로, 동물의 범위를 설명해 줘요."
      },
      {
        "word": "oxygen",
        "pos": "명사",
        "meaning": "산소",
        "tip": "take in oxygen은 '산소를 들이마시다'라는 표현이에요."
      },
      {
        "word": "theory",
        "pos": "명사",
        "meaning": "이론, 가설",
        "tip": "One popular theory says ~ '한 유력한 가설은 ~라고 말한다'로 근거를 꺼낼 때 쓰여요."
      },
      {
        "word": "temperature",
        "pos": "명사",
        "meaning": "온도",
        "tip": "stay at the right temperature는 '적정 온도를 유지하다'라는 뜻이에요."
      },
      {
        "word": "bored",
        "pos": "형용사",
        "meaning": "지루한",
        "tip": "boring(지루하게 만드는)과 헷갈리기 쉬워요. 사람이 느끼는 감정은 -ed, 사물·상황은 -ing예요."
      },
      {
        "word": "contagious",
        "pos": "형용사",
        "meaning": "전염되는, 옮기 쉬운",
        "tip": "질병뿐 아니라 하품·웃음처럼 '다른 사람에게 옮는' 행동에도 쓸 수 있어요."
      }
    ],
    "grammar": [
      {
        "point": "현재완료 경험 의문문 (Have you ever + p.p.?)",
        "quote": "Have you ever noticed that when one person yawns, others around them often yawn too?",
        "explain": "'ever'를 넣은 Have you + p.p. ~?는 지금까지의 경험을 묻는 표현으로 '~한 적이 있나요?'라는 뜻입니다. 대답은 Yes, I have. / No, I have never ~.로 합니다.",
        "tip": "아이가 'Did you ever notice?'와 헷갈리면, 과거의 한 시점을 묻는 did와 달리 have+과거분사는 '지금까지의 경험'을 묻는다고 설명해 주세요. ever는 보통 의문문·부정문에서 쓰인다고 함께 짚어 주면 좋아요."
      },
      {
        "point": "접속사 when이 이끄는 시간 부사절",
        "quote": "When we yawn, we open our mouths wide and take a deep breath.",
        "explain": "when은 '~할 때'라는 뜻으로 뒤에 완전한 문장(주어+동사)을 이끌고, 앞으로 나온 문장 전체를 꾸며 줍니다. 여기서는 '우리가 하품할 때'라는 시간을 나타내요.",
        "tip": "아이가 'When we yawn'을 명사처럼 '하품하는 것'으로 해석하면, when 절은 시간만 콕 집어 주는 부사 역할이라고 알려 주세요. '하품할 때 → 입을 크게 벌리고 깊게 숨을 쉰다'처럼 두 덩어리로 끊어 읽게 해 주면 이해가 빨라요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "하품을 하는 이유와 하품이 옮는 이유",
          "반려동물을 건강하게 키우는 방법",
          "잠이 부족할 때 생기는 몸의 변화",
          "과학자들이 하품을 연구하지 않는 까닭"
        ],
        "answer": 0,
        "explanation": "글은 하품이 뇌를 식히기 위해 나온다는 가설과, 하품이 다른 사람에게 옮는다는 사실을 차례로 설명하고 있어요.",
        "evidence": "So why do we yawn? One popular theory says that yawning helps cool the brain. ... Another interesting fact is that yawning is contagious.",
        "tip": "아이가 '산소'라는 단어만 보고 3번을 고르면, 산소 이야기는 오래전 과학자들의 생각일 뿐 새 연구에서 틀렸을 수 있다고 밝힌 부분임을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "하품을 하면 뇌의 온도가 올라간다.",
          "개와 원숭이도 하품을 한다.",
          "하품은 다른 사람에게 옮지 않는다.",
          "하품은 사람만 하는 행동이다."
        ],
        "answer": 1,
        "explanation": "첫 문단에서 인간, 원숭이, 개를 포함해 척추가 있는 거의 모든 동물이 하품을 한다고 했어요.",
        "evidence": "Yawning is something almost all animals with backbones do, including humans, monkeys, and even dogs.",
        "tip": "1번을 고르는 아이에게는 'cool the brain(뇌를 식히다)'이 '따뜻하게 한다'의 반대말임을 알려 주세요. 3번은 글의 마지막 문단 내용과 정반대예요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 contagious의 의미로 가장 적절한 것은?",
        "options": [
          "위험한",
          "오래 계속되는",
          "다른 사람에게 옮는",
          "매우 지루한"
        ],
        "answer": 2,
        "explanation": "바로 뒤 문장에서 '누군가 하품하는 것을 보거나 듣기만 해도 우리도 하품을 하게 된다'고 설명하므로, '옮는'이라는 뜻이에요.",
        "evidence": "Seeing or even hearing someone yawn can make us yawn, too.",
        "tip": "단어 뜻을 모르면 바로 뒤 문장이 힌트가 된다고 알려 주세요. 'contagious'는 감기 같은 병에 쓰면 '전염되는', 하품·웃음처럼 행동에 쓰면 '옮는'으로 해석하면 됩니다."
      }
    ]
  },
  {
    "id": 2,
    "day": 1,
    "slot": 2,
    "topic": "일상",
    "level": "A2",
    "title": "A Small Habit That Changed My Morning",
    "titleKo": "나의 아침을 바꾼 작은 습관",
    "text": "I used to wake up late every morning and rush to school without breakfast. My mornings were always noisy and stressful. One day, my grandmother visited us and saw me running out the door with only one shoe on. She smiled and said, \"Tomorrow, try drinking a glass of warm water and looking out the window for five minutes before you check your phone.\"\n\nI decided to try it. At first, it felt strange to sit quietly. I wanted to reach for my phone, but I waited. Slowly, I noticed small things: the color of the sky, birds singing on the roof, and the smell of fresh air. After a week, I began to wake up ten minutes earlier {{on purpose}}.\n\nNow, this little habit is my favorite part of the day. It does not cost any money, but it helps me start the morning with a calm mind. Sometimes, small changes bring big differences.",
    "translation": "나는 예전에는 매일 아침 늦게 일어나 아침을 거르고 학교로 서둘러 달려가곤 했다. 내 아침은 늘 시끄럽고 스트레스로 가득했다. 어느 날 할머니가 우리 집에 오셨다가 신발을 한 짝만 신은 채 문 밖으로 뛰어나가는 나를 보셨다. 할머니는 웃으시며 말씀하셨다. \"내일은 휴대폰을 확인하기 전에 따뜻한 물 한 잔을 마시고 창밖을 5분 동안 내다보렴.\"\n\n나는 해 보기로 했다. 처음에는 가만히 앉아 있는 것이 어색하게 느껴졌다. 휴대폰을 집어 들고 싶었지만 참았다. 천천히 작은 것들이 눈에 들어오기 시작했다. 하늘의 색, 지붕 위에서 노래하는 새들, 그리고 맑은 공기의 냄새였다. 일주일이 지나자 나는 일부러 10분 일찍 일어나기 시작했다.\n\n지금 이 작은 습관은 내 하루 중 가장 좋아하는 시간이다. 돈이 한 푼도 들지 않지만, 차분한 마음으로 아침을 시작하도록 도와준다. 때로는 작은 변화가 큰 차이를 만든다.",
    "vocab": [
      {
        "word": "rush",
        "pos": "동사",
        "meaning": "서두르다, 급히 가다",
        "tip": "rush to school은 '학교로 허겁지겁 달려가다'라는 뜻이에요. 명사로도 '서두름'이에요."
      },
      {
        "word": "stressful",
        "pos": "형용사",
        "meaning": "스트레스가 많은, 힘든",
        "tip": "stress(스트레스)에 -ful(가득한)이 붙은 단어예요."
      },
      {
        "word": "reach for",
        "pos": "숙어",
        "meaning": "~을 잡으려 손을 뻗다",
        "tip": "reach for my phone은 '휴대폰을 집어 들려고 손을 뻗다'라는 뜻이에요."
      },
      {
        "word": "notice",
        "pos": "동사",
        "meaning": "알아차리다, 눈에 띄다",
        "tip": "noticed small things는 '작은 것들을 알아차렸다'예요. 1번 지문에서도 나온 단어예요."
      },
      {
        "word": "roof",
        "pos": "명사",
        "meaning": "지붕",
        "tip": "on the roof는 '지붕 위에'라는 뜻이에요."
      },
      {
        "word": "on purpose",
        "pos": "숙어",
        "meaning": "일부러, 의도적으로",
        "tip": "by accident(우연히)의 반대말이에요. 본문에서는 '일부러 10분 일찍'이라는 뜻이에요."
      },
      {
        "word": "habit",
        "pos": "명사",
        "meaning": "습관",
        "tip": "제목과 마지막 문단의 핵심어예요. a bad habit(나쁜 습관)처럼 쓸 수 있어요."
      },
      {
        "word": "calm",
        "pos": "형용사",
        "meaning": "차분한, 고요한",
        "tip": "with a calm mind는 '차분한 마음으로'라는 뜻이에요."
      }
    ],
    "grammar": [
      {
        "point": "used to + 동사원형 (예전에는 ~하곤 했다)",
        "quote": "I used to wake up late every morning and rush to school without breakfast.",
        "explain": "used to 뒤에 동사원형이 오면 '지금은 하지 않지만 예전에는 ~하곤 했다'는 뜻입니다. 지금의 습관(now)과 반대되는 과거의 모습을 나타낼 때 씁니다.",
        "tip": "아이가 'be used to -ing(~에 익숙하다)'와 헷갈리면, 뒤에 동사원형이 오면 '예전에 ~하곤 했다', 동명사(-ing)가 오면 '~에 익숙하다'라고 표를 지어 주세요. 이 글은 '지금은 하지 않는 예전 습관'을 말하고 있어요."
      },
      {
        "point": "가주어 it (It is + 형용사 + to부정사)",
        "quote": "At first, it felt strange to sit quietly.",
        "explain": "it은 형식적인 주어이고, 진짜 주어는 뒤의 to sit quietly입니다. '가만히 앉아 있는 것이 어색하게 느껴졌다'처럼 to부정사가 길 때 it을 앞에 세우고 진짜 주어를 뒤로 보냅니다.",
        "tip": "아이가 'it이 무엇을 가리키나요?'라고 물으면, 'to sit quietly를 대신 서 있는 자리 표시자'라고 설명해 주세요. it을 '그것'으로 해석하면 문장이 어색해진다는 점을 짚어 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "글쓴이가 이 글을 통해 전하려는 중심 내용으로 가장 적절한 것은?",
        "options": [
          "휴대폰은 아침에 보지 않는 것이 좋다.",
          "할머니와 함께 사는 것이 가장 행복하다.",
          "아침마다 꼭 아침 식사를 해야 한다.",
          "작은 습관 하나가 아침을 바꿀 수 있다."
        ],
        "answer": 3,
        "explanation": "마지막 문장 '때로는 작은 변화가 큰 차이를 만든다'처럼, 글쓴이는 작은 습관으로 아침이 달라진 경험을 이야기해요.",
        "evidence": "Sometimes, small changes bring big differences.",
        "tip": "1번은 글에 나오는 소재일 뿐 전체 중심 내용은 아니에요. '제목 = 글쓴이의 결론'이라는 점을 함께 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "할머니는 글쓴이에게 아침에 창밖을 내다보라고 조언했다.",
          "글쓴이는 일주일 후 아침에 더 늦게 일어나게 되었다.",
          "이 습관은 돈이 많이 드는 습관이다.",
          "글쓴이는 아침마다 아침을 꼭 먹고 학교에 간다."
        ],
        "answer": 0,
        "explanation": "할머니는 따뜻한 물을 마시고 창밖을 5분 동안 보라는 조언을 했어요. 글쓴이는 예전에 아침을 거르고, 지금은 10분 일찍 일어나며, 돈은 들지 않는다고 했어요.",
        "evidence": "Tomorrow, try drinking a glass of warm water and looking out the window for five minutes before you check your phone.",
        "tip": "4번은 'without breakfast'(아침을 거르고), 2번은 'ten minutes earlier'(10분 더 일찍), 3번은 'does not cost any money'(돈이 들지 않는다) 부분과 서로 반대라는 것을 찾아 밑줄 치게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 on purpose의 의미로 가장 적절한 것은?",
        "options": [
          "어쩔 수 없이",
          "일부러, 의도적으로",
          "아주 천천히",
          "우연히"
        ],
        "answer": 1,
        "explanation": "글쓴이는 할머니의 조언을 실천한 뒤 일주일 만에 '일부러' 10분 일찍 일어나게 되었어요. by accident(우연히)의 반대말이에요.",
        "evidence": "After a week, I began to wake up ten minutes earlier on purpose.",
        "tip": "아이가 '일찍 일어나게 된 것이 우연인가, 스스로 작정한 것인가?'를 생각해 보게 하세요. 앞문장에서 'I decided to try it'이라고 결심한 흐름이 힌트예요."
      }
    ]
  },
  {
    "id": 3,
    "day": 2,
    "slot": 1,
    "topic": "환경",
    "level": "A2",
    "title": "The Amazing Work of Bees",
    "titleKo": "꿀벌이 하는 놀라운 일",
    "text": "Imagine a world without strawberries, apples, or chocolate. It may sound strange, but bees help make all of these foods possible. As bees move from flower to flower to collect _____, they carry tiny grains of pollen with them. This process is called pollination, and it helps plants make seeds and fruit.\n\nBees do much more than produce honey. In fact, about one-third of the food we eat depends on pollinators like bees. Without them, farmers would find it very difficult to grow many fruits and vegetables.\n\nSadly, the number of bees has been falling in many countries. Scientists say that pesticides, climate change, and the loss of wildflowers are the main reasons. Some cities are now planting flowers on rooftops and along roads to give bees safe places to live.\n\nYou do not need a big garden to help. Even a small pot of flowers on your balcony can give a hungry bee a good meal.",
    "translation": "딸기, 사과, 초콜릿이 없는 세상을 상상해 보세요. 이상하게 들릴지 모르지만, 꿀벌은 이 모든 식품이 존재할 수 있게 돕습니다. 꿀벌이 꿀을 모으기 위해 꽃에서 꽃으로 옮겨 다닐 때, 꿀벌은 작은 꽃가루 알갱이를 몸에 묻혀 옮깁니다. 이 과정을 수분이라고 하며, 식물이 씨앗과 열매를 맺도록 도와줍니다.\n\n꿀벌은 꿀을 만드는 것보다 훨씬 더 많은 일을 합니다. 사실 우리가 먹는 음식의 약 3분의 1은 꿀벌 같은 수분 매개자에게 의존합니다. 꿀벌이 없다면 농부들은 많은 과일과 채소를 기르기가 매우 어려울 것입니다.\n\n안타깝게도 많은 나라에서 꿀벌의 수가 줄어들고 있습니다. 과학자들은 살충제, 기후 변화, 들꽃의 감소가 주된 이유라고 말합니다. 일부 도시는 지금 꿀벌이 안전하게 살 수 있도록 지붕 위와 도로변에 꽃을 심고 있습니다.\n\n도움을 주기 위해 큰 정원이 필요하지는 않습니다. 베란다에 작은 화분 하나만 있어도 배고픈 꿀벌에게 훌륭한 식사가 될 수 있습니다.",
    "vocab": [
      {
        "word": "nectar",
        "pos": "명사",
        "meaning": "꿀물, 화밀",
        "tip": "꽃 속에 있는 달콤한 액체로, 꿀벌이 이것을 모아 꿀을 만들어요. 빈칸 문제의 정답 단어예요."
      },
      {
        "word": "pollen",
        "pos": "명사",
        "meaning": "꽃가루",
        "tip": "tiny grains of pollen은 '작은 꽃가루 알갱이'라는 뜻이에요."
      },
      {
        "word": "pollination",
        "pos": "명사",
        "meaning": "수분(꽃가루받이)",
        "tip": "꽃가루를 꽃에서 꽃으로 옮겨 주는 과정이에요. 동사는 pollinate예요."
      },
      {
        "word": "pollinator",
        "pos": "명사",
        "meaning": "수분을 돕는 동물, 수분 매개자",
        "tip": "like bees처럼 꿀벌·나비·벌새 등을 묶어 말할 때 쓰여요."
      },
      {
        "word": "pesticide",
        "pos": "명사",
        "meaning": "살충제",
        "tip": "해충을 잡는 약으로, 꿀벌의 수가 줄어든 주된 이유 중 하나로 꼽혀요."
      },
      {
        "word": "climate change",
        "pos": "숙어",
        "meaning": "기후 변화",
        "tip": "climate(기후)와 change(변화)가 합쳐진 표현이에요."
      },
      {
        "word": "balcony",
        "pos": "명사",
        "meaning": "베란다, 발코니",
        "tip": "on your balcony는 '당신의 베란다에'라는 뜻이에요."
      },
      {
        "word": "depend on",
        "pos": "숙어",
        "meaning": "~에 의존하다, ~에 달려 있다",
        "tip": "~ depends on ... 은 '~은 ...에 달려 있다'라는 뜻이에요."
      }
    ],
    "grammar": [
      {
        "point": "Without + 명사, S + would + 동사원형 (없다면 ~할 텐데)",
        "quote": "Without them, farmers would find it very difficult to grow many fruits and vegetables.",
        "explain": "Without은 '~이 없다면'이라는 가정을 나타내고, 뒤에는 would + 동사원형이 와서 현재 사실과 다른 상상의 결과를 표현합니다. 여기서는 '꿀벌이 없다면 농부들은 기르기가 어려울 텐데'라는 뜻입니다.",
        "tip": "아이가 '꿀벌이 정말 없나요?'라고 묻는다면, 실제로 없다는 뜻이 아니라 '만약 없다면'을 상상하는 표현이라고 설명해 주세요. If there were no bees, ...와 같은 뜻으로 바꿔 보게 하면 이해가 쉬워요."
      },
      {
        "point": "현재완료 진행 (have/has been + -ing)",
        "quote": "Sadly, the number of bees has been falling in many countries.",
        "explain": "has been + -ing는 과거부터 지금까지 계속되고 있는 일을 강조합니다. '여러 나라에서 꿀벌의 수가 계속 줄어들고 있다'는 현재까지 이어지는 상황을 나타내요.",
        "tip": "아이가 'the number of' 뒤의 동사를 복수로 쓰기 쉬운데, 'the number of + 복수명사'(~의 수)는 하나의 수를 뜻하므로 단수 동사(has)를 쓴다고 짚어 주세요. 'a number of'(많은)와 구별해서 설명하면 좋아요."
      },
      {
        "point": "현재분사가 명사 뒤에서 꾸미기",
        "quote": "Some cities are now planting flowers on rooftops and along roads to give bees safe places to live.",
        "explain": "to give는 '주기 위해'라는 목적을 나타내는 부사적 용법의 to부정사이고, safe places to live는 '살기에 안전한 장소'라는 뜻입니다. live 뒤에 전치사가 없는 이유는 places가 '살 곳'이라는 의미를 이미 포함하기 때문이에요.",
        "tip": "아이가 'to live in'을 기대하면, place·home·room처럼 장소를 나타내는 명사 뒤에서는 전치사를 생략하는 경우가 많다고 알려 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "꽃의 색깔이 곤충을 끌어들이는 원리",
          "꿀을 맛있게 만드는 비법",
          "꿀벌이 하는 중요한 역할과 꿀벌을 돕는 방법",
          "도시 농업의 역사와 문제점"
        ],
        "answer": 2,
        "explanation": "꿀벌이 수분을 통해 음식을 만들어 주는 역할(1~2문단)과 꿀벌 수가 줄는 이유·돕는 방법(3~4문단)을 함께 다루고 있어요.",
        "evidence": "Bees do much more than produce honey. ... Some cities are now planting flowers ... Even a small pot of flowers on your balcony can give a hungry bee a good meal.",
        "tip": "2번 '꿀을 만드는 비법'은 글의 일부 소재만 잡은 오답이라고 알려 주세요. 글의 앞부분(역할)과 뒷부분(돕는 법)을 모두 담은 선택지가 정답이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "우리가 먹는 음식의 절반 이상이 꿀벌에게 의존한다.",
          "꿀벌의 수는 여러 나라에서 최근 증가하고 있다.",
          "꿀벌을 돕기 위해서는 반드시 큰 정원이 있어야 한다.",
          "꿀벌은 꽃가루를 옮겨 식물이 열매를 맺도록 돕는다."
        ],
        "answer": 3,
        "explanation": "첫 문단에서 꿀벌이 꽃가루를 옮기며 식물이 씨앗과 열매를 맺도록 돕는다고 했어요. 음식은 '약 3분의 1', 꿀벌 수는 '줄어들고' 있으며, 큰 정원은 '필요 없다'고 했어요.",
        "evidence": "This process is called pollination, and it helps plants make seeds and fruit.",
        "tip": "1번의 '절반 이상(over half)'과 본문의 'one-third(3분의 1)'를 숫자에 밑줄을 치며 비교하게 해 주세요. 2번은 has been falling(줄고 있다)과 반대 방향이에요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "nectar",
          "rainwater",
          "sunlight",
          "fertilizer"
        ],
        "answer": 0,
        "explanation": "꿀벌이 꽃에서 꽃으로 옮겨 다니는 이유는 꽃 속의 꿀물(nectar)을 모으기 위해서예요. 꿀벌이 꿀의 원료로 모으는 것은 꿀물입니다.",
        "evidence": "As bees move from flower to flower to collect _____, they carry tiny grains of pollen with them.",
        "tip": "아이가 'honey(꿀)'를 고르고 싶어 하면, 꿀벌이 꿀을 만들기 전에 꽃에서 먼저 모으는 액체가 nectar라는 점을 구별해 주세요. 뒤의 'for pollination'·'flower to flower'도 힌트예요."
      }
    ]
  },
  {
    "id": 4,
    "day": 2,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "Chuseok: A Time to Share",
    "titleKo": "추석: 나누는 시간",
    "text": "Chuseok is one of the most important holidays in Korea. It is celebrated on the fifteenth day of the eighth month of the lunar calendar, usually in September or October. On this day, families gather from far away to honor their {{ancestors}} and spend time together.\n\nIn the morning, many families visit the graves of their ancestors to clean them and offer food. At home, people prepare a special meal with songpyeon, a type of rice cake shaped like a half-moon. It is said that making beautiful songpyeon brings good luck to the family.\n\nOne of the most popular Chuseok activities is playing traditional games. People wear colorful hanbok and enjoy folk music and dancing. Children also play games such as yutnori and jump on a seesaw in the yard.\n\nIn the past, Chuseok was a time to share food with neighbors. Many people still give gifts, such as fruit or health products, to their relatives and friends. The true meaning of Chuseok is not the food or gifts, but the time spent with family.",
    "translation": "추석은 한국에서 가장 중요한 명절 중 하나입니다. 추석은 음력 8월 15일로, 보통 9월이나 10월에 지냅니다. 이날 가족들은 멀리서도 모여 조상을 공경하고 함께 시간을 보냅니다.\n\n아침에는 많은 가족이 조상의 묘를 찾아가 묘를 깨끗이 하고 음식을 올립니다. 집에서는 반달 모양의 떡인 송편을 만드는 특별한 음식을 준비합니다. 예쁜 송편을 만들면 가족에게 행운이 온다고 합니다.\n\n추석에 가장 인기 있는 활동 중 하나는 전통 놀이를 하는 것입니다. 사람들은 알록달록한 한복을 입고 민속 음악과 춤을 즐깁니다. 아이들은 윷놀이 같은 놀이를 하고 마당에서 그네를 탑니다.\n\n예전에 추석은 이웃과 음식을 나누는 시간이었습니다. 지금도 많은 사람이 친척이나 친구에게 과일이나 건강 보조 식품 같은 선물을 합니다. 추석의 진짜 의미는 음식이나 선물이 아니라 가족과 함께 보내는 시간입니다.",
    "vocab": [
      {
        "word": "celebrate",
        "pos": "동사",
        "meaning": "기념하다, 지내다",
        "tip": "It is celebrated on ~은 '~에 지낸다'라는 뜻의 수동태예요."
      },
      {
        "word": "lunar calendar",
        "pos": "숙어",
        "meaning": "음력",
        "tip": "lunar(달의) + calendar(역법)로, 우리가 쓰는 양력은 solar calendar예요."
      },
      {
        "word": "ancestor",
        "pos": "명사",
        "meaning": "조상",
        "tip": "추석에 조상을 공경하는 문화를 설명하는 핵심 단어예요."
      },
      {
        "word": "grave",
        "pos": "명사",
        "meaning": "묘, 무덤",
        "tip": "visit the graves of their ancestors는 '조상의 묘를 찾아가다'예요."
      },
      {
        "word": "songpyeon",
        "pos": "명사",
        "meaning": "송편",
        "tip": "영어권에는 없는 한국 음식이라 고유어로 그대로 써요."
      },
      {
        "word": "traditional",
        "pos": "형용사",
        "meaning": "전통적인",
        "tip": "traditional games는 '전통 놀이'예요. tradition(전통)의 형용사형이에요."
      },
      {
        "word": "relative",
        "pos": "명사",
        "meaning": "친척",
        "tip": "relatives and friends는 '친척과 친구들'이에요. relate(관련되다)와 연결해 외워요."
      },
      {
        "word": "share",
        "pos": "동사",
        "meaning": "나누다, 함께 쓰다",
        "tip": "제목에 나오며, share food with neighbors는 '이웃과 음식을 나누다'예요."
      }
    ],
    "grammar": [
      {
        "point": "현재시제 수동태 (is celebrated on ~)",
        "quote": "It is celebrated on the fifteenth day of the eighth month of the lunar calendar, usually in September or October.",
        "explain": "수동태는 'be동사 + 과거분사'로 '~된다, ~해진다'는 뜻을 나타냅니다. 주어인 추석이 기념을 '당하는' 대상이므로 is celebrated로 씁니다. 날짜를 말할 때는 전치사 on을 씁니다.",
        "tip": "아이가 'is celebrated'를 '축하한다'로 능동으로 해석하면, 주어 It(추석)이 스스로 축하하지 못하는 대상임을 짚어 주세요. 'be + p.p.'는 '~되어지다'가 아니라 자연스럽게 '~를 지낸다'로 해석하면 돼요."
      },
      {
        "point": "It is said that + 완전한 문장 (~라고 한다)",
        "quote": "It is said that making beautiful songpyeon brings good luck to the family.",
        "explain": "It is said that은 '~라고 한다/전해진다'라는 뜻으로, that 뒤에는 주어와 동사가 다 있는 완전한 문장이 옵니다. 여기서 주어는 making beautiful songpyeon(동명사구)이라 동사는 단수형 brings를 씁니다.",
        "tip": "아이가 that 뒤 동사에 s가 붙은 이유를 못 찾으면, '송편을 예쁘게 만드는 일'이라는 한 가지 행동이 주어라서 동사가 하나(brings)를 쓴다고 설명해 주세요. 'It is said that = 사람들이 ~라고 말한다'로 바꿔 읽어 보게 하면 좋아요."
      },
      {
        "point": "not A but B (~가 아니라 ~)",
        "quote": "The true meaning of Chuseok is not the food or gifts, but the time spent with family.",
        "explain": "not A but B는 'A가 아니라 B'라는 뜻으로, 두 가지를 대조해 강조할 때 씁니다. the time spent with family에서 spent는 '가족과 함께 보낸(보내는)'으로 time을 뒤에서 꾸며 줍니다.",
        "tip": "아이가 'not'이 나오면 무조건 '~아니다'라는 부정으로만 읽지 않도록, 'not A but B' 전체를 'A가 아니라 B'라는 하나의 표현으로 통째로 익히게 해 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "한국 전통 음식의 종류와 유래",
          "추석의 전통과 그 진짜 의미",
          "세계 여러 나라의 가을 명절",
          "송편을 예쁘게 만드는 방법"
        ],
        "answer": 1,
        "explanation": "추석의 날짜와 풍습을 소개한 뒤, 마지막 문장에서 '진짜 의미는 가족과 함께하는 시간'이라고 정리하고 있어요.",
        "evidence": "The true meaning of Chuseok is not the food or gifts, but the time spent with family.",
        "tip": "4번은 송편 하나만 다루는 부분 내용이에요. 글의 시작부터 끝까지를 아우르는 말이 정답이라고 알려 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "추석에는 친척이나 이웃과 음식을 나누는 풍습이 전혀 없다.",
          "추석은 양력 8월 15일이다.",
          "추석 아침에는 조상의 묘를 찾아 청소하고 음식을 올리는 가족이 많다.",
          "윷놀이와 그네 타기는 추석과 관계없는 놀이이다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 '아침에는 많은 가족이 조상의 묘를 찾아가 깨끗이 하고 음식을 올린다'고 했어요. 추석은 음력 8월 15일이고, 윷놀이·그네도 추석 놀이이며, 예전에는 이웃과 음식을 나눴어요.",
        "evidence": "In the morning, many families visit the graves of their ancestors to clean them and offer food.",
        "tip": "2번을 고르면 'lunar(음력)'와 'solar(양력)'를 바꿔 놓았다고 알려 주세요. 1번의 '전혀 없다'처럼 지나치게 단정하는 표현은 글과 반대인 경우가 많아요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 ancestors의 의미로 가장 적절한 것은?",
        "options": [
          "이웃",
          "손님",
          "친구",
          "조상"
        ],
        "answer": 3,
        "explanation": "추석에 가족이 모여 '공경하는' 대상이고, 그 묘를 찾아가는 대상이므로 '조상'이에요.",
        "evidence": "On this day, families gather from far away to honor their ancestors and spend time together.",
        "tip": "아이가 모르는 단어를 만나면 'honor(~을 공경하다)'와 'graves(묘)'처럼 주변에 함께 나온 단어를 단서로 쓰는 연습을 시켜 주세요."
      }
    ]
  },
  {
    "id": 5,
    "day": 3,
    "slot": 1,
    "topic": "기술",
    "level": "A2",
    "title": "How GPS Knows Where You Are",
    "titleKo": "GPS는 어떻게 내 위치를 아는 걸까?",
    "text": "Have you ever wondered how your phone shows your exact location on a map? The answer is GPS, which stands for Global Positioning System. GPS uses a group of satellites orbiting the Earth. These satellites send radio signals down to your phone all the time.\n\nWhen your phone receives signals from at least four satellites, it can _____ its position. Each signal includes the time it was sent and the satellite's location. By comparing these times, the phone figures out how far it is from each satellite. This process happens in seconds, so the map updates almost immediately.\n\nGPS was first developed by the U.S. military in the 1970s. Today, however, millions of people use it every day—not only for driving, but also for hiking, running, and even finding lost pets. Some delivery companies track their trucks with GPS to make sure packages arrive on time.\n\nThe next time a map app guides you home, remember that a network of satellites far above you is working quietly to show the way.",
    "translation": "휴대폰이 지도에서 어떻게 내 정확한 위치를 보여 주는지 궁금해 본 적이 있나요? 그 답은 GPS, 즉 전 지구 측위 시스템입니다. GPS는 지구 주위를 도는 위성 무리를 이용합니다. 이 위성들은 쉬지 않고 휴대폰으로 전파를 보냅니다.\n\n휴대폰이 적어도 네 개의 위성으로부터 신호를 받으면, 자신의 위치를 계산할 수 있습니다. 각 신호에는 보낸 시각과 위성의 위치가 들어 있습니다. 이 시간들을 비교함으로써 휴대폰은 각 위성에서 얼마나 멀리 떨어져 있는지 알아냅니다. 이 과정은 몇 초 만에 일어나므로 지도는 거의 즉시 최신 정보로 바뀝니다.\n\nGPS는 1970년대에 미국 군대가 처음 개발했습니다. 그러나 오늘날 수백만 명이 매일 그것을 사용합니다. 운전할 때뿐만 아니라 등산, 달리기, 심지어 잃어버린 반려동물을 찾을 때도요. 일부 택배 회사는 소포가 제시간에 도착하도록 트럭의 위치를 GPS로 추적합니다.\n\n다음에 지도 앱이 당신을 집으로 안내할 때, 당신보다 훨씬 위에서 위성 네트워크가 조용히 길을 보여 주기 위해 일하고 있다는 것을 기억하세요.",
    "vocab": [
      {
        "word": "exact",
        "pos": "형용사",
        "meaning": "정확한",
        "tip": "your exact location은 '당신의 정확한 위치'예요."
      },
      {
        "word": "stand for",
        "pos": "숙어",
        "meaning": "~을 나타내다, ~의 약자이다",
        "tip": "GPS, which stands for Global Positioning System처럼 약자의 원래 이름을 풀어 줄 때 써요."
      },
      {
        "word": "satellite",
        "pos": "명사",
        "meaning": "위성",
        "tip": "a group of satellites는 '위성 무리'예요."
      },
      {
        "word": "orbit",
        "pos": "동사",
        "meaning": "궤도를 돌다",
        "tip": "orbiting the Earth는 '지구 주위를 도는'이라는 뜻의 현재분사예요."
      },
      {
        "word": "signal",
        "pos": "명사",
        "meaning": "신호",
        "tip": "send radio signals는 '전파를 보내다'예요."
      },
      {
        "word": "calculate",
        "pos": "동사",
        "meaning": "계산하다",
        "tip": "빈칸 문제의 정답 단어예요. calculation(계산)과 함께 외워요."
      },
      {
        "word": "update",
        "pos": "동사",
        "meaning": "최신 정보로 갱신하다",
        "tip": "the map updates는 '지도가 갱신된다'라는 뜻이에요."
      },
      {
        "word": "delivery",
        "pos": "명사",
        "meaning": "배달, 택배",
        "tip": "delivery company는 '택배 회사'예요. deliver(배달하다)와 함께 외워요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 which의 계속적 용법 (, which ~)",
        "quote": "The answer is GPS, which stands for Global Positioning System.",
        "explain": "which는 앞에 나온 명사(GPS)를 설명하는 관계대명사입니다. 콤마 뒤의 which는 '그런데 그것은 ~이다'처럼 앞 내용을 덧붙여 설명합니다.",
        "tip": "아이가 'which가 왜 앞의 GPS를 꾸미나요?'라고 물으면, 'which = GPS'라고 바꿔서 'GPS stands for ~'라는 문장이 되는지 확인해 보게 하세요. 콤마가 있으면 정보를 덧붙이는 역할이에요."
      },
      {
        "point": "by + 동명사 (~함으로써)",
        "quote": "By comparing these times, the phone figures out how far it is from each satellite.",
        "explain": "by 뒤에 동명사(-ing)가 오면 '~함으로써, ~하는 방법으로'라는 수단·방법을 나타냅니다. '이 시간들을 비교함으로써'라는 뜻이에요.",
        "tip": "아이가 'by는 ~옆에 아닌가요?'라고 하면, 'by + 장소'는 '~ 곁에', 'by + -ing'는 '~함으로써'로 뒤에 오는 말에 따라 뜻이 달라진다고 알려 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 글쓴이의 주된 목적으로 가장 적절한 것은?",
        "options": [
          "GPS가 작동하는 원리를 설명하기 위해",
          "스마트폰 지도 앱의 사용법을 알려 주기 위해",
          "위성을 만드는 방법을 소개하기 위해",
          "잃어버린 반려동물을 찾는 요령을 알려 주기 위해"
        ],
        "answer": 0,
        "explanation": "글은 GPS가 무엇인지, 어떤 원리로 위치를 계산하는지, 어떻게 쓰이는지를 차례로 설명하고 있어요.",
        "evidence": "When your phone receives signals from at least four satellites, it can _____ its position. ... By comparing these times, the phone figures out how far it is from each satellite.",
        "tip": "2번을 고르면 글의 마지막 문장(지도 앱이 안내하는 상황)만 보고 판단했을 수 있어요. '설명하다'가 중심 목적인 글은 원리·과정이 자세히 나온다는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "GPS는 두 개의 위성 신호만으로도 위치를 계산할 수 있다.",
          "GPS는 원래 미국 군대가 개발했다.",
          "GPS는 운전할 때만 사용된다.",
          "위성은 하루에 한 번만 신호를 보낸다."
        ],
        "answer": 1,
        "explanation": "셋째 문단에서 'GPS was first developed by the U.S. military in the 1970s'라고 했어요. 위치 계산에는 적어도 네 개의 위성이 필요하고, 신호는 늘 보내며, 운전 외에도 다양한 곳에 쓰여요.",
        "evidence": "GPS was first developed by the U.S. military in the 1970s.",
        "tip": "1번은 'at least four(적어도 네 개)'를 'two'로 바꿔치기한 오답이에요. 숫자와 'only(단지)' 같은 한정어를 찾아 원문과 비교하게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "ignore",
          "lose",
          "calculate",
          "hide"
        ],
        "answer": 2,
        "explanation": "뒤 문장에서 '신호를 비교해 각 위성에서 얼마나 멀리 있는지 알아낸다'고 했으므로, 위치를 '계산하다'가 자연스러워요.",
        "evidence": "When your phone receives signals from at least four satellites, it can _____ its position. ... By comparing these times, the phone figures out how far it is from each satellite.",
        "tip": "빈칸 바로 뒤가 'its position(자신의 위치)'이니 '위치를 어떻게 한다'로 먼저 우리말을 넣어 보게 하세요. 뒤 문장의 figures out(~을 알아내다)이 힌트라는 점도 알려 주세요."
      }
    ]
  },
  {
    "id": 6,
    "day": 3,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "B1",
    "title": "The Dog Who Waited at the Station",
    "titleKo": "역에서 기다린 개",
    "text": "Every evening, an old professor came home on the 5:00 train. His dog, Hachi, was always waiting for him at the station. When the professor walked out of the gate, Hachi would run to him, wagging his tail with joy. The station workers smiled at the sight of them.\n\nOne cold day, the professor suddenly fell ill at work and {{passed away}}. That evening, Hachi came to the station as usual. The train arrived, but the professor did not appear. Hachi waited until midnight.\n\nThe next day, Hachi came again. And the next day, and the next. People around the station began to bring him food and water. Some thought it was silly for a dog to wait for someone who would never return. Still, Hachi came every evening for almost ten years.\n\nToday, a statue of Hachi stands in front of the station. It reminds us of a lesson: loyalty is something you cannot measure with time.",
    "translation": "매일 저녁, 한 노교수는 5시 기차를 타고 집에 돌아왔다. 교수의 개인 하치는 늘 역에서 그를 기다렸다. 교수가 출구로 걸어 나오면 하치는 꼬리를 기쁘게 흔들며 그에게 달려가곤 했다. 역 직원들은 두 사람의 모습을 보며 미소를 지었다.\n\n어느 추운 날, 교수는 직장에서 갑자기 병이 나 쓰러지시고 세상을 떠났다. 그날 저녁 하치는 여느 때처럼 역에 왔다. 기차는 도착했지만 교수는 나타나지 않았다. 하치는 자정까지 기다렸다.\n\n다음 날에도 하치는 다시 왔다. 그다음 날도, 그다음 날도 마찬가지였다. 역 주변 사람들은 그에게 밥과 물을 가져다주기 시작했다. 어떤 사람들은 결코 돌아오지 않을 사람을 기다리는 개가 어리석다고 생각했다. 그래도 하치는 거의 10년 동안 매일 저녁 역에 왔다.\n\n오늘날 역 앞에는 하치의 동상이 서 있다. 그 동상은 우리에게 한 가지 교훈을 일깨워 준다. 충직함은 시간으로 잴 수 없는 것이다.",
    "vocab": [
      {
        "word": "professor",
        "pos": "명사",
        "meaning": "교수",
        "tip": "대학에서 가르치는 사람이에요. teacher보다 높은 직급이에요."
      },
      {
        "word": "wag",
        "pos": "동사",
        "meaning": "(꼬리를) 흔들다",
        "tip": "wagging his tail with joy는 '기쁘게 꼬리를 흔들며'예요. ing는 앞 동작에 붙는 부대상황이에요."
      },
      {
        "word": "gate",
        "pos": "명사",
        "meaning": "출입구, 개찰구",
        "tip": "walked out of the gate는 '출구로 걸어 나오다'예요."
      },
      {
        "word": "pass away",
        "pos": "숙어",
        "meaning": "세상을 떠나다, 돌아가시다",
        "tip": "die를 부드럽게 표현하는 말이에요. 본문에는 과거형 passed away로 나와요."
      },
      {
        "word": "appear",
        "pos": "동사",
        "meaning": "나타나다",
        "tip": "did not appear는 '나타나지 않았다'예요. disappear(사라지다)와 반대말이에요."
      },
      {
        "word": "silly",
        "pos": "형용사",
        "meaning": "어리석은, 바보 같은",
        "tip": "It was silly for a dog to wait ~에서 '개가 ~하는 것은 어리석었다'는 구조예요."
      },
      {
        "word": "loyalty",
        "pos": "명사",
        "meaning": "충직함, 충성",
        "tip": "마지막 문단의 핵심어예요. 형용사는 loyal(충직한)이에요."
      },
      {
        "word": "statue",
        "pos": "명사",
        "meaning": "동상, 조각상",
        "tip": "a statue of Hachi는 '하치의 동상'이에요."
      }
    ],
    "grammar": [
      {
        "point": "would + 동사원형 (과거의 반복적인 습관)",
        "quote": "When the professor walked out of the gate, Hachi would run to him, wagging his tail with joy.",
        "explain": "would + 동사원형은 과거에 되풀이해서 일어난 일을 '~하곤 했다'로 나타냅니다. used to와 비슷하지만, would는 주로 동작을 반복할 때 쓰고 상태(be, know 등)에는 잘 쓰지 않습니다.",
        "tip": "아이가 will의 과거형으로만 알고 있으면, 'will은 미래, would는 ~하곤 했다는 과거의 반복'이라고 구분해 주세요. 매일 저녁 반복된 장면이니 '하치 would 달려가곤 했다'로 읽게 해 주면 좋아요."
      },
      {
        "point": "관계대명사 who (주격: 사람은 ~하는)",
        "quote": "Some thought it was silly for a dog to wait for someone who would never return.",
        "explain": "who는 앞의 사람(someone)을 설명하는 관계대명사로, who 절 안에서 주어 역할을 합니다. '결코 돌아오지 않을 사람'이라는 뜻이에요. it은 가주어, to wait ~가 진짜 주어입니다.",
        "tip": "아이가 who를 '누구'라는 의문사로만 알고 있으면, 두 문장 'someone / he would never return'을 하나로 묶는 다리 역할이라고 알려 주세요. who = someone으로 바꿔 'someone would never return'이 맞는지 확인하게 하면 돼요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "동상을 세우기 위해 필요한 절차",
          "기차역에서 일하는 개의 하루",
          "교수가 개를 키우게 된 이유",
          "주인을 거의 10년 동안 기다린 충직한 개의 이야기"
        ],
        "answer": 3,
        "explanation": "글은 하치가 돌아가신 주인을 거의 10년 동안 역에서 기다린 이야기와, 그 충직함을 기리는 동상을 소개하고 있어요.",
        "evidence": "Still, Hachi came every evening for almost ten years. ... Today, a statue of Hachi stands in front of the station.",
        "tip": "2번은 배경(기차역)만 보고 고른 오답이에요. 'who waited'가 누구를 왜 기다렸는지, 3번 문단의 'almost ten years'를 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "하치는 교수가 세상을 떠난 뒤에도 거의 10년 동안 매일 저녁 역에 갔다.",
          "교수는 매일 아침 5시 기차로 출근했다.",
          "하치는 교수가 오지 않자 다음 날부터 역에 오지 않았다.",
          "역 직원들은 하치에게 전혀 관심을 보이지 않았다."
        ],
        "answer": 0,
        "explanation": "셋째 문단에서 하치가 거의 10년 동안 매일 저녁 역에 왔다고 했어요. 교수는 '5시 기차로 저녁에' 퇴근했고, 역 사람들은 밥과 물을 주며 미소 지었어요.",
        "evidence": "Still, Hachi came every evening for almost ten years.",
        "tip": "2번의 '아침(every morning)'과 본문 'Evening(저녁)'을 대조하게 해 주세요. '전혀(~않다)'처럼 지나치게 단정한 4번도 글에서 확인되지 않음을 짚어 주면 좋아요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 passed away의 의미로 가장 적절한 것은?",
        "options": [
          "지각했다",
          "세상을 떠났다",
          "이사를 갔다",
          "일을 그만두었다"
        ],
        "answer": 1,
        "explanation": "뒤에서 '교수가 나타나지 않았고', 하치가 '누구도 결코 돌아오지 않을 사람'을 기다렸다고 했으므로 '돌아가셨다'는 뜻이에요.",
        "evidence": "The train arrived, but the professor did not appear. ... wait for someone who would never return",
        "tip": "아이가 'fallen ill(병이 나다)'과 이어지는 문맥을 보고 죽음과 관련된 완곡한 표현임을 떠올리게 해 주세요. die보다 부드럽게 말할 때 쓰는 표현이라고 알려 주면 돼요."
      }
    ]
  },
  {
    "id": 7,
    "day": 4,
    "slot": 1,
    "topic": "과학",
    "level": "A2",
    "title": "Why the Sky Turns Red at Sunset",
    "titleKo": "해 질 녘 하늘이 붉게 보이는 까닭",
    "text": "Have you ever watched the sky turn orange and pink as the sun goes down? The beautiful colors of a sunset are caused by the way sunlight travels through the air.\n\nSunlight looks white, but it is actually made of many colors. When sunlight enters the Earth's atmosphere, it hits tiny molecules of gas. These molecules {{scatter}} blue light in all directions much more strongly than red light. During the day, this scattered blue light reaches our eyes from every part of the sky, so the sky looks blue.\n\nAt sunset, however, the sun is low in the sky. Its light must pass through a much thicker layer of air to reach us. On this long journey, most of the blue light is scattered away, and the red and orange light reaches our eyes directly. That is why the sky near the horizon glows red.\n\nThe next time you see a red sunset, you will know that you are watching light travel through a very long path of air.",
    "translation": "해가 질 때 하늘이 주황색과 분홍색으로 물드는 모습을 지켜본 적 있나요? 노을의 아름다운 색깔은 햇빛이 공기 속을 지나가는 방식 때문에 생깁니다.\n\n햇빛은 하얗게 보이지만, 사실 여러 색으로 이루어져 있습니다. 햇빛이 지구 대기로 들어오면 아주 작은 기체 분자들과 부딪칩니다. 이 분자들은 파란빛을 붉은빛보다 훨씬 더 강하게 모든 방향으로 흩뿌립니다. 낮 동안에는 이렇게 흩어진 파란빛이 하늘 곳곳에서 우리 눈에 도달하므로 하늘이 파랗게 보입니다.\n\n그러나 해 질 녘에는 태양이 하늘 낮은 곳에 있습니다. 햇빛은 우리에게 닿기 위해 훨씬 더 두꺼운 공기층을 지나야 합니다. 이 긴 여정에서 대부분의 파란빛은 흩어져 사라지고, 붉은빛과 주황빛이 우리 눈에 곧바로 도달합니다. 그래서 지평선 근처의 하늘이 붉게 빛나는 것입니다.\n\n다음번에 붉은 노을을 보게 되면, 아주 긴 공기 길을 지나가는 빛을 보고 있다는 것을 알게 될 것입니다.",
    "vocab": [
      {
        "word": "sunset",
        "pos": "명사",
        "meaning": "해 질 녘, 노을",
        "tip": "sun + set(지다)로 만들어진 단어예요. 해가 뜨는 것은 sunrise예요."
      },
      {
        "word": "be made of",
        "pos": "숙어",
        "meaning": "~으로 이루어져 있다",
        "tip": "재료가 눈으로 보이는 경우에 주로 써요. is made of many colors처럼요."
      },
      {
        "word": "atmosphere",
        "pos": "명사",
        "meaning": "대기, 대기권",
        "tip": "지구를 둘러싼 공기의 층이에요."
      },
      {
        "word": "molecule",
        "pos": "명사",
        "meaning": "분자",
        "tip": "아주 작은 입자예요. 여기서는 기체 분자를 말해요."
      },
      {
        "word": "scatter",
        "pos": "동사",
        "meaning": "흩뿌리다, 산란시키다",
        "tip": "빛을 사방으로 흩어지게 한다는 뜻이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "direction",
        "pos": "명사",
        "meaning": "방향",
        "tip": "in all directions는 '모든 방향으로'라는 뜻이에요."
      },
      {
        "word": "layer",
        "pos": "명사",
        "meaning": "층",
        "tip": "a thicker layer of air는 '더 두꺼운 공기층'이에요."
      },
      {
        "word": "horizon",
        "pos": "명사",
        "meaning": "지평선",
        "tip": "하늘과 땅이 맞닿는 선이에요."
      }
    ],
    "grammar": [
      {
        "point": "수동태 (are caused by ~: ~ 때문에 생긴다)",
        "quote": "The beautiful colors of a sunset are caused by the way sunlight travels through the air.",
        "explain": "be동사 + 과거분사는 '~된다, ~되어지다'라는 수동태이며, by 뒤에는 그 일을 일으킨 원인이나 행동주가 옵니다. 노을의 색이 '원인을 갖는' 대상이므로 are caused by를 씁니다.",
        "tip": "아이가 'are caused by'를 '색이 원인이다'처럼 해석하면, 주어(The colors)는 결과이고 by 뒤(the way ...)가 원인이라고 짚어 주세요. '~로 인해 만들어지는'으로 읽게 하면 자연스러워요."
      },
      {
        "point": "so (그래서)로 연결되는 결과",
        "quote": "During the day, this scattered blue light reaches our eyes from every part of the sky, so the sky looks blue.",
        "explain": "so는 앞의 내용이 원인이 되어 뒤의 결과가 일어남을 나타내는 접속사입니다. '파란빛이 하늘 곳곳에서 눈에 닿는다 → 그래서 하늘은 파랗게 보인다'는 구조예요.",
        "tip": "아이가 'so'를 '매우'라는 뜻으로 알고 있으면, 문장과 문장을 이어 주면 '그래서', 형용사 앞에 붙으면 '매우'라고 자리로 구별해 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "태양의 크기가 낮과 밤에 달라지는 이유",
          "대기 중에 존재하는 기체의 종류",
          "해 질 녘 노을이 붉게 보이는 이유",
          "낮에 하늘이 파랗게 보이는 이유"
        ],
        "answer": 2,
        "explanation": "글은 낮의 파란 하늘을 간단히 설명한 뒤, 해 질 녘에 공기층이 길어지면서 붉은빛이 눈에 닿아 노을이 붉게 보인다고 설명해요.",
        "evidence": "On this long journey, most of the blue light is scattered away, and the red and orange light reaches our eyes directly. That is why the sky near the horizon glows red.",
        "tip": "4번은 둘째 문단의 일부 내용일 뿐이에요. 첫 문단 '노을의 색'과 마지막 문단 'red sunset'이 글의 중심이라는 점을 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "햇빛은 한 가지 색으로만 이루어져 있다.",
          "공기 분자는 붉은빛을 파란빛보다 더 강하게 산란시킨다.",
          "해 질 녘에는 햇빛이 더 짧은 거리의 공기를 지나 우리에게 온다.",
          "해 질 녘에는 파란빛 대부분이 흩어져 사라지고 붉은빛이 우리 눈에 직접 닿는다."
        ],
        "answer": 3,
        "explanation": "셋째 문단에서 긴 여정 동안 파란빛은 흩어져 사라지고 붉은빛·주황빛이 직접 눈에 도달한다고 했어요. 햇빛은 여러 색이고, 파란빛이 더 강하게 산란되며, 해 질 녘에는 더 긴 공기층을 지나요.",
        "evidence": "On this long journey, most of the blue light is scattered away, and the red and orange light reaches our eyes directly.",
        "tip": "2번은 'blue'와 'red'가 바뀐 함정이에요. 본문의 'blue light ... much more strongly than red light'를 소리 내어 확인하게 해 주세요. 3번은 'thicker layer(더 두꺼운 층)'가 '더 긴 거리'를 뜻한다는 점을 알려 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 scatter의 의미로 가장 적절한 것은?",
        "options": [
          "흩뿌리다, 사방으로 흩어지게 하다",
          "차단하다",
          "흡수하다",
          "모으다"
        ],
        "answer": 0,
        "explanation": "뒤 문장의 'in all directions(모든 방향으로)'와 'scattered blue light(흩어진 파란빛)'가 힌트예요. 빛을 사방으로 흩어지게 한다는 뜻입니다.",
        "evidence": "These molecules scatter blue light in all directions much more strongly than red light.",
        "tip": "아이가 뜻을 모르면 같은 단어가 문단 후반에 'scattered'로 다시 나온다는 점을 찾게 해 주세요. '모든 방향으로'라는 표현이 단서예요."
      }
    ]
  },
  {
    "id": 8,
    "day": 4,
    "slot": 2,
    "topic": "역사",
    "level": "A2",
    "title": "The Story of Paper",
    "titleKo": "종이의 이야기",
    "text": "Today, we use paper for almost everything: books, notebooks, bills, and even toilet rolls. But long ago, people wrote on hard materials such as stone, wood, and animal bones. These were heavy and difficult to carry, so writing was slow and expensive.\n\nPapermaking began in ancient China. Around 105 AD, a Chinese official named Cai Lun found a way to make paper from tree bark, old cloth, and fishing nets. His paper was light, thin, and much cheaper than earlier materials. The secret spread slowly along trade routes to Asia and the Middle East, and later to Europe.\n\nBefore paper arrived in Europe, people wrote on {{parchment}} made from animal skin. A single large book could require the skins of hundreds of animals! With paper, books became easier to produce, and more people could learn to read and write.\n\nToday, many people read on screens instead of paper. Yet paper still holds an important place in our lives—and it all began with a few simple materials in ancient China.",
    "translation": "오늘날 우리는 책, 공책, 영수증, 심지어 화장지까지 거의 모든 것에 종이를 씁니다. 하지만 오래전 사람들은 돌, 나무, 동물의 뼈처럼 단단한 재료에 글을 썼습니다. 이런 재료들은 무겁고 옮기기 어려워서 글을 쓰는 일은 느리고 비쌌습니다.\n\n제지술은 고대 중국에서 시작되었습니다. 서기 105년경, 채륜이라는 중국 관리가 나무껍질과 헌 옷감, 물고기 그물로 종이를 만드는 방법을 찾아냈습니다. 그의 종이는 가볍고 얇았으며 이전 재료보다 훨씬 값쌌습니다. 그 비법은 무역로를 따라 아시아와 중동으로, 나중에는 유럽으로 천천히 퍼져 나갔습니다.\n\n종이가 유럽에 들어오기 전에는 동물 가죽으로 만든 양피지에 글을 썼습니다. 큰 책 한 권에는 수백 마리 동물의 가죽이 필요할 수도 있었지요! 종이가 보급되면서 책은 더 쉽게 만들어졌고, 더 많은 사람이 읽고 쓸 수 있게 되었습니다.\n\n오늘날 많은 사람이 종이 대신 화면으로 글을 읽습니다. 그러나 종이는 여전히 우리 삶에서 중요한 자리를 차지하고 있으며, 그 모든 것은 고대 중국의 단순한 재료 몇 가지에서 시작되었습니다.",
    "vocab": [
      {
        "word": "material",
        "pos": "명사",
        "meaning": "재료, 물질",
        "tip": "hard materials는 '단단한 재료들'이에요. 본문 마지막에도 simple materials로 나와요."
      },
      {
        "word": "ancient",
        "pos": "형용사",
        "meaning": "고대의, 아주 오래된",
        "tip": "ancient China는 '고대 중국'이에요."
      },
      {
        "word": "official",
        "pos": "명사",
        "meaning": "관리, 공무원",
        "tip": "여기서는 '정부 관리'라는 명사로 쓰였어요. 형용사로는 '공식적인'이에요."
      },
      {
        "word": "bark",
        "pos": "명사",
        "meaning": "나무껍질",
        "tip": "tree bark는 '나무껍질'이에요. 개가 짖는 소리 bark와 철자가 같아요."
      },
      {
        "word": "spread",
        "pos": "동사",
        "meaning": "퍼뜨리다, 퍼지다",
        "tip": "spread-spread-spread로 형태가 변하지 않아요. 여기서는 과거형 spread예요."
      },
      {
        "word": "trade route",
        "pos": "숙어",
        "meaning": "무역로",
        "tip": "trade(무역) + route(길, 노선)예요."
      },
      {
        "word": "parchment",
        "pos": "명사",
        "meaning": "양피지(동물 가죽으로 만든 필기 재료)",
        "tip": "뒤에 이어지는 'made from animal skin'이 바로 뜻을 설명해 줘요."
      },
      {
        "word": "produce",
        "pos": "동사",
        "meaning": "생산하다, 만들다",
        "tip": "동사로 '생산하다'예요. 명사로는 '농산물'이라는 뜻도 있어요."
      }
    ],
    "grammar": [
      {
        "point": "과거분사의 뒤에서 명사 꾸미기 (a Chinese official named Cai Lun)",
        "quote": "Around 105 AD, a Chinese official named Cai Lun found a way to make paper from tree bark, old cloth, and fishing nets.",
        "explain": "named는 '이름이 붙여진'이라는 뜻의 과거분사로, 앞에 있는 명사 official을 뒤에서 꾸밉니다. '채륜이라고 불리는 중국 관리'라는 뜻이에요.",
        "tip": "아이가 'named가 왜 동사가 아니냐?'라고 하면, 문장의 진짜 동사는 뒤에 있는 found이고 named는 '이름이 ~인'이라는 설명 덧붙임이라고 알려 주세요. 'who was named Cai Lun'을 줄인 표현이라고 보여 주면 이해가 쉬워요."
      },
      {
        "point": "명사를 꾸미는 to부정사 (a way to make paper)",
        "quote": "Around 105 AD, a Chinese official named Cai Lun found a way to make paper from tree bark, old cloth, and fishing nets.",
        "explain": "to make는 앞의 명사 a way를 꾸며 '종이를 만드는 방법'이라는 뜻을 더합니다. '명사 + to부정사'는 '~할 명사'로 해석하면 됩니다.",
        "tip": "아이가 'to make를 왜로 해석해요?'라고 물으면, '방법(a way)이란 무엇을 할 방법인지 말해 줘야 하므로 to make가 뒤에서 방법을 꾸민다'고 설명해 주세요. 같은 문장에서 명사와 to부정사를 묶어 읽게 해 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "중국 문자의 역사와 변천",
          "종이의 발명과 세계로의 확산",
          "유럽 필사본의 아름다움",
          "오늘날 종이를 아껴 쓰는 방법"
        ],
        "answer": 1,
        "explanation": "글은 종이가 없던 시절, 채륜이 종이를 만든 일, 종이가 아시아와 유럽으로 퍼진 과정을 차례로 설명해요.",
        "evidence": "Papermaking began in ancient China. ... The secret spread slowly along trade routes to Asia and the Middle East, and later to Europe.",
        "tip": "3번 '유럽의 양피지'는 종이와 비교하기 위해 잠깐 나온 소재일 뿐이에요. '처음(중국) → 퍼짐(아시아·유럽)'의 흐름을 시간 순서로 정리하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "종이는 처음부터 유럽에서 발명되었다.",
          "양피지는 식물을 재료로 만든 값싼 종이였다.",
          "채륜은 나무껍질, 헌 옷감, 물고기 그물로 종이를 만들었다.",
          "종이가 생기기 전에는 글을 쓰는 일이 빠르고 쉬웠다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 채륜이 나무껍질, 헌 옷감, 물고기 그물로 종이를 만들었다고 했어요. 종이는 중국에서 시작되었고, 양피지는 동물 가죽으로 만들었으며, 종이 이전의 필기는 느리고 비쌌어요.",
        "evidence": "Around 105 AD, a Chinese official named Cai Lun found a way to make paper from tree bark, old cloth, and fishing nets.",
        "tip": "2번 '양피지(parchment)'의 재료를 찾아 'animal skin(동물 가죽)'에 동그라미 치게 해 주세요. 1번은 'began in ancient China'와 정반대예요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 parchment의 의미로 가장 적절한 것은?",
        "options": [
          "나무껍질로 만든 종이",
          "돌에 새긴 글씨",
          "식물의 섬유로 만든 천",
          "동물 가죽으로 만든 필기 재료"
        ],
        "answer": 3,
        "explanation": "바로 뒤에 'made from animal skin(동물 가죽으로 만든)'이라고 설명되어 있어요.",
        "evidence": "Before paper arrived in Europe, people wrote on parchment made from animal skin.",
        "tip": "어려운 단어 뒤에 'made from ~'처럼 뜻을 풀어 주는 표현이 나오면 그 부분이 곧 힌트라고 알려 주세요."
      }
    ]
  },
  {
    "id": 9,
    "day": 5,
    "slot": 1,
    "topic": "환경",
    "level": "A2",
    "title": "Planting Trees in the City",
    "titleKo": "도시에 나무 심기",
    "text": "Cities are usually full of concrete buildings and busy roads. Where can you find nature in such a place? The answer may be on rooftops, along streets, and in small neighborhood parks.\n\nIn many cities, people are planting trees to make their neighborhoods better. Trees provide shade on hot summer days, so people do not need as much air conditioning. They also clean the air by catching dust and making _____. Studies even show that streets with trees are quieter and more pleasant for walking.\n\nTrees help our minds as well. According to one study, people who live near green spaces feel less stress and are more likely to take a walk or talk with neighbors. Children who play near trees also tend to be happier and more active.\n\nPlanting a tree takes only a little time, but its benefits last for decades. If every neighborhood plants even a few trees, our cities can become cooler, healthier, and friendlier places to live.",
    "translation": "도시는 보통 콘크리트 건물과 바쁜 도로로 가득 차 있습니다. 그런 곳에서 자연을 어디서 찾을 수 있을까요? 답은 지붕 위, 길가, 그리고 작은 동네 공원에 있을지 모릅니다.\n\n많은 도시에서 사람들은 동네를 더 살기 좋게 만들기 위해 나무를 심고 있습니다. 나무는 무더운 여름날 그늘을 제공하므로 사람들은 에어컨을 덜 켜도 됩니다. 나무는 또 먼지를 잡아 주고 산소를 만들어 공기를 깨끗하게 합니다. 연구에 따르면 나무가 있는 거리는 더 조용하고 걷기에 더 쾌적하다고 합니다.\n\n나무는 우리 마음에도 도움이 됩니다. 한 연구에 따르면, 녹지 근처에 사는 사람들은 스트레스를 덜 느끼고 산책을 하거나 이웃과 이야기를 나눌 가능성이 더 큽니다. 나무 근처에서 노는 아이들도 더 행복하고 더 활동적인 경향이 있습니다.\n\n나무 한 그루를 심는 데는 짧은 시간밖에 걸리지 않지만, 그 혜택은 수십 년 동안 이어집니다. 모든 동네가 나무를 몇 그루만이라도 심는다면, 우리 도시는 더 시원하고 더 건강하고 더 친근한 곳이 될 수 있습니다.",
    "vocab": [
      {
        "word": "concrete",
        "pos": "명사",
        "meaning": "콘크리트",
        "tip": "건물을 짓는 데 쓰는 회색의 단단한 재료예요."
      },
      {
        "word": "neighborhood",
        "pos": "명사",
        "meaning": "동네, 이웃 지역",
        "tip": "neighbor(이웃) + hood(지역)로 만들어진 단어예요."
      },
      {
        "word": "provide",
        "pos": "동사",
        "meaning": "제공하다",
        "tip": "provide A for B 또는 provide B with A(~에게 ~을 제공하다)로 써요. 여기서는 provide shade(그늘을 제공하다)예요."
      },
      {
        "word": "shade",
        "pos": "명사",
        "meaning": "그늘",
        "tip": "햇빛이 가려져 시원한 곳이에요. shadow(그림자)와 구별해요."
      },
      {
        "word": "pleasant",
        "pos": "형용사",
        "meaning": "쾌적한, 기분 좋은",
        "tip": "more pleasant for walking은 '걷기에 더 쾌적한'이에요."
      },
      {
        "word": "according to",
        "pos": "숙어",
        "meaning": "~에 따르면",
        "tip": "뒤에 연구·사람·보고서가 와서 정보의 출처를 밝혀요."
      },
      {
        "word": "benefit",
        "pos": "명사",
        "meaning": "혜택, 이득",
        "tip": "benefits last for decades는 '혜택이 수십 년간 이어진다'예요."
      },
      {
        "word": "decade",
        "pos": "명사",
        "meaning": "10년",
        "tip": "decades는 '수십 년'이에요. century(100년)와 함께 외워 두면 좋아요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 who (사람 + who + 동사)",
        "quote": "According to one study, people who live near green spaces feel less stress and are more likely to take a walk or talk with neighbors.",
        "explain": "who는 앞의 people을 꾸미는 주격 관계대명사이고, who 절 안에서 주어 역할을 합니다. 문장의 본동사는 who 뒤가 아니라 people에 이어지는 feel과 are예요.",
        "tip": "아이가 'people who live near green spaces'를 한 덩어리로 보지 못하면 괄호로 묶게 해 주세요. '녹지 근처에 사는 사람들'이라는 주어 덩어리를 찾은 뒤에야 진짜 동사(feel)가 나온다고 설명해 주세요."
      },
      {
        "point": "if 조건문 (If + 현재, 주어 + can + 동사원형)",
        "quote": "If every neighborhood plants even a few trees, our cities can become cooler, healthier, and friendlier places to live.",
        "explain": "if는 '만약 ~라면'이라는 조건을 나타내고, 뒤에는 그 조건이 이루어질 때 가능한 결과를 씁니다. 미래의 일이어도 if 절에는 현재시제(plants)를 쓰는 것이 규칙이에요.",
        "tip": "아이가 '미래 일인데 왜 if절에 will이 없나요?'라고 물으면, 'if절에는 현재, 결과 절에는 can/will'이라고 공식처럼 짚어 주세요. '나무를 심으면 → 더 시원해질 수 있다'로 두 덩어리로 나눠 읽게 해 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "도시에 나무를 심었을 때 얻는 여러 가지 이로움",
          "여름철 에어컨 사용을 줄이는 가전제품 사용법",
          "공원을 예쁘게 꾸미는 조경 기술",
          "도시 농장에서 채소를 기르는 방법"
        ],
        "answer": 0,
        "explanation": "나무가 그늘·깨끗한 공기·조용한 거리·마음의 안정 등 여러 이로움을 준다는 점을 설명하고 있어요.",
        "evidence": "Trees provide shade on hot summer days ... They also clean the air ... Trees help our minds as well.",
        "tip": "2번은 '에어컨'이라는 단어만 보고 고르는 오답이에요. 에어컨은 나무의 그늘 덕분에 덜 쓴다는 예시로만 나온다는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "나무 한 그루의 효과는 1년 정도만 이어진다.",
          "나무는 여름에 그늘을 줘서 에어컨을 덜 쓰게 돕는다.",
          "나무가 있는 거리는 나무가 없는 거리보다 시끄럽다.",
          "나무 근처에서 노는 아이들은 스트레스가 더 많다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 나무가 무더운 여름날 그늘을 제공해 에어컨을 덜 켜도 된다고 했어요. 나무가 있는 거리는 더 조용하고, 아이들은 더 행복하고 활동적이며, 효과는 수십 년간 이어져요.",
        "evidence": "Trees provide shade on hot summer days, so people do not need as much air conditioning.",
        "tip": "3번은 'quieter(더 조용한)'를 '시끄럽다'로 바꾼 오답이에요. 비교급 표현의 방향을 화살표로 표시해 확인하게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "plastic",
          "noise",
          "oxygen",
          "smoke"
        ],
        "answer": 2,
        "explanation": "나무가 공기를 깨끗하게 하는 방식은 먼지를 잡아 주고 산소(oxygen)를 만들어 내는 것이에요.",
        "evidence": "They also clean the air by catching dust and making _____.",
        "tip": "아이가 '나무가 만드는 것'을 떠올리지 못하면 '우리가 숨 쉬는 데 필요한 기체'라고 힌트를 주세요. plastic·noise·smoke는 모두 공기를 깨끗하게 하는 것과 반대예요."
      }
    ]
  },
  {
    "id": 10,
    "day": 5,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "Breakfast Around the World",
    "titleKo": "세계의 아침 식사",
    "text": "What did you eat for breakfast today? For many people, breakfast is a quick bowl of cereal or a cup of coffee. But in different countries, the first meal of the day can look very different.\n\nIn Japan, a traditional breakfast includes rice, miso soup, grilled fish, and a raw egg. It is a warm and healthy way to start a busy day. In Turkey, people enjoy a huge breakfast with many small dishes: cheese, olives, tomatoes, bread, and tea. Families often spend an hour or more eating together on weekends.\n\nIn Mexico, many people eat a spicy breakfast with eggs, beans, and tortillas. Some Mexicans even drink hot chocolate with their morning meal. In Egypt, a popular breakfast is ful medames, a warm dish made from beans cooked with oil and spices.\n\nNo matter what is on the table, breakfast has one thing {{in common}} around the world: it brings people energy and, often, a time to sit together before the day begins.",
    "translation": "오늘 아침에 무엇을 드셨나요? 많은 사람에게 아침 식사는 시리얼 한 그릇이나 커피 한 잔으로 간단히 때우는 끼니입니다. 그러나 나라마다 하루의 첫 식사는 아주 다르게 보일 수 있습니다.\n\n일본에서는 전통식 아침으로 밥, 미소 된장국, 생선구이, 날계란이 나옵니다. 바쁜 하루를 시작하기에 따뜻하고 건강한 방식이지요. 터키에서는 치즈, 올리브, 토마토, 빵, 차 같은 여러 가지 작은 접시를 곁들인 푸짐한 아침을 즐깁니다. 가족들은 주말에 한 시간 이상 함께 식사하기도 합니다.\n\n멕시코에서는 많은 사람이 달걀, 콩, 또르띠야가 곁들여진 매콤한 아침을 먹습니다. 어떤 멕시코 사람들은 아침 식사와 함께 뜨거운 초콜릿을 마시기도 합니다. 이집트에서 인기 있는 아침은 기름과 향신료를 넣고 끓인 콩 요리인 풀 메담메스입니다.\n\n식탁 위에 무엇이 있든, 아침 식사는 전 세계 어디서나 한 가지 공통점이 있습니다. 바로 사람들에게 에너지를 주고, 흔히 하루가 시작되기 전 함께 앉아 있을 시간을 준다는 것입니다.",
    "vocab": [
      {
        "word": "include",
        "pos": "동사",
        "meaning": "포함하다",
        "tip": "a traditional breakfast includes ~는 '전통 아침에는 ~이 포함된다'예요."
      },
      {
        "word": "raw",
        "pos": "형용사",
        "meaning": "익히지 않은, 날것의",
        "tip": "a raw egg는 '날계란'이에요. cooked(익힌)의 반대말이에요."
      },
      {
        "word": "dish",
        "pos": "명사",
        "meaning": "요리, 음식(접시에 담긴 것)",
        "tip": "many small dishes는 '여러 가지 작은 요리'예요. 접시라는 뜻도 있어요."
      },
      {
        "word": "spicy",
        "pos": "형용사",
        "meaning": "매콤한, 양념이 강한",
        "tip": "spice(향신료)의 형용사형이에요."
      },
      {
        "word": "meal",
        "pos": "명사",
        "meaning": "끼니, 식사",
        "tip": "the first meal of the day는 '하루의 첫 식사'예요."
      },
      {
        "word": "spice",
        "pos": "명사",
        "meaning": "향신료",
        "tip": "cooked with oil and spices는 '기름과 향신료로 조리한'이에요."
      },
      {
        "word": "in common",
        "pos": "숙어",
        "meaning": "공통으로, 공통점으로",
        "tip": "have one thing in common은 '한 가지 공통점이 있다'예요."
      },
      {
        "word": "energy",
        "pos": "명사",
        "meaning": "에너지, 기운",
        "tip": "brings people energy는 '사람들에게 기운을 준다'예요."
      }
    ],
    "grammar": [
      {
        "point": "과거분사구가 명사를 뒤에서 꾸미기 (a dish made from beans)",
        "quote": "In Egypt, a popular breakfast is ful medames, a warm dish made from beans cooked with oil and spices.",
        "explain": "made from은 '~으로 만들어진'이라는 뜻의 과거분사구로, 앞의 a warm dish를 꾸밉니다. cooked with oil and spices도 beans를 뒤에서 꾸며 '기름과 향신료로 조리한 콩'이라는 뜻이에요.",
        "tip": "아이가 'made와 cooked가 동사인가요?'라고 물으면, 이 절의 진짜 동사는 is이고 made/cooked는 '만들어진/조리된'이라는 설명이라고 알려 주세요. 'which is made from'에서 which is가 줄어든 형태라고 보여 주면 쉬워요."
      },
      {
        "point": "명사를 꾸미는 to부정사 (a way to start a busy day)",
        "quote": "It is a warm and healthy way to start a busy day.",
        "explain": "to start는 앞의 명사 a way를 꾸며 '하루를 시작하는 방법'이라는 뜻을 더합니다. 'It is + 명사 + to부정사'는 '~하는 것은 …이다'로 해석해요.",
        "tip": "아이가 to start를 '시작하기 위해'라는 목적으로만 해석하면, 여기서는 '방법(a way)'이 어떤 방법인지 설명해 주는 역할이라고 짚어 주세요. '하루를 시작하는 방법'으로 묶어 읽게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "아침 식사를 거르면 생기는 건강 문제",
          "일본 요리와 터키 요리의 공통점",
          "건강에 좋은 식재료를 고르는 방법",
          "세계 여러 나라의 다양한 아침 식사 문화"
        ],
        "answer": 3,
        "explanation": "일본, 터키, 멕시코, 이집트의 아침 식사를 소개하고, 나라마다 달라도 모두 에너지와 함께하는 시간을 준다고 정리해요.",
        "evidence": "But in different countries, the first meal of the day can look very different. ... breakfast has one thing in common around the world",
        "tip": "2번처럼 두 나라만 비교한 선택지는 글 전체를 아우르지 못해요. '여러 나라'가 반복되는지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "터키 사람들은 주말에 여러 가지 작은 접시로 아침을 한 시간 이상 먹기도 한다.",
          "멕시코 사람들은 아침에 뜨거운 초콜릿을 절대 마시지 않는다.",
          "이집트의 풀 메담메스는 생선으로 만든 음식이다.",
          "일본의 전통 아침에는 날계란이 빠진다."
        ],
        "answer": 0,
        "explanation": "둘째 문단에서 터키 가족들은 주말에 한 시간 이상 함께 아침을 먹기도 한다고 했어요. 일본 아침엔 날계란이 있고, 멕시코 사람은 초콜릿을 마시기도 하며, 풀 메담메스는 콩 요리예요.",
        "evidence": "Families often spend an hour or more eating together on weekends.",
        "tip": "1번처럼 '절대 ~않는다'는 단정어가 있으면 본문에 'some(어떤 사람들은)' 같은 표현이 있는지 확인하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 in common의 의미로 가장 적절한 것은?",
        "options": [
          "매우 드물게",
          "공통으로",
          "비밀리에",
          "값싸게"
        ],
        "answer": 1,
        "explanation": "'나라가 다르고 식탁 위의 음식이 달라도' 아침 식사에는 '한 가지 공통점'이 있다고 했으므로 '공통으로'가 알맞아요.",
        "evidence": "No matter what is on the table, breakfast has one thing in common around the world",
        "tip": "아이가 관용 표현을 모르면 'have + one thing + in common' 전체를 '한 가지 공통점을 가지고 있다'라는 덩어리로 외우게 해 주세요."
      }
    ]
  },
  {
    "id": 11,
    "day": 6,
    "slot": 1,
    "topic": "기술",
    "level": "B1",
    "title": "The First Computer Bug",
    "titleKo": "최초의 컴퓨터 버그",
    "text": "Have you ever wondered why computer problems are called 'bugs'? The story goes back to the 1940s, when computers were huge machines that filled an entire room.\n\nOne day in 1947, a team of engineers at Harvard University was working on an early computer called the Mark II. Suddenly, the machine stopped working. The engineers searched carefully for the problem. To their surprise, they found a real moth stuck inside the machine! The insect's wings were blocking the machine's parts.\n\nThe team removed the moth and taped it into their logbook. Next to it, they wrote, 'First actual case of bug being found.' The word 'bug' had been used before to describe technical problems, but this funny accident made the {{term}} famous.\n\nToday, computer scientists still talk about finding and fixing bugs when they write programs. And the moth? It is now kept in a museum for visitors to see.",
    "translation": "컴퓨터의 문제를 왜 '버그(bug)'라고 부르는지 궁금해 본 적 있나요? 그 이야기는 컴퓨터가 방 하나를 가득 채울 만큼 거대한 기계였던 1940년대로 거슬러 올라갑니다.\n\n1947년 어느 날, 하버드 대학교의 기술자 팀이 마크 II라는 초기 컴퓨터를 작업하고 있었습니다. 갑자기 기계가 작동을 멈췄습니다. 기술자들은 문제를 찾기 위해 꼼꼼히 살폈습니다. 놀랍게도 그들은 기계 안에 진짜 나방이 끼어 있는 것을 발견했습니다! 나방의 날개가 기계 부품을 막고 있었던 것입니다.\n\n팀은 나방을 꺼내 기록장에 테이프로 붙였습니다. 그 옆에는 '실제로 버그가 발견된 첫 사례'라고 적었습니다. '버그'라는 단어는 이전에도 기술적 문제를 가리키는 데 쓰인 적이 있었지만, 이 재미있는 사건이 그 용어를 유명하게 만들었습니다.\n\n오늘날에도 컴퓨터 과학자들은 프로그램을 짤 때 버그를 찾아 고치는 이야기를 합니다. 그리고 그 나방은요? 지금은 박물관에 보관되어 관람객들이 볼 수 있습니다.",
    "vocab": [
      {
        "word": "bug",
        "pos": "명사",
        "meaning": "(컴퓨터) 오류, 버그; 벌레",
        "tip": "원래 '벌레'라는 뜻이지만 컴퓨터에서는 '프로그램 오류'를 뜻해요."
      },
      {
        "word": "go back to",
        "pos": "숙어",
        "meaning": "~로 거슬러 올라가다",
        "tip": "The story goes back to the 1940s는 '그 이야기는 1940년대로 거슬러 올라간다'예요."
      },
      {
        "word": "entire",
        "pos": "형용사",
        "meaning": "전체의, 온",
        "tip": "an entire room은 '방 하나 전체'라는 뜻이에요."
      },
      {
        "word": "engineer",
        "pos": "명사",
        "meaning": "기술자, 엔지니어",
        "tip": "a team of engineers는 '기술자 팀'이에요."
      },
      {
        "word": "moth",
        "pos": "명사",
        "meaning": "나방",
        "tip": "불빛에 날아드는 곤충이에요. butterfly(나비)와 구별해요."
      },
      {
        "word": "stuck",
        "pos": "형용사",
        "meaning": "끼인, 갇힌",
        "tip": "stick의 과거분사로 '안에 끼어 버린' 상태예요."
      },
      {
        "word": "remove",
        "pos": "동사",
        "meaning": "치우다, 제거하다",
        "tip": "removed the moth는 '나방을 꺼냈다'예요."
      },
      {
        "word": "term",
        "pos": "명사",
        "meaning": "용어",
        "tip": "made the term famous는 '그 용어를 유명하게 만들었다'예요. '기간'이라는 뜻도 있어요."
      }
    ],
    "grammar": [
      {
        "point": "과거완료 (had + 과거분사: 과거보다 더 이전에)",
        "quote": "The word 'bug' had been used before to describe technical problems, but this funny accident made the term famous.",
        "explain": "had + 과거분사는 과거의 어떤 시점보다 더 이전에 일어난 일을 나타냅니다. '버그'라는 말이 이미 이전에 쓰인 적이 있었고, 그다음에 이 사건이 있었다는 순서를 보여 줘요.",
        "tip": "아이가 'used'면 그냥 과거 아닌가요?'라고 하면, 타임라인을 그려서 [단어가 먼저 쓰임] → [1947년 나방 사건] 순서를 보여 주세요. 더 먼저 일어난 쪽에 had been을 쓴다고 설명해 주면 좋아요."
      },
      {
        "point": "To one's surprise (~하게도, 놀랍게도)",
        "quote": "To their surprise, they found a real moth stuck inside the machine!",
        "explain": "To + 사람의 감정(surprise, joy, sadness)은 '~하게도'라는 뜻으로, 문장 맨 앞에서 그 일에 대한 반응을 나타냅니다. found a real moth stuck는 '나방이 끼어 있는 것을 발견했다'는 뜻이에요.",
        "tip": "아이가 'to가 왜 앞에 있나요?'라고 물으면, 'to + 감정'은 '~하게도'라는 굳어진 표현이라고 알려 주세요. 'To my surprise(놀랍게도)', 'To our joy(기쁘게도)'로 바꿔 연습해 보게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글에서 글쓴이가 전하려는 바로 가장 적절한 것은?",
        "options": [
          "나방과 해충을 없애는 여러 가지 방법",
          "초기 컴퓨터와 오늘날 컴퓨터의 성능 비교",
          "컴퓨터 오류를 '버그'라고 부르게 된 재미있는 유래",
          "하버드 대학교에서 컴퓨터를 가르치는 방법"
        ],
        "answer": 2,
        "explanation": "글은 1947년 마크 II 컴퓨터에서 진짜 나방이 발견된 사건이 '버그'라는 용어를 유명하게 만든 이야기를 들려주고 있어요.",
        "evidence": "Have you ever wondered why computer problems are called 'bugs'? ... this funny accident made the term famous.",
        "tip": "첫 문장이 글의 목적을 알려 주는 질문이라는 점을 짚어 주세요. 'why ~ called bugs?'에 답하는 선택지가 정답이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "나방이 부품을 막았지만 기계는 계속 잘 작동했다.",
          "'버그'라는 단어는 이 사건 전에는 전혀 쓰인 적이 없었다.",
          "그 나방은 지금 버려져서 존재하지 않는다.",
          "1947년 하버드의 마크 II 컴퓨터에서 진짜 나방이 발견되었다."
        ],
        "answer": 3,
        "explanation": "둘째 문단에서 1947년 마크 II 안에서 진짜 나방이 발견됐다고 했어요. 나방 때문에 기계가 멈췄고, '버그'는 이전에도 쓰인 적이 있으며, 나방은 박물관에 보관되어 있어요.",
        "evidence": "One day in 1947, a team of engineers at Harvard University was working on an early computer called the Mark II. ... they found a real moth stuck inside the machine!",
        "tip": "2번의 '전혀'가 함정이에요. 본문의 'had been used before(이전에도 쓰인 적이 있었다)'를 찾아 표시하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 term의 의미로 가장 적절한 것은?",
        "options": [
          "용어",
          "학기",
          "기간",
          "조건"
        ],
        "answer": 0,
        "explanation": "앞 문장에서 '버그'라는 단어를 언급하고, 이 사건이 '그 용어'를 유명하게 만들었다고 했으므로 '용어'가 정답이에요.",
        "evidence": "The word 'bug' had been used before to describe technical problems, but this funny accident made the term famous.",
        "tip": "term은 '기간·학기'로도 많이 쓰여서 3번을 고르기 쉬워요. 앞 문장의 The word 'bug'와 term이 같은 대상을 가리킨다는 점을 연결해 주세요."
      }
    ]
  },
  {
    "id": 12,
    "day": 6,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "A2",
    "title": "The Boy Who Collected Bottle Caps",
    "titleKo": "병뚜껑을 모으던 소년",
    "text": "Junho lived in a small town by the sea. While other children played soccer, Junho spent his free time picking up bottle caps on the beach. He kept them in a big glass jar and sorted them by color. His friends laughed at him and called it a useless hobby.\n\nOne summer, a heavy storm hit the town. Waves pushed tons of trash onto the shore—plastic bottles, fishing nets, and bottle caps. The beach was a mess, and the town did not have enough money to clean it up quickly.\n\nJunho had an idea. He called his friends and neighbors to a meeting at the beach. 'A bottle cap is tiny, but ten thousand caps make a mountain,' he said. He showed them how easy it was to collect caps in a bucket. On Saturday, more than a hundred people came.\n\nBy evening, the beach looked almost new. The mayor, who was watching, asked Junho to become the town's first 'young environment mayor.' Junho smiled. His 'useless hobby' had finally found its {{purpose}}.",
    "translation": "준호는 바닷가의 작은 마을에 살았다. 다른 아이들이 축구를 할 때, 준호는 여가 시간에 해변에서 병뚜껑을 줍는 데 시간을 보냈다. 그는 그것들을 큰 유리병에 담아 색깔별로 정리했다. 친구들은 그를 비웃으며 쓸모없는 취미라고 불렀다.\n\n어느 여름, 큰 폭풍이 마을을 덮쳤다. 파도가 플라스틱 병, 그물, 병뚜껑 같은 쓰레기 수 톤을 해안으로 밀어냈다. 해변은 아수라장이었고, 마을에는 그것을 빨리 치울 돈이 충분하지 않았다.\n\n준호에게 좋은 생각이 떠올랐다. 그는 친구들과 이웃을 해변 모임에 불렀다. \"병뚜껑 하나는 작지만, 만 개가 모이면 산이 돼요.\"라고 그는 말했다. 그는 양동이에 뚜껑을 모으는 일이 얼마나 쉬운지 보여 주었다. 토요일에는 백 명이 넘는 사람이 모였다.\n\n저녁이 될 무렵 해변은 거의 새것처럼 보였다. 지켜보고 있던 시장은 준호에게 마을 최초의 '어린 환경 시장'이 되어 달라고 부탁했다. 준호는 웃었다. 그의 '쓸모없는 취미'가 마침내 제 목적을 찾은 것이다.",
    "vocab": [
      {
        "word": "bottle cap",
        "pos": "명사",
        "meaning": "병뚜껑",
        "tip": "제목과 첫 문단의 핵심 소재예요. cap은 '모자'라는 뜻도 있어요."
      },
      {
        "word": "sort",
        "pos": "동사",
        "meaning": "분류하다, 정리하다",
        "tip": "sorted them by color는 '색깔별로 분류했다'예요."
      },
      {
        "word": "useless",
        "pos": "형용사",
        "meaning": "쓸모없는",
        "tip": "use(쓰임) + less(없는)로 만들어진 단어예요. useful의 반대말이에요."
      },
      {
        "word": "storm",
        "pos": "명사",
        "meaning": "폭풍",
        "tip": "a heavy storm은 '큰 폭풍'이에요."
      },
      {
        "word": "shore",
        "pos": "명사",
        "meaning": "해안, 물가",
        "tip": "onto the shore는 '해안으로'라는 뜻이에요."
      },
      {
        "word": "trash",
        "pos": "명사",
        "meaning": "쓰레기",
        "tip": "tons of trash는 '수 톤의 쓰레기'예요. garbage와 비슷한 말이에요."
      },
      {
        "word": "mayor",
        "pos": "명사",
        "meaning": "시장(마을의 우두머리)",
        "tip": "마을을 대표하는 사람이에요. '시장(상점)'이 아니에요."
      },
      {
        "word": "purpose",
        "pos": "명사",
        "meaning": "목적, 쓸모",
        "tip": "found its purpose는 '제 목적을 찾았다'예요."
      }
    ],
    "grammar": [
      {
        "point": "접속사 while과 spend + 시간 + -ing",
        "quote": "While other children played soccer, Junho spent his free time picking up bottle caps on the beach.",
        "explain": "while은 '~하는 동안'이라는 뜻으로 두 일이 동시에 일어남을 나타냅니다. spend + 시간 + -ing는 '~하며 시간을 보내다'라는 뜻이에요.",
        "tip": "아이가 'picking을 왜 써요?'라고 물으면, spend 뒤에 '무엇을 하며'가 오면 동명사(-ing)가 온다고 알려 주세요. '축구를 하는 동안 → 병뚜껑을 줍으며 시간을 보냈다'로 두 덩어리로 끊어 읽게 해 주세요."
      },
      {
        "point": "관계대명사 who 계속적 용법과 ask + 목적어 + to부정사",
        "quote": "The mayor, who was watching, asked Junho to become the town's first 'young environment mayor.'",
        "explain": "콤마 뒤 who was watching은 '지켜보고 있던'이라는 뜻으로 앞의 the mayor를 덧붙여 설명합니다. ask + 목적어 + to부정사는 '~에게 …하라고 요청하다'라는 뜻이에요.",
        "tip": "아이가 'asked Junho to become'을 '준호가 시장에게 부탁했다'로 반대로 해석하면, ask 뒤에 사람(Junho)이 먼저 오면 '준호에게 부탁했다'는 뜻이라고 짚어 주세요. '부탁하는 사람은 시장'이라는 점을 주어에서 확인하게 해 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "태풍이 해안 마을에 남긴 피해 복구 비용",
          "무용하다고 놀림받던 취미로 해변을 살린 소년의 이야기",
          "마을 시장 선거에 나가려는 아이의 이야기",
          "바다 생물을 보호하는 여러 가지 방법"
        ],
        "answer": 1,
        "explanation": "병뚜껑을 줍는 취미를 '쓸모없다'고 놀림받던 준호가 그 취미로 해변 쓰레기를 줄이고 '어린 환경 시장'이 된 이야기예요.",
        "evidence": "His 'useless hobby' had finally found its purpose.",
        "tip": "2번은 글의 소재(태풍)만 보고 고른 오답이에요. '누가(준호) 무엇을 했는지(병뚜껑 줍기 → 해변 정화)'가 중심이라고 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "준호의 친구들은 그의 취미를 멋지다고 칭찬했다.",
          "마을에는 해변을 금방 치울 만큼 돈이 충분했다.",
          "준호는 병뚜껑을 색깔별로 정리했다.",
          "토요일 모임에 참석한 사람은 열 명뿐이었다."
        ],
        "answer": 2,
        "explanation": "첫 문단에서 준호가 병뚜껑을 색깔별로 분류했다고 했어요. 친구들은 '쓸모없다'고 놀렸고, 마을에는 돈이 부족했으며, 백 명이 넘는 사람이 모였어요.",
        "evidence": "He kept them in a big glass jar and sorted them by color.",
        "tip": "3번은 본문의 'more than a hundred(100명이 넘는)'를 '10명뿐'으로 바꾼 오답이에요. 숫자를 찾아 동그라미 치게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 purpose의 의미로 가장 적절한 것은?",
        "options": [
          "문제",
          "규칙",
          "비용",
          "목적, 쓸모"
        ],
        "answer": 3,
        "explanation": "'쓸모없는 취미'라고 놀림받던 일이 마침내 '제 목적(쓸모)'을 찾았다는 문장이에요.",
        "evidence": "His 'useless hobby' had finally found its purpose.",
        "tip": "바로 앞의 'useless(쓸모없는)'와 반대되는 말이 마지막에 나온다는 점을 연결해 보게 해 주세요."
      }
    ]
  },
  {
    "id": 13,
    "day": 7,
    "slot": 1,
    "topic": "과학",
    "level": "A2",
    "title": "How Do Fish Breathe Underwater?",
    "titleKo": "물고기는 어떻게 물속에서 숨을 쉴까?",
    "text": "Fish live in water, but like humans, they need oxygen to stay alive. So how do they get oxygen from water? The answer is their gills.\n\nGills are special organs on both sides of a fish's head. They are made of many thin layers, like the pages of a book. When a fish opens its mouth and takes in water, the water flows over the _____. Oxygen in the water passes into the fish's blood through these thin layers, while waste goes back out into the water.\n\nYou can sometimes see fish opening and closing their mouths quickly. They are not drinking. They are pumping water over their gills to get enough oxygen.\n\nSome fish are very good at this. A shark must keep swimming so that water continues to move over its gills. Other fish, like goldfish, can breathe even in water with very little oxygen for a short time. Next time you watch a fish in a tank, look closely at its gill covers moving.",
    "translation": "물고기는 물속에 살지만 인간처럼 살아 있으려면 산소가 필요합니다. 그렇다면 물고기는 물에서 어떻게 산소를 얻을까요? 정답은 아가미입니다.\n\n아가미는 물고기 머리 양쪽에 있는 특별한 기관입니다. 책의 페이지처럼 얇은 층이 여러 겹으로 되어 있습니다. 물고기가 입을 열고 물을 들이마시면 물이 아가미를 지나 흐릅니다. 물속의 산소는 이 얇은 층을 통해 물고기의 피 속으로 들어가고, 노폐물은 다시 물속으로 나갑니다.\n\n가끔 물고기가 입을 빠르게 열고 닫는 모습을 볼 수 있습니다. 그것은 물을 마시는 것이 아닙니다. 산소를 충분히 얻기 위해 아가미 위로 물을 펌프질하듯 보내는 것입니다.\n\n어떤 물고기는 이것을 아주 잘합니다. 상어는 아가미 위로 물이 계속 흐르도록 쉬지 않고 헤엄쳐야 합니다. 반면 금붕어 같은 물고기는 산소가 아주 적은 물에서도 짧은 시간 동안 숨을 쉴 수 있습니다. 다음에 수조 속 물고기를 볼 때, 아가미 덮개가 움직이는 모습을 가까이서 살펴보세요.",
    "vocab": [
      {
        "word": "gill",
        "pos": "명사",
        "meaning": "아가미",
        "tip": "물고기가 물속에서 숨을 쉬게 하는 기관이에요. 빈칸 문제의 정답 단어예요."
      },
      {
        "word": "organ",
        "pos": "명사",
        "meaning": "기관(몸의 일부)",
        "tip": "심장·폐처럼 몸에서 특정 일을 하는 부분이에요. '오르간(악기)'이라는 뜻도 있어요."
      },
      {
        "word": "layer",
        "pos": "명사",
        "meaning": "층",
        "tip": "many thin layers는 '많은 얇은 층'이에요. 4번 지문에서도 나온 단어예요."
      },
      {
        "word": "flow",
        "pos": "동사",
        "meaning": "흐르다",
        "tip": "the water flows over the gills는 '물이 아가미 위로 흐른다'예요."
      },
      {
        "word": "waste",
        "pos": "명사",
        "meaning": "노폐물, 쓰레기",
        "tip": "waste goes back out은 '노폐물이 다시 나간다'예요."
      },
      {
        "word": "pump",
        "pos": "동사",
        "meaning": "펌프질하다, 밀어내다",
        "tip": "pumping water over their gills는 '아가미 위로 물을 밀어 보내는'이에요."
      },
      {
        "word": "tank",
        "pos": "명사",
        "meaning": "수조, 물탱크",
        "tip": "a fish in a tank는 '수조 속 물고기'예요."
      },
      {
        "word": "breathe",
        "pos": "동사",
        "meaning": "숨을 쉬다",
        "tip": "발음은 /briːð/로, 명사 breath(/breθ/)와 구별해요."
      }
    ],
    "grammar": [
      {
        "point": "지각동사 see + 목적어 + 동사원형/-ing (~하는 것을 보다)",
        "quote": "You can sometimes see fish opening and closing their mouths quickly.",
        "explain": "see는 지각동사로, 'see + 목적어 + 동사원형'은 '~가 …하는 것을 보다', 'see + 목적어 + -ing'는 '~가 …하고 있는 것을 보다'라는 뜻입니다. 여기서는 입을 열고 닫는 동작이 진행 중인 모습이라 opening and closing을 썼어요.",
        "tip": "아이가 'opening이 왜 갑자기 나와요?'라고 물으면, see 뒤에 fish(목적어) 다음에 동사가 -ing로 오면 '~하고 있는 걸 봤다'는 뜻이라고 설명해 주세요. 'I saw him run.'과 'I saw him running.'의 차이를 보여 주면 이해가 빨라요."
      },
      {
        "point": "so that + 주어 + 동사 (~하기 위해, ~하도록)",
        "quote": "A shark must keep swimming so that water continues to move over its gills.",
        "explain": "so that은 '~하도록, ~하기 위해'라는 목적을 나타내며 뒤에 완전한 문장(주어+동사)이 옵니다. '물이 계속 아가미 위로 흐르도록 상어는 쉬지 않고 헤엄쳐야 한다'는 뜻이에요.",
        "tip": "아이가 so that을 '그래서'로만 읽으면, 'so + 결과(~해서)'와 'so that + 목적(~하도록)'을 구별해 주세요. 상어가 헤엄치는 목적이 '물이 계속 흐르게 하기 위해서'임을 물어보며 확인하게 해 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "물고기가 아가미로 물속에서 숨을 쉬는 방법",
          "상어와 금붕어의 먹이 차이",
          "수조를 깨끗하게 관리하는 방법",
          "물고기가 물을 마시는 이유"
        ],
        "answer": 0,
        "explanation": "첫 문단의 질문('물고기는 물에서 어떻게 산소를 얻을까?')에 답으로 아가미의 구조와 작동 방식을 설명하고 있어요.",
        "evidence": "So how do they get oxygen from water? The answer is their gills. ... the water flows over the _____. Oxygen in the water passes into the fish's blood through these thin layers",
        "tip": "4번을 고르면 본문의 'They are not drinking(그들은 물을 마시는 게 아니다)'을 찾아 밑줄 치게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "금붕어는 산소가 아주 적은 물에서 단 1초도 견디지 못한다.",
          "물고기의 아가미는 책의 페이지처럼 얇은 층으로 되어 있다.",
          "물고기가 입을 빠르게 여닫는 것은 물을 마시기 위해서다.",
          "상어는 가만히 멈춰 있어도 아가미로 계속 산소를 얻을 수 있다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 아가미는 책의 페이지처럼 얇은 층이 여러 겹으로 되어 있다고 했어요. 입을 여닫는 건 물을 밀어내는 것이고, 상어는 계속 헤엄쳐야 하며, 금붕어는 짧은 시간 동안은 산소가 적은 물에서도 견뎌요.",
        "evidence": "They are made of many thin layers, like the pages of a book.",
        "tip": "4번은 'must keep swimming(계속 헤엄쳐야 한다)'과 반대이고, 1번은 'for a short time(짧은 시간 동안)'이 있음을 놓친 함정이에요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "fins",
          "eyes",
          "gills",
          "scales"
        ],
        "answer": 2,
        "explanation": "물고기가 입으로 물을 들이마시면 그 물이 아가미(gills)를 지나 흐르며, 산소가 피로 들어가요.",
        "evidence": "When a fish opens its mouth and takes in water, the water flows over the _____. Oxygen in the water passes into the fish's blood through these thin layers",
        "tip": "지느러미(fins), 비늘(scales)은 산소를 옮기는 기관이 아니에요. 'through these thin layers(이 얇은 층을 통해)'가 가리키는 것이 아가미라는 점을 연결해 주세요."
      }
    ]
  },
  {
    "id": 14,
    "day": 7,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "Holi: The Festival of Colors",
    "titleKo": "홀리: 색깔의 축제",
    "text": "Spring is a time of new life in India, and people celebrate it with a holiday called Holi. Holi is often called the 'Festival of Colors' because of one special tradition: people throw colorful powder at each other.\n\nOn the morning of Holi, families and friends gather outside with bags of bright powder—red, yellow, green, blue, and pink. They chase each other and cover everyone in color. Laughing children, grandparents, and strangers on the street all join in. By the end of the day, no one stays clean!\n\nHoli also has a deeper meaning. It celebrates the victory of good over evil and the arrival of spring. People forget old arguments and forgive each other on this day. They also share sweets and cold drinks to cool down after playing in the sun.\n\nHoli breaks the rules of everyday life for one day. Rich or poor, young or old, everyone becomes part of the same colorful crowd. That is why people say Holi is more than a festival—it is a day when everyone is {{equal}}.",
    "translation": "봄은 인도에서 새 생명이 움트는 계절이며, 사람들은 홀리라는 명절로 봄을 축하합니다. 홀리는 사람들이 서로에게 색색의 가루를 뿌리는 특별한 전통 때문에 흔히 '색깔의 축제'라고 불립니다.\n\n홀리 아침이 되면 가족과 친구들이 빨강, 노랑, 초록, 파랑, 분홍 같은 밝은 가루가 든 봉지를 들고 밖에 모입니다. 그들은 서로를 쫓아다니며 모두를 색으로 뒤덮습니다. 웃음 짓는 아이들, 조부모님, 길거리의 낯선 사람들까지 모두 어울립니다. 하루가 끝날 무렵에는 누구도 깨끗하게 남아 있지 않습니다!\n\n홀리에는 더 깊은 의미도 있습니다. 좋음이 악을 이긴 승리와 봄의 도래를 축하하는 것입니다. 사람들은 이날 옛 다툼을 잊고 서로를 용서합니다. 또한 햇볕 아래에서 놀다가 몸을 식히려고 단 음식과 차가운 음료를 나눕니다.\n\n홀리는 하루 동안 일상의 규칙을 깨뜨립니다. 부자든 가난한 사람이든, 어리든 늙었든, 모두가 같은 색깔의 무리의 일부가 됩니다. 그래서 사람들은 홀리가 단순한 축제 이상, 모두가 평등한 날이라고 말합니다.",
    "vocab": [
      {
        "word": "powder",
        "pos": "명사",
        "meaning": "가루",
        "tip": "colorful powder는 '색색의 가루'예요."
      },
      {
        "word": "chase",
        "pos": "동사",
        "meaning": "쫓아다니다",
        "tip": "chase each other는 '서로를 쫓아다니다'예요."
      },
      {
        "word": "stranger",
        "pos": "명사",
        "meaning": "낯선 사람, 모르는 사람",
        "tip": "strange(낯선) + r(사람)로 만들어진 단어예요."
      },
      {
        "word": "join in",
        "pos": "숙어",
        "meaning": "함께 참여하다, 어울리다",
        "tip": "all join in은 '모두 함께 어울린다'예요."
      },
      {
        "word": "victory",
        "pos": "명사",
        "meaning": "승리",
        "tip": "the victory of good over evil은 '선이 악을 이긴 승리'예요."
      },
      {
        "word": "forgive",
        "pos": "동사",
        "meaning": "용서하다",
        "tip": "forgive each other는 '서로를 용서하다'예요."
      },
      {
        "word": "argument",
        "pos": "명사",
        "meaning": "다툼, 말다툼",
        "tip": "forget old arguments는 '옛 다툼을 잊다'예요."
      },
      {
        "word": "equal",
        "pos": "형용사",
        "meaning": "평등한, 동등한",
        "tip": "everyone is equal은 '모두가 평등하다'예요. 밑줄 친 단어 문제의 정답이에요."
      }
    ],
    "grammar": [
      {
        "point": "수동태 (is called ~)와 because of + 명사",
        "quote": "Holi is often called the 'Festival of Colors' because of one special tradition: people throw colorful powder at each other.",
        "explain": "is called는 '~라고 불린다'라는 수동태이고, because of 뒤에는 명사(구)가 옵니다. because 뒤에 문장(주어+동사)이 오는 것과 구별해야 해요. 여기서는 one special tradition이라는 명사구가 왔어요.",
        "tip": "아이가 because와 because of를 헷갈리면, '뒤에 문장이 오면 because, 명사만 오면 because of'라고 구별해 주세요. 'because of the rain(비 때문에)'과 'because it rained(비가 왔기 때문에)'를 짝지어 비교해 보게 하면 좋아요."
      },
      {
        "point": "관계부사 when (~하는 날, 때)",
        "quote": "That is why people say Holi is more than a festival—it is a day when everyone is equal.",
        "explain": "when은 앞의 명사 a day를 받아 '모두가 평등한 날'처럼 시간을 설명해 주는 관계부사입니다. a day when ~은 '~하는 날'로 해석하면 됩니다.",
        "tip": "아이가 when을 '언제'라는 의문사로만 알면, 앞에 'day, time, moment' 같은 시간 명사가 있으면 '~하는 날/때'로 이어 주는 역할이라고 알려 주세요. 'a day when = a day on which'로 바꿔 보여 주면 이해가 쉬워요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "인도의 전통 음식과 음료의 종류",
          "봄철에 건강을 지키는 방법",
          "세계 여러 나라의 비슷한 축제 비교",
          "인도 봄 축제 홀리의 전통과 그 의미"
        ],
        "answer": 3,
        "explanation": "홀리에서 색 가루를 뿌리는 전통(1~2문단)과 선의 승리·용서·평등이라는 의미(3~4문단)를 함께 설명하고 있어요.",
        "evidence": "Holi is often called the 'Festival of Colors' ... Holi also has a deeper meaning. ... it is a day when everyone is equal.",
        "tip": "1번의 '음식과 음료'는 셋째 문단에 잠깐 나오는 소재일 뿐이에요. '전통'과 '의미' 두 낱말이 선택지에 함께 있는지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "홀리에는 사람들이 서로에게 색색의 가루를 뿌린다.",
          "홀리에는 가족과 친구들만 참여하고 낯선 사람은 빠진다.",
          "홀리는 악이 선을 이긴 것을 기념하는 날이다.",
          "홀리에는 사람들이 평소보다 규칙을 더 엄격하게 지킨다."
        ],
        "answer": 0,
        "explanation": "둘째 문단에서 사람들이 색 가루를 서로에게 뿌리고, 낯선 사람까지 모두 참여한다고 했어요. 홀리는 '선이 악을 이긴' 날이고, 일상의 규칙을 깨는 날이에요.",
        "evidence": "people throw colorful powder at each other. ... They chase each other and cover everyone in color.",
        "tip": "3번은 'good'과 'evil'의 순서를 바꾼 함정이에요. 문장을 소리 내어 읽으며 '선이 악을 이긴다'는 순서를 확인하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 equal의 의미로 가장 적절한 것은?",
        "options": [
          "부유한",
          "평등한",
          "서로 다른",
          "조용한"
        ],
        "answer": 1,
        "explanation": "바로 앞 문장에서 '부자든 가난한 사람이든, 어리든 늙었든 모두가 같은 무리가 된다'고 했으므로 '평등한'이 알맞아요.",
        "evidence": "Rich or poor, young or old, everyone becomes part of the same colorful crowd.",
        "tip": "아이가 'same colorful crowd(같은 색깔의 무리)'라는 표현을 단서로 삼게 해 주세요. '부자·가난한 사람, 어린이·노인'이 모두 같아진다는 맥락이에요."
      }
    ]
  },
  {
    "id": 15,
    "day": 8,
    "slot": 1,
    "topic": "역사",
    "level": "A2",
    "title": "King Sejong and Hangul",
    "titleKo": "세종대왕과 한글",
    "text": "Have you ever thought about how hard it is to learn a new writing system? Today, Koreans can learn their alphabet, Hangul, in just a few days. But this was not always true.\n\nBefore Hangul was created, Koreans wrote using Chinese characters. Chinese characters were very difficult for ordinary people to learn because there were thousands of them. Only educated people from powerful families could read and write well.\n\nIn 1443, King Sejong the Great of the Joseon Dynasty decided to solve this problem. He and his scholars created a new alphabet that was simple and scientific. The shapes of the letters were based on the mouth, tongue, and _____ when making sounds. In 1446, the new alphabet was introduced to the public under the name Hunminjeongeum, which means 'the correct sounds for teaching the people.'\n\nThanks to King Sejong's love for his people, Korea now has one of the most logical writing systems in the world. November 9, the day Hangul was announced, is still celebrated as Hangul Day.",
    "translation": "새로운 문자를 배우는 일이 얼마나 어려운지 생각해 본 적 있나요? 오늘날 한국인들은 자신들의 문자인 한글을 며칠 만에 배울 수 있습니다. 하지만 늘 그랬던 것은 아닙니다.\n\n한글이 만들어지기 전에 한국인들은 한자를 써서 글을 썼습니다. 한자는 글자의 수가 수천 개나 되어 일반 백성이 배우기에 매우 어려웠습니다. 권세 있는 집안의 글을 아는 사람들만 읽고 쓰기를 잘할 수 있었습니다.\n\n1443년, 조선의 세종대왕은 이 문제를 해결하기로 마음먹었습니다. 그는 신하 학자들과 함께 간단하고 과학적인 새 문자를 만들었습니다. 글자의 모양은 소리를 낼 때의 입, 혀, 목구멍을 본떠 만들어졌습니다. 1446년 새 문자는 '백성을 가르치는 바른 소리'라는 뜻의 훈민정음이라는 이름으로 백성에게 반포되었습니다.\n\n백성을 사랑한 세종대왕 덕분에 한국은 이제 세계에서 가장 논리적인 문자 체계 중 하나를 갖게 되었습니다. 한글이 반포된 날인 11월 9일은 지금도 한글날로 기념됩니다.",
    "vocab": [
      {
        "word": "alphabet",
        "pos": "명사",
        "meaning": "알파벳, 문자(체계)",
        "tip": "영어의 알파벳처럼 글자를 모아 놓은 체계를 말해요. 여기서는 한글을 가리켜요."
      },
      {
        "word": "character",
        "pos": "명사",
        "meaning": "글자",
        "tip": "Chinese characters는 '한자'예요. '성격'이라는 뜻도 있어요."
      },
      {
        "word": "ordinary",
        "pos": "형용사",
        "meaning": "보통의, 일반의",
        "tip": "ordinary people은 '일반 백성, 평범한 사람들'이에요."
      },
      {
        "word": "scholar",
        "pos": "명사",
        "meaning": "학자",
        "tip": "his scholars는 '그의 신하 학자들'이에요. school과 어원이 같아요."
      },
      {
        "word": "be based on",
        "pos": "숙어",
        "meaning": "~을 바탕으로 하다, ~에 근거하다",
        "tip": "were based on the mouth는 '입을 본떠 만들어졌다'예요."
      },
      {
        "word": "introduce",
        "pos": "동사",
        "meaning": "도입하다, 소개하다",
        "tip": "was introduced to the public은 '백성에게 반포되었다'예요."
      },
      {
        "word": "logical",
        "pos": "형용사",
        "meaning": "논리적인, 체계적인",
        "tip": "한글이 소리를 내는 기관을 본떠 과학적으로 만들어졌다는 칭찬이에요."
      },
      {
        "word": "announce",
        "pos": "동사",
        "meaning": "발표하다, 알리다",
        "tip": "the day Hangul was announced는 '한글이 발표된 날'이에요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 that (명사 + that + 주어 + 동사)",
        "quote": "He and his scholars created a new alphabet that was simple and scientific.",
        "explain": "that은 앞의 명사 a new alphabet을 꾸며 '간단하고 과학적인 새 문자'라는 뜻을 더해 주는 관계대명사입니다. that 절 안에서 주어 역할을 해요.",
        "tip": "아이가 'that이 무슨 뜻이에요?'라고 물으면, 'that 뒤의 문장이 앞의 명사(alphabet)를 설명해 주는 다리'라고 알려 주세요. 'a new alphabet / it was simple and scientific' 두 문장을 이어 붙였다고 보여 주면 쉬워요."
      },
      {
        "point": "관계대명사 which의 계속적 용법 (, which means ~)",
        "quote": "In 1446, the new alphabet was introduced to the public under the name Hunminjeongeum, which means 'the correct sounds for teaching the people.'",
        "explain": "콤마 뒤의 which는 앞에 나온 이름(Hunminjeongeum)을 받아 '그것은 ~라는 뜻이다'로 덧붙여 설명합니다. which = Hunminjeongeum으로 바꿔 읽으면 'Hunminjeongeum means ~'가 돼요.",
        "tip": "아이가 콤마 뒤 which를 못 찾으면, 'which를 앞의 이름 Hunminjeongeum으로 바꿔서 문장이 말이 되는지' 확인하게 해 주세요. 여기서 which는 뜻을 풀어 주는 역할이에요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "한글날에 벌이는 전통 놀이",
          "중국 문자의 종류와 발음",
          "세종대왕이 한글을 만든 배경과 한글의 가치",
          "조선 시대 과거 시험의 역사"
        ],
        "answer": 2,
        "explanation": "한자가 어려워 글을 배우지 못하던 문제를 세종대왕이 새 문자를 만들어 해결했고, 그 덕분에 한국이 논리적인 문자를 갖게 됐다는 내용이에요.",
        "evidence": "In 1443, King Sejong the Great of the Joseon Dynasty decided to solve this problem. ... Thanks to King Sejong's love for his people, Korea now has one of the most logical writing systems in the world.",
        "tip": "2번의 '한자'는 배경으로만 나온다는 점을 짚어 주세요. '누가 · 왜 · 무엇을 만들었나'를 차례로 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "한글날은 10월 3일이다.",
          "한글은 한자보다 배우기 어렵게 만들어졌다.",
          "훈민정음은 '하늘의 소리'라는 뜻이다.",
          "세종대왕은 백성들이 쉽게 읽고 쓸 수 있도록 새 문자를 만들었다."
        ],
        "answer": 3,
        "explanation": "세종대왕은 한자가 어려워 일반 백성이 글을 못 읽는 문제를 해결하려고 간단하고 과학적인 새 문자를 만들었어요. 훈민정음은 '백성을 가르치는 바른 소리'이고, 한글날은 11월 9일이에요.",
        "evidence": "He and his scholars created a new alphabet that was simple and scientific. ... under the name Hunminjeongeum, which means 'the correct sounds for teaching the people.'",
        "tip": "1번 10월 3일은 '개천절'이에요. 한글날(11월 9일)과 헷갈리기 쉬우니 본문에서 날짜를 직접 찾게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "throat",
          "ears",
          "hands",
          "eyes"
        ],
        "answer": 0,
        "explanation": "한글의 자음은 소리를 낼 때 쓰는 입, 혀, 목구멍의 모양을 본떠 만들어졌어요. 소리를 내는 기관은 throat(목구멍)예요.",
        "evidence": "The shapes of the letters were based on the mouth, tongue, and _____ when making sounds.",
        "tip": "아이가 'ears(귀)'를 고르면, 소리를 '듣는' 기관이 아니라 소리를 '내는' 기관(입·혀·목구멍)을 본떴다는 점을 짚어 주세요."
      }
    ]
  },
  {
    "id": 16,
    "day": 8,
    "slot": 2,
    "topic": "과학",
    "level": "A2",
    "title": "Why Do We Dream?",
    "titleKo": "우리는 왜 꿈을 꿀까?",
    "text": "Every night, most people spend about two hours dreaming. Some dreams are strange, some are scary, and some are so wonderful that we feel sad when we wake up. But why does our brain create these stories while we sleep?\n\nScientists have several ideas. One theory says that dreams help us deal with our feelings. When we are worried or excited, our brain plays out those emotions in the safe world of sleep. Another idea is that dreams help us remember important things and forget useless ones. While we sleep, the brain sorts the information we collected during the day.\n\nSome scientists believe dreams are simply a side effect of the brain's work. During sleep, the brain stays very active, moving memories and cleaning itself. Dreams may be just a {{by-product}} of all this activity, like noise from a busy factory.\n\nWe still do not know exactly why we dream. Yet one thing is clear: dreaming is an important part of a healthy mind.",
    "translation": "매일 밤 대부분의 사람은 약 두 시간 동안 꿈을 꿉니다. 어떤 꿈은 이상하고, 어떤 꿈은 무섭고, 어떤 꿈은 너무 멋져서 깨어날 때 서운하기도 합니다. 그런데 우리 뇌는 왜 잠자는 동안 이런 이야기들을 만들어 낼까요?\n\n과학자들에게는 여러 가지 생각이 있습니다. 한 가설은 꿈이 우리가 감정을 다루도록 돕는다고 말합니다. 우리가 걱정하거나 흥분할 때, 뇌는 잠이라는 안전한 세계 속에서 그 감정을 펼쳐 보입니다. 또 다른 생각은 꿈이 중요한 것은 기억하게 하고 쓸모없는 것은 잊게 도와준다는 것입니다. 우리가 잠자는 동안 뇌는 낮에 모은 정보를 분류합니다.\n\n어떤 과학자들은 꿈이 단지 뇌 활동의 부산물이라고 믿습니다. 잠자는 동안 뇌는 기억을 옮기고 스스로를 청소하며 매우 활발하게 움직입니다. 꿈은 바쁜 공장에서 나는 소음처럼, 이 모든 활동에서 곁들여 생기는 것일지도 모릅니다.\n\n우리는 아직 꿈을 꾸는 이유를 정확히 알지 못합니다. 그러나 한 가지는 분명합니다. 꿈을 꾸는 것은 건강한 정신의 중요한 부분입니다.",
    "vocab": [
      {
        "word": "deal with",
        "pos": "숙어",
        "meaning": "~을 다루다, 처리하다",
        "tip": "deal with our feelings는 '감정을 다루다'예요."
      },
      {
        "word": "emotion",
        "pos": "명사",
        "meaning": "감정",
        "tip": "worried(걱정하는), excited(흥분한) 같은 감정을 가리켜요."
      },
      {
        "word": "collect",
        "pos": "동사",
        "meaning": "모으다",
        "tip": "the information we collected는 '우리가 모은 정보'예요."
      },
      {
        "word": "side effect",
        "pos": "숙어",
        "meaning": "부작용, 곁들여 생기는 효과",
        "tip": "본래의 효과가 아닌 '덤으로 생기는 영향'이라는 뜻이에요."
      },
      {
        "word": "active",
        "pos": "형용사",
        "meaning": "활동적인, 활발한",
        "tip": "stays very active는 '매우 활발하게 움직인다'예요."
      },
      {
        "word": "by-product",
        "pos": "명사",
        "meaning": "부산물, 곁들여 생기는 것",
        "tip": "어떤 일의 결과로 덤으로 생기는 것을 말해요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "factory",
        "pos": "명사",
        "meaning": "공장",
        "tip": "noise from a busy factory는 '바쁜 공장에서 나는 소음'이에요."
      },
      {
        "word": "healthy",
        "pos": "형용사",
        "meaning": "건강한",
        "tip": "a healthy mind는 '건강한 정신'이에요."
      }
    ],
    "grammar": [
      {
        "point": "so + 형용사 + that ~ (너무 ~해서 …하다)",
        "quote": "Some dreams are strange, some are scary, and some are so wonderful that we feel sad when we wake up.",
        "explain": "so와 that 사이에 형용사/부사를 넣으면 '너무 ~해서 …하다'라는 뜻이 됩니다. '꿈이 너무 멋져서 → 깨어날 때 서운하다'는 결과가 이어져요.",
        "tip": "아이가 so와 that을 따로 떼어 해석하면, 'so [형용사] that [결과]'를 하나의 틀로 묶어 보여 주세요. 'The box was so heavy that I couldn't lift it.' 같은 짧은 예를 함께 말해 보게 하면 좋아요."
      },
      {
        "point": "접속사 while (~하는 동안)",
        "quote": "While we sleep, the brain sorts the information we collected during the day.",
        "explain": "while은 '~하는 동안'이라는 뜻으로 뒤에 주어+동사가 오는 절을 이끕니다. 여기서는 '우리가 잠자는 동안' 뇌가 낮에 모은 정보를 분류한다는 뜻이에요.",
        "tip": "아이가 'while과 during이 뭐가 달라요?'라고 물으면, while 뒤에는 문장(we sleep), during 뒤에는 명사(the day)가 온다고 구별해 주세요. 본문에도 during the day가 나와 있어 바로 비교해 볼 수 있어요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "뇌의 크기와 꿈의 길이의 관계",
          "우리가 꿈을 꾸는 이유에 대한 여러 가지 설명",
          "꿈을 기억하는 훈련 방법",
          "숙면을 돕는 좋은 생활 습관"
        ],
        "answer": 1,
        "explanation": "감정 처리, 기억 정리, 뇌 활동의 부산물이라는 여러 가설을 소개하며 '왜 꿈을 꾸는가'를 설명하고 있어요.",
        "evidence": "But why does our brain create these stories while we sleep? ... Scientists have several ideas.",
        "tip": "글의 첫 문단 끝 질문(why ~?)에 대한 답이 곧 주제예요. 2번 선택지가 이 질문에 바로 답하는지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "과학자들은 꿈을 꾸는 이유를 이미 정확히 다 알고 있다.",
          "잠자는 동안 뇌는 거의 활동하지 않고 쉰다.",
          "사람들은 대부분 밤에 약 두 시간 동안 꿈을 꾼다.",
          "꿈은 낮에 모은 정보를 모두 잊게만 만든다."
        ],
        "answer": 2,
        "explanation": "첫 문장에서 대부분의 사람이 매일 밤 약 두 시간 동안 꿈을 꾼다고 했어요. 뇌는 잠자는 동안 매우 활발하고, 꿈의 이유는 아직 정확히 모르며, 중요한 것은 기억하고 쓸모없는 것을 잊게 도와요.",
        "evidence": "Every night, most people spend about two hours dreaming.",
        "tip": "1번은 본문의 'still do not know exactly(아직 정확히 모른다)'와 반대예요. 'still, not exactly' 같은 표현을 찾아 밑줄 치게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 by-product의 의미로 가장 적절한 것은?",
        "options": [
          "재료",
          "소음",
          "원인",
          "부산물, 곁들여 생기는 것"
        ],
        "answer": 3,
        "explanation": "뇌의 활발한 활동에서 '덤으로 생겨나는 것'일지 모른다고 했고, '바쁜 공장에서 나는 소음처럼'이라고 비유했으므로 '부산물'이에요.",
        "evidence": "Dreams may be just a by-product of all this activity, like noise from a busy factory.",
        "tip": "아이가 'noise(소음)'를 고르면, 소음은 비유(like)에 불과하고 설명하려는 대상은 'by-product'임을 짚어 주세요. by(곁에) + product(생산물)로 나눠 보여 주면 기억하기 쉬워요."
      }
    ]
  },
  {
    "id": 17,
    "day": 9,
    "slot": 1,
    "topic": "환경",
    "level": "A2",
    "title": "The Secret Life of Soil",
    "titleKo": "흙 속의 비밀스러운 생명",
    "text": "When you walk on the ground, you do not think about soil. It looks like just brown dirt. But soil is one of the busiest places on Earth. A single teaspoon of healthy soil can contain billions of living things, including bacteria, fungi, and tiny insects.\n\nThese small creatures do an important job. They {{break down}} dead leaves, old roots, and animal waste and turn them into nutrients. Plants need these nutrients to grow strong. Without soil life, farmers would have to use much more chemical fertilizer, which can pollute rivers.\n\nSoil also acts like a giant sponge. When it rains, healthy soil holds water and releases it slowly to plants during dry days. This helps prevent floods, too. Moreover, soil stores huge amounts of carbon from the air, which helps slow down climate change.\n\nIt takes hundreds of years to make a few centimeters of soil, but it can be washed or blown away in one storm. Protecting soil is not just a job for farmers. Everyone can help by not wasting food and by planting trees.",
    "translation": "땅 위를 걸을 때 당신은 흙에 대해 별로 생각하지 않습니다. 흙은 그저 갈색 흙먼지처럼 보입니다. 하지만 흙은 지구에서 가장 바쁜 곳 중 하나입니다. 건강한 흙 한 티스푼에는 박테리아, 곰팡이, 작은 곤충 등 수십억 개의 생물이 들어 있을 수 있습니다.\n\n이 작은 생물들은 중요한 일을 합니다. 그들은 죽은 잎, 오래된 뿌리, 동물의 배설물을 분해하여 영양소로 바꿉니다. 식물은 튼튼하게 자라기 위해 이 영양소가 필요합니다. 흙속 생명이 없다면 농부들은 화학 비료를 훨씬 더 많이 써야 할 것이고, 그러면 강이 오염될 수 있습니다.\n\n흙은 거대한 스펀지처럼 작용하기도 합니다. 비가 오면 건강한 흙은 물을 머금었다가 건조한 날 식물에게 천천히 내어 줍니다. 이는 홍수를 막는 데도 도움이 됩니다. 게다가 흙은 공기 중의 막대한 양의 탄소를 저장해 기후 변화를 늦추는 데 기여합니다.\n\n흙 몇 센티미터를 만드는 데는 수백 년이 걸리지만, 한 차례 폭풍으로 씻기거나 날아가 버릴 수 있습니다. 흙을 보호하는 일은 농부만의 일이 아닙니다. 누구나 음식을 낭비하지 않고 나무를 심는 것으로 도울 수 있습니다.",
    "vocab": [
      {
        "word": "soil",
        "pos": "명사",
        "meaning": "흙, 토양",
        "tip": "식물이 자라는 땅의 흙을 말해요. dirt보다 과학적인 느낌의 표현이에요."
      },
      {
        "word": "bacteria",
        "pos": "명사",
        "meaning": "박테리아, 세균",
        "tip": "아주 작은 단세포 생물이에요. 복수형이며 단수는 bacterium이에요."
      },
      {
        "word": "break down",
        "pos": "동사",
        "meaning": "분해하다",
        "tip": "dead leaves를 break down은 '죽은 잎을 분해하다'예요. 기계가 '고장 나다'라는 뜻도 있어요."
      },
      {
        "word": "nutrient",
        "pos": "명사",
        "meaning": "영양소",
        "tip": "식물이 자라는 데 필요한 양분이에요. nutrition(영양)과 함께 외워요."
      },
      {
        "word": "fertilizer",
        "pos": "명사",
        "meaning": "비료",
        "tip": "chemical fertilizer는 '화학 비료'예요."
      },
      {
        "word": "sponge",
        "pos": "명사",
        "meaning": "스펀지, 해면",
        "tip": "물을 쏙 빨아들이는 물건이에요. soil acts like a giant sponge라고 비유했어요."
      },
      {
        "word": "flood",
        "pos": "명사",
        "meaning": "홍수",
        "tip": "prevent floods는 '홍수를 막다'예요."
      },
      {
        "word": "carbon",
        "pos": "명사",
        "meaning": "탄소",
        "tip": "soil stores huge amounts of carbon은 '흙이 많은 양의 탄소를 저장한다'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 which의 계속적 용법 (, which can ~)",
        "quote": "Without soil life, farmers would have to use much more chemical fertilizer, which can pollute rivers.",
        "explain": "콤마 뒤 which는 앞의 명사구(chemical fertilizer)를 덧붙여 설명합니다. '그런데 화학 비료는 강을 오염시킬 수 있다'는 뜻이에요. Without ~, would have to는 '~이 없다면 …해야 할 텐데'라는 가정도 함께 보여 줘요.",
        "tip": "아이가 'which가 fertilizer를 꾸민다'는 걸 놓치면, which를 chemical fertilizer로 바꿔 'chemical fertilizer can pollute rivers'가 되는지 확인하게 해 주세요. 콤마가 있으면 정보를 덧붙인다는 점도 알려 주세요."
      },
      {
        "point": "It takes + 시간 + to부정사 (~하는 데 시간이 걸리다)",
        "quote": "It takes hundreds of years to make a few centimeters of soil, but it can be washed or blown away in one storm.",
        "explain": "It takes + 시간 + to do는 '~하는 데 …이 걸린다'라는 뜻입니다. it은 가주어이고 진짜 주어는 to make ~입니다.",
        "tip": "아이가 'it이 흙을 가리키나요?'라고 물으면, it은 'to make ~'를 대신 서 있는 가주어라고 설명해 주세요. '흙 몇 센티미터를 만드는 데 → 수백 년이 걸린다'로 순서를 바꿔 우리말로 읽게 해 주면 이해가 쉬워요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "흙속 생명체의 역할과 흙을 보호해야 하는 이유",
          "식물이 영양소를 흡수하는 화학 과정",
          "농부가 화학 비료를 적게 쓰는 방법",
          "홍수 피해를 막아 주는 댐의 역할"
        ],
        "answer": 0,
        "explanation": "흙속 생물이 영양소를 만들고 물·탄소를 저장하는 역할(1~3문단)과, 흙을 만드는 데 오랜 시간이 걸리므로 모두가 보호해야 한다는 점(4문단)을 다뤄요.",
        "evidence": "These small creatures do an important job. ... Protecting soil is not just a job for farmers.",
        "tip": "3번 '화학 비료'와 4번 '홍수'는 흙의 역할을 설명하려고 든 예일 뿐이에요. '흙(soil)'이 글 전체의 중심어인지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "흙은 빗물을 전혀 저장하지 못한다.",
          "한 티스푼의 건강한 흙에는 수십억 개의 생물이 살 수 있다.",
          "흙은 수십 년이면 몇 센티미터씩 만들어질 만큼 빨리 생긴다.",
          "흙을 보호하는 일은 농부만 할 수 있다."
        ],
        "answer": 1,
        "explanation": "첫 문단에서 건강한 흙 한 티스푼에 박테리아·곰팡이·곤충 등 수십억 개의 생물이 들어 있을 수 있다고 했어요. 흙은 스펀지처럼 물을 저장하고, 수백 년이 걸려 생기며, 누구나 도울 수 있어요.",
        "evidence": "A single teaspoon of healthy soil can contain billions of living things, including bacteria, fungi, and tiny insects.",
        "tip": "3번의 '수십 년'과 본문의 'hundreds of years(수백 년)'를 숫자에 밑줄을 치며 비교하게 해 주세요. 4번은 'not just a job for farmers'와 반대예요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 break down의 의미로 가장 적절한 것은?",
        "options": [
          "만들어 내다",
          "옮겨 기르다",
          "분해하다",
          "저장하다"
        ],
        "answer": 2,
        "explanation": "죽은 잎과 동물 배설물을 '영양소로 바꾼다'고 했으므로 '분해하다'가 자연스러워요. break down은 기계가 '고장 나다'라는 뜻도 있지만 여기서는 '분해하다'예요.",
        "evidence": "They break down dead leaves, old roots, and animal waste and turn them into nutrients.",
        "tip": "아이가 '고장 나다'를 떠올리면, 뒤에 'turn them into nutrients(영양소로 바꾸다)'가 있으니 '분해하다'가 맞다고 짚어 주세요. 같은 표현도 문맥에 따라 뜻이 달라진다는 점을 알려 주면 좋아요."
      }
    ]
  },
  {
    "id": 18,
    "day": 9,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "A2",
    "title": "The Art Contest",
    "titleKo": "미술 대회",
    "text": "Mina loved to draw, but she never won a prize. Every year, she entered the town's art contest and every year, someone else took first place. 'Maybe I am just not good enough,' she said to herself.\n\nThis year, the theme of the contest was 'My Neighborhood.' Most students drew the new bridge or the tall apartment buildings. Mina thought for a long time. Then she remembered the old woman who sold vegetables at the corner market. The woman always gave children a piece of fruit and told funny stories that made everyone laugh.\n\nMina spent a week drawing the woman's {{wrinkled}} face and her warm smile. She painted the small market stall, the colorful vegetables, and the sunlight falling on the old woman's hands.\n\nOn the day of the results, Mina's heart beat fast. First prize went to... Mina! The judges said, 'This picture shows the true heart of our neighborhood.' Mina learned something important that day: art is not about being perfect. It is about seeing what others often forget.",
    "translation": "미나는 그림 그리기를 좋아했지만 한 번도 상을 받은 적이 없었다. 매년 그녀는 마을 미술 대회에 참가했고, 매년 다른 누군가가 1등을 차지했다. \"어쩌면 나는 실력이 부족한가 봐.\" 미나는 혼잣말했다.\n\n올해 대회 주제는 '우리 동네'였다. 대부분의 학생은 새로 생긴 다리나 높은 아파트를 그렸다. 미나는 오랫동안 생각했다. 그러다 모퉁이 시장에서 채소를 파는 할머니가 떠올랐다. 그 할머니는 늘 아이들에게 과일 한 조각을 주고, 모두를 웃게 하는 재미있는 이야기를 들려주었다.\n\n미나는 일주일을 들여 할머니의 주름진 얼굴과 따뜻한 미소를 그렸다. 작은 시장 좌판, 알록달록한 채소들, 그리고 할머니의 손 위로 내려앉는 햇살을 그려 넣었다.\n\n결과가 나오는 날, 미나의 심장은 빠르게 뛰었다. 1등은…… 미나였다! 심사위원들은 \"이 그림은 우리 동네의 진정한 마음을 보여 준다\"고 말했다. 미나는 그날 중요한 것을 배웠다. 미술은 완벽함에 대한 것이 아니라, 다른 사람들이 자주 잊는 것을 보는 것에 대한 것이다.",
    "vocab": [
      {
        "word": "prize",
        "pos": "명사",
        "meaning": "상, 상품",
        "tip": "won a prize는 '상을 받았다'예요. first prize는 '1등 상'이에요."
      },
      {
        "word": "enter",
        "pos": "동사",
        "meaning": "참가하다, 들어가다",
        "tip": "entered the contest는 '대회에 참가했다'예요."
      },
      {
        "word": "theme",
        "pos": "명사",
        "meaning": "주제",
        "tip": "the theme of the contest was ~는 '대회의 주제는 ~였다'예요."
      },
      {
        "word": "neighborhood",
        "pos": "명사",
        "meaning": "동네, 이웃 지역",
        "tip": "제목과 비슷하게 9번 지문에도 나온 단어예요."
      },
      {
        "word": "wrinkled",
        "pos": "형용사",
        "meaning": "주름진",
        "tip": "wrinkle(주름)에 -d가 붙어 '주름이 많은'이라는 뜻이에요."
      },
      {
        "word": "stall",
        "pos": "명사",
        "meaning": "좌판, 노점",
        "tip": "a small market stall은 '작은 시장 좌판'이에요."
      },
      {
        "word": "judge",
        "pos": "명사",
        "meaning": "심사위원, 판사",
        "tip": "The judges said ~는 '심사위원들은 ~라고 말했다'예요."
      },
      {
        "word": "perfect",
        "pos": "형용사",
        "meaning": "완벽한",
        "tip": "being perfect는 '완벽한 것'이에요. be about -ing(~에 대한 것이다)와 함께 봐요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 who (앞의 사람을 꾸미는 주격)",
        "quote": "Then she remembered the old woman who sold vegetables at the corner market.",
        "explain": "who는 앞의 the old woman을 꾸며 '모퉁이 시장에서 채소를 파는 할머니'라는 뜻을 더합니다. who 절 안에서 주어 역할을 해요.",
        "tip": "아이가 긴 주어를 못 찾으면 'the old woman / who sold vegetables'를 괄호로 묶게 해 주세요. '누가? → 할머니, 어떤 할머니? → 채소를 파는 할머니'라고 질문을 따라가며 찾으면 쉬워요."
      },
      {
        "point": "관계대명사 what (선행사가 없는 ~하는 것)",
        "quote": "It is about seeing what others often forget.",
        "explain": "what은 앞에 명사(선행사)를 두지 않고 '~하는 것'이라는 뜻으로 명사절을 이끕니다. 여기서는 '다른 사람들이 자주 잊는 것'이라는 뜻이에요. 전치사 about 뒤에는 동명사 seeing이 왔어요.",
        "tip": "아이가 'what 뒤에 명사가 없어도 되나요?'라고 물으면, that은 앞에 명사가 있어야 하지만 what은 'the thing that'을 하나로 합친 말이라 앞에 명사가 필요 없다고 알려 주세요. 'what = the thing that'으로 바꿔 보게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "마을 미술 대회의 규칙과 상금",
          "시장에서 과일을 파는 할머니의 하루",
          "새 다리와 아파트를 잘 그리는 방법",
          "동네의 진심을 그려 1등을 한 미나의 이야기와 그 교훈"
        ],
        "answer": 3,
        "explanation": "매년 상을 못 받던 미나가 남들이 잊고 지내던 시장 할머니를 그려 1등을 하고, '미술은 완벽함이 아니라 잊힌 것을 보는 것'임을 배우는 이야기예요.",
        "evidence": "Mina learned something important that day: art is not about being perfect. It is about seeing what others often forget.",
        "tip": "1·2·3번은 글의 배경 소재만 잡은 오답이에요. 마지막 문단에서 미나가 '배운 것'이 글의 중심이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "미나는 시장에서 채소를 파는 할머니를 그렸다.",
          "미나의 그림은 새 다리와 아파트를 그린 것이었다.",
          "심사위원들은 미나의 그림이 완벽해서 상을 줬다고 말했다.",
          "미나는 해마다 미술 대회에서 1등을 했다."
        ],
        "answer": 0,
        "explanation": "미나는 모퉁이 시장에서 채소를 파는 할머니를 떠올려 그렸어요. 미나는 늘 상을 못 받았고, 새 다리·아파트는 다른 학생들이 그린 것이며, 심사위원은 '동네의 진정한 마음'을 보여 준다고 했어요.",
        "evidence": "Then she remembered the old woman who sold vegetables at the corner market. ... Mina spent a week drawing the woman's wrinkled face and her warm smile.",
        "tip": "4번의 'never won(한 번도 못 받았다)'과 3번의 'true heart(진정한 마음)'를 본문에서 찾아 밑줄 치게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 wrinkled의 의미로 가장 적절한 것은?",
        "options": [
          "아주 작은",
          "주름진",
          "환하게 웃는",
          "붉어진"
        ],
        "answer": 1,
        "explanation": "할머니의 '주름진 얼굴'을 그렸다고 했고, 바로 뒤에 '따뜻한 미소(warm smile)'가 따로 나오므로 wrinkled는 '주름진'이에요.",
        "evidence": "Mina spent a week drawing the woman's wrinkled face and her warm smile.",
        "tip": "wrinkle(주름)이라는 명사를 알고 있으면 -d가 붙어 형용사가 된다고 알려 주세요. '나이 든 할머니'라는 문맥도 힌트예요."
      }
    ]
  },
  {
    "id": 19,
    "day": 10,
    "slot": 1,
    "topic": "기술",
    "level": "B1",
    "title": "Robots in the Factory",
    "titleKo": "공장 속 로봇들",
    "text": "Today, when you buy a new car, it may have been built mostly by robots. In factories around the world, robots weld metal parts, paint car bodies, and lift heavy pieces that humans cannot easily move. They can work all day without getting tired and make very few mistakes.\n\nThe first factory robots appeared in the 1960s. They were simple machines that could do only one job, such as moving a heavy object from one place to another. Their programming was limited, and they were very expensive.\n\nModern robots are much smarter. Some are equipped with cameras and sensors that allow them to see and feel what they are doing. They can {{adjust}} their movements when a part is not quite in the right place. Other robots work side by side with human workers, handing them tools or picking up products.\n\nMany people worry that robots will take away human jobs. However, factories often say that robots are doing the dangerous and boring parts, while humans are needed for creative and important decisions.",
    "translation": "오늘날 새 차를 살 때, 그 차는 대부분 로봇이 만들었을 수도 있습니다. 전 세계 공장에서 로봇들은 금속 부품을 용접하고 차체를 칠하며, 사람이 쉽게 옮기지 못하는 무거운 부품을 들어 올립니다. 로봇은 지치지 않고 하루 종일 일할 수 있으며 실수도 거의 하지 않습니다.\n\n최초의 공장 로봇은 1960년대에 등장했습니다. 그들은 무거운 물건을 한 곳에서 다른 곳으로 옮기는 것처럼 한 가지 일만 할 수 있는 단순한 기계였습니다. 프로그래밍도 제한적이었고 매우 비쌌습니다.\n\n현대의 로봇은 훨씬 똑똑합니다. 일부는 카메라와 센서를 갖추고 있어 자신이 하는 일을 보고 느낄 수 있습니다. 부품이 제자리에 정확히 있지 않으면 동작을 조정할 수 있습니다. 다른 로봇들은 사람 작업자와 나란히 일하며 도구를 건네주거나 제품을 집어 줍니다.\n\n많은 사람이 로봇이 사람의 일자리를 빼앗을까 봐 걱정합니다. 그러나 공장들은 흔히 로봇이 위험하고 지루한 일을 맡고, 사람은 창의적이고 중요한 결정을 위해 필요하다고 말합니다.",
    "vocab": [
      {
        "word": "weld",
        "pos": "동사",
        "meaning": "용접하다",
        "tip": "금속과 금속을 열로 이어 붙이는 일이에요."
      },
      {
        "word": "lift",
        "pos": "동사",
        "meaning": "들어 올리다",
        "tip": "lift heavy pieces는 '무거운 부품을 들어 올리다'예요."
      },
      {
        "word": "appear",
        "pos": "동사",
        "meaning": "등장하다, 나타나다",
        "tip": "appeared in the 1960s는 '1960년대에 등장했다'예요."
      },
      {
        "word": "limited",
        "pos": "형용사",
        "meaning": "제한된",
        "tip": "Their programming was limited는 '프로그래밍이 제한적이었다'예요."
      },
      {
        "word": "be equipped with",
        "pos": "숙어",
        "meaning": "~을 갖추고 있다",
        "tip": "are equipped with cameras는 '카메라를 갖추고 있다'예요."
      },
      {
        "word": "sensor",
        "pos": "명사",
        "meaning": "센서, 감지기",
        "tip": "빛·온도·움직임 등을 감지하는 장치예요."
      },
      {
        "word": "adjust",
        "pos": "동사",
        "meaning": "조정하다, 맞추다",
        "tip": "adjust their movements는 '동작을 조정하다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "take away",
        "pos": "숙어",
        "meaning": "빼앗다, 가져가다",
        "tip": "take away human jobs는 '사람의 일자리를 빼앗다'예요."
      }
    ],
    "grammar": [
      {
        "point": "조동사 + have + 과거분사 (may have been built: ~로 만들어졌을 수도 있다)",
        "quote": "Today, when you buy a new car, it may have been built mostly by robots.",
        "explain": "may have + 과거분사는 '과거에 ~했을지도 모른다'는 추측을 나타내고, 여기서는 수동태가 겹쳐 may have been built('만들어졌을 수도 있다')가 되었습니다.",
        "tip": "아이가 'have가 왜 나와요?'라고 하면, may 뒤에 have p.p.가 오면 '이미 일어난 일에 대한 추측'이라고 알려 주세요. 'it was built(만들어졌다)'와 'it may have been built(만들어졌을 수도 있다)'를 비교해 보여 주면 좋아요."
      },
      {
        "point": "while (반면에, ~하는 동안)으로 두 상황 대조하기",
        "quote": "However, factories often say that robots are doing the dangerous and boring parts, while humans are needed for creative and important decisions.",
        "explain": "while은 두 문장을 이어 '~하는 반면에'라는 대조를 나타냅니다. 로봇은 위험하고 지루한 일을 하고, 반면에 사람은 창의적이고 중요한 결정을 위해 필요하다고 맞세우고 있어요.",
        "tip": "아이가 while을 '~하는 동안'으로만 해석하면 문장이 어색해져요. 두 쪽이 서로 다른 역할을 맞세울 때는 '반면에'로 해석하라고 알려 주세요. '로봇 ↔ 사람'을 표로 나눠 정리하게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "로봇을 직접 조립하는 순서",
          "공장에서 일하는 사람들의 하루 일과",
          "공장 로봇의 발전과 로봇에 대한 여러 생각",
          "자동차를 싸게 사는 방법"
        ],
        "answer": 2,
        "explanation": "초기 로봇에서 현대 로봇으로의 발전(1~3문단)과, 로봇이 일자리를 빼앗을지에 대한 걱정·공장의 설명(4문단)을 다루고 있어요.",
        "evidence": "The first factory robots appeared in the 1960s. ... Modern robots are much smarter. ... Many people worry that robots will take away human jobs.",
        "tip": "글의 시간 흐름(1960s → Modern → Today의 걱정)을 따라가며 '과거-현재-생각' 세 부분을 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "초기 로봇은 프로그래밍이 자유로워 다양한 일을 할 수 있었다.",
          "현대 로봇은 카메라와 센서가 없어 작업을 조정하지 못한다.",
          "공장들은 로봇이 창의적인 결정을 내리고 있다고 말한다.",
          "최초의 공장 로봇은 1960년대에 등장했다."
        ],
        "answer": 3,
        "explanation": "둘째 문단 첫 문장에서 최초의 공장 로봇이 1960년대에 등장했다고 했어요. 초기 로봇은 프로그래밍이 제한적이었고, 현대 로봇은 카메라·센서를 갖췄으며, 창의적 결정은 사람의 몫이에요.",
        "evidence": "The first factory robots appeared in the 1960s.",
        "tip": "2번은 'are equipped with cameras and sensors(카메라와 센서를 갖추고 있다)'와 정반대예요. 3번은 'humans are needed for creative and important decisions'를 로봇으로 바꿔치기한 함정이에요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 adjust의 의미로 가장 적절한 것은?",
        "options": [
          "조정하다, 맞추다",
          "숨기다",
          "확대하다",
          "멈추다"
        ],
        "answer": 0,
        "explanation": "부품이 제자리에 정확히 있지 않을 때 로봇이 자기 동작을 '조정'할 수 있다고 했으므로 '조정하다'가 알맞아요.",
        "evidence": "They can adjust their movements when a part is not quite in the right place.",
        "tip": "뒤의 'when a part is not quite in the right place(부품이 제자리에 없을 때)'가 상황의 힌트예요. 그럴 때 로봇이 하는 일은 무엇인지 생각하게 해 주세요."
      }
    ]
  },
  {
    "id": 20,
    "day": 10,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "Tea Time in Different Countries",
    "titleKo": "나라마다 다른 차 문화",
    "text": "Tea is one of the most popular drinks in the world. People drink it hot or cold, with milk or sugar, and sometimes with nothing at all. But the way people enjoy tea is different in each country.\n\nIn the United Kingdom, tea time is a beloved tradition. Many British people enjoy 'afternoon tea' with small sandwiches, scones, and cakes around four o'clock. It started in the 19th century when a duchess felt hungry between lunch and dinner.\n\nIn Japan, tea is more than a drink; it is a form of art. In a traditional tea ceremony, guests sit quietly in a small room and watch the host prepare green tea. Every movement is slow and careful, to show respect to the guests.\n\nIn Morocco, people drink mint tea, a sweet green tea with fresh mint leaves. It is often poured from high above the glass—a beautiful skill that also cools the tea. Serving tea to guests is a symbol of {{hospitality}}.\n\nWhether with cakes, a ceremony, or mint leaves, tea brings people together around the world.",
    "translation": "차는 세계에서 가장 인기 있는 음료 중 하나입니다. 사람들은 차를 뜨겁게 또는 차갑게, 우유나 설탕을 넣어, 때로는 아무것도 넣지 않고 마십니다. 그러나 차를 즐기는 방식은 나라마다 다릅니다.\n\n영국에서 티 타임은 사랑받는 전통입니다. 많은 영국 사람은 4시 무렵 작은 샌드위치, 스콘, 케이크와 함께 '애프터눈 티'를 즐깁니다. 이는 19세기에 한 공작부인이 점심과 저녁 사이에 배가 고파서 시작되었습니다.\n\n일본에서 차는 음료 그 이상으로, 하나의 예술입니다. 전통 다도에서는 손님들이 작은 방에 조용히 앉아 주인이 녹차를 준비하는 모습을 지켜봅니다. 모든 동작은 손님에 대한 존중을 표현하기 위해 느리고 정성스럽습니다.\n\n모로코에서는 사람들이 신선한 민트 잎을 넣은 달콤한 녹차인 민트차를 마십니다. 이 차는 잔 위 높은 곳에서 따르는 경우가 많은데, 이는 차를 식혀 주기도 하는 아름다운 기술입니다. 손님에게 차를 대접하는 것은 환대의 상징입니다.\n\n케이크와 함께든, 다도로든, 민트 잎과 함께든, 차는 전 세계 사람들을 한자리에 모으는 역할을 합니다.",
    "vocab": [
      {
        "word": "beloved",
        "pos": "형용사",
        "meaning": "사랑받는, 소중한",
        "tip": "a beloved tradition은 '사랑받는 전통'이에요."
      },
      {
        "word": "tradition",
        "pos": "명사",
        "meaning": "전통",
        "tip": "traditional(전통적인)의 명사형이에요."
      },
      {
        "word": "ceremony",
        "pos": "명사",
        "meaning": "의식, 다도",
        "tip": "tea ceremony는 '다도'예요. graduation ceremony는 '졸업식'이에요."
      },
      {
        "word": "host",
        "pos": "명사",
        "meaning": "주인, 주최자",
        "tip": "손님(guest)의 반대말로, 여기서는 차를 대접하는 사람이에요."
      },
      {
        "word": "respect",
        "pos": "명사",
        "meaning": "존중, 존경",
        "tip": "show respect to the guests는 '손님에게 존중을 표하다'예요."
      },
      {
        "word": "mint",
        "pos": "명사",
        "meaning": "박하, 민트",
        "tip": "mint tea는 '민트차'예요. fresh mint leaves는 '신선한 민트 잎'이에요."
      },
      {
        "word": "pour",
        "pos": "동사",
        "meaning": "(액체를) 따르다, 붓다",
        "tip": "poured from high above the glass는 '잔 위 높은 곳에서 따르다'예요."
      },
      {
        "word": "hospitality",
        "pos": "명사",
        "meaning": "환대, 손님을 정성껏 맞이함",
        "tip": "hospitality의 상징이라는 마지막 문장이 핵심이에요. 밑줄 친 단어 문제의 정답이에요."
      }
    ],
    "grammar": [
      {
        "point": "one of the + 최상급 + 복수명사 (~ 중 가장 …한 하나)",
        "quote": "Tea is one of the most popular drinks in the world.",
        "explain": "one of the + 최상급 + 복수명사는 '가장 …한 것들 중 하나'라는 뜻입니다. 최상급이어도 '여러 개 중 하나'이므로 명사는 반드시 복수형(drinks)을 씁니다.",
        "tip": "아이가 'the most popular drink'와 헷갈리면, one of(~ 중 하나)가 있으면 대상이 여럿이므로 뒤 명사에 s를 붙인다고 알려 주세요. '하나'임을 나타내는 one과 복수명사가 함께 오는 게 포인트예요."
      },
      {
        "point": "수동태 (It is often poured ~: 그것은 흔히 따라진다)",
        "quote": "It is often poured from high above the glass—a beautiful skill that also cools the tea.",
        "explain": "is poured는 '따라진다'라는 수동태입니다. 주어 It(민트차)이 따르는 사람이 아니라 '따라지는' 대상이므로 be + 과거분사를 써요. 대시(—) 뒤의 a beautiful skill은 앞 내용을 덧붙여 설명합니다.",
        "tip": "아이가 능동태와 헷갈리면 '누가 따르나요? → 사람들. 차는 따라지는 쪽이지요?'라고 주어와 동사의 관계를 물어보게 해 주세요. 주어가 '당하는' 쪽이면 be + p.p.예요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "설탕과 우유가 건강에 미치는 영향",
          "나라마다 다른 차 문화와 차가 가진 의미",
          "영국 애프터눈 티의 요리법",
          "차나무를 재배하는 방법"
        ],
        "answer": 1,
        "explanation": "영국·일본·모로코의 차 문화를 소개하고, 마지막에 '차는 전 세계 사람들을 한자리에 모은다'고 정리하고 있어요.",
        "evidence": "But the way people enjoy tea is different in each country. ... tea brings people together around the world.",
        "tip": "3번은 영국 하나만 다루는 부분 내용이에요. 첫 문단의 'in each country'와 마지막 문단의 'around the world'가 글의 범위를 알려 줘요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "모로코에서는 민트를 넣지 않은 홍차만 마신다.",
          "모로코에서 차를 높은 곳에서 따르는 것은 차를 더 뜨겁게 만들기 위해서다.",
          "영국의 애프터눈 티는 19세기에 시작되었다.",
          "일본의 다도에서는 손님이 직접 차를 준비한다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 애프터눈 티는 19세기 한 공작부인이 배가 고파서 시작했다고 했어요. 다도는 주인이 차를 준비하고, 모로코에서는 민트차를 마시며, 높은 곳에서 따르는 것은 차를 '식히기' 위해서예요.",
        "evidence": "It started in the 19th century when a duchess felt hungry between lunch and dinner.",
        "tip": "2번은 'cools the tea(차를 식힌다)'를 '뜨겁게 만든다'로 바꾼 함정이에요. 4번은 'host(주인)'와 'guests(손님)'가 바뀌었어요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 hospitality의 의미로 가장 적절한 것은?",
        "options": [
          "경쟁",
          "정직",
          "절약",
          "환대, 손님을 정성껏 맞이함"
        ],
        "answer": 3,
        "explanation": "손님에게 차를 대접하는 것이 '환대의 상징'이라고 했으므로 '환대'가 알맞아요. hospital과 어원이 같아 '손님을 돌보는 것'을 떠올리면 쉬워요.",
        "evidence": "Serving tea to guests is a symbol of hospitality.",
        "tip": "아이가 hospital을 떠올리면, 원래 '손님을 맞이하는 집'이라는 뜻에서 왔다고 알려 주세요. 'guests(손님)'와 'serving tea(차 대접)'가 바로 옆의 단서예요."
      }
    ]
  },
  {
    "id": 21,
    "day": 11,
    "slot": 1,
    "topic": "과학",
    "level": "A2",
    "title": "The Northern Lights",
    "titleKo": "오로라, 밤하늘의 빛 축제",
    "text": "On dark winter nights, people near the North Pole sometimes see the sky dance with green, purple, and pink lights. This amazing show is called the aurora, or the Northern Lights.\n\nWhere do these colors come from? The sun constantly sends out a stream of tiny particles called the solar wind. When these particles reach the Earth, most of them are blocked by our planet's magnetic field. However, some particles enter near the North and South Poles, where the magnetic field is weaker.\n\nThere, the particles crash into gases in the atmosphere. This crash gives the gases energy, and they {{release}} it as light. Different gases make different colors: oxygen produces green and red light, while nitrogen produces blue and purple light.\n\nThe Northern Lights can be seen in countries such as Norway, Iceland, Canada, and Alaska. On a clear night, lucky visitors may watch the colorful lights move across the sky for hours. It is one of nature's greatest magic shows.",
    "translation": "어두운 겨울밤, 북극 근처의 사람들은 하늘이 초록색, 보라색, 분홍색 불빛으로 춤추는 모습을 가끔 봅니다. 이 놀라운 쇼는 오로라, 또는 북극광이라고 불립니다.\n\n이 색들은 어디에서 올까요? 태양은 끊임없이 태양풍이라고 불리는 아주 작은 입자들의 흐름을 내보냅니다. 이 입자들이 지구에 도달하면, 대부분은 지구의 자기장에 막힙니다. 그러나 일부 입자들은 자기장이 더 약한 남극과 북극 근처로 들어옵니다.\n\n그곳에서 입자들은 대기 중의 기체들과 충돌합니다. 이 충돌은 기체에 에너지를 주고, 기체는 그것을 빛으로 방출합니다. 기체마다 다른 색을 만듭니다. 산소는 초록색과 빨간색 빛을 만들고, 질소는 파란색과 보라색 빛을 만들어 냅니다.\n\n북극광은 노르웨이, 아이슬란드, 캐나다, 알래스카 같은 나라에서 볼 수 있습니다. 맑은 밤에는 운 좋은 방문객들이 형형색색의 불빛이 하늘을 가로질러 몇 시간이고 움직이는 모습을 지켜볼 수 있습니다. 그것은 자연이 펼치는 가장 위대한 마술 쇼 중 하나입니다.",
    "vocab": [
      {
        "word": "aurora",
        "pos": "명사",
        "meaning": "오로라, 극광",
        "tip": "The Northern Lights와 같은 대상을 가리켜요. 오로라는 '여명'이라는 뜻도 있어요."
      },
      {
        "word": "constantly",
        "pos": "부사",
        "meaning": "끊임없이, 계속",
        "tip": "The sun constantly sends out ~은 '태양은 끊임없이 ~을 보낸다'예요."
      },
      {
        "word": "particle",
        "pos": "명사",
        "meaning": "입자, 아주 작은 조각",
        "tip": "tiny particles는 '아주 작은 입자들'이에요."
      },
      {
        "word": "be blocked",
        "pos": "숙어",
        "meaning": "막히다, 차단되다",
        "tip": "are blocked by our planet's magnetic field는 '지구 자기장에 막힌다'예요."
      },
      {
        "word": "magnetic field",
        "pos": "숙어",
        "meaning": "자기장",
        "tip": "자석처럼 힘이 미치는 공간이에요. 자기장이 약한 곳은 극지방이에요."
      },
      {
        "word": "release",
        "pos": "동사",
        "meaning": "방출하다, 내놓다",
        "tip": "release it as light는 '그것을 빛으로 내놓는다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "oxygen",
        "pos": "명사",
        "meaning": "산소",
        "tip": "산소는 초록색·빨간색 빛을 만들어요. 1번 지문에서도 나온 단어예요."
      },
      {
        "word": "nitrogen",
        "pos": "명사",
        "meaning": "질소",
        "tip": "질소는 파란색·보라색 빛을 만들어요. oxygen과 짝지어 외워요."
      }
    ],
    "grammar": [
      {
        "point": "수동태 (are blocked by ~: ~에 의해 막히다)",
        "quote": "When these particles reach the Earth, most of them are blocked by our planet's magnetic field.",
        "explain": "are blocked는 '막힌다'라는 현재시제 수동태이고, by 뒤에는 막는 주체(지구 자기장)가 옵니다. 입자들이 스스로 막는 것이 아니라 '막히는' 대상이에요.",
        "tip": "아이가 'are blocked'를 '막는다'로 능동 해석하면, 주어(many particles)가 막는 쪽인지 막히는 쪽인지 물어보게 해 주세요. '~에 의해'로 해석되는지 확인하면 수동태를 쉽게 찾아요."
      },
      {
        "point": "관계부사 where (장소를 이어 주는 ~곳)",
        "quote": "However, some particles enter near the North and South Poles, where the magnetic field is weaker.",
        "explain": "where는 앞의 장소(North and South Poles)를 받아 '그곳에서는 자기장이 더 약하다'처럼 장소를 설명해 주는 관계부사입니다.",
        "tip": "아이가 where를 '어디'라는 의문사로만 알면, 앞에 장소 명사(Poles)가 있고 뒤에 완전한 문장이 오면 '그곳에서'로 이어 주는 관계부사라고 설명해 주세요. 'there + 문장'으로 바꿔 읽어 보게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "오로라가 생기는 원리와 그 색깔의 비밀",
          "북극 여행을 준비하는 방법",
          "태양과 지구의 크기를 비교하는 방법",
          "겨울철 밤하늘에서 별자리를 찾는 법"
        ],
        "answer": 0,
        "explanation": "태양풍 입자가 지구 자기장을 지나 극지방에서 대기 기체와 충돌해 빛을 내고, 기체마다 다른 색이 나온다는 원리를 설명하고 있어요.",
        "evidence": "Where do these colors come from? ... There, the particles crash into gases in the atmosphere. This crash gives the gases energy, and they release it as light.",
        "tip": "2~4번은 글에 없는 내용이거나 소재만 비슷한 오답이에요. '왜 그런 색이 나는가'를 묻는 문장을 중심으로 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "오로라는 흐린 날에 더 선명하게 보인다.",
          "태양은 끊임없이 작은 입자들을 우주로 보낸다.",
          "오로라의 초록색과 빨간색은 질소가 만든다.",
          "지구 자기장은 극지방에서 가장 강하다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 태양이 끊임없이 태양풍(작은 입자)을 보낸다고 했어요. 초록·빨강은 산소, 파랑·보라는 질소가 만들고, 자기장은 극지방에서 더 약하며, 오로라는 맑은 밤에 볼 수 있어요.",
        "evidence": "The sun constantly sends out a stream of tiny particles called the solar wind.",
        "tip": "3번은 산소(oxygen)와 질소(nitrogen)의 역할을 바꿔 놓은 함정이에요. 표로 '기체 → 색깔'을 정리하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 release의 의미로 가장 적절한 것은?",
        "options": [
          "얼리다",
          "흡수하다",
          "방출하다, 내놓다",
          "숨기다"
        ],
        "answer": 2,
        "explanation": "에너지를 받은 기체가 그것을 빛으로 '내놓는다'고 했으므로 '방출하다'가 알맞아요.",
        "evidence": "This crash gives the gases energy, and they release it as light.",
        "tip": "앞의 'gives the gases energy(에너지를 준다)'와 짝을 이루는 동사예요. 에너지를 받은 기체가 다음에 하는 일을 생각하게 해 주세요."
      }
    ]
  },
  {
    "id": 22,
    "day": 11,
    "slot": 2,
    "topic": "역사",
    "level": "A2",
    "title": "The Library of Alexandria",
    "titleKo": "알렉산드리아 도서관",
    "text": "More than two thousand years ago, the city of Alexandria in Egypt was home to one of the greatest libraries in the ancient world. It was built in the 3rd century BC by rulers of the Greek Ptolemy family, who wanted to collect all the knowledge on Earth.\n\nThe library was part of a larger research center called the Mouseion, or 'House of the Muses.' Scholars from many countries came to live and study there. They studied astronomy, medicine, geography, and literature. Some scholars believe that the port of Alexandria gave the library special rights to search every ship for books, copy them, and return the copies.\n\nNo one knows exactly how many {{scrolls}} the library held, but some ancient writers say it had hundreds of thousands.\n\nSadly, the great library no longer exists. It was damaged several times over the centuries, and its collection was slowly lost. Even today, however, it reminds us of the human dream: to gather all the world's knowledge in one place.",
    "translation": "이천 년도 더 전, 이집트의 알렉산드리아시는 고대 세계에서 가장 위대한 도서관 중 하나가 있던 곳이었습니다. 그 도서관은 기원전 3세기에 그리스 프톨레마이오스 가문의 통치자들이 세웠는데, 그들은 지상의 모든 지식을 모으고 싶어 했습니다.\n\n도서관은 무세이온, 즉 '뮤즈의 집'이라고 불리는 더 큰 연구 기관의 일부였습니다. 많은 나라의 학자들이 그곳에 와서 살며 연구했습니다. 그들은 천문학, 의학, 지리학, 문학을 연구했습니다. 어떤 학자들은 알렉산드리아 항구가 도서관에 특별한 권리를 주었다고 믿는데, 모든 배를 뒤져 책을 찾아내고, 그것을 베껴서 사본을 돌려주는 권리였습니다.\n\n도서관이 얼마나 많은 두루마리를 소장했는지 정확히 아는 사람은 없지만, 일부 고대 작가들은 수십만 권이 있었다고 합니다.\n\n안타깝게도 그 위대한 도서관은 더 이상 존재하지 않습니다. 수 세기에 걸쳐 여러 차례 훼손되었고, 소장품도 서서히 사라졌습니다. 그러나 오늘날에도 그 도서관은 인류의 꿈, 즉 세상의 모든 지식을 한곳에 모으려는 꿈을 떠올리게 합니다.",
    "vocab": [
      {
        "word": "ancient",
        "pos": "형용사",
        "meaning": "고대의",
        "tip": "the ancient world는 '고대 세계'예요. 8번 지문에도 나온 단어예요."
      },
      {
        "word": "knowledge",
        "pos": "명사",
        "meaning": "지식",
        "tip": "know(알다)에서 나온 명사예요. 셀 수 없는 명사라서 a knowledge라고 하지 않아요."
      },
      {
        "word": "scholar",
        "pos": "명사",
        "meaning": "학자",
        "tip": "15번 지문(세종대왕)에도 나왔어요."
      },
      {
        "word": "astronomy",
        "pos": "명사",
        "meaning": "천문학",
        "tip": "별과 우주를 연구하는 학문이에요. astro(별)가 들어 있어요."
      },
      {
        "word": "port",
        "pos": "명사",
        "meaning": "항구",
        "tip": "배가 드나드는 곳이에요. airport(공항)와 비교해 기억해요."
      },
      {
        "word": "scroll",
        "pos": "명사",
        "meaning": "두루마리, 두루마리 책",
        "tip": "종이를 둘둘 말아 만든 옛날 책이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "damage",
        "pos": "동사",
        "meaning": "훼손하다, 손상시키다",
        "tip": "It was damaged는 '그것은 훼손되었다'예요. 명사로 '손해'라는 뜻도 있어요."
      },
      {
        "word": "gather",
        "pos": "동사",
        "meaning": "모으다, 모이다",
        "tip": "gather all the world's knowledge는 '세상의 모든 지식을 모으다'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 who의 계속적 용법 (, who wanted to ~)",
        "quote": "It was built in the 3rd century BC by rulers of the Greek Ptolemy family, who wanted to collect all the knowledge on Earth.",
        "explain": "콤마 뒤 who는 앞의 rulers(통치자들)를 덧붙여 설명해 '그들은 ~하고 싶어 했다'는 뜻을 더합니다. who = rulers로 바꿔 읽으면 'rulers wanted to collect ~'가 됩니다.",
        "tip": "아이가 콤마 뒤 who가 어디를 가리키는지 못 찾으면, who를 'rulers'로 바꿔 문장이 말이 되는지 확인하게 해 주세요. 문장 앞의 굵은 명사(Ptolemy family)가 아니라 '사람(rulers)'을 받는다는 점을 짚어 주세요."
      },
      {
        "point": "4형식 동사 give + 간접목적어 + 직접목적어",
        "quote": "Some scholars believe that the port of Alexandria gave the library special rights to search every ship for books, copy them, and return the copies.",
        "explain": "gave는 'gave + 누구에게(library) + 무엇을(special rights)' 순서로 쓰는 4형식 동사입니다. 뒤의 to search ~, copy ~, and return ~은 rights를 꾸며 '책을 찾고, 베끼고, 사본을 돌려주는' 권리라고 설명해요.",
        "tip": "아이가 'gave the library special rights'를 헷갈리면, 'gave [the library] [special rights]'처럼 괄호로 나눠 '도서관에 특별한 권리를 주었다'는 순서를 표시해 주세요. 동사 세 개(search, copy, return)가 to 하나로 이어지는 병렬 구조라는 점도 알려 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "파피루스 두루마리를 만드는 방법",
          "알렉산드리아 항구에서 무역하는 방법",
          "고대 그리스 신화에 나오는 뮤즈들",
          "알렉산드리아 도서관의 탄생과 소멸, 그리고 그 의미"
        ],
        "answer": 3,
        "explanation": "도서관의 탄생과 규모(1~3문단), 그리고 훼손되어 사라진 뒤에도 남은 의미(4문단)를 다루고 있어요.",
        "evidence": "the city of Alexandria in Egypt was home to one of the greatest libraries in the ancient world. ... Sadly, the great library no longer exists. ... it reminds us of the human dream",
        "tip": "2번 항구와 3번 뮤즈는 도서관을 설명하는 소재일 뿐이에요. '도서관의 처음(탄생) → 끝(소멸) → 오늘날의 의미' 흐름을 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "알렉산드리아 도서관은 기원전 3세기에 프톨레마이오스 가문이 세웠다.",
          "도서관의 학자들은 천문학과 의학은 연구하지 않았다.",
          "도서관이 소장한 두루마리 수는 정확히 기록되어 있다.",
          "도서관은 지금도 원래 모습 그대로 남아 있다."
        ],
        "answer": 0,
        "explanation": "첫 문단에서 기원전 3세기에 프톨레마이오스 가문이 세웠다고 했어요. 학자들은 천문학·의학 등도 연구했고, 두루마리 수는 정확히 모르며, 도서관은 더 이상 존재하지 않아요.",
        "evidence": "It was built in the 3rd century BC by rulers of the Greek Ptolemy family, who wanted to collect all the knowledge on Earth.",
        "tip": "2번은 'They studied astronomy, medicine, geography, and literature'와 정반대예요. 3번은 'No one knows exactly'를 놓친 함정이에요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 scrolls의 의미로 가장 적절한 것은?",
        "options": [
          "지도",
          "두루마리(옛날 책)",
          "항구",
          "조각상"
        ],
        "answer": 1,
        "explanation": "도서관이 '소장한' 것의 수를 말하고 있으므로, 옛날 책인 두루마리가 알맞아요.",
        "evidence": "No one knows exactly how many scrolls the library held, but some ancient writers say it had hundreds of thousands.",
        "tip": "아이가 모르면 '도서관에 있는 것 중 수를 셀 수 있는 것'을 떠올리게 해 주세요. 'hundreds of thousands(수십만)'가 책의 수를 말한다는 점이 힌트예요."
      }
    ]
  },
  {
    "id": 23,
    "day": 12,
    "slot": 1,
    "topic": "환경",
    "level": "A2",
    "title": "Saving the Sea Turtles",
    "titleKo": "바다거북을 구하자",
    "text": "Sea turtles have lived on Earth for more than 100 million years. They swim across entire oceans and return to the same beaches where they were born to lay their eggs. But today, these amazing animals are in danger.\n\nOne of the biggest problems is plastic. Turtles often mistake floating plastic bags for jellyfish, their favorite food. When they eat the plastic, it fills their stomachs and can kill them. Another danger is that people build hotels and houses on the beaches where turtles lay eggs. Baby turtles also get {{confused}} by bright lights from buildings and walk toward the road instead of the sea.\n\nFortunately, many people are working to protect sea turtles. Volunteers clean up beaches, and some countries have passed laws against plastic bags. In some places, workers move turtle eggs to safe areas and guide baby turtles to the ocean.\n\nYou can help, too. Using fewer plastic bags and turning off unnecessary lights near the beach are small but important steps.",
    "translation": "바다거북은 1억 년 넘게 지구에 살아왔습니다. 그들은 바다 전체를 헤엄쳐 건너고, 알을 낳기 위해 태어난 바로 그 해변으로 돌아옵니다. 그러나 오늘날 이 놀라운 동물들은 위험에 처해 있습니다.\n\n가장 큰 문제 중 하나는 플라스틱입니다. 거북은 떠다니는 비닐봉지를 그들이 가장 좋아하는 먹이인 해파리로 착각하는 경우가 많습니다. 플라스틱을 먹으면 뱃속이 가득 차 죽음에 이를 수 있습니다. 또 다른 위험은 사람들이 거북이 알을 낳는 해변에 호텔과 집을 짓는 것입니다. 새끼 거북은 건물의 밝은 불빛에 헷갈려 바다 대신 도로 쪽으로 걸어갑니다.\n\n다행히도 많은 사람이 바다거북을 보호하기 위해 노력하고 있습니다. 자원봉사자들은 해변을 치우고, 일부 나라는 비닐봉지를 규제하는 법을 통과시켰습니다. 어떤 곳에서는 작업자들이 거북 알을 안전한 곳으로 옮기고 새끼 거북을 바다로 안내합니다.\n\n당신도 도울 수 있습니다. 비닐봉지를 덜 쓰고 해변 근처의 불필요한 불을 끄는 것은 작지만 중요한 실천입니다.",
    "vocab": [
      {
        "word": "sea turtle",
        "pos": "명사",
        "meaning": "바다거북",
        "tip": "제목과 첫 문단의 핵심어예요."
      },
      {
        "word": "lay eggs",
        "pos": "숙어",
        "meaning": "알을 낳다",
        "tip": "lay-laid-laid로 변해요. lay their eggs는 '알을 낳다'예요."
      },
      {
        "word": "in danger",
        "pos": "숙어",
        "meaning": "위험에 처한",
        "tip": "are in danger는 '위험에 처해 있다'예요."
      },
      {
        "word": "mistake A for B",
        "pos": "숙어",
        "meaning": "A를 B로 착각하다",
        "tip": "mistake plastic bags for jellyfish는 '비닐봉지를 해파리로 착각하다'예요."
      },
      {
        "word": "jellyfish",
        "pos": "명사",
        "meaning": "해파리",
        "tip": "jelly(젤리) + fish(물고기)로 만들어진 단어예요."
      },
      {
        "word": "stomach",
        "pos": "명사",
        "meaning": "위, 뱃속",
        "tip": "fills their stomachs는 '뱃속을 채운다'예요. 발음에 주의해요(/ˈstʌmək/)."
      },
      {
        "word": "confused",
        "pos": "형용사",
        "meaning": "혼란스러워하는, 헷갈려 하는",
        "tip": "get confused by ~는 '~ 때문에 헷갈리다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "unnecessary",
        "pos": "형용사",
        "meaning": "불필요한",
        "tip": "un(아닌) + necessary(필요한)예요."
      }
    ],
    "grammar": [
      {
        "point": "관계부사 where (beaches where they were born)",
        "quote": "They swim across entire oceans and return to the same beaches where they were born to lay their eggs.",
        "explain": "where는 앞의 장소(the same beaches)를 받아 '그곳에서 태어난'처럼 장소를 설명해 주는 관계부사입니다. to lay their eggs는 '알을 낳기 위해'라는 목적을 나타내요.",
        "tip": "아이가 'where they were born'을 못 묶으면, where를 'there'로 바꿔 'they were born there'가 되는지 확인하게 해 주세요. '태어난 바로 그 해변'으로 우리말을 먼저 해 보게 하면 쉬워요."
      },
      {
        "point": "mistake A for B (A를 B로 착각하다)",
        "quote": "Turtles often mistake floating plastic bags for jellyfish, their favorite food.",
        "explain": "mistake 뒤에 A(실제 대상), for 뒤에 B(착각한 대상)가 옵니다. '비닐봉지(실제)를 해파리(착각)로 착각한다'는 뜻이에요.",
        "tip": "아이가 for를 '위해'로 해석하면 어색해져요. 'mistake A for B = A를 B라고 잘못 안다'라는 틀 전체를 외우게 해 주세요. 'take A for B'도 같은 뜻이라는 점을 알려 주면 좋아요."
      },
      {
        "point": "동명사 주어 (Using fewer bags ... are small but important steps)",
        "quote": "Using fewer plastic bags and turning off unnecessary lights near the beach are small but important steps.",
        "explain": "Using ~과 turning off ~이 and로 이어진 긴 주어이고, 동사는 are입니다. 동명사로 시작하는 주어는 단수 취급이 보통이지만, and로 두 가지 행동이 연결되면 복수 동사(are)를 씁니다.",
        "tip": "아이가 '주어가 뭐예요?'라고 물으면, 'Using ~ and turning off ~' 전체를 괄호로 묶어 주세요. 두 가지 행동이 and로 묶여 있으니 동사가 are인 것이라고 설명해 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "해파리를 관찰하고 채집하는 방법",
          "호텔과 건물을 안전하게 짓는 건축 법규",
          "바다거북이 처한 위험과 바다거북을 보호하는 방법",
          "바다거북의 산란 주기와 이동 경로"
        ],
        "answer": 2,
        "explanation": "플라스틱·해변 개발·불빛으로 인한 위험(1~2문단)과 보호 활동·우리가 할 수 있는 일(3~4문단)을 다루고 있어요.",
        "evidence": "But today, these amazing animals are in danger. ... Fortunately, many people are working to protect sea turtles. ... You can help, too.",
        "tip": "4번 '산란 주기'는 글에 자세히 나오지 않아요. '위험(in danger)'과 '보호(protect)'라는 두 낱말이 글의 중심이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "바다거북은 비닐봉지를 해파리와 정확히 구별해 먹지 않는다.",
          "새끼 거북은 밝은 불빛 덕분에 바다 쪽으로 잘 걸어간다.",
          "어떤 나라들은 비닐봉지 사용을 장려하는 법을 통과시켰다.",
          "바다거북은 알을 낳기 위해 태어난 해변으로 돌아온다."
        ],
        "answer": 3,
        "explanation": "첫 문단에서 태어난 바로 그 해변으로 돌아와 알을 낳는다고 했어요. 거북은 비닐봉지를 해파리로 착각하고, 불빛에 헷갈려 도로 쪽으로 가며, 나라들은 비닐봉지를 '규제하는' 법을 통과시켰어요.",
        "evidence": "They swim across entire oceans and return to the same beaches where they were born to lay their eggs.",
        "tip": "1번의 '정확히 구별해'는 본문의 'mistake ~ for(착각하다)'와 반대예요. 3번은 'against(반대하는)'를 '장려하는'으로 바꾼 함정이에요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 confused의 의미로 가장 적절한 것은?",
        "options": [
          "혼란스러워하는, 헷갈려 하는",
          "화가 난",
          "졸린",
          "배고픈"
        ],
        "answer": 0,
        "explanation": "새끼 거북이 밝은 불빛 때문에 바다 대신 도로 쪽으로 걸어간다고 했으므로, '헷갈려 하는'이라는 뜻이에요.",
        "evidence": "Baby turtles also get confused by bright lights from buildings and walk toward the road instead of the sea.",
        "tip": "뒤에 이어지는 'instead of the sea(바다 대신)'가 결과를 보여 줘요. 밝은 불빛 때문에 길을 잘못 드는 상황이라고 설명해 주세요."
      }
    ]
  },
  {
    "id": 24,
    "day": 12,
    "slot": 2,
    "topic": "일상",
    "level": "A2",
    "title": "The Power of a Smile",
    "titleKo": "미소의 힘",
    "text": "Have you ever smiled at a stranger and received a smile back? It sounds like a small thing, but a smile can change the mood of a whole room.\n\nScientists say that smiling is good for our bodies. When we smile, our brain releases chemicals that make us feel happier and calmer. Even a {{fake}} smile can help a little, because the muscles in our face send signals to the brain. Smiling also lowers stress and can help our hearts stay healthy.\n\nA smile is powerful in social situations, too. People who smile often seem more friendly and confident. When we smile at others, they usually smile back without thinking. This is called 'emotional infection'—feelings spread from person to person just like colds.\n\nSo the next time you feel nervous before a test or a meeting, try smiling for ten seconds. You may feel a little braver. And if you give a smile to someone else, you might make their day better, too.",
    "translation": "낯선 사람에게 미소 지어 봤다가 미소를 돌려받은 적 있나요? 사소하게 들리지만, 미소 하나가 방 안 전체의 분위기를 바꿀 수 있습니다.\n\n과학자들은 웃는 것이 몸에 좋다고 말합니다. 우리가 웃으면 뇌에서 화학 물질이 나와 기분을 더 행복하고 차분하게 만들어 줍니다. 얼굴 근육이 뇌로 신호를 보내기 때문에 억지로 웃어도 조금은 도움이 됩니다. 웃음은 스트레스도 낮춰 주고 심장이 건강을 유지하도록 돕습니다.\n\n미소는 사회생활에서도 힘이 셉니다. 자주 웃는 사람은 더 친근하고 자신감 있어 보입니다. 우리가 다른 사람에게 웃으면 그들도 거의 무의식적으로 웃어 줍니다. 이것은 '감정 전염'이라고 불리는데, 감기는 것처럼 감정도 사람에서 사람으로 퍼지는 것입니다.\n\n그래서 다음번에 시험이나 면접을 앞두고 긴장되면, 10초 동안 웃어 보세요. 조금 더 용감하게 느껴질지 모릅니다. 그리고 다른 누군가에게 미소를 지어 준다면, 그 사람의 하루도 더 좋게 만들 수 있을 거예요.",
    "vocab": [
      {
        "word": "mood",
        "pos": "명사",
        "meaning": "기분, 분위기",
        "tip": "the mood of a whole room은 '방 전체의 분위기'예요."
      },
      {
        "word": "release",
        "pos": "동사",
        "meaning": "방출하다, 내놓다",
        "tip": "releases chemicals는 '화학 물질을 내놓는다'예요. 21번 지문에서도 나왔어요."
      },
      {
        "word": "chemical",
        "pos": "명사",
        "meaning": "화학 물질",
        "tip": "화학 물질을 뜻하는 명사로도, '화학의'라는 형용사로도 쓰여요."
      },
      {
        "word": "fake",
        "pos": "형용사",
        "meaning": "가짜의, 억지로 지은",
        "tip": "a fake smile은 '억지 웃음'이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "muscle",
        "pos": "명사",
        "meaning": "근육",
        "tip": "the muscles in our face는 '얼굴 근육'이에요."
      },
      {
        "word": "lower",
        "pos": "동사",
        "meaning": "낮추다",
        "tip": "lowers stress는 '스트레스를 낮춘다'예요. 형용사로 '더 낮은'이라는 뜻도 있어요."
      },
      {
        "word": "confident",
        "pos": "형용사",
        "meaning": "자신감 있는",
        "tip": "more friendly and confident는 '더 친근하고 자신감 있어 보이는'이에요."
      },
      {
        "word": "nervous",
        "pos": "형용사",
        "meaning": "긴장한, 불안한",
        "tip": "feel nervous before a test는 '시험 전에 긴장되다'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 who (사람 + who + 동사)",
        "quote": "People who smile often seem more friendly and confident.",
        "explain": "who는 앞의 People을 꾸며 '자주 웃는 사람들'이라는 뜻을 더합니다. 문장의 진짜 동사는 who 뒤가 아니라 People에 이어지는 seem이에요.",
        "tip": "아이가 'smile이 동사 아닌가요?'라고 하면, who 절은 주어 덩어리(People who smile) 안에 들어 있는 설명이고 문장 전체의 동사는 seem이라고 알려 주세요. 'People / who smile / seem ~'로 세 덩어리로 끊어 읽게 하면 좋아요."
      },
      {
        "point": "사역동사 make + 목적어 + 동사원형 (~하게 만들다)",
        "quote": "When we smile, our brain releases chemicals that make us feel happier and calmer.",
        "explain": "make + 목적어 + 동사원형은 '~가 …하게 만들다'라는 뜻입니다. 여기서는 '우리를 더 행복하고 차분하게 느끼게 만드는' 화학 물질이에요. feel은 형용사(happier, calmer)를 꾸며 주는 감각동사예요.",
        "tip": "아이가 'make us feel'을 '우리가 만든다'로 해석하면, 'make + [us] + [feel]'처럼 괄호를 쳐서 '우리가 느끼도록 만든다'로 읽게 해 주세요. make 뒤의 feel에는 to가 붙지 않는다는 점도 알려 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "얼굴 근육을 단련하는 운동 방법",
          "웃음이 몸과 사회생활에 미치는 긍정적인 힘",
          "감기와 같은 질병이 퍼지는 경로",
          "시험 전에 긴장을 푸는 호흡법"
        ],
        "answer": 1,
        "explanation": "웃음이 몸에 좋은 이유(2문단)와 사회생활에서의 힘(3문단), 그리고 우리가 실천할 수 있는 팁(4문단)을 담고 있어요.",
        "evidence": "Scientists say that smiling is good for our bodies. ... A smile is powerful in social situations, too.",
        "tip": "3번의 감기는 감정 전염을 설명하는 비유(just like colds)일 뿐이에요. 'bodies(몸)'와 'social situations(사회생활)'가 글의 두 축이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "웃는 사람은 다른 사람에게 덜 친절해 보인다.",
          "감정은 사람에서 사람으로 퍼지지 않는다.",
          "억지로 웃어도 얼굴 근육이 뇌로 신호를 보내 조금은 도움이 된다.",
          "웃으면 스트레스가 높아진다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 '얼굴 근육이 뇌로 신호를 보내기 때문에 억지로 웃어도 조금은 도움이 된다'고 했어요. 웃음은 스트레스를 낮추고, 웃는 사람은 더 친근해 보이며, 감정은 감기처럼 퍼져요.",
        "evidence": "Even a fake smile can help a little, because the muscles in our face send signals to the brain.",
        "tip": "3번은 'lower(낮추다)'를 '높이다'로 바꾼 함정이에요. 본문의 lowers stress와 lowers를 찾아 밑줄 치게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 fake의 의미로 가장 적절한 것은?",
        "options": [
          "아주 밝은",
          "오래된",
          "자연스러운",
          "가짜의, 억지로 지은"
        ],
        "answer": 3,
        "explanation": "'Even a fake smile can help a little'은 '억지로 짓는 가짜 미소도 조금은 도움이 된다'는 뜻이에요. natural의 반대말이에요.",
        "evidence": "Even a fake smile can help a little, because the muscles in our face send signals to the brain.",
        "tip": "아이가 'Even(심지어)'이라는 단서에 주목하게 해 주세요. '심지어 ~까지도 도움이 된다'니까 진짜 웃음이 아닌 '억지 웃음'이라고 추론할 수 있어요."
      }
    ]
  },
  {
    "id": 25,
    "day": 13,
    "slot": 1,
    "topic": "기술",
    "level": "A2",
    "title": "How 3D Printers Work",
    "titleKo": "3D 프린터는 어떻게 작동할까?",
    "text": "Imagine printing a toy car, a pair of shoes, or even a small house. With a 3D printer, this is no longer just a dream.\n\nA normal printer puts ink onto paper in two dimensions: up and down. A 3D printer, however, builds objects in three dimensions. It works by adding material layer by layer. First, a computer program cuts the object into hundreds of very thin slices. Then the printer puts down a thin layer of plastic or another material for each slice. When the layers are {{stacked}} together, the object grows upward until it is complete.\n\n3D printing is already changing many areas. Doctors print exact models of bones to study before a difficult operation. Engineers quickly print parts for machines. Some companies even print food, such as chocolate shapes or pizza, for special events.\n\nIn the future, 3D printers may become as common as microwaves. Then anyone could print what they need at home instead of buying it at a store.",
    "translation": "장난감 자동차, 신발 한 켤레, 심지어 작은 집까지 인쇄한다고 상상해 보세요. 3D 프린터가 있으면 이것은 더 이상 꿈만은 아닙니다.\n\n일반 프린터는 종이 위에 잉크를 가로세로 두 방향으로 놓습니다. 그러나 3D 프린터는 물체를 가로·세로·높이의 세 방향으로 만듭니다. 그것은 재료를 한 층씩 쌓아서 작동합니다. 먼저 컴퓨터 프로그램이 물체를 아주 얇은 조각 수백 개로 자릅니다. 그다음 프린터가 조각 하나마다 플라스틱이나 다른 재료의 얇은 층을 깔아 놓습니다. 층들이 함께 쌓이면 물체는 완성될 때까지 위쪽으로 자라납니다.\n\n3D 프린팅은 이미 많은 분야를 바꾸고 있습니다. 의사들은 어려운 수술 전에 연구하기 위해 뼈의 정확한 모델을 인쇄합니다. 엔지니어들은 기계 부품을 빠르게 인쇄합니다. 어떤 회사들은 특별한 행사를 위해 초콜릿 모양이나 피자 같은 음식을 인쇄하기까지 합니다.\n\n앞으로 3D 프린터는 전자레인지만큼 흔해질지도 모릅니다. 그러면 누구나 가게에서 사는 대신 집에서 필요한 것을 인쇄할 수 있게 될 것입니다.",
    "vocab": [
      {
        "word": "dimension",
        "pos": "명사",
        "meaning": "차원, 방향",
        "tip": "two dimensions(2차원), three dimensions(3차원)처럼 써요."
      },
      {
        "word": "material",
        "pos": "명사",
        "meaning": "재료",
        "tip": "a thin layer of plastic or another material은 '플라스틱이나 다른 재료의 얇은 층'이에요."
      },
      {
        "word": "layer",
        "pos": "명사",
        "meaning": "층",
        "tip": "layer by layer는 '한 층씩'이라는 뜻이에요. 3번·13번 지문에서도 나왔어요."
      },
      {
        "word": "slice",
        "pos": "명사",
        "meaning": "조각, 얇게 썬 조각",
        "tip": "very thin slices는 '아주 얇은 조각들'이에요."
      },
      {
        "word": "stack",
        "pos": "동사",
        "meaning": "쌓다, 포개다",
        "tip": "are stacked together는 '함께 쌓이다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "complete",
        "pos": "형용사",
        "meaning": "완성된, 완전한",
        "tip": "until it is complete는 '그것이 완성될 때까지'예요."
      },
      {
        "word": "operation",
        "pos": "명사",
        "meaning": "수술; 작업",
        "tip": "before a difficult operation은 '어려운 수술 전에'예요."
      },
      {
        "word": "common",
        "pos": "형용사",
        "meaning": "흔한, 일반적인",
        "tip": "as common as microwaves는 '전자레인지만큼 흔한'이에요."
      }
    ],
    "grammar": [
      {
        "point": "원급 비교 as ~ as (…만큼 ~한)",
        "quote": "In the future, 3D printers may become as common as microwaves.",
        "explain": "as + 형용사 + as는 두 대상이 같은 정도임을 나타내 '~만큼 …한'이라는 뜻입니다. '3D 프린터가 전자레인지만큼 흔해질지도 모른다'는 뜻이에요.",
        "tip": "아이가 'as가 두 번 나와요'라고 하면, 'as [형용사] as [비교 대상]'을 한 덩어리 틀로 보여 주세요. '3D printer = microwave'처럼 두 대상에 동그라미를 치며 같은 정도임을 표시해 주면 쉬워요."
      },
      {
        "point": "instead of + 동명사 (~하는 대신에)",
        "quote": "Then anyone could print what they need at home instead of buying it at a store.",
        "explain": "instead of 뒤에 동사가 오면 동명사(-ing)가 와야 합니다. '가게에서 사는 대신 집에서 인쇄한다'는 뜻이에요. what they need는 '그들이 필요한 것'이라는 명사절이에요.",
        "tip": "아이가 'instead of buying'을 '사는 대신'으로 해석하면 잘했어요. instead of 뒤에는 to부정사가 아니라 -ing가 온다고 짚어 주세요. 'instead of + 명사'와 비교해 보여 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "3D 프린터의 작동 원리와 활용 분야",
          "일반 프린터에 쓰이는 잉크의 종류",
          "의사가 수술을 준비하는 과정",
          "전자레인지가 발명된 역사"
        ],
        "answer": 0,
        "explanation": "층을 쌓아 물체를 만드는 원리(1~2문단), 의료·산업·식품 등 활용 분야(3문단), 미래의 모습(4문단)을 설명하고 있어요.",
        "evidence": "It works by adding material layer by layer. ... 3D printing is already changing many areas.",
        "tip": "3번 '의사'는 활용 사례 중 하나예요. 글의 중심어 '3D printer'가 여러 문단에 반복되는지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "3D 프린터는 물체를 한 번에 통째로 찍어 낸다.",
          "3D 프린터는 컴퓨터 프로그램이 자른 얇은 조각들을 층층이 쌓아 물체를 만든다.",
          "의사들은 수술 전에 뼈 모델 대신 종이 도면을 인쇄한다.",
          "3D 프린터로는 음식을 인쇄할 수 없다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 컴퓨터 프로그램이 자른 얇은 조각마다 재료의 층을 쌓아 물체를 완성한다고 했어요. 의사들은 뼈의 정확한 모델을 인쇄하고, 초콜릿·피자 같은 음식도 인쇄해요.",
        "evidence": "First, a computer program cuts the object into hundreds of very thin slices. ... When the layers are stacked together, the object grows upward until it is complete.",
        "tip": "1번은 'layer by layer(한 층씩)'와 정반대이고, 4번은 'Some companies even print food'와 모순돼요. each slice → layer → stacked 순서를 번호로 표시하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 stacked의 의미로 가장 적절한 것은?",
        "options": [
          "잘린",
          "녹은",
          "쌓인, 포개진",
          "섞인"
        ],
        "answer": 2,
        "explanation": "층들이 '함께 쌓이면' 물체가 위로 자란다고 했으므로 '쌓인, 포개진'이에요.",
        "evidence": "When the layers are stacked together, the object grows upward until it is complete.",
        "tip": "뒤의 'grows upward(위로 자란다)'가 결과를 알려 줘요. 층을 위로 포개는 장면을 떠올리게 해 주세요."
      }
    ]
  },
  {
    "id": 26,
    "day": 13,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "A2",
    "title": "The New Kid in Class",
    "titleKo": "반에 온 새 친구",
    "text": "On the first day of the new school year, a boy named Daniel walked into Class 2-B. He had just moved from another city, and he did not know anyone. He sat alone at the back and looked out the window.\n\nAt lunch, a girl named Sora noticed that Daniel was eating by himself under a tree. She remembered how lonely she had felt when she first came to this school two years ago. So she took her lunch box and sat down next to him. 'Hi, I'm Sora. The school lunch here is not bad, but the bread in my mom's sandwiches is the best,' she said with a smile.\n\nDaniel looked surprised, then smiled back. They talked about soccer, video games, and their favorite singers. By the end of lunch, they were laughing like old friends.\n\nThe next morning, Daniel walked into class and sat next to Sora—not at the back. Making a new friend had taken only one small act of {{kindness}}.",
    "translation": "새 학년 첫날, 다니엘이라는 소년이 2학년 2반 교실로 들어왔다. 그는 다른 도시에서 막 이사 와서 아는 사람이 아무도 없었다. 그는 뒷자리에 혼자 앉아 창밖을 내다보았다.\n\n점심시간에 소라라는 여자아이는 다니엘이 나무 아래에서 혼자 밥을 먹고 있는 것을 보았다. 그녀는 2년 전 처음 이 학교에 왔을 때 얼마나 외로웠는지 기억해 냈다. 그래서 소라는 도시락을 들고 다니엘 옆에 앉았다. \"안녕, 나는 소라야. 여기 학교 급식도 나쁘지 않은데, 우리 엄마가 싸 주신 샌드위치 빵이 최고야.\" 그녀가 미소 지으며 말했다.\n\n다니엘은 놀란 표정이었다가 미소를 되돌려 지었다. 두 사람은 축구, 비디오 게임, 좋아하는 가수에 대해 이야기를 나눴다. 점심시간이 끝날 무렵, 그들은 오래된 친구처럼 웃고 있었다.\n\n다음 날 아침, 다니엘은 교실로 들어와 뒷자리가 아니라 소라 옆에 앉았다. 새 친구를 사귀는 데는 작은 친절 한 번이면 충분했던 것이다.",
    "vocab": [
      {
        "word": "alone",
        "pos": "부사",
        "meaning": "혼자서",
        "tip": "sat alone은 '혼자 앉았다'예요. by himself와 비슷한 뜻이에요."
      },
      {
        "word": "notice",
        "pos": "동사",
        "meaning": "알아차리다",
        "tip": "noticed that ~은 '~인 것을 알아차렸다'예요. 1번 지문에도 나왔어요."
      },
      {
        "word": "lonely",
        "pos": "형용사",
        "meaning": "외로운",
        "tip": "alone(혼자인 상태)과 달리 lonely는 '외롭게 느끼는' 마음이에요."
      },
      {
        "word": "surprised",
        "pos": "형용사",
        "meaning": "놀란",
        "tip": "looked surprised는 '놀란 표정이었다'예요."
      },
      {
        "word": "favorite",
        "pos": "형용사",
        "meaning": "가장 좋아하는",
        "tip": "their favorite singers는 '그들이 가장 좋아하는 가수들'이에요."
      },
      {
        "word": "act",
        "pos": "명사",
        "meaning": "행동, 행위",
        "tip": "one small act of kindness는 '작은 친절 한 번'이에요."
      },
      {
        "word": "kindness",
        "pos": "명사",
        "meaning": "친절",
        "tip": "kind(친절한)의 명사형이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "smile",
        "pos": "명사",
        "meaning": "미소",
        "tip": "with a smile은 '미소 지으며'예요."
      }
    ],
    "grammar": [
      {
        "point": "과거완료 (had + 과거분사: 기억보다 더 이전에)",
        "quote": "She remembered how lonely she had felt when she first came to this school two years ago.",
        "explain": "had felt는 소라가 '기억해 낸' 시점보다 더 이전(2년 전 처음 왔을 때)에 느꼈던 감정을 나타냅니다. 과거의 한 시점보다 앞선 일은 had + 과거분사로 써요.",
        "tip": "아이가 'felt가 아니라 had felt인 이유'를 묻는다면, 시간 순서를 [2년 전 외로웠다] → [오늘 기억했다]로 그려 보여 주세요. 먼저 일어난 쪽에 had를 붙인다고 설명하면 쉬워요."
      },
      {
        "point": "동명사 주어 (Making a new friend ~)",
        "quote": "Making a new friend had taken only one small act of kindness.",
        "explain": "Making a new friend는 문장의 주어로, '새 친구를 사귀는 일'이라는 뜻입니다. 동명사구가 주어일 때는 단수로 취급해 동사 had를 썼어요.",
        "tip": "아이가 'Making이 왜 문장 맨 앞에 와요?'라고 물으면, 'To make(~하는 것)도 주어가 되지만 여기서는 이미 끝난 일을 말하니 Making을 썼다'고 알려 주세요. '친구 사귀는 일 = 한 번의 작은 친절'로 등식을 만들어 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "학교 급식이 맛있어지는 비결",
          "2학년 2반의 축구 경기 결과",
          "새 학교로 전학 가는 방법",
          "작은 친절이 새로운 친구를 만든다는 이야기"
        ],
        "answer": 3,
        "explanation": "혼자 있던 전학생 다니엘에게 소라가 먼저 다가가 앉아 준 작은 친절로 둘이 친구가 되었다는 이야기예요.",
        "evidence": "Making a new friend had taken only one small act of kindness.",
        "tip": "1번 '급식'과 2번 '축구'는 대화 소재일 뿐이에요. 마지막 문장에 글의 교훈이 담겨 있다는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "다니엘은 새 학년 첫날 반 뒷자리에 혼자 앉았다.",
          "소라는 다니엘을 알면서도 처음에는 모른 척했다.",
          "다니엘과 소라는 축구 이야기는 하지 않았다.",
          "다음 날 다니엘은 여전히 뒷자리에 혼자 앉았다."
        ],
        "answer": 0,
        "explanation": "첫 문단에서 다니엘이 뒷자리에 혼자 앉아 창밖을 봤다고 했어요. 소라는 먼저 다가가 나란히 앉았고, 둘은 축구 이야기도 나눴으며, 다음 날 다니엘은 소라 옆에 앉았어요.",
        "evidence": "He sat alone at the back and looked out the window.",
        "tip": "4번은 마지막 문장의 'sat next to Sora—not at the back'과 정반대예요. 'not at the back'에 밑줄을 치게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 kindness의 의미로 가장 적절한 것은?",
        "options": [
          "재치",
          "친절",
          "약속",
          "용기"
        ],
        "answer": 1,
        "explanation": "소라가 먼저 다가가 나란히 앉아 준 '작은 친절' 덕분에 친구가 되었다는 문장이에요.",
        "evidence": "Making a new friend had taken only one small act of kindness.",
        "tip": "아이가 kind(친절한)라는 형용사를 떠올릴 수 있게 해 주세요. 'act of kindness = 친절한 행동'이라는 덩어리로 외워 두면 좋아요."
      }
    ]
  },
  {
    "id": 27,
    "day": 14,
    "slot": 1,
    "topic": "과학",
    "level": "A2",
    "title": "Why Do Cats Purr?",
    "titleKo": "고양이는 왜 그르렁거릴까?",
    "text": "Have you ever heard a cat purr? It is a soft, steady sound like a small engine. Most people think cats purr only when they are happy. But scientists have found that cats also purr when they are scared or in pain.\n\nSo why do cats make this sound? One idea is that purring calms the cat itself. The gentle vibration may help reduce stress and pain, much like a mother's heartbeat calms a baby.\n\nAnother interesting theory is that purring helps cats {{heal}} faster. Cats purr at a low frequency—between 25 and 150 vibrations per second. Some studies suggest that these vibrations can help bones and muscles recover more quickly after an injury.\n\nCats are not the only animals that purr; rabbits and guinea pigs can purr, too. But no animal purrs quite like a cat. The next time you hear a cat purring on your lap, remember: it may be telling you far more than 'I am happy.'",
    "translation": "고양이가 그르렁거리는 소리를 들어 본 적 있나요? 그것은 작은 엔진처럼 부드럽고 규칙적인 소리입니다. 대부분의 사람은 고양이가 기쁠 때만 그르렁거린다고 생각합니다. 그러나 과학자들은 고양이가 무서울 때나 아플 때도 그르렁거린다는 것을 알아냈습니다.\n\n그렇다면 고양이는 왜 이런 소리를 낼까요? 한 가지 생각은 그르렁거림이 고양이 자신을 진정시킨다는 것입니다. 부드러운 진동은 마치 엄마의 심장 박동이 아기를 달래는 것처럼 스트레스와 통증을 줄이는 데 도움이 될 수 있습니다.\n\n또 다른 흥미로운 가설은 그르렁거림이 고양이가 더 빨리 낫도록 돕는다는 것입니다. 고양이는 25~150회 진동하는 낮은 주파수로 그르렁거립니다. 일부 연구는 이러한 진동이 부상 후 뼈와 근육이 더 빨리 회복되도록 도울 수 있다고 보여 줍니다.\n\n고양이만 그르렁거리는 동물은 아닙니다. 토끼와 기니피그도 그르렁거릴 수 있습니다. 그러나 고양이만큼 그르렁거리는 동물은 없습니다. 다음에 무릎 위에서 그르렁거리는 고양이를 듣게 되면 기억하세요. 그 소리는 '나는 행복해'보다 훨씬 많은 것을 말해 주고 있을지 모릅니다.",
    "vocab": [
      {
        "word": "purr",
        "pos": "동사",
        "meaning": "그르렁거리다(고양이가 목을 울리다)",
        "tip": "제목의 핵심 동사예요. 명사로 '그르렁 소리'라는 뜻도 있어요."
      },
      {
        "word": "steady",
        "pos": "형용사",
        "meaning": "규칙적인, 꾸준한",
        "tip": "a soft, steady sound는 '부드럽고 규칙적인 소리'예요."
      },
      {
        "word": "scared",
        "pos": "형용사",
        "meaning": "무서워하는, 겁먹은",
        "tip": "are scared는 '무서워하다'예요. scary는 '무서운(대상)'이에요."
      },
      {
        "word": "pain",
        "pos": "명사",
        "meaning": "통증, 아픔",
        "tip": "in pain은 '아파서, 통증이 있어'예요."
      },
      {
        "word": "gentle",
        "pos": "형용사",
        "meaning": "부드러운, 온화한",
        "tip": "The gentle vibration은 '부드러운 진동'이에요."
      },
      {
        "word": "vibration",
        "pos": "명사",
        "meaning": "진동",
        "tip": "vibrate(진동하다)의 명사형이에요. 25~150 vibrations per second로 나와요."
      },
      {
        "word": "reduce",
        "pos": "동사",
        "meaning": "줄이다",
        "tip": "reduce stress and pain은 '스트레스와 통증을 줄이다'예요."
      },
      {
        "word": "heal",
        "pos": "동사",
        "meaning": "낫다, 치유되다",
        "tip": "helps cats heal faster는 '고양이가 더 빨리 낫도록 돕는다'예요. 밑줄 친 단어 문제의 정답이에요."
      }
    ],
    "grammar": [
      {
        "point": "지각동사 hear + 목적어 + -ing (~가 …하고 있는 것을 듣다)",
        "quote": "The next time you hear a cat purring on your lap, remember: it may be telling you far more than 'I am happy.'",
        "explain": "hear + 목적어 + 동사원형/-ing는 '~가 …하는 것을 듣다'라는 뜻입니다. 여기서는 고양이가 그르렁거리는 동작이 진행되는 모습을 듣는 것이라 purring을 썼어요. the next time은 '다음에 ~할 때'라는 접속사 역할이에요.",
        "tip": "아이가 'hear 다음에 왜 purr가 아니라 purring인가요?'라고 물으면, '그르렁거리는 중인 소리를 들었다'이므로 진행의 -ing를 쓴다고 알려 주세요. 'I heard a bird sing.'과 'I heard a bird singing.'을 비교해 보여 주면 좋아요."
      },
      {
        "point": "help + (to) 동사원형 (~하는 것을 돕다)",
        "quote": "The gentle vibration may help reduce stress and pain, much like a mother's heartbeat calms a baby.",
        "explain": "help 뒤에 다른 동사가 오면 'help + (to) + 동사원형' 형태로 '~하도록 돕다'라는 뜻입니다. 여기서는 help reduce(~을 줄이도록 돕다)로 to가 생략됐어요. much like는 '꼭 ~처럼'이라는 뜻이에요.",
        "tip": "아이가 'help 다음에 왜 to가 없어요?'라고 묻는다면, help 뒤의 to는 생략할 수 있어서 reduce만 쓴 것이라고 알려 주세요. 'help + 목적어 + 동사원형(helps cats heal)'과 'help + 동사원형(help reduce)' 둘 다 가능하다는 점을 짚어 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "강아지와 토끼의 생활 방식 차이",
          "저주파 소리를 녹음하는 기술",
          "고양이가 그르렁거리는 여러 가지 이유와 효능",
          "고양이의 수명을 늘리는 방법"
        ],
        "answer": 2,
        "explanation": "기쁠 때뿐 아니라 무서울 때·아플 때도 그르렁거린다는 사실과, 진정·치유 효과에 대한 가설을 소개하고 있어요.",
        "evidence": "So why do cats make this sound? One idea is that purring calms the cat itself. ... Another interesting theory is that purring helps cats heal faster.",
        "tip": "3번의 'only when they are happy'는 글에서 '틀린 통념'으로 소개된 부분이에요. But 뒤의 내용이 글의 핵심이라는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "토끼와 기니피그는 그르렁거리지 못한다.",
          "고양이가 그르렁거리면 스트레스가 높아진다.",
          "고양이는 기쁠 때만 그르렁거린다.",
          "고양이는 초당 25~150회 진동하는 낮은 주파수로 그르렁거린다."
        ],
        "answer": 3,
        "explanation": "셋째 문단에서 고양이가 초당 25~150회 진동하는 낮은 주파수로 그르렁거린다고 했어요. 무서울 때·아플 때도 그르렁거리고, 토끼와 기니피그도 그르렁거리며, 스트레스를 줄여 줘요.",
        "evidence": "Cats purr at a low frequency—between 25 and 150 vibrations per second.",
        "tip": "4번은 숫자 범위를 찾는 문제예요. 'between 25 and 150'에서 위치를 확인하게 해 주세요. 3번의 'only'는 항상 조심해야 하는 단정어예요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 heal의 의미로 가장 적절한 것은?",
        "options": [
          "낫다, 치유되다",
          "사냥하다",
          "얼다",
          "숨다"
        ],
        "answer": 0,
        "explanation": "뒤에서 '부상 후 뼈와 근육이 더 빨리 회복되도록 돕는다'고 했으므로 '낫다, 치유되다'가 알맞아요.",
        "evidence": "Some studies suggest that these vibrations can help bones and muscles recover more quickly after an injury.",
        "tip": "뒤 문장의 'recover(회복하다)'와 'after an injury(부상 후)'가 heal의 뜻을 풀어 주는 단서예요. 모르는 단어를 만나면 다음 문장에서 같은 뜻의 다른 말을 찾게 해 주세요."
      }
    ]
  },
  {
    "id": 28,
    "day": 14,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "The Olympics: More Than a Game",
    "titleKo": "올림픽: 경기 그 이상의 것",
    "text": "Every four years, athletes from around the world gather for the Olympic Games. For a few weeks, people who usually speak different languages and live far apart watch the same races, cheer for their teams, and share the excitement.\n\nThe Olympics began in ancient Greece more than 2,700 years ago. The games were held in Olympia in honor of Zeus, the king of the Greek gods. During the games, wars between city-states were stopped so that athletes and visitors could travel safely. Winners received olive wreaths instead of money.\n\nThe modern Olympics started in 1896 in Athens, Greece. Today, more than 200 countries take part in the Summer Games. New sports are added from time to time to make the games more exciting for young people.\n\nThe Olympic motto is three Latin words: Citius, Altius, Fortius—faster, higher, _____. But the most important idea of the Olympics is not winning. It is bringing people together in peace through sport.",
    "translation": "4년마다 전 세계의 운동선수들이 올림픽 경기를 위해 모입니다. 몇 주 동안 평소에는 서로 다른 언어를 쓰고 멀리 떨어져 사는 사람들이 같은 경기를 보고, 자기 나라 팀을 응원하며, 같은 흥분을 함께 나눕니다.\n\n올림픽은 2,700년도 더 전 고대 그리스에서 시작되었습니다. 경기는 그리스 신들의 왕인 제우스를 기리기 위해 올림피아에서 열렸습니다. 경기 기간에는 운동선수와 방문객이 안전하게 이동할 수 있도록 도시 국가들 사이의 전쟁이 중단되었습니다. 우승자들은 돈 대신 올리브 화환을 받았습니다.\n\n근대 올림픽은 1896년 그리스 아테네에서 시작되었습니다. 오늘날 200개국 넘는 나라가 하계 올림픽에 참가합니다. 젊은 사람들에게 더 흥미롭게 다가가기 위해 새로운 종목이 때때로 추가됩니다.\n\n올림픽의 좌우명은 세 개의 라틴어 단어입니다. 키티우스, 알티우스, 포르티우스, 즉 더 빠르게, 더 높이, 더 강하게입니다. 그러나 올림픽의 가장 중요한 정신은 승리가 아닙니다. 스포츠를 통해 사람들을 평화롭게 한자리에 모으는 것입니다.",
    "vocab": [
      {
        "word": "athlete",
        "pos": "명사",
        "meaning": "운동선수",
        "tip": "from around the world athletes는 '전 세계의 운동선수들'이에요."
      },
      {
        "word": "gather",
        "pos": "동사",
        "meaning": "모이다",
        "tip": "gather for the Olympic Games는 '올림픽을 위해 모이다'예요."
      },
      {
        "word": "excitement",
        "pos": "명사",
        "meaning": "흥분, 설렘",
        "tip": "share the excitement는 '흥분을 함께 나누다'예요."
      },
      {
        "word": "in honor of",
        "pos": "숙어",
        "meaning": "~을 기리기 위해, ~을 축하하여",
        "tip": "in honor of Zeus는 '제우스를 기리기 위해'예요."
      },
      {
        "word": "olive wreath",
        "pos": "명사",
        "meaning": "올리브 화환",
        "tip": "고대 그리스에서 우승자에게 씌워 준 올리브 가지로 만든 관이에요."
      },
      {
        "word": "take part in",
        "pos": "숙어",
        "meaning": "~에 참가하다",
        "tip": "take part in the Summer Games는 '하계 올림픽에 참가하다'예요."
      },
      {
        "word": "motto",
        "pos": "명사",
        "meaning": "좌우명, 모토",
        "tip": "The Olympic motto is ~는 '올림픽의 좌우명은 ~이다'예요."
      },
      {
        "word": "peace",
        "pos": "명사",
        "meaning": "평화",
        "tip": "in peace는 '평화롭게'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 who (사람 + who + 동사)",
        "quote": "For a few weeks, people who usually speak different languages and live far apart watch the same races, cheer for their teams, and share the excitement.",
        "explain": "who는 앞의 people을 꾸미는 주격 관계대명사이고, who 절 안에서 speak와 live의 주어 역할을 합니다. 문장 전체의 본동사는 people에 이어지는 watch, cheer, share예요.",
        "tip": "아이가 긴 문장을 못 읽으면 'people / who usually speak ~ and live far apart / watch ~'처럼 세 덩어리로 나누게 해 주세요. '다른 언어를 쓰고 멀리 사는 사람들'이 주어 덩어리라는 점을 짚어 주면 좋아요."
      },
      {
        "point": "so that + 주어 + could + 동사원형 (목적: ~할 수 있도록)",
        "quote": "During the games, wars between city-states were stopped so that athletes and visitors could travel safely.",
        "explain": "so that은 '~하도록, ~할 수 있도록'이라는 목적을 나타내며 뒤에 완전한 문장이 옵니다. 과거 이야기이므로 could를 썼어요. '전쟁이 중단된 목적'이 운동선수와 방문객이 안전하게 이동하는 것이라고 설명해요.",
        "tip": "아이가 'so that'을 '그래서'로 읽으면 어색해져요. 'wars were stopped(전쟁이 멈췄다) ← 왜? → so that ~ could travel safely(안전하게 이동할 수 있도록)'로 이유 화살표를 그려 보게 해 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "고대 그리스 신들의 이름과 역할",
          "올림픽의 유래와 평화를 소중히 여기는 올림픽 정신",
          "근대 올림픽의 경기 종목 소개",
          "올림픽 메달을 따기 위한 훈련법"
        ],
        "answer": 1,
        "explanation": "고대 올림픽의 유래(2문단)와 근대 올림픽(3문단)을 소개한 뒤, 마지막 문단에서 '승리가 아니라 평화롭게 사람들을 모으는 것'이 가장 중요한 정신이라고 정리해요.",
        "evidence": "But the most important idea of the Olympics is not winning. It is bringing people together in peace through sport.",
        "tip": "1번과 3번은 각 문단의 일부 소재예요. 마지막 문단의 'But the most important idea'에 밑줄을 치게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "올림픽 좌우명은 '평화롭게, 자유롭게, 함께'이다.",
          "고대 올림픽에서는 우승자에게 돈을 주었다.",
          "고대 올림픽 기간에는 도시 국가들 사이의 전쟁이 멈추었다.",
          "근대 올림픽은 1896년 로마에서 시작되었다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 경기 기간 동안 도시 국가들 사이의 전쟁이 중단되었다고 했어요. 우승자는 돈 대신 올리브 화환을 받았고, 근대 올림픽은 아테네에서 시작되었으며, 좌우명은 '더 빠르게, 더 높이, 더 강하게'예요.",
        "evidence": "During the games, wars between city-states were stopped so that athletes and visitors could travel safely.",
        "tip": "4번의 '로마'는 본문의 'Athens, Greece(그리스 아테네)'와 바꿔 놓은 함정이에요. 도시 이름에 동그라미를 치게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "older",
          "smarter",
          "longer",
          "stronger"
        ],
        "answer": 3,
        "explanation": "올림픽 좌우명 Citius, Altius, Fortius는 '더 빠르게(faster), 더 높이(higher), 더 강하게(stronger)'라는 뜻이에요.",
        "evidence": "The Olympic motto is three Latin words: Citius, Altius, Fortius—faster, higher, _____.",
        "tip": "아이가 라틴어를 모르면 'faster(빠르게) → higher(높이) → ?'처럼 비교급의 짝을 맞춰 보게 해 주세요. 올림픽 좌우명을 한 번쯤 들어 본 적이 있는지 물어보며 힌트를 줄 수도 있어요."
      }
    ]
  },
  {
    "id": 29,
    "day": 15,
    "slot": 1,
    "topic": "역사",
    "level": "A2",
    "title": "The Silk Road",
    "titleKo": "비단길",
    "text": "Long before trains and airplanes, traders traveled thousands of kilometers across Asia to exchange goods. The network of paths they used is called the Silk Road. It connected China with Central Asia, India, the Middle East, and Europe for more than two thousand years.\n\nThe Silk Road was not a single road. It was a group of routes that crossed deserts and high mountains. Travelers rode camels in long caravans and stopped at oases to rest and refill their water. The journey was slow and dangerous, but the profits were huge.\n\nAs its name suggests, silk from China was the most famous product. {{In return}}, traders brought glass, horses, wool, and spices to China. But goods were not the only things that moved along the road. Ideas, religions, art, and even new foods traveled too—for example, tea, papermaking, and Buddhism spread across the continent.\n\nThe Silk Road shows us that people have always depended on each other. Even today, it reminds us how much we can gain when we open our doors to other cultures.",
    "translation": "기차와 비행기가 있기 훨씬 전부터 상인들은 물건을 교환하기 위해 아시아를 가로질러 수천 킬로미터를 여행했습니다. 그들이 이용한 길들의 망을 비단길(실크로드)이라고 부릅니다. 비단길은 2천 년 넘게 중국을 중앙아시아, 인도, 중동, 유럽과 이어 주었습니다.\n\n비단길은 하나의 길이 아니었습니다. 사막과 높은 산을 가로지르는 여러 노선의 묶음이었습니다. 여행자들은 긴 낙타 행렬을 이루어 낙타를 타고, 쉬며 물을 채우기 위해 오아시스에 들렀습니다. 여정은 느리고 위험했지만, 이익은 막대했습니다.\n\n이름이 말해 주듯, 중국에서 온 비단이 가장 유명한 상품이었습니다. 그 대가로 상인들은 유리, 말, 양모, 향신료를 중국에 가져왔습니다. 그러나 길을 따라 움직인 것은 물건만이 아니었습니다. 사상, 종교, 예술, 심지어 새로운 음식도 함께 이동했습니다. 예를 들어 차, 제지술, 불교가 대륙을 가로질러 퍼졌습니다.\n\n비단길은 사람들이 늘 서로에게 의존해 왔다는 것을 보여 줍니다. 오늘날에도 비단길은 우리가 다른 문화에 문을 열 때 얼마나 많은 것을 얻을 수 있는지 일깨워 줍니다.",
    "vocab": [
      {
        "word": "trader",
        "pos": "명사",
        "meaning": "상인, 무역업자",
        "tip": "trade(무역하다)에 -r(사람)이 붙은 단어예요."
      },
      {
        "word": "exchange",
        "pos": "동사",
        "meaning": "교환하다",
        "tip": "exchange goods는 '물건을 교환하다'예요."
      },
      {
        "word": "goods",
        "pos": "명사",
        "meaning": "상품, 물건",
        "tip": "항상 복수형 goods로 써요. '좋은'이라는 good과 다릅니다."
      },
      {
        "word": "caravan",
        "pos": "명사",
        "meaning": "(낙타) 행렬, 대상",
        "tip": "long caravans는 '긴 낙타 행렬'이에요."
      },
      {
        "word": "oasis",
        "pos": "명사",
        "meaning": "오아시스, 사막의 샘",
        "tip": "복수형은 oases예요. 본문에는 oases로 나와요."
      },
      {
        "word": "profit",
        "pos": "명사",
        "meaning": "이익, 수익",
        "tip": "the profits were huge는 '이익이 막대했다'예요."
      },
      {
        "word": "in return",
        "pos": "숙어",
        "meaning": "그 대가로, 답례로",
        "tip": "비단 대신 가져온 것을 말할 때 쓰였어요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "gain",
        "pos": "동사",
        "meaning": "얻다",
        "tip": "how much we can gain은 '우리가 얼마나 많은 것을 얻을 수 있는지'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 that (사물 + that + 동사)",
        "quote": "It was a group of routes that crossed deserts and high mountains.",
        "explain": "that은 앞의 a group of routes를 꾸며 '사막과 높은 산을 가로지르는 노선들의 묶음'이라는 뜻을 더합니다. that 절 안에서 주어 역할을 해요.",
        "tip": "아이가 'that이 빠져도 되나요?'라고 물으면, 빠지면 'It was a group of routes crossed deserts'가 되어 동사가 두 개가 돼 버린다고 설명해 주세요. that이 '노선'과 '가로지르다'를 이어 주는 다리 역할이라는 점을 보여 주면 좋아요."
      },
      {
        "point": "As + 주어 + 동사 (~가 말해 주듯이)",
        "quote": "As its name suggests, silk from China was the most famous product.",
        "explain": "as는 '~하듯이, ~대로'라는 뜻의 접속사로, '그 이름이 말해 주듯이'라는 말을 이끕니다. 뒤 문장 전체를 꾸며 주는 표현이에요.",
        "tip": "아이가 as를 '~로서'로만 알고 있으면, 문장 맨 앞에서 'As + 주어 + 동사,'로 시작하면 '~가 말해 주듯이'라는 관용 표현이라고 알려 주세요. 'As you know(아시다시피)'와 같은 틀로 묶어 보여 주면 쉬워요."
      },
      {
        "point": "간접의문문 (how much + 주어 + 동사)",
        "quote": "Even today, it reminds us how much we can gain when we open our doors to other cultures.",
        "explain": "how much + 주어 + 동사는 '얼마나 많은 것을 ~하는지'라는 명사절로, reminds us의 목적어 역할을 합니다. 의문문처럼 'can we gain'이 아니라 'we can gain' 순서(주어+동사)인 것이 포인트예요.",
        "tip": "아이가 'can we gain'으로 써야 하지 않나요?'라고 물으면, 간접의문문은 다른 문장의 목적어로 들어가므로 '의문사 + 주어 + 동사' 순서로 바로잡는다고 알려 주세요. 'What time is it?' → 'Do you know what time it is?'로 비교해 보여 주면 이해가 빨라요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "비단길을 통해 오간 물건과 문화, 그리고 그 의미",
          "비단을 만드는 양잠 기술",
          "고대 중국의 지리와 기후",
          "낙타가 사막을 걷는 방법"
        ],
        "answer": 0,
        "explanation": "비단길이 무엇인지(1~2문단), 물건뿐 아니라 사상·종교·음식도 오갔다는 점(3문단), 그리고 문화 교류의 의미(4문단)를 다루고 있어요.",
        "evidence": "The network of paths they used is called the Silk Road. ... But goods were not the only things that moved along the road. ... when we open our doors to other cultures.",
        "tip": "4번의 '낙타'는 여행 모습을 설명하는 소재일 뿐이에요. 마지막 문단의 'open our doors to other cultures'가 글의 결론이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "실크로드는 하나의 길이었다.",
          "실크로드에서는 물건뿐 아니라 종교와 예술 같은 생각도 이동했다.",
          "중국은 실크로드를 통해 유리와 말을 수출하고 비단을 수입했다.",
          "실크로드 여행은 빠르고 안전했다."
        ],
        "answer": 1,
        "explanation": "셋째 문단에서 물건뿐 아니라 사상·종교·예술·음식도 이동했다고 했어요. 실크로드는 여러 노선의 묶음이고, 중국은 비단을 수출하고 유리·말을 수입했으며, 여행은 느리고 위험했어요.",
        "evidence": "Ideas, religions, art, and even new foods traveled too—for example, tea, papermaking, and Buddhism spread across the continent.",
        "tip": "3번은 수출과 수입이 뒤바뀐 함정이에요. 'silk from China(중국에서 온 비단)'와 'brought ... to China'를 화살표로 표시하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 In return의 의미로 가장 적절한 것은?",
        "options": [
          "처음에는",
          "비밀리에",
          "그 대가로, 답례로",
          "마침내"
        ],
        "answer": 2,
        "explanation": "중국이 비단을 팔면 '그 대가로' 상인들이 유리·말·양모·향신료를 중국에 가져왔다고 했으므로 '그 대가로'가 알맞아요.",
        "evidence": "As its name suggests, silk from China was the most famous product. In return, traders brought glass, horses, wool, and spices to China.",
        "tip": "앞 문장(중국이 비단을 내보냄)과 뒤 문장(중국으로 다른 물건이 들어옴)의 방향이 반대라는 점을 화살표로 표시하게 해 주세요."
      }
    ]
  },
  {
    "id": 30,
    "day": 15,
    "slot": 2,
    "topic": "일상",
    "level": "A2",
    "title": "A Day Without Electricity",
    "titleKo": "전기 없이 보낸 하루",
    "text": "Last month, our town had a big power cut. It started at nine in the morning and lasted until midnight. At first, everyone was worried. Our phones were running out of battery, the internet was gone, and the refrigerator stopped humming.\n\nMy little brother did not know what to do without TV, so he lay on the sofa and sighed. My mother said, 'Let's {{make the best of}} it.' She took out some candles and old board games that had been in the closet for years.\n\nWe sat around the table, played card games, and told stories. My father told us about his childhood, when his family had only one television. For dinner, we cooked noodles on a camping stove and ate them by candlelight. It felt like a special night at a restaurant.\n\nWhen the lights came back, everyone shouted. But strangely, I felt a little sad. Without electricity, we had finally found time to talk, laugh, and be together. Maybe we should turn off the lights more often—not just for the planet, but for each other.",
    "translation": "지난달 우리 동네에 큰 정전이 있었다. 정전은 아침 9시에 시작해 자정까지 이어졌다. 처음에는 모두 걱정했다. 휴대폰은 배터리가 떨어져 가고, 인터넷은 끊겼고, 냉장고는 윙윙거리는 소리를 멈췄다.\n\n남동생은 TV 없이 무엇을 해야 할지 몰라 소파에 누워 한숨을 쉬었다. 엄마가 말했다. \"이 상황을 최대한 즐겨 보자.\" 엄마는 양초 몇 개와 옷장에 몇 년이나 있던 오래된 보드게임을 꺼냈다.\n\n우리는 식탁에 둘러앉아 카드 게임을 하고 이야기를 나눴다. 아빠는 가족이 작은 TV 한 대만 가지고 있던 어린 시절 이야기를 들려주셨다. 저녁으로는 캠핑용 버너에 국수를 끓여 촛불 아래에서 먹었다. 마치 식당에서 보내는 특별한 밤처럼 느껴졌다.\n\n불이 다시 들어오자 모두 소리를 질렀다. 그런데 이상하게도 나는 조금 슬펐다. 전기가 없어서 우리는 마침내 이야기하고 웃고 함께 있을 시간을 찾았던 것이다. 어쩌면 우리는 지구를 위해서만이 아니라 서로를 위해서도 불을 더 자주 꺼야 하는지 모른다.",
    "vocab": [
      {
        "word": "power cut",
        "pos": "명사",
        "meaning": "정전",
        "tip": "전기가 끊기는 일이에요. power failure라고도 해요."
      },
      {
        "word": "last",
        "pos": "동사",
        "meaning": "계속되다, 지속되다",
        "tip": "lasted until midnight는 '자정까지 이어졌다'예요. 형용사로 '마지막의'라는 뜻도 있어요."
      },
      {
        "word": "battery",
        "pos": "명사",
        "meaning": "배터리, 건전지",
        "tip": "running out of battery는 '배터리가 떨어져 가는'이에요."
      },
      {
        "word": "sigh",
        "pos": "동사",
        "meaning": "한숨을 쉬다",
        "tip": "lay on the sofa and sighed는 '소파에 누워 한숨을 쉬었다'예요."
      },
      {
        "word": "make the best of",
        "pos": "숙어",
        "meaning": "~을 최대한 즐기다, 잘 활용하다",
        "tip": "'Let's make the best of it'은 '이 상황을 최대한 즐겨 보자'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "closet",
        "pos": "명사",
        "meaning": "벽장, 옷장",
        "tip": "in the closet for years는 '옷장 속에 몇 년 동안'이에요."
      },
      {
        "word": "childhood",
        "pos": "명사",
        "meaning": "어린 시절, 유년기",
        "tip": "child(아이) + hood(시절)예요."
      },
      {
        "word": "candlelight",
        "pos": "명사",
        "meaning": "촛불",
        "tip": "by candlelight는 '촛불 아래에서'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 that + 과거완료 (had been ~)",
        "quote": "She took out some candles and old board games that had been in the closet for years.",
        "explain": "that은 앞의 old board games를 꾸미는 관계대명사이고, had been은 '몇 년 동안 옷장에 있어 왔다'는 과거완료예요. 과거(꺼낸 시점)보다 더 이전부터 계속된 상태를 보여 줍니다.",
        "tip": "아이가 'had been이 왜 나와요?'라고 하면, '보드게임이 옷장 속에 있었다 → 오늘 엄마가 꺼냈다'는 순서를 보여 주세요. 꺼내기보다 더 먼저부터 있던 상태라고 짚어 주면 좋아요."
      },
      {
        "point": "전치사 without (~ 없이)",
        "quote": "Without electricity, we had finally found time to talk, laugh, and be together.",
        "explain": "without은 '~ 없이'라는 뜻의 전치사로 뒤에 명사(electricity)가 옵니다. 전기가 없는 상황을 조건처럼 보여 주는 표현이에요. to talk, (to) laugh, (to) be together는 time을 꾸미는 to부정사들이에요.",
        "tip": "아이가 'without 뒤에 왜 동사가 안 와요?'라고 물으면, without은 전치사라서 뒤에 명사가 온다고 알려 주세요. 'Without + 명사 = ~이 없으면/없이'로 통째로 익히게 해 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "전기를 아껴 쓰는 가전제품 사용법",
          "정전이 일어나는 과학적인 원인",
          "캠핑 요리와 야외 활동의 즐거움",
          "정전으로 가족이 함께하는 시간을 되찾은 경험과 깨달음"
        ],
        "answer": 3,
        "explanation": "정전 때문에 가족이 함께 게임도 하고 이야기도 나누며, 불이 들어온 뒤 '불을 더 자주 꺼야겠다'고 느낀 경험을 담고 있어요.",
        "evidence": "Without electricity, we had finally found time to talk, laugh, and be together. Maybe we should turn off the lights more often",
        "tip": "2번의 '원인'은 글에 전혀 나오지 않아요. 마지막 두 문장에서 글쓴이의 깨달음을 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "정전은 아침 9시부터 자정까지 이어졌다.",
          "남동생은 TV 없이도 신나게 놀았다.",
          "가족은 저녁에 식당에 가서 외식을 했다.",
          "불이 들어왔을 때 글쓴이는 무서워서 울었다."
        ],
        "answer": 0,
        "explanation": "첫 문단에서 정전이 아침 9시에 시작해 자정까지 이어졌다고 했어요. 남동생은 한숨을 쉬었고, 가족은 집에서 캠핑용 버너로 국수를 먹었으며, 불이 들어오자 글쓴이는 조금 슬퍼했어요.",
        "evidence": "It started at nine in the morning and lasted until midnight.",
        "tip": "3번은 'It felt like a special night at a restaurant(식당에서 보내는 특별한 밤처럼 느껴졌다)'를 실제로 식당에 간 것으로 바꾼 함정이에요. 'felt like(~처럼 느껴졌다)'를 눈여겨보게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 make the best of의 의미로 가장 적절한 것은?",
        "options": [
          "~을 미루다",
          "~을 최대한 즐기다, 잘 활용하다",
          "~을 포기하다",
          "~을 원망하다"
        ],
        "answer": 1,
        "explanation": "정전이라는 불편한 상황에서 엄마가 양초와 보드게임을 꺼내며 '이 상황을 최대한 즐겨 보자'고 말했으므로 '최대한 즐기다'가 알맞아요.",
        "evidence": "My mother said, 'Let's make the best of it.' She took out some candles and old board games that had been in the closet for years.",
        "tip": "뒤 이어지는 엄마의 행동(양초와 보드게임을 꺼냄)이 말의 뜻을 알려 줘요. 'best(최선)'를 '어떻게 활용한다'는 의미로 연결해 보게 해 주세요."
      }
    ]
  },
  {
    "id": 31,
    "day": 16,
    "slot": 1,
    "topic": "환경",
    "level": "B1",
    "title": "The Amazing Mangrove Forest",
    "titleKo": "놀라운 맹그로브 숲",
    "text": "Along the coasts of tropical countries, there is a special kind of forest that grows in the salty water. These are mangrove forests. Mangroves are trees and bushes with thick roots that stick out like long fingers.\n\nThose roots do much more than hold the trees up. They slow down waves and protect the coast from storms and floods. They also trap mud and soil that flows down from rivers, which keeps the ocean water cleaner. And they create a safe home for baby fish, crabs, and birds to grow.\n\nMangrove forests are also champions at fighting climate change. They can store more carbon per _____ than almost any other forest on Earth. In addition, they give food and jobs to millions of people near the coast.\n\nSadly, many mangrove forests have been cut down to make space for farms, houses, and fish ponds. When the trees disappear, coastlines become weaker and storms do more damage. People now plant new mangroves to bring back these natural walls. Protecting them is one of the smartest investments for our planet's future.",
    "translation": "열대 국가들의 해안을 따라, 짠 바닷물에서 자라는 특별한 종류의 숲이 있습니다. 바로 맹그로브 숲입니다. 맹그로브는 긴 손가락처럼 뻗어 나온 굵은 뿌리를 가진 나무와 관목입니다.\n\n그 뿌리들은 나무를 지탱하는 것보다 훨씬 많은 일을 합니다. 파도를 늦추고 폭풍과 홍수로부터 해안을 보호합니다. 또한 강에서 흘러내려 오는 진흙과 흙을 붙잡아 바닷물을 더 깨끗하게 유지합니다. 그리고 새끼 물고기, 게, 새가 자랄 수 있는 안전한 집을 만들어 줍니다.\n\n맹그로브 숲은 기후 변화와 싸우는 데에도 챔피언입니다. 헥타르당 탄소를 지구상의 거의 어떤 숲보다 많이 저장할 수 있습니다. 게다가 해안 근처에 사는 수백만 명에게 식량과 일자리를 제공합니다.\n\n안타깝게도 많은 맹그로브 숲이 농장, 집, 양어장 자리를 만들기 위해 베어졌습니다. 나무들이 사라지면 해안선은 약해지고 폭풍은 더 큰 피해를 줍니다. 사람들은 이제 이러한 자연의 벽을 되살리기 위해 새 맹그로브를 심고 있습니다. 그것들을 보호하는 것은 지구의 미래를 위한 가장 현명한 투자 중 하나입니다.",
    "vocab": [
      {
        "word": "mangrove",
        "pos": "명사",
        "meaning": "맹그로브(열대 해안에 자라는 나무)",
        "tip": "제목과 첫 문단의 핵심어예요. 짠 바닷물에서 자라는 특이한 나무예요."
      },
      {
        "word": "tropical",
        "pos": "형용사",
        "meaning": "열대의",
        "tip": "tropical countries는 '열대 국가들'이에요."
      },
      {
        "word": "salty",
        "pos": "형용사",
        "meaning": "짠",
        "tip": "salt(소금)에 -y가 붙어 '짠'이라는 뜻이에요."
      },
      {
        "word": "stick out",
        "pos": "숙어",
        "meaning": "밖으로 튀어나오다, 뻗어 나오다",
        "tip": "roots that stick out like long fingers는 '긴 손가락처럼 뻗어 나온 뿌리'예요."
      },
      {
        "word": "trap",
        "pos": "동사",
        "meaning": "붙잡다, 가두다",
        "tip": "trap mud and soil은 '진흙과 흙을 붙잡다'예요. 명사로는 '덫'이에요."
      },
      {
        "word": "hectare",
        "pos": "명사",
        "meaning": "헥타르(땅 넓이 단위)",
        "tip": "1헥타르는 약 1만 제곱미터예요. per hectare는 '헥타르당'이며 빈칸 문제의 정답 단어예요."
      },
      {
        "word": "pond",
        "pos": "명사",
        "meaning": "연못",
        "tip": "fish ponds는 '양어장(물고기 연못)'이에요."
      },
      {
        "word": "investment",
        "pos": "명사",
        "meaning": "투자",
        "tip": "one of the smartest investments는 '가장 현명한 투자 중 하나'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 that (사물 + that + 동사)",
        "quote": "Mangroves are trees and bushes with thick roots that stick out like long fingers.",
        "explain": "that은 앞의 thick roots를 꾸며 '긴 손가락처럼 뻗어 나온 굵은 뿌리'라는 뜻을 더합니다. that 절 안에서 주어 역할을 해요.",
        "tip": "아이가 'roots that stick out'을 못 묶으면, 'roots / that stick out like long fingers'처럼 나누게 해 주세요. '뿌리 → 그것들이 튀어나오다'로 뒤에서 앞의 명사를 설명한다고 알려 주면 쉬워요."
      },
      {
        "point": "관계대명사 which의 계속적 용법 (앞 문장 전체를 받기)",
        "quote": "They also trap mud and soil that flows down from rivers, which keeps the ocean water cleaner.",
        "explain": "여기서 콤마 뒤 which는 앞 문장 전체('진흙과 흙을 붙잡는 일')를 받아 '그것이 바닷물을 더 깨끗하게 유지한다'는 결과를 덧붙입니다. which 절의 동사는 단수형 keeps예요.",
        "tip": "아이가 which가 mud와 soil을 받는다고 생각하면, '진흙과 흙이 바닷물을 깨끗하게 한다'는 말이 자연스러운지 물어보세요. 앞의 일 전체가 바닷물을 깨끗하게 한다고 보는 것이 자연스럽다고 짚어 주세요."
      },
      {
        "point": "현재완료 수동태 (have been + 과거분사)",
        "quote": "Sadly, many mangrove forests have been cut down to make space for farms, houses, and fish ponds.",
        "explain": "have been cut down은 '베여 왔다(베어졌다)'라는 현재완료 수동태로, 과거부터 지금까지 이어진 일이 주어(맹그로브 숲)가 당하는 것임을 나타냅니다. to make space for ~는 '~를 위한 자리를 만들기 위해'라는 목적의 to부정사예요.",
        "tip": "아이가 'cut이 동사 아닌가요?'라고 물으면, have been 뒤의 cut은 과거분사(cut-cut-cut)이고 진짜 동사 역할은 have been이 한다고 알려 주세요. '누가 베었나? → 사람들. 숲은 베어지는 쪽'이라고 관계를 확인하게 해 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "맹그로브 나무를 심는 구체적인 단계",
          "열대 지방의 농업 방식",
          "맹그로브 숲의 다양한 역할과 보호의 필요성",
          "해수면 상승이 일어나는 원인"
        ],
        "answer": 2,
        "explanation": "맹그로브 숲이 해안을 보호하고 탄소를 저장하며 사람에게 식량·일자리를 주는 역할(1~3문단)과, 훼손되었기에 보호해야 한다는 점(4문단)을 다루고 있어요.",
        "evidence": "Those roots do much more than hold the trees up. ... Mangrove forests are also champions at fighting climate change. ... Protecting them is one of the smartest investments for our planet's future.",
        "tip": "1번 '심는 단계'는 글에 자세히 나오지 않아요. 각 문단 첫 문장이 그 문단의 역할을 알려 준다는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "맹그로브의 뿌리는 파도를 빠르게 만들어 해안을 위협한다.",
          "맹그로브 숲은 다른 숲보다 탄소를 적게 저장한다.",
          "맹그로브 숲은 사람들에게 일자리를 전혀 주지 않는다.",
          "맹그로브 숲은 짠 바닷물 속에서 자란다."
        ],
        "answer": 3,
        "explanation": "첫 문단에서 맹그로브 숲이 짠 바닷물에서 자란다고 했어요. 뿌리는 파도를 늦추고 해안을 보호하며, 탄소를 거의 가장 많이 저장하고, 사람들에게 일자리도 줘요.",
        "evidence": "Along the coasts of tropical countries, there is a special kind of forest that grows in the salty water.",
        "tip": "1번은 'slow down(늦추다)'과 'protect(보호하다)'를 반대로 바꾼 함정이에요. 동사의 방향에 동그라미를 치게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "hectare",
          "minute",
          "liter",
          "dollar"
        ],
        "answer": 0,
        "explanation": "맹그로브 숲이 '헥타르당' 탄소를 지구상의 거의 어떤 숲보다 많이 저장한다고 했으므로, 땅 넓이 단위인 hectare가 알맞아요.",
        "evidence": "They can store more carbon per _____ than almost any other forest on Earth.",
        "tip": "per 뒤에는 단위가 오고, 숲의 탄소 저장량을 비교하니 '땅 넓이 단위'가 필요하다고 설명해 주세요. liter는 액체, minute는 시간 단위라서 맞지 않아요."
      }
    ]
  },
  {
    "id": 32,
    "day": 16,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "A2",
    "title": "The Piano in the Attic",
    "titleKo": "다락방의 피아노",
    "text": "Every time Emma visited her grandmother's old house, she looked up at the narrow stairs that led to the attic. Nobody went up there, and Emma's grandmother always said it was full of dust and forgotten things.\n\nOne rainy afternoon, Emma had nothing to do, so she climbed the stairs with a flashlight. Under old blankets and boxes of winter clothes, she found something amazing: a tall wooden piano. It was covered in dust, and one key was missing, but it still looked beautiful.\n\nEmma sat down and pressed a key. A soft {{note}} floated through the attic. She began to play a simple song she had learned at school. The piano's sound was warm and old, like a voice from long ago.\n\nLater, Grandma came up and listened with tears in her eyes. 'That was your grandfather's piano,' she said softly. 'He played it for me every evening when we were young.' That summer, Emma and her grandmother cleaned the piano together—and filled the old house with music again.",
    "translation": "에마는 할머니의 오래된 집에 갈 때마다 다락방으로 이어지는 좁은 계단을 올려다보았다. 아무도 그 위로 올라가지 않았고, 에마의 할머니는 늘 그곳이 먼지와 잊힌 물건들로 가득하다고 말씀하셨다.\n\n비 오는 어느 오후, 에마는 할 일이 없어 손전등을 들고 계단을 올라갔다. 오래된 담요와 겨울옷 상자들 아래에서 놀라운 것을 발견했다. 바로 커다란 나무 피아노였다. 먼지가 수북이 쌓여 있었고 건반 하나가 빠져 있었지만, 여전히 아름다워 보였다.\n\n에마는 앉아서 건반 하나를 눌러 보았다. 부드러운 음 하나가 다락방 안으로 떠올랐다. 그녀는 학교에서 배운 간단한 노래를 치기 시작했다. 피아노 소리는 마치 오래전의 목소리처럼 따뜻하고 옛스러웠다.\n\n나중에 할머니가 올라오셔서 눈시울을 붉힌 채 듣고 계셨다. \"그건 네 할아버지의 피아노였단다.\" 할머니가 나직이 말씀하셨다. \"우리가 젊었을 때, 할아버지는 매일 저녁 나를 위해 그 피아노를 쳤지.\" 그해 여름, 에마와 할머니는 함께 피아노를 닦았고, 오래된 집에는 다시 음악이 가득해졌다.",
    "vocab": [
      {
        "word": "attic",
        "pos": "명사",
        "meaning": "다락방",
        "tip": "지붕 밑에 있는 방이에요. the stairs that led to the attic은 '다락방으로 이어지는 계단'이에요."
      },
      {
        "word": "narrow",
        "pos": "형용사",
        "meaning": "좁은",
        "tip": "the narrow stairs는 '좁은 계단'이에요. wide(넓은)의 반대말이에요."
      },
      {
        "word": "dust",
        "pos": "명사",
        "meaning": "먼지",
        "tip": "full of dust는 '먼지로 가득한', covered in dust는 '먼지로 덮인'이에요."
      },
      {
        "word": "blanket",
        "pos": "명사",
        "meaning": "담요",
        "tip": "Under old blankets는 '오래된 담요 아래에서'예요."
      },
      {
        "word": "flashlight",
        "pos": "명사",
        "meaning": "손전등",
        "tip": "flash(번쩍이다) + light(빛)로 만들어진 단어예요."
      },
      {
        "word": "missing",
        "pos": "형용사",
        "meaning": "빠진, 없어진",
        "tip": "one key was missing은 '건반 하나가 빠져 있었다'예요."
      },
      {
        "word": "note",
        "pos": "명사",
        "meaning": "음, 음표; 쪽지",
        "tip": "A soft note floated는 '부드러운 음이 떠올랐다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "tear",
        "pos": "명사",
        "meaning": "눈물",
        "tip": "with tears in her eyes는 '눈에 눈물을 맺은 채'예요. 발음은 /tɪər/로, '찢다'(/teər/)와 달라요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 that (주격: 앞의 명사를 설명)",
        "quote": "Every time Emma visited her grandmother's old house, she looked up at the narrow stairs that led to the attic.",
        "explain": "that은 앞의 the narrow stairs를 꾸며 '다락방으로 이어지는 좁은 계단'이라는 뜻을 더합니다. every time은 '~할 때마다'라는 접속사 역할을 해요.",
        "tip": "아이가 that을 '저것'으로 해석하면 어색해져요. that 뒤의 동사(led)의 주어가 무엇인지 물어보게 해 주세요. '계단 → 그것들이 이어져 있었다'라서 that이 주격 관계대명사라는 점을 알려 주면 좋아요."
      },
      {
        "point": "목적격 관계대명사 생략 + 과거완료 (a song (that) she had learned)",
        "quote": "She began to play a simple song she had learned at school.",
        "explain": "a simple song과 she 사이에는 목적격 관계대명사 that/which가 숨어 있어 '학교에서 배운 간단한 노래'라는 뜻입니다. had learned는 노래를 치기보다 더 이전에 배웠음을 보여 주는 과거완료예요.",
        "tip": "아이가 'song she had learned'에서 동사가 두 개라고 느끼면, 'song (that) she had learned'로 that을 넣어 보게 해 주세요. 목적격 관계대명사는 자주 생략된다는 점을 알려 주면 긴 문장이 쉬워져요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "에마가 학교에서 배운 노래의 가사",
          "다락방에서 할아버지의 피아노를 발견하고 음악을 되살린 이야기",
          "오래된 목조 피아노를 고치는 기술",
          "다락방을 청소하는 효율적인 순서"
        ],
        "answer": 1,
        "explanation": "에마가 다락방에서 할아버지의 피아노를 발견해 연주하고, 할머니와 함께 닦으며 집에 다시 음악이 가득해진 이야기예요.",
        "evidence": "she found something amazing: a tall wooden piano. ... 'That was your grandfather's piano,' she said softly. ... filled the old house with music again.",
        "tip": "4번의 '순서'나 3번의 '기술'은 글에 나오지 않아요. '피아노'와 '음악'이 글의 핵심어인지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "할머니는 피아노 소리에 화를 내셨다.",
          "에마와 할머니는 그 여름 피아노를 팔아 버렸다.",
          "에마는 다락방에서 할아버지의 피아노를 발견했다.",
          "피아노는 건반이 하나도 빠지지 않은 새것이었다."
        ],
        "answer": 2,
        "explanation": "에마가 다락방에서 피아노를 발견했고, 그 피아노는 할아버지의 것이었어요. 건반 하나가 빠져 있고 먼지가 덮여 있었으며, 할머니는 눈물을 맺고 듣다가 그 여름 함께 피아노를 닦았어요.",
        "evidence": "'That was your grandfather's piano,' she said softly.",
        "tip": "4번은 'one key was missing(건반 하나가 빠져 있었다)', 1번은 'with tears in her eyes(눈에 눈물을 맺고)', 2번은 'cleaned the piano together'와 대조해서 찾게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 note의 의미로 가장 적절한 것은?",
        "options": [
          "쪽지",
          "기록",
          "주의",
          "음(소리)"
        ],
        "answer": 3,
        "explanation": "건반을 눌렀더니 '부드러운 음'이 다락방에 울렸다고 했으므로, 피아노 소리인 '음'이 정답이에요. note는 '쪽지'라는 뜻도 있지만 여기서는 소리예요.",
        "evidence": "Emma sat down and pressed a key. A soft note floated through the attic.",
        "tip": "앞 문장 'pressed a key(건반을 눌렀다)'가 상황을 알려 줘요. note가 '쪽지'라면 건반을 눌렀을 때 쪽지가 떠다니는 것이 이상하지 않은지 생각해 보게 해 주세요."
      }
    ]
  },
  {
    "id": 33,
    "day": 17,
    "slot": 1,
    "topic": "기술",
    "level": "A2",
    "title": "The Story of the Internet",
    "titleKo": "인터넷의 이야기",
    "text": "Today, we send messages, watch videos, and shop online without thinking twice. But the Internet is much younger than most people imagine. It began as an experiment in the 1960s, when scientists in the United States wanted to connect several computers so they could share information.\n\nAt that time, computers were as big as refrigerators and very slow. The first network, called ARPANET, connected only _____ computers in 1969. No one could have guessed that this small network would grow into a system used by billions of people.\n\nThe biggest change came in the early 1990s with the World Wide Web. Tim Berners-Lee, a British scientist, invented a way to link documents so that people could click and jump from one page to another. This made the Internet easy to use for ordinary people, not just experts.\n\nToday, more than half of the world's population uses the Internet. It has changed how we learn, work, and talk to each other. Yet its story is still being written—by all of us, every day.",
    "translation": "오늘날 우리는 메시지를 보내고, 영상을 보고, 온라인으로 쇼핑하면서도 별생각 없이 합니다. 그러나 인터넷은 대부분의 사람들이 상상하는 것보다 훨씬 어립니다. 인터넷은 1960년대에 미국의 과학자들이 정보를 공유할 수 있도록 여러 대의 컴퓨터를 연결하고 싶어 하면서 실험으로 시작되었습니다.\n\n그 당시 컴퓨터는 냉장고만큼 크고 매우 느렸습니다. ARPANET이라고 불린 최초의 네트워크는 1969년에 컴퓨터 네 대만 연결했습니다. 이 작은 네트워크가 수십억 명이 사용하는 시스템으로 성장하리라고는 아무도 짐작하지 못했습니다.\n\n가장 큰 변화는 1990년대 초 월드 와이드 웹과 함께 왔습니다. 영국 과학자 팀 버너스리는 사람들이 클릭하여 한 페이지에서 다른 페이지로 뛰어넘을 수 있도록 문서들을 연결하는 방법을 발명했습니다. 이것은 인터넷을 전문가뿐 아니라 일반인도 쉽게 사용할 수 있게 만들었습니다.\n\n오늘날 세계 인구의 절반 이상이 인터넷을 사용합니다. 인터넷은 우리가 배우고, 일하고, 서로 이야기하는 방식을 바꾸었습니다. 그러나 그 이야기는 오늘도 우리 모두에 의해 계속 쓰이고 있습니다.",
    "vocab": [
      {
        "word": "experiment",
        "pos": "명사",
        "meaning": "실험",
        "tip": "began as an experiment는 '실험으로 시작되었다'예요."
      },
      {
        "word": "connect",
        "pos": "동사",
        "meaning": "연결하다",
        "tip": "connect several computers는 '여러 컴퓨터를 연결하다'예요."
      },
      {
        "word": "network",
        "pos": "명사",
        "meaning": "네트워크, 연결망",
        "tip": "The first network는 '최초의 네트워크'예요."
      },
      {
        "word": "guess",
        "pos": "동사",
        "meaning": "짐작하다, 추측하다",
        "tip": "No one could have guessed는 '아무도 짐작하지 못했다'예요."
      },
      {
        "word": "invent",
        "pos": "동사",
        "meaning": "발명하다",
        "tip": "invented a way to link documents는 '문서를 연결하는 방법을 발명했다'예요."
      },
      {
        "word": "link",
        "pos": "동사",
        "meaning": "연결하다, 이어 주다",
        "tip": "link documents는 '문서를 연결하다'예요. 명사로 '링크, 연결'이라는 뜻도 있어요."
      },
      {
        "word": "document",
        "pos": "명사",
        "meaning": "문서, 서류",
        "tip": "link documents는 '문서를 연결하다'예요."
      },
      {
        "word": "expert",
        "pos": "명사",
        "meaning": "전문가",
        "tip": "ordinary people, not just experts는 '전문가뿐 아니라 일반인'이에요."
      }
    ],
    "grammar": [
      {
        "point": "so that + 주어 + could + 동사원형 (목적)",
        "quote": "Tim Berners-Lee, a British scientist, invented a way to link documents so that people could click and jump from one page to another.",
        "explain": "so that은 '~할 수 있도록'이라는 목적으로 뒤에 완전한 문장이 오고, 과거 이야기라서 could를 썼습니다. '사람들이 클릭해 다른 페이지로 넘어갈 수 있도록 문서를 연결하는 방법'을 발명했다는 뜻이에요.",
        "tip": "아이가 'so that이 그래서 아닌가요?'라고 하면, 뒤에 '할 수 있도록(could)'이 오면 목적이라고 알려 주세요. 'Tim이 왜 그 방법을 발명했나? → 사람들이 넘나들 수 있도록'이라고 이유를 물어보게 하면 좋아요."
      },
      {
        "point": "현재진행 수동태 (is being + 과거분사: 지금 ~되고 있다)",
        "quote": "Yet its story is still being written—by all of us, every day.",
        "explain": "is being written은 '지금 쓰이고 있다'라는 현재진행 수동태입니다. be + being + 과거분사 형태로, 지금 이 순간 진행 중인 일이 주어(story)가 당하는 것임을 나타내요.",
        "tip": "아이가 'being이 왜 들어가요?'라고 물으면, 'is written(쓰인다)'은 일반적 사실, 'is being written(쓰이고 있다)'은 지금 진행 중이라는 차이라고 설명해 주세요. '매일 우리 모두가 쓰고 있다'는 현재진행의 느낌을 짚어 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "인터넷이 탄생하고 발전해 온 과정",
          "세계 인구의 절반이 인터넷을 쓰지 못하는 이유",
          "월드 와이드 웹의 주소 표기법",
          "컴퓨터를 빠르게 만드는 방법"
        ],
        "answer": 0,
        "explanation": "1960년대 실험 → 1969년 ARPANET → 1990년대 초 월드 와이드 웹 → 오늘날까지 이어진 인터넷의 발달 과정을 시간 순으로 설명하고 있어요.",
        "evidence": "It began as an experiment in the 1960s ... The first network, called ARPANET ... The biggest change came in the early 1990s with the World Wide Web. ... Today, more than half of the world's population uses the Internet.",
        "tip": "시대별 표현(1960s → 1969 → early 1990s → Today)에 동그라미를 치며 시간 순서로 정리하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "오늘날 세계 인구의 3분의 1만 인터넷을 사용한다.",
          "최초의 네트워크 ARPANET은 1969년에 컴퓨터 네 대를 연결했다.",
          "인터넷은 처음부터 일반인들이 사용하기 쉽게 만들어졌다.",
          "월드 와이드 웹은 영국 과학자 팀 버너스리가 1960년대에 만들었다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 ARPANET이 1969년에 컴퓨터 네 대만 연결했다고 했어요. 인터넷은 월드 와이드 웹 덕분에 일반인도 쉽게 쓸 수 있게 되었고, 팀 버너스리는 1990년대 초에 웹을 만들었으며, 오늘날 절반 이상이 인터넷을 사용해요.",
        "evidence": "The first network, called ARPANET, connected only _____ computers in 1969.",
        "tip": "1번의 '3분의 1'은 본문의 'more than half(절반 이상)'와 다른 수예요. 분수·숫자 표현에 밑줄을 치며 읽게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "forty",
          "fourteen",
          "four",
          "forty-four"
        ],
        "answer": 2,
        "explanation": "최초의 네트워크 ARPANET은 1969년에 컴퓨터 네 대만 연결했어요. 'only(단지)'라는 말도 수가 적다는 것을 알려 줘요.",
        "evidence": "The first network, called ARPANET, connected only _____ computers in 1969.",
        "tip": "아이가 'only'를 보고 '아주 적은 수'여야 한다는 점을 떠올리게 해 주세요. 시험에 자주 나오는 'four-fourteen-forty'의 철자 구별도 함께 짚어 주면 좋아요."
      }
    ]
  },
  {
    "id": 34,
    "day": 17,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "Tteokbokki: Korea's Spicy Street Food",
    "titleKo": "떡볶이: 한국의 매콤한 길거리 음식",
    "text": "If you walk through a Korean street market in the afternoon, you will see a large pan of bright red rice cakes simmering in sauce. This is tteokbokki, one of Korea's most beloved street foods.\n\nTteokbokki is made from soft, {{chewy}} rice cakes cut into short cylinders, called tteok. The cakes are cooked with fish cakes and vegetables in a sweet and spicy red sauce made from gochujang, Korean chili paste. The dish is served hot and is best eaten with friends at a street stall.\n\nIts history goes back to the Joseon Dynasty. In the past, a milder rice cake dish was made with soy sauce and beef. It was considered a noble dish. The spicy red version we know appeared after chili peppers came to Korea in the 17th century and became popular when a street food seller at Sindang-dong started selling it in the 1950s.\n\nToday, tteokbokki is more popular than ever. New varieties with cheese, seafood, and cream sauce appeared. But for many Koreans, the classic taste at a neighborhood stall is still the best.",
    "translation": "오후에 한국의 길거리 시장을 지나가면, 밝은 빨간색 떡이 소스 속에서 보글보글 끓고 있는 커다란 팬을 보게 될 것입니다. 그것이 바로 한국에서 가장 사랑받는 길거리 음식 중 하나인 떡볶이입니다.\n\n떡볶이는 짧은 원통 모양으로 썬, 부드럽고 쫄깃한 떡으로 만듭니다. 떡은 어묵, 채소와 함께 고추장으로 만든 달콤하고 매콤한 빨간 소스에 익혀집니다. 이 음식은 아주 뜨겁게 내어지며, 길거리 포장마차에서 친구들과 먹는 것이 가장 맛있습니다.\n\n그 역사는 조선 시대로 거슬러 올라갑니다. 예전에는 간장과 소고기로 만든 순한 떡 음식이 있었습니다. 그것은 귀한 음식으로 여겨졌습니다. 오늘날 우리가 아는 매콤한 빨간 버전은 17세기에 고추가 한국에 들어온 뒤 등장했고, 1950년대에 신당동의 한 길거리 음식 장수가 팔기 시작하면서 인기를 얻었습니다.\n\n오늘날 떡볶이는 그 어느 때보다 인기가 많습니다. 치즈, 해산물, 크림 소스를 곁들인 새로운 종류들도 등장했습니다. 그러나 많은 한국인에게는 동네 포장마차의 클래식한 맛이 여전히 최고입니다.",
    "vocab": [
      {
        "word": "simmer",
        "pos": "동사",
        "meaning": "보글보글 끓다, 은근히 끓이다",
        "tip": "rice cakes simmering in sauce는 '소스 속에서 보글보글 끓는 떡'이에요."
      },
      {
        "word": "chewy",
        "pos": "형용사",
        "meaning": "쫄깃한, 씹는 맛이 있는",
        "tip": "soft, chewy rice cakes는 '부드럽고 쫄깃한 떡'이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "cylinder",
        "pos": "명사",
        "meaning": "원통",
        "tip": "cut into short cylinders는 '짧은 원통 모양으로 썬'이에요."
      },
      {
        "word": "chili paste",
        "pos": "숙어",
        "meaning": "고추장",
        "tip": "gochujang, Korean chili paste처럼 뒤에 설명이 덧붙어요."
      },
      {
        "word": "version",
        "pos": "명사",
        "meaning": "버전, 판, 형태",
        "tip": "a milder version은 '더 순한 형태'예요."
      },
      {
        "word": "consider",
        "pos": "동사",
        "meaning": "여기다, 간주하다",
        "tip": "It was considered a noble dish는 '그것은 귀한 음식으로 여겨졌다'예요."
      },
      {
        "word": "noble",
        "pos": "형용사",
        "meaning": "귀한, 고귀한",
        "tip": "a noble dish는 '귀한 음식'이에요. 반대는 common(평범한)이에요."
      },
      {
        "word": "classic",
        "pos": "형용사",
        "meaning": "전형적인, 원조의, 클래식한",
        "tip": "the classic taste는 '변함없는 원조의 맛'이에요."
      }
    ],
    "grammar": [
      {
        "point": "지각동사 see + 목적어 + -ing (~가 …하고 있는 것을 보다)",
        "quote": "If you walk through a Korean street market in the afternoon, you will see a large pan of bright red rice cakes simmering in sauce.",
        "explain": "see + 목적어 + -ing는 '~가 …하고 있는 것을 보다'라는 뜻입니다. 떡이 소스 속에서 끓고 있는 모습이 진행 중이므로 simmering을 썼어요. if 절은 '만약 ~라면'이고, 결과 절에는 will을 씁니다.",
        "tip": "아이가 'simmering을 왜 쓰죠?'라고 물으면, '시장에 가면 → 팬 속에서 떡이 끓고 있는 중인 장면을 본다'고 설명해 주세요. 'see + 동사원형(처음부터 끝까지)'과 'see + -ing(진행 중)'을 구별해 연습해 보게 하면 좋아요."
      },
      {
        "point": "be considered + 명사 (~로 여겨지다)",
        "quote": "It was considered a noble dish.",
        "explain": "consider A (as) B는 'A를 B로 여기다'라는 뜻이고, 수동태로 바꾸면 'A was considered B'가 됩니다. '그것은 귀한 음식으로 여겨졌다'는 뜻이에요.",
        "tip": "아이가 'consider가 왜 수동태예요?'라고 물으면, '사람들이 그 음식을 귀하게 여겼다'를 주어 중심으로 바꾼 문장이라고 설명해 주세요. 'is called(~라고 불리다)'와 같은 틀로 묶어 보여 주면 쉬워요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "신당동이라는 지명의 유래",
          "고추가 한국에 들어온 경로",
          "떡을 예쁘게 빚는 방법",
          "한국 길거리 음식 떡볶이의 재료·유래와 오늘날의 인기"
        ],
        "answer": 3,
        "explanation": "떡볶이의 재료와 먹는 방법(1~2문단), 조선 시대부터 이어진 역사(3문단), 새로운 종류와 여전한 인기(4문단)를 소개하고 있어요.",
        "evidence": "This is tteokbokki, one of Korea's most beloved street foods. ... Its history goes back to the Joseon Dynasty. ... Today, tteokbokki is more popular than ever.",
        "tip": "2번 '고추'와 1번 '신당동'은 역사를 설명하는 소재일 뿐이에요. '떡볶이'가 글 전체의 중심어인지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "떡볶이는 고추장을 넣은 달콤하고 매콤한 빨간 소스로 만든다.",
          "떡볶이는 조선 시대부터 지금처럼 매운 빨간색이었다.",
          "떡볶이는 주로 혼자 조용히 먹는 음식이다.",
          "매콤한 떡볶이는 17세기부터 신당동에서 팔리기 시작했다."
        ],
        "answer": 0,
        "explanation": "둘째 문단에서 고추장으로 만든 달콤하고 매콤한 빨간 소스에 익힌다고 했어요. 조선 시대에는 간장과 소고기로 만든 순한 음식이었고, 친구들과 먹는 것이 가장 맛있으며, 신당동에서는 1950년대에 팔기 시작했어요.",
        "evidence": "The cakes are cooked with fish cakes and vegetables in a sweet and spicy red sauce made from gochujang, Korean chili paste.",
        "tip": "4번은 '17세기(고추 전래)'와 '1950년대(신당동 판매 시작)'를 섞어 놓은 함정이에요. 두 시대를 따로 표시하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 chewy의 의미로 가장 적절한 것은?",
        "options": [
          "바삭한",
          "쫄깃한, 씹는 맛이 있는",
          "입에서 녹는",
          "차가운"
        ],
        "answer": 1,
        "explanation": "떡의 식감을 설명하는 말로, '부드럽고 쫄깃한 떡'이라는 뜻이에요. 떡볶이 떡의 대표적인 식감이에요.",
        "evidence": "Tteokbokki is made from soft, chewy rice cakes cut into short cylinders, called tteok.",
        "tip": "아이가 떡볶이를 먹어 본 경험을 떠올리게 해 주세요. 'soft(부드러운)'와 and로 묶인 식감 표현이라서 '쫄깃한'이 어울려요."
      }
    ]
  },
  {
    "id": 35,
    "day": 18,
    "slot": 1,
    "topic": "과학",
    "level": "A2",
    "title": "The Water Cycle",
    "titleKo": "물의 순환",
    "text": "Water is always moving, even when it looks still. The journey of water—from the ocean to the sky and back to the ground—is called the water cycle. It is one of the most important processes for life on Earth.\n\nThe cycle begins when the sun heats water in oceans, rivers, and lakes. Some of the water turns into gas called water vapor and rises. This is called evaporation. As the vapor rises, it cools and forms tiny drops of water around dust. The drops come together to make clouds—condensation.\n\nWhen the clouds become heavy, the water falls back to Earth as rain, snow, or hail. This is precipitation. Some of the water flows into rivers and returns to the sea. Some {{soaks}} into the ground and becomes groundwater, which people and plants use. The rest flows into oceans, and the cycle starts over.\n\nThanks to the water cycle, the same water has been used again and again for billions of years. The water you drink today may once have been rain in a dinosaur's time.",
    "translation": "물은 가만히 있는 것처럼 보여도 늘 움직입니다. 바다에서 하늘로, 그리고 다시 땅으로 돌아오는 물의 여정을 물의 순환이라고 합니다. 그것은 지구 생명에 가장 중요한 과정 중 하나입니다.\n\n순환은 태양이 바다와 강, 호수의 물을 데우면서 시작됩니다. 물의 일부는 수증기라고 불리는 기체로 변해 위로 올라갑니다. 이것을 증발이라고 합니다. 수증기가 올라가면서 식어 공기 중 먼지 주위에 아주 작은 물방울을 만듭니다. 물방울들이 뭉쳐 구름을 이루는 것이 응결입니다.\n\n구름이 무거워지면 물은 비, 눈, 우박이 되어 다시 땅으로 떨어집니다. 이것이 강수입니다. 물의 일부는 강으로 흘러 바다로 돌아갑니다. 일부는 땅속으로 스며들어 지하수가 되는데, 사람과 식물이 그것을 이용합니다. 나머지는 다시 바다로 흘러들어 순환이 다시 시작됩니다.\n\n물의 순환 덕분에 같은 물이 수십억 년 동안 몇 번이고 다시 쓰여 왔습니다. 오늘 당신이 마시는 물은 한때 공룡 시대의 비였을지도 모릅니다.",
    "vocab": [
      {
        "word": "process",
        "pos": "명사",
        "meaning": "과정",
        "tip": "one of the most important processes는 '가장 중요한 과정 중 하나'예요."
      },
      {
        "word": "evaporation",
        "pos": "명사",
        "meaning": "증발",
        "tip": "물이 수증기로 변하는 것예요. 동사는 evaporate예요."
      },
      {
        "word": "water vapor",
        "pos": "숙어",
        "meaning": "수증기",
        "tip": "vapor는 '증기, 기체'예요."
      },
      {
        "word": "condensation",
        "pos": "명사",
        "meaning": "응결",
        "tip": "수증기가 식어 물방울이 되어 구름을 만드는 과정이에요."
      },
      {
        "word": "precipitation",
        "pos": "명사",
        "meaning": "강수(비·눈·우박 등)",
        "tip": "구름에서 물이 다시 땅으로 떨어지는 것 모두를 말해요."
      },
      {
        "word": "hail",
        "pos": "명사",
        "meaning": "우박",
        "tip": "rain, snow, or hail처럼 함께 나와요."
      },
      {
        "word": "soak",
        "pos": "동사",
        "meaning": "스며들다, 흡수되다",
        "tip": "soaks into the ground는 '땅속으로 스며든다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "groundwater",
        "pos": "명사",
        "meaning": "지하수",
        "tip": "ground(땅) + water(물)로 만들어진 단어예요."
      }
    ],
    "grammar": [
      {
        "point": "Thanks to + 명사 (~ 덕분에)",
        "quote": "Thanks to the water cycle, the same water has been used again and again for billions of years.",
        "explain": "Thanks to는 '~ 덕분에'라는 뜻의 전치사구로 뒤에 명사(the water cycle)가 옵니다. '물의 순환 덕분에 같은 물이 계속 다시 쓰여 왔다'는 뜻이에요.",
        "tip": "아이가 'to가 왜 있나요?'라고 물으면, thanks to 전체가 '~ 덕분에'라는 하나의 표현이라고 알려 주세요. 비슷한 표현 'because of(~ 때문에)'와 짝지어 보여 주면 좋아요."
      },
      {
        "point": "조동사 + have + 과거분사 (may have been: ~였을지도 모른다)",
        "quote": "The water you drink today may once have been rain in a dinosaur's time.",
        "explain": "may have + 과거분사는 '과거에 ~였을지도 모른다'는 추측을 나타냅니다. once는 '한때'라는 뜻이고, The water (that) you drink today는 '오늘 당신이 마시는 물'이에요.",
        "tip": "아이가 '왜 may be가 아니에요?'라고 묻는다면, 이미 오래전 일(공룡 시대)에 대한 추측이라서 may have been을 쓴다고 설명해 주세요. '오늘 마시는 물 = 한때 공룡 시대의 비'라는 재미있는 이미지를 떠올리게 해 주세요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "공기 중 먼지가 구름을 만드는 과학",
          "지구의 물이 점점 줄어드는 이유",
          "물이 증발·응결·강수를 거쳐 순환하는 과정",
          "빗물을 저장하는 댐의 기능"
        ],
        "answer": 2,
        "explanation": "증발 → 응결(구름) → 강수 → 다시 바다로 돌아가는 물의 순환 과정과 그 의미를 차례로 설명하고 있어요.",
        "evidence": "The journey of water—from the ocean to the sky and back to the ground—is called the water cycle. ... The cycle begins ... This is called evaporation. ... condensation. ... This is precipitation. ... the cycle starts over.",
        "tip": "3번 '먼지'는 구름이 만들어지는 설명에 잠깐 나오는 소재일 뿐이에요. 순서를 나타내는 'begins → as → when → starts over'를 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "땅속으로 스며든 물은 식물이나 사람이 전혀 사용하지 못한다.",
          "물의 순환은 몇 백 년 전에 멈추었다.",
          "물이 수증기로 변해 올라가는 것을 응결이라고 한다.",
          "구름이 무거워지면 물은 비, 눈, 우박의 형태로 땅으로 떨어진다."
        ],
        "answer": 3,
        "explanation": "셋째 문단에서 구름이 무거워지면 비·눈·우박이 되어 땅으로 떨어진다고 했어요. 증발(evaporation)과 응결(condensation)을 바꿔 놓았고, 지하수는 사람과 식물이 이용하며, 순환은 수십억 년 동안 계속되고 있어요.",
        "evidence": "When the clouds become heavy, the water falls back to Earth as rain, snow, or hail.",
        "tip": "3번은 evaporation과 condensation의 정의를 바꿔 놓은 함정이에요. 두 단어를 '증발(물→수증기)'과 '응결(수증기→물방울)'로 짝지어 정리하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 soaks의 의미로 가장 적절한 것은?",
        "options": [
          "스며들다, 흡수되다",
          "흘러넘치다",
          "증발하다",
          "얼다"
        ],
        "answer": 0,
        "explanation": "물이 '땅속으로' 들어가 지하수가 된다고 했으므로 '스며들다'가 알맞아요.",
        "evidence": "Some soaks into the ground and becomes groundwater, which people and plants use.",
        "tip": "뒤의 'into the ground(땅속으로)'와 'becomes groundwater(지하수가 된다)'가 단서예요. 스펀지에 물이 배는 모습을 떠올리게 해 주세요."
      }
    ]
  },
  {
    "id": 36,
    "day": 18,
    "slot": 2,
    "topic": "역사",
    "level": "A2",
    "title": "The First Bicycle",
    "titleKo": "최초의 자전거",
    "text": "Today, bicycles are everywhere. Children ride them to school, adults ride them to work, and athletes race on them at high speeds. But the first bicycle looked very different from the ones we know.\n\nIn 1817, a German inventor named Karl von Drais built a simple two-wheeled machine. It had no pedals! Riders had to push the ground with their feet to move forward. People called it the 'running machine,' and it became popular among rich men in Europe.\n\nLater, in the 1860s, inventors added pedals directly to the front wheel. This bicycle had a huge front wheel and a tiny back wheel, because a bigger wheel could travel farther with one turn of the pedals. It was fast but dangerous—riders often fell and got hurt.\n\nIn the 1880s, the modern 'safety bicycle' appeared. It had two wheels of the same size, a chain, and rubber tires. It was much safer and easier to ride, especially for women. Soon, bicycles became a common way for {{ordinary}} people to travel.",
    "translation": "오늘날 자전거는 어디에나 있습니다. 아이들은 자전거를 타고 학교에 가고, 어른들은 출근하며, 운동선수들은 높은 속도로 경주합니다. 그러나 최초의 자전거는 우리가 아는 자전거와 매우 달랐습니다.\n\n1817년, 카를 폰 드라이스라는 독일 발명가가 단순한 두 바퀴 기계를 만들었습니다. 그것에는 페달이 없었습니다! 탄 사람들은 앞으로 나아가기 위해 발로 땅을 밀어야 했습니다. 사람들은 그것을 '달리는 기계'라고 불렀고, 유럽의 부유한 남성들 사이에서 인기를 얻었습니다.\n\n나중에 1860년대에 발명가들은 앞바퀴에 페달을 곧바로 달았습니다. 이 자전거는 앞바퀴가 어마어마하게 크고 뒷바퀴는 아주 작았는데, 바퀴가 클수록 페달을 한 번 돌릴 때 더 멀리 갈 수 있었기 때문입니다. 빠르긴 했지만 위험해서 탄 사람들이 자주 넘어져 다쳤습니다.\n\n1880년대에 현대적인 '안전 자전거'가 등장했습니다. 크기가 같은 두 바퀴, 체인, 고무 타이어를 갖추었습니다. 훨씬 안전하고 타기 쉬웠으며, 특히 여성에게 좋았습니다. 곧 자전거는 평범한 사람들의 흔한 이동 수단이 되었습니다.",
    "vocab": [
      {
        "word": "inventor",
        "pos": "명사",
        "meaning": "발명가",
        "tip": "invent(발명하다) + or(사람)로 '발명하는 사람'이에요."
      },
      {
        "word": "pedal",
        "pos": "명사",
        "meaning": "페달",
        "tip": "자전거를 발로 밟아 돌리는 부분이에요."
      },
      {
        "word": "push",
        "pos": "동사",
        "meaning": "밀다",
        "tip": "push the ground with their feet는 '발로 땅을 밀다'예요."
      },
      {
        "word": "forward",
        "pos": "부사",
        "meaning": "앞으로",
        "tip": "move forward는 '앞으로 나아가다'예요. backward(뒤로)의 반대말이에요."
      },
      {
        "word": "wheel",
        "pos": "명사",
        "meaning": "바퀴",
        "tip": "front wheel은 '앞바퀴', back wheel은 '뒷바퀴'예요."
      },
      {
        "word": "chain",
        "pos": "명사",
        "meaning": "체인, 사슬",
        "tip": "자전거의 페달과 바퀴를 연결하는 쇠사슬이에요."
      },
      {
        "word": "tire",
        "pos": "명사",
        "meaning": "타이어",
        "tip": "rubber tires는 '고무 타이어'예요. 영국식 철자는 tyre예요."
      },
      {
        "word": "ordinary",
        "pos": "형용사",
        "meaning": "평범한, 보통의",
        "tip": "ordinary people은 '평범한 사람들'이에요. 밑줄 친 단어 문제의 정답이에요."
      }
    ],
    "grammar": [
      {
        "point": "had to + 동사원형 (~해야 했다)",
        "quote": "Riders had to push the ground with their feet to move forward.",
        "explain": "have to는 '~해야 한다'라는 의무이고, 과거형은 had to입니다. 옛날 자전거에는 페달이 없어서 '발로 땅을 밀어야 했다'는 뜻이에요. to move forward는 '앞으로 나아가기 위해'라는 목적을 나타내요.",
        "tip": "아이가 'must의 과거는 must 아니에요?'라고 묻는다면, 과거의 의무는 had to로 쓴다고 알려 주세요. '페달이 없었다 → 그래서 밀어야 했다'는 인과를 함께 보여 주면 기억에 잘 남아요."
      },
      {
        "point": "목적격 관계대명사 생략 (the ones (that) we know)",
        "quote": "But the first bicycle looked very different from the ones we know.",
        "explain": "the ones는 앞의 bicycles를 대신하는 말이고, we know 뒤에는 목적격 관계대명사 that/which가 숨어 있어 '우리가 아는 것들(자전거들)'이라는 뜻입니다. 관계대명사는 목적격일 때 생략할 수 있어요.",
        "tip": "아이가 'know의 목적어가 없어요'라고 느끼면, 'the ones (that) we know'로 that을 넣어 보게 해 주세요. the ones = the bicycles라는 점도 함께 알려 주면 문장이 깔끔해져요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "여성들의 사회 진출 역사",
          "자전거가 오늘날의 모습이 되기까지의 발전 과정",
          "독일과 유럽의 자전거 경주 규칙",
          "자전거를 안전하게 타는 방법"
        ],
        "answer": 1,
        "explanation": "1817년 페달 없는 자전거 → 1860년대 앞바퀴가 큰 자전거 → 1880년대 안전 자전거 순서로 자전거의 발전을 설명하고 있어요.",
        "evidence": "In 1817, a German inventor named Karl von Drais built a simple two-wheeled machine. ... Later, in the 1860s ... In the 1880s, the modern 'safety bicycle' appeared.",
        "tip": "연도(1817, 1860s, 1880s)에 동그라미를 치며 시간 순서를 표시하게 해 주세요. 각 시대의 자전거 특징이 바뀌는 점이 중심이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "1880년대 '안전 자전거'는 두 바퀴의 크기가 달랐다.",
          "최초의 자전거는 값이 싸서 서민들에게 인기가 많았다.",
          "1817년 최초의 자전거에는 페달이 없었다.",
          "1860년대 자전거는 앞바퀴가 작고 뒷바퀴가 컸다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 1817년 자전거에는 페달이 없었다고 했어요. 1860년대 자전거는 앞바퀴가 크고 뒷바퀴가 작았으며, 안전 자전거는 두 바퀴 크기가 같고, 최초의 자전거는 부유한 남성들 사이에서 인기가 많았어요.",
        "evidence": "In 1817, a German inventor named Karl von Drais built a simple two-wheeled machine. It had no pedals!",
        "tip": "4번은 'huge front wheel and a tiny back wheel(큰 앞바퀴, 작은 뒷바퀴)'과 반대예요. 그림을 그려 보게 하면 기억이 쉬워요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 ordinary의 의미로 가장 적절한 것은?",
        "options": [
          "용감한",
          "부유한",
          "유명한",
          "평범한, 보통의"
        ],
        "answer": 3,
        "explanation": "처음에는 부유한 남성들만 타던 자전거가 '평범한 사람들'의 이동 수단이 되었다는 뜻이에요.",
        "evidence": "Soon, bicycles became a common way for ordinary people to travel.",
        "tip": "앞 문장의 'rich men(부유한 남성들)'과 대조되는 말이라는 점을 알려 주세요. 같은 문장의 'common(흔한)'도 힌트예요."
      }
    ]
  },
  {
    "id": 37,
    "day": 19,
    "slot": 1,
    "topic": "환경",
    "level": "A2",
    "title": "Bamboo: The Green Super Plant",
    "titleKo": "대나무: 친환경 슈퍼 식물",
    "text": "Bamboo is a grass, not a tree, but it can grow as tall as a ten-story building. Some kinds of bamboo grow nearly one meter in a single day. It is one of the fastest-growing plants on Earth.\n\nBamboo is useful in many ways. In Asia, people have used it for thousands of years to build houses, bridges, and furniture. Its young shoots are eaten as vegetables, and its long, strong stems are made into paper, baskets, and even clothes.\n\nBamboo is also a friend of the environment. It grows without much water or fertilizer, and when it is cut, it grows back quickly—so no need to plant it again. Unlike most trees, bamboo releases a lot of oxygen and absorbs a large amount of carbon dioxide from the air. Its roots also hold soil in place and prevent landslides on hillsides.\n\nHowever, bamboo has a problem too. It grows so fast that it can push out other plants and {{invade}} forests. Still, if people manage it carefully, bamboo can be a smart material for a greener future.",
    "translation": "대나무는 나무가 아니라 풀이지만, 10층짜리 건물만큼 높이 자랄 수 있습니다. 어떤 대나무는 하루에 거의 1미터나 자라기도 합니다. 그것은 지구에서 가장 빨리 자라는 식물 중 하나입니다.\n\n대나무는 여러모로 쓸모가 많습니다. 아시아에서는 사람들이 수천 년 동안 대나무로 집, 다리, 가구를 지어 왔습니다. 어린 순은 채소로 먹고, 길고 단단한 줄기는 종이, 바구니, 심지어 옷으로 만들어집니다.\n\n대나무는 환경의 친구이기도 합니다. 물이나 비료가 많이 필요 없이 자라고, 베어도 빨리 다시 자라므로 다시 심을 필요가 없습니다. 대부분의 나무와 달리 대나무는 산소를 많이 내놓고 공기 중의 이산화 탄소를 대량으로 흡수합니다. 뿌리는 또 흙을 제자리에 붙잡아 언덕의 산사태를 막아 줍니다.\n\n그러나 대나무에게도 문제가 있습니다. 너무 빨리 자라서 다른 식물들을 밀어내고 숲을 침범할 수 있습니다. 그래도 사람들이 잘 관리한다면, 대나무는 더 푸른 미래를 위한 현명한 소재가 될 수 있습니다.",
    "vocab": [
      {
        "word": "bamboo",
        "pos": "명사",
        "meaning": "대나무",
        "tip": "제목과 글 전체의 중심어예요."
      },
      {
        "word": "shoot",
        "pos": "명사",
        "meaning": "새순, 어린싹",
        "tip": "young shoots는 '어린 대나무순'으로 채소처럼 먹어요. 동사로는 '쏘다'예요."
      },
      {
        "word": "stem",
        "pos": "명사",
        "meaning": "줄기",
        "tip": "long, strong stems는 '길고 단단한 줄기'예요."
      },
      {
        "word": "furniture",
        "pos": "명사",
        "meaning": "가구",
        "tip": "셀 수 없는 명사라서 a furniture라고 하지 않아요."
      },
      {
        "word": "absorb",
        "pos": "동사",
        "meaning": "흡수하다",
        "tip": "absorbs a large amount of carbon dioxide는 '이산화 탄소를 많이 흡수한다'예요. release(방출하다)의 반대말이에요."
      },
      {
        "word": "landslide",
        "pos": "명사",
        "meaning": "산사태",
        "tip": "land(땅) + slide(미끄러짐)로 만들어진 단어예요."
      },
      {
        "word": "invade",
        "pos": "동사",
        "meaning": "침범하다, 침입하다",
        "tip": "invade forests는 '숲을 침범하다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "manage",
        "pos": "동사",
        "meaning": "관리하다",
        "tip": "manage it carefully는 '그것을 조심스럽게 관리하다'예요."
      }
    ],
    "grammar": [
      {
        "point": "현재완료 (have + 과거분사 + for 기간: 계속)",
        "quote": "In Asia, people have used it for thousands of years to build houses, bridges, and furniture.",
        "explain": "have used는 과거부터 지금까지 계속되고 있는 일을 나타내는 현재완료이고, for thousands of years는 '수천 년 동안'이라는 기간을 보여 줍니다. to build는 '~하기 위해'라는 목적의 to부정사예요.",
        "tip": "아이가 'used가 아니라 have used인 이유'를 묻는다면, '수천 년 전부터 지금까지 계속 쓰고 있기 때문'이라고 설명해 주세요. for + 기간과 함께 현재완료가 자주 쓰인다는 점을 짚어 주면 좋아요."
      },
      {
        "point": "so + 형용사 + that ~ (너무 ~해서 …하다)",
        "quote": "It grows so fast that it can push out other plants and invade forests.",
        "explain": "so와 that 사이에 fast를 넣어 '너무 빨리 자라서 다른 식물을 밀어내고 숲을 침범할 수 있다'는 결과를 이어 줍니다. push out은 '밀어내다'라는 뜻이에요.",
        "tip": "아이가 'so fast that'을 한 덩어리로 못 읽으면, 'so [빠르게] that [결과]'의 틀로 보여 주세요. '빠르게 자란다 → 그래서 다른 식물을 밀어낸다'로 원인과 결과를 화살표로 표시하게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "대나무의 빠른 성장과 다양한 쓰임, 환경적 장점과 단점",
          "아시아 산사태의 주요 원인",
          "종이와 천을 만드는 전통 공예",
          "대나무로 집을 짓는 구체적인 방법"
        ],
        "answer": 0,
        "explanation": "대나무의 성장 속도(1문단), 쓰임(2문단), 환경에 주는 이점(3문단), 그리고 너무 빨리 퍼지는 단점(4문단)을 균형 있게 다루고 있어요.",
        "evidence": "It is one of the fastest-growing plants on Earth. ... Bamboo is useful in many ways. ... Bamboo is also a friend of the environment. ... However, bamboo has a problem too.",
        "tip": "However가 나오면 앞 내용과 반대되는 '단점'이 나온다는 신호예요. 각 문단의 중심 문장을 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "대나무는 나무의 한 종류이다.",
          "대나무는 하루에 거의 1미터 자라기도 한다.",
          "대나무는 한 번 베어 내면 다시 자라지 않는다.",
          "대나무는 다른 식물을 밀어내는 문제가 전혀 없다."
        ],
        "answer": 1,
        "explanation": "첫 문단에서 어떤 대나무는 하루에 거의 1미터 자란다고 했어요. 대나무는 풀이고, 베어도 빨리 다시 자라며, 다른 식물을 밀어내는 문제가 있어요.",
        "evidence": "Some kinds of bamboo grow nearly one meter in a single day.",
        "tip": "1번은 본문 첫 문장 'a grass, not a tree'와 반대예요. 'not'이 있는 문장을 눈여겨보게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 invade의 의미로 가장 적절한 것은?",
        "options": [
          "심다",
          "관찰하다",
          "침범하다, 침입하다",
          "보호하다"
        ],
        "answer": 2,
        "explanation": "대나무가 너무 빨리 자라서 다른 식물을 밀어내고 '숲을 침범할' 수 있다고 했으므로 '침범하다'가 알맞아요.",
        "evidence": "It grows so fast that it can push out other plants and invade forests.",
        "tip": "앞의 'push out other plants(다른 식물을 밀어내다)'가 부정적인 뜻을 알려 줘요. '대나무가 숲에 들어가 문제를 일으킨다'는 그림을 떠올리게 해 주세요."
      }
    ]
  },
  {
    "id": 38,
    "day": 19,
    "slot": 2,
    "topic": "일상",
    "level": "A2",
    "title": "Why Reading Before Bed Helps",
    "titleKo": "잠들기 전 독서가 도움이 되는 이유",
    "text": "Many people check their phones or watch videos right before bed. It feels relaxing at first, but scientists say it can make sleep harder. The screen's bright light tricks the brain into thinking it is still daytime, so the body makes less of the sleep hormone melatonin.\n\nReading a paper book before bed works differently. The pages reflect soft light, and the slow, steady act of reading helps your body wind down. Unlike a video, a book does not flash or make noise, so your mind can slowly calm down. Many readers say that just a few pages of a good book make them feel sleepy.\n\nReading also reduces stress. One study found that just six minutes of reading lowered stress levels by more than half. When you enter the world of a story, your muscles relax and your heart slows down.\n\nSo try this tonight: put your phone away thirty minutes before bed, pick up a book, and read in _____ light. Your brain will thank you with a deeper night's sleep.",
    "translation": "많은 사람이 잠들기 직전에 휴대폰을 확인하거나 영상을 봅니다. 처음에는 편안하게 느껴지지만, 과학자들은 그것이 잠들기 더 어렵게 만들 수 있다고 말합니다. 화면의 밝은 빛이 뇌가 아직 낮이라고 생각하도록 속여서, 몸이 잠을 돕는 호르몬인 멜라토닌을 덜 만들게 하기 때문입니다.\n\n잠들기 전에 종이책을 읽는 것은 다르게 작용합니다. 책장은 부드러운 빛을 반사하고, 느리고 꾸준한 독서 행위는 몸이 긴장을 풀도록 돕습니다. 영상과 달리 책은 번쩍이거나 소리를 내지 않으므로 마음이 천천히 차분해질 수 있습니다. 많은 독자가 좋은 책 몇 쪽만 읽어도 졸음이 온다고 말합니다.\n\n독서는 스트레스도 줄여 줍니다. 한 연구에 따르면 단 6분만 읽어도 스트레스 수치가 절반 이상 낮아졌습니다. 이야기 속 세계로 들어가면 근육이 이완되고 심장이 느려집니다.\n\n그러니 오늘 밤 한번 해 보세요. 잠들기 30분 전에 휴대폰을 치우고, 책을 집어 들어 은은한 빛 아래에서 읽어 보세요. 뇌가 더 깊은 잠으로 보답해 줄 것입니다.",
    "vocab": [
      {
        "word": "relaxing",
        "pos": "형용사",
        "meaning": "편안하게 해 주는, 여유로운",
        "tip": "It feels relaxing은 '편안하게 느껴진다'예요. relaxed(편안한 감정)와 구별해요."
      },
      {
        "word": "trick",
        "pos": "동사",
        "meaning": "속이다",
        "tip": "tricks the brain into thinking ~은 '뇌가 ~라고 생각하도록 속인다'예요."
      },
      {
        "word": "hormone",
        "pos": "명사",
        "meaning": "호르몬",
        "tip": "the sleep hormone melatonin은 '잠을 돕는 호르몬인 멜라토닌'이에요."
      },
      {
        "word": "reflect",
        "pos": "동사",
        "meaning": "반사하다, 비추다",
        "tip": "The pages reflect soft light는 '책장이 부드러운 빛을 반사한다'예요."
      },
      {
        "word": "wind down",
        "pos": "숙어",
        "meaning": "긴장을 풀다, 진정되다",
        "tip": "helps your body wind down은 '몸의 긴장을 풀도록 돕는다'예요. wind는 '와인드'로 읽어요."
      },
      {
        "word": "reduce",
        "pos": "동사",
        "meaning": "줄이다",
        "tip": "reduce stress는 '스트레스를 줄이다'예요. 27번 지문에도 나왔어요."
      },
      {
        "word": "dim",
        "pos": "형용사",
        "meaning": "은은한, 어둑한",
        "tip": "read in dim light는 '은은한 빛 아래에서 읽다'예요. 빈칸 문제의 정답 단어예요."
      },
      {
        "word": "sleepy",
        "pos": "형용사",
        "meaning": "졸린",
        "tip": "make them feel sleepy는 '그들을 졸리게 만든다'예요. asleep(잠든)과 구별해요."
      }
    ],
    "grammar": [
      {
        "point": "trick + 목적어 + into -ing (~가 …하도록 속이다)",
        "quote": "The screen's bright light tricks the brain into thinking it is still daytime, so the body makes less of the sleep hormone melatonin.",
        "explain": "trick A into -ing는 'A가 …하게 속이다'라는 뜻입니다. '화면의 밝은 빛이 뇌를 속여 아직 낮이라고 생각하게 한다'는 뜻이에요. into는 전치사라서 뒤에 동명사 thinking이 왔어요.",
        "tip": "아이가 'into 뒤에 왜 thinking이 와요?'라고 물으면, into가 전치사라 뒤에 동명사(-ing)가 온다고 알려 주세요. '빛 → 뇌 속이기 → 아직 낮이라고 생각함'을 세 단계로 나눠 보여 주면 좋아요."
      },
      {
        "point": "사역동사 make + 목적어 + 동사원형/형용사 (~하게 만들다)",
        "quote": "Many readers say that just a few pages of a good book make them feel sleepy.",
        "explain": "make + 목적어 + 동사원형은 '~가 …하게 만들다'라는 뜻입니다. 여기서는 '좋은 책 몇 쪽이 그들을 졸리게 느끼도록 만든다'는 뜻이에요. make는 주어가 복수(a few pages)라서 원형 make를 써요.",
        "tip": "아이가 'makes가 아니에요?'라고 묻는다면, 주어 중심이 just a few pages of a good book(복수)이라서 make라고 알려 주세요. 'make + [them] + [feel sleepy]'로 괄호를 치게 해 주면 구조가 잘 보여요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "좋은 책을 고르는 기준",
          "멜라토닌 호르몬을 많이 만드는 음식",
          "스마트폰 화면을 밝게 설정하는 방법",
          "잠들기 전 독서가 잠과 스트레스에 좋은 이유"
        ],
        "answer": 3,
        "explanation": "휴대폰·영상 대신 종이책을 읽으면 뇌가 진정되고 스트레스가 줄어 잠에 도움이 된다는 내용을 설명하고 있어요.",
        "evidence": "Reading a paper book before bed works differently. ... Reading also reduces stress. ... Your brain will thank you with a deeper night's sleep.",
        "tip": "2번 '멜라토닌'과 3번 '화면'은 잠이 안 오는 이유를 설명하는 부분이에요. '독서(Reading)'가 반복되는지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "화면의 밝은 빛은 뇌가 아직 낮이라고 생각하게 만든다.",
          "종이책은 밝은 빛을 내어 잠이 오지 않게 한다.",
          "책을 6분 읽으면 스트레스가 두 배로 늘어난다.",
          "잠들기 전에는 1시간 전부터 휴대폰을 봐야 좋다."
        ],
        "answer": 0,
        "explanation": "첫 문단에서 화면의 밝은 빛이 뇌를 속여 아직 낮이라고 생각하게 한다고 했어요. 종이책은 부드러운 빛을 반사하고, 6분 독서로 스트레스가 절반 이상 낮아지며, 잠들기 30분 전에 휴대폰을 치우라고 했어요.",
        "evidence": "The screen's bright light tricks the brain into thinking it is still daytime",
        "tip": "3번은 'lowered stress levels by more than half(절반 이상 낮아졌다)'를 정반대로 바꾼 함정이에요. 4번은 'thirty minutes(30분)'를 '1시간'으로 바꿨어요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "red",
          "dim",
          "bright",
          "loud"
        ],
        "answer": 1,
        "explanation": "잠들기 전에는 휴대폰을 치우고 '은은한, 어둑한' 빛 아래에서 책을 읽으라고 했으므로 dim이 알맞아요. bright(밝은)는 잠을 방해해요.",
        "evidence": "put your phone away thirty minutes before bed, pick up a book, and read in _____ light.",
        "tip": "잠들기 전 상황에 어울리는 빛을 생각하게 해 주세요. '밝은 빛(bright light)'이 잠을 방해한다고 했으니 그 반대인 dim을 골라야 해요."
      }
    ]
  },
  {
    "id": 39,
    "day": 20,
    "slot": 1,
    "topic": "기술",
    "level": "A2",
    "title": "Drones: Helpers in the Sky",
    "titleKo": "드론: 하늘의 도우미",
    "text": "Have you ever seen a small flying machine with spinning blades in the sky? That is a drone, also called an unmanned aircraft. Though they look like toys, drones are becoming powerful tools in many fields.\n\nDrones are most famous for taking photos and videos from the air. Film makers use them to shoot beautiful scenes, and farmers use them to check the health of their crops. In some countries, delivery companies are testing drones to bring medicine and small packages to faraway places.\n\nDrones are also saving lives. After an earthquake or a flood, rescue teams send drones into damaged buildings to look for people. Firefighters use them to watch how a fire spreads, and coastguards use them to search for swimmers in danger.\n\nOf course, drones bring concerns too. They can hit airplanes, disturb people's {{privacy}}, or carry dangerous things. That is why many countries now have strict rules: drones must be registered, and they cannot fly near airports or over private homes without permission. With good rules, drones can keep making our world safer and easier.",
    "translation": "하늘에 날개가 빙글빙글 도는 작은 비행 기계를 본 적 있나요? 그것은 드론, 즉 무인 항공기입니다. 장난감처럼 보이지만, 드론은 많은 분야에서 강력한 도구가 되고 있습니다.\n\n드론은 공중에서 사진과 영상을 찍는 것으로 가장 유명합니다. 영화 제작자들은 아름다운 장면을 찍는 데 드론을 쓰고, 농부들은 작물의 건강을 확인하는 데 씁니다. 일부 국가에서는 택배 회사들이 약과 작은 소포를 먼 곳까지 가져가기 위한 드론을 시험하고 있습니다.\n\n드론은 사람의 목숨을 구하기도 합니다. 지진이나 홍수가 난 뒤, 구조대는 피해 건물 안에서 사람을 찾기 위해 드론을 보냅니다. 소방관들은 불이 어떻게 번지는지 보는 데, 해안 경비대는 위험에 처한 수영하는 사람을 찾는 데 드론을 씁니다.\n\n물론 드론은 걱정거리도 가져옵니다. 비행기와 부딪힐 수 있고, 사람들의 사생활을 방해하거나 위험한 물건을 실을 수도 있습니다. 그래서 많은 나라가 이제 엄격한 규칙을 두고 있습니다. 드론은 등록해야 하고, 허가 없이 공항 근처나 개인 주택 위를 날 수 없습니다. 좋은 규칙과 함께라면 드론은 우리 세상을 더 안전하고 편리하게 계속 만들어 갈 수 있습니다.",
    "vocab": [
      {
        "word": "drone",
        "pos": "명사",
        "meaning": "드론, 무인 비행기",
        "tip": "글 전체의 중심어예요."
      },
      {
        "word": "unmanned",
        "pos": "형용사",
        "meaning": "무인의",
        "tip": "un(없는) + manned(사람이 탄)으로 '사람이 타지 않은'이에요."
      },
      {
        "word": "blade",
        "pos": "명사",
        "meaning": "날개, 칼날",
        "tip": "spinning blades는 '빙글빙글 도는 날개(프로펠러)'예요."
      },
      {
        "word": "crop",
        "pos": "명사",
        "meaning": "농작물",
        "tip": "the health of their crops는 '작물의 건강 상태'예요."
      },
      {
        "word": "rescue",
        "pos": "동사",
        "meaning": "구하다, 구조하다",
        "tip": "rescue teams는 '구조대'예요. 명사로 '구조'라는 뜻도 있어요."
      },
      {
        "word": "privacy",
        "pos": "명사",
        "meaning": "사생활, 프라이버시",
        "tip": "disturb people's privacy는 '사생활을 방해하다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "strict",
        "pos": "형용사",
        "meaning": "엄격한",
        "tip": "strict rules는 '엄격한 규칙'이에요."
      },
      {
        "word": "permission",
        "pos": "명사",
        "meaning": "허가",
        "tip": "without permission은 '허가 없이'예요."
      }
    ],
    "grammar": [
      {
        "point": "Though (~지만)로 이끄는 양보 부사절",
        "quote": "Though they look like toys, drones are becoming powerful tools in many fields.",
        "explain": "Though는 '비록 ~이지만'이라는 뜻의 접속사입니다. '장난감처럼 보이지만 → 강력한 도구가 되고 있다'처럼 기대와 반대되는 내용을 이어 줘요.",
        "tip": "아이가 Though를 '비록'으로만 해석하면 어색해요. 'though = but을 문장 앞으로 옮긴 것'이라고 알려 주세요. 'They look like toys, but drones are ~'로 바꿔 보게 하면 이해가 쉬워요."
      },
      {
        "point": "조동사 수동태 (must be + 과거분사: ~되어야 한다)",
        "quote": "That is why many countries now have strict rules: drones must be registered, and they cannot fly near airports or over private homes without permission.",
        "explain": "must be registered는 '등록되어야 한다'라는 조동사 수동태입니다. 드론이 스스로 등록하는 것이 아니라 '등록되는' 대상이므로 be + 과거분사를 썼어요.",
        "tip": "아이가 'must register가 아니에요?'라고 묻는다면, 주어(drones)가 등록하는 사람이 아니라 등록을 당하는 대상이라고 짚어 주세요. must + be + p.p. 공식을 함께 보여 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "화재가 번지는 과학적 원리",
          "농작물의 건강을 확인하는 전통적인 방법",
          "드론의 다양한 활용과 안전을 위한 규칙의 필요성",
          "드론을 직접 조종하는 연습 순서"
        ],
        "answer": 2,
        "explanation": "촬영·농업·배달·구조 등 드론의 쓰임(1~3문단)과 사생활 침해·충돌 같은 걱정거리 및 규칙(4문단)을 다루고 있어요.",
        "evidence": "Drones are most famous for taking photos and videos from the air. ... Drones are also saving lives. ... Of course, drones bring concerns too. ... many countries now have strict rules",
        "tip": "4번 '조종 연습'은 글에 없어요. '쓰임 → 문제점 → 규칙'의 흐름을 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "드론은 사진 촬영에만 쓰이고 다른 용도로는 쓰이지 않는다.",
          "드론은 지진 후 피해 건물에 들어갈 수 없어 사람 찾기에 전혀 쓰이지 않는다.",
          "많은 나라에서 드론은 등록하지 않아도 된다.",
          "일부 택배 회사는 약과 소포를 먼 곳까지 옮기는 드론을 시험하고 있다."
        ],
        "answer": 3,
        "explanation": "둘째 문단에서 일부 택배 회사가 약과 작은 소포를 먼 곳까지 옮기는 드론을 시험한다고 했어요. 드론은 촬영·농업·구조·소방 등에 쓰이고, 피해 건물에서 사람을 찾는 데도 쓰이며, 등록해야 해요.",
        "evidence": "In some countries, delivery companies are testing drones to bring medicine and small packages to faraway places.",
        "tip": "2번은 'rescue teams send drones into damaged buildings to look for people'와 정반대예요. '전혀'가 들어간 선택지는 본문과 대조해 보게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 privacy의 의미로 가장 적절한 것은?",
        "options": [
          "사생활, 프라이버시",
          "소음",
          "속도",
          "안전"
        ],
        "answer": 0,
        "explanation": "드론이 '사람들의 사생활을 방해할 수 있다'고 했으므로 '사생활, 프라이버시'가 알맞아요.",
        "evidence": "They can hit airplanes, disturb people's privacy, or carry dangerous things.",
        "tip": "뒤에 이어지는 'over private homes(개인 주택 위를)'가 사생활과 연결되는 단서예요. private(개인의)와 함께 외워 두면 좋아요."
      }
    ]
  },
  {
    "id": 40,
    "day": 20,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "A2",
    "title": "The Message in the Bottle",
    "titleKo": "병 속의 편지",
    "text": "On a stormy Sunday, Mia was walking along the beach when she noticed a glass bottle half buried in the sand. Something was shining inside it. She dug it out, pulled off the old _____, and found a rolled-up piece of paper.\n\nThe message was short and written in a child's handwriting: 'Hello, whoever finds this! My name is Alex. I live in a town across the sea. I threw this bottle on July 7th. Please write back!'\n\nMia laughed. She wanted to know more about Alex. So she wrote a reply, telling about her own town, her cat, and her dream of becoming a marine biologist. She put the letter into a new bottle and threw it into the sea from the same beach.\n\nTwo years passed. Mia had almost forgotten the bottle. Then one day, a large envelope arrived at her house. Inside was a photo of a smiling boy holding a bottle, and a card that said, 'Thank you for writing! I am Alex. You know what? I want to be a marine biologist too.'",
    "translation": "폭풍우가 치던 일요일, 미아는 해변을 걷고 있었는데 모래에 반쯤 묻힌 유리병 하나를 발견했다. 병 안에서 무언가가 반짝이고 있었다. 그녀는 병을 파내고, 오래된 마개를 뽑아내고 나서 둘둘 말린 종이 한 장을 발견했다.\n\n편지는 짧았고, 아이의 필체로 쓰여 있었다. \"안녕, 이걸 줍는 사람 누구든! 내 이름은 알렉스야. 나는 바다 건너 마을에 살아. 나는 7월 7일에 이 병을 바다에 던졌어. 꼭 답장해 줘!\"\n\n미아는 웃음이 났다. 그녀는 알렉스에 대해 더 알고 싶었다. 그래서 자신의 마을, 고양이, 해양 생물학자가 되고 싶은 꿈을 담은 답장을 썼다. 새 병에 편지를 넣어 같은 해변에서 바다로 던졌다.\n\n2년이 지났다. 미아는 그 병을 거의 잊고 있었다. 그러던 어느 날, 커다란 봉투가 그녀의 집으로 도착했다. 안에는 병을 든 웃는 소년의 사진과 카드가 들어 있었고, 카드에는 이렇게 적혀 있었다. \"답장해 줘서 고마워! 나는 알렉스야. 있잖아, 나도 해양 생물학자가 되고 싶어.\"",
    "vocab": [
      {
        "word": "stormy",
        "pos": "형용사",
        "meaning": "폭풍우가 치는",
        "tip": "storm(폭풍) + y(형용사)로 만들어진 단어예요."
      },
      {
        "word": "buried",
        "pos": "형용사",
        "meaning": "묻힌",
        "tip": "half buried in the sand는 '모래에 반쯤 묻힌'이에요."
      },
      {
        "word": "cork",
        "pos": "명사",
        "meaning": "코르크 마개",
        "tip": "병 입구를 막는 마개예요. 빈칸 문제의 정답 단어예요."
      },
      {
        "word": "rolled-up",
        "pos": "형용사",
        "meaning": "둘둘 말린",
        "tip": "roll(말다) + up으로 '둘둘 말아 올린'이에요."
      },
      {
        "word": "handwriting",
        "pos": "명사",
        "meaning": "필체, 손글씨",
        "tip": "hand(손) + writing(쓰기)예요. in a child's handwriting은 '아이의 필체로'예요."
      },
      {
        "word": "reply",
        "pos": "명사",
        "meaning": "답장, 대답",
        "tip": "wrote a reply는 '답장을 썼다'예요. 동사로 '답하다'라는 뜻도 있어요."
      },
      {
        "word": "marine biologist",
        "pos": "명사",
        "meaning": "해양 생물학자",
        "tip": "marine(바다의) + biologist(생물학자)예요."
      },
      {
        "word": "envelope",
        "pos": "명사",
        "meaning": "봉투",
        "tip": "a large envelope arrived는 '커다란 봉투가 도착했다'예요."
      }
    ],
    "grammar": [
      {
        "point": "과거진행 + when (…하고 있었는데 그때)",
        "quote": "On a stormy Sunday, Mia was walking along the beach when she noticed a glass bottle half buried in the sand.",
        "explain": "was walking은 '걷고 있던 중이었다'는 과거진행이고, when은 그 도중에 갑자기 일어난 일(she noticed ~)을 이어 줍니다. '해변을 걷고 있었는데 그때 병을 발견했다'는 뜻이에요.",
        "tip": "아이가 두 동작의 순서를 헷갈리면, 긴 배경(걷고 있었다)과 짧은 사건(발견했다)으로 나눠 보여 주세요. 'when 뒤에는 갑자기 일어난 짧은 일이 온다'고 알려 주면 좋아요."
      },
      {
        "point": "복합관계대명사 whoever (~하는 누구든)",
        "quote": "'Hello, whoever finds this! My name is Alex. I live in a town across the sea. I threw this bottle on July 7th. Please write back!'",
        "explain": "whoever는 '~하는 누구든지'라는 뜻으로, who + ever가 합쳐진 복합관계대명사입니다. '이것을 줍는 사람 누구든 안녕!'이라는 말이에요.",
        "tip": "아이가 'whoever와 who의 차이'를 묻는다면, who는 특정한 사람을 묻지만 whoever는 '누구든 상관없이'라는 뜻이라고 알려 주세요. 'who + ever(아무나)'로 나눠 보여 주면 기억하기 쉬워요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "폭풍우가 치는 날 해변에서 조심할 점",
          "바다에 띄운 편지로 이어진 미아와 알렉스의 우연한 교류",
          "유리병을 재활용하는 방법",
          "해양 생물학자가 되기 위한 공부 방법"
        ],
        "answer": 1,
        "explanation": "미아가 해변에서 알렉스의 편지를 발견하고 답장을 보내 2년 뒤 알렉스의 사진과 카드를 받게 된 이야기예요.",
        "evidence": "The message was short and written in a child's handwriting ... So she wrote a reply ... Two years passed. ... a large envelope arrived at her house.",
        "tip": "2·3·1번은 글에 없는 내용이거나 소재일 뿐이에요. '누가(미아·알렉스) 무엇을 주고받았나'를 중심으로 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "알렉스는 미아와 같은 동네에 살았다.",
          "2년 뒤 미아는 알렉스에게서 편지 대신 빈 병만 받았다.",
          "미아는 해변에서 유리병에 담긴 편지를 발견했다.",
          "미아는 편지를 읽고 답장을 쓰지 않았다."
        ],
        "answer": 2,
        "explanation": "미아가 모래에 묻힌 유리병에서 편지를 발견했어요. 미아는 답장을 썼고, 알렉스는 '바다 건너 마을'에 살며, 2년 뒤 미아는 사진과 카드를 받았어요.",
        "evidence": "Mia was walking along the beach when she noticed a glass bottle half buried in the sand. ... found a rolled-up piece of paper.",
        "tip": "1번은 'a town across the sea(바다 건너 마을)'를 놓친 함정이에요. 2번은 'a photo of a smiling boy ... and a card'가 들어 있었다는 부분을 확인하게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "key",
          "spoon",
          "wheel",
          "cork"
        ],
        "answer": 3,
        "explanation": "유리병의 입구를 막고 있는 오래된 마개(cork)를 뽑아야 안에 든 종이를 꺼낼 수 있어요.",
        "evidence": "She dug it out, pulled off the old _____, and found a rolled-up piece of paper.",
        "tip": "아이가 '병을 파냈다 → 무엇을 뽑았다 → 종이를 찾았다'의 순서를 떠올리게 해 주세요. 유리병을 막는 것이 cork예요."
      }
    ]
  },
  {
    "id": 41,
    "day": 21,
    "slot": 1,
    "topic": "과학",
    "level": "B1",
    "title": "How Plants Talk to Each Other",
    "titleKo": "식물은 어떻게 서로 이야기할까?",
    "text": "Plants cannot walk or speak, but scientists have discovered that they can communicate in surprising ways. They 'talk' to each other using chemicals, sounds, and underground networks.\n\nWhen a plant is attacked by insects, it releases special chemicals into the air. Other plants nearby can sense these chemicals and prepare their defenses. For example, they may start producing a {{bitter}} substance that makes their leaves taste bad to insects. Some plants even release chemicals that attract the enemies of the insects!\n\nPlants also communicate underground. The roots of many plants are connected to networks of tiny fungi. Through this underground web, a plant can send water, nutrients, and even warning signals to its neighbors. Scientists call this the 'wood wide web.'\n\nCan plants hear sounds? Some studies suggest that the sound of a caterpillar eating can make a plant produce more defensive chemicals. And plants may even respond when the wind shakes them.\n\nNext time you walk through a park, remember: under your feet, a busy conversation may be taking place.",
    "translation": "식물은 걷지도 말하지도 못하지만, 과학자들은 식물이 놀라운 방식으로 소통할 수 있다는 것을 알아냈습니다. 식물은 화학 물질, 소리, 지하 네트워크를 이용해 서로 '이야기'합니다.\n\n식물이 곤충의 공격을 받으면, 공기 중으로 특별한 화학 물질을 내보냅니다. 근처의 다른 식물들은 이 화학 물질을 감지하고 방어 태세를 갖춥니다. 예를 들어 잎이 곤충에게 맛없게 느껴지도록 쓴 물질을 만들기 시작할 수 있습니다. 어떤 식물은 곤충의 천적을 끌어들이는 화학 물질을 내보내기도 합니다!\n\n식물은 지하에서도 소통합니다. 많은 식물의 뿌리는 작은 곰팡이들의 네트워크와 연결되어 있습니다. 이 지하 거미줄을 통해 식물은 물과 영양소, 심지어 경고 신호까지 이웃에게 보낼 수 있습니다. 과학자들은 이것을 '우드 와이드 웹'이라고 부릅니다.\n\n식물은 소리를 들을 수 있을까요? 어떤 연구는 애벌레가 잎을 먹는 소리가 식물이 방어 화학 물질을 더 많이 만들어 내게 할 수 있다고 보여 줍니다. 식물은 바람에 흔들릴 때 반응하기도 합니다.\n\n다음에 공원을 걸을 때 기억하세요. 당신의 발밑에서 바쁜 대화가 오가고 있을지 모릅니다.",
    "vocab": [
      {
        "word": "communicate",
        "pos": "동사",
        "meaning": "소통하다, 의사소통하다",
        "tip": "communicate in surprising ways는 '놀라운 방식으로 소통하다'예요."
      },
      {
        "word": "sense",
        "pos": "동사",
        "meaning": "감지하다, 느끼다",
        "tip": "can sense these chemicals는 '이 화학 물질을 감지하다'예요."
      },
      {
        "word": "defense",
        "pos": "명사",
        "meaning": "방어, 방어 태세",
        "tip": "prepare their defenses는 '방어 태세를 갖추다'예요."
      },
      {
        "word": "bitter",
        "pos": "형용사",
        "meaning": "쓴",
        "tip": "쓴맛을 뜻해요. 달콤한은 sweet, 신은 sour, 짠은 salty예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "attract",
        "pos": "동사",
        "meaning": "끌어들이다, 끌다",
        "tip": "attract the enemies of the insects는 '곤충의 천적을 끌어들이다'예요."
      },
      {
        "word": "fungus",
        "pos": "명사",
        "meaning": "곰팡이, 균",
        "tip": "복수형은 fungi예요. 본문에는 tiny fungi로 나와요."
      },
      {
        "word": "caterpillar",
        "pos": "명사",
        "meaning": "애벌레",
        "tip": "나비나 나방의 애벌레예요. 나뭇잎을 먹는 곤충이에요."
      },
      {
        "word": "respond",
        "pos": "동사",
        "meaning": "반응하다",
        "tip": "may even respond는 '심지어 반응할 수도 있다'예요."
      }
    ],
    "grammar": [
      {
        "point": "접속사 when + 수동태 (is attacked by ~)",
        "quote": "When a plant is attacked by insects, it releases special chemicals into the air.",
        "explain": "when은 '~할 때'라는 시간 부사절을 이끌고, is attacked는 '공격을 받는다'라는 현재 수동태입니다. by 뒤의 insects가 공격하는 주체예요. '식물이 곤충에게 공격을 받을 때 → 화학 물질을 내보낸다'는 구조입니다.",
        "tip": "아이가 'is attacked'를 '공격한다'로 능동으로 읽으면, 식물이 공격하는 쪽인지 받는 쪽인지 물어보게 해 주세요. '~에게 공격받을 때'로 해석하면 돼요."
      },
      {
        "point": "사역동사 make + 목적어 + 동사원형/형용사 (~하게 만들다)",
        "quote": "For example, they may start producing a bitter substance that makes their leaves taste bad to insects.",
        "explain": "makes + their leaves + taste bad는 '잎이 맛없게 느껴지도록 만든다'는 뜻입니다. make 뒤에 목적어, 그 뒤에 동사원형(taste)이 옵니다. that은 앞의 substance를 꾸미는 관계대명사예요.",
        "tip": "아이가 'taste가 동사인데 왜 to 없이 와요?'라고 물으면, 사역동사 make 뒤에는 to 없는 동사원형이 온다고 알려 주세요. '잎 → 맛없게 느껴지게'라는 연결을 화살표로 보여 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "식물이 화학 물질·소리·지하 네트워크로 소통하는 놀라운 방법",
          "공원 산책에 좋은 시간과 장소",
          "곰팡이와 버섯의 여러 종류와 특징",
          "식물을 해치는 해충을 없애는 농약 사용법"
        ],
        "answer": 0,
        "explanation": "식물이 화학 물질(2문단), 지하 곰팡이 네트워크(3문단), 소리(4문단)를 통해 소통한다는 연구 결과를 소개하고 있어요.",
        "evidence": "Plants cannot walk or speak, but scientists have discovered that they can communicate in surprising ways. They 'talk' to each other using chemicals, sounds, and underground networks.",
        "tip": "첫 문단의 'using chemicals, sounds, and underground networks'가 글 전체의 목차 역할을 해요. 2·3·4문단이 각각 어느 것인지 연결하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "우드 와이드 웹은 식물이 바람을 막으려고 만든 나무 울타리이다.",
          "식물은 해충의 공격을 받으면 공기 중으로 특별한 화학 물질을 내보낸다.",
          "식물의 지하 네트워크는 식물과 사람을 연결해 준다.",
          "식물은 소리를 전혀 듣지 못한다는 결론이 이미 나 있다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 곤충의 공격을 받은 식물이 공기 중으로 특별한 화학 물질을 내보낸다고 했어요. 지하 네트워크는 곰팡이들의 연결망이고, 식물은 소리에도 반응할 수 있으며, 우드 와이드 웹은 지하 네트워크를 부르는 별명이에요.",
        "evidence": "When a plant is attacked by insects, it releases special chemicals into the air.",
        "tip": "4번의 '전혀'는 본문의 'Some studies suggest(일부 연구는 ~라고 보여 준다)'와 맞지 않아요. 1번은 'wood wide web'의 실제 의미를 찾아 연결해 보게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 bitter의 의미로 가장 적절한 것은?",
        "options": [
          "짠",
          "매운",
          "쓴",
          "달콤한"
        ],
        "answer": 2,
        "explanation": "잎이 곤충에게 '맛없게' 느껴지도록 만드는 물질이라고 했으므로 '쓴'이라는 뜻이에요.",
        "evidence": "they may start producing a bitter substance that makes their leaves taste bad to insects.",
        "tip": "뒤에 이어지는 'makes their leaves taste bad(잎을 맛없게 만든다)'가 단서예요. 미각 형용사(sweet, sour, salty, spicy, bitter)를 짝지어 정리하게 해 주세요."
      }
    ]
  },
  {
    "id": 42,
    "day": 21,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "Masks Around the World",
    "titleKo": "세계의 가면",
    "text": "For thousands of years, people have worn masks to celebrate, perform, and protect themselves. In different cultures, masks carry special meanings.\n\nIn Venice, Italy, during the carnival, people wear beautiful masks covered with gold and feathers. The tradition began centuries ago, when masks allowed people of different classes to enjoy the festival together without being judged by their names or wealth.\n\nIn Africa, many communities use masks in ceremonies to tell stories and honor their ancestors. Some masks represent animals like lions or birds, and dancers wear them to act out legends. Each mask is carefully made by hand, and some are passed down from parent to child.\n\nIn Japan, Noh theater actors wear calm, {{pale}} masks. A single mask can show different feelings depending on how the actor tilts his head. It is said that a good Noh mask never looks the same twice.\n\nToday, masks also have a practical side: doctors wear them during operations, and people wear them to protect themselves from germs. Whether for art, tradition, or health, masks show how creative humans can be.",
    "translation": "수천 년 동안 사람들은 축하하고 공연하고 스스로를 보호하기 위해 가면을 써 왔습니다. 서로 다른 문화에서 가면은 특별한 의미를 지닙니다.\n\n이탈리아 베네치아에서는 카니발 기간에 금과 깃털로 장식한 아름다운 가면을 씁니다. 이 전통은 수 세기 전에 시작되었는데, 당시 가면 덕분에 신분이 다른 사람들도 이름이나 재산으로 판단받지 않고 함께 축제를 즐길 수 있었습니다.\n\n아프리카에서는 많은 공동체가 의식에서 가면을 써서 이야기를 전하고 조상을 공경합니다. 어떤 가면은 사자나 새 같은 동물을 나타내고, 춤꾼들은 그것을 쓰고 옛 전설을 연기합니다. 가면은 하나하나 손으로 정성껏 만들며, 부모에서 자식으로 물려 내려가는 것도 있습니다.\n\n일본에서는 노 극 배우들이 차분하고 창백한 가면을 씁니다. 가면 하나가 배우가 고개를 기울이는 각도에 따라 다른 감정을 보여 줄 수 있습니다. 좋은 노 가면은 두 번 다시 같은 모습을 보여 주지 않는다고 합니다.\n\n오늘날 가면에는 실용적인 면도 있습니다. 의사들은 수술 중에 가면을 쓰고, 사람들은 세균으로부터 자신을 보호하기 위해 가면을 씁니다. 예술이든 전통이든 건강이든, 가면은 인간이 얼마나 창의적인지 보여 줍니다.",
    "vocab": [
      {
        "word": "mask",
        "pos": "명사",
        "meaning": "가면, 마스크",
        "tip": "제목과 글 전체의 중심어예요."
      },
      {
        "word": "carnival",
        "pos": "명사",
        "meaning": "카니발, 사육제",
        "tip": "베네치아의 유명한 축제 이름이에요."
      },
      {
        "word": "feather",
        "pos": "명사",
        "meaning": "깃털",
        "tip": "covered with gold and feathers는 '금과 깃털로 덮인'이에요."
      },
      {
        "word": "ceremony",
        "pos": "명사",
        "meaning": "의식, 행사",
        "tip": "use masks in ceremonies는 '의식에서 가면을 쓰다'예요."
      },
      {
        "word": "represent",
        "pos": "동사",
        "meaning": "나타내다, 대표하다",
        "tip": "represent animals like lions는 '사자 같은 동물을 나타내다'예요."
      },
      {
        "word": "legend",
        "pos": "명사",
        "meaning": "전설",
        "tip": "act out legends는 '전설을 연기하다'예요."
      },
      {
        "word": "pale",
        "pos": "형용사",
        "meaning": "창백한, (색이) 옅은",
        "tip": "calm, pale masks는 '차분하고 창백한 가면'이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "germ",
        "pos": "명사",
        "meaning": "세균, 병원균",
        "tip": "protect themselves from germs는 '세균으로부터 자신을 보호하다'예요."
      }
    ],
    "grammar": [
      {
        "point": "전치사 without + 동명사 수동형 (being + 과거분사)",
        "quote": "The tradition began centuries ago, when masks allowed people of different classes to enjoy the festival together without being judged by their names or wealth.",
        "explain": "without은 전치사라서 뒤에 동명사(being)가 왔고, 사람들이 '판단받는' 대상이므로 수동형 being judged를 썼습니다. '이름이나 재산으로 판단받지 않고'라는 뜻이에요.",
        "tip": "아이가 'without being judged'를 어렵게 느끼면, 'without(없이) + being judged(판단받는 것)'으로 나눠 보여 주세요. '판단하는 것은 사람들, 판단받는 것은 축제에 온 사람들'이라고 관계를 짚어 주면 좋아요."
      },
      {
        "point": "수동태 (is made by hand, are passed down)",
        "quote": "Each mask is carefully made by hand, and some are passed down from parent to child.",
        "explain": "is made는 '만들어진다', are passed down은 '물려 내려온다'라는 수동태입니다. 가면은 만드는 사람과 물려주는 사람이 따로 있으므로 '당하는' 쪽인 주어와 be + 과거분사를 씁니다. pass down은 '~에게 물려주다'예요.",
        "tip": "아이가 'by hand(손으로)'가 있어서 헷갈리면, by hand는 '손으로'라는 방법을 나타내는 말이고 수동태의 by(행동주)와 다르다고 알려 주세요. '가면은 사람이 손으로 만든다 → 만들어진다'로 바꿔 보게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "노 가면을 만드는 재료와 방법",
          "감염병을 예방하는 손 씻기 방법",
          "베네치아 카니발의 관광 명소",
          "세계 여러 문화에서 가면이 지닌 의미와 쓰임"
        ],
        "answer": 3,
        "explanation": "베네치아 카니발, 아프리카 의식, 일본 노 극, 그리고 오늘날 의료용 가면까지 다양한 문화 속 가면의 의미를 소개하고 있어요.",
        "evidence": "In different cultures, masks carry special meanings. ... In Venice ... In Africa ... In Japan ... Today, masks also have a practical side",
        "tip": "1·2·1번처럼 한 나라의 예만 다루는 선택지는 글 전체를 아우르지 못해요. 'In Venice / In Africa / In Japan / Today'가 나란히 나오는지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "베네치아 카니발에서는 가면 덕분에 신분이 다른 사람들도 함께 축제를 즐길 수 있었다.",
          "아프리카의 가면은 모두 기계로 대량 생산된다.",
          "일본 노 가면은 어떤 각도로 보아도 똑같은 표정만 보여 준다.",
          "오늘날 가면은 예술이나 전통으로만 쓰이고 의료에는 쓰이지 않는다."
        ],
        "answer": 0,
        "explanation": "둘째 문단에서 가면 덕분에 신분이 다른 사람들도 함께 축제를 즐길 수 있었다고 했어요. 아프리카 가면은 손으로 만들고, 노 가면은 각도에 따라 다른 감정을 보여 주며, 오늘날 의사들도 수술 중에 가면을 써요.",
        "evidence": "The tradition began centuries ago, when masks allowed people of different classes to enjoy the festival together",
        "tip": "2번은 'made by hand(손으로 만든)', 4번은 'doctors wear them during operations'와 대조해 찾게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 pale의 의미로 가장 적절한 것은?",
        "options": [
          "무거운",
          "창백한, (색이) 옅은",
          "반짝이는",
          "화려한"
        ],
        "answer": 1,
        "explanation": "노 극 배우들이 쓰는 가면은 차분하고 색이 옅은 '창백한' 가면이라는 뜻이에요.",
        "evidence": "In Japan, Noh theater actors wear calm, pale masks.",
        "tip": "앞의 'calm(차분한)'과 함께 분위기를 설명하는 말이에요. 반대 의미인 '화려한'은 베네치아 가면(gold and feathers)에 어울린다는 점을 비교하게 해 주세요."
      }
    ]
  },
  {
    "id": 43,
    "day": 22,
    "slot": 1,
    "topic": "역사",
    "level": "A2",
    "title": "The Sweet History of Chocolate",
    "titleKo": "초콜릿의 달콤한 역사",
    "text": "Chocolate is one of the world's favorite treats. But for most of its history, it was not a sweet candy—it was a bitter drink.\n\nThe story begins in ancient Central America, where the Maya and later the Aztecs made a drink from cacao seeds. They mixed crushed seeds with water, chili peppers, and spices, and drank it cold. The drink was bitter and foamy, and it was often used in religious ceremonies. Cacao seeds were so valuable that people even used them as money.\n\nIn the 16th century, Spanish explorers brought cacao to Europe. At first, Europeans did not like the bitter taste. Then someone had a clever idea: add sugar! Hot chocolate with sugar and milk became a favorite drink of rich people.\n\nIn 1847, a British company made the first solid chocolate bar. Later, Swiss chocolate makers added milk to create milk chocolate, and chocolate became {{available}} to everyone. Today, people around the world eat millions of tons of chocolate every year—but it all started with a bitter drink in Central America.",
    "translation": "초콜릿은 세계에서 가장 사랑받는 별식 중 하나입니다. 그러나 역사의 대부분 동안 초콜릿은 달콤한 사탕이 아니라 쓴 음료였습니다.\n\n그 이야기는 고대 중앙아메리카에서 시작됩니다. 그곳에서 마야와 나중의 아스테카는 카카오 씨로 음료를 만들었습니다. 그들은 으깬 씨에 물, 고추, 향신료를 섞어 차갑게 마셨습니다. 그 음료는 쓰고 거품이 있었으며, 종교 의식에 자주 쓰였습니다. 카카오 씨는 너무 값지서 사람들이 돈으로 쓰기까지 했습니다.\n\n16세기에는 스페인 탐험가들이 카카오를 유럽으로 가져왔습니다. 처음에 유럽인들은 쓴맛을 좋아하지 않았습니다. 그러다 누군가 기발한 생각을 떠올렸습니다. 설탕을 넣자! 설탕과 우유를 넣은 핫초코는 부유한 사람들이 즐기는 음료가 되었습니다.\n\n1847년에는 영국 회사가 최초의 고형 초콜릿 바를 만들었습니다. 나중에 스위스 초콜릿 제작자들이 우유를 넣어 밀크 초콜릿을 만들어 냈고, 초콜릿은 누구나 구할 수 있게 되었습니다. 오늘날 전 세계 사람들은 해마다 수백만 톤의 초콜릿을 먹습니다. 그러나 그 모든 것은 중앙아메리카의 쓴 음료에서 시작되었습니다.",
    "vocab": [
      {
        "word": "treat",
        "pos": "명사",
        "meaning": "별식, 맛있는 먹거리",
        "tip": "favorite treats는 '가장 좋아하는 먹거리'예요. 동사로 '대접하다'라는 뜻도 있어요."
      },
      {
        "word": "bitter",
        "pos": "형용사",
        "meaning": "쓴",
        "tip": "a bitter drink는 '쓴 음료'예요. 41번 지문에서도 나왔어요."
      },
      {
        "word": "cacao",
        "pos": "명사",
        "meaning": "카카오(초콜릿 원료 식물)",
        "tip": "cacao seeds는 '카카오 씨'예요. 초콜릿(chocolate)의 원료예요."
      },
      {
        "word": "crush",
        "pos": "동사",
        "meaning": "으깨다, 부수다",
        "tip": "crushed seeds는 '으깬 씨'예요. 과거분사로 명사를 꾸며요."
      },
      {
        "word": "foamy",
        "pos": "형용사",
        "meaning": "거품이 많은",
        "tip": "foam(거품) + y(형용사)예요."
      },
      {
        "word": "valuable",
        "pos": "형용사",
        "meaning": "값진, 귀중한",
        "tip": "so valuable that ~은 '너무 값져서 ~하다'예요. value(가치)에서 나왔어요."
      },
      {
        "word": "explorer",
        "pos": "명사",
        "meaning": "탐험가",
        "tip": "explore(탐험하다) + r(사람)이에요."
      },
      {
        "word": "available",
        "pos": "형용사",
        "meaning": "구할 수 있는, 이용 가능한",
        "tip": "became available to everyone은 '누구나 구할 수 있게 되었다'예요. 밑줄 친 단어 문제의 정답이에요."
      }
    ],
    "grammar": [
      {
        "point": "관계부사 where (장소 + where + 문장)",
        "quote": "The story begins in ancient Central America, where the Maya and later the Aztecs made a drink from cacao seeds.",
        "explain": "where는 앞의 장소(ancient Central America)를 받아 '그곳에서 마야와 아스테카가 음료를 만들었다'처럼 장소를 설명해 주는 관계부사입니다.",
        "tip": "아이가 where를 '어디'로만 읽으면, where를 'there'로 바꿔 'the Maya made a drink there'가 되는지 확인하게 해 주세요. 장소를 이어 주는 역할이라는 점을 짚어 주면 좋아요."
      },
      {
        "point": "so + 형용사 + that ~ (너무 ~해서 …하다)",
        "quote": "Cacao seeds were so valuable that people even used them as money.",
        "explain": "so와 that 사이에 valuable을 넣어 '카카오 씨가 너무 값져서 사람들이 그것을 돈으로까지 썼다'는 결과를 이어 줍니다. use A as B는 'A를 B로 쓰다'예요.",
        "tip": "아이가 'so that(~하도록)과 뭐가 달라요?'라고 물으면, so와 that 사이에 형용사·부사가 끼어 있으면 '너무 ~해서 …하다'라는 결과라고 알려 주세요. '값지다 → 그래서 돈으로 썼다'로 연결하게 해 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "우유 초콜릿을 만드는 공장 과정",
          "고대 마야의 종교 의식 순서",
          "초콜릿이 쓴 음료에서 달콤한 간식이 되기까지의 역사",
          "스페인 탐험가가 유럽으로 가져간 여러 작물"
        ],
        "answer": 2,
        "explanation": "카카오 음료로 시작된 초콜릿이 설탕·우유를 만나 오늘날의 달콤한 간식이 되기까지의 변화를 시간 순서로 설명하고 있어요.",
        "evidence": "for most of its history, it was not a sweet candy—it was a bitter drink. ... In the 16th century ... add sugar! ... In 1847, a British company made the first solid chocolate bar.",
        "tip": "'쓴 음료(bitter drink)'와 '달콤한 간식(sweet candy)'의 대조가 글 전체의 핵심이에요. 이 두 표현을 찾아 밑줄 치게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "카카오 씨는 값이 싸서 돈으로 쓰이지 않았다.",
          "유럽 사람들은 처음부터 쓴맛이 나는 초콜릿을 아주 좋아했다.",
          "최초의 고형 초콜릿 바는 1847년 스위스 회사가 만들었다.",
          "고대 마야와 아스테카는 카카오 씨로 쓴 음료를 만들어 마셨다."
        ],
        "answer": 3,
        "explanation": "둘째 문단에서 마야와 아스테카가 카카오 씨로 쓴 음료를 만들었다고 했어요. 카카오 씨는 돈으로 쓰일 만큼 값졌고, 유럽인들은 처음엔 쓴맛을 싫어했으며, 최초의 고형 초콜릿 바는 영국 회사가 만들었어요.",
        "evidence": "the Maya and later the Aztecs made a drink from cacao seeds. ... The drink was bitter and foamy",
        "tip": "3번은 'British(영국)'와 'Swiss(스위스)'를 바꾼 함정이에요. 나라 이름에 동그라미를 치며 읽게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 available의 의미로 가장 적절한 것은?",
        "options": [
          "구할 수 있는, 이용 가능한",
          "희귀한",
          "비싼",
          "위험한"
        ],
        "answer": 0,
        "explanation": "설탕과 우유를 넣은 핫초코가 부유한 사람들의 음료였다가, 밀크 초콜릿이 생기면서 '누구나 구할 수 있게' 되었다고 했으므로 '구할 수 있는'이 알맞아요.",
        "evidence": "chocolate became available to everyone.",
        "tip": "앞의 'rich people(부유한 사람들)'과 대비되는 'everyone(모두)'이 단서예요. '부자만 → 모두'로 넓어진 것과 연결해 주세요."
      }
    ]
  },
  {
    "id": 44,
    "day": 22,
    "slot": 2,
    "topic": "일상",
    "level": "A2",
    "title": "The Joy of Volunteering",
    "titleKo": "자원봉사의 기쁨",
    "text": "Have you ever spent a Saturday helping others without getting paid? Many people do this through volunteering, and they often say they get back more than they give.\n\nVolunteering can take many forms. Some people serve warm meals at a soup kitchen, while others read books to children at a library. In Korea, many teenagers volunteer at local centers to help older people learn how to use smartphones. Others pick up trash in parks or teach their skills to younger students.\n\nWhy do volunteers keep coming back? Scientists say that helping others makes us happier. When we do something kind, our brain releases a chemical called dopamine, which gives us a feeling of {{satisfaction}}. Volunteers also build friendships with people they might never have met otherwise.\n\nOf course, volunteering takes time, and finding the right activity can feel hard at first. Start with something small that you enjoy—one hour a week is enough. You might be surprised to find that your free time becomes more meaningful than before.",
    "translation": "돈을 받지 않고 남을 돕기 위해 토요일을 보내 본 적 있나요? 많은 사람이 자원봉사를 통해 이렇게 하며, 그들은 흔히 베푸는 것보다 돌려받는 것이 더 크다고 말합니다.\n\n자원봉사는 여러 형태로 할 수 있습니다. 어떤 사람들은 무료 급식소에서 따뜻한 식사를 대접하고, 어떤 사람들은 도서관에서 아이들에게 책을 읽어 줍니다. 한국에서는 많은 청소년이 지역 복지관에서 어르신들이 스마트폰 사용법을 배우도록 돕는 봉사를 합니다. 또 다른 사람들은 공원에서 쓰레기를 줍거나 자신의 기술을 어린 학생들에게 가르치기도 합니다.\n\n봉사자들은 왜 계속 다시 올까요? 과학자들은 남을 돕는 일이 우리를 더 행복하게 만든다고 말합니다. 착한 일을 하면 뇌에서 도파민이라는 화학 물질이 나오는데, 이것이 만족감을 느끼게 해 줍니다. 봉사자들은 또 다른 방식으로는 만나지 못했을 사람들과 우정을 쌓게 됩니다.\n\n물론 자원봉사는 시간이 들고, 처음에는 맞는 활동을 찾기가 어렵게 느껴질 수 있습니다. 좋아하는 작은 일부터 시작해 보세요. 일주일에 한 시간이면 충분합니다. 그러면 자유 시간이 전보다 더 의미 있게 변하는 것을 보고 놀랄지도 모릅니다.",
    "vocab": [
      {
        "word": "volunteer",
        "pos": "동사",
        "meaning": "자원봉사하다",
        "tip": "명사로 '자원봉사자'라는 뜻도 있어요. volunteer at local centers처럼 써요."
      },
      {
        "word": "soup kitchen",
        "pos": "숙어",
        "meaning": "무료 급식소",
        "tip": "어려운 사람들에게 무료로 음식을 제공하는 곳이에요."
      },
      {
        "word": "form",
        "pos": "명사",
        "meaning": "형태, 종류",
        "tip": "take many forms는 '여러 형태를 띠다'예요."
      },
      {
        "word": "skill",
        "pos": "명사",
        "meaning": "기술, 재능",
        "tip": "teach their skills는 '자신의 기술을 가르치다'예요."
      },
      {
        "word": "satisfaction",
        "pos": "명사",
        "meaning": "만족감, 뿌듯함",
        "tip": "a feeling of satisfaction은 '만족감'이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "friendship",
        "pos": "명사",
        "meaning": "우정, 친분",
        "tip": "friend(친구) + ship(관계)로 만들어진 단어예요."
      },
      {
        "word": "meaningful",
        "pos": "형용사",
        "meaning": "의미 있는",
        "tip": "more meaningful than before는 '전보다 더 의미 있는'이에요."
      },
      {
        "word": "local",
        "pos": "형용사",
        "meaning": "지역의, 동네의",
        "tip": "local centers는 '지역 복지관·센터'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 which의 계속적 용법 (, which gives ~)",
        "quote": "When we do something kind, our brain releases a chemical called dopamine, which gives us a feeling of satisfaction.",
        "explain": "콤마 뒤 which는 앞의 명사 dopamine을 받아 '그것(도파민)이 만족감을 준다'는 정보를 덧붙입니다. called dopamine은 '도파민이라고 불리는'이라는 뜻의 과거분사구예요.",
        "tip": "아이가 which가 가리키는 말을 못 찾으면, which를 dopamine으로 바꿔 'dopamine gives us a feeling of satisfaction'이 맞는지 확인하게 해 주세요. 콤마 뒤 which는 덧붙이는 설명이라는 점을 알려 주면 좋아요."
      },
      {
        "point": "목적격 관계대명사 생략 + might have met (~만났었을지도 모른다)",
        "quote": "Volunteers also build friendships with people they might never have met otherwise.",
        "explain": "people과 they 사이에는 목적격 관계대명사 that/whom이 숨어 있어 '다른 방식으로는 결코 만나지 못했을 사람들'이라는 뜻입니다. might have met은 '~했을지도 모른다'는 과거에 대한 추측이에요. otherwise는 '그렇지 않으면'입니다.",
        "tip": "아이가 'they might never have met'에서 they가 누구인지 물으면, 앞의 people이라고 알려 주세요. 'people (whom) they might never have met'으로 whom을 넣어 보면 주어(the volunteers)와 목적어(people)가 잘 보여요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "무료 급식소에서 음식을 요리하는 법",
          "자원봉사의 여러 형태와 봉사가 주는 기쁨·보람",
          "스마트폰 사용법을 가르치는 교재",
          "주말에 할 수 있는 아르바이트의 종류"
        ],
        "answer": 1,
        "explanation": "봉사의 여러 형태(2문단)와 봉사가 우리에게 만족감과 우정을 준다는 점(3문단), 작게 시작하는 방법(4문단)을 다루고 있어요.",
        "evidence": "Volunteering can take many forms. ... helping others makes us happier. ... one hour a week is enough.",
        "tip": "1번 '무료 급식소'는 예시 중 하나일 뿐이에요. 'volunteering'이 여러 문단에 반복되는지 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "봉사를 하면 뇌에서 도파민이 적게 나와 기분이 가라앉는다.",
          "봉사를 시작하려면 일주일에 10시간 이상 시간을 내야 한다.",
          "한국에서는 많은 청소년이 어르신들의 스마트폰 사용을 돕는 봉사를 한다.",
          "봉사는 돈을 받는 일과 똑같은 것이다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 한국의 많은 청소년이 지역 센터에서 어르신들이 스마트폰을 쓰도록 돕는다고 했어요. 봉사는 돈을 받지 않고, 도파민이 나와 만족감을 주며, 일주일에 한 시간이면 충분해요.",
        "evidence": "In Korea, many teenagers volunteer at local centers to help older people learn how to use smartphones.",
        "tip": "4번은 'without getting paid(돈을 받지 않고)'와 반대이고, 2번은 'one hour a week is enough'와 대조되는 함정이에요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 satisfaction의 의미로 가장 적절한 것은?",
        "options": [
          "피로감",
          "두려움",
          "경쟁심",
          "만족감, 뿌듯함"
        ],
        "answer": 3,
        "explanation": "도파민이라는 화학 물질이 '만족감'을 느끼게 해 준다고 했고, 앞에서 남을 돕는 일이 '우리를 더 행복하게 만든다'고 했으므로 '만족감'이 알맞아요.",
        "evidence": "a chemical called dopamine, which gives us a feeling of satisfaction.",
        "tip": "앞 문장의 'makes us happier(더 행복하게 만든다)'가 긍정적인 감정을 가리킨다는 단서예요. satisfy(만족시키다)와 함께 외워 두면 좋아요."
      }
    ]
  },
  {
    "id": 45,
    "day": 23,
    "slot": 1,
    "topic": "환경",
    "level": "B1",
    "title": "The Rise of Electric Cars",
    "titleKo": "전기 자동차의 시대",
    "text": "Have you noticed that more and more electric cars are appearing on the roads? Electric cars, or EVs, run on _____ instead of gasoline. They produce no exhaust, so they are cleaner for the air in our cities.\n\nOne of the reasons EVs are becoming popular is that they are cheaper to drive. Charging a battery costs less than buying gasoline for the same distance. They also need less maintenance because they have fewer moving parts than gasoline cars.\n\nOf course, electric cars have challenges too. They need a long time to charge, and charging stations are not everywhere yet. Also, making batteries requires rare minerals, and mining them can harm the environment. Building and recycling batteries is a big problem that scientists are trying to solve.\n\nIn the future, electric cars will get cheaper and more powerful. Some countries have announced plans to stop selling gasoline cars within the next twenty years. One thing is sure: our roads will keep getting quieter and cleaner. Whether that happens fast enough for our planet, however, depends on all of us.",
    "translation": "도로에서 전기 자동차가 점점 더 많이 보이는 것을 느껴 보았나요? 전기 자동차, 즉 EV는 휘발유 대신 배터리로 달립니다. 배기가스를 전혀 내뿜지 않으므로 도시의 공기에 더 깨끗합니다.\n\nEV가 인기를 얻는 이유 중 하나는 운전 비용이 더 적게 들기 때문입니다. 같은 거리를 갈 때 배터리를 충전하는 비용이 휘발유를 사는 것보다 적습니다. 또한 휘발유차보다 움직이는 부품이 적어서 정비도 덜 필요합니다.\n\n물론 전기차에도 과제가 있습니다. 충전하는 데 오랜 시간이 걸리고, 충전소가 아직 어디에나 있는 것은 아닙니다. 또한 배터리를 만들려면 희귀 광물이 필요한데, 그것을 채굴하면 환경을 해칠 수 있습니다. 배터리를 만들고 재활용하는 일은 과학자들이 해결하려고 노력하는 큰 문제입니다.\n\n앞으로 전기차는 더 저렴하고 더 강력해질 것입니다. 일부 국가는 앞으로 20년 안에 휘발유차 판매를 중단하겠다는 계획을 발표했습니다. 한 가지는 분명합니다. 우리의 도로는 계속 더 조용하고 더 깨끗해질 것입니다. 그러나 그것이 지구에 충분히 빠르게 일어날지는 우리 모두에게 달려 있습니다.",
    "vocab": [
      {
        "word": "electric",
        "pos": "형용사",
        "meaning": "전기의, 전기로 움직이는",
        "tip": "electric cars는 '전기 자동차'예요. electricity(전기)와 함께 외워요."
      },
      {
        "word": "battery",
        "pos": "명사",
        "meaning": "배터리, 전지",
        "tip": "run on batteries는 '배터리로 달리다'예요. 빈칸 문제의 정답 단어예요."
      },
      {
        "word": "gasoline",
        "pos": "명사",
        "meaning": "휘발유",
        "tip": "instead of gasoline은 '휘발유 대신'이에요. 영국에서는 petrol이라고 해요."
      },
      {
        "word": "exhaust",
        "pos": "명사",
        "meaning": "배기가스",
        "tip": "produce no exhaust는 '배기가스를 내뿜지 않는다'예요."
      },
      {
        "word": "maintenance",
        "pos": "명사",
        "meaning": "정비, 유지 관리",
        "tip": "need less maintenance는 '정비가 덜 필요하다'예요."
      },
      {
        "word": "mineral",
        "pos": "명사",
        "meaning": "광물",
        "tip": "rare minerals는 '희귀 광물'이에요."
      },
      {
        "word": "recycle",
        "pos": "동사",
        "meaning": "재활용하다",
        "tip": "recycling batteries는 '배터리를 재활용하는 것'이에요."
      },
      {
        "word": "depend on",
        "pos": "숙어",
        "meaning": "~에 달려 있다, 의존하다",
        "tip": "depends on all of us는 '우리 모두에게 달려 있다'예요."
      }
    ],
    "grammar": [
      {
        "point": "동명사 주어 (Charging a battery ~)",
        "quote": "Charging a battery costs less than buying gasoline for the same distance.",
        "explain": "Charging a battery는 '배터리를 충전하는 것'이라는 동명사 주어이고, 동사는 단수형 costs입니다. buying gasoline(휘발유를 사는 것)과 비교해 '더 적게 든다'는 뜻이에요.",
        "tip": "아이가 'Charging이 동사인가요?'라고 물으면, 문장의 진짜 동사는 costs이고 Charging a battery는 주어 덩어리라고 알려 주세요. '충전하는 것 ↔ 휘발유를 사는 것'에 밑줄을 그어 비교 구조를 보여 주면 좋아요."
      },
      {
        "point": "Whether + 주어 + 동사 (…인지 아닌지) + depends on ~",
        "quote": "Whether that happens fast enough for our planet, however, depends on all of us.",
        "explain": "whether는 '~인지 아닌지'라는 뜻으로 명사절을 이끌고, 이 명사절 전체가 문장의 주어입니다. 따라서 동사는 단수형 depends를 씁니다. '지구에 충분히 빨리 일어날지 아닌지는 → 우리 모두에게 달려 있다'는 뜻이에요.",
        "tip": "아이가 '주어가 뭐예요?'라고 물으면, 'Whether that happens ~ our planet' 전체를 괄호로 묶어 주세요. however는 '그러나'라는 뜻으로 문장 사이에 끼어 들어갔을 뿐이라고 설명해 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "전기차의 장점과 과제, 그리고 앞으로의 전망",
          "배터리 광물을 캐는 구체적인 작업 방법",
          "도로에서 발생하는 소음의 원인",
          "휘발유 자동차를 오래 타는 관리법"
        ],
        "answer": 0,
        "explanation": "전기차의 장점(1~2문단), 충전·광물 채굴 같은 과제(3문단), 그리고 미래 전망과 우리의 역할(4문단)을 다루고 있어요.",
        "evidence": "One of the reasons EVs are becoming popular is that they are cheaper to drive. ... Of course, electric cars have challenges too. ... In the future, electric cars will get cheaper and more powerful.",
        "tip": "'Of course, ~ too'는 앞 내용(장점)에 반대되는 '과제'를 꺼내는 신호예요. 장점과 단점을 양쪽으로 나눠 정리하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "전기차 배터리 생산은 환경에 전혀 영향을 주지 않는다.",
          "전기차는 같은 거리를 갈 때 휘발유차보다 충전 비용이 적게 든다.",
          "전기차는 움직이는 부품이 더 많아 정비가 자주 필요하다.",
          "전기차는 배기가스를 많이 내뿜어 도시 공기를 더럽힌다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 같은 거리를 갈 때 배터리 충전 비용이 휘발유를 사는 것보다 적다고 했어요. 전기차는 부품이 적어 정비가 덜 필요하고, 배기가스가 없으며, 광물 채굴이 환경을 해칠 수 있어요.",
        "evidence": "Charging a battery costs less than buying gasoline for the same distance.",
        "tip": "3번은 'fewer moving parts(더 적은 부품)'를 '더 많다'로 바꾼 함정이에요. fewer/less 같은 비교 표현을 확인하게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "water",
          "wood",
          "batteries",
          "coal"
        ],
        "answer": 2,
        "explanation": "전기차는 휘발유 대신 배터리(batteries)로 달리는 차예요. 바로 뒤 문단에도 '충전하는 데 시간이 걸린다'는 말이 나와요.",
        "evidence": "Electric cars, or EVs, run on _____ instead of gasoline. ... They need a long time to charge",
        "tip": "아이가 '전기차니까 전기(electricity)'를 고르고 싶어 하면, 빈칸 뒤 'run on ~(…로 달리다)'에는 구체적인 물건이 와야 자연스럽고, 뒤 문단의 '충전(charge)'이 힌트라고 알려 주세요."
      }
    ]
  },
  {
    "id": 46,
    "day": 23,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "A2",
    "title": "Grandfather's Garden",
    "titleKo": "할아버지의 정원",
    "text": "When I was young, my grandfather had the most beautiful garden in our village. Every morning before sunrise, he watered his tomatoes, peppers, and rows of corn. He said the plants could feel his footsteps and would grow better if he visited them every day.\n\nI used to {{roll my eyes}} and think he was just being funny. I preferred playing games on my tablet. When he asked me to help him pull weeds, I always said I was busy.\n\nLast spring, my grandfather hurt his back and could not bend down. So I went to his house and picked up the old green watering can. At first, the work was slow and boring. But after a few days, I began to notice things: a tiny green sprout pushing out of the soil, a ladybug resting on a leaf, the sweet smell of tomato leaves.\n\nMy grandfather smiled as he watched me from his chair. 'See?' he said. 'They know you now.' This time, I did not roll my eyes. I finally understood what he meant.",
    "translation": "내가 어렸을 때, 할아버지는 우리 마을에서 가장 아름다운 정원을 가지고 계셨다. 매일 해 뜨기 전 아침마다 할아버지는 토마토, 고추, 줄지어 심은 옥수수에 물을 주셨다. 그는 식물이 자기 발소리를 느낄 수 있고, 매일 찾아가면 더 잘 자란다고 말씀하셨다.\n\n나는 그때마다 못마땅해하며 눈을 굴리고는, 할아버지가 그냥 농담하는 거라고 생각했다. 나는 태블릿으로 게임하는 것을 더 좋아했다. 할아버지가 잡초를 뽑는 일을 도와 달라고 하시면, 나는 늘 바쁘다고 말했다.\n\n지난봄, 할아버지가 허리를 다치셔서 몸을 굽히지 못하게 되셨다. 그래서 나는 할아버지 댁에 가서 낡은 초록색 물조리개를 들었다. 처음에는 그 일이 느리고 지루했다. 그러나 며칠이 지나면서 작은 것들이 눈에 들어오기 시작했다. 흙을 밀고 나오는 작은 초록 새싹, 잎 위에 쉬고 있는 무당벌레, 토마토 잎에서 나는 달콤한 냄새였다.\n\n할아버지는 의자에 앉아 나를 보며 미소 지으셨다. \"그렇지?\" 할아버지가 말씀하셨다. \"이제 너를 알아보는구나.\" 이번에는 나도 눈을 굴리지 않았다. 나는 마침내 할아버지의 말씀이 무슨 뜻이었는지 이해했다.",
    "vocab": [
      {
        "word": "sunrise",
        "pos": "명사",
        "meaning": "일출, 해 뜰 무렵",
        "tip": "before sunrise는 '해 뜨기 전'이에요. sunset(일몰)의 반대말이에요."
      },
      {
        "word": "row",
        "pos": "명사",
        "meaning": "줄, 열",
        "tip": "rows of corn은 '줄지어 심은 옥수수'예요."
      },
      {
        "word": "footsteps",
        "pos": "명사",
        "meaning": "발소리, 발걸음",
        "tip": "feet(발) + steps(걸음)로 만들어진 단어예요."
      },
      {
        "word": "roll one's eyes",
        "pos": "숙어",
        "meaning": "(못마땅해하며) 눈을 굴리다",
        "tip": "어이없거나 못마땅할 때 하는 표정이에요. 밑줄 친 표현 문제의 정답이에요."
      },
      {
        "word": "weed",
        "pos": "명사",
        "meaning": "잡초",
        "tip": "pull weeds는 '잡초를 뽑다'예요."
      },
      {
        "word": "bend down",
        "pos": "숙어",
        "meaning": "몸을 굽히다",
        "tip": "could not bend down은 '몸을 굽히지 못했다'예요."
      },
      {
        "word": "sprout",
        "pos": "명사",
        "meaning": "새싹, 어린싹",
        "tip": "pushing out of the soil은 '흙을 밀고 나오는'이에요."
      },
      {
        "word": "ladybug",
        "pos": "명사",
        "meaning": "무당벌레",
        "tip": "등에 점무늬가 있는 작은 빨간 벌레예요."
      }
    ],
    "grammar": [
      {
        "point": "used to + 동사원형 (예전에는 ~하곤 했다)",
        "quote": "I used to roll my eyes and think he was just being funny.",
        "explain": "used to 뒤에 동사원형이 오면 '지금은 하지 않지만 예전에는 ~하곤 했다'는 뜻입니다. 여기서는 어릴 때 눈을 굴리던 옛 버릇을 말해요.",
        "tip": "아이가 'used to'를 '~에 사용되다'로 해석하면 문장이 이상해져요. 뒤에 동사원형이 오면 '예전에는 ~하곤 했다'는 과거 습관이라고 알려 주세요. 마지막 문장 'This time, I did not roll my eyes'와 대조해 보여 주면 좋아요."
      },
      {
        "point": "간접의문문? 명사절 what (what he meant: 그가 의미한 것)",
        "quote": "This time, I did not roll my eyes. I finally understood what he meant.",
        "explain": "what he meant는 '그가 의미한 것'이라는 명사절로 understood의 목적어 역할을 합니다. what은 앞에 명사 없이 '~하는 것'이라는 뜻으로 쓰여요.",
        "tip": "아이가 'meant의 목적어가 없어요'라고 느끼면, what이 meant의 목적어 역할을 겸한다고 알려 주세요. '할아버지가 말한 것(what he meant)을 드디어 이해했다'로 묶어 읽게 하면 좋아요."
      },
      {
        "point": "if 조건문 + would (~라면 …할 것이다)",
        "quote": "He said the plants could feel his footsteps and would grow better if he visited them every day.",
        "explain": "if는 '만약 ~라면'이라는 조건이고, 그 결과로 would grow better가 왔습니다. 할아버지가 하신 말을 간접화법으로 전하고 있어 could, would를 썼어요.",
        "tip": "아이가 'if절에 visits가 아니라 visited인 이유'를 묻는다면, 할아버지가 '매일 찾아가면'이라는 습관적 가정을 과거 시점에서 말씀하신 것이라고 설명해 주세요. '조건(if) → 결과(would)'로 표시하게 해 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "토마토와 고추를 잘 기르는 과학적인 방법",
          "태블릿 게임의 종류와 규칙",
          "마을에서 열리는 채소 축제",
          "할아버지의 정원을 돌보며 그 마음을 이해하게 된 이야기"
        ],
        "answer": 3,
        "explanation": "어릴 때는 할아버지의 정원 일을 귀찮아하던 글쓴이가, 할아버지 대신 정원을 돌보며 식물의 매력을 느끼고 할아버지의 말씀을 이해하게 된 이야기예요.",
        "evidence": "I finally understood what he meant.",
        "tip": "1번은 정원을 가꾸는 방법이 자세히 나올 것 같지만 글에 없어요. 마지막 문장이 글의 결론이라는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "할아버지는 해가 뜨기 전 아침마다 정원에 물을 주셨다.",
          "할아버지는 허리를 다치신 뒤에도 매일 새벽에 정원에 나가셨다.",
          "글쓴이는 며칠이 지나도 정원 일이 지루하기만 했다.",
          "글쓴이는 어릴 때 할아버지의 정원 일을 돕는 것을 좋아했다."
        ],
        "answer": 0,
        "explanation": "첫 문단에서 해 뜨기 전 아침마다 토마토, 고추, 옥수수에 물을 주셨다고 했어요. 글쓴이는 어릴 때 게임을 더 좋아해 바쁘다고 했고, 할아버지는 허리를 다쳐 굽히지 못하셨으며, 며칠 뒤 글쓴이는 새싹·무당벌레 같은 것들을 알아차리기 시작했어요.",
        "evidence": "Every morning before sunrise, he watered his tomatoes, peppers, and rows of corn.",
        "tip": "4번은 'I preferred playing games on my tablet'과 'I always said I was busy'를 확인하면 틀렸음을 알 수 있어요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 roll my eyes의 의미로 가장 적절한 것은?",
        "options": [
          "놀라서 깜짝 뛰다",
          "못마땅해하며 눈을 굴리다",
          "눈을 감고 잠들다",
          "눈물을 흘리다"
        ],
        "answer": 1,
        "explanation": "할아버지의 말씀을 '그냥 농담'이라고 생각하며 못마땅해하는 표정을 짓던 모습이에요. 마지막에는 '이번에는 눈을 굴리지 않았다'고 해요.",
        "evidence": "I used to roll my eyes and think he was just being funny. ... This time, I did not roll my eyes.",
        "tip": "글 마지막에 같은 표현이 다시 나와요. '이번에는 눈을 굴리지 않았다 = 이제는 할아버지 말씀을 믿고 이해했다'는 흐름을 연결해 주세요."
      }
    ]
  },
  {
    "id": 47,
    "day": 24,
    "slot": 1,
    "topic": "기술",
    "level": "B1",
    "title": "Artificial Intelligence in Daily Life",
    "titleKo": "일상 속 인공지능",
    "text": "Artificial intelligence, or AI, is no longer just science fiction. It is already part of our daily lives, often in ways we do not notice.\n\nWhen you watch a video app, AI studies what you like and recommends new videos. When you take a photo, your phone makes your face brighter. When you type a message, AI suggests the next word. Voice assistants like Siri use AI to understand our questions.\n\nAI is also helping doctors and scientists. It can find tiny signs of disease in medical images faster than humans. Scientists use AI to predict weather and design new medicines. In factories, robots can spot problems before a machine breaks down.\n\nHowever, AI has risks. It can make unfair decisions if the data it learns from is {{biased}}. It can also create fake photos and voices that look real. Some people worry that AI will take away jobs.\n\nAI is a powerful tool, but it is still made by people. Learning how it works will help us use it wisely.",
    "translation": "인공지능, 즉 AI는 더 이상 공상과학 소설 속 이야기만이 아닙니다. AI는 이미 우리 일상의 일부이며, 우리가 눈치채지 못하는 방식으로 쓰이기도 합니다.\n\n동영상 앱을 볼 때 AI는 당신이 좋아하는 것을 분석해 새 영상을 추천합니다. 사진을 찍을 때 휴대폰은 얼굴을 더 밝게 만들어 줍니다. 메시지를 입력할 때 AI는 다음에 올 단어를 제안합니다. 시리 같은 음성 비서는 AI로 우리의 질문을 이해합니다.\n\nAI는 의사와 과학자들도 돕고 있습니다. AI는 의료 영상에서 질병의 아주 작은 징후를 사람보다 빠르게 찾아낼 수 있습니다. 과학자들은 AI로 날씨를 예측하고 새로운 약을 설계합니다. 공장에서는 로봇이 기계가 고장 나기 전에 문제를 발견할 수 있습니다.\n\n그러나 AI에는 위험도 있습니다. AI가 학습하는 데이터가 한쪽으로 치우쳐 있으면 불공정한 결정을 내릴 수 있습니다. 실제처럼 보이는 가짜 사진과 목소리를 만들어 낼 수도 있습니다. 어떤 사람들은 AI가 일자리를 빼앗을까 봐 걱정합니다.\n\nAI는 강력한 도구이지만, 여전히 사람이 만든 도구입니다. AI가 어떻게 작동하는지 배우는 것이 우리가 그것을 현명하게 사용하도록 도와줄 것입니다.",
    "vocab": [
      {
        "word": "artificial intelligence",
        "pos": "명사",
        "meaning": "인공지능",
        "tip": "줄여서 AI라고 해요. artificial(인공의) + intelligence(지능)예요."
      },
      {
        "word": "recommend",
        "pos": "동사",
        "meaning": "추천하다",
        "tip": "recommends new videos는 '새 영상을 추천한다'예요."
      },
      {
        "word": "assistant",
        "pos": "명사",
        "meaning": "보조자, 비서",
        "tip": "Voice assistants는 '음성 비서'예요. 시리(Siri)가 대표적이에요."
      },
      {
        "word": "disease",
        "pos": "명사",
        "meaning": "질병",
        "tip": "signs of disease는 '질병의 징후'예요."
      },
      {
        "word": "predict",
        "pos": "동사",
        "meaning": "예측하다",
        "tip": "predict weather는 '날씨를 예측하다'예요."
      },
      {
        "word": "spot",
        "pos": "동사",
        "meaning": "발견하다, 알아채다",
        "tip": "spot problems는 '문제를 발견하다'예요. 명사로는 '점, 장소'예요."
      },
      {
        "word": "biased",
        "pos": "형용사",
        "meaning": "한쪽으로 치우친, 편향된",
        "tip": "biased data는 '치우친 데이터'예요. bias(편견)와 함께 외워요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "wisely",
        "pos": "부사",
        "meaning": "현명하게",
        "tip": "use it wisely는 '그것을 현명하게 사용하다'예요. wise(현명한)의 부사형이에요."
      }
    ],
    "grammar": [
      {
        "point": "if 조건문 + 목적격 관계대명사 생략 (the data (that) it learns from)",
        "quote": "It can make unfair decisions if the data it learns from is biased.",
        "explain": "if는 '만약 ~라면'이라는 조건을 이끌고, the data와 it 사이에는 목적격 관계대명사 that/which가 숨어 있어 'AI가 배우는 데이터'라는 뜻입니다. 조건의 주어는 the data라서 동사가 단수형 is예요.",
        "tip": "아이가 'the data it learns from'을 못 묶으면, 'the data (that) it learns from'으로 that을 넣게 해 주세요. 'AI가 데이터를 배운다'와 '그 데이터가 치우쳐 있으면'을 나눠 보여 주면 좋아요."
      },
      {
        "point": "동명사 주어 (Learning how it works ~)",
        "quote": "Learning how it works will help us use it wisely.",
        "explain": "Learning how it works는 '그것이 어떻게 작동하는지 배우는 일'이라는 동명사 주어이고, 동사는 will help입니다. how it works는 '간접의문문'(의문사 + 주어 + 동사)으로 Learning의 목적어 역할을 해요.",
        "tip": "아이가 'how it works에서 왜 it works 순서인가요?'라고 물으면, 다른 문장 속에 들어간 간접의문문은 '의문사 + 주어 + 동사' 순서라고 알려 주세요. 'How does it work?'와 비교해 보여 주면 이해가 쉬워요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "공장 기계를 고치는 기술자들의 하루",
          "공상과학 소설을 쓰는 방법",
          "일상과 과학·의료에서 쓰이는 AI의 역할과 한계, 그리고 현명한 사용법",
          "스마트폰으로 사진을 잘 찍는 방법"
        ],
        "answer": 2,
        "explanation": "일상 속 AI(2문단), 의료·과학·공장에서의 활용(3문단), 위험과 한계(4문단), 그리고 현명하게 쓰는 태도(5문단)를 다루고 있어요.",
        "evidence": "It is already part of our daily lives ... AI is also helping doctors and scientists. ... However, AI has risks. ... Learning how it works will help us use it wisely.",
        "tip": "However가 나오는 문단이 '위험·한계'라는 점을 표시하게 해 주세요. 장점과 단점이 모두 들어간 선택지가 정답이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "AI는 치우친 데이터를 배우면 항상 공정한 결정을 내린다.",
          "AI가 만든 가짜 사진과 목소리는 진짜와 구별하기 쉽다.",
          "AI는 아직 일상에서 전혀 쓰이지 않고 있다.",
          "AI는 의료 영상에서 인간보다 빠르게 질병의 작은 징후를 찾아낼 수 있다."
        ],
        "answer": 3,
        "explanation": "셋째 문단에서 AI가 의료 영상에서 질병의 작은 징후를 사람보다 빠르게 찾아낼 수 있다고 했어요. 치우친 데이터를 배우면 불공정한 결정을 내릴 수 있고, 가짜 사진·목소리는 진짜처럼 보이며, AI는 이미 일상 곳곳에 쓰여요.",
        "evidence": "It can find tiny signs of disease in medical images faster than humans.",
        "tip": "1번의 '항상 공정한'은 본문의 'unfair decisions(불공정한 결정)'와 반대예요. 3번은 'already part of our daily lives'와 모순돼요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 biased의 의미로 가장 적절한 것은?",
        "options": [
          "한쪽으로 치우친, 편향된",
          "새로운",
          "정확한",
          "충분한"
        ],
        "answer": 0,
        "explanation": "데이터가 '한쪽으로 치우쳐' 있으면 AI가 불공정한 결정을 내릴 수 있다고 했으므로 '편향된'이 알맞아요.",
        "evidence": "It can make unfair decisions if the data it learns from is biased.",
        "tip": "앞의 'unfair decisions(불공정한 결정)'가 결과로 이어지므로 부정적인 성질의 단어를 골라야 한다고 알려 주세요. balance(균형)의 반대 이미지로 기억하게 해 주세요."
      }
    ]
  },
  {
    "id": 48,
    "day": 24,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "Music Festivals Around the World",
    "titleKo": "세계의 음악 축제",
    "text": "Music has always brought people together. Every year, millions of fans travel to fields, beaches, and city squares to hear their favorite bands play live.\n\nSome festivals are famous for their size. In the United States, Coachella attracts more than 100,000 people each day. In England, Glastonbury has been running since 1970 and is known for its muddy fields.\n\nOther festivals celebrate a single kind of music or a local culture. In Mali, the Festival on the Niger brings together musicians from across West Africa. In Spain, people dance in the streets at flamenco festivals. Korea's summer festivals feature K-pop groups on outdoor stages.\n\nWhy do people love festivals so much? Hearing music live feels different from listening to a recording. Thousands of voices singing together create a special energy. Festivals also let people {{escape}} from daily life for a few days and meet friends who share the same passion.\n\nOf course, festivals can be noisy and crowded. But for many fans, nothing beats singing under the open sky with thousands of strangers who love the same song.",
    "translation": "음악은 언제나 사람들을 하나로 모아 왔습니다. 해마다 수백만 명의 팬들이 좋아하는 밴드의 라이브 공연을 듣기 위해 들판과 해변, 도시 광장으로 떠납니다.\n\n어떤 축제는 규모로 유명합니다. 미국에서는 코첼라가 하루에 10만 명이 넘는 사람을 끌어들입니다. 영국의 글래스턴베리는 1970년부터 이어져 오며 진흙투성이 들판으로 유명합니다.\n\n다른 축제들은 한 가지 음악 장르나 지역 문화를 기념합니다. 말리에서는 니제르 강 축제가 서아프리카 전역의 음악가들을 모읍니다. 스페인에서는 플라멩코 축제 기간에 사람들이 거리에서 춤을 춥니다. 한국의 여름 축제들은 거대한 야외 무대에서 K-pop 그룹들의 공연을 선보입니다.\n\n사람들은 왜 축제를 그렇게 좋아할까요? 라이브 음악을 듣는 것은 녹음된 음악을 듣는 것과 다르게 느껴집니다. 수천 명이 함께 노래하면 특별한 에너지가 생깁니다. 축제는 또 사람들이 며칠 동안 일상에서 벗어나 같은 열정을 가진 친구들을 만나게 해 줍니다.\n\n물론 축제는 시끄럽고 붐빌 수 있습니다. 그러나 많은 팬에게는 같은 노래를 사랑하는 수천 명의 낯선 사람들과 함께 열린 하늘 아래에서 노래하는 느낌을 이길 수는 없습니다.",
    "vocab": [
      {
        "word": "festival",
        "pos": "명사",
        "meaning": "축제, 음악제",
        "tip": "글 전체의 중심어예요. music festival은 '음악 축제'예요."
      },
      {
        "word": "live",
        "pos": "형용사",
        "meaning": "생방송의, 라이브 공연의",
        "tip": "발음은 /laɪv/예요. hear bands play live는 '밴드의 라이브 공연을 듣다'예요."
      },
      {
        "word": "muddy",
        "pos": "형용사",
        "meaning": "진흙투성이의",
        "tip": "mud(진흙) + y(형용사)예요."
      },
      {
        "word": "stage",
        "pos": "명사",
        "meaning": "무대",
        "tip": "on huge outdoor stages는 '거대한 야외 무대에서'예요."
      },
      {
        "word": "escape",
        "pos": "동사",
        "meaning": "벗어나다, 탈출하다",
        "tip": "escape from daily life는 '일상에서 벗어나다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "passion",
        "pos": "명사",
        "meaning": "열정, 애정",
        "tip": "share the same passion은 '같은 열정을 나누다'예요."
      },
      {
        "word": "crowded",
        "pos": "형용사",
        "meaning": "붐비는, 사람이 많은",
        "tip": "noisy and crowded는 '시끄럽고 붐비는'이에요."
      },
      {
        "word": "stranger",
        "pos": "명사",
        "meaning": "낯선 사람",
        "tip": "thousands of strangers는 '수천 명의 낯선 사람들'이에요. 14번 지문에도 나왔어요."
      }
    ],
    "grammar": [
      {
        "point": "현재완료 진행 (has been + -ing + since ~)",
        "quote": "In England, Glastonbury has been running since 1970 and is known for its muddy fields.",
        "explain": "has been running은 과거(1970년)부터 지금까지 계속되고 있는 것을 나타내는 현재완료 진행형입니다. '1970년부터 지금까지 계속 열리고 있다'는 뜻이에요. is known for ~는 '~로 유명하다'예요.",
        "tip": "아이가 'running이 왜 쓰였나요?'라고 물으면, 축제가 지금도 계속 열리고 있는 중이라서 진행형 -ing를 썼다고 알려 주세요. since + 시작 시점(1970)과 함께 묶어 읽게 하면 좋아요."
      },
      {
        "point": "관계대명사 who (사람 + who + 동사)",
        "quote": "Festivals also let people escape from daily life for a few days and meet friends who share the same passion.",
        "explain": "who는 앞의 friends를 꾸며 '같은 열정을 나누는 친구들'이라는 뜻을 더합니다. let + people + escape/meet는 '사람들이 ~하도록 하게 하다'라는 사역동사 구조예요.",
        "tip": "아이가 who 뒤의 share 앞에 주어가 없다고 느끼면, who = friends로 바꿔 'friends share the same passion'이 되는지 확인하게 해 주세요. who가 share의 주어 역할을 한다고 알려 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "코첼라와 글래스턴베리 티켓을 구하는 방법",
          "세계 여러 음악 축제의 특징과 사람들이 축제를 사랑하는 이유",
          "서아프리카 음악의 역사와 악기",
          "축제가 끝난 뒤 장소를 청소하는 방법"
        ],
        "answer": 1,
        "explanation": "규모가 큰 축제와 지역 문화 축제 소개(2~3문단), 그리고 라이브 음악·에너지·열정 공유 때문에 축제를 사랑한다는 점(4~5문단)을 다루고 있어요.",
        "evidence": "Some festivals are famous for their size. ... Other festivals celebrate a single kind of music or a local culture. ... Why do people love festivals so much?",
        "tip": "2번 '서아프리카'는 예시 중 하나일 뿐이에요. '왜 좋아하는가(Why do people love ~)' 질문 뒤의 답이 결론이라는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "한국의 여름 축제에서는 클래식 연주만 들을 수 있다.",
          "축제에서는 녹음된 음악만 들을 수 있다.",
          "영국의 글래스턴베리는 1970년부터 이어져 온 축제다.",
          "코첼라는 하루에 1만 명 정도만 찾는 작은 축제다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 글래스턴베리가 1970년부터 이어져 왔다고 했어요. 코첼라는 하루 10만 명 넘게 찾고, 한국의 여름 축제에서는 K-pop 그룹이 공연하며, 축제에서는 라이브 음악을 들어요.",
        "evidence": "In England, Glastonbury has been running since 1970 and is known for its muddy fields.",
        "tip": "4번의 '1만 명'은 본문의 '100,000(10만 명)'과 다른 수예요. 숫자를 정확히 읽고 동그라미 치게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 escape의 의미로 가장 적절한 것은?",
        "options": [
          "기록하다",
          "참여하다",
          "준비하다",
          "벗어나다, 탈출하다"
        ],
        "answer": 3,
        "explanation": "'일상에서 벗어나' 며칠 동안 축제를 즐긴다는 뜻이므로 '벗어나다'가 알맞아요. escape from ~은 '~로부터 벗어나다'예요.",
        "evidence": "Festivals also let people escape from daily life for a few days and meet friends who share the same passion.",
        "tip": "뒤의 'from daily life(일상으로부터)'와 'for a few days(며칠 동안)'가 단서예요. 축제장에서 일상의 걱정을 잠시 잊는 그림을 떠올리게 해 주세요."
      }
    ]
  },
  {
    "id": 49,
    "day": 25,
    "slot": 1,
    "topic": "과학",
    "level": "A2",
    "title": "Why Do We Sneeze?",
    "titleKo": "우리는 왜 재채기를 할까?",
    "text": "Here comes a sneeze: your nose tickles, your eyes close, and suddenly you blast air out at high speed. A sneeze can shoot out droplets at nearly 160 kilometers per hour! But why does our body do this?\n\nA sneeze is a powerful {{reflex}}. Its main job is to clear the nose. When tiny particles like dust, pollen, or germs touch the inside of your nose, special nerves send a message to the brain. The brain decides that something dangerous is there and immediately tells your lungs to push it out. That is the sneeze.\n\nPeople sneeze for many reasons. Colds and allergies are the most common causes. Some people sneeze when they step into bright sunlight, and others sneeze when their stomach is too full. Even thinking about sneezing can make some people sneeze!\n\nSneezes spread germs far and fast. That is why doctors say you should always cover your mouth and nose with a tissue or your elbow—not your hand—when you sneeze. It is a small habit, but it protects the people around you.",
    "translation": "재채기가 나오려 합니다. 코가 간질간질하고, 눈이 감기고, 갑자기 공기를 빠른 속도로 뿜어냅니다. 재채기는 거의 시속 160킬로미터의 속도로 물방울을 내뿜을 수 있습니다! 그런데 우리 몸은 왜 이렇게 할까요?\n\n재채기는 강력한 반사 작용입니다. 그것의 주된 임무는 코를 깨끗하게 하는 것입니다. 먼지, 꽃가루, 세균 같은 작은 입자들이 코 안쪽에 닿으면 특별한 신경이 뇌로 신호를 보냅니다. 뇌는 무언가 위험한 것이 있다고 판단하고, 즉시 폐에 그것을 밀어내라고 지시합니다. 그것이 재채기입니다.\n\n사람들은 여러 가지 이유로 재채기를 합니다. 감기와 알레르기가 가장 흔한 원인입니다. 어떤 사람들은 밝은 햇빛 속으로 들어서면 재채기를 하고, 또 다른 사람들은 배가 너무 부르면 재채기를 합니다. 재채기를 생각하는 것만으로도 재채기가 나는 사람도 있습니다!\n\n재채기는 세균을 멀리, 그리고 빠르게 퍼뜨립니다. 그래서 의사들은 재채기를 할 때 손이 아니라 휴지나 팔꿈치로 입과 코를 가리라고 말합니다. 작은 습관이지만, 주변 사람들을 보호해 줍니다.",
    "vocab": [
      {
        "word": "sneeze",
        "pos": "동사",
        "meaning": "재채기하다",
        "tip": "명사로 '재채기'라는 뜻도 있어요. 제목과 글의 중심어예요."
      },
      {
        "word": "tickle",
        "pos": "동사",
        "meaning": "간질거리다, 간질이다",
        "tip": "your nose tickles는 '코가 간질거린다'예요."
      },
      {
        "word": "blast",
        "pos": "동사",
        "meaning": "세차게 뿜다, 내뿜다",
        "tip": "blast air out은 '공기를 세차게 뿜어내다'예요."
      },
      {
        "word": "reflex",
        "pos": "명사",
        "meaning": "반사 작용",
        "tip": "몸이 저절로 반응하는 작용이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "pollen",
        "pos": "명사",
        "meaning": "꽃가루",
        "tip": "재채기를 일으키는 대표적인 작은 입자예요. 3번 지문에도 나왔어요."
      },
      {
        "word": "allergy",
        "pos": "명사",
        "meaning": "알레르기",
        "tip": "꽃가루 등에 몸이 과민 반응하는 것이에요."
      },
      {
        "word": "tissue",
        "pos": "명사",
        "meaning": "휴지, 화장지",
        "tip": "a tissue or your elbow는 '휴지나 팔꿈치'예요."
      },
      {
        "word": "elbow",
        "pos": "명사",
        "meaning": "팔꿈치",
        "tip": "재채기를 가릴 때 손 대신 쓰는 부위예요."
      }
    ],
    "grammar": [
      {
        "point": "tell + 목적어 + to부정사 (~에게 …하라고 말하다)",
        "quote": "The brain decides that something dangerous is there and immediately tells your lungs to push it out.",
        "explain": "tell + 목적어 + to부정사는 '~에게 …하라고 말하다, 지시하다'라는 뜻입니다. '뇌가 폐에게 그것을 밀어내라고 지시한다'는 뜻이에요. something dangerous처럼 형용사는 명사 뒤에서 꾸며요.",
        "tip": "아이가 'to push가 왜 있나요?'라고 물으면, tell 뒤에 '누구에게(lungs)'와 '무엇을 하라고(to push)'가 함께 온다고 알려 주세요. '뇌(명령) → 폐(밀어내기)'로 역할을 나눠 보여 주면 좋아요."
      },
      {
        "point": "조동사 should (충고: ~해야 한다)",
        "quote": "That is why doctors say you should always cover your mouth and nose with a tissue or your elbow—not your hand—when you sneeze.",
        "explain": "should는 '~하는 것이 좋다, ~해야 한다'라는 충고를 나타냅니다. That is why는 '그것이 ~한 이유이다'라는 뜻이에요. with a tissue or your elbow는 '무엇으로 가리는지'를 나타내요.",
        "tip": "아이가 must와 should의 차이를 묻는다면, must는 '반드시 해야 하는 의무', should는 '~하는 게 좋다는 충고'라고 알려 주세요. 의사가 권하는 말이니 should가 자연스러워요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "재채기가 나는 원리와 재채기로 병균이 퍼지는 것을 막는 방법",
          "감기와 알레르기를 치료하는 약의 종류",
          "재채기 속도를 재는 실험 방법",
          "코 안쪽 신경의 구조와 이름"
        ],
        "answer": 0,
        "explanation": "재채기가 코를 깨끗하게 하는 반사 작용이라는 점(1~3문단)과, 재채기로 세균이 퍼지므로 입과 코를 가려야 한다는 점(4문단)을 설명하고 있어요.",
        "evidence": "A sneeze is a powerful reflex. Its main job is to clear the nose. ... Sneezes spread germs far and fast. ... cover your mouth and nose",
        "tip": "1번 '약', 2번 '실험 방법', 3번 '신경 이름'은 글에 나오지 않아요. 글의 끝부분에 '의사들이 말하는 습관'이 나온다는 점을 확인하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "재채기를 할 때는 손으로 가리는 것이 가장 좋다.",
          "재채기는 코 안에 들어온 먼지나 꽃가루를 밖으로 내보내기 위한 반사 작용이다.",
          "재채기는 시속 16킬로미터 정도의 느린 속도로 나온다.",
          "재채기는 감기나 알레르기와 아무 관계가 없다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 재채기는 코를 깨끗하게 하는 반사 작용이라고 했어요. 속도는 거의 시속 160킬로미터이고, 감기와 알레르기가 가장 흔한 원인이며, 손이 아니라 휴지나 팔꿈치로 가려야 해요.",
        "evidence": "A sneeze is a powerful reflex. Its main job is to clear the nose.",
        "tip": "3번은 '160'을 '16'으로 바꾼 함정이에요. 숫자를 정확히 읽게 해 주세요. 1번은 'not your hand(손이 아니라)'를 놓친 오답이에요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 reflex의 의미로 가장 적절한 것은?",
        "options": [
          "계획",
          "감정",
          "반사 작용(저절로 일어나는 몸의 반응)",
          "습관"
        ],
        "answer": 2,
        "explanation": "재채기는 뇌가 판단하기 전에 몸이 저절로 일으키는 '반사 작용'이라는 뜻이에요. 뒤에 '뇌로 신호를 보내 폐에 명령한다'는 과정도 몸의 자동 반응을 설명해요.",
        "evidence": "A sneeze is a powerful reflex. Its main job is to clear the nose.",
        "tip": "아이가 '습관'을 고르면, 습관은 반복해서 몸에 익은 행동이지만 재채기는 갑자기 저절로 일어나는 반응이라고 구별해 주세요."
      }
    ]
  },
  {
    "id": 50,
    "day": 25,
    "slot": 2,
    "topic": "역사",
    "level": "A2",
    "title": "The Great Fire of London",
    "titleKo": "런던 대화재",
    "text": "In September 1666, a small fire started in a bakery on Pudding Lane in London. At first, nobody thought it was serious. But the city was dry after a long summer, and strong winds quickly carried the {{flames}} from house to house.\n\nMost buildings in London at that time were made of wood and were packed closely together. There was no fire brigade like the ones we have today. People tried to stop the fire by pulling down buildings, but the flames moved faster than the workers.\n\nThe fire burned for four days. It destroyed more than 13,000 houses and 87 churches, including the famous old St. Paul's Cathedral. Surprisingly, only a few people died. Most residents escaped because the fire spread slowly at first.\n\nAfter the disaster, London was rebuilt with brick and stone instead of wood, and the streets were made wider to prevent future fires. A great monument was built to remember the tragedy. The fire showed that even a small mistake can cause a huge disaster—and that cities can learn from the past.",
    "translation": "1666년 9월, 런던 푸딩 레인의 한 빵집에서 작은 불이 났습니다. 처음에는 아무도 그것이 심각하다고 생각하지 않았습니다. 그러나 그해 여름 내내 가물어 도시가 건조했고, 강한 바람이 불길을 순식간에 집에서 집으로 옮겼습니다.\n\n그 당시 런던의 건물 대부분은 나무로 지어졌고 서로 바짝 붙어 있었습니다. 오늘날과 같은 소방대도 없었습니다. 사람들은 건물을 허물어 불을 막으려 했지만, 불길은 일하는 사람들보다 더 빨리 움직였습니다.\n\n불은 나흘 동안 타올랐습니다. 그것은 유명한 옛 성 바오로 대성당을 포함해 13,000채가 넘는 집과 87개의 교회를 파괴했습니다. 놀랍게도 목숨을 잃은 사람은 몇 명뿐이었습니다. 불이 처음에는 천천히 번졌기 때문에 대부분의 주민들이 피할 수 있었던 것입니다.\n\n대참사 이후 런던은 나무 대신 벽돌과 돌로 다시 지어졌고, 앞으로의 화재를 막기 위해 거리도 더 넓어졌습니다. 그 비극을 기억하기 위해 거대한 기념비가 세워졌습니다. 이 화재는 작은 실수 하나가 거대한 재앙을 일으킬 수 있다는 것, 그리고 도시가 과거로부터 배울 수 있다는 것을 보여 주었습니다.",
    "vocab": [
      {
        "word": "bakery",
        "pos": "명사",
        "meaning": "빵집, 제과점",
        "tip": "bake(굽다) + ry(장소)로 '빵을 굽는 곳'이에요."
      },
      {
        "word": "flame",
        "pos": "명사",
        "meaning": "불길, 화염",
        "tip": "carried the flames from house to house는 '불길을 집에서 집으로 옮겼다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "fire brigade",
        "pos": "숙어",
        "meaning": "소방대",
        "tip": "불을 끄는 조직이에요. 오늘날의 fire department와 비슷해요."
      },
      {
        "word": "destroy",
        "pos": "동사",
        "meaning": "파괴하다",
        "tip": "destroyed more than 13,000 houses는 '13,000채가 넘는 집을 파괴했다'예요."
      },
      {
        "word": "cathedral",
        "pos": "명사",
        "meaning": "대성당",
        "tip": "St. Paul's Cathedral은 '성 바오로 대성당'이에요."
      },
      {
        "word": "resident",
        "pos": "명사",
        "meaning": "주민, 거주자",
        "tip": "Most residents는 '대부분의 주민'이에요. reside(거주하다)와 함께 외워요."
      },
      {
        "word": "disaster",
        "pos": "명사",
        "meaning": "재앙, 재난",
        "tip": "a huge disaster는 '거대한 재앙'이에요."
      },
      {
        "word": "prevent",
        "pos": "동사",
        "meaning": "막다, 예방하다",
        "tip": "prevent future fires는 '앞으로의 화재를 막다'예요."
      }
    ],
    "grammar": [
      {
        "point": "수동태 과거 (was/were + 과거분사)",
        "quote": "After the disaster, London was rebuilt with brick and stone instead of wood, and the streets were made wider to prevent future fires.",
        "explain": "was rebuilt는 '다시 지어졌다', were made wider는 '더 넓어졌다(더 넓게 만들어졌다)'라는 수동태입니다. 런던이나 거리가 스스로 하는 일이 아니라 사람들에 의해 '되어지는' 일이므로 be + 과거분사를 썼어요.",
        "tip": "아이가 'was rebuilt'를 '재건했다'로 능동 해석하면, 런던이 스스로 건물을 짓는지 물어보게 해 주세요. '~되었다'로 해석될 때 be + p.p.가 온다고 알려 주면 좋아요."
      },
      {
        "point": "by + 동명사 (~함으로써, ~하는 방법으로)",
        "quote": "People tried to stop the fire by pulling down buildings, but the flames moved faster than the workers.",
        "explain": "by 뒤에 동명사(-ing)가 오면 '~함으로써'라는 수단·방법을 나타냅니다. '건물을 허무는 방법으로 불을 막으려 했다'는 뜻이에요. pulling down은 '허물다, 무너뜨리다'예요.",
        "tip": "아이가 'by는 ~ 옆에 아닌가요?'라고 물으면, by + 장소는 '~ 곁에', by + -ing는 '~함으로써'라는 방법이라고 구별해 주세요. 'pull down(허물다)'의 뜻도 그림으로 함께 보여 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "성 바오로 대성당을 새로 짓는 건축 과정",
          "오늘날 소방대가 불을 끄는 여러 방법",
          "1666년 런던의 빵 가격과 시장 풍경",
          "런던 대화재의 경과와 화재 후 도시가 바뀐 점, 그리고 교훈"
        ],
        "answer": 3,
        "explanation": "화재의 시작과 번짐(1~2문단), 피해와 사망자(3문단), 그리고 화재 후 재건·규칙 변화와 교훈(4문단)을 다루고 있어요.",
        "evidence": "In September 1666, a small fire started in a bakery ... After the disaster, London was rebuilt with brick and stone ... The fire showed that even a small mistake can cause a huge disaster",
        "tip": "마지막 문장 '도시가 과거로부터 배울 수 있다'가 글의 결론이에요. 시간 순서(발생 → 확산 → 피해 → 재건)로 정리하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "불은 나흘 동안 타올라 집 13,000채가 넘고 교회 87곳을 파괴했다.",
          "이 화재로 많은 사람이 목숨을 잃었다.",
          "당시 런던의 건물은 대부분 돌과 벽돌로 지어졌다.",
          "화재 후 런던은 나무로 더 빽빽하게 다시 지어졌다."
        ],
        "answer": 0,
        "explanation": "셋째 문단에서 나흘 동안 타올라 13,000채 넘는 집과 87개 교회를 파괴했다고 했어요. 목숨을 잃은 사람은 몇 명뿐이었고, 당시 건물은 대부분 나무였으며, 화재 후에는 벽돌과 돌로 넓게 다시 지어졌어요.",
        "evidence": "The fire burned for four days. It destroyed more than 13,000 houses and 87 churches",
        "tip": "2번은 'only a few people died(몇 명만 죽었다)'와 반대예요. 3번과 4번은 'wood(나무)'와 'brick and stone(벽돌과 돌)'이 서로 바뀐 함정이에요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 flames의 의미로 가장 적절한 것은?",
        "options": [
          "재",
          "불길, 화염",
          "물줄기",
          "연기"
        ],
        "answer": 1,
        "explanation": "강한 바람이 '불길'을 집에서 집으로 옮겼다고 했으므로 '불길, 화염'이 알맞아요.",
        "evidence": "strong winds quickly carried the flames from house to house.",
        "tip": "같은 문단 뒤에서 'the flames moved faster than the workers(불길이 일꾼들보다 빠르게 움직였다)'라고 다시 나와요. 불이 번지는 장면임을 연결해 주세요."
      }
    ]
  },
  {
    "id": 51,
    "day": 26,
    "slot": 1,
    "topic": "환경",
    "level": "A2",
    "title": "Zero Waste Challenge at School",
    "titleKo": "학교의 제로 웨이스트 도전",
    "text": "Last April, a middle school in Seoul started a 'Zero Waste Week.' The goal was simple: send as little trash to the landfill as possible for five days.\n\nOn Monday, students weighed the trash from their lunch boxes and were shocked. The school produced more than 80 kilograms of waste in one day! Most of it was plastic wrappers, drink cartons, and half-eaten food.\n\nEach day, students tried something new. On Tuesday, they brought their own water bottles and {{refused}} plastic cups. On Wednesday, they organized a lunch group where everyone finished all the food on their plate. By Friday, the trash had dropped to 25 kilograms—less than a third of Monday's amount.\n\nThe students also found ways to reuse things. Old milk cartons became organizers for pencils, and broken umbrellas were turned into shopping bags.\n\nThe teachers said the event was not just about trash. 'Small habits at school can change what students do at home,' one teacher said. If every school tried a Zero Waste Week, cities would become much cleaner and greener.",
    "translation": "지난 4월, 서울의 한 중학교가 '제로 웨이스트 주간'을 시작했습니다. 목표는 간단했습니다. 닷새 동안 가능한 한 쓰레기를 매립지로 보내지 않는 것이었습니다.\n\n월요일, 학생들은 도시락에서 나온 쓰레기의 무게를 달아 보고 깜짝 놀랐습니다. 학교는 단 하루에 80킬로그램이 넘는 쓰레기를 배출했습니다! 대부분은 플라스틱 포장지, 음료 팩, 반쯤 남긴 음식이었습니다.\n\n날마다 학생들은 새로운 일을 시도했습니다. 화요일에는 각자 물병을 가져오고 플라스틱 컵을 거절했습니다. 수요일에는 모든 사람이 접시에 담긴 음식을 다 먹는 점심 모임을 만들었습니다. 금요일이 되자 쓰레기는 25킬로그램으로 줄었는데, 이는 월요일 양의 3분의 1도 안 되는 양이었습니다.\n\n학생들은 물건을 다시 쓰는 방법도 찾았습니다. 오래된 우유 팩은 연필꽂이가 되었고, 망가진 우산은 장바구니로 바뀌었습니다.\n\n선생님들은 이 행사가 쓰레기만의 문제가 아니라고 말했습니다. \"학교에서의 작은 습관이 집에서 학생들이 하는 일도 바꿀 수 있어요.\" 한 선생님이 말했습니다. 모든 학교가 제로 웨이스트 주간을 해 본다면, 도시는 훨씬 더 깨끗하고 푸르러질 것입니다.",
    "vocab": [
      {
        "word": "landfill",
        "pos": "명사",
        "meaning": "매립지, 쓰레기 매립장",
        "tip": "send trash to the landfill는 '쓰레기를 매립지로 보내다'예요."
      },
      {
        "word": "waste",
        "pos": "명사",
        "meaning": "쓰레기, 폐기물",
        "tip": "Zero Waste는 '쓰레기 제로'라는 뜻이에요. 동사로 '낭비하다'라는 뜻도 있어요."
      },
      {
        "word": "wrapper",
        "pos": "명사",
        "meaning": "포장지",
        "tip": "plastic wrappers는 '플라스틱 포장지'예요. wrap(싸다)에서 나왔어요."
      },
      {
        "word": "carton",
        "pos": "명사",
        "meaning": "상자, 팩(음료 용기)",
        "tip": "drink cartons는 '음료 팩', milk cartons는 '우유 팩'이에요."
      },
      {
        "word": "refuse",
        "pos": "동사",
        "meaning": "거절하다, 거부하다",
        "tip": "refused plastic cups는 '플라스틱 컵을 거절했다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "organizer",
        "pos": "명사",
        "meaning": "정리함, 주최자",
        "tip": "organizers for pencils는 '연필을 꽂는 정리함'이에요."
      },
      {
        "word": "reuse",
        "pos": "동사",
        "meaning": "재사용하다",
        "tip": "re(다시) + use(쓰다)예요. recycle(재활용하다)과 함께 외워요."
      },
      {
        "word": "turn A into B",
        "pos": "숙어",
        "meaning": "A를 B로 바꾸다",
        "tip": "were turned into shopping bags는 '장바구니로 바뀌었다'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계부사 where (앞의 장소·상황을 설명)",
        "quote": "On Wednesday, they organized a lunch group where everyone finished all the food on their plate.",
        "explain": "where는 앞의 a lunch group을 받아 '그 모임에서는 모두가 접시의 음식을 다 먹었다'처럼 상황을 설명해 주는 관계부사입니다.",
        "tip": "아이가 'where가 장소일 때만 쓰는 거 아니에요?'라고 물으면, group·meeting·situation처럼 '사람들이 함께 있는 상황'에도 where를 쓸 수 있다고 알려 주세요. '그 모임에서(where) → 모두 다 먹었다'로 바꿔 읽게 하면 좋아요."
      },
      {
        "point": "가정법 과거 (If + 주어 + 과거동사, 주어 + would + 동사원형)",
        "quote": "If every school tried a Zero Waste Week, cities would become much cleaner and greener.",
        "explain": "현재 사실과 다른 일을 상상할 때 if 절에는 과거동사(tried)를, 결과에는 would + 동사원형(would become)을 씁니다. '모든 학교가 해 본다면 도시가 더 깨끗해질 텐데'라는 뜻이에요.",
        "tip": "아이가 '현재 이야기인데 왜 tried를 써요?'라고 물으면, '아직 모든 학교가 하는 것은 아니어서 상상의 상황이기 때문'이라고 설명해 주세요. 'If + 과거, would + 원형' 공식을 함께 보여 주면 좋아요."
      },
      {
        "point": "관계대명사 what (change what students do at home)",
        "quote": "'Small habits at school can change what students do at home,' one teacher said.",
        "explain": "what students do at home은 '학생들이 집에서 하는 것'이라는 명사절로 change의 목적어입니다. what은 앞에 명사 없이 '~하는 것'이라는 뜻으로 쓰여요.",
        "tip": "아이가 what 뒤의 do에 목적어가 없다고 느끼면, what이 do의 목적어 역할을 겸한다고 알려 주세요. 'what = the things that'으로 바꿔 보게 하면 문장이 보여요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "망가진 우산을 고치는 방법",
          "쓰레기 매립지가 만들어지는 과정",
          "서울 한 중학교의 제로 웨이스트 주간 활동과 그 효과·교훈",
          "서울 중학교들의 급식 메뉴 소개"
        ],
        "answer": 2,
        "explanation": "월요일 80kg이 넘던 쓰레기가 금요일 25kg으로 줄어든 과정(1~3문단), 재사용 아이디어(4문단), 그리고 학교의 작은 습관이 집과 도시를 바꾼다는 교훈(5문단)을 담고 있어요.",
        "evidence": "Last April, a middle school in Seoul started a 'Zero Waste Week.' ... By Friday, the trash had dropped to 25 kilograms ... 'Small habits at school can change what students do at home,'",
        "tip": "2번 '매립지'와 1번 '우산'은 소재일 뿐이에요. 월요일과 금요일의 숫자가 어떻게 달라졌는지 찾게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "월요일에 학생들은 쓰레기 양이 적어서 놀라지 않았다.",
          "화요일에 학생들은 플라스틱 컵을 새로 사서 나눠 마셨다.",
          "망가진 우산은 모두 그냥 버려졌다.",
          "월요일 쓰레기 양은 80킬로그램이 넘었고 금요일에는 25킬로그램으로 줄었다."
        ],
        "answer": 3,
        "explanation": "월요일에는 80킬로그램이 넘던 쓰레기가 금요일에는 25킬로그램으로 줄었어요. 월요일에 학생들은 놀랐고, 화요일에는 플라스틱 컵을 거절했으며, 망가진 우산은 장바구니로 바뀌었어요.",
        "evidence": "The school produced more than 80 kilograms of waste in one day! ... By Friday, the trash had dropped to 25 kilograms—less than a third of Monday's amount.",
        "tip": "숫자(80, 25, 3분의 1)를 본문에서 찾아 동그라미 치게 해 주세요. 2번의 '새로 사서'는 'refused(거절했다)'와 반대예요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 refused의 의미로 가장 적절할 것은?",
        "options": [
          "거절했다, 받지 않았다",
          "나누어 주었다",
          "모았다",
          "씻었다"
        ],
        "answer": 0,
        "explanation": "각자 물병을 가져오고 플라스틱 컵은 '받지 않았다(거절했다)'는 뜻이에요. 쓰레기를 줄이려는 노력의 하나예요.",
        "evidence": "On Tuesday, they brought their own water bottles and refused plastic cups.",
        "tip": "앞의 'brought their own water bottles(각자 물병을 가져왔다)'와 이어지는 이유를 생각하게 해 주세요. 물병이 있으니 플라스틱 컵은 필요 없어서 거절한 거예요."
      }
    ]
  },
  {
    "id": 52,
    "day": 26,
    "slot": 2,
    "topic": "일상",
    "level": "A2",
    "title": "The Art of Handwriting",
    "titleKo": "손글씨의 힘",
    "text": "In the age of smartphones, most people type more than they write by hand. Some schools have even stopped teaching cursive handwriting. But is handwriting still important? Scientists say yes—more than we might think.\n\nWriting by hand is slower than typing, and that is actually a good thing. When students write notes by hand, they decide what is important, so they understand the lesson better. Typing, {{by contrast}}, often becomes copying words without thinking.\n\nHandwriting also helps the brain grow. For young children, forming letters by hand connects the brain's reading and movement systems. Studies show that children who practice handwriting learn to read faster and remember letters better.\n\nWriting by hand can also be a way to relax. Many people keep a journal or write letters to friends to slow down and express their feelings.\n\nOf course, typing is faster and more convenient. The best choice may be to use both: type when speed matters, and write by hand when thinking and memory matter. Next time you write a thank-you note, try a pen instead of a keyboard.",
    "translation": "스마트폰 시대에 대부분의 사람은 손으로 쓰기보다 타이핑을 더 많이 합니다. 어떤 학교들은 필기체 쓰기 교육을 아예 중단하기도 했습니다. 그러나 손글씨는 여전히 중요할까요? 과학자들은 그렇다고 말합니다. 우리가 생각하는 것보다 훨씬 더요.\n\n손으로 쓰는 것은 타이핑보다 느린데, 그것은 사실 좋은 일입니다. 학생들이 손으로 필기하면 무엇이 중요한지 스스로 판단하기 때문에 수업을 더 잘 이해하게 됩니다. 이와 대조적으로 타이핑은 생각 없이 단어를 베끼는 일이 되기 쉽습니다.\n\n손글씨는 뇌가 자라는 데도 도움이 됩니다. 어린아이들에게 손으로 글자를 쓰는 것은 뇌의 읽기 체계와 운동 체계를 연결해 줍니다. 연구에 따르면 손글씨를 연습한 아이들은 읽기를 더 빨리 배우고 글자를 더 잘 기억합니다.\n\n손으로 쓰는 것은 마음을 가라앉히는 방법이 되기도 합니다. 많은 사람이 일기를 쓰거나 친구에게 편지를 쓰며 속도를 늦추고 감정을 표현합니다.\n\n물론 타이핑은 더 빠르고 더 편리합니다. 가장 좋은 선택은 둘 다 쓰는 것일지 모릅니다. 속도가 중요할 때는 타이핑하고, 생각과 기억이 중요할 때는 손으로 쓰는 것입니다. 다음에 감사 편지를 쓸 때는 키보드 대신 펜을 한번 써 보세요.",
    "vocab": [
      {
        "word": "cursive",
        "pos": "형용사",
        "meaning": "필기체의, 이어 쓰는 글씨의",
        "tip": "cursive handwriting은 '영어 필기체 쓰기'예요."
      },
      {
        "word": "by contrast",
        "pos": "숙어",
        "meaning": "반대로, 이와 대조적으로",
        "tip": "앞 내용과 반대되는 점을 꺼낼 때 쓰는 표현이에요. 밑줄 친 표현 문제의 정답이에요."
      },
      {
        "word": "form",
        "pos": "동사",
        "meaning": "만들다, 이루다",
        "tip": "forming letters by hand는 '손으로 글자를 쓰다(만들다)'예요."
      },
      {
        "word": "movement",
        "pos": "명사",
        "meaning": "움직임, 운동",
        "tip": "reading and movement systems는 '읽기와 운동 체계'예요."
      },
      {
        "word": "journal",
        "pos": "명사",
        "meaning": "일기, 기록장",
        "tip": "keep a journal은 '일기를 쓰다'예요."
      },
      {
        "word": "express",
        "pos": "동사",
        "meaning": "표현하다",
        "tip": "express their feelings는 '감정을 표현하다'예요."
      },
      {
        "word": "convenient",
        "pos": "형용사",
        "meaning": "편리한",
        "tip": "more convenient는 '더 편리한'이에요."
      },
      {
        "word": "keyboard",
        "pos": "명사",
        "meaning": "키보드, 자판",
        "tip": "a pen instead of a keyboard는 '키보드 대신 펜'이에요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 who (사람 + who + 동사)",
        "quote": "Studies show that children who practice handwriting learn to read faster and remember letters better.",
        "explain": "who는 앞의 children을 꾸며 '손글씨를 연습하는 아이들'이라는 뜻을 더합니다. 문장의 본동사는 who 절 안이 아니라 children에 이어지는 learn과 remember예요.",
        "tip": "아이가 긴 문장에서 동사를 못 찾으면, 'children / who practice handwriting / learn to read ~'처럼 세 덩어리로 나누게 해 주세요. 'who practice handwriting'은 주어 children을 설명하는 부분이라고 알려 주면 좋아요."
      },
      {
        "point": "to부정사 목적 (~하기 위해)",
        "quote": "Many people keep a journal or write letters to friends to slow down and express their feelings.",
        "explain": "to slow down과 to express는 '속도를 늦추고 감정을 표현하기 위해'라는 목적을 나타내는 to부정사입니다. to friends는 '친구에게'라는 대상이에요.",
        "tip": "아이가 to가 세 번 나와서 헷갈린다고 하면, 'letters to friends(~에게)'의 to는 전치사, 'to slow down(~하기 위해)'의 to는 목적이라고 나눠 주세요. '왜 일기를 쓰고 편지를 쓰나? → 속도를 늦추고 감정을 표현하려고'로 질문하게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "영어 필기체를 예쁘게 쓰는 연습법",
          "손으로 쓰기의 중요성과 타이핑과의 조화",
          "스마트폰 자판 입력 속도를 높이는 법",
          "일기를 오래 보관하는 방법"
        ],
        "answer": 1,
        "explanation": "손글씨가 이해·기억·뇌 발달·마음 안정에 좋다는 점(2~4문단)과, 상황에 따라 타이핑과 손글씨를 함께 쓰자는 제안(5문단)을 담고 있어요.",
        "evidence": "But is handwriting still important? Scientists say yes—more than we might think. ... The best choice may be to use both",
        "tip": "2번 '필기체 예쁘게 쓰기'는 글에 나오지 않아요. 'use both(둘 다 쓰기)'가 글의 결론이라는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "손으로 글씨를 쓰는 것은 어린아이들의 읽기 학습에 도움이 되지 않는다.",
          "손으로 글씨 쓰기는 스트레스를 높이는 원인이 된다.",
          "손으로 필기하는 학생들은 무엇이 중요한지 스스로 판단하느라 수업을 더 잘 이해한다.",
          "타이핑은 내용을 생각하며 정리하는 데 더 도움이 된다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 손으로 필기하면 무엇이 중요한지 판단하므로 수업을 더 잘 이해한다고 했어요. 타이핑은 생각 없이 베끼기 쉬우며, 손글씨는 아이들의 읽기 학습에 도움이 되고, 마음을 가라앉히는 방법이에요.",
        "evidence": "When students write notes by hand, they decide what is important, so they understand the lesson better.",
        "tip": "4번은 'Typing, by contrast, often becomes copying words without thinking'과 반대예요. 'by contrast(반대로)' 표시가 있는 문장을 찾게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 by contrast의 의미로 가장 적절한 것은?",
        "options": [
          "결국",
          "예를 들어",
          "게다가",
          "반대로, 이와 대조적으로"
        ],
        "answer": 3,
        "explanation": "앞에서 손으로 필기의 장점을 말한 뒤, '이와 대조적으로' 타이핑은 생각 없이 베끼기 쉽다고 반대되는 내용을 이어 주고 있어요.",
        "evidence": "Typing, by contrast, often becomes copying words without thinking.",
        "tip": "앞 문단(손필기의 장점)과 뒤 내용(타이핑의 단점)이 서로 반대 방향이라는 점을 화살표로 표시하게 해 주세요."
      }
    ]
  },
  {
    "id": 53,
    "day": 27,
    "slot": 1,
    "topic": "기술",
    "level": "B1",
    "title": "Smart Homes of the Future",
    "titleKo": "미래의 스마트 홈",
    "text": "Imagine a house where lights turn on when you walk in and the room stays warm before you arrive. This is not a dream—it is already here in smart homes.\n\nA smart home uses an internet connection to link devices so they can work together. You can control lights and heating with your voice or phone, even when you are away. Some systems learn your habits. They may turn off the lights when you go to bed or play music when you wake up.\n\nSmart homes can save energy, too. A smart thermostat checks the weather and adjusts the temperature so you do not waste electricity. Sensors can tell you if a window is open or water is _____ while you are at work.\n\nHowever, smart homes have risks. If the network is hacked, a stranger could watch through a camera or unlock a door. Devices from different companies may not work together, and some stop working after a few years. Still, with strong passwords and careful choices, smart homes can make our lives safer, easier, and greener.",
    "translation": "들어가면 불이 켜지고, 도착하기 전에 방이 따뜻하게 유지되는 집을 상상해 보세요. 이것은 꿈이 아닙니다. 스마트 홈에서는 이미 현실입니다.\n\n스마트 홈은 인터넷 연결을 이용해 기기들을 연결함으로써 함께 작동하게 합니다. 멀리 있을 때도 음성이나 휴대폰으로 조명과 난방을 조절할 수 있습니다. 어떤 시스템은 당신의 습관을 학습합니다. 잠자리에 들면 불을 꺼 주거나, 잠에서 깨면 음악을 틀어 주기도 합니다.\n\n스마트 홈은 에너지도 절약할 수 있습니다. 스마트 온도조절기는 날씨를 확인하고 온도를 조절해 전기를 낭비하지 않게 합니다. 센서는 당신이 일하는 동안 창문이 열려 있는지 또는 물이 새는지 알려 줄 수 있습니다.\n\n그러나 스마트 홈에는 위험도 있습니다. 네트워크가 해킹되면 낯선 사람이 카메라로 들여다보거나 문을 열 수 있습니다. 서로 다른 회사의 기기들은 함께 작동하지 않을 수 있고, 몇 년이 지나면 작동을 멈추는 것도 있습니다. 그래도 강한 비밀번호와 신중한 선택이 있다면, 스마트 홈은 우리 삶을 더 안전하고 더 편리하고 더 친환경적으로 만들 수 있습니다.",
    "vocab": [
      {
        "word": "device",
        "pos": "명사",
        "meaning": "기기, 장치",
        "tip": "link devices는 '기기들을 연결하다'예요."
      },
      {
        "word": "control",
        "pos": "동사",
        "meaning": "조절하다, 제어하다",
        "tip": "control lights and heating은 '조명과 난방을 조절하다'예요."
      },
      {
        "word": "habit",
        "pos": "명사",
        "meaning": "습관",
        "tip": "learn your habits는 '당신의 습관을 학습하다'예요."
      },
      {
        "word": "thermostat",
        "pos": "명사",
        "meaning": "온도조절기",
        "tip": "thermo(열) + stat(고정하는 것)으로 '온도를 일정하게 맞추는 장치'예요."
      },
      {
        "word": "adjust",
        "pos": "동사",
        "meaning": "조절하다, 맞추다",
        "tip": "adjusts the temperature는 '온도를 조절한다'예요. 19번 지문에도 나왔어요."
      },
      {
        "word": "sensor",
        "pos": "명사",
        "meaning": "센서, 감지기",
        "tip": "Sensors can tell you if ~는 '센서가 ~인지 알려 준다'예요."
      },
      {
        "word": "leak",
        "pos": "동사",
        "meaning": "새다",
        "tip": "water is leaking은 '물이 새고 있다'예요. 빈칸 문제의 정답 단어예요."
      },
      {
        "word": "hack",
        "pos": "동사",
        "meaning": "해킹하다",
        "tip": "If the network is hacked는 '네트워크가 해킹되면'이에요."
      }
    ],
    "grammar": [
      {
        "point": "if 조건문 + could (만약 ~라면 …할 수 있다)",
        "quote": "If the network is hacked, a stranger could watch through a camera or unlock a door.",
        "explain": "if는 '만약 ~라면'이라는 조건을 이끌고, 그 결과로 could watch(~할 수도 있다)가 왔습니다. '네트워크가 해킹당하면 낯선 사람이 카메라로 볼 수도 있다'는 위험을 나타내요.",
        "tip": "아이가 '미래 일인데 왜 현재 is hacked인가요?'라고 물으면, if 절은 현재시제, 결과 절은 could/will 같은 조동사를 쓴다고 알려 주세요. '조건 → 결과'로 두 덩어리로 끊어 읽게 하면 좋아요."
      },
      {
        "point": "tell + 목적어 + if 절 (~에게 ~인지 알려 주다)",
        "quote": "Sensors can tell you if a window is open or water is _____ while you are at work.",
        "explain": "tell + 사람 + if 절은 '~에게 …인지 아닌지 알려 주다'라는 뜻입니다. if절 안에 '창문이 열려 있는지' 또는 '물이 새는지'라는 두 가지 경우가 or로 이어져요.",
        "tip": "아이가 여기서 if를 '만약'으로 해석하면 어색해져요. tell 뒤에 오는 if는 '~인지(아닌지)'로 해석한다고 알려 주세요. '알려 준다 → 창문이 열렸는지, 물이 새는지'로 질문을 만들어 보게 하면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "스마트 홈의 편리한 기능과 에너지 절약, 그리고 보안 위험",
          "스마트폰 앱으로 조명을 바꾸는 설정 방법",
          "겨울철 난방비를 아끼는 옷차림",
          "비밀번호를 외우기 쉽게 만드는 규칙"
        ],
        "answer": 0,
        "explanation": "스마트 홈의 기능과 절약(1~3문단), 그리고 해킹·호환성 같은 위험(4문단)을 함께 다루고 있어요.",
        "evidence": "A smart home uses an internet connection to link devices so they can work together. ... Smart homes can save energy, too. ... However, smart homes have risks.",
        "tip": "'However' 뒤의 '위험(risks)'까지 포함된 선택지가 정답이에요. 1번은 장점만 말하고 있어요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "스마트 홈은 집에 있을 때만 조종할 수 있다.",
          "스마트 홈은 에너지를 절약할 수 있다.",
          "스마트 홈 기기들은 서로 다른 회사의 제품이어도 항상 완벽하게 연동된다.",
          "스마트 홈에는 보안 위험이 전혀 없다."
        ],
        "answer": 1,
        "explanation": "셋째 문단에서 스마트 홈이 에너지를 절약할 수 있다고 했어요. 다른 회사 기기들은 함께 작동하지 않을 수 있고, 보안 위험이 있으며, 멀리 있을 때도 조종할 수 있어요.",
        "evidence": "Smart homes can save energy, too.",
        "tip": "3번의 '항상'과 4번의 '전혀', 1번의 '때만'은 지나치게 단정하는 말이에요. 본문에 'may not, risks, even when you are away'가 있다는 점을 확인하게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "shining",
          "boiling",
          "leaking",
          "freezing"
        ],
        "answer": 2,
        "explanation": "집을 비운 동안 창문이 열려 있는지 또는 '물이 새는지'를 센서가 알려 준다고 했으므로 leaking이 알맞아요.",
        "evidence": "Sensors can tell you if a window is open or water is _____ while you are at work.",
        "tip": "집을 비운 사이 생길 수 있는 문제를 떠올리게 해 주세요. '물이 새다'는 water is leaking이라고 해요."
      }
    ]
  },
  {
    "id": 54,
    "day": 27,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "A2",
    "title": "The Two Travelers and the Bear",
    "titleKo": "두 나그네와 곰",
    "text": "Two friends, Minho and Jae, were walking together through a forest. They had promised to stay by each other's side no matter what happened.\n\nSuddenly, a large bear appeared on the path in front of them. Jae, who was a fast runner, climbed a tall tree in seconds without looking back. Minho, who was slower, had no time to climb. He remembered what his grandmother had told him: 'A bear will not touch a person who looks dead.' So he lay down on the ground, held his breath, and stayed completely still.\n\nThe bear came close and sniffed Minho's face and ears for a long time. Minho did not move at all. At last, the bear lost interest and walked away.\n\nJae climbed down from the tree and asked with a smile, 'What did the bear {{whisper}} in your ear?' Minho replied quietly, 'It told me never to trust a friend who runs away when trouble comes.'\n\nThe two walked home in silence. Minho had learned that true friends do not run away.",
    "translation": "두 친구 민호와 재는 숲을 함께 걷고 있었다. 그들은 무슨 일이 일어나든 서로 곁을 지키겠다고 약속했다.\n\n갑자기 커다란 곰이 그들 앞 길에 나타났다. 달리기가 빠른 재는 뒤도 돌아보지 않고 순식간에 높은 나무를 타고 올라갔다. 느린 민호는 올라갈 시간이 없었다. 그는 할머니가 해 주신 말씀을 기억해 냈다. \"곰은 죽은 것처럼 보이는 사람은 건드리지 않아.\" 그래서 그는 땅에 누워 숨을 참고 완전히 움직이지 않았다.\n\n곰은 가까이 와서 민호의 얼굴과 귀 냄새를 오랫동안 맡았다. 민호는 꿈쩍도 하지 않았다. 마침내 곰은 흥미를 잃고 멀리 걸어갔다.\n\n재는 나무에서 내려와 웃으며 물었다. \"곰이 귀에 뭐라고 속삭이던데?\" 민호는 나직이 대답했다. \"어려움이 닥쳤을 때 도망치는 친구는 절대 믿지 말라고 하더군.\"\n\n두 사람은 말없이 집으로 걸어갔다. 민호는 진정한 친구는 도망치지 않는다는 것을 배웠다.",
    "vocab": [
      {
        "word": "promise",
        "pos": "동사",
        "meaning": "약속하다",
        "tip": "had promised to stay는 '곁을 지키기로 약속했다'예요."
      },
      {
        "word": "no matter what",
        "pos": "숙어",
        "meaning": "무슨 일이 일어나든",
        "tip": "no matter what happened는 '무슨 일이 일어나든'이에요."
      },
      {
        "word": "sniff",
        "pos": "동사",
        "meaning": "냄새를 맡다",
        "tip": "sniffed Minho's face는 '민호의 얼굴 냄새를 맡았다'예요."
      },
      {
        "word": "whisper",
        "pos": "동사",
        "meaning": "속삭이다, 귓속말하다",
        "tip": "밑줄 친 단어 문제의 정답이에요. 명사로 '속삭임'이라는 뜻도 있어요."
      },
      {
        "word": "reply",
        "pos": "동사",
        "meaning": "대답하다",
        "tip": "replied quietly는 '나직이 대답했다'예요. reply-replied-replied로 변해요."
      },
      {
        "word": "trust",
        "pos": "동사",
        "meaning": "믿다, 신뢰하다",
        "tip": "never to trust a friend는 '친구를 절대 믿지 말라'예요."
      },
      {
        "word": "silence",
        "pos": "명사",
        "meaning": "침묵, 정적",
        "tip": "walked home in silence는 '말없이 집으로 걸어갔다'예요."
      },
      {
        "word": "trouble",
        "pos": "명사",
        "meaning": "어려움, 곤란",
        "tip": "when trouble comes는 '어려움이 닥칠 때'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 who의 계속적 용법 (, who was ~)",
        "quote": "Jae, who was a fast runner, climbed a tall tree in seconds without looking back.",
        "explain": "콤마 뒤 who was a fast runner는 앞의 Jae를 덧붙여 설명해 '달리기가 빠른 재는'이라는 뜻을 더합니다. 문장의 본동사는 climbed예요.",
        "tip": "아이가 콤마 뒤 who를 못 묶으면, 'Jae'와 'who was a fast runner'를 괄호로 묶고 'Jae = 발리 빠른 사람'이라고 표시하게 해 주세요. 콤마 뒤 who는 '그런데 그는 ~였다'처럼 덧붙이는 설명이에요."
      },
      {
        "point": "no matter what + 주어 + 동사 (무슨 일이 ~하든)",
        "quote": "They had promised to stay by each other's side no matter what happened.",
        "explain": "no matter what은 '무슨 일이 일어나든'이라는 뜻으로 뒤에 완전한 문장(happened)이 옵니다. whatever happened와 같은 뜻이에요.",
        "tip": "아이가 'no matter가 무슨 뜻이에요?'라고 물으면, 'no(없음) matter(문제) → 무슨 문제가 있어도'라고 나눠 설명해 주세요. 'no matter what = whatever'로 바꿔 보게 하면 이해가 쉬워요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "곰에게서 도망치는 가장 빠른 방법",
          "숲에서 길을 잃지 않는 방법",
          "곰이 좋아하는 열매와 꿀의 종류",
          "진정한 친구는 어려울 때 도망치지 않는다는 것을 보여 주는 이야기"
        ],
        "answer": 3,
        "explanation": "위기에 처했을 때 재는 혼자 도망쳤고, 민호는 곰이 지나가자 '어려울 때 도망치는 친구는 믿지 말라'고 말하며 이야기가 '진정한 친구는 도망치지 않는다'로 끝나요.",
        "evidence": "'It told me never to trust a friend who runs away when trouble comes.' ... Minho had learned that true friends do not run away.",
        "tip": "2번·3번은 글에 없는 내용이에요. 마지막 문장이 우화의 교훈이라는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "재는 큰 곰이 나타나자 재빨리 나무를 타고 올라갔다.",
          "민호는 곰이 냄새를 맡는 동안 숨을 크게 쉬며 몸을 움직였다.",
          "곰은 민호를 공격한 뒤 떠났다.",
          "민호는 재를 크게 꾸짖고 웃으며 이야기했다."
        ],
        "answer": 0,
        "explanation": "재는 곰이 나타나자 순식간에 나무에 올라갔어요. 민호는 숨을 참고 완전히 움직이지 않았고, 곰은 민호를 건드리지 않고 흥미를 잃어 떠났으며, 민호는 나직이 대답한 뒤 말없이 집으로 갔어요.",
        "evidence": "Jae, who was a fast runner, climbed a tall tree in seconds without looking back.",
        "tip": "2번의 'held his breath(숨을 참았다)'와 3번의 'lost interest and walked away'를 본문에서 찾아보게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 whisper의 의미로 가장 적절한 것은?",
        "options": [
          "소리치다",
          "속삭이다, 귓속말하다",
          "노래하다",
          "명령하다"
        ],
        "answer": 1,
        "explanation": "재가 '곰이 귀에 뭐라고 했는지'를 묻는 장면이고, 민호가 나직이(replied quietly) 대답했으므로 '속삭이다'가 알맞아요.",
        "evidence": "'What did the bear whisper in your ear?' Minho replied quietly,",
        "tip": "뒤에 나오는 'replied quietly(나직이 대답했다)'가 작은 목소리로 말하는 상황을 알려 주는 힌트예요."
      }
    ]
  },
  {
    "id": 55,
    "day": 28,
    "slot": 1,
    "topic": "과학",
    "level": "A2",
    "title": "Why the Moon Changes Shape",
    "titleKo": "달의 모양은 왜 바뀔까?",
    "text": "If you look at the moon on different nights, its shape seems to change. Sometimes it looks like a thin curved line, sometimes a big bright circle. We call these shapes the phases of the moon.\n\nThe moon does not really change shape. It is always a round ball of rock. We see different shapes because the moon moves around the Earth, and we see its sunlit part from different angles. When the moon is between the Earth and the sun, its bright side faces away, so we cannot see it. This is called a new moon. When the Earth is between the sun and the moon, we see a full moon.\n\nThe whole cycle takes about _____ days. That is why many calendars, including the Korean lunar calendar, are based on it. Ancient people used the moon as a natural clock, and fishermen still use phases to plan work.\n\nNext time you see a half moon, remember: the moon is not broken. It just shows us a part of its bright side, like a ball lit by a flashlight.",
    "translation": "서로 다른 밤에 달을 올려다보면 달의 모양이 변하는 것처럼 보입니다. 어떤 날은 얇게 굽은 선처럼 보이고, 어떤 날은 크고 밝은 원처럼 보입니다. 우리는 이 모양들을 달의 위상이라고 부릅니다.\n\n달은 실제로 모양이 바뀌지 않습니다. 달은 언제나 둥근 돌덩어리입니다. 우리가 다른 모양을 보는 것은 달이 지구 주위를 돌고, 우리가 달의 햇빛을 받는 부분을 여러 각도에서 보기 때문입니다. 달이 지구와 태양 사이에 있으면 달의 밝은 면이 우리 반대쪽을 향하므로 우리는 달을 볼 수 없습니다. 이것을 삭(신월)이라고 합니다. 지구가 태양과 달 사이에 있으면 우리는 보름달을 봅니다.\n\n이 전체 주기는 약 29.5일 걸립니다. 그래서 한국의 음력을 포함한 많은 달력이 달을 기준으로 합니다. 고대인들은 달을 시계처럼 썼고, 어부들은 지금도 달의 위상을 보고 일을 계획합니다.\n\n다음에 반달을 보면 기억하세요. 달이 망가진 것이 아닙니다. 등불처럼 빛을 비춘 공의 한쪽 부분을 우리에게 보여 주고 있을 뿐이에요.",
    "vocab": [
      {
        "word": "phase",
        "pos": "명사",
        "meaning": "위상, (달의) 모양",
        "tip": "the phases of the moon은 '달의 위상(모양)'이에요."
      },
      {
        "word": "sunlit",
        "pos": "형용사",
        "meaning": "햇빛을 받는, 햇볕이 드는",
        "tip": "sun(태양) + lit(빛을 받은)이에요."
      },
      {
        "word": "angle",
        "pos": "명사",
        "meaning": "각도",
        "tip": "from different angles는 '여러 각도에서'예요."
      },
      {
        "word": "cycle",
        "pos": "명사",
        "meaning": "주기, 한 바퀴",
        "tip": "The whole cycle은 '전체 주기'예요."
      },
      {
        "word": "lunar calendar",
        "pos": "숙어",
        "meaning": "음력",
        "tip": "lunar(달의) + calendar(달력)예요. 4번 지문에도 나왔어요."
      },
      {
        "word": "be based on",
        "pos": "숙어",
        "meaning": "~을 기준으로 하다, ~에 바탕을 두다",
        "tip": "are based on it은 '그것을 기준으로 한다'예요. 문맥상 it은 the moon(달)을 가리켜요."
      },
      {
        "word": "natural",
        "pos": "형용사",
        "meaning": "자연의",
        "tip": "a natural clock은 '자연 시계'예요."
      },
      {
        "word": "flashlight",
        "pos": "명사",
        "meaning": "손전등",
        "tip": "lit by a flashlight는 '손전등으로 빛을 비춘'이에요. 32번 지문에도 나왔어요."
      }
    ],
    "grammar": [
      {
        "point": "접속사 because (이유: ~이기 때문에)",
        "quote": "We see different shapes because the moon moves around the Earth, and we see its sunlit part from different angles.",
        "explain": "because는 '~이기 때문에'라는 이유를 이끄는 접속사입니다. '우리가 다른 모양을 보는 이유'는 달이 지구 주위를 돌고, 우리가 햇빛 받는 부분을 여러 각도에서 보기 때문이에요.",
        "tip": "아이가 'because와 because of의 차이'를 묻는다면, because 뒤에는 문장(주어+동사), because of 뒤에는 명사가 온다고 알려 주세요. '왜 모양이 달라 보이나? → because ~'로 질문-답 구조를 표시하게 해 주면 좋아요."
      },
      {
        "point": "과거분사구가 명사를 뒤에서 꾸미기 (a ball lit by a flashlight)",
        "quote": "It just shows us a part of its bright side, like a ball lit by a flashlight.",
        "explain": "lit은 '빛이 비춰진'이라는 뜻의 과거분사(light의 과거분사형)로, 앞의 a ball을 뒤에서 꾸밉니다. '손전등으로 빛을 비춘 공'이라는 뜻이에요.",
        "tip": "아이가 'lit이 동사인가요?'라고 물으면, 여기서는 'which is lit by a flashlight'에서 which is가 줄어든 설명 덩어리라고 알려 주세요. 손전등으로 공의 한쪽을 비추는 장면을 그려 보게 하면 이해가 쉬워요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "어둠 속에서 공을 잘 던지는 법",
          "달에 가는 우주선을 만드는 방법",
          "달의 모양이 바뀌어 보이는 이유와 달의 위상",
          "음력과 양력의 날짜 차이를 계산하는 법"
        ],
        "answer": 2,
        "explanation": "달은 항상 둥근 돌덩어리이지만, 달이 지구 주위를 돌면서 햇빛 받는 부분을 보는 각도가 달라져 모양이 변해 보인다는 내용이에요.",
        "evidence": "The moon does not really change shape. It is always a round ball of rock. ... We see different shapes because the moon moves around the Earth, and we see its sunlit part from different angles.",
        "tip": "첫 문단의 '달의 모양이 바뀐다'는 사실은 'seems to change(바뀌어 보인다)'라는 점을 놓치지 않게 해 주세요. 둘째 문단의 'does not really change'가 핵심이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "달은 실제로 모양이 바뀌는 고무 공이다.",
          "달이 지구와 태양 사이에 있으면 우리는 보름달을 본다.",
          "한국의 음력 달력은 태양의 움직임만을 기준으로 한다.",
          "달의 모양은 약 29.5일을 주기로 변한다."
        ],
        "answer": 3,
        "explanation": "셋째 문단에서 전체 주기가 약 29.5일이라고 했어요. 달은 언제나 둥근 돌덩어리이고, 달이 지구와 태양 사이에 있으면 삭(보이지 않음)이며, 음력은 달을 기준으로 해요.",
        "evidence": "The whole cycle takes about _____ days.",
        "tip": "2번은 'new moon(삭)'과 'full moon(보름달)'의 위치를 바꾼 함정이에요. 달-지구-태양의 순서를 그림으로 그려 보게 해 주세요."
      },
      {
        "type": "blank",
        "prompt": "빈칸에 들어갈 말로 가장 적절한 것은?",
        "options": [
          "29.5",
          "365",
          "100",
          "7"
        ],
        "answer": 0,
        "explanation": "달의 위상이 한 바퀴 도는 전체 주기는 약 29.5일이에요. 그래서 음력 한 달도 약 29~30일이에요.",
        "evidence": "The whole cycle takes about _____ days. That is why many calendars, including the Korean lunar calendar, are based on it.",
        "tip": "아이가 '음력 한 달이 며칠인지'를 떠올리게 해 주세요. 365일은 1년(양력), 7일은 1주일이라는 점도 함께 짚어 주면 좋아요."
      }
    ]
  },
  {
    "id": 56,
    "day": 28,
    "slot": 2,
    "topic": "문화",
    "level": "A2",
    "title": "Traditional Games Around the World",
    "titleKo": "세계의 전통 놀이",
    "text": "Before video games and smartphones, children around the world played games on streets, in yards, and in playgrounds. Many of these traditional games are still loved today, and some are even played in international competitions.\n\nIn Korea, children play jegi-chagi, a game where players kick a small paper-and-cloth shuttlecock with their feet to keep it in the air. Another favorite is gonggi, a game played with five small stones or plastic pieces. Players toss one stone in the air and pick up the others before catching it.\n\nIn England, a game called conkers is played in autumn. Children hang a horse chestnut on a string and try to break their friend's chestnut with it. In India, girls and boys play kabaddi, a team sport that combines tagging with holding your breath.\n\nTraditional games are simple and often need no expensive equipment. More importantly, they teach children how to take turns, move their bodies, and make friends. Maybe that is why they have {{survived}} for so long.",
    "translation": "비디오 게임과 스마트폰이 나오기 전, 전 세계의 아이들은 길거리와 마당, 놀이터에서 놀이를 하며 자랐습니다. 이런 전통 놀이 중 많은 것은 오늘날에도 사랑받고 있으며, 일부는 국제 대회에서 열리기까지 합니다.\n\n한국에서는 아이들이 제기차기를 합니다. 제기차기는 발로 작은 종이·천 제기를 차서 공중에 띄우는 놀이입니다. 또 다른 인기 놀이는 공기로, 작은 돌이나 플라스틱 조각 다섯 개로 하는 놀이입니다. 하나를 공중에 던지고, 그것을 받기 전에 나머지를 집어 올립니다.\n\n영국에서는 가을에 콘커스라는 놀이를 합니다. 아이들은 밤나무 열매를 끈에 매달아 놓고, 그것으로 친구의 밤을 깨뜨리려고 합니다. 인도에서는 남자아이와 여자아이 모두 카바디를 합니다. 카바디는 숨을 참기와 술래잡기를 결합한 팀 운동입니다.\n\n전통 놀이는 단순하고 값비싼 장비가 필요 없는 경우가 많습니다. 더 중요한 것은, 아이들에게 차례를 지키는 법, 몸을 움직이는 법, 친구를 사귀는 법을 가르쳐 준다는 점입니다. 어쩌면 그것이 전통 놀이가 이렇게 오래 살아남은 이유일지 모릅니다.",
    "vocab": [
      {
        "word": "traditional",
        "pos": "형용사",
        "meaning": "전통적인",
        "tip": "traditional games는 '전통 놀이'예요. 4번 지문에도 나왔어요."
      },
      {
        "word": "yard",
        "pos": "명사",
        "meaning": "마당, 뜰",
        "tip": "in yards는 '마당에서'예요."
      },
      {
        "word": "competition",
        "pos": "명사",
        "meaning": "대회, 경기",
        "tip": "international competitions는 '국제 대회'예요."
      },
      {
        "word": "shuttlecock",
        "pos": "명사",
        "meaning": "제기(셔틀콕)",
        "tip": "paper-and-cloth shuttlecock은 '종이와 천으로 만든 제기'예요."
      },
      {
        "word": "toss",
        "pos": "동사",
        "meaning": "던지다, (가볍게) 던져 올리다",
        "tip": "toss one stone in the air는 '돌 하나를 공중에 던지다'예요."
      },
      {
        "word": "equipment",
        "pos": "명사",
        "meaning": "장비, 용구",
        "tip": "셀 수 없는 명사라서 equipments라고 하지 않아요."
      },
      {
        "word": "take turns",
        "pos": "숙어",
        "meaning": "차례를 지키다, 번갈아 하다",
        "tip": "teach children how to take turns는 '차례를 지키는 법을 가르치다'예요."
      },
      {
        "word": "survive",
        "pos": "동사",
        "meaning": "살아남다, 계속 이어지다",
        "tip": "have survived for so long은 '이렇게 오래 살아남았다'예요. 밑줄 친 단어 문제의 정답이에요."
      }
    ],
    "grammar": [
      {
        "point": "관계부사 where (놀이·상황을 설명)",
        "quote": "In Korea, children play jegi-chagi, a game where players kick a small paper-and-cloth shuttlecock with their feet to keep it in the air.",
        "explain": "where는 앞의 a game을 받아 '그 놀이에서는 선수들이 발로 제기를 차서 공중에 띄운다'처럼 놀이의 방법을 설명해 주는 관계부사입니다. to keep it in the air는 '공중에 띄우기 위해'라는 목적이에요.",
        "tip": "아이가 'where가 game을 꾸며요?'라고 물으면, 'a game = in the game'이라고 바꿔 'players kick ~ in the game'이 되는지 확인하게 해 주세요. '놀이 → 그 안에서 어떻게 노는지' 설명해 준다고 알려 주면 좋아요."
      },
      {
        "point": "과거분사구가 명사를 뒤에서 꾸미기 (a game played with ~)",
        "quote": "Another favorite is gonggi, a game played with five small stones or plastic pieces.",
        "explain": "played with five small stones는 '작은 돌 다섯 개로 노는'이라는 뜻의 과거분사구로, 앞의 a game을 뒤에서 꾸밉니다. 'which is played with ~'에서 which is가 줄어든 형태예요.",
        "tip": "아이가 'played가 동사인가요?'라고 물으면, 이 문장의 동사는 is이고 played는 '놀아지는(노는)'이라는 설명 덩어리라고 알려 주세요. 'gonggi is played with five stones'를 먼저 보여 주고, 그것을 명사 뒤로 보내면 길어진다고 설명해 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "제기차기에서 제기를 높이 차는 기술",
          "세계 여러 나라의 전통 놀이와 그것이 오래 사랑받는 이유",
          "인도 카바디 대회의 우승 팀 소개",
          "운동 기구를 싸게 사는 방법"
        ],
        "answer": 1,
        "explanation": "한국·영국·인도의 전통 놀이를 소개하고(1~3문단), 장비가 적게 들고 차례·운동·우정을 가르쳐 주기 때문에 오래 사랑받는다고 정리해요(4문단).",
        "evidence": "Many of these traditional games are still loved today ... Maybe that is why they have survived for so long.",
        "tip": "2번 '제기차기'는 예시 중 하나일 뿐이에요. 나라별 놀이를 나란히 적은 뒤 마지막 문단의 '왜 오래 살아남았나'가 결론이라는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "인도의 카바디는 혼자서 하는 개인 운동이다.",
          "전통 놀이는 비싼 장비가 꼭 필요하다.",
          "공기(gonggi)는 작은 돌 다섯 개로 하는 놀이로, 하나를 던지고 나머지를 집어 올린다.",
          "영국의 콘커스는 봄에 하는 놀이이다."
        ],
        "answer": 2,
        "explanation": "둘째 문단에서 공기는 돌 다섯 개로 하며, 하나를 던지고 나머지를 집어 올린다고 했어요. 콘커스는 가을 놀이이고, 카바디는 팀 운동이며, 전통 놀이는 값비싼 장비가 필요 없는 경우가 많아요.",
        "evidence": "Players toss one stone in the air and pick up the others before catching it.",
        "tip": "4번은 'in autumn(가을)'을 놓친 함정이에요. 1번은 'team sport(팀 운동)'와 대조해서 확인하게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 survived의 의미로 가장 적절한 것은?",
        "options": [
          "사라졌다",
          "변했다",
          "멈추었다",
          "살아남았다, 계속 이어졌다"
        ],
        "answer": 3,
        "explanation": "전통 놀이가 '이렇게 오래 살아남은' 이유일지 모른다고 했으므로 '살아남다, 계속 이어지다'가 알맞아요.",
        "evidence": "Maybe that is why they have survived for so long.",
        "tip": "앞의 'are still loved today(오늘날에도 사랑받는다)'와 'for so long(이렇게 오래)'이 단서예요. '계속 이어져 왔다'는 긍정적인 뜻을 연결해 주세요."
      }
    ]
  },
  {
    "id": 57,
    "day": 29,
    "slot": 1,
    "topic": "환경",
    "level": "B1",
    "title": "The Life of a Plastic Bottle",
    "titleKo": "플라스틱 병의 일생",
    "text": "Every minute, people around the world buy about one million plastic bottles. Most of them are used just once and then thrown away. But where does a bottle go after you drop it in the trash?\n\nIf a plastic bottle is buried in a landfill, it can stay there for hundreds of years. Plastic does not break down like food or paper. Instead, sunlight and wind slowly break it into smaller and smaller pieces called microplastics. These tiny pieces can end up in rivers and oceans, where fish and birds mistake them for food.\n\nRecycling helps, but it is not a perfect solution. Only about 10 percent of plastic ever gets recycled. Also, making recycled plastic takes energy and water. That is why many experts say the most important word is not 'recycle' but 'refuse'—saying no to single-use plastic in the first place.\n\nSo next time you reach for a cold drink, think for a second. A {{reusable}} bottle may cost a little more today, but it saves a lot of trash tomorrow.",
    "translation": "매분 전 세계 사람들은 약 백만 개의 플라스틱 병을 삽니다. 그중 대부분은 한 번 쓰이고 버려집니다. 그런데 플라스틱 병은 쓰레기통에 버린 뒤 어디로 갈까요?\n\n플라스틱 병이 매립지에 묻히면 수백 년 동안 그곳에 남을 수 있습니다. 플라스틱은 음식이나 종이처럼 분해되지 않습니다. 대신 햇빛과 바람이 플라스틱을 서서히 부수어 점점 더 작은 조각들로 만들고, 이를 미세 플라스틱이라고 합니다. 이 작은 조각들은 강과 바다에 도달할 수 있는데, 그곳에서 물고기와 새들이 그것을 먹이로 착각합니다.\n\n재활용은 도움이 되지만 완벽한 해결책은 아닙니다. 플라스틱 중 재활용되는 것은 약 10퍼센트에 불과합니다. 또한 재활용 플라스틱을 만드는 데도 에너지와 물이 듭니다. 그래서 많은 전문가는 가장 중요한 단어가 '재활용'이 아니라 '거절'이라고 말합니다. 처음부터 일회용 플라스틱을 사지 않는 것입니다.\n\n그러니 다음에 차가운 음료수를 집으려 할 때 잠깐 생각해 보세요. 다시 쓸 수 있는 병은 오늘 조금 더 비쌀지 모르지만, 내일 훨씬 많은 쓰레기를 줄여 줍니다.",
    "vocab": [
      {
        "word": "throw away",
        "pos": "숙어",
        "meaning": "버리다",
        "tip": "are thrown away는 '버려진다'예요. throw-threw-thrown이에요."
      },
      {
        "word": "landfill",
        "pos": "명사",
        "meaning": "매립지",
        "tip": "buried in a landfill는 '매립지에 묻힌'이에요. 51번 지문에도 나왔어요."
      },
      {
        "word": "break down",
        "pos": "동사",
        "meaning": "분해되다",
        "tip": "does not break down은 '분해되지 않는다'예요. 17번 지문에서는 '분해하다'로 쓰였어요."
      },
      {
        "word": "microplastic",
        "pos": "명사",
        "meaning": "미세 플라스틱",
        "tip": "micro(아주 작은) + plastic(플라스틱)이에요."
      },
      {
        "word": "end up",
        "pos": "숙어",
        "meaning": "결국 ~에 이르다, ~에 도달하다",
        "tip": "can end up in rivers and oceans는 '결국 강과 바다에 이르게 된다'예요."
      },
      {
        "word": "recycle",
        "pos": "동사",
        "meaning": "재활용하다",
        "tip": "gets recycled는 '재활용된다'예요."
      },
      {
        "word": "reusable",
        "pos": "형용사",
        "meaning": "다시 쓸 수 있는",
        "tip": "re(다시) + usable(쓸 수 있는)이에요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "expert",
        "pos": "명사",
        "meaning": "전문가",
        "tip": "many experts say는 '많은 전문가가 말한다'예요. 33번 지문에도 나왔어요."
      }
    ],
    "grammar": [
      {
        "point": "수동태 (are used, are thrown away)",
        "quote": "Most of them are used just once and then thrown away.",
        "explain": "are used는 '사용된다', (are) thrown away는 '버려진다'라는 수동태입니다. 플라스틱 병은 사람들이 쓰고 버리는 대상이므로 be + 과거분사를 썼어요. and then 뒤에는 are가 생략되어 있어요.",
        "tip": "아이가 'thrown away 앞에 동사가 없어요'라고 느끼면, and then (are) thrown away에서 are가 생략된 것이라고 알려 주세요. '사람들이 병을 쓴다 → 병이 사용된다'로 바꿔 보게 하면 수동태가 자연스러워요."
      },
      {
        "point": "관계부사 where (장소 + where + 문장)",
        "quote": "These tiny pieces can end up in rivers and oceans, where fish and birds mistake them for food.",
        "explain": "where는 앞의 rivers and oceans를 받아 '그곳에서 물고기와 새가 그것을 먹이로 착각한다'처럼 장소를 설명해 주는 관계부사입니다. mistake A for B는 'A를 B로 착각하다'예요.",
        "tip": "아이가 where를 '어디'로만 읽으면, where를 'there'로 바꿔 'fish mistake them for food there'가 되는지 확인하게 해 주세요. '강과 바다 → 그곳에서'로 이어지는 흐름을 짚어 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "버려진 플라스틱 병이 환경에 남는 문제와 일회용 플라스틱을 줄여야 하는 이유",
          "재활용 센터 시설의 안전 수칙",
          "바다새의 먹이 종류와 서식지",
          "플라스틱 병을 만드는 공장의 생산 과정"
        ],
        "answer": 0,
        "explanation": "플라스틱 병이 매립지와 바다에 오래 남고 미세 플라스틱이 되는 문제(1~2문단), 재활용의 한계와 '거절하라'는 메시지(3문단), 다시 쓰는 병의 장점(4문단)을 다루고 있어요.",
        "evidence": "If a plastic bottle is buried in a landfill, it can stay there for hundreds of years. ... the most important word is not 'recycle' but 'refuse'",
        "tip": "3번째 문단의 'not recycle but refuse'가 글의 핵심 주장이에요. 'not A but B'를 찾아 밑줄 치게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "재활용 플라스틱을 만드는 데는 에너지와 물이 전혀 들지 않는다.",
          "플라스틱은 음식이나 종이처럼 빨리 분해되지 않고 수백 년 동안 남을 수 있다.",
          "미세 플라스틱은 물고기와 새가 먹지 않는다.",
          "플라스틱의 약 90퍼센트가 재활용된다."
        ],
        "answer": 1,
        "explanation": "둘째 문단에서 플라스틱이 음식·종이처럼 분해되지 않고 수백 년 동안 남을 수 있다고 했어요. 물고기와 새는 미세 플라스틱을 먹이로 착각하고, 재활용되는 것은 약 10퍼센트이며, 재활용에도 에너지와 물이 들어요.",
        "evidence": "Plastic does not break down like food or paper. ... If a plastic bottle is buried in a landfill, it can stay there for hundreds of years.",
        "tip": "4번은 '10 percent'를 '90퍼센트'로 바꾼 함정이에요. 퍼센트 숫자를 본문에서 찾아 동그라미 치게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 reusable의 의미로 가장 적절한 것은?",
        "options": [
          "값이 아주 비싼",
          "잘 깨지는",
          "다시 쓸 수 있는",
          "한 번만 쓰는"
        ],
        "answer": 2,
        "explanation": "한 번 쓰고 버리는 플라스틱 병 대신 '다시 쓸 수 있는' 병을 쓰자는 내용이므로 reusable이 알맞아요.",
        "evidence": "A reusable bottle may cost a little more today, but it saves a lot of trash tomorrow.",
        "tip": "re-(다시) + use(쓰다) + -able(~할 수 있는)로 나눠 보여 주세요. 앞 문장의 'single-use(한 번 쓰는)'와 반대되는 말이라는 점을 짚어 주면 좋아요."
      }
    ]
  },
  {
    "id": 58,
    "day": 29,
    "slot": 2,
    "topic": "일상",
    "level": "A2",
    "title": "The Benefits of Walking to School",
    "titleKo": "걸어서 학교 가기가 주는 좋은 점",
    "text": "Every morning, streets around schools are filled with cars dropping off students. Parents worry about safety, weather, and time. But some schools now ask families to try walking to school once a week. Why?\n\nWalking to school is a simple way to add exercise to a child's day. Experts say children should move at least 60 minutes a day. A twenty-minute walk morning and afternoon can easily include that. Exercise in the morning also helps students feel more awake and focused during class.\n\nWalking is good for the planet, too. Fewer cars mean less air pollution and less traffic around schools. The area in front of the school becomes safer for everyone, including younger children.\n\nAnd walking with friends is simply fun. Children talk about games, share jokes, and get to know neighbors they would not meet from inside a car. Some schools organize 'walking buses'—groups of children who walk together with a parent volunteer.\n\nOf course, not every family lives close enough to walk. But even walking a few stops instead of driving can {{make a difference}}.",
    "translation": "매일 아침 학교 주변 도로는 학생들을 내려 주는 차들로 가득합니다. 부모들은 안전과 날씨, 시간을 걱정합니다. 그러나 일부 학교는 이제 가정에 일주일에 한 번이라도 걸어서 등교해 보자고 권합니다. 왜일까요?\n\n걸어서 등교하는 것은 아이의 하루에 운동을 더하는 간단한 방법입니다. 전문가들은 아이들이 하루에 적어도 60분은 움직여야 한다고 말합니다. 아침저녁으로 20분씩 걷기만 해도 그것을 쉽게 채울 수 있습니다. 아침 운동은 또 학생들이 수업 시간 동안 더 깨어 있고 집중하도록 도와줍니다.\n\n걷기는 지구에도 좋습니다. 차가 줄면 대기 오염과 학교 주변 교통도 줄어듭니다. 학교 앞 공간은 어린아이들을 포함해 모두에게 더 안전해집니다.\n\n그리고 친구들과 함께 걷는 것은 그냥 즐겁습니다. 아이들은 게임 이야기를 나누고 농담을 주고받으며, 차 안에서는 만나지 못할 이웃과도 가까워집니다. 일부 학교는 '워킹 버스'를 운영합니다. 학부모 자원봉사자와 함께 걸어가는 아이들의 모임이에요.\n\n물론 모든 가정이 걸을 수 있을 만큼 가까이 살고 있지는 않습니다. 그러나 차를 타는 대신 몇 정거장만이라도 걸어가면 차이를 만들 수 있습니다.",
    "vocab": [
      {
        "word": "drop off",
        "pos": "숙어",
        "meaning": "(차로) 내려 주다",
        "tip": "cars dropping off students는 '학생을 내려 주는 차들'이에요."
      },
      {
        "word": "exercise",
        "pos": "명사",
        "meaning": "운동",
        "tip": "add exercise to a child's day는 '아이의 하루에 운동을 더하다'예요."
      },
      {
        "word": "focused",
        "pos": "형용사",
        "meaning": "집중하는, 집중력이 있는",
        "tip": "feel more awake and focused는 '더 깨어 있고 집중한다고 느끼다'예요."
      },
      {
        "word": "pollution",
        "pos": "명사",
        "meaning": "오염",
        "tip": "air pollution은 '대기 오염'이에요. pollute(오염시키다)와 함께 외워요."
      },
      {
        "word": "traffic",
        "pos": "명사",
        "meaning": "교통량, 차량",
        "tip": "셀 수 없는 명사예요. less traffic은 '교통량이 줄어든'이에요."
      },
      {
        "word": "volunteer",
        "pos": "명사",
        "meaning": "자원봉사자",
        "tip": "a parent volunteer는 '학부모 자원봉사자'예요. 44번 지문에서는 동사로 쓰였어요."
      },
      {
        "word": "make a difference",
        "pos": "숙어",
        "meaning": "차이를 만들다, 도움이 되다",
        "tip": "can make a difference는 '변화를 만들 수 있다'예요. 밑줄 친 표현 문제의 정답이에요."
      },
      {
        "word": "neighbor",
        "pos": "명사",
        "meaning": "이웃",
        "tip": "get to know neighbors는 '이웃과 친해지다'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 who (사람 + who + 동사)",
        "quote": "Some schools organize 'walking buses'—groups of children who walk together with a parent volunteer.",
        "explain": "who는 앞의 groups of children을 꾸며 '학부모 자원봉사자와 함께 걸어가는 아이들의 모임'이라는 뜻을 더합니다. who 절 안에서 주어 역할을 해요.",
        "tip": "아이가 대시(—) 뒤의 긴 명사구에 겁을 먹으면, 'walking buses = groups of children'이라는 설명이고 'who walk together ~'가 children을 꾸민다고 나눠 주세요. '워킹 버스는 버스가 아니라 함께 걷는 모임'이라는 점도 알려 주면 좋아요."
      },
      {
        "point": "fewer + 복수명사 / less + 셀 수 없는 명사 (더 적은)",
        "quote": "Fewer cars mean less air pollution and less traffic around schools.",
        "explain": "fewer는 셀 수 있는 복수명사(cars) 앞에, less는 셀 수 없는 명사(pollution, traffic) 앞에 씁니다. '차가 더 적다 → 공기 오염과 교통량이 더 적다'는 뜻이에요.",
        "tip": "아이가 fewer와 less를 헷갈리면, '손으로 셀 수 있으면 fewer, 물처럼 셀 수 없으면 less'라고 구별해 주세요. cars(셀 수 있음) vs pollution/traffic(셀 수 없음)으로 예를 들어 보면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "아이의 하루 운동량을 재는 방법",
          "등굣길 날씨에 맞는 옷차림",
          "학교 앞 교통 체증을 줄이는 신호등 설치법",
          "걸어서 학교 가기가 주는 여러 가지 좋은 점"
        ],
        "answer": 3,
        "explanation": "운동·집중력(2문단), 환경·안전(3문단), 친구와의 즐거움·이웃과의 친분(4문단) 등 걷는 등굣길의 여러 장점을 소개하고 있어요.",
        "evidence": "Walking to school is a simple way to add exercise to a child's day. ... Walking is good for the planet, too. ... And walking with friends is simply fun.",
        "tip": "2·3·4문단이 각각 다른 장점을 말하고 있어요. 각 문단의 첫 문장을 찾아 세 가지 장점으로 정리하게 해 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "아침에 운동하면 수업 시간에 더 깨어 있고 집중하는 데 도움이 된다.",
          "걸어서 등교하면 공기 오염과 학교 주변 교통이 늘어난다.",
          "워킹 버스는 아이들이 혼자서 조용히 걷는 모임이다.",
          "모든 가정이 걸을 수 있을 만큼 가까이 살고 있다."
        ],
        "answer": 0,
        "explanation": "둘째 문단에서 아침 운동이 수업 중 더 깨어 있고 집중하도록 돕는다고 했어요. 차가 줄면 오염과 교통이 줄고, 워킹 버스는 학부모 자원봉사자와 함께 걸으며, 모든 가정이 가까이 사는 것은 아니에요.",
        "evidence": "Exercise in the morning also helps students feel more awake and focused during class.",
        "tip": "2번은 'Fewer cars mean less air pollution(차가 적을수록 오염이 적다)'과 반대예요. 3번은 'with a parent volunteer'를 놓친 오답이에요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 make a difference의 의미로 가장 적절한 것은?",
        "options": [
          "거리를 재다",
          "차이를 만들다, 도움이 되다",
          "문제를 만들다",
          "값을 내다"
        ],
        "answer": 1,
        "explanation": "차를 타는 대신 몇 정거장이라도 걸어가면 '변화를 만들 수 있다(도움이 된다)'는 뜻이에요.",
        "evidence": "But even walking a few stops instead of driving can make a difference.",
        "tip": "make a difference는 '차이를 만든다' → '의미 있는 변화를 준다, 도움이 된다'는 긍정적인 표현이에요. 'even(심지어~만으로도)'이 붙어 있어 작은 노력도 도움이 된다는 뜻이에요."
      }
    ]
  },
  {
    "id": 59,
    "day": 30,
    "slot": 1,
    "topic": "기술",
    "level": "B1",
    "title": "The Future of Space Travel",
    "titleKo": "우주 여행의 미래",
    "text": "More than fifty years ago, humans first walked on the moon. Today, private companies, not just governments, are building rockets and sending people into space. Some even plan to fly tourists to the edge of space.\n\nHow will we travel in the future? Many scientists dream of building a base on the moon. Because the moon has water ice, astronauts could turn it into drinking water and even rocket fuel. The moon could also be a {{stepping stone}} for a much longer journey to Mars.\n\nA trip to Mars is much harder than a trip to the moon. Mars is about 225 million kilometers away, and the journey would take six to nine months. Astronauts would need food, water, and medical care for years. Scientists are studying how microgravity affects the human body and how to grow food on another planet.\n\nSpace travel is still dangerous and expensive. Yet every year, technology makes it safer and cheaper. In a few decades, the first people may walk on Mars. Would you like to be one of them?",
    "translation": "50여 년 전, 인류는 처음으로 달을 걸었습니다. 오늘날에는 정부뿐 아니라 민간 기업들도 로켓을 만들고 사람들을 우주로 보내고 있습니다. 어떤 기업은 관광객을 우주 가장자리까지 보내는 계획을 세우기도 합니다.\n\n앞으로 우리는 어떻게 여행하게 될까요? 많은 과학자는 달에 기지를 세우는 꿈을 꿉니다. 달에는 물 얼음이 있기 때문에 우주비행사들이 그것을 식수로, 심지어 로켓 연료로 바꿀 수 있습니다. 달은 화성으로 향하는 훨씬 긴 여정의 디딤돌이 될 수도 있습니다.\n\n화성 여행은 달 여행보다 훨씬 어렵습니다. 화성은 약 2억 2,500만 킬로미터 떨어져 있고, 여행에는 6~9개월이 걸릴 것입니다. 우주비행사들은 몇 년 동안 식량과 물, 의료 지원이 필요할 것입니다. 과학자들은 미세 중력이 인체에 어떤 영향을 미치는지, 그리고 다른 행성에서 식량을 어떻게 기를 수 있는지 연구하고 있습니다.\n\n우주 여행은 아직 위험하고 비쌉니다. 그러나 해마다 기술은 그것을 더 안전하고 더 저렴하게 만듭니다. 몇십 년 뒤에는 첫 사람들이 화성을 걷게 될지도 모릅니다. 그중 하나가 되고 싶나요?",
    "vocab": [
      {
        "word": "private",
        "pos": "형용사",
        "meaning": "민간의, 개인의",
        "tip": "private companies는 '민간 기업'이에요. 정부(governments)의 반대 역할이에요."
      },
      {
        "word": "rocket",
        "pos": "명사",
        "meaning": "로켓",
        "tip": "building rockets는 '로켓을 만드는 것'이에요."
      },
      {
        "word": "base",
        "pos": "명사",
        "meaning": "기지, 거점",
        "tip": "a base on the moon은 '달 기지'예요."
      },
      {
        "word": "stepping stone",
        "pos": "숙어",
        "meaning": "디딤돌, 발판",
        "tip": "더 큰 목표로 가기 위한 중간 단계라는 뜻이에요. 밑줄 친 표현 문제의 정답이에요."
      },
      {
        "word": "microgravity",
        "pos": "명사",
        "meaning": "미세 중력",
        "tip": "micro(아주 작은) + gravity(중력)예요. 우주에서는 중력이 아주 약해요."
      },
      {
        "word": "affect",
        "pos": "동사",
        "meaning": "영향을 미치다",
        "tip": "affects the human body는 '인체에 영향을 미친다'예요. effect(명사)와 구별해요."
      },
      {
        "word": "planet",
        "pos": "명사",
        "meaning": "행성",
        "tip": "on another planet은 '다른 행성에서'예요."
      },
      {
        "word": "decade",
        "pos": "명사",
        "meaning": "10년",
        "tip": "in a few decades는 '몇십 년 뒤에'예요. 9번 지문에도 나왔어요."
      }
    ],
    "grammar": [
      {
        "point": "접속사 because (이유) + could",
        "quote": "Because the moon has water ice, astronauts could turn it into drinking water and even rocket fuel.",
        "explain": "because는 '~이기 때문에'라는 이유를 이끄는 접속사입니다. 뒤에는 '달에는 물 얼음이 있기 때문에 → 우주비행사들이 식수나 로켓 연료로 바꿀 수 있다'는 가능성(could)이 이어져요. turn A into B는 'A를 B로 바꾸다'예요.",
        "tip": "아이가 왜 could를 썼는지 묻는다면, 아직 이루어진 일이 아니라 '할 수 있을 것이다'라는 가능성·상상의 표현이라고 설명해 주세요. '이유(because) → 가능성(could)'으로 두 덩어리로 나눠 읽게 하면 좋아요."
      },
      {
        "point": "간접의문문 (how + 주어 + 동사)",
        "quote": "Scientists are studying how microgravity affects the human body and how to grow food on another planet.",
        "explain": "how microgravity affects the human body는 '미세 중력이 인체에 어떻게 영향을 미치는지'라는 간접의문문으로 studying의 목적어 역할을 합니다. 직접 의문문 'How does microgravity affect ~?'와 달리 '의문사 + 주어 + 동사' 순서예요. how to grow는 '어떻게 기를지'라는 뜻이에요.",
        "tip": "아이가 'does가 없어요'라고 느끼면, 간접의문문은 다른 문장 안에 들어가므로 '의문사 + 주어 + 동사' 순서가 되고 does도 사라진다고 알려 주세요. 'How does it affect?' → 'how it affects'를 비교해 보여 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "우주 관광 상품의 가격 비교",
          "달 표면의 지형과 분화구 이름",
          "미래 우주 여행의 전망과 남아 있는 과제",
          "우주선 연료를 싸게 만드는 화학 공식"
        ],
        "answer": 2,
        "explanation": "민간 기업의 우주 진출과 달 기지·화성 여행의 가능성(1~3문단), 그리고 아직 위험하고 비싸다는 과제와 전망(4문단)을 다루고 있어요.",
        "evidence": "How will we travel in the future? ... A trip to Mars is much harder than a trip to the moon. ... Space travel is still dangerous and expensive.",
        "tip": "2번의 '분화구'와 4번의 '화학 공식'은 글에 없어요. 달과 화성 여행의 가능성·어려움을 함께 말한 선택지가 정답이에요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "화성 여행은 달 여행보다 훨씬 쉽다.",
          "화성까지는 약 6~9일이 걸린다.",
          "우주 여행은 이제 더 이상 위험하거나 비싸지 않다.",
          "달에는 물 얼음이 있어 식수나 로켓 연료로 바꿀 수 있다."
        ],
        "answer": 3,
        "explanation": "둘째 문단에서 달의 물 얼음을 식수나 로켓 연료로 바꿀 수 있다고 했어요. 화성 여행은 달보다 훨씬 어렵고, 6~9'개월'이 걸리며, 우주 여행은 아직 위험하고 비싸요.",
        "evidence": "Because the moon has water ice, astronauts could turn it into drinking water and even rocket fuel.",
        "tip": "2번은 'months(개월)'를 'days(일)'로 바꾼 함정이에요. 시간 단위를 정확히 읽게 해 주세요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 stepping stone의 의미로 가장 적절한 것은?",
        "options": [
          "디딤돌, 발판(중간 단계)",
          "도구 상자",
          "계단",
          "정거장"
        ],
        "answer": 0,
        "explanation": "달이 화성으로 향하는 '훨씬 긴 여정의 디딤돌(중간 발판)'이 될 수 있다고 했으므로 '디딤돌, 발판'이 알맞아요.",
        "evidence": "The moon could also be a stepping stone for a much longer journey to Mars.",
        "tip": "뒤의 'for a much longer journey to Mars(화성으로 향하는 훨씬 긴 여정을 위한)'가 단서예요. 긴 여정을 가는 도중에 밟는 돌이라는 이미지를 그려 보게 해 주세요."
      }
    ]
  },
  {
    "id": 60,
    "day": 30,
    "slot": 2,
    "topic": "짧은 이야기",
    "level": "A2",
    "title": "A Letter from the Future",
    "titleKo": "미래에서 온 편지",
    "text": "On her sixteenth birthday, Hana's grandmother gave her a small envelope. 'Your great-grandmother wrote this for you when you were born,' she said. 'She asked us to give it to you when you turned sixteen.'\n\nHana opened it carefully. Inside was one page of old, yellow paper. The handwriting was small but beautiful. 'Dear Hana, I am writing this in the spring when you are only three days old. I do not know what the world will look like when you read this. Maybe you will have flying cars, or maybe you will still ride bicycles like me. Whatever happens, I hope you will always be {{curious}}. Ask questions. Read books. And do not be afraid of making mistakes.'\n\nHana read the letter three times. Then she looked at her grandmother, whose eyes were wet. 'She would have loved you,' Grandma said softly.\n\nThat night, Hana sat at her desk and began to write another letter—one for her own grandchild to read many years from now.",
    "translation": "하나의 열여섯 번째 생일에, 할머니가 작은 봉투 하나를 건네주셨다. \"네 증조할머니가 네가 태어났을 때 써 둔 거란다.\" 할머니가 말씀하셨다. \"네가 열여섯이 되면 너에게 주라고 하셨어.\"\n\n하나는 조심스럽게 봉투를 열었다. 안에는 낡고 누렇게 바랜 종이 한 장이 들어 있었다. 글씨는 작았지만 아름다웠다. \"사랑하는 하나야, 나는 네가 태어난 지 이제 사흘밖에 안 된 봄에 이 편지를 쓴단다. 네가 이 글을 읽을 때 세상이 어떤 모습일지 나는 모르겠구나. 어쩌면 하늘을 나는 자동차가 있을지, 아니면 너도 나처럼 아직 자전거를 타고 있을지도 모르지. 무슨 일이 있어도, 나는 네가 늘 호기심이 많기를 바란다. 질문하렴. 책을 읽으렴. 그리고 실수하는 것을 두려워하지 마렴.\"\n\n하나는 그 편지를 세 번이나 읽었다. 그리고 나서 눈이 젖어 있는 할머니를 바라보았다. \"증조할머니는 너를 분명히 사랑하셨을 거야.\" 할머니가 나직이 말씀하셨다.\n\n그날 밤, 하나는 책상에 앉아 또 다른 편지를 쓰기 시작했다. 훗날 자신의 손자나 손녀가 읽을 편지였다.",
    "vocab": [
      {
        "word": "envelope",
        "pos": "명사",
        "meaning": "봉투",
        "tip": "gave her a small envelope는 '작은 봉투를 주었다'예요. 40번 지문에도 나왔어요."
      },
      {
        "word": "handwriting",
        "pos": "명사",
        "meaning": "필체, 글씨",
        "tip": "The handwriting was small but beautiful은 '글씨가 작지만 아름다웠다'예요."
      },
      {
        "word": "curious",
        "pos": "형용사",
        "meaning": "호기심이 많은",
        "tip": "always be curious는 '늘 호기심이 많다'예요. 밑줄 친 단어 문제의 정답이에요."
      },
      {
        "word": "be afraid of",
        "pos": "숙어",
        "meaning": "~을 두려워하다",
        "tip": "do not be afraid of making mistakes는 '실수하는 것을 두려워하지 마라'예요."
      },
      {
        "word": "mistake",
        "pos": "명사",
        "meaning": "실수, 잘못",
        "tip": "making mistakes는 '실수하기'예요."
      },
      {
        "word": "whatever",
        "pos": "대명사",
        "meaning": "무엇이든, 무슨 일이 있어도",
        "tip": "Whatever happens는 '무슨 일이 일어나든'이에요."
      },
      {
        "word": "whose",
        "pos": "대명사",
        "meaning": "~의, 누구의",
        "tip": "her grandmother, whose eyes were wet은 '눈이 젖어 있는 할머니'예요."
      },
      {
        "word": "grandchild",
        "pos": "명사",
        "meaning": "손주(손자·손녀)",
        "tip": "her own grandchild는 '그녀 자신의 손주'예요."
      }
    ],
    "grammar": [
      {
        "point": "관계대명사 whose (~의)",
        "quote": "Then she looked at her grandmother, whose eyes were wet.",
        "explain": "whose는 '~의'라는 뜻으로 뒤의 명사(eyes)를 꾸미며, 앞의 사람(her grandmother)에게 속해 있음을 나타냅니다. '눈이 젖어 있는 할머니'라는 뜻이에요.",
        "tip": "아이가 whose를 '누구의'라는 의문사로만 알면, 앞에 사람이 있고 콤마 뒤에 오면 '그 사람의 ~'로 이어 주는 관계대명사라고 알려 주세요. 'her grandmother's eyes were wet' 두 문장을 하나로 합친 것이라고 보여 주면 쉬워요."
      },
      {
        "point": "복합관계대명사 whatever (~하는 무엇이든)",
        "quote": "Whatever happens, I hope you will always be curious.",
        "explain": "whatever는 '무슨 일이 일어나든'이라는 뜻으로 whatever happens는 하나의 절처럼 쓰입니다. 바로 뒤의 hope는 '~을 바란다'이고, I hope (that) you will ~처럼 that이 생략된 구조예요.",
        "tip": "아이가 'whatever와 what의 차이'를 묻는다면, what은 '무엇'을 묻거나 '~한 것'을 가리키고, whatever는 '무엇이든 상관없이'라는 뜻이라고 알려 주세요. no matter what과 같은 뜻이라고 짝지어 보여 주면 좋아요."
      }
    ],
    "questions": [
      {
        "type": "main",
        "prompt": "이 글의 주제로 가장 적절한 것은?",
        "options": [
          "옛날 손글씨를 예쁘게 쓰는 연습법",
          "증조할머니가 남긴 편지의 내용과 그 뜻을 이어받은 하나의 결심",
          "미래에 날아다니는 자동차의 원리",
          "열여섯 살 생일 파티를 준비하는 방법"
        ],
        "answer": 1,
        "explanation": "열여섯 살 생일날 증조할머니가 남긴 편지를 읽고 호기심과 질문·독서를 권하는 말씀을 받아들인 하나가, 훗날 자신의 손주에게 또 편지를 쓰기 시작하는 이야기예요.",
        "evidence": "Inside was one page of old, yellow paper. ... That night, Hana sat at her desk and began to write another letter—one for her own grandchild to read many years from now.",
        "tip": "3번의 '날아다니는 자동차'는 편지 속 상상일 뿐이에요. 마지막 문장 '또 다른 편지를 쓰기 시작했다'가 글의 중심이라는 점을 짚어 주세요."
      },
      {
        "type": "detail",
        "prompt": "윗글의 내용과 일치하는 것은?",
        "options": [
          "증조할머니는 편지에서 질문하지 말고 조용히 있으라고 했다.",
          "하나는 편지를 읽고 할머니에게 답장을 썼다.",
          "하나는 열여섯 살 생일에 증조할머니가 남긴 편지를 받았다.",
          "편지는 하나가 세 살 때 쓰인 것이다."
        ],
        "answer": 2,
        "explanation": "할머니가 하나의 열여섯 번째 생일에 증조할머니가 남긴 편지를 전해 주었어요. 편지는 하나가 태어난 지 사흘째에 쓰였고, 증조할머니는 질문하고 책을 읽으라고 했으며, 하나는 훗날 자신의 손주에게 쓸 편지를 썼어요.",
        "evidence": "On her sixteenth birthday, Hana's grandmother gave her a small envelope. 'Your great-grandmother wrote this for you when you were born,'",
        "tip": "4번은 'three days old(태어난 지 사흘)'를 '세 살'로 바꾼 함정이에요. 1번은 'Ask questions(질문하렴)'과 반대예요."
      },
      {
        "type": "vocab",
        "prompt": "문맥상 밑줄 친 curious의 의미로 가장 적절한 것은?",
        "options": [
          "게으른",
          "조용한",
          "부끄러워하는",
          "호기심이 많은"
        ],
        "answer": 3,
        "explanation": "뒤에 이어지는 '질문을 많이 하고, 책을 읽으라'는 말씀이 호기심과 연결되므로 '호기심이 많은'이 알맞아요.",
        "evidence": "Whatever happens, I hope you will always be curious. Ask questions. Read books.",
        "tip": "바로 뒤의 'Ask questions(질문하렴)'이 curious의 뜻을 알려 주는 단서예요. '궁금한 게 많아 질문한다'는 흐름을 연결해 주세요."
      }
    ]
  }
];
