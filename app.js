"use strict";
const get = (id) => document.getElementById(id);
for (const link of document.querySelectorAll(".language-switch a")) {
  const route = link.getAttribute("href");
  const setDestination = () => {
    const base = location.protocol === "file:" ? "https://ai-plan-meter-kr.vcgrywnf6v.chatgpt.site" : "";
    const section = ["#advisor","#guides"].includes(location.hash) ? location.hash : "";
    link.href = base + route + section;
  };
  setDestination();
  window.addEventListener("hashchange",setDestination);
}
const locale = document.documentElement.lang;
const [localCurrency,timeZone,budgetPresets] = ({
  ko:["KRW","Asia/Seoul",[20000,40000,80000,120000,250000,500000,1000000]],
  en:["USD","America/New_York",[15,30,60,100,200,400,800]],
  ja:["JPY","Asia/Tokyo",[2000,5000,10000,15000,30000,60000,120000]],
  "zh-CN":["CNY","Asia/Shanghai",[100,200,400,600,1200,2500,5000]]
})[locale];
const currencies = [...new Set([localCurrency,"USD","KRW","JPY","CNY"])];
const displayCurrencies = [...new Set([localCurrency,"USD"])];
const fractionDigits = currency => currency === "USD" || currency === "CNY" ? 2 : 0;
const format = (value,currency) => locale === "ko" && currency === "KRW"
  ? new Intl.NumberFormat(locale,{maximumFractionDigits:0}).format(value) + "원"
  : new Intl.NumberFormat(locale,{style:"currency",currency}).format(value);
