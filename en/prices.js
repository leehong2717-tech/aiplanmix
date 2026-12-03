// Monthly web list prices. Each option retains its original billing currency.
const catalog = {
  chatgpt: [
    ["Free", 0, "USD"], ["Go", 8, "USD"], ["Plus", 20, "USD"],
    ["Pro 100", 100, "USD"], ["Pro 200", 200, "USD"], ["Pro 500", 500, "USD"]
  ],
  gemini: [
    ["무료", 0, "KRW"], ["Google AI Plus", 7500, "KRW"], ["Google AI Pro", 29000, "KRW"],
    ["Google AI Ultra 5×", 119000, "KRW"], ["Google AI Ultra 20×", 300000, "KRW"],
    ["Google AI Plus · 미국", 7.99, "USD"], ["Google AI Pro · 미국", 19.99, "USD"],
    ["Google AI Ultra 5× · 미국", 99.99, "USD"], ["Google AI Ultra 20× · 미국", 199.99, "USD"]
  ],
  claude: [
    ["Free", 0, "USD"], ["Pro · 월 결제", 20, "USD"], ["Pro · 연 결제 월 환산", 200 / 12, "USD"],
    ["Max 5×", 100, "USD"], ["Ultra (구 Max 20×)", 200, "USD"]
  ]
};


// AI 서비스 타일 배경·글자색. 로고 SVG는 logos.js의 embeddedLogos에 같은 id로 들어 있습니다.
const aiTiles = {
  chatgpt:["#e9f7f3","#12755e"], gemini:["#eef0ff","#3a46ce"], claude:["#f9eee5","#a34b23"], perplexity:["#e4f6f8","#0f6b76"], copilot:["#e8f2ff","#2b5fc7"], grok:["#f1f2f4","#242424"], notebook:["#eef1f6","#333a45"], deepseek:["#e9eeff","#3a52c9"],
  cursor:["#f0f1f3","#242424"], github:["#eef1f5","#2b3440"], lovable:["#fdeef2","#d6277f"], replit:["#fdeee6","#c14d05"], windsurf:["#e8f6f6","#0b3b39"], bolt:["#eef0f2","#242424"],
  midjourney:["#eeeef7","#333a45"], firefly:["#fdeaea","#b30c00"], runway:["#f0f0ee","#242424"], elevenlabs:["#eef0f4","#242424"], canva:["#e5f7fb","#0b7b85"], capcut:["#edeef3","#242424"], kling:["#edeff6","#333a45"], flick:["#fdeee9","#b8432c"], suno:["#f3eefb","#5b3fa8"],
};
const serviceGroups = {
  "대화·검색": ["chatgpt","gemini","claude","perplexity","copilot","grok","notebook","deepseek"],
  "코딩·앱 제작": ["cursor","github","lovable","replit","windsurf","bolt"],
  "이미지·영상·음성": ["midjourney","firefly","runway","elevenlabs","canva","capcut","kling","flick","suno"]
};

