"use strict";
// 요금제 추천(advisor) 문구·선택지 4개 언어 데이터.
// 구조 키는 언어별로 같고, 값만 번역합니다. advisor.js가 locale에 맞는 묶음을 골라 씁니다.
const ADVISOR_STRINGS = {
  ko: {
    ui: {
      stepLabel: (n, total) => `${n} / ${total}`,
      progressAria: "추천 진행 단계",
      next: "다음",
      prev: "이전",
      reset: "다시 답하기",
      apply: "계산기에 적용",
      applied: "추천 조합을 계산기에 적용했어요. 아래 결과에서 번들·중복 절약까지 확인하세요.",
      titles: {ai: "추천 조합", ott: "OTT · 멤버십 추천 조합", both: "AI + OTT 통합 추천", beginner: "무료로 시작하기"},
      reason: "추천 이유",
      exclude: "제외",
      include: "다시 포함",
      requiredBadge: "필수",
      requiredTitle: "요금제를 찾기 전에 꼭 포함해야 할 서비스가 있나요?",
      requiredHint: "여러 개를 고를 수 있어요. 정해진 서비스가 없다면 바로 다음으로 넘어가세요.",
      beginnerEntryTitle: "AI 처음 써요",
      beginnerEntryDesc: "하고 싶은 일을 고르면 무료 시작안과 예산에 맞는 플랜을 찾아드려요.",
      official: "공식 요금 확인 ↗",
      officialStart: "공식 사이트에서 시작하기 ↗",
      perMonth: "월",
      customBudget: "직접 입력",
      customBudgetPlaceholder: "월 예산",
      noItems: "이 예산으로는 추천할 수 있는 조합이 없어요. 예산을 조금 올리거나 조건을 바꿔 보세요.",
      rateNote: "환율을 확인하기 전에는 다른 통화의 유료 플랜을 예산 추천에 포함하지 않아요.",
      budgetFit: "선택한 조건과 예산에 맞춰 우선순위가 높은 조합을 골랐어요. 예산에 여유가 있으면 남은 금액이 표시돼요.",
      summaryAi: "AI 예상 월",
      summaryOtt: "OTT 예상 월",
      summaryBudget: "예산",
      summaryLeft: "남은 예산",
      summarySaving: "번들·중복 절약",
      summaryActual: "실제 부담",
      summaryTotal: "예상 월 합계",
      tipsTitle: "절약 팁",
      requiredPre: "설문 시작 전에 필수로 지정한 서비스예요.",
      requiredPick: "설문에서 필수로 지정한 서비스예요.",
      beginnerTipStrong: "먼저 무료 플랜으로 실제 작업을 한 번 해보세요.",
      beginnerTipText: "예산은 필요할 때 쓸 수 있는 상한선이에요.",
      beginnerPaidTitle: "예산 안에서 고를 수 있는 유료 플랜",
      beginnerPaidNone: "선택한 작업에 맞는 유료 플랜이 현재 예산 안에 없어요.",
      beginnerPaidExchange: "환율을 확인하면 다른 통화의 유료 플랜도 비교해요.",
      beginnerPaidNote: "무료 사용 한도가 부족할 때 고려할 수 있는 유료 입문 조합이에요.",
      firstTaskTitle: "오늘 해볼 것",
      upgradeTitle: "언제 유료로 바꿀까요?",
      upgradeText: "무료 한도 때문에 같은 작업이 반복해서 멈추거나, 꼭 필요한 기능이 유료일 때 비교해 보세요.",
      lowerPlan: "한도를 자주 넘기지 않는다면 더 저렴한 플랜도 확인해 보세요.",
      chosenByBudget: "이 등급은 선택한 작업에 맞는 서비스 중 예산에 가까운 조합을 기준으로 골랐어요.",
      elevenNote: "직접 녹음하거나 편집 앱의 음성을 쓴다면 이 서비스를 제외해도 돼요.",
      affiliateNote: "제휴 링크 · 이 링크로 결제하면 운영자가 수수료를 받을 수 있어요.",
      elevenCta: "ElevenLabs 시작하기 ↗",
      excludeName: name => name + "을(를) 제외할까요?",
      excludeRequired: "설문에서 필수로 지정한 서비스예요.",
      excludeReason: text => (text ? text + " 조건으로 추천한 서비스예요." : "선택한 조건으로 추천한 서비스예요."),
      excludeSaving: amount => "제외하면 월 " + amount + " 줄어들어요."
    },
    branch: {
      title: "어떤 구독 추천을 원하세요?",
      hint: "고르신 유형에 맞춰 질문이 이어져요. 나중에 다시 고를 수 있어요.",
      options: [
        ["ai", "🤖 AI 서비스", "챗봇 · 코딩 · 이미지 · 영상 등 AI 툴 맞춤 추천"],
        ["ott", "🎬 OTT · 멤버십", "영상 · 음악 · 쇼핑 멤버십 맞춤 추천"],
        ["both", "🔥 둘 다 추천", "AI + OTT를 한 번에 통합 추천"]
      ]
    },
    ai: {
      main: {
        title: "AI로 평소에 어떤 일을 하나요?",
        hint: "가장 자주 하는 일 하나를 골라주세요.",
        options: [
          ["daily", "일상 질문이나 간단한 정보 검색"],
          ["work", "문서 작성·요약이나 업무 자료 정리"],
          ["research", "출처를 확인하는 조사·리서치"],
          ["build", "코드 작성"],
          ["creative", "영상·사진 생성"]
        ]
      },
      hobby: {
        title: "앞으로 더 해보고 싶은 일이 있나요?",
        options: {
          photo: "사진·이미지 생성", video: "AI 영상 제작 · 음성·내레이션 포함",
          code: "바이브코딩·앱 만들기", game: "게임 제작", music: "작곡·음악", none: "지금 하던 일 위주",
          mcp: "MCP로 외부 도구 연결하기"
        }
      },
      hobbyTitles: {
        daily: "일상 질문 외에 어떤 기능도 써보고 싶나요?",
        work: "문서 작성이나 자료 정리 외에 어떤 결과물도 만들고 싶나요?",
        research: "조사한 내용을 다음에 어떻게 활용하고 싶나요?",
        build: "코드를 써서 어떤 프로젝트를 만들고 있나요?",
        creative: "어떤 콘텐츠를 만들고 싶나요?"
      },
      contextual: {
        work: {photo: "발표 자료나 홍보용 이미지 만들기", video: "교육·안내 영상과 내레이션 만들기", code: "반복 업무를 자동화하는 도구 만들기"},
        research: {photo: "조사 결과를 설명하는 이미지 만들기", video: "조사 내용을 내레이션 영상으로 만들기", code: "자료 수집이나 정리를 코드로 자동화하기"},
        build: {code: "웹사이트·앱 기능 구현하기", mcp: "MCP로 외부 도구 연결해 개발하기", game: "게임 프로토타입 만들기", photo: "프로젝트용 이미지 만들기", video: "데모 영상과 내레이션 만들기"},
        creative: {video: "AI 영상과 음성·내레이션 만들기", photo: "사진·일러스트 생성하고 편집하기", music: "배경음악 만들기"}
      },
      freq: {
        title: "얼마나 자주 쓰고, 어디서 막히나요?",
        options: [["light", "가끔 써요. 무료 한도로 충분해요"], ["regular", "자주 쓰지만, 가끔 한도나 기능이 아쉬워요"], ["heavy", "거의 매일 쓰고, 한도나 기능 때문에 작업이 자주 멈춰요"]],
        titles: {
          daily: "일상 질문을 할 때 무료 사용 한도가 얼마나 자주 부족한가요?",
          work: "메일이나 문서 작업이 AI 한도 때문에 얼마나 자주 끊기나요?",
          research: "자료를 찾고 출처를 확인하는 작업은 얼마나 자주 하나요?",
          build: "코드 작성과 디버깅에 AI를 얼마나 자주 쓰나요?",
          creative: "영상이나 사진을 보통 어느 정도 만드나요?"
        },
        labels: {
          daily: ["가끔 질문해요. 무료 한도로 충분해요", "자주 질문하고 가끔 한도에 닿아요", "거의 매일 쓰고 한도 때문에 질문이 자주 끊겨요"],
          work: ["가끔 초안을 만들거나 문서 한두 개를 요약해요", "매주 문서를 다루고 가끔 파일이나 사용량이 부족해요", "거의 매일 여러 문서를 다루고 한도에 자주 닿아요"],
          research: ["가끔 한두 출처만 확인해요", "매주 여러 출처를 비교해요", "거의 매일 긴 자료를 비교하고 심층 검색 한도에 자주 닿아요"],
          build: ["짧은 코드나 오류 메시지를 가끔 물어봐요", "매주 기능을 구현하거나 기존 코드를 고쳐요", "거의 매일 여러 파일을 편집하고 한도에 자주 닿아요"],
          creative: ["가끔 몇 장이나 짧은 영상 한두 컷을 시험해요", "매주 콘텐츠를 만들고 가끔 생성 한도가 부족해요", "거의 매일 여러 버전을 만들고 크레딧이 자주 부족해요"]
        }
      },
      budget: {
        title: "AI 구독에 월 얼마까지 쓸 생각인가요?",
        titles: {
          daily: "일상에서 쓸 AI 구독에 월 얼마까지 쓸 생각인가요?",
          work: "업무용 AI 구독에 월 얼마까지 쓸 생각인가요?",
          research: "검색·리서치 도구에 월 얼마까지 쓸 생각인가요?",
          build: "코딩·개발 도구에 월 얼마까지 쓸 생각인가요?",
          creative: "영상·사진 등 제작 도구에 월 얼마까지 쓸 생각인가요?"
        }
      },
      beginner: {
        title: "AI로 무엇을 해보고 싶나요?",
        hint: "하고 싶은 작업을 모두 골라주세요.",
        options: [
          ["daily", "궁금한 걸 묻거나 글을 다듬고 싶어요"],
          ["work", "메일을 쓰거나 긴 문서를 정리하고 싶어요"],
          ["research", "정보를 찾고 출처도 확인하고 싶어요"],
          ["code", "홈페이지나 간단한 앱을 만들고 싶어요"],
          ["photo", "사진이나 일러스트를 만들고 싶어요"],
          ["video", "쇼츠에 넣을 영상과 목소리를 만들고 싶어요"],
          ["music", "영상에 넣을 배경음악을 만들고 싶어요"]
        ]
      },
      uses: {
        daily: "일상 질문·정보 검색", work: "문서 작성·자료 정리", research: "자료 조사와 출처 확인",
        build: "코드 작성과 디버깅", code: "바이브코딩·앱 제작", game: "게임 프로토타입 제작",
        creative: "영상·사진 제작", video: "AI 영상 컷 생성", voice: "영상용 음성·내레이션 제작",
        photo: "이미지 생성·편집", music: "작곡·배경음악 제작", alternateVideo: "별도 영상 컷 생성",
        editVideo: "영상 편집·자막", editCode: "개발 도구 연결과 프로젝트 편집", reviewCode: "구현 계획과 테스트 검토"
      },
      firstTasks: {
        daily: "실제로 궁금한 질문 하나를 입력하고, 답에서 모르는 용어를 다시 물어보세요.",
        work: "개인정보를 뺀 메모를 넣고 이메일 초안이나 세 줄 요약을 부탁해 보세요.",
        research: "조사할 주제 하나를 검색하고, 답에 붙은 출처 두 개를 직접 열어보세요.",
        creative: "같은 장면 설명을 두 가지 분위기로 바꿔 결과를 비교해 보세요.",
        code: "작은 기능 하나를 코드로 만들어 보고 브라우저에서 직접 실행해 보세요.",
        photo: "같은 이미지 설명을 두 가지 분위기로 바꿔 결과를 비교해 보세요.",
        video: "장면 하나를 문장으로 설명해 짧은 영상 컷을 만들어 보세요.",
        music: "장르와 분위기를 짧게 적고 배경음악을 만들어 보세요."
      },
      reasons: {
        daily: "일상 질문에는 무료로 시작하세요. 한도 때문에 질문을 자주 끊어야 한다면 사용량을 일주일 기록하고 Plus를 검토하세요.",
        work: "메일·문서 작업을 먼저 무료로 시험하세요. Google 저장공간도 필요하고 무료 한도가 자주 부족하면 AI Plus의 번들을 살펴보세요.",
        research: "검색 결과에 붙은 출처를 열어 원문과 답변을 비교하세요. 심층 검색 한도가 실제로 반복해서 부족할 때 Pro를 고려하세요.",
        build: "구현 계획을 세우거나 오류 원인을 찾을 때 쓰기 좋아요. 수정 범위를 작게 나누고 변경한 코드마다 테스트를 실행해 보세요.",
        creative: "무료 크레딧으로 짧은 컷 한두 개를 만들어 보세요. 반복 제작할 때는 편집 앱까지 함께 계산하세요.",
        photo: "무료 생성분으로 원하는 스타일을 시험하세요. 반복 생성이 필요한 경우 Standard의 생성 크레딧과 편집 기능을 확인하세요.",
        video: "무료 크레딧으로 짧은 컷 한두 개를 만들어 보세요. 반복 제작할 때는 Standard에서 몇 초까지 만들 수 있는지, 재생성에 드는 크레딧까지 계산하세요.",
        videoStudio: "영상·숏폼 제작을 고르면 가장 먼저 볼 서비스예요. 70개 이상의 이미지·영상 모델과 편집기, 캐릭터 레퍼런스가 한 계정에 있고, 무료 100 크레딧으로 시작해 Standard에서는 워터마크 없이 10분까지 만들 수 있어요.",
        code: "작은 저장소에서 한 기능을 구현하고 테스트해 보세요. 커밋과 테스트를 직접 확인하고, 반복 사용량이 충분할 때 Pro를 고려하세요.",
        game: "Godot 같은 엔진에서 조작과 승패가 들어간 작은 프로토타입을 먼저 만드세요. GitHub Copilot은 코드 작성과 디버깅에 쓰고, 게임의 동작은 엔진에서 검증하세요.",
        music: "장르와 분위기를 바꿔 곡을 만들어 보고, 상업 프로젝트라면 배포 전에 선택한 플랜의 이용 조건을 확인하세요.",
        voice: "짧은 대본으로 발음과 속도를 시험하세요. 게시나 상업 이용 전에는 선택한 플랜의 라이선스를 확인하세요.",
        alternateVideo: "이미지를 움직이는 장면이나 Runway와 다른 결과가 필요한 컷을 생성할 때 활용해 보세요.",
        editVideo: "생성한 영상과 내레이션을 타임라인에서 합치고, 자막을 붙여 내보낼 때 활용해 보세요.",
        editCode: "프로젝트 안에서 파일을 편집하고 테스트하며 개발 도구 연결을 관리하는 용도예요.",
        reviewCode: "구현 계획과 테스트 결과를 검토할 때 보조 도구로 쓸 수 있어요. 기존 개발 플랜으로 충분하다면 빼도 괜찮아요."
      }
    },
    ott: {
      content: {
        title: "주로 즐기는 콘텐츠를 모두 골라주세요",
        hint: "여러 개를 고를 수 있어요.",
        options: [
          ["kr", "한국 드라마·예능"],
          ["global", "해외 시리즈·오리지널"],
          ["movie", "영화·애니메이션"],
          ["music", "음악 감상"],
          ["shopping", "쇼핑·배달 혜택"]
        ]
      },
      quality: {
        title: "광고와 화질은 어디까지 괜찮으세요?",
        hint: "같은 콘텐츠라도 등급에 따라 월 요금이 달라져요.",
        options: [
          ["ad", "가성비 광고형 OK", "가장 저렴한 광고형으로 맞춰요"],
          ["standard", "깔끔한 무광고 스탠다드", "광고 없이 보통 화질로 봐요"],
          ["premium", "4K 프리미엄", "4K·동시 시청까지 넉넉하게"]
        ]
      },
      owned: {
        title: "이미 쓰고 있거나 함께 쓸 멤버십이 있나요?",
        hint: "여러 개를 고를 수 있어요. 번들 혜택을 계산에 반영해요.",
        options: [
          ["none", "없어요"],
          ["naver", "네이버 멤버십"],
          ["coupang", "쿠팡 와우"],
          ["youtube", "유튜브 프리미엄"],
          ["spotify", "스포티파이"]
        ]
      },
      budget: {
        title: "OTT·멤버십에 월 얼마까지 쓸 생각인가요?",
        presets: [10000, 20000, 30000, 50000, 80000, 150000]
      },
      reasons: {
        owned: "이미 쓰고 있는 멤버십이라 그대로 두고, 겹치는 부분만 정리했어요.",
        kr: "tvN·JTBC 예능과 한국 드라마 신작이 가장 빠르게 올라와요.",
        wavve: "KBS·SBS·MBC 지상파 예능과 드라마 다시보기가 강해요.",
        global: "한국·해외 오리지널과 영화까지 가장 넓게 커버해요.",
        disney: "디즈니·마블·스타워즈 오리지널과 가족 콘텐츠에 강해요.",
        movie: "영화와 애니메이션, 평점 기반 탐색에 좋아요.",
        music: "음악만 놓고 보면 가장 무난한 선택이에요.",
        shopping: "쿠팡플레이 콘텐츠와 무료배달·반품 혜택을 함께 챙겨요.",
        naverplus: "넷플릭스 광고형과 스포티파이 베이직이 붙어 실제 값어치가 커요.",
        netflixNaver: "네이버 멤버십 콘텐츠 혜택으로 광고형을 추가 요금 없이 볼 수 있어요.",
        musicOwned: "유튜브 프리미엄에 유튜브 뮤직이 포함돼 있어 따로 음악 구독을 더하지 않았어요.",
        coupangOwned: "이미 쓰는 와우 멤버십으로 쿠팡플레이와 무료배달이 따라와요."
      },
      tips: {
        naverAd: price => "네이버 멤버십의 콘텐츠 혜택으로 넷플릭스 광고형 스탠다드를 추가 요금 없이 볼 수 있어요. 넷플릭스에 따로 내던 " + price + "을 아끼는 셈이에요.",
        naverUpgrade: o => "네이버 멤버십에서 넷플릭스 " + o.plan + "(으)로 올리면 월 " + o.fee + "만 더 내면 돼요. 정가 " + o.price + "보다 " + o.saving + " 저렴해요.",
        tvingWavveSave: o => "티빙·웨이브 더블 이용권을 쓰면 지금 조합보다 월 " + o.saving + " 저렴해요.",
        tvingWavveCheck: o => "티빙과 웨이브를 함께 본다면 더블 이용권(광고형 " + o.ad + ", 스탠다드 " + o.standard + ")이 개별 결제보다 저렴해요.",
        coupang: "쿠팡 와우에는 쿠팡플레이(HBO·최신 영화)와 쿠팡이츠 무료배달이 포함돼 있어요. OTT를 따로 결제하기 전에 겹치는 콘텐츠를 확인하세요.",
        youtubeSpotify: "유튜브 프리미엄에 유튜브 뮤직 프리미엄이 포함돼 있어요. 스포티파이와 음악 구독이 겹치니 하나만 남기는 걸 검토하세요.",
        tvingApple: "티빙 프리미엄에는 Apple TV+ 콘텐츠가 포함돼 있어요. Apple TV를 따로 결제하지 않아도 됩니다.",
        youtubeMusic: "유튜브 프리미엄 하나로 영상과 음악을 같이 써요. 유튜브 뮤직 프리미엄이 포함돼 있어요.",
        naverAnnual: "네이버 멤버십은 연간 결제로 바꾸면 월 환산 3,900원까지 내려가요.",
        yearly: "연 결제 옵션이 있는 서비스는 월 환산 금액이 더 낮아져요. 해지 위약금과 이용 기간을 함께 확인하세요.",
        budgetTight: "예산에 맞춰 우선순위가 높은 항목만 담았어요. 아래에서 조건을 바꾸면 다시 계산해 드려요.",
        noBudget: "이 예산에는 광고형으로 낮추거나 한 서비스만 담는 편이 좋아요."
      }
    }
  },

  en: {
    ui: {
      stepLabel: (n, total) => `${n} / ${total}`,
      progressAria: "Recommendation progress",
      next: "Next",
      prev: "Back",
      reset: "Start over",
      apply: "Apply to calculator",
      applied: "Your picks are now in the calculator. Check the bundle and overlap savings in the results below.",
      titles: {ai: "Recommended combination", ott: "Recommended OTT & membership combination", both: "Combined AI + OTT recommendation", beginner: "Start for free"},
      reason: "Why this pick",
      exclude: "Remove",
      include: "Add back",
      requiredBadge: "Required",
      requiredTitle: "Any services that must be included before we start?",
      requiredHint: "Pick as many as you need. If nothing is fixed, just continue.",
      beginnerEntryTitle: "New to AI",
      beginnerEntryDesc: "Tell us what you want to do and we will suggest a free start and a plan that fits your budget.",
      official: "Check official pricing ↗",
      officialStart: "Start on the official site ↗",
      perMonth: "per month",
      customBudget: "Enter my own",
      customBudgetPlaceholder: "Monthly budget",
      noItems: "No combination fits this budget. Raise the budget a little or change your answers.",
      rateNote: "Until exchange rates load, paid plans billed in other currencies are left out of the budget match.",
      budgetFit: "We picked the highest-priority combination that fits your answers and budget. Any unspent budget is shown too.",
      summaryAi: "AI monthly",
      summaryOtt: "OTT monthly",
      summaryBudget: "Budget",
      summaryLeft: "Left",
      summarySaving: "Bundle & overlap savings",
      summaryActual: "You would pay",
      summaryTotal: "Monthly total",
      tipsTitle: "Saving tips",
      requiredPre: "You marked this service as required.",
      requiredPick: "This service was marked as required in the questions.",
      beginnerTipStrong: "Try a real task on the free plan first.",
      beginnerTipText: "Treat the budget as a ceiling you can use when you need it.",
      beginnerPaidTitle: "Paid plans that fit your budget",
      beginnerPaidNone: "No paid plan for the work you picked fits this budget yet.",
      beginnerPaidExchange: "Once rates load, paid plans in other currencies can be compared too.",
      beginnerPaidNote: "Entry-level paid picks to consider when free limits run out.",
      firstTaskTitle: "Try this today",
      upgradeTitle: "When to move to paid",
      upgradeText: "Compare once the same task keeps stopping on free limits, or a feature you really need is paid only.",
      lowerPlan: "If you rarely hit the limit, check the cheaper plan too:",
      chosenByBudget: "This tier was chosen as the closest fit to your budget among services for the tasks you picked.",
      elevenNote: "If you record your own voice or use your editing app's voices, you can remove this service.",
      affiliateNote: "Affiliate link · we may earn a commission if you subscribe through this link.",
      elevenCta: "Start with ElevenLabs ↗",
      excludeName: name => "Remove " + name + "?",
      excludeRequired: "This service was marked as required.",
      excludeReason: text => (text ? "Recommended for: " + text + "." : "Recommended from your answers."),
      excludeSaving: amount => "Removing it saves " + amount + " a month."
    },
    branch: {
      title: "What would you like a recommendation for?",
      hint: "The questions adapt to your choice. You can change it later.",
      options: [
        ["ai", "🤖 AI services", "Chatbots, coding, image and video tools"],
        ["ott", "🎬 OTT · memberships", "Streaming, music and shopping memberships"],
        ["both", "🔥 Both", "One combined AI + OTT recommendation"]
      ]
    },
    ai: {
      main: {
        title: "What do you usually do with AI?",
        hint: "Pick the task you do most often.",
        options: [
          ["daily", "Everyday questions and quick searches"],
          ["work", "Writing, summaries and work documents"],
          ["research", "Research that checks its sources"],
          ["build", "Writing code"],
          ["creative", "Making video and images"]
        ]
      },
      hobby: {
        title: "Anything else you would like to try?",
        options: {
          photo: "Photos and image generation", video: "AI video, including voice-over",
          code: "Vibe coding and app building", game: "Game making", music: "Music and composition", none: "Keep to what I do now",
          mcp: "Connecting outside tools with MCP"
        }
      },
      hobbyTitles: {
        daily: "Which other features would you like to try?",
        work: "What else would you like to produce beyond documents?",
        research: "How will you use what you research?",
        build: "What are you building with code?",
        creative: "What kind of content do you want to make?"
      },
      contextual: {
        work: {photo: "Images for decks and promotions", video: "Training and how-to videos with narration", code: "Tools that automate repetitive work"},
        research: {photo: "Images that explain your findings", video: "Narrated videos of your research", code: "Code that collects and organizes sources"},
        build: {code: "Website and app features", mcp: "Connecting outside tools with MCP", game: "A game prototype", photo: "Images for your project", video: "Demo videos with narration"},
        creative: {video: "AI video with voice and narration", photo: "Photos and illustrations, edited", music: "Background music"}
      },
      freq: {
        title: "How often do you use it, and where does it stall?",
        options: [["light", "Now and then. The free tier is enough"], ["regular", "Often, but limits or features sometimes fall short"], ["heavy", "Almost daily, and limits or features keep stopping my work"]],
        titles: {
          daily: "How often do free limits get in the way of everyday questions?",
          work: "How often do AI limits interrupt your mail and document work?",
          research: "How often do you search and check sources?",
          build: "How often do you use AI for coding and debugging?",
          creative: "How much video or imagery do you usually make?"
        },
        labels: {
          daily: ["I ask now and then. Free limits are enough", "I ask often and sometimes hit the limit", "Almost daily, and questions keep getting cut off by limits"],
          work: ["Occasional drafts or one or two summaries", "Weekly documents, and files or usage sometimes run short", "Several documents most days, often hitting limits"],
          research: ["One or two sources now and then", "Several sources compared every week", "Long comparisons almost daily, often hitting deep-research limits"],
          build: ["Short snippets or error messages now and then", "Weekly feature work or fixes to existing code", "Several files most days, often hitting limits"],
          creative: ["A few images or a shot or two now and then", "Weekly content, and generation limits sometimes run short", "Several versions most days, and credits often run out"]
        }
      },
      budget: {
        title: "How much would you spend a month on AI?",
        titles: {
          daily: "How much would you spend a month on AI for everyday use?",
          work: "How much would you spend a month on AI for work?",
          research: "How much would you spend a month on search and research tools?",
          build: "How much would you spend a month on coding tools?",
          creative: "How much would you spend a month on video and image tools?"
        }
      },
      beginner: {
        title: "What would you like to do with AI?",
        hint: "Pick everything you want to try.",
        options: [
          ["daily", "Ask questions and polish my writing"],
          ["work", "Write emails and organize long documents"],
          ["research", "Find information and check sources"],
          ["code", "Build a website or a simple app"],
          ["photo", "Make photos and illustrations"],
          ["video", "Make video and voice for shorts"],
          ["music", "Make background music for video"]
        ]
      },
      uses: {
        daily: "Everyday questions and search", work: "Writing and documents", research: "Research and source checks",
        build: "Code and debugging", code: "Vibe coding and apps", game: "Game prototypes",
        creative: "Video and image work", video: "AI video shots", voice: "Voice-over and narration",
        photo: "Image generation and editing", music: "Music and background tracks", alternateVideo: "Extra video shots",
        editVideo: "Video editing and subtitles", editCode: "Tool connections and project edits", reviewCode: "Plan and test review"
      },
      firstTasks: {
        daily: "Type one question you actually have, then ask again about any term you did not understand.",
        work: "Paste a note without personal data and ask for an email draft or a three-line summary.",
        research: "Search one topic you need, then open two of the sources in the answer yourself.",
        creative: "Describe the same scene in two moods and compare the results.",
        code: "Build one small feature and run it in your browser.",
        photo: "Describe the same image in two moods and compare the results.",
        video: "Describe one scene in a sentence and make a short clip.",
        music: "Write a genre and a mood in a line and generate a background track."
      },
      reasons: {
        daily: "Start free for everyday questions. If limits keep cutting your questions short, log your usage for a week and consider Plus.",
        work: "Try mail and document work free first. If you also need Google storage and free limits keep running out, look at the AI Plus bundle.",
        research: "Open the sources attached to the answer and compare them with the text. Consider Pro only when deep-research limits actually keep running out.",
        build: "Good for planning an implementation or finding the cause of an error. Keep changes small and run tests on every change.",
        creative: "Make a shot or two with free credits. When you repeat the work, count the editing app into the cost.",
        photo: "Test the style you want with free generations. If you need repeated runs, check the Standard plan's credits and editing tools.",
        video: "Make a shot or two with free credits. For repeated work, check how many seconds Standard allows and the credits a re-render costs.",
        videoStudio: "This is the first stop for video and short-form work: 70+ image and video models, a built-in editor and character references in one account. Start with 100 free credits; Standard removes the watermark and covers about 10 minutes of video a month.",
        code: "Implement one feature in a small repository and test it. Check the commits and tests yourself, and consider Pro when usage stays heavy.",
        game: "Start with a small prototype in an engine like Godot, with controls and a win condition. Use GitHub Copilot for code and debugging, and verify the game in the engine.",
        music: "Try a few tracks with different genres and moods, and for commercial projects check the plan's terms before release.",
        voice: "Test pronunciation and speed with a short script. Before publishing or commercial use, check the plan's license.",
        alternateVideo: "Use it for image-to-motion shots or when you need a result different from Runway.",
        editVideo: "Use it to combine generated video and narration on a timeline and to add subtitles on export.",
        editCode: "For editing files and running tests inside a project, and for managing tool connections.",
        reviewCode: "A second tool for reviewing plans and test results. Drop it if your current developer plan is enough."
      }
    },
    ott: {
      content: {
        title: "What do you mainly watch or use?",
        hint: "Pick everything that applies.",
        options: [
          ["kr", "Korean dramas and shows"],
          ["global", "Overseas series and originals"],
          ["movie", "Movies and animation"],
          ["music", "Music listening"],
          ["shopping", "Shopping and delivery perks"]
        ]
      },
      quality: {
        title: "How do you feel about ads and picture quality?",
        hint: "The same title can cost different amounts by tier.",
        options: [
          ["ad", "Cheapest with ads is fine", "Match the lowest ad-supported tier"],
          ["standard", "Clean standard, no ads", "No ads at regular quality"],
          ["premium", "4K premium", "4K and extra simultaneous streams"]
        ]
      },
      owned: {
        title: "Any memberships you already pay for or can use?",
        hint: "Pick as many as apply. Bundle perks are counted in the total.",
        options: [
          ["none", "None"],
          ["naver", "NAVER Membership"],
          ["coupang", "Coupang WOW"],
          ["youtube", "YouTube Premium"],
          ["spotify", "Spotify"]
        ]
      },
      budget: {
        title: "How much would you spend a month on OTT and memberships?",
        presets: [10, 20, 30, 50, 80, 150]
      },
      reasons: {
        owned: "You already pay for this, so we kept it and only cleaned up the overlaps.",
        kr: "Fastest for tvN and JTBC shows and new Korean dramas.",
        wavve: "Strong for KBS, SBS and MBC shows and drama catch-up.",
        global: "The widest reach across Korean and overseas originals and films.",
        disney: "Strong for Disney, Marvel and Star Wars originals and family titles.",
        movie: "Good for films, animation and rating-based browsing.",
        music: "The safest pick when music is the main thing.",
        shopping: "Brings Coupang Play plus free delivery and returns.",
        naverplus: "Comes with Netflix with ads and Spotify Basic, so the real value is high.",
        netflixNaver: "Your NAVER Membership content benefit covers the ad-supported tier at no extra cost.",
        musicOwned: "YouTube Premium already includes YouTube Music, so we did not add a music subscription.",
        coupangOwned: "Your WOW membership already brings Coupang Play and free delivery."
      },
      tips: {
        naverAd: o => "The NAVER Membership content benefit covers Netflix Standard with ads at no extra cost, so you stop paying " + o.price + " to Netflix.",
        naverUpgrade: o => "Upgrading to Netflix " + o.plan + " through NAVER Membership costs just " + o.fee + " more a month, " + o.saving + " less than the " + o.price + " list price.",
        tvingWavveSave: o => "The TVING·Wavve double pass costs " + o.saving + " less a month than this combination.",
        tvingWavveCheck: o => "Watching both TVING and Wavve? The double pass (ads " + o.ad + ", Standard " + o.standard + ") costs less than paying for each.",
        coupang: "Coupang WOW includes Coupang Play (HBO and new releases) and free Coupang Eats delivery. Check for overlapping titles before paying for another OTT.",
        youtubeSpotify: "YouTube Premium already includes YouTube Music Premium, so Spotify overlaps on music. Consider keeping just one.",
        tvingApple: "TVING Premium includes Apple TV+ titles, so you do not need a separate Apple TV subscription.",
        youtubeMusic: "One YouTube Premium covers video and music, since YouTube Music Premium is included.",
        naverAnnual: "Moving NAVER Membership to annual billing brings the monthly equivalent down to about 3,900 KRW.",
        yearly: "Annual billing lowers the monthly equivalent where a service offers it. Check the commitment period and cancellation terms too.",
        budgetTight: "We kept only the highest-priority items to fit your budget. Change your answers below to recalculate.",
        noBudget: "At this budget, choose the ad-supported tier or keep just one service."
      }
    }
  },

  ja: {
    ui: {
      stepLabel: (n, total) => `${n} / ${total}`,
      progressAria: "提案の進行状況",
      next: "次へ",
      prev: "戻る",
      reset: "最初からやり直す",
      apply: "計算機に反映",
      applied: "おすすめの組み合わせを計算機に反映しました。下の結果でまとめ・重複の節約も確認してください。",
      titles: {ai: "おすすめの組み合わせ", ott: "OTT・メンバーシップのおすすめ", both: "AI + OTT まとめて提案", beginner: "無料で始める"},
      reason: "おすすめの理由",
      exclude: "外す",
      include: "戻す",
      requiredBadge: "必須",
      requiredTitle: "プランを探す前に、必ず含めたいサービスはありますか？",
      requiredHint: "複数選べます。決まっていなければそのまま次へ進んでください。",
      beginnerEntryTitle: "AIは初めて",
      beginnerEntryDesc: "やりたいことを選ぶと、無料の始め方と予算に合うプランを提案します。",
      official: "公式料金を見る ↗",
      officialStart: "公式サイトで始める ↗",
      perMonth: "月",
      customBudget: "直接入力",
      customBudgetPlaceholder: "月の予算",
      noItems: "この予算に合う組み合わせがありません。予算を少し上げるか条件を変えてみてください。",
      rateNote: "為替レートを取得するまでは、他の通貨の有料プランを予算の提案に含めません。",
      budgetFit: "条件と予算に合う範囲で優先度の高い組み合わせを選びました。余った予算も表示します。",
      summaryAi: "AI 月額",
      summaryOtt: "OTT 月額",
      summaryBudget: "予算",
      summaryLeft: "残り",
      summarySaving: "まとめ・重複の節約",
      summaryActual: "実質負担",
      summaryTotal: "月額合計",
      tipsTitle: "節約のヒント",
      requiredPre: "質問の前に必須として指定したサービスです。",
      requiredPick: "質問で必須として指定したサービスです。",
      beginnerTipStrong: "まずは無料プランで実際の作業を一度試してください。",
      beginnerTipText: "予算は必要になったときに使える上限です。",
      beginnerPaidTitle: "予算内で選べる有料プラン",
      beginnerPaidNone: "選んだ作業に合う有料プランは、今の予算内にありません。",
      beginnerPaidExchange: "為替レートを取得すると、他の通貨の有料プランも比較できます。",
      beginnerPaidNote: "無料枠が足りなくなったときに検討できる入門の組み合わせです。",
      firstTaskTitle: "今日試すこと",
      upgradeTitle: "有料に切り替えるタイミング",
      upgradeText: "無料枠で同じ作業が何度も止まる、または必要な機能が有料のときが比較のタイミングです。",
      lowerPlan: "上限に頻繁に達しないなら、安いプランも確認してください:",
      chosenByBudget: "このプランは、選んだ作業に合うサービスの中で予算に近い組み合わせを基準に選びました。",
      elevenNote: "自分で録音する場合や編集アプリの音声を使う場合は、このサービスを外しても大丈夫です。",
      affiliateNote: "アフィリエイトリンク · このリンクから契約すると運営者が手数料を受け取ることがあります。",
      elevenCta: "ElevenLabsを始める ↗",
      excludeName: name => name + "を外しますか？",
      excludeRequired: "質問で必須として指定したサービスです。",
      excludeReason: text => (text ? text + " の条件で提案したサービスです。" : "選んだ条件で提案したサービスです。"),
      excludeSaving: amount => "外すと月" + amount + "減ります。"
    },
    branch: {
      title: "どんなサブスクの提案が必要ですか？",
      hint: "選んだ内容に合わせて質問が続きます。あとで選び直せます。",
      options: [
        ["ai", "🤖 AIサービス", "チャット・コーディング・画像・動画などのAIツール"],
        ["ott", "🎬 OTT・メンバーシップ", "動画・音楽・ショッピングのメンバーシップ"],
        ["both", "🔥 両方", "AI + OTTをまとめて提案"]
      ]
    },
    ai: {
      main: {
        title: "AIで普段どんなことをしていますか？",
        hint: "いちばん多いものを一つ選んでください。",
        options: [
          ["daily", "日常の質問や簡単な情報検索"],
          ["work", "文書作成・要約や仕事の資料整理"],
          ["research", "出典を確認する調査・リサーチ"],
          ["build", "コード作成"],
          ["creative", "動画・画像の生成"]
        ]
      },
      hobby: {
        title: "これから試してみたいことはありますか？",
        options: {
          photo: "写真・画像の生成", video: "AI動画制作（音声・ナレーション含む）",
          code: "バイブコーディング・アプリ制作", game: "ゲーム制作", music: "作曲・音楽", none: "今やっていることを中心に",
          mcp: "MCPで外部ツールをつなぐ"
        }
      },
      hobbyTitles: {
        daily: "日常の質問以外に、どんな機能も試したいですか？",
        work: "文書作成や資料整理以外に、どんな成果物を作りたいですか？",
        research: "調べた内容を次にどう活かしたいですか？",
        build: "コードでどんなプロジェクトを作っていますか？",
        creative: "どんなコンテンツを作りたいですか？"
      },
      contextual: {
        work: {photo: "資料や広報用の画像を作る", video: "研修・案内の動画とナレーションを作る", code: "繰り返し作業を自動化するツールを作る"},
        research: {photo: "調査結果を説明する画像を作る", video: "調査内容をナレーション動画にする", code: "資料収集や整理をコードで自動化する"},
        build: {code: "Webサイト・アプリの機能を実装する", mcp: "MCPで外部ツールをつないで開発する", game: "ゲームのプロトタイプを作る", photo: "プロジェクト用の画像を作る", video: "デモ動画とナレーションを作る"},
        creative: {video: "AI動画と音声・ナレーションを作る", photo: "写真・イラストを生成して編集する", music: "BGMを作る"}
      },
      freq: {
        title: "どのくらいの頻度で使っていて、どこで止まりますか？",
        options: [["light", "たまに使う程度。無料枠で足りる"], ["regular", "よく使うが、ときどき上限や機能が物足りない"], ["heavy", "ほぼ毎日使い、上限や機能で作業がよく止まる"]],
        titles: {
          daily: "日常の質問で、無料枠が足りなくなる頻度は？",
          work: "メールや文書作業が、AIの上限で止まる頻度は？",
          research: "資料を探して出典を確認する作業はどのくらいの頻度ですか？",
          build: "コード作成やデバッグにAIをどのくらい使いますか？",
          creative: "動画や写真は普段どのくらい作りますか？"
        },
        labels: {
          daily: ["たまに質問する程度。無料枠で足りる", "よく質問し、ときどき上限に達する", "ほぼ毎日で、上限のせいで質問がよく途切れる"],
          work: ["たまに下書きや文書1〜2件を要約する", "毎週文書を扱い、ときどきファイルや使用量が足りない", "ほぼ毎日複数の文書を扱い、よく上限に達する"],
          research: ["たまに出典を1〜2件確認する", "毎週複数の出典を比べる", "ほぼ毎日長い資料を比べ、深掘り検索の上限によく達する"],
          build: ["短いコードやエラーをたまに聞く", "毎週機能を実装したり既存コードを直す", "ほぼ毎日複数ファイルを編集し、よく上限に達する"],
          creative: ["たまに数枚か短いカットを1〜2本試す", "毎週コンテンツを作り、ときどき生成枠が足りない", "ほぼ毎日複数案を作り、クレジットがよく足りない"]
        }
      },
      budget: {
        title: "AIのサブスクに月いくらまで使えますか？",
        titles: {
          daily: "日常使いのAIに月いくらまで使えますか？",
          work: "仕事用のAIに月いくらまで使えますか？",
          research: "検索・リサーチツールに月いくらまで使えますか？",
          build: "コーディング・開発ツールに月いくらまで使えますか？",
          creative: "動画・画像などの制作ツールに月いくらまで使えますか？"
        }
      },
      beginner: {
        title: "AIでどんなことをしてみたいですか？",
        hint: "やりたい作業をすべて選んでください。",
        options: [
          ["daily", "気になることを聞いたり文章を整えたい"],
          ["work", "メールを書いたり長い文書を整理したい"],
          ["research", "情報を探して出典も確認したい"],
          ["code", "ホームページや簡単なアプリを作りたい"],
          ["photo", "写真やイラストを作りたい"],
          ["video", "ショート動画用の映像と声を作りたい"],
          ["music", "動画用のBGMを作りたい"]
        ]
      },
      uses: {
        daily: "日常の質問・情報検索", work: "文書作成・資料整理", research: "資料調査と出典確認",
        build: "コード作成とデバッグ", code: "バイブコーディング・アプリ制作", game: "ゲームのプロトタイプ制作",
        creative: "動画・画像の制作", video: "AI動画カット生成", voice: "映像用の音声・ナレーション",
        photo: "画像生成・編集", music: "作曲・BGM制作", alternateVideo: "別パターンの動画カット",
        editVideo: "動画編集・字幕", editCode: "開発ツール連携とプロジェクト編集", reviewCode: "実装計画とテストの確認"
      },
      firstTasks: {
        daily: "本当に知りたい質問を一つ入力し、わからない用語はもう一度聞いてみましょう。",
        work: "個人情報を除いたメモを入れて、メールの下書きか3行要約を頼んでみましょう。",
        research: "調べたいテーマを一つ検索し、回答についた出典を2つ自分で開いてみましょう。",
        creative: "同じ場面の説明を2つの雰囲気で変えて、結果を比べてみましょう。",
        code: "小さな機能を一つ作って、ブラウザで実行してみましょう。",
        photo: "同じ画像の説明を2つの雰囲気で変えて、結果を比べてみましょう。",
        video: "場面を一つ文章で説明して、短いカットを作ってみましょう。",
        music: "ジャンルと雰囲気を短く書いて、BGMを作ってみましょう。"
      },
      reasons: {
        daily: "日常の質問は無料で始めましょう。上限で質問がよく途切れるなら、1週間使用量を記録してPlusを検討してください。",
        work: "メールや文書作業をまず無料で試しましょう。Googleの保存容量も必要で、無料枠がよく足りないならAI Plusのまとめを確認してください。",
        research: "回答についた出典を開いて原文と比べてください。深掘り検索の上限が実際に何度も足りないときにProを検討しましょう。",
        build: "実装計画を立てるときやエラー原因を探すときに便利です。変更を小さく分け、変更ごとにテストを実行してください。",
        creative: "無料クレジットで短いカットを1〜2本作ってみましょう。繰り返す場合は編集アプリまで含めて計算してください。",
        photo: "無料の生成分で好みのスタイルを試しましょう。繰り返し生成するならStandardのクレジットと編集機能を確認してください。",
        video: "無料クレジットで短いカットを1〜2本作ってみましょう。繰り返す場合はStandardで何秒まで作れるか、再生成のクレジットまで計算してください。",
        videoStudio: "動画・ショート制作を選んだら最初に見るサービスです。70以上の画像・動画モデルと編集機能、キャラクター参照が1つのアカウントにまとまり、無料100クレジットから始めてStandardならウォーターマークなしで月10分ほど作れます。",
        code: "小さなリポジトリで機能を一つ実装してテストしましょう。コミットとテストを自分で確認し、使用量が多いならProを検討してください。",
        game: "Godotなどのエンジンで、操作と勝敗のある小さなプロトタイプから作りましょう。GitHub Copilotはコードとデバッグに使い、動作はエンジンで確認してください。",
        music: "ジャンルと雰囲気を変えて曲を作ってみて、商用なら公開前にプランの利用条件を確認してください。",
        voice: "短い台本で発音と速度を試しましょう。公開や商用利用の前にプランのライセンスを確認してください。",
        alternateVideo: "画像を動かす場面や、Runwayと違う結果が必要なカットに使ってみましょう。",
        editVideo: "生成した映像とナレーションをタイムラインでまとめ、字幕を付けて書き出すときに使えます。",
        editCode: "プロジェクト内でファイルを編集しテストしながら、開発ツール連携を管理する用途です。",
        reviewCode: "実装計画やテスト結果を確認する補助ツールとして使えます。今の開発プランで足りるなら外しても大丈夫です。"
      }
    },
    ott: {
      content: {
        title: "よく楽しむコンテンツをすべて選んでください",
        hint: "複数選べます。",
        options: [
          ["kr", "韓国ドラマ・バラエティ"],
          ["global", "海外ドラマ・オリジナル"],
          ["movie", "映画・アニメ"],
          ["music", "音楽鑑賞"],
          ["shopping", "ショッピング・配送特典"]
        ]
      },
      quality: {
        title: "広告と画質はどこまで大丈夫ですか？",
        hint: "同じ作品でもプランによって月額が変わります。",
        options: [
          ["ad", "安さ優先の広告付きでOK", "いちばん安い広告付きに合わせます"],
          ["standard", "広告なしのスタンダード", "広告なしで標準画質"],
          ["premium", "4Kプレミアム", "4K・同時視聴もゆとりを持って"]
        ]
      },
      owned: {
        title: "すでに使っている、または併用できるメンバーシップは？",
        hint: "複数選べます。まとめ特典を計算に反映します。",
        options: [
          ["none", "なし"],
          ["naver", "NAVERメンバーシップ"],
          ["coupang", "Coupang WOW"],
          ["youtube", "YouTube Premium"],
          ["spotify", "Spotify"]
        ]
      },
      budget: {
        title: "OTT・メンバーシップに月いくらまで使えますか？",
        presets: [1000, 2000, 3000, 5000, 8000, 15000]
      },
      reasons: {
        owned: "すでに使っているメンバーシップなので、そのままにして重なる部分だけ整理しました。",
        kr: "tvN・JTBCのバラエティと韓国ドラマの新作が最も早く上がります。",
        wavve: "KBS・SBS・MBCのバラエティとドラマの見逃し配信が強いです。",
        global: "韓国・海外のオリジナルと映画まで最も広くカバーします。",
        disney: "ディズニー・マーベル・スターウォーズのオリジナルと家族向けに強いです。",
        movie: "映画とアニメ、評価ベースの探索に向いています。",
        music: "音楽だけを見るなら最も無難な選択です。",
        shopping: "Coupang Playの作品と無料配送・返品特典をまとめて得られます。",
        naverplus: "Netflix広告付きとSpotifyベーシックが付くので実質の価値が高いです。",
        netflixNaver: "NAVERメンバーシップの特典で広告付きプランを追加料金なしで見られます。",
        musicOwned: "YouTube PremiumにYouTube Musicが含まれているので、音楽の契約は足していません。",
        coupangOwned: "すでに使っているWOWでCoupang Playと無料配送が付いてきます。"
      },
      tips: {
        naverAd: o => "NAVERメンバーシップのコンテンツ特典でNetflix広告付きスタンダードが追加料金なしで見られます。Netflixに別に払っていた" + o.price + "が浮きます。",
        naverUpgrade: o => "NAVERメンバーシップ経由でNetflix " + o.plan + "に上げると月" + o.fee + "の追加で済みます。通常価格" + o.price + "より" + o.saving + "安くなります。",
        tvingWavveSave: o => "TVING・Wavveダブル利用券なら、今の組み合わせより月" + o.saving + "安くなります。",
        tvingWavveCheck: o => "TVINGとWavveを一緒に見るなら、ダブル利用券（広告付き" + o.ad + "、スタンダード" + o.standard + "）が個別契約より安いです。",
        coupang: "Coupang WOWにはCoupang Play（HBO・最新映画）とCoupang Eatsの無料配送が含まれます。他のOTTを契約する前に重なる作品を確認してください。",
        youtubeSpotify: "YouTube PremiumにはYouTube Music Premiumが含まれています。Spotifyと音楽が重なるので、どちらか一つに絞ることを検討してください。",
        tvingApple: "TVINGプレミアムにはApple TV+の作品が含まれています。Apple TVを別に契約する必要はありません。",
        youtubeMusic: "YouTube Premium一つで映像も音楽も使えます。YouTube Music Premiumが含まれています。",
        naverAnnual: "NAVERメンバーシップは年払いにすると月換算で約3,900ウォンまで下がります。",
        yearly: "年払いがあるサービスは月換算が安くなります。契約期間と解約条件も一緒に確認してください。",
        budgetTight: "予算に合わせて優先度の高い項目だけを残しました。下で条件を変えると再計算します。",
        noBudget: "この予算なら、広告付きに下げるか1サービスだけにするのがおすすめです。"
      }
    }
  },

  "zh-CN": {
    ui: {
      stepLabel: (n, total) => `${n} / ${total}`,
      progressAria: "推荐进度",
      next: "下一步",
      prev: "上一步",
      reset: "重新回答",
      apply: "应用到计算器",
      applied: "推荐组合已应用到计算器。请在下方结果中查看合并与重复的节省金额。",
      titles: {ai: "推荐组合", ott: "OTT·会员推荐组合", both: "AI + OTT 综合推荐", beginner: "免费开始"},
      reason: "推荐理由",
      exclude: "移除",
      include: "恢复",
      requiredBadge: "必选",
      requiredTitle: "开始前有必须包含的服务吗？",
      requiredHint: "可以多选。若没有固定要求，直接继续即可。",
      beginnerEntryTitle: "第一次用 AI",
      beginnerEntryDesc: "选择想做的事，我们会给出免费起步方案和符合预算的套餐。",
      official: "查看官方价格 ↗",
      officialStart: "前往官网开始 ↗",
      perMonth: "每月",
      customBudget: "直接输入",
      customBudgetPlaceholder: "每月预算",
      noItems: "这个预算下没有可推荐的组合。请稍微提高预算或调整条件。",
      rateNote: "汇率加载完成前，其他货币的付费套餐不会计入预算推荐。",
      budgetFit: "已按条件和预算挑出优先级更高的组合，预算的剩余额度也会显示。",
      summaryAi: "AI 每月",
      summaryOtt: "OTT 每月",
      summaryBudget: "预算",
      summaryLeft: "剩余",
      summarySaving: "合并·重复节省",
      summaryActual: "实际支出",
      summaryTotal: "每月合计",
      tipsTitle: "省钱提示",
      requiredPre: "这是你在提问前指定为必选的服务。",
      requiredPick: "这是提问中指定为必选的服务。",
      beginnerTipStrong: "先用免费套餐做一次真实任务。",
      beginnerTipText: "预算是需要时可以使用的上限。",
      beginnerPaidTitle: "预算内可选的付费套餐",
      beginnerPaidNone: "符合你所选任务的付费套餐目前不在这个预算内。",
      beginnerPaidExchange: "汇率加载后，也可以比较其他货币的付费套餐。",
      beginnerPaidNote: "免费额度不够时可以考虑的入门付费组合。",
      firstTaskTitle: "今天就试试",
      upgradeTitle: "何时换成付费",
      upgradeText: "当同一个任务反复被免费额度打断，或真正需要的功能只在付费版时再比较。",
      lowerPlan: "如果不常触及上限，也可以看看更便宜的套餐：",
      chosenByBudget: "该档位是在符合所选任务的服务中，按最接近预算的组合挑选的。",
      elevenNote: "如果你自己录音或使用剪辑软件的音色，可以移除这个服务。",
      affiliateNote: "推广链接 · 通过此链接订阅，运营者可能获得佣金。",
      elevenCta: "开始使用 ElevenLabs ↗",
      excludeName: name => "要移除 " + name + " 吗？",
      excludeRequired: "这是你指定为必选的服务。",
      excludeReason: text => (text ? "按以下条件推荐：" + text + "。" : "根据你的回答推荐。"),
      excludeSaving: amount => "移除后每月减少 " + amount + "。"
    },
    branch: {
      title: "想让我们推荐哪类订阅？",
      hint: "问题会跟着你的选择走，之后也可以重新选择。",
      options: [
        ["ai", "🤖 AI 服务", "聊天 · 编程 · 图片 · 视频等 AI 工具"],
        ["ott", "🎬 OTT · 会员", "影视 · 音乐 · 购物会员"],
        ["both", "🔥 两者都要", "AI + OTT 一次综合推荐"]
      ]
    },
    ai: {
      main: {
        title: "你平时用 AI 做什么？",
        hint: "选最常做的一件事。",
        options: [
          ["daily", "日常提问和简单信息查询"],
          ["work", "写文档、做摘要和整理工作资料"],
          ["research", "查证来源的调查与研究"],
          ["build", "编写代码"],
          ["creative", "生成视频和图片"]
        ]
      },
      hobby: {
        title: "接下来还想尝试什么？",
        options: {
          photo: "照片·图片生成", video: "AI 视频制作（含配音·旁白）",
          code: "氛围编程·做应用", game: "制作游戏", music: "作曲·音乐", none: "以现在做的事为主",
          mcp: "用 MCP 连接外部工具"
        }
      },
      hobbyTitles: {
        daily: "除了日常提问，还想试试哪些功能？",
        work: "除了写文档和整理资料，还想产出什么？",
        research: "查到的内容接下来想怎么用？",
        build: "在用代码做什么项目？",
        creative: "想做什么内容？"
      },
      contextual: {
        work: {photo: "制作汇报或宣传用图片", video: "制作培训·说明视频和旁白", code: "制作自动化重复工作的工具"},
        research: {photo: "制作说明调查结果的图片", video: "把调查内容做成旁白视频", code: "用代码自动收集和整理资料"},
        build: {code: "实现网站·应用功能", mcp: "用 MCP 连接外部工具开发", game: "制作游戏原型", photo: "制作项目用图片", video: "制作演示视频和旁白"},
        creative: {video: "制作 AI 视频和配音·旁白", photo: "生成并编辑照片·插画", music: "制作背景音乐"}
      },
      freq: {
        title: "多久用一次，通常卡在哪里？",
        options: [["light", "偶尔用，免费额度够了"], ["regular", "经常用，偶尔额度或功能够不上"], ["heavy", "几乎每天用，额度和功能经常让工作停下"]],
        titles: {
          daily: "日常提问时，免费额度多常不够用？",
          work: "邮件和文档工作多常被 AI 额度打断？",
          research: "你多常查资料并核对来源？",
          build: "你多常用 AI 写代码和调试？",
          creative: "你通常做多少视频或图片？"
        },
        labels: {
          daily: ["偶尔提问，免费额度够用", "经常提问，偶尔触及上限", "几乎每天，常因额度中断提问"],
          work: ["偶尔写初稿或总结一两份文档", "每周处理文档，偶尔文件或用量不够", "几乎每天处理多份文档，常触及上限"],
          research: ["偶尔核对一两个来源", "每周比较多个来源", "几乎每天比较长资料，常触及深度搜索上限"],
          build: ["偶尔问短代码或报错信息", "每周实现功能或修改现有代码", "几乎每天编辑多个文件，常触及上限"],
          creative: ["偶尔试几张图或一两个短镜头", "每周制作内容，偶尔生成额度不够", "几乎每天做多个版本，额度经常不够"]
        }
      },
      budget: {
        title: "AI 订阅每月最多花多少？",
        titles: {
          daily: "日常使用的 AI 每月最多花多少？",
          work: "工作用 AI 每月最多花多少？",
          research: "搜索·研究工具每月最多花多少？",
          build: "编程·开发工具每月最多花多少？",
          creative: "视频·图片等制作工具每月最多花多少？"
        }
      },
      beginner: {
        title: "你想用 AI 做什么？",
        hint: "想做的事情都可以选。",
        options: [
          ["daily", "提问并润色文字"],
          ["work", "写邮件、整理长文档"],
          ["research", "查信息并核对来源"],
          ["code", "做网站或简单应用"],
          ["photo", "制作照片或插画"],
          ["video", "为短视频制作画面和配音"],
          ["music", "为视频制作背景音乐"]
        ]
      },
      uses: {
        daily: "日常提问·信息查询", work: "写文档·整理资料", research: "资料调查与来源核对",
        build: "写代码与调试", code: "氛围编程·做应用", game: "游戏原型制作",
        creative: "视频·图片制作", video: "AI 视频镜头生成", voice: "视频配音·旁白",
        photo: "图片生成·编辑", music: "作曲·背景音乐", alternateVideo: "另外的视频镜头",
        editVideo: "视频剪辑·字幕", editCode: "开发工具连接与项目编辑", reviewCode: "实现计划与测试检查"
      },
      firstTasks: {
        daily: "输入一个你真正想问的问题，再问一次看不懂的术语。",
        work: "放入去掉个人信息的笔记，请它写邮件初稿或三行摘要。",
        research: "搜索一个主题，自己打开答案里附的两个来源。",
        creative: "把同一个场景用两种氛围描述，比较结果。",
        code: "做一个小功能，并在浏览器里运行一遍。",
        photo: "把同一张图的描述换成两种氛围，比较结果。",
        video: "用一句话描述一个场景，生成一个短镜头。",
        music: "简短写下风格和氛围，生成一段背景音乐。"
      },
      reasons: {
        daily: "日常提问先免费用。如果常因额度中断，记录一周用量后再考虑 Plus。",
        work: "邮件和文档工作先免费用。如果还需要 Google 存储且额度常不够，可以看看 AI Plus 组合。",
        research: "打开答案附带的来源，与原文对照。只有深度搜索额度确实经常不够时才考虑 Pro。",
        build: "适合制定实现计划或定位报错原因。把改动拆小，每次改动都运行测试。",
        creative: "先用免费额度做一两个短镜头。反复制作时，把剪辑软件也算进成本。",
        photo: "用免费生成试验想要的风格。需要反复生成时，看看 Standard 的额度和编辑功能。",
        video: "用免费额度做一两个短镜头。反复制作时，确认 Standard 能生成多少秒，以及重新生成消耗的额度。",
        videoStudio: "选择视频·短视频制作时最先看这项服务：70 多种图片与视频模型、内置剪辑器和角色参考都在一个账号里。可从 100 免费积分开始，Standard 套餐可无水印、每月约 10 分钟视频。",
        code: "在小仓库里实现一个功能并测试。自己查看提交与测试，用量稳定较大时再考虑 Pro。",
        game: "先用 Godot 之类的引擎做一个有操作和胜负的小原型。GitHub Copilot 用于写代码和调试，游戏表现要在引擎里验证。",
        music: "换几个风格和氛围做歌，商用项目发布前确认所选套餐的使用条款。",
        voice: "用短脚本测试发音和语速。发布或商用前确认套餐的授权。",
        alternateVideo: "适合把图片动起来的镜头，或需要与 Runway 不同效果的镜头。",
        editVideo: "用于把生成的视频和旁白在时间线上合并，并在导出时加字幕。",
        editCode: "用于在项目内编辑文件、运行测试和管理开发工具连接。",
        reviewCode: "可作为检查实现计划和测试结果的辅助工具。现有开发套餐够用的话可以去掉。"
      }
    },
    ott: {
      content: {
        title: "你主要看或用什么？可以多选",
        hint: "可以多选。",
        options: [
          ["kr", "韩剧·综艺"],
          ["global", "海外剧集·原创"],
          ["movie", "电影·动画"],
          ["music", "听音乐"],
          ["shopping", "购物·配送福利"]
        ]
      },
      quality: {
        title: "广告和画质你能接受到什么程度？",
        hint: "同样的内容，档位不同月费也不同。",
        options: [
          ["ad", "性价比优先，含广告也行", "按最便宜的含广告档位选"],
          ["standard", "无广告标准档", "无广告、普通画质"],
          ["premium", "4K 高级档", "4K 和更多同时观看"]
        ]
      },
      owned: {
        title: "已经在用或可以一起用的会员？",
        hint: "可以多选。合并福利会计入计算。",
        options: [
          ["none", "没有"],
          ["naver", "NAVER 会员"],
          ["coupang", "Coupang WOW"],
          ["youtube", "YouTube Premium"],
          ["spotify", "Spotify"]
        ]
      },
      budget: {
        title: "OTT·会员每月最多花多少？",
        presets: [50, 100, 200, 300, 500, 800]
      },
      reasons: {
        owned: "这是你已经在用的会员，我们保留它并只整理重复的部分。",
        kr: "tvN·JTBC 综艺和韩剧新作上架最快。",
        wavve: "KBS·SBS·MBC 综艺和电视剧回看最强。",
        global: "覆盖韩国与海外原创和电影的范围最广。",
        disney: "迪士尼·漫威·星战原创和家庭内容很强。",
        movie: "适合看电影、动画和按评分浏览。",
        music: "只看音乐时最稳妥的选择。",
        shopping: "同时获得 Coupang Play 内容和免费配送、退货福利。",
        naverplus: "附带 Netflix 含广告档和 Spotify 基础版，实际价值更高。",
        netflixNaver: "NAVER 会员的内容权益可免费观看含广告档。",
        musicOwned: "YouTube Premium 已含 YouTube Music，所以没有再加音乐订阅。",
        coupangOwned: "已有的 WOW 会员自带 Coupang Play 和免费配送。"
      },
      tips: {
        naverAd: o => "NAVER 会员的数字内容权益可免费观看 Netflix 含广告标准档，相当于省下原本付给 Netflix 的 " + o.price + "。",
        naverUpgrade: o => "通过 NAVER 会员升级到 Netflix " + o.plan + "，每月只需再加 " + o.fee + "，比原价 " + o.price + " 便宜 " + o.saving + "。",
        tvingWavveSave: o => "使用 TVING·Wavve 双套餐比现在的组合每月便宜 " + o.saving + "。",
        tvingWavveCheck: o => "同时看 TVING 和 Wavve 时，双套餐（含广告 " + o.ad + "、标准 " + o.standard + "）比分别付费便宜。",
        coupang: "Coupang WOW 包含 Coupang Play（HBO、最新电影）和 Coupang Eats 免配送费。另订 OTT 前请先确认内容是否重叠。",
        youtubeSpotify: "YouTube Premium 已包含 YouTube Music Premium，与 Spotify 的音乐订阅重叠，建议只保留一个。",
        tvingApple: "TVING 高级套餐包含 Apple TV+ 内容，无需另行订阅 Apple TV。",
        youtubeMusic: "一个 YouTube Premium 就能兼顾视频和音乐，已包含 YouTube Music Premium。",
        naverAnnual: "NAVER 会员改为年付后，月均约可降到 3,900 韩元。",
        yearly: "支持年付的服务月均更低，同时也要确认合约期与解约条件。",
        budgetTight: "按预算只保留了优先级更高的项目。在下方改条件可以重新计算。",
        noBudget: "这个预算下，建议降到含广告档或只保留一个服务。"
      }
    }
  }
};