const STRINGS = {
  ko: {
    categoryAria:"서비스 범주",
    categories:{ai:"🤖 AI 서비스",ott:"🎬 OTT · 멤버십",all:"🔥 전체"},
    groups:{"대화·검색":"대화·검색","코딩·앱 제작":"코딩·앱 제작","이미지·영상·음성":"이미지·영상·음성","동영상 스트리밍":"동영상 스트리밍","멤버십·배송":"멤버십·배송","음악·프리미엄":"음악·프리미엄"},
    bundleTitle:"번들·중복 절약",
    bundleTotal:"번들·중복을 정리하면 월 {amount} 아낄 수 있어요",
    tagSave:"절약", tagCheck:"확인", tagDup:"중복",
    count:"{n}개", mobileCount:"{n}개 구독",
    planPlaceholder:"플랜 선택 / 직접 입력", official:"공식 요금", approx:"약 ",
    currencyAria:"결제 통화", monthlyAria:"월 구독료", planAria:"플랜", includeAria:"합계에 포함",
    msg:{
      naverNetflixAd:"네이버 멤버십의 디지털 콘텐츠 혜택으로 넷플릭스 광고형 스탠다드를 추가 요금 없이 볼 수 있어요. 넷플릭스에 따로 내는 {price}을 아끼는 셈이에요.",
      naverNetflixUpgrade:"네이버 멤버십에서 넷플릭스 {plan}(으)로 올리면 월 {fee}만 더 내면 돼요. 넷플릭스 정가 {price}보다 {saving} 저렴해요.",
      naverNetflixFlex:"네이버 멤버십의 콘텐츠 혜택은 넷플릭스 광고형 스탠다드가 무료예요. 광고 없이 보려면 스탠다드 +6,500원, 프리미엄 +10,000원을 더 내면 됩니다.",
      naverSpotify:"네이버 멤버십의 디지털 콘텐츠 혜택으로 스포티파이 프리미엄 베이직을 추가 요금 없이 쓸 수 있어요. {price}을 아끼는 셈이에요.",
      naverSpotifyOther:"네이버 멤버십 혜택은 스포티파이 프리미엄 베이직 기준이에요. 지금 고른 요금제와 겹치는 부분을 확인하세요.",
      tvingApple:"티빙 프리미엄에는 Apple TV+ 콘텐츠가 포함돼 있어요. Apple TV를 따로 결제하지 않아도 됩니다.",
      tvingWavve:"티빙과 웨이브를 함께 본다면 더블 이용권(광고형 스탠다드 {ad}, 스탠다드 {standard})이 개별 결제보다 저렴해요.",
      tvingWavveSave:"티빙·웨이브 더블 이용권을 쓰면 지금 조합보다 월 {saving} 저렴해요.",
      coupang:"쿠팡 와우에는 쿠팡플레이(HBO·최신 영화)와 쿠팡이츠 무료배달이 포함돼 있어요. OTT를 따로 결제하기 전에 겹치는 콘텐츠를 확인하세요.",
      youtubeSpotify:"유튜브 프리미엄에 유튜브 뮤직 프리미엄이 포함돼 있어요. 스포티파이와 음악 구독이 겹치니 하나만 남기는 걸 검토하세요."
    }
  },
  en: {
    categoryAria:"Service category",
    categories:{ai:"🤖 AI services",ott:"🎬 OTT · memberships",all:"🔥 All"},
    groups:{"대화·검색":"Chat & search","코딩·앱 제작":"Coding & apps","이미지·영상·음성":"Image · video · voice","동영상 스트리밍":"Video streaming","멤버십·배송":"Memberships","음악·프리미엄":"Music & premium"},
    bundleTitle:"Bundles & overlaps",
    bundleTotal:"Bundles and overlaps could save {amount} a month",
    tagSave:"Save", tagCheck:"Check", tagDup:"Overlap",
    count:"{n}", mobileCount:"{n} subs",
    planPlaceholder:"Choose a plan / enter amount", official:"Official price", approx:"≈ ",
    currencyAria:"billing currency", monthlyAria:"monthly cost", planAria:"plan", includeAria:"include in total",
    msg:{
      naverNetflixAd:"Your NAVER Membership digital content benefit includes Netflix Standard with ads at no extra cost — {price} you no longer pay separately.",
      naverNetflixUpgrade:"Upgrading to Netflix {plan} through NAVER Membership costs just {fee} more a month, {saving} less than the {price} list price.",
      naverNetflixFlex:"A NAVER Membership content benefit covers Netflix Standard with ads. Ad-free costs +6,500 KRW for Standard or +10,000 KRW for Premium.",
      naverSpotify:"NAVER Membership includes Spotify Premium Basic as its monthly content benefit — {price} you no longer pay separately.",
      naverSpotifyOther:"The NAVER Membership benefit covers Spotify Premium Basic. Check how it overlaps with the plan you picked.",
      tvingApple:"TVING Premium includes Apple TV+ titles, so you do not need a separate Apple TV subscription.",
      tvingWavve:"Watching both TVING and Wavve? The double pass (ads {ad}, Standard {standard}) costs less than paying for each.",
      tvingWavveSave:"The TVING·Wavve double pass costs {saving} less a month than your current picks.",
      coupang:"Coupang WOW includes Coupang Play (HBO and new releases) and free Coupang Eats delivery. Check for overlapping titles before paying for another OTT.",
      youtubeSpotify:"YouTube Premium already includes YouTube Music Premium, so Spotify overlaps on music. Consider keeping just one."
    }
  },
  ja: {
    categoryAria:"サービスのカテゴリ",
    categories:{ai:"🤖 AIサービス",ott:"🎬 OTT・メンバーシップ",all:"🔥 すべて"},
    groups:{"대화·검색":"対話・検索","코딩·앱 제작":"コーディング・アプリ制作","이미지·영상·음성":"画像・動画・音声","동영상 스트리밍":"動画ストリーミング","멤버십·배송":"メンバーシップ","음악·프리미엄":"音楽・プレミアム"},
    bundleTitle:"まとめ・重複の見直し",
    bundleTotal:"まとめ・重複の見直しで月{amount}節約できます",
    tagSave:"節約", tagCheck:"確認", tagDup:"重複",
    count:"{n}件", mobileCount:"{n}件",
    planPlaceholder:"プランを選択 / 直接入力", official:"公式料金", approx:"約",
    currencyAria:"決済通貨", monthlyAria:"月額", planAria:"プラン", includeAria:"合計に含む",
    msg:{
      naverNetflixAd:"NAVERメンバーシップのデジタルコンテンツ特典でNetflix広告付きスタンダードが追加料金なしで見られます。別に払う{price}が浮きます。",
      naverNetflixUpgrade:"NAVERメンバーシップ経由でNetflix {plan}に上げると月{fee}の追加で済みます。通常価格{price}より{saving}安くなります。",
      naverNetflixFlex:"NAVERメンバーシップの特典はNetflix広告付きスタンダードが無料です。広告なしはスタンダード+6,500ウォン、プレミアム+10,000ウォンです。",
      naverSpotify:"NAVERメンバーシップのデジタルコンテンツ特典でSpotifyプレミアムベーシックが追加料金なしで使えます。{price}が浮きます。",
      naverSpotifyOther:"NAVERメンバーシップの特典はSpotifyプレミアムベーシックが対象です。選んだプランとの重なりを確認してください。",
      tvingApple:"TVINGプレミアムにはApple TV+の作品が含まれています。Apple TVを別に契約する必要はありません。",
      tvingWavve:"TVINGとWavveを一緒に見るなら、ダブル利用券（広告付き{ad}、スタンダード{standard}）が個別契約より安いです。",
      tvingWavveSave:"TVING・Wavveダブル利用券なら、今の組み合わせより月{saving}安くなります。",
      coupang:"Coupang WOWにはCoupang Play（HBO・最新映画）とCoupang Eatsの無料配送が含まれます。他のOTTを契約する前に重なる作品を確認してください。",
      youtubeSpotify:"YouTube PremiumにはYouTube Music Premiumが含まれています。Spotifyと音楽が重なるので、どちらか一つに絞ることを検討してください。"
    }
  },
  "zh-CN": {
    categoryAria:"服务类别",
    categories:{ai:"🤖 AI 服务",ott:"🎬 OTT · 会员",all:"🔥 全部"},
    groups:{"대화·검색":"对话·搜索","코딩·앱 제작":"编程·应用制作","이미지·영상·음성":"图片·视频·语音","동영상 스트리밍":"视频流媒体","멤버십·배송":"会员·配送","음악·프리미엄":"音乐·高级"},
    bundleTitle:"合并订阅与去重",
    bundleTotal:"合并订阅并去重后每月可省 {amount}",
    tagSave:"可省", tagCheck:"确认", tagDup:"重复",
    count:"{n} 项", mobileCount:"{n} 项",
    planPlaceholder:"选择套餐 / 直接输入", official:"官方价格", approx:"约 ",
    currencyAria:"计费货币", monthlyAria:"月费", planAria:"套餐", includeAria:"计入合计",
    msg:{
      naverNetflixAd:"NAVER 会员的数字内容权益可免费观看 Netflix 含广告标准套餐，相当于省下 {price}。",
      naverNetflixUpgrade:"通过 NAVER 会员升级到 Netflix {plan}，每月只需再加 {fee}，比原价 {price} 便宜 {saving}。",
      naverNetflixFlex:"NAVER 会员权益覆盖 Netflix 含广告标准套餐。去广告需标准 +6,500韩元、高级 +10,000韩元。",
      naverSpotify:"NAVER 会员的数字内容权益可免费用 Spotify Premium 基础版，相当于省下 {price}。",
      naverSpotifyOther:"NAVER 会员权益适用于 Spotify Premium 基础版，请确认与所选套餐的重叠部分。",
      tvingApple:"TVING 高级套餐包含 Apple TV+ 内容，无需另行订阅 Apple TV。",
      tvingWavve:"同时看 TVING 和 Wavve 时，双套餐（含广告 {ad}、标准 {standard}）比分别付费便宜。",
      tvingWavveSave:"使用 TVING·Wavve 双套餐比现在的组合每月便宜 {saving}。",
      coupang:"Coupang WOW 包含 Coupang Play（HBO、最新电影）和 Coupang Eats 免配送费。另订 OTT 前请先确认内容是否重叠。",
      youtubeSpotify:"YouTube Premium 已包含 YouTube Music Premium，与 Spotify 的音乐订阅重叠，建议只保留一个。"
    }
  }
};
const S = STRINGS[locale] || STRINGS.ko;
const LABEL_TOKENS = {
  en:[["광고형 스탠다드","Standard with ads"],["Premium 베이직","Premium Basic"],["Premium 개인","Premium Individual"],["Premium 학생","Premium Student"],["Premium 듀오 (2인)","Premium Duo (2 people)"],["와우 멤버십","WOW membership"],["멤버십 연간 월 환산","Annual ÷ 12"],["멤버십 월간","Monthly"],["Apple TV (단일 요금)","Apple TV (single plan)"],["YouTube Music Premium","YouTube Music"],["연 결제 월 환산","annual ÷ 12"],["12개월 월 환산","12 months ÷ 12"],["스탠다드","Standard"],["프리미엄","Premium"],["베이직","Basic"],["월 결제","monthly"]],
  ja:[["광고형 스탠다드","広告付きスタンダード"],["Premium 베이직","Premiumベーシック"],["Premium 개인","Premium個人"],["Premium 학생","Premium学生"],["Premium 듀오 (2인)","Premiumデュオ（2人）"],["와우 멤버십","WOWメンバーシップ"],["멤버십 연간 월 환산","年会費の月換算"],["멤버십 월간","月額"],["Apple TV (단일 요금)","Apple TV（単一料金）"],["YouTube Music Premium","YouTube Music"],["연 결제 월 환산","年払いの月換算"],["12개월 월 환산","12か月の月換算"],["스탠다드","スタンダード"],["프리미엄","プレミアム"],["베이직","ベーシック"],["월 결제","月払い"]],
  "zh-CN":[["광고형 스탠다드","含广告标准"],["Premium 베이직","Premium 基础"],["Premium 개인","Premium 个人"],["Premium 학생","Premium 学生"],["Premium 듀오 (2인)","Premium 双人（2人）"],["와우 멤버십","WOW 会员"],["멤버십 연간 월 환산","年费月均"],["멤버십 월간","月付"],["Apple TV (단일 요금)","Apple TV（单一价格）"],["YouTube Music Premium","YouTube Music"],["연 결제 월 환산","年付月均"],["12개월 월 환산","12个月月均"],["스탠다드","标准"],["프리미엄","高级"],["베이직","基础"],["월 결제","月付"]]
};
function planLabel(label) {
  const tokens = LABEL_TOKENS[locale];
  if (!tokens || !label) return label;
  let out = label;
  for (const [from,to] of tokens) out = out.split(from).join(to);
  return out;
}
const PRESETS = {
  ko:{
    work:["직장인 국룰","ChatGPT + Perplexity"],
    developer:["개발자 세트","Claude + Cursor"],
    creator:["크리에이터 세트","ChatGPT + ElevenLabs + Canva"],
    "ott-value":["가성비 2종","넷플릭스 광고형 + 티빙 광고형"],
    "ott-membership":["멤버십 콤보","네이버 멤버십 + 쿠팡 와우"],
    "ott-binge":["정주행 세트","티빙 + 웨이브 스탠다드"]
  },
  en:{
    work:["Office standard","ChatGPT + Perplexity"],
    developer:["Developer set","Claude + Cursor"],
    creator:["Creator set","ChatGPT + ElevenLabs + Canva"],
    "ott-value":["Budget pair","Netflix ads + TVING ads"],
    "ott-membership":["Membership combo","NAVER Membership + Coupang WOW"],
    "ott-binge":["Binge set","TVING + Wavve Standard"]
  },
  ja:{
    work:["会社員の定番","ChatGPT + Perplexity"],
    developer:["開発者セット","Claude + Cursor"],
    creator:["クリエイターセット","ChatGPT + ElevenLabs + Canva"],
    "ott-value":["コスパ2本","Netflix広告付き + TVING広告付き"],
    "ott-membership":["メンバーシップ","NAVERメンバーシップ + Coupang WOW"],
    "ott-binge":["一気見セット","TVING + Wavve スタンダード"]
  },
  "zh-CN":{
    work:["上班族标配","ChatGPT + Perplexity"],
    developer:["开发者组合","Claude + Cursor"],
    creator:["创作者组合","ChatGPT + ElevenLabs + Canva"],
    "ott-value":["省钱两款","Netflix 含广告 + TVING 含广告"],
    "ott-membership":["会员组合","NAVER会员 + Coupang WOW"],
    "ott-binge":["追剧组合","TVING + Wavve 标准"]
  }
}[locale];
const plans = [
  {id:"chatgpt",name:"ChatGPT",icon:"◉"},
  {id:"gemini",name:"Gemini",icon:"✦"},
  {id:"claude",name:"Claude",icon:"✳"},
  ...Object.entries(extraServices).map(([id,[name]]) => ({id,name,icon:name[0]})),
  ...Object.entries(ottServices).map(([id,meta]) => ({
    id,
    name:typeof meta.name === "string" ? meta.name : (meta.name[locale] || meta.name.ko),
    icon:meta.icon, bg:meta.bg, fg:meta.fg, category:"ott"
  }))
].map(plan => {
  const [bg,fg] = plan.bg ? [plan.bg,plan.fg] : (aiTiles[plan.id] || ["#edf0ff","#3543bf"]);
  return {category:"ai", ...plan, bg, fg, price:0, enabled:false, currency:localCurrency};
});
let exchange = null;
const exchangeKey = "planmeter-usd-rates-v2";
const normalize = (value, currency) => {
  const scale = 10 ** fractionDigits(currency);
  return Math.round(Math.min(99999999, Math.max(0, Number(value) || 0)) * scale) / scale;
};
function convert(value, from, to) {
  if (!value || from === to) return value;
  return exchange ? value / exchange.rates[from] * exchange.rates[to] : null;
}
function amounts(plans) {
  const entries = [...plans];
  return Object.fromEntries(currencies.map(currency => {
    const values = entries.map(plan => convert(plan.price,plan.currency,currency));
    return [currency,values.includes(null) ? null : values.reduce((sum,value) => sum+value,0)];
  }));
}
function showAmounts(total, multiplier = 1) {
  const available = displayCurrencies.some(currency => total[currency] !== null) ? displayCurrencies : currencies;
  return available
    .filter(currency => total[currency] !== null)
    .map(currency => format(total[currency] * multiplier, currency))
    .join(" / ") || "환산 대기 중";
}
function planPrice(amount,currency) {
  const local = convert(amount,currency,localCurrency);
  const original = format(amount,currency);
  return amount && currency !== localCurrency && local !== null
    ? S.approx + format(local,localCurrency) + " (" + original + ")"
    : format(amount,amount ? currency : localCurrency);
}
let calculated;
const popularPresets = new Map([
  ["work",[["chatgpt",2],["perplexity",1]]],
  ["developer",[["claude",1],["cursor",1]]],
  ["creator",[["chatgpt",2],["elevenlabs",1],["canva",1]]],
  ["ott-value",[["netflix",0],["tving",0]]],
  ["ott-membership",[["naverplus",0],["coupang",0]]],
  ["ott-binge",[["tving",2],["wavve",2]]]
]);
const presetButtons = [...get("popularPresets").querySelectorAll("[data-preset]")];