// Account-specific prices are entered manually when a stable regional list price is unavailable.
const extraServices = {
  perplexity:["Perplexity","https://www.perplexity.ai/hub/pricing",[["Free",0],["Pro · 월 결제",20],["Max · 연 결제 월 환산",2000/12]]],
  copilot:["Microsoft Copilot","https://www.microsoft.com/en-us/microsoft-365/buy/compare-all-microsoft-365-products",[["Copilot Free",0],["Microsoft 365 Personal",9.99],["Microsoft 365 Family",12.99],["Microsoft 365 Premium",19.99]]],
  grok:["Grok","https://grok.com/plans",[["Free",0],["SuperGrok Lite · 미국 App Store",10],["SuperGrok · 미국 App Store",30],["SuperGrok Plus · 미국 App Store",100],["SuperGrok Heavy · 미국 App Store",300],["X Premium · 미국 웹",8],["X Premium+ (SuperGrok) · 미국 웹",40]]],
  notebook:["NotebookLM","https://support.google.com/gemininotebook/answer/16213268",[["무료",0,"KRW"],...catalog.gemini.slice(1,5).map(([name,price,code])=>[name+" 번들 · 한국",price,code])]],
  deepseek:["DeepSeek","https://api-docs.deepseek.com/quick_start/pricing/",[["무료 웹 채팅 · API는 종량제",0]]],
  cursor:["Cursor","https://cursor.com/pricing",[["Free",0],["Plus",8],["Premium",30],["Super",100],["Ultra",200]]],
  github:["GitHub Copilot","https://github.com/features/copilot/plans",[["Free",0],["Pro",10],["Pro+",39],["Max",100]]],
  lovable:["Lovable","https://lovable.dev/pricing",[["Free",0],["Pro · 기본",25],["Business · 기본",50]]],
  replit:["Replit","https://replit.com/pricing",[["Starter",0],["Core",20],["Pro · 기본",100]]],
  windsurf:["Windsurf / Devin Desktop","https://devin.ai/desktop",[["Free",0],["Pro",20],["Max",200]]],
  bolt:["Bolt.new","https://bolt.new/pricing",[["Free",0],["Pro · 기본",25],["Teams · 1인",30]]],
  midjourney:["Midjourney","https://www.midjourney.com/pricing",[["Basic",10],["Standard",30],["Pro",60],["Mega",120]]],
  firefly:["Adobe Firefly","https://www.adobe.com/products/firefly/plans.html",[["무료",0],["Standard",9.99],["Pro",19.99],["Pro Plus",49.99]]],
  runway:["Runway","https://runway.com/pricing",[["Free",0],["Standard",15],["Pro",35],["Max · 연 결제 월 환산",76],["Standard · 연 결제 월 환산",12],["Pro · 연 결제 월 환산",28]]],
  elevenlabs:["ElevenLabs","https://elevenlabs.io/pricing",[["Free",0],["Starter",6],["Creator",22],["Pro",99],["Scale",299],["Business",990],["Scale · 연 결제 월 환산",2990/12],["Business · 연 결제 월 환산",9900/12]]],
  canva:["Canva","https://www.canva.com/pricing/?locale=en-US",[["Canva Free",0],["Canva Pro · 미국",18],["Canva Business · 미국 1인",25]]],
  capcut:["CapCut","https://www.capcut.com/pricing/",[["무료",0,"KRW"],["Standard · 한국 App Store",9900,"KRW"],["Pro · 한국 App Store",19800,"KRW"],["Pro · 달러 안내가",19.99],["Pro · 달러 연 결제 월 환산",179.99/12]]],
  kling:["Kling AI","https://apps.apple.com/kr/app/kling-ai-ai-image-video-maker/id6738049229",[["무료",0,"KRW"],["Standard · 한국 App Store",14000,"KRW"],["Pro · 한국 App Store",55000,"KRW"],["Premier · 한국 App Store",129000,"KRW"],["Standard · 미국 App Store",10],["Pro · 미국 App Store",37],["Premier · 미국 App Store",92]]],
  flick:[{ko:"Flick (플릭아트)",en:"Flick",ja:"Flick","zh-CN":"Flick"},"https://flick.art/pricing",[["무료",0],["Casual · 월 결제",5],["Standard · 월 결제",20],["Pro · 월 결제",60],["Studio · 월 결제",120],["Casual · 연 결제 월 환산",4],["Standard · 연 결제 월 환산",16],["Pro · 연 결제 월 환산",45],["Studio · 연 결제 월 환산",100]]],
  suno:["Suno","https://suno.com/pricing",[["Basic",0],["Pro · 월 결제",10],["Premier · 월 결제",30],["Platinum · 월 결제",120],["Pro · 연 결제 월 환산",8],["Premier · 연 결제 월 환산",24],["Platinum · 연 결제 월 환산",100]]]
};
for (const [id,[,,options]] of Object.entries(extraServices)) {
  catalog[id] = options.map(([name,price,currency="USD"]) => [name,price,currency]);
}

