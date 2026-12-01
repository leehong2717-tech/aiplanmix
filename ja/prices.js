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

const serviceGroups = {
  "대화·검색": ["chatgpt","gemini","claude","perplexity","copilot","grok","notebook","deepseek"],
  "코딩·앱 제작": ["cursor","github","lovable","replit","windsurf","bolt"],
  "이미지·영상·음성": ["midjourney","firefly","runway","elevenlabs","canva","capcut","kling","suno"]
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
  suno:["Suno","https://suno.com/pricing",[["Basic",0],["Pro · 월 결제",10],["Premier · 월 결제",30],["Platinum · 월 결제",120],["Pro · 연 결제 월 환산",8],["Premier · 연 결제 월 환산",24],["Platinum · 연 결제 월 환산",100]]]
};
for (const [id,[,,options]] of Object.entries(extraServices)) {
  catalog[id] = options.map(([name,price,currency="USD"]) => [name,price,currency]);
}

const official = {
  chatgpt:"https://chatgpt.com/pricing",gemini:"https://gemini.google/kr/subscriptions/",claude:"https://claude.com/pricing",
  ...Object.fromEntries(Object.entries(extraServices).map(([id,[,url]]) => [id,url]))
};