function update() {
  get("resetCalculator").hidden = !plans.some(plan =>
    plan.price !== 0 || plan.enabled || plan.preset != null || plan.currency !== localCurrency
  );
  if (!get("resetCalculator").hidden) get("status").textContent = "";
  const active = plans.filter(plan => plan.enabled && plan.price > 0);
  const monthly = amounts(active);
  const savingButton = get("saveOpen");
  savingButton.classList.toggle("no-spend", !active.length);
  if (active.length) get("saveStatus").textContent = "";
  const primaryCurrency = currencies.find(currency => monthly[currency] !== null);
  const primary = primaryCurrency ? format(monthly[primaryCurrency],primaryCurrency) : "환산 대기 중";
  get("monthly").textContent = primary;
  get("monthlyUSD").textContent = localCurrency !== "USD" && monthly[localCurrency] !== null && monthly.USD !== null ? S.approx + format(monthly.USD, "USD") : "";
  get("annual").textContent = showAmounts(monthly, 12);
  get("count").textContent = fillTemplate(S.count, {n:String(active.length)});
  get("mobileMonthly").textContent = primary;
  get("mobileAnnual").textContent = primaryCurrency ? format(monthly[primaryCurrency] * 12,primaryCurrency) : "환산 대기 중";
  get("mobileCount").textContent = fillTemplate(S.mobileCount, {n:String(active.length)});
  get("presetReset").disabled = get("resetCalculator").hidden;
  for (const button of presetButtons) {
    const picks = popularPresets.get(button.dataset.preset);
    button.setAttribute("aria-pressed",String(active.length === picks.length &&
      picks.every(([id,index]) => active.some(plan => plan.id === id && plan.preset === String(index)))));
  }
  calculated = {monthly};
  renderBundles(active);
  for (const plan of plans) {
    const equivalent = get("eq-" + plan.id);
    if (!equivalent) continue;
    const other = plan.currency === localCurrency ? "USD" : localCurrency;
    const converted = convert(plan.price,plan.currency,other);
    equivalent.textContent = plan.price && other !== plan.currency && converted !== null ? S.approx + format(converted,other) : "";
  }
}

function fillTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => key in values ? values[key] : match);
}

function bundleItems(active) {
  const byId = new Map(active.map(plan => [plan.id, plan]));
  const items = [];
  const priceText = plan => format(plan.price, plan.currency);
  const presetOf = plan => plan && plan.preset != null ? Number(plan.preset) : null;
  const naver = byId.get("naverplus"), netflix = byId.get("netflix"), spotify = byId.get("spotify");
  const tving = byId.get("tving"), wavve = byId.get("wavve"), appletv = byId.get("appletv");
  const coupang = byId.get("coupang"), youtube = byId.get("youtube");

  if (naver && netflix) {
    const index = presetOf(netflix);
    const fee = bundleFacts.netflixUpgrade[index];
    const title = netflix.name + " + " + naver.name;
    if (index === 0) {
      items.push({title, tag:"save", saving:netflix.price > 0 ? {amount:netflix.price, currency:netflix.currency} : null,
        detail:fillTemplate(S.msg.naverNetflixAd, {price:priceText(netflix)})});
    } else if (fee && netflix.currency === "KRW" && netflix.price > fee) {
      items.push({title, tag:"save", saving:{amount:netflix.price - fee, currency:"KRW"},
        detail:fillTemplate(S.msg.naverNetflixUpgrade, {plan:planLabel(catalog.netflix[index][0]), fee:format(fee,"KRW"), price:priceText(netflix), saving:format(netflix.price - fee,"KRW")})});
    } else {
      items.push({title, tag:"check", saving:null, detail:S.msg.naverNetflixFlex});
    }
  }
  if (naver && spotify) {
    const index = presetOf(spotify);
    const title = spotify.name + " + " + naver.name;
    if (index === 1 && spotify.price > 0) {
      items.push({title, tag:"save", saving:{amount:spotify.price, currency:spotify.currency},
        detail:fillTemplate(S.msg.naverSpotify, {price:priceText(spotify)})});
    } else {
      items.push({title, tag:"check", saving:null, detail:S.msg.naverSpotifyOther});
    }
  }
  if (tving && appletv && [3,5].includes(presetOf(tving))) {
    items.push({title:appletv.name + " + " + tving.name, tag:"save",
      saving:appletv.price > 0 ? {amount:appletv.price, currency:appletv.currency} : null,
      detail:S.msg.tvingApple});
  }
  if (tving && wavve) {
    const pair = presetOf(tving) + "-" + presetOf(wavve);
    const double = bundleFacts.tvingWavveDouble;
    const title = tving.name + " + " + wavve.name;
    const isAd = pair === "0-0";
    const isStandard = ["2-2","2-5","5-2","5-5"].includes(pair);
    if ((isAd || isStandard) && tving.currency === "KRW" && wavve.currency === "KRW") {
      const target = isAd ? double.ad : double.standard;
      const saved = tving.price + wavve.price - target;
      items.push({title, tag:"save", saving:saved > 0 ? {amount:saved, currency:"KRW"} : null,
        detail:fillTemplate(S.msg.tvingWavveSave, {saving:format(saved,"KRW")})});
    } else {
      items.push({title, tag:"check", saving:null,
        detail:fillTemplate(S.msg.tvingWavve, {ad:format(double.ad,"KRW"), standard:format(double.standard,"KRW")})});
    }
  }
  if (coupang) items.push({title:coupang.name, tag:"check", saving:null, detail:S.msg.coupang});
  if (youtube && spotify) items.push({title:youtube.name + " + " + spotify.name, tag:"dup", saving:null, detail:S.msg.youtubeSpotify});
  return items;
}