// OTT · 멤버십: 한국 웹 결제 기준 월 요금 (부가세 포함).
// 2026년 12월 1일 각 서비스 공식 요금·공지 페이지에서 확인한 금액만 넣었습니다.
// 앱스토어(인앱) 결제나 통신사·제휴 상품은 금액이 다를 수 있습니다.
const ottServices = {
  netflix: {name:{ko:"넷플릭스",en:"Netflix",ja:"Netflix","zh-CN":"Netflix"},icon:"N",bg:"#fdeaea",fg:"#c8121b",official:"https://help.netflix.com/ko/node/24926"},
  disney: {name:{ko:"디즈니+",en:"Disney+",ja:"Disney+","zh-CN":"Disney+"},icon:"D",bg:"#e8edff",fg:"#1638b8",official:"https://www.disneyplus.com/ko-kr"},
  tving: {name:{ko:"티빙",en:"TVING",ja:"TVING","zh-CN":"TVING"},icon:"T",bg:"#ffe9ee",fg:"#e0143c",official:"https://www.tving.com/"},
  wavve: {name:{ko:"웨이브",en:"Wavve",ja:"Wavve","zh-CN":"Wavve"},icon:"W",bg:"#e7efff",fg:"#1249c4",official:"https://www.wavve.com/"},
  watcha: {name:{ko:"왓챠",en:"Watcha",ja:"Watcha","zh-CN":"Watcha"},icon:"W",bg:"#ffe9f0",fg:"#d40b4d",official:"https://watcha.com/"},
  appletv: {name:{ko:"Apple TV",en:"Apple TV",ja:"Apple TV","zh-CN":"Apple TV"},icon:"A",bg:"#eef0f4",fg:"#333a45",official:"https://www.apple.com/kr/apple-tv/"},
  coupang: {name:{ko:"쿠팡 와우",en:"Coupang WOW",ja:"Coupang WOW","zh-CN":"Coupang WOW"},icon:"C",bg:"#fdeceb",fg:"#c91f28",official:"https://news.coupang.com/archives/64216/"},
  naverplus: {name:{ko:"네이버 멤버십",en:"NAVER Membership",ja:"NAVERメンバーシップ","zh-CN":"NAVER会员"},icon:"N",bg:"#e5f8ed",fg:"#01993f",official:"https://nid.naver.com/membership/join"},
  youtube: {name:{ko:"유튜브 프리미엄",en:"YouTube Premium",ja:"YouTube Premium","zh-CN":"YouTube Premium"},icon:"Y",bg:"#ffeaea",fg:"#c00",official:"https://www.youtube.com/premium"},
  baemin: {name:{ko:"배민클럽",en:"Baemin Club",ja:"Baemin Club","zh-CN":"外卖的民族 Club"},icon:"B",bg:"#e4f8f7",fg:"#189a95",official:"https://baemin.com"},
  spotify: {name:{ko:"스포티파이",en:"Spotify",ja:"Spotify","zh-CN":"Spotify"},icon:"S",bg:"#e6f8ee",fg:"#128a3f",official:"https://www.spotify.com/kr-ko/premium/"}
};

const ottGroups = {
  "동영상 스트리밍": ["netflix","disney","tving","wavve","watcha","appletv"],
  "멤버십·배송": ["coupang","naverplus","baemin"],
  "음악·프리미엄": ["youtube","spotify"]
};

const ottCatalog = {
  netflix: [
    ["광고형 스탠다드", 7000, "KRW"],
    ["스탠다드", 13500, "KRW"],
    ["프리미엄", 17000, "KRW"]
  ],
  disney: [
    ["광고형 스탠다드", 7000, "KRW"],
    ["스탠다드 · 월 결제", 11500, "KRW"],
    ["프리미엄 · 월 결제", 16500, "KRW"],
    ["스탠다드 · 연 결제 월 환산", 115000 / 12, "KRW"],
    ["프리미엄 · 연 결제 월 환산", 165000 / 12, "KRW"]
  ],
  tving: [
    ["광고형 스탠다드", 5500, "KRW"],
    ["베이직", 9500, "KRW"],
    ["스탠다드", 13500, "KRW"],
    ["프리미엄", 17000, "KRW"],
    ["베이직 · 연 결제 월 환산", 95000 / 12, "KRW"],
    ["스탠다드 · 연 결제 월 환산", 135000 / 12, "KRW"],
    ["프리미엄 · 연 결제 월 환산", 169000 / 12, "KRW"]
  ],
  wavve: [
    ["광고형 스탠다드", 5500, "KRW"],
    ["베이직", 7900, "KRW"],
    ["스탠다드", 10900, "KRW"],
    ["프리미엄", 13900, "KRW"],
    ["베이직 · 12개월 월 환산", 79000 / 12, "KRW"],
    ["스탠다드 · 12개월 월 환산", 109000 / 12, "KRW"],
    ["프리미엄 · 12개월 월 환산", 139000 / 12, "KRW"]
  ],
  watcha: [
    ["베이직", 7900, "KRW"],
    ["프리미엄", 12900, "KRW"],
    ["베이직 · 12개월 월 환산", 79900 / 12, "KRW"],
    ["프리미엄 · 12개월 월 환산", 129900 / 12, "KRW"]
  ],
  appletv: [
    ["Apple TV (단일 요금)", 6500, "KRW"]
  ],
  coupang: [
    ["와우 멤버십", 7890, "KRW"]
  ],
  baemin: [
    ["배민클럽 · 월간", 3990, "KRW"],
    ["배민클럽 · 기존 프로모션", 1990, "KRW"]
  ],
  naverplus: [
    ["멤버십 월간", 4900, "KRW"],
    ["멤버십 연간 월 환산", 46800 / 12, "KRW"]
  ],
  youtube: [
    ["Premium · 웹/Android", 14900, "KRW"],
    ["Premium · iOS", 19500, "KRW"],
    ["Premium Lite · 웹/Android", 8500, "KRW"],
    ["YouTube Music Premium · 웹/Android", 11990, "KRW"]
  ],
  spotify: [
    ["Premium 개인", 11990, "KRW"],
    ["Premium 베이직", 8690, "KRW"],
    ["Premium 학생", 6600, "KRW"],
    ["Premium 듀오 (2인)", 17985, "KRW"]
  ]
};
for (const [id, options] of Object.entries(ottCatalog)) {
  catalog[id] = options;
}