function renderBundles(active) {
  const box = get("bundleNote");
  if (!box) return;
  const items = bundleItems(active);
  if (!items.length) {
    box.hidden = true;
    box.replaceChildren();
    return;
  }
  const list = element("ul","bundle-list");
  let total = 0, totalCurrency = null, mixed = false;
  for (const item of items) {
    const li = element("li","bundle-item");
    const line = element("strong","");
    line.append(document.createTextNode(item.title));
    if (item.saving) {
      line.append(element("span","bundle-tag is-save","−" + format(item.saving.amount, item.saving.currency)));
      if (totalCurrency && totalCurrency !== item.saving.currency) mixed = true;
      totalCurrency = item.saving.currency;
      total += item.saving.amount;
    } else {
      line.append(element("span","bundle-tag", item.tag === "dup" ? S.tagDup : S.tagCheck));
    }
    li.append(line, element("p","", item.detail));
    list.append(li);
  }
  const nodes = [element("h3","", S.bundleTitle), list];
  if (totalCurrency && !mixed && total > 0) {
    nodes.push(element("p","bundle-total", fillTemplate(S.bundleTotal, {amount:format(total,totalCurrency)})));
  }
  box.replaceChildren(...nodes);
  box.hidden = false;
}

function element(tag, className, label) {
  const node = document.createElement(tag);
  node.className = className;
  if (label) node.textContent = label;
  return node;
}

function serviceLogo(id) {
  return typeof embeddedLogos !== "undefined" && embeddedLogos[id] ? embeddedLogos[id] : null;
}

let currentCategory = "ai";
const rememberedGroups = {ai:Object.keys(serviceGroups)[0], ott:Object.keys(ottGroups)[0]};
let currentGroup = rememberedGroups.ai;

function groupDefinitions(category) {
  return category === "ott" ? ottGroups : serviceGroups;
}

function headingNode(label, isCategory) {
  return element("div", isCategory ? "row-heading is-category" : "row-heading", label);
}