// 네이버 멤버십처럼 번들로 묶였을 때 실제로 아끼는 금액을 계산하는 데 쓰는 값.
const bundleFacts = {
  netflixUpgrade: {1: 6500, 2: 10000}, // 네이버 멤버십에서 넷플릭스 스탠다드·프리미엄으로 올릴 때 추가 금액
  tvingWavveDouble: {ad: 7000, standard: 15000} // 티빙 x 웨이브 더블 이용권 월 요금
};

const official = {
  chatgpt:"https://chatgpt.com/pricing",gemini:"https://gemini.google/kr/subscriptions/",claude:"https://claude.com/pricing",
  ...Object.fromEntries(Object.entries(extraServices).map(([id,[,url]]) => [id,url])),
  ...Object.fromEntries(Object.entries(ottServices).map(([id,meta]) => [id,meta.official]))
};

// 제휴 링크. 누르면 해당 서비스의 제휴 페이지로 이동합니다. 문구는 app.js의 referralCopy에 있습니다.
const referralLinks = {
  flick:"https://flick.art/?via=shortdrama"
};

// 각 서비스의 공식 해지·구독 관리 페이지. 2026년 12월 3일 전수 재검수(HTTP 상태·최종 이동지·페이지 내용)를 마친 주소만 넣었습니다.
// 로그인이 필요한 페이지가 많고, 앱스토어·통신사 결제분은 해당 결제처에서 해지해야 합니다.
const cancelPages = {
  chatgpt:"https://help.openai.com/en/articles/7232927-canceling-your-chatgpt-subscription",
  gemini:"https://support.google.com/gemini/answer/14517446",
  claude:"https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription",
  perplexity:"https://www.perplexity.ai/help-center/en/articles/10354283-canceling-a-subscription",
  copilot:"https://support.microsoft.com/accounts-billing/subscriptions/cancel-your-microsoft-subscription",
  grok:"https://grok.com/dashboard/billing",
  notebook:"https://support.google.com/gemini/answer/14517446",
  deepseek:"https://platform.deepseek.com/usage",
  cursor:"https://cursor.com/help/account-and-billing/cancel",
  github:"https://docs.github.com/en/copilot/how-tos/manage-your-account/view-and-change-your-copilot-plan",
  lovable:"https://docs.lovable.dev/introduction/manage-subscription",
  replit:"https://docs.replit.com/help/subscriptions",
  windsurf:"https://app.devin.ai/settings/plans",
  bolt:"https://support.bolt.new/account/billing",
  midjourney:"https://docs.midjourney.com/hc/en-us/articles/25384024738573-Canceling-Your-Subscription",
  firefly:"https://account.adobe.com/plans",
  runway:"https://help.runwayml.com/hc/en-us/articles/21668396605971-How-do-I-cancel-my-plan",
  elevenlabs:"https://elevenlabs.io/docs/help-center/account/cancellation-refunds/how-do-i-cancel-my-subscription",
  canva:"https://www.canva.com/help/cancel-canva-plan/",
  capcut:"https://www.capcut.com/help/cancel-subscription",
  kling:"https://kling.ai/app/membership",
  flick:"https://flick.art/docs/cancellation",
  suno:"https://help.suno.com/en/articles/4797249",
  netflix:"https://www.netflix.com/cancelplan",
  disney:"https://help.disneyplus.com/article/disneyplus-cancel",
  tving:"https://www.tving.com/my/pay",
  wavve:"https://www.wavve.com/my",
  watcha:"https://watcha.com/ko/settings",
  appletv:"https://support.apple.com/118428",
  coupang:"https://loyalty.coupang.com/loyalty/management/home",
  baemin:"https://www.baemin.com/",
  naverplus:"https://nid.naver.com/membership/subscribe",
  youtube:"https://support.google.com/youtube/answer/6308278",
  spotify:"https://www.spotify.com/account/subscription/"
};