function planRow(plan) {
  const row = element("div", "row");
  const icon = element("span", "icon service-icon");
  const logo = serviceLogo(plan.id);
  if (logo) {
    const image = document.createElement("img");
    image.alt = "";
    image.width = 25;
    image.height = 25;
    image.addEventListener("error", () => { icon.textContent = plan.icon; });
    image.src = logo;
    icon.append(image);
  } else {
    icon.textContent = plan.icon;
  }
  icon.style.background = plan.bg;
  icon.style.color = plan.fg;
  icon.setAttribute("aria-hidden", "true");
  const name = element("div", "name", plan.name);
  name.style.overflowWrap = "anywhere";
  const price = element("div", "money");
  const currency = document.createElement("select");
  currency.setAttribute("aria-label", plan.name + " " + S.currencyAria);
  currency.append(...currencies.map(code => new Option(code,code)));
  currency.value = plan.currency;
  const input = document.createElement("input");
  input.type = "number";
  input.inputMode = fractionDigits(plan.currency) ? "decimal" : "numeric";
  input.step = String(10 ** -fractionDigits(plan.currency));
  input.min = "0";
  input.max = "99999999";
  input.placeholder = "0";
  input.value = plan.preset != null ? normalize(plan.price, plan.currency) : plan.price || "";
  input.setAttribute("aria-label", plan.name + " " + S.monthlyAria);
  let picker;
  if (catalog[plan.id]?.length) {
    picker = element("select", "plan-pick");
    picker.id = "preset-" + plan.id;
    picker.setAttribute("aria-label", plan.name + " " + S.planAria);
    picker.append(new Option(S.planPlaceholder, ""));
    catalog[plan.id].forEach(([label, amount, code], index) => {
      picker.append(new Option(planLabel(label) + " · " + planPrice(amount,code), String(index)));
    });
    picker.value = plan.preset ?? "";
    picker.addEventListener("change", () => {
      if (!picker.value) {
        delete plan.preset;
        update();
        return;
      }
      const [, amount, code] = catalog[plan.id][Number(picker.value)];
      Object.assign(plan, {preset:picker.value, price:amount, currency:code, enabled:true});
      render();
      Array.from(get("rows").querySelectorAll(".plan-pick")).find(item => item.getAttribute("aria-label") === plan.name + " " + S.planAria)?.focus();
    });
    name.append(picker);
  }
  const source = element("a", "service-source", S.official);
  source.href = official[plan.id]; source.target = "_blank"; source.rel = "noopener";
  name.append(source);
  function clearPreset() {
    delete plan.preset;
    if (picker) picker.value = "";
  }
  input.addEventListener("input", () => {
    clearPreset();
    plan.price = normalize(input.value, plan.currency);
    if (plan.price > 0) {plan.enabled = true; toggle.checked = true;}
    update();
  });
  input.addEventListener("blur", () => {
    input.value = plan.preset != null ? normalize(plan.price, plan.currency) : plan.price || "";
  });
  currency.addEventListener("change", () => {
    clearPreset();
    plan.currency = currency.value;
    plan.price = normalize(plan.price, plan.currency);
    render();
  });
  price.append(input, currency);
  const amount = element("div", "");
  const equivalent = element("span", "equiv");
  equivalent.id = "eq-" + plan.id;
  amount.append(price, equivalent);
  const toggle = element("input", "toggle");
  toggle.type = "checkbox";
  toggle.checked = plan.enabled;
  toggle.setAttribute("aria-label", plan.name + " " + S.includeAria);
  toggle.addEventListener("change", () => { plan.enabled = toggle.checked; update(); });
  row.append(icon, name, amount, toggle);
  return row;
}

function render() {
  const nodes = [];
  if (currentCategory === "all") {
    for (const category of ["ai","ott"]) {
      nodes.push(headingNode(S.categories[category], true));
      for (const [group, ids] of Object.entries(groupDefinitions(category))) {
        nodes.push(headingNode(S.groups[group] || group, false));
        for (const plan of plans) {
          if (plan.category === category && ids.includes(plan.id)) nodes.push(planRow(plan));
        }
      }
    }
  } else {
    const ids = groupDefinitions(currentCategory)[currentGroup] || [];
    for (const plan of plans) {
      if (plan.category === currentCategory && ids.includes(plan.id)) nodes.push(planRow(plan));
    }
  }
  get("rows").replaceChildren(...nodes);
  update();
}

const resetCalculatorDialog = get("resetCalculatorDialog");
function openCalculatorReset() {
  resetCalculatorDialog.returnValue = "";
  resetCalculatorDialog.showModal();
}
function clearCalculatorPlans() {
  for (const plan of plans) {
    delete plan.preset;
    Object.assign(plan,{price:0,currency:localCurrency,enabled:false});
  }
  get("saveStatus").textContent = "";
}
get("resetCalculator").addEventListener("click",openCalculatorReset);
get("presetReset").addEventListener("click",openCalculatorReset);
for (const button of presetButtons) {
  button.addEventListener("click",() => {
    const picks = popularPresets.get(button.dataset.preset);
    const target = button.dataset.for === "ott" ? "ott" : "ai";
    clearCalculatorPlans();
    applyPresetPlans(picks);
    if (currentCategory === target) render();
    else selectCategory(target);
    const definitions = groupDefinitions(target);
    const [firstId] = picks[0];
    const group = Object.keys(definitions).find(name => definitions[name].includes(firstId));
    if (group && group !== currentGroup) selectGroup(group);
  });
}
get("mobileDetails").addEventListener("click",event => {
  event.preventDefault();
  const result = get("result");
  result.focus({preventScroll:true});
  result.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
});
resetCalculatorDialog.addEventListener("close", () => {
  if (resetCalculatorDialog.returnValue !== "reset") return;
  clearCalculatorPlans();
  render();
  get("result").focus({preventScroll:true});
  get("status").textContent = "계산을 초기화했어요.";
});
function shareData() {
  const {monthly} = calculated;
  const lines = ["월 " + showAmounts(monthly), "연 " + showAmounts(monthly, 12)];
  return {title:"내 구독료 · 플랜믹스", text:lines.join("\n"), url:location.protocol === "file:" ? "https://ai-plan-meter-kr.vcgrywnf6v.chatgpt.site/" : location.origin + location.pathname};
}
let shareImage = null;
async function makeShareCard() {
  const {monthly} = calculated;
  const active = plans.filter(plan => plan.enabled && plan.price > 0);
  const visible = active;
  const logos = await Promise.all(visible.map(async plan => {
    const src = serviceLogo(plan.id);
    if (!src) return null;
    const image = new Image();
    image.src = src;
    try { await image.decode(); return image; } catch { return null; }
  }));
  const brand = new Image();
  brand.src = new URL("/brand.svg",location.href).href;
  try { await brand.decode(); } catch {}
  const canvas = get("sharePreview");
  canvas.height = 470 + Math.ceil(visible.length / 2) * 54;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0,0,canvas.width,canvas.height);
  gradient.addColorStop(0,"#0f172a");
  gradient.addColorStop(1,"#1e3a8a");
  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  const glow = ctx.createRadialGradient(970,5,0,970,5,520);
  glow.addColorStop(0,"#38bdf8");
  glow.addColorStop(1,"#38bdf800");
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = "#38bdf833";
  ctx.lineWidth = 48;
  for (const radius of [229,277,325]) {
    ctx.beginPath();
    ctx.arc(835,84,radius,0,Math.PI * 2);
    ctx.stroke();
  }
  const line = (text,size,y,x=52,width=canvas.width-104,color="#f4f3ff") => {
    ctx.fillStyle = color;
    ctx.font = "700 " + size + 'px "Noto Sans KR", sans-serif';
    ctx.fillText(text,x,y,width);
  };
  line("플랜믹스  /  내 구독료",26,64,118,806,"#bfdbfe");
  if (brand.naturalWidth) ctx.drawImage(brand,52,30,52,52);
  line("월 " + showAmounts(monthly),57,157,52,896,"#7dd3fc");
  line("연 " + showAmounts(monthly,12),35,223);
  line("계산에 포함된 유료 구독 " + active.length + "개",25,290,52,896,"#c7dbf5");
  visible.forEach((plan,index) => {
    const label = planLabel(catalog[plan.id]?.[plan.preset]?.[0]);
    const x = 52 + index % 2 * 450;
    const y = 365 + Math.floor(index / 2) * 54;
    ctx.fillStyle = "#fff";
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x,y-28,38,38,9); ctx.fill(); }
    else ctx.fillRect(x,y-28,38,38);
    const logo = logos[index];
    if (logo) ctx.drawImage(logo,x+6,y-22,26,26);
    else line(plan.icon,20,y-2,x+8,22,"#1e3a8a");
    line(plan.name,20,y-6,x+49,370);
    if (label) line(label,15,y+15,x+49,370,"#c7dbf5");
  });
  line(new URL(shareData().url).hostname,21,canvas.height-48,52,896,"#93c5fd");
  const bytes = Uint8Array.from(atob(canvas.toDataURL("image/png").split(",")[1]), char => char.charCodeAt(0));
  shareImage = new File([bytes],"planmix.png",{type:"image/png"});
}
async function saveShareCard() {
  const file = shareImage;
  if (!file) return;
  const url = URL.createObjectURL(file);
  const link = element("a","");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}
const shareDialog = get("shareDialog");
get("shareOpen").addEventListener("click", async () => {
  const {title,text,url} = shareData();
  get("shareX").href = "https://x.com/intent/tweet?" + new URLSearchParams({text:title + "\n" + text,url});
  shareImage = null;
  get("sharePreview").hidden = true;
  get("copyShareImage").disabled = true;
  get("saveShareImage").disabled = true;
  get("shareStatus").textContent = "공유 이미지를 만드는 중…";
  shareDialog.showModal();
  try {
    await makeShareCard();
    get("sharePreview").hidden = false;
    get("copyShareImage").disabled = false;
    get("saveShareImage").disabled = false;
    get("shareStatus").textContent = "";
  } catch {
    get("shareStatus").textContent = "공유 이미지를 만들지 못했어요. 다시 시도해 주세요.";
  }
});
get("saveShareImage").addEventListener("click",saveShareCard);
get("copyShareImage").addEventListener("click",async () => {
  if (!shareImage) return;
  try {
    await navigator.clipboard.write([new ClipboardItem({"image/png":shareImage})]);
    get("shareStatus").textContent = "이미지를 복사했어요. X 작성창에서 Ctrl+V 또는 ⌘V로 붙여넣으세요.";
  } catch {
    get("shareStatus").textContent = "이미지 복사를 지원하지 않는 브라우저예요. 이미지를 저장해 첨부하세요.";
  }
});
async function shareCopy(message) {
  const {title,text,url} = shareData();
  const content = [title,text,url].join("\n");
  try {
    await navigator.clipboard.writeText(content);
    get("shareStatus").textContent = message;
  } catch {
    window.prompt("공유할 결과를 복사하세요.",content);
  }
}
get("copy").addEventListener("click", () => shareCopy("결과와 링크를 복사했어요."));
function selectGroup(group) {
  currentGroup = group;
  if (currentCategory !== "all") rememberedGroups[currentCategory] = group;
  for (const item of get("groupTabs").children) item.setAttribute("aria-pressed",String(item.dataset.group === group));
  render();
  get("rows").scrollTop = 0;
}

function renderGroupTabs() {
  const wrap = get("groupTabs");
  const definitions = currentCategory === "all" ? null : groupDefinitions(currentCategory);
  wrap.hidden = !definitions;
  if (!definitions) {
    wrap.replaceChildren();
    return;
  }
  wrap.replaceChildren(...Object.keys(definitions).map(group => {
    const button = element("button","group-button",S.groups[group] || group);
    button.type = "button";
    button.dataset.group = group;
    button.setAttribute("aria-pressed",String(group === currentGroup));
    button.addEventListener("click",() => selectGroup(group));
    return button;
  }));
}

function renderCategoryTabs() {
  const wrap = get("categoryTabs");
  if (!wrap) return;
  wrap.setAttribute("aria-label", S.categoryAria);
  wrap.replaceChildren(...["ai","ott","all"].map(category => {
    const button = element("button","category-tab",S.categories[category]);
    button.type = "button";
    button.dataset.category = category;
    button.setAttribute("role","tab");
    button.setAttribute("aria-selected",String(category === currentCategory));
    button.addEventListener("click",() => selectCategory(category));
    return button;
  }));
}

function renderPresets() {
  for (const button of presetButtons) {
    const scope = button.dataset.for || "ai";
    button.classList.toggle("is-hidden", currentCategory !== "all" && currentCategory !== scope);
    const labels = PRESETS && PRESETS[button.dataset.preset];
    if (!labels) continue;
    const strong = button.querySelector("strong"), small = button.querySelector("small");
    if (strong) strong.textContent = labels[0];
    if (small) small.textContent = labels[1];
  }
}

function selectCategory(category) {
  if (currentCategory === "ai" || currentCategory === "ott") rememberedGroups[currentCategory] = currentGroup;
  currentCategory = category;
  currentGroup = category === "all" ? rememberedGroups.ai : rememberedGroups[category];
  renderCategoryTabs();
  renderGroupTabs();
  renderPresets();
  render();
  get("rows").scrollTop = 0;
}

renderCategoryTabs();
renderGroupTabs();
renderPresets();
const comparisonPresets = new Map([
  ["chatgpt-claude",[["chatgpt",2],["claude",1]]],
  ["chatgpt-vs-gemini",[["chatgpt",2],["gemini",2]]]
]);
function applyPresetPlans(picks) {
  for (const [id,preset] of picks) {
    const plan = plans.find(item => item.id === id);
    const [,price,currency] = catalog[id][preset];
    Object.assign(plan,{preset:String(preset),price,currency,enabled:true});
  }
}
const comparison = comparisonPresets.get(new URLSearchParams(location.search).get("compare"));
if (comparison) applyPresetPlans(comparison);
render();

function showRate(cached = false) {
  const time = new Intl.DateTimeFormat(locale, {
    timeZone, month:"short", day:"numeric", hour:"2-digit", minute:"2-digit", hour12:false,timeZoneName:"short"
  }).format(exchange.updated * 1000);
  const referenceCurrencies = localCurrency === "USD" ? ["JPY","CNY","KRW"] : [localCurrency];
  const formatter = new Intl.NumberFormat(locale,{maximumFractionDigits:4});
  const rate = referenceCurrencies.map(code => formatter.format(exchange.rates[code]) + " " + code).join(" / ");
  get("rate").textContent = "1 USD ≈ " + rate + " · " + time + " · " + (cached ? "저장된 환율" : "일 1회 갱신");
  for (const plan of plans) {
    const picker = get("preset-" + plan.id);
    if (!picker) continue;
    catalog[plan.id].forEach(([label,amount,code],index) => {
      picker.options[index+1].textContent = planLabel(label) + " · " + planPrice(amount,code);
    });
  }
  update();
  window.dispatchEvent(new Event("ratesupdated"));
}

const hasRates = rates => currencies.every(code => Number.isFinite(rates?.[code]) && rates[code] > 0);
async function loadRate() {
  try {
    const cached = JSON.parse(localStorage.getItem(exchangeKey));
    if (hasRates(cached?.rates) && cached.updated > 0 && Date.now() - cached.updated * 1000 < 7 * 86400000) {
      exchange = cached;
      if (cached.next * 1000 > Date.now()) {
        showRate();
        return;
      }
    }
  } catch {}
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD", {signal:AbortSignal.timeout(8000)});
    if (!response.ok) throw new Error("환율 조회 실패");
    const data = await response.json();
    if (data.result !== "success" || !hasRates(data.rates) || !(data.time_last_update_unix > 0)) throw new Error("환율 응답 오류");
    exchange = {rates:Object.fromEntries(currencies.map(code => [code,data.rates[code]])), updated:data.time_last_update_unix, next:data.time_next_update_unix};
    try { localStorage.setItem(exchangeKey, JSON.stringify(exchange)); } catch {}
    showRate();
  } catch {
    if (exchange) showRate(true);
    else get("rate").textContent = "환율을 불러오지 못했어요. 다른 통화로의 환산은 잠시 사용할 수 없어요.";
  }
}
loadRate();
