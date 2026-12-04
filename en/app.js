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
    groupAll:"전체 보기", categoryPlain:{ai:"AI 서비스",ott:"OTT·멤버십"},
    rowsNote:"{group} {n}개 서비스 · {category} 전체 {total}개",
    rowsNoteCategory:"{category} {total}개 서비스를 모두 표시하고 있어요",
    rowsNoteAll:"AI 서비스 {ai}개 · OTT·멤버십 {ott}개 · 모두 {total}개",
    bundleTitle:"번들·중복 절약",
    bundleTotal:"번들·중복을 정리하면 월 {amount} 아낄 수 있어요",
    tagSave:"절약", tagCheck:"확인", tagDup:"중복",
    count:"{n}개", mobileCount:"{n}개 구독",
    planPlaceholder:"플랜 선택 / 직접 입력", official:"공식 요금", approx:"약 ",
    currencyAria:"결제 통화", monthlyAria:"월 구독료", planAria:"플랜", includeAria:"합계에 포함",
    rateDaily:"일 1회 갱신", rateCached:"저장된 환율",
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
      coupangBaemin:"쿠팡 와우(쿠팡이츠 무료배달)와 배민클럽(알뜰배달 무료)을 함께 구독 중이에요. 주로 쓰는 배달 플랫폼 하나로 몰아주면 월 {price} 아낄 수 있어요.",
      youtubeSpotify:"유튜브 프리미엄에 유튜브 뮤직 프리미엄이 포함돼 있어요. 스포티파이와 음악 구독이 겹치니 하나만 남기는 걸 검토하세요."
    }
  },
  en: {
    categoryAria:"Service category",
    categories:{ai:"🤖 AI services",ott:"🎬 OTT · memberships",all:"🔥 All"},
    groups:{"대화·검색":"Chat & search","코딩·앱 제작":"Coding & apps","이미지·영상·음성":"Image · video · voice","동영상 스트리밍":"Video streaming","멤버십·배송":"Memberships","음악·프리미엄":"Music & premium"},
    groupAll:"Show all", categoryPlain:{ai:"AI services",ott:"OTT & membership"},
    rowsNote:"{group}: {n} services · {category} total {total}",
    rowsNoteCategory:"Showing all {total} {category}",
    rowsNoteAll:"{ai} AI services · {ott} OTT & membership · {total} in total",
    bundleTitle:"Bundles & overlaps",
    bundleTotal:"Bundles and overlaps could save {amount} a month",
    tagSave:"Save", tagCheck:"Check", tagDup:"Overlap",
    count:"{n}", mobileCount:"{n} subs",
    planPlaceholder:"Choose a plan / enter amount", official:"Official price", approx:"≈ ",
    currencyAria:"billing currency", monthlyAria:"monthly cost", planAria:"plan", includeAria:"include in total",
    rateDaily:"updated daily", rateCached:"cached rate",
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
      coupangBaemin:"You are subscribed to both Coupang WOW and Baemin Club for free delivery. Keeping just your primary delivery app could save {price} a month.",
      youtubeSpotify:"YouTube Premium already includes YouTube Music Premium, so Spotify overlaps on music. Consider keeping just one."
    }
  },
  ja: {
    categoryAria:"サービスのカテゴリ",
    categories:{ai:"🤖 AIサービス",ott:"🎬 OTT・メンバーシップ",all:"🔥 すべて"},
    groups:{"대화·검색":"対話・検索","코딩·앱 제작":"コーディング・アプリ制作","이미지·영상·음성":"画像・動画・音声","동영상 스트리밍":"動画ストリーミング","멤버십·배송":"メンバーシップ","음악·프리미엄":"音楽・プレミアム"},
    groupAll:"すべて表示", categoryPlain:{ai:"AIサービス",ott:"OTT・メンバーシップ"},
    rowsNote:"{group} {n}件 · {category}全体 {total}件",
    rowsNoteCategory:"{category} {total}件をすべて表示しています",
    rowsNoteAll:"AI {ai}件 · OTT・メンバーシップ {ott}件 · 合計 {total}件",
    bundleTitle:"まとめ・重複の見直し",
    bundleTotal:"まとめ・重複の見直しで月{amount}節約できます",
    tagSave:"節約", tagCheck:"確認", tagDup:"重複",
    count:"{n}件", mobileCount:"{n}件",
    planPlaceholder:"プランを選択 / 直接入力", official:"公式料金", approx:"約",
    currencyAria:"決済通貨", monthlyAria:"月額", planAria:"プラン", includeAria:"合計に含む",
    rateDaily:"1日1回更新", rateCached:"保存されたレート",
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
      coupangBaemin:"Coupang WOWとBaemin Clubの両方で無料配達を契約中です。メインの出前アプリに絞ると月{price}節約できます。",
      youtubeSpotify:"YouTube PremiumにはYouTube Music Premiumが含まれています。Spotifyと音楽が重なるので、どちらか一つに絞ることを検討してください。"
    }
  },
  "zh-CN": {
    categoryAria:"服务类别",
    categories:{ai:"🤖 AI 服务",ott:"🎬 OTT · 会员",all:"🔥 全部"},
    groups:{"대화·검색":"对话·搜索","코딩·앱 제작":"编程·应用制作","이미지·영상·음성":"图片·视频·语音","동영상 스트리밍":"视频流媒体","멤버십·배송":"会员·配送","음악·프리미엄":"音乐·高级"},
    groupAll:"显示全部", categoryPlain:{ai:"AI 服务",ott:"OTT·会员"},
    rowsNote:"{group} {n} 项 · {category}共 {total} 项",
    rowsNoteCategory:"正在显示全部 {total} 项{category}",
    rowsNoteAll:"AI {ai} 项 · OTT·会员 {ott} 项 · 共 {total} 项",
    bundleTitle:"合并订阅与去重",
    bundleTotal:"合并订阅并去重后每月可省 {amount}",
    tagSave:"可省", tagCheck:"确认", tagDup:"重复",
    count:"{n} 项", mobileCount:"{n} 项",
    planPlaceholder:"选择套餐 / 直接输入", official:"官方价格", approx:"约 ",
    currencyAria:"计费货币", monthlyAria:"月费", planAria:"套餐", includeAria:"计入合计",
    rateDaily:"每日更新一次", rateCached:"已保存的汇率",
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
      coupangBaemin:"同时订阅了 Coupang WOW 和 Baemin Club 的免配送费会员。若固定使用主要的一家，每月可省 {price}。",
      youtubeSpotify:"YouTube Premium 已包含 YouTube Music Premium，与 Spotify 的音乐订阅重叠，建议只保留一个。"
    }
  }
};
const S = STRINGS[locale] || STRINGS.ko;

// 영수증·해지 링크 문구. app.js 는 네 언어가 같은 코드를 쓰고 <html lang> 으로만 갈립니다.
const L10N = {
  ko: {
    cancelLink:"구독 해지", cancelAria:"공식 해지 페이지 열기",
    cancelTitle:"선택한 구독 해지 바로가기",
    cancelNote:"공식 해지·구독 관리 페이지가 새 창에서 열립니다. 로그인한 뒤 진행하세요.",
    receiptKicker:"PLANMIX RECEIPT", receiptDate:"2026.12",
    receiptSub:"내 구독료 영수증", receiptCount:"유료 구독 {n}개",
    receiptMonth:"월 합계", receiptYear:"연 합계",
    receiptLevel:"구독 레벨", levels:{
      frugal:"무지출 수호자", "ai-entry":"AI 갓생 입문자", "ai-craft":"프롬프트 장인",
      "ai-master":"AI 풀스택 마스터", "ai-architect":"AI 풀스택 아키텍트",
      "ott-value":"가성비 정주행러", "ott-critic":"방구석 OTT 평론가", "ott-king":"리모컨 제왕",
      "mix-light":"실속 하이브리드러", "mix-mid":"일·휴식 밸런서", "mix-full":"갓생 풀옵션 구독러",
      "logout-vip":"월급 로그아웃 VIP"
    },
    receiptFun:"1년이면 치킨 약 {n}마리 값!", receiptSave:"정리하면 월 {amount} 아낄 수 있어요",
    receiptEmpty:"아직 고른 구독이 없어요. 계산기에 구독을 추가해 보세요.",
    receiptTag:"AI · OTT 구독료 계산기", receiptFilename:"planmix-receipt.png",
    receiptPrint:"🧾 영수증 출력", receiptReprint:"다시 출력",
    receiptConfirmTitle:"놓친 구독은 없나요?",
    receiptConfirmBody:"현재 선택한 {n}개 구독(월 {amount})으로 영수증을 출력할까요? AI 서비스와 OTT·멤버십을 모두 확인해 보세요.",
    receiptConfirmCancel:"더 확인하기", receiptConfirmPrint:"영수증 출력하기",
    receiptSaveImage:"영수증 이미지 저장 (PNG)", receiptCopyImage:"이미지 복사",
    receiptCopyText:"결과와 링크 복사", receiptOpenX:"X 작성창 열기 ↗",
    receiptCopiedImage:"이미지를 복사했어요. X 작성창에서 Ctrl+V 또는 ⌘V로 붙여넣으세요.",
    receiptCopiedText:"결과와 링크를 복사했어요.",
    receiptFailed:"영수증 이미지를 만들지 못했어요. 다시 시도해 주세요.",
    receiptCopyBlocked:"이 브라우저에서는 이미지 복사를 지원하지 않아요. ‘영수증 이미지 저장 (PNG)’으로 저장해 첨부하세요.",
    levelBands:{low:10000, ai:[30000,80000], ott:[20000,50000], mix:[35000,80000], high:150000}, treat:20000
  },
  en: {
    cancelLink:"Cancel plan", cancelAria:"Open the official cancellation page",
    cancelTitle:"Cancellation shortcuts for your picks",
    cancelNote:"Each link opens the provider's official cancel or subscription page in a new tab. Sign in there to finish.",
    receiptKicker:"PLANMIX RECEIPT", receiptDate:"2026.12",
    receiptSub:"Your subscription receipt", receiptCount:"{n} paid subscriptions",
    receiptMonth:"Monthly total", receiptYear:"Yearly total",
    receiptLevel:"Subscriber level", levels:{
      frugal:"Zero-spend guardian", "ai-entry":"AI fresh starter", "ai-craft":"Prompt artisan",
      "ai-master":"Full-stack AI master", "ai-architect":"AI stack architect",
      "ott-value":"Budget binge-watcher", "ott-critic":"Couch critic", "ott-king":"Remote-control royalty",
      "mix-light":"Lean hybrid subscriber", "mix-mid":"Work-life balancer", "mix-full":"Full-option life maximalist",
      "logout-vip":"Paycheck-logout VIP"
    },
    receiptFun:"That is about {n} lattes a year!", receiptSave:"Trimming overlaps saves {amount} a month",
    receiptEmpty:"No paid subscriptions picked yet. Add a few in the calculator.",
    receiptTag:"AI · streaming subscription calculator", receiptFilename:"planmix-receipt.png",
    receiptPrint:"🧾 Print Receipt", receiptReprint:"Print again",
    receiptConfirmTitle:"Any subscriptions missing?",
    receiptConfirmBody:"Print a receipt for your selection — {n} subscription(s), {amount}/month? Check your AI services and OTT/membership plans too.",
    receiptConfirmCancel:"Keep checking", receiptConfirmPrint:"Print receipt",
    receiptSaveImage:"Save receipt image (PNG)", receiptCopyImage:"Copy image",
    receiptCopyText:"Copy results and link", receiptOpenX:"Open X composer ↗",
    receiptCopiedImage:"Image copied. Paste it in X with Ctrl+V or ⌘V.",
    receiptCopiedText:"Results and link copied.",
    receiptFailed:"Could not build the receipt image. Please try again.",
    levelBands:{low:8, ai:[24,64], ott:[16,40], mix:[28,64], high:120}, treat:5
  },
  ja: {
    cancelLink:"解約する", cancelAria:"公式の解約ページを開く",
    cancelTitle:"選んだサービスの解約リンク",
    cancelNote:"各リンクは公式の解約・契約管理ページを新しいタブで開きます。ログインして手続きしてください。",
    receiptKicker:"PLANMIX RECEIPT", receiptDate:"2026.12",
    receiptSub:"サブスク料金のレシート", receiptCount:"有料契約 {n}件",
    receiptMonth:"月合計", receiptYear:"年合計",
    receiptLevel:"サブスクレベル", levels:{
      frugal:"ゼロ円ガーディアン", "ai-entry":"AIデビュー初心者", "ai-craft":"プロンプト職人",
      "ai-master":"AIフルスタックマスター", "ai-architect":"AIスタック設計士",
      "ott-value":"コスパ一気見派", "ott-critic":"ソファの映画評論家", "ott-king":"リモコン帝王",
      "mix-light":"実力派ハイブリッド", "mix-mid":"仕事と趣味のバランサー", "mix-full":"フルオプション生活者",
      "logout-vip":"給料ログアウトVIP"
    },
    receiptFun:"1年でラーメン約{n}杯分！", receiptSave:"見直すと月{amount}節約できます",
    receiptEmpty:"まだ契約を選んでいません。計算機で追加してください。",
    receiptTag:"AI・動画サブスク料金計算ツール", receiptFilename:"planmix-receipt.png",
    receiptPrint:"🧾 レシート出力", receiptReprint:"再出力",
    receiptConfirmTitle:"選び忘れたサブスクはありませんか？",
    receiptConfirmBody:"選択中の{n}件のサブスク（月{amount}）でレシートを出力しますか？AIサービスとOTT・メンバーシップをすべて確認してみてください。",
    receiptConfirmCancel:"まだ確認する", receiptConfirmPrint:"レシートを出力",
    receiptSaveImage:"レシート画像を保存（PNG）", receiptCopyImage:"画像をコピー",
    receiptCopyText:"結果とリンクをコピー", receiptOpenX:"Xの投稿画面を開く ↗",
    receiptCopiedImage:"画像をコピーしました。Xの投稿画面で Ctrl+V または ⌘V で貼り付けてください。",
    receiptCopiedText:"結果とリンクをコピーしました。",
    receiptFailed:"レシート画像を作成できませんでした。もう一度お試しください。",
    levelBands:{low:1000, ai:[3000,8000], ott:[2000,5000], mix:[3500,8000], high:15000}, treat:1000
  },
  "zh-CN": {
    cancelLink:"退订", cancelAria:"打开官方退订页面",
    cancelTitle:"已选服务的退订入口",
    cancelNote:"每个链接会在新窗口打开官方退订或订阅管理页面，登录后即可办理。",
    receiptKicker:"PLANMIX RECEIPT", receiptDate:"2026.12",
    receiptSub:"我的订阅账单", receiptCount:"付费订阅 {n} 项",
    receiptMonth:"月合计", receiptYear:"年合计",
    receiptLevel:"订阅等级", levels:{
      frugal:"零花费守门员", "ai-entry":"AI 小白入门", "ai-craft":"提示词工匠",
      "ai-master":"AI 全栈大师", "ai-architect":"AI 全栈架构师",
      "ott-value":"性价比追剧党", "ott-critic":"沙发影评人", "ott-king":"遥控器之王",
      "mix-light":"精打细算混合派", "mix-mid":"工作娱乐平衡家", "mix-full":"全配人生订阅家",
      "logout-vip":"工资登出 VIP"
    },
    receiptFun:"一年约 {n} 杯奶茶的钱！", receiptSave:"整理后每月可省 {amount}",
    receiptEmpty:"还没有选择订阅。先去计算器添加吧。",
    receiptTag:"AI · 流媒体订阅费用计算器", receiptFilename:"planmix-receipt.png",
    receiptPrint:"🧾 打印账单", receiptReprint:"重新打印",
    receiptConfirmTitle:"有没有漏掉的订阅？",
    receiptConfirmBody:"要用当前选择的 {n} 项订阅（每月 {amount}）打印账单吗？请确认 AI 服务和 OTT/会员订阅是否都已选好。",
    receiptConfirmCancel:"再检查一下", receiptConfirmPrint:"打印账单",
    receiptSaveImage:"保存账单图片（PNG）", receiptCopyImage:"复制图片",
    receiptCopyText:"复制结果和链接", receiptOpenX:"打开 X 发布窗口 ↗",
    receiptCopiedImage:"图片已复制，在 X 发布窗口按 Ctrl+V 或 ⌘V 粘贴。",
    receiptCopiedText:"结果和链接已复制。",
    receiptFailed:"无法生成账单图片，请重试。",
    levelBands:{low:50, ai:[150,400], ott:[100,250], mix:[175,400], high:750}, treat:20
  }
}[locale] || STRINGS.ko;
// 추천 링크 문구. referralLinks(prices.js)에 등록된 서비스에 붙습니다.
const referralCopy = {
  ko:{cta:"Flick 시작하기 ↗", aria:"Flick 시작하기", note:""},
  en:{cta:"Start with Flick ↗", aria:"Start with Flick", note:""},
  ja:{cta:"Flickを始める ↗", aria:"Flickを始める", note:""},
  "zh-CN":{cta:"开始使用 Flick ↗", aria:"开始使用 Flick", note:""}
}[locale] || null;

const LABEL_TOKENS = {
  en:[["웹/Android","web/Android"],["1인","1 seat"],["기본","base"],["무료 웹 채팅 · API는 종량제","Free web chat · API billed per use"],["달러 연 결제 월 환산","USD annual ÷ 12"],["달러 안내가","USD list price"],["Ultra (구 Max 20×)","Ultra (formerly Max 20×)"],["미국 App Store","US App Store"],["미국 웹","US web"],["한국 App Store","Korea App Store"],["번들 · 한국","Korea bundle"],["무료","Free"],["미국","US"],["광고형 스탠다드","Standard with ads"],["Premium 베이직","Premium Basic"],["Premium 개인","Premium Individual"],["Premium 학생","Premium Student"],["Premium 듀오 (2인)","Premium Duo (2 people)"],["와우 멤버십","WOW membership"],["배민클럽 · 월간","Baemin Club Monthly"],["배민클럽 · 기존 프로모션","Promo rate"],["멤버십 연간 월 환산","Annual ÷ 12"],["멤버십 월간","Monthly"],["Apple TV (단일 요금)","Apple TV (single plan)"],["YouTube Music Premium","YouTube Music"],["연 결제 월 환산","annual ÷ 12"],["12개월 월 환산","12 months ÷ 12"],["스탠다드","Standard"],["프리미엄","Premium"],["베이직","Basic"],["월 결제","monthly"]],
  ja:[["웹/Android","ウェブ/Android"],["1인","1人"],["기본","基本"],["무료 웹 채팅 · API는 종량제","無料ウェブチャット・APIは従量制"],["달러 연 결제 월 환산","ドル年払いの月換算"],["달러 안내가","ドル表示価格"],["Ultra (구 Max 20×)","Ultra（旧Max 20×）"],["미국 App Store","米国App Store"],["미국 웹","米国ウェブ"],["한국 App Store","韓国App Store"],["번들 · 한국","韓国バンドル"],["무료","無料"],["미국","米国"],["광고형 스탠다드","広告付きスタンダード"],["Premium 베이직","Premiumベーシック"],["Premium 개인","Premium個人"],["Premium 학생","Premium学生"],["Premium 듀오 (2인)","Premiumデュオ（2人）"],["와우 멤버십","WOWメンバーシップ"],["배민클럽 · 월간","Baemin Club 月額"],["배민클럽 · 기존 프로모션","プロモ価格"],["멤버십 연간 월 환산","年会費の月換算"],["멤버십 월간","月額"],["Apple TV (단일 요금)","Apple TV（単一料金）"],["YouTube Music Premium","YouTube Music"],["연 결제 월 환산","年払いの月換算"],["12개월 월 환산","12か月の月換算"],["스탠다드","スタンダード"],["프리미엄","プレミアム"],["베이직","ベーシック"],["월 결제","月払い"]],
  "zh-CN":[["웹/Android","网页/Android"],["1인","1人"],["기본","基础"],["무료 웹 채팅 · API는 종량제","免费网页版 · API 按量计费"],["달러 연 결제 월 환산","美元年付月均"],["달러 안내가","美元标价"],["Ultra (구 Max 20×)","Ultra（原 Max 20×）"],["미국 App Store","美国 App Store"],["미국 웹","美国网页"],["한국 App Store","韩国 App Store"],["번들 · 한국","韩国套餐"],["무료","免费"],["미국","美国"],["광고형 스탠다드","含广告标准"],["Premium 베이직","Premium 基础"],["Premium 개인","Premium 个人"],["Premium 학생","Premium 学生"],["Premium 듀오 (2인)","Premium 双人（2人）"],["와우 멤버십","WOW 会员"],["배민클럽 · 월간","Baemin Club 月付"],["배민클럽 · 기존 프로모션","优惠价"],["멤버십 연간 월 환산","年费月均"],["멤버십 월간","月付"],["Apple TV (단일 요금)","Apple TV（单一价格）"],["YouTube Music Premium","YouTube Music"],["연 결제 월 환산","年付月均"],["12개월 월 환산","12个月月均"],["스탠다드","标准"],["프리미엄","高级"],["베이직","基础"],["월 결제","月付"]]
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
  ...Object.entries(extraServices).map(([id,[name]]) => {
    const label = typeof name === "string" ? name : (name[locale] || name.ko);
    return {id, name:label, icon:label[0]};
  }),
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
  // 영수증은 출력 시점의 스냅샷을 그대로 보여 준다(자동 갱신 없음).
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
  const coupang = byId.get("coupang"), youtube = byId.get("youtube"), baemin = byId.get("baemin");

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
  if (coupang && baemin) {
    items.push({title:coupang.name + " + " + baemin.name, tag:"dup", saving:baemin.price > 0 ? {amount:baemin.price, currency:baemin.currency} : null,
      detail:fillTemplate(S.msg.coupangBaemin, {price:priceText(baemin)})});
  } else if (coupang) {
    items.push({title:coupang.name, tag:"check", saving:null, detail:S.msg.coupang});
  }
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
// 분류 탭 마지막에 붙는 "전체 보기". 설문에서 고른 서비스가 여러 분류에 걸쳐 있을 때
// 계산기에서 한 번에 볼 수 있도록 씁니다. 기존 분류 순서 뒤에 두어 기본 분류·프리셋 이동은 그대로입니다.
const GROUP_ALL = "all";

function groupDefinitions(category) {
  const base = category === "ott" ? ottGroups : serviceGroups;
  const ids = [];
  for (const list of Object.values(base)) for (const id of list) if (!ids.includes(id)) ids.push(id);
  return {...base, [GROUP_ALL]: ids};
}
function groupLabel(group) {
  return group === GROUP_ALL ? S.groupAll : (S.groups[group] || group);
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
      // 행을 다시 그리지 않고 같은 행의 입력만 갱신한다(모바일에서 네이티브 피커가 다시 열리지 않도록).
      input.inputMode = fractionDigits(plan.currency) ? "decimal" : "numeric";
      input.step = String(10 ** -fractionDigits(plan.currency));
      input.value = normalize(plan.price, plan.currency);
      currency.value = plan.currency;
      toggle.checked = plan.enabled;
      update();
    });
    name.append(picker);
  }
  const links = element("div", "service-links");
  const inviteUrl = referralCopy && typeof referralLinks !== "undefined" ? referralLinks[plan.id] : "";
  if (inviteUrl) {
    const invite = element("a", "service-source service-referral", referralCopy.cta);
    invite.href = inviteUrl; invite.target = "_blank"; invite.rel = "sponsored noopener noreferrer";
    invite.title = plan.name + " — " + referralCopy.aria;
    links.append(invite);
  } else {
    const source = element("a", "service-source", S.official);
    source.href = official[plan.id]; source.target = "_blank"; source.rel = "noopener";
    links.append(source);
  }
  const cancelUrl = typeof cancelPages !== "undefined" ? cancelPages[plan.id] : "";
  if (cancelUrl) {
    const cancel = element("a", "service-cancel", L10N.cancelLink + " ↗");
    cancel.href = cancelUrl; cancel.target = "_blank"; cancel.rel = "noopener";
    cancel.title = plan.name + " — " + L10N.cancelAria;
    cancel.setAttribute("aria-label", plan.name + " " + L10N.cancelLink);
    links.append(cancel);
  }
  name.append(links);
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
  let note;
  const countOf = category => plans.filter(plan => plan.category === category).length;
  if (currentCategory === "all") {
    for (const category of ["ai","ott"]) {
      nodes.push(headingNode(S.categories[category], true));
      for (const [group, ids] of Object.entries(groupDefinitions(category))) {
        if (group === GROUP_ALL) continue;
        nodes.push(headingNode(S.groups[group] || group, false));
        for (const plan of plans) {
          if (plan.category === category && ids.includes(plan.id)) nodes.push(planRow(plan));
        }
      }
    }
    note = fillTemplate(S.rowsNoteAll, {ai:String(countOf("ai")), ott:String(countOf("ott")), total:String(plans.length)});
  } else {
    const definitions = groupDefinitions(currentCategory);
    const ids = definitions[currentGroup] || [];
    for (const plan of plans) {
      if (plan.category === currentCategory && ids.includes(plan.id)) nodes.push(planRow(plan));
    }
    note = currentGroup === GROUP_ALL
      ? fillTemplate(S.rowsNoteCategory, {category: S.categoryPlain[currentCategory], total: String(countOf(currentCategory))})
      : fillTemplate(S.rowsNote, {
          group: groupLabel(currentGroup), n: String(ids.length),
          category: S.categoryPlain[currentCategory], total: String(countOf(currentCategory))
        });
  }
  nodes.push(element("p", "rows-note", note));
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
function roundRect(ctx,x,y,w,h,r) {
  const radius = Math.min(r,w/2,h/2);
  ctx.beginPath();
  ctx.moveTo(x+radius,y);
  ctx.arcTo(x+w,y,x+w,y+h,radius);
  ctx.arcTo(x+w,y+h,x,y+h,radius);
  ctx.arcTo(x,y+h,x,y,radius);
  ctx.arcTo(x,y,x+w,y,radius);
  ctx.closePath();
}
// 구독 레벨: 유료 구독의 AI / OTT 비중과 월 총액을 함께 보는 12단계.
// 특수 금액대(1만 원 이하·15만 원 이상)를 먼저 가르고, 그다음 몰빵형과 밸런스형으로 나눈다.
// 금액 구간은 언어별 통화 기준이라 L10N.levelBands 에 있다.
function receiptLevel(active, totals) {
  const bands = L10N.levelBands;
  const currency = totals && totals.currency ? totals.currency : localCurrency;
  const ai = active.filter(plan => plan.category !== "ott");
  const ott = active.filter(plan => plan.category === "ott");
  const sum = list => amounts(list)[currency];
  const aiValue = sum(ai);
  const ottValue = sum(ott);
  const money = Number.isFinite(aiValue) && Number.isFinite(ottValue) && aiValue + ottValue > 0;
  const aiShare = money ? aiValue / (aiValue + ottValue) : (active.length ? ai.length / active.length : 0);
  const ottShare = money ? ottValue / (aiValue + ottValue) : (active.length ? ott.length / active.length : 0);
  const value = totals && Number.isFinite(totals.value) ? totals.value : null;
  if (value === null) {
    // 환율을 못 받아 금액을 못 낼 때는 개수 비중으로만 가른다.
    if (!active.length) return "frugal";
    return aiShare >= 0.7 ? "ai-entry" : ottShare >= 0.7 ? "ott-value" : "mix-light";
  }
  if (value <= bands.low) return "frugal";
  if (value >= bands.high) return aiShare >= 0.9 ? "ai-architect" : "logout-vip";
  if (aiShare >= 0.7) return value <= bands.ai[0] ? "ai-entry" : value <= bands.ai[1] ? "ai-craft" : "ai-master";
  if (ottShare >= 0.7) return value <= bands.ott[0] ? "ott-value" : value <= bands.ott[1] ? "ott-critic" : "ott-king";
  return value <= bands.mix[0] ? "mix-light" : value <= bands.mix[1] ? "mix-mid" : "mix-full";
}
function receiptLevelName(active, totals) {
  return L10N.levels[receiptLevel(active, totals)] || L10N.levels.frugal;
}
let receiptSnapshot = null;
function receiptTotals(live) {
  const source = live ? plans : receiptSnapshot || plans;
  const active = source.filter(plan => plan.enabled && plan.price > 0);
  const monthly = amounts(active);
  const currency = currencies.find(code => monthly[code] !== null) || localCurrency;
  return {active, monthly, currency, value:monthly[currency]};
}
function receiptSaving(active) {
  const items = typeof bundleItems === "function" ? bundleItems(active) : [];
  let total = 0, currency = null, mixed = false;
  for (const item of items) {
    if (!item.saving) continue;
    if (currency && currency !== item.saving.currency) mixed = true;
    currency = item.saving.currency;
    total += item.saving.amount;
  }
  return currency && !mixed && total > 0 ? {amount:total, currency} : null;
}
// 영수증 종이를 손으로 찢은 듯한 엣지. 출력할 때마다 새 시드로 모양을 다시 뽑는다.
const SVG_NS = "http://www.w3.org/2000/svg";
const TEAR_DEPTH = 14;
let receiptTear = null;

function tornSeed() {
  const seed = (Date.now() ^ (Math.random() * 0x100000000)) >>> 0;
  return seed || 1;
}

// 0~1 정규화 좌표의 찢김 라인. x=0 왼쪽, y=0 종이 안쪽, y=1 가장 깊게 뜯긴 곳.
function makeTornEdge(seed) {
  let state = seed >>> 0 || 1;
  const rnd = () => {
    state ^= state << 13; state >>>= 0;
    state ^= state >>> 17;
    state ^= state << 5; state >>>= 0;
    return state / 4294967296;
  };
  const a = rnd() * Math.PI * 2, b = rnd() * Math.PI * 2, c = rnd() * Math.PI * 2, d = rnd() * Math.PI * 2;
  // 낮은 주기부터 잔결까지 겹친 물결 — 손으로 뜯은 종이의 완만한 높낮이.
  const wave = t => 0.44
    + Math.sin(a + t * Math.PI * 1.7) * 0.12
    + Math.sin(b + t * Math.PI * 4.9) * 0.07
    + Math.sin(c + t * Math.PI * 9.7) * 0.045
    + Math.sin(d + t * Math.PI * 21.3) * 0.025;
  const clamp = y => Math.min(0.99, Math.max(0.01, y));
  const points = [{x:0, y:clamp(wave(0))}];
  let x = 0, fiber = 0, notch = null;
  while (x < 1) {
    x = Math.min(1, x + 0.0016 + rnd() * 0.0048 + (rnd() < 0.06 ? rnd() * 0.012 : 0));
    fiber = fiber * 0.7 + (rnd() - 0.5) * 0.3;      // 이어진 미세 요철
    const base = wave(x) + fiber * 0.6;
    let y = base;
    if (!notch && rnd() < 0.01) {                    // 가끔 손으로 깊게 뜯긴 홈
      notch = {start:x, end:Math.min(1, x + 0.02 + rnd() * 0.03), depth:0.62 + rnd() * 0.18};
    }
    if (notch && x <= notch.end) {
      const t = Math.min(1, Math.max(0, (x - notch.start) / Math.max(1e-4, notch.end - notch.start)));
      y = base + (notch.depth - base) * Math.sin(Math.PI * t);
    } else notch = null;
    if (rnd() < 0.018) y = Math.min(y, 0.015 + rnd() * 0.05);  // 얇게 붙어 남은 섬유
    points.push({x, y:clamp(y)});
  }
  return points;
}

function tornEdgeNode(points) {
  const width = 1000, depth = TEAR_DEPTH;
  const wrap = element("div","receipt-tear");
  wrap.setAttribute("aria-hidden","true");
  const svg = document.createElementNS(SVG_NS,"svg");
  svg.setAttribute("viewBox","0 0 " + width + " " + depth);
  svg.setAttribute("preserveAspectRatio","none");
  svg.setAttribute("focusable","false");
  const defs = document.createElementNS(SVG_NS,"defs");
  const grad = document.createElementNS(SVG_NS,"linearGradient");
  grad.setAttribute("id","rpTearInk");
  grad.setAttribute("x1","0"); grad.setAttribute("y1","0");
  grad.setAttribute("x2","0"); grad.setAttribute("y2",String(depth));
  grad.setAttribute("gradientUnits","userSpaceOnUse");
  for (const [offset,color] of [["0","#FFFDF8"],["0.58","#FFFDF8"],["1","#EDE3D0"]]) {
    const stop = document.createElementNS(SVG_NS,"stop");
    stop.setAttribute("offset",offset);
    stop.setAttribute("stop-color",color);
    grad.appendChild(stop);
  }
  defs.appendChild(grad);
  svg.appendChild(defs);
  const px = points.map(p => (p.x * width).toFixed(1) + " " + (p.y * depth).toFixed(2));
  const fill = document.createElementNS(SVG_NS,"path");
  fill.setAttribute("d","M0 0 L" + width + " 0 L" + px[px.length - 1] + " L" + px.slice().reverse().join(" L") + " Z");
  fill.setAttribute("fill","url(#rpTearInk)");
  const edge = document.createElementNS(SVG_NS,"path");
  edge.setAttribute("d","M" + px.slice().reverse().join(" L"));
  edge.setAttribute("fill","none");
  edge.setAttribute("stroke","#0F172A");
  edge.setAttribute("stroke-opacity","0.16");
  edge.setAttribute("stroke-width","1");
  edge.setAttribute("stroke-linejoin","round");
  edge.setAttribute("vector-effect","non-scaling-stroke");
  svg.append(fill,edge);
  wrap.appendChild(svg);
  return wrap;
}

// 캔버스 공유 카드용 종이 실루엣: 위·아래 모두 같은 찢김 생성기로 그린다.
function tornPaperPath(ctx,x,y,w,h,edge,topDepth,bottomDepth) {
  const top = edge.top, bottom = edge.bottom;
  const base = y + h - bottomDepth;
  ctx.beginPath();
  ctx.moveTo(x, y + topDepth);
  for (const p of top) ctx.lineTo(x + p.x * w, y + p.y * topDepth);
  ctx.lineTo(x + w, base + bottom[bottom.length - 1].y * bottomDepth);
  for (let i = bottom.length - 2; i >= 0; i--) {
    ctx.lineTo(x + bottom[i].x * w, base + bottom[i].y * bottomDepth);
  }
  ctx.lineTo(x, y + topDepth);
  ctx.closePath();
}
async function makeShareCard() {
  if (document.fonts?.ready) { try { await document.fonts.ready; } catch {} }
  const receiptData = receiptTotals();
  const {active, value:monthValue, currency} = receiptData;
  const money = amount => amount === null ? "—" : format(amount, currency);
  const logos = await Promise.all(active.map(async plan => {
    const src = serviceLogo(plan.id);
    if (!src) return null;
    const image = new Image();
    image.src = src;
    try { await image.decode(); return image; } catch { return null; }
  }));
  const brand = new Image();
  brand.src = new URL("brand.svg",location.href).href;
  try { await brand.decode(); } catch {}

  const saving = receiptSaving(active);
  const rowHeight = 54;
  const paperX = 52, paperW = 896;
  const headerHeight = 232;
  const listHeight = Math.max(active.length, 1) * rowHeight;
  const summaryHeight = 178;
  const funHeight = active.length ? 92 : 0;
  const saveHeight = saving ? 62 : 0;
  const footerHeight = 150;
  const qrBand = 160;
  const paperH = headerHeight + listHeight + summaryHeight + funHeight + saveHeight + qrBand + footerHeight;
  const canvas = get("sharePreview");
  canvas.width = 1000;
  canvas.height = paperH + 96;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const back = ctx.createLinearGradient(0,0,canvas.width,canvas.height);
  back.addColorStop(0,"#0b1120");
  back.addColorStop(1,"#1e3a8a");
  ctx.fillStyle = back;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  const glow = ctx.createRadialGradient(880,-40,0,880,-40,700);
  glow.addColorStop(0,"#38bdf866");
  glow.addColorStop(1,"#38bdf800");
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = "#38bdf81f";
  ctx.lineWidth = 26;
  for (const radius of [300,352,404]) {
    ctx.beginPath();
    ctx.arc(905,10,radius,0,Math.PI * 2);
    ctx.stroke();
  }

  const paperY = 48;
  if (!receiptTear) receiptTear = {bottom:makeTornEdge(tornSeed()), top:makeTornEdge(tornSeed())};
  const paperEdge = receiptTear;
  const drawPaper = () => tornPaperPath(ctx,paperX,paperY,paperW,paperH,paperEdge,12,22);
  ctx.save();
  ctx.shadowColor = "#02061780";
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  drawPaper();
  ctx.fillStyle = "#FCFCFA";
  ctx.fill();
  ctx.restore();
  drawPaper();
  ctx.save();
  ctx.strokeStyle = "#0F172A2E";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
  drawPaper();
  ctx.clip();

  const ink = "#1e293b", soft = "#5a6b84", accent = "#0284c7";
  const left = paperX + 54, right = paperX + paperW - 54;
  let y = paperY + 26;

  if (brand.naturalWidth) ctx.drawImage(brand,left,y,58,58);
  ctx.fillStyle = ink;
  ctx.font = '800 33px "Manrope","Noto Sans KR",sans-serif';
  ctx.textAlign = "left";
  ctx.fillText(L10N.receiptKicker,left + 74,y + 27);
  ctx.font = '700 19px "Manrope","Noto Sans KR",sans-serif';
  ctx.fillStyle = accent;
  ctx.fillText(L10N.receiptDate,left + 74,y + 53);
  ctx.textAlign = "right";
  ctx.font = '700 19px "Noto Sans KR",sans-serif';
  ctx.fillStyle = soft;
  ctx.fillText(fillTemplate(L10N.receiptCount,{n:String(active.length)}),right,y + 28);
  ctx.fillStyle = ink;
  ctx.font = '800 26px "Noto Sans KR",sans-serif';
  ctx.fillText(L10N.receiptSub,right,y + 60);
  y += 100;

  const rule = (yy,dash) => {
    ctx.save();
    ctx.strokeStyle = "#c7d3e2";
    ctx.lineWidth = 2;
    ctx.setLineDash(dash ? [9,9] : []);
    ctx.beginPath();
    ctx.moveTo(left,yy);
    ctx.lineTo(right,yy);
    ctx.stroke();
    ctx.restore();
  };
  rule(y,true);
  y += 26;
  let contentBottom = 0;

  if (!active.length) {
    ctx.textAlign = "left";
    ctx.fillStyle = soft;
    ctx.font = '700 22px "Noto Sans KR",sans-serif';
    ctx.fillText(L10N.receiptEmpty,left,y + 30,paperW - 108);
    contentBottom = y + 34;
  }
  for (const plan of active) {
    const index = active.indexOf(plan);
    const label = planLabel(catalog[plan.id]?.[plan.preset]?.[0]);
    ctx.textAlign = "left";
    ctx.fillStyle = ink;
    ctx.font = '800 23px "Noto Sans KR",sans-serif';
    ctx.fillText(plan.name,left,y + 32,470);
    if (label) {
      ctx.fillStyle = soft;
      ctx.font = '600 16px "Noto Sans KR",sans-serif';
      ctx.fillText(label,left,y + 52,470);
    }
    ctx.textAlign = "right";
    ctx.fillStyle = ink;
    ctx.font = '800 23px "Manrope","Noto Sans KR",sans-serif';
    const converted = plan.currency === currency ? plan.price : convert(plan.price,plan.currency,currency);
    ctx.fillText(converted === null ? "—" : money(converted),right,y + 34);
    const logo = logos[index];
    if (logo) {
      ctx.save();
      ctx.fillStyle = "#eef3fa";
      roundRect(ctx,right - 186,y + 10,34,34,9);
      ctx.fill();
      ctx.restore();
      ctx.drawImage(logo,right - 181,y + 15,24,24);
    }
    y += rowHeight;
  }
  y += 4;
  rule(y,true);
  y += 44;

  ctx.textAlign = "left";
  ctx.fillStyle = soft;
  ctx.font = '700 21px "Noto Sans KR",sans-serif';
  ctx.fillText(L10N.receiptMonth,left,y);
  ctx.textAlign = "right";
  ctx.fillStyle = ink;
  ctx.font = '900 40px "Manrope","Noto Sans KR",sans-serif';
  ctx.fillText(money(monthValue),right,y + 6);
  y += 54;
  ctx.textAlign = "left";
  ctx.fillStyle = soft;
  ctx.font = '700 19px "Noto Sans KR",sans-serif';
  ctx.fillText(L10N.receiptYear,left,y);
  ctx.textAlign = "right";
  ctx.font = '800 24px "Manrope","Noto Sans KR",sans-serif';
  ctx.fillText(monthValue === null ? "—" : money(monthValue * 12),right,y + 2);
  y += 38;

  const level = receiptLevelName(active, receiptData);
  ctx.textAlign = "left";
  ctx.font = '800 15px "Noto Sans KR",sans-serif';
  const labelW = ctx.measureText(L10N.receiptLevel).width;
  const pillRoom = paperW - 108;
  let levelFont = 19, levelW = 0;
  // 긴 레벨 이름도 종이 폭 안에 들어오도록 글자를 줄이고, 마지막에는 가로만 눌러 그린다.
  do {
    ctx.font = `800 ${levelFont}px "Noto Sans KR",sans-serif`;
    levelW = ctx.measureText(level).width;
    if (labelW + levelW + 62 <= pillRoom || levelFont === 13) break;
    levelFont -= 1;
  } while (levelFont >= 13);
  const pillW = Math.min(labelW + levelW + 62, pillRoom);
  ctx.save();
  ctx.fillStyle = "#0f172a";
  roundRect(ctx,left,y,pillW,46,23);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#7dd3fc";
  ctx.font = '800 15px "Noto Sans KR",sans-serif';
  ctx.fillText(L10N.receiptLevel,left + 20,y + 29);
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 ${levelFont}px "Noto Sans KR",sans-serif`;
  ctx.fillText(level,left + 20 + labelW + 22,y + 29,pillW - labelW - 42);
  y += 66;
  contentBottom = y - 20;

  if (active.length && monthValue !== null) {
    const count = Math.max(1,Math.round(monthValue * 12 / L10N.treat));
    ctx.save();
    ctx.fillStyle = "#e0f2fe";
    roundRect(ctx,left,y - 14,paperW - 108,68,16);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#0c4a6e";
    ctx.font = '800 24px "Noto Sans KR",sans-serif';
    ctx.textAlign = "left";
    ctx.fillText(fillTemplate(L10N.receiptFun,{n:String(count)}),left + 24,y + 29,paperW - 160);
    y += funHeight;
    contentBottom = y - funHeight + 54;
  }

  if (saving) {
    ctx.save();
    ctx.fillStyle = "#dcfce7";
    roundRect(ctx,left,y - 14,paperW - 108,58,16);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#14532d";
    ctx.font = '800 21px "Noto Sans KR",sans-serif';
    ctx.textAlign = "left";
    const savedValue = saving.currency === currency ? saving.amount : convert(saving.amount,saving.currency,currency);
    ctx.fillText(fillTemplate(L10N.receiptSave,{amount:savedValue === null ? format(saving.amount,saving.currency) : format(savedValue,currency)}),left + 24,y + 24,paperW - 160);
    y += saveHeight;
    contentBottom = y - saveHeight + 44;
  }

  const footY = paperY + paperH - footerHeight;
  // QR은 아래 모서리에 붙이지 않고, 마지막 요약과 하단 안내 사이의 한가운데에 둔다.
  const qrSide = 132;
  const bandTop = contentBottom + 14;
  const bandBottom = footY - 14;
  const qrTop = Math.round(Math.max(bandTop,Math.min(bandBottom - qrSide,
    (contentBottom + footY) / 2 - qrSide / 2)));
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(receiptQrCanvas(4),Math.round(canvas.width / 2 - qrSide / 2),qrTop,qrSide,qrSide);
  ctx.restore();
  rule(footY,true);
  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  ctx.font = '900 26px "Manrope","Noto Sans KR",sans-serif';
  ctx.fillText(new URL(shareData().url).hostname,canvas.width / 2,footY + 44);
  ctx.fillStyle = soft;
  ctx.font = '600 16px "Noto Sans KR",sans-serif';
  ctx.fillText(L10N.receiptTag,canvas.width / 2,footY + 72);
  const barSpan = 348;
  let barX = canvas.width / 2 - barSpan / 2;
  for (let i = 0; i < 58; i++) {
    const width = i % 4 === 0 ? 4 : i % 3 === 0 ? 2 : 3;
    ctx.fillStyle = i % 5 === 0 ? "#0f172a" : "#334155";
    ctx.fillRect(barX,footY + 96,width,24);
    barX += width + 3;
  }
  ctx.restore();

  const bytes = Uint8Array.from(atob(canvas.toDataURL("image/png").split(",")[1]), char => char.charCodeAt(0));
  shareImage = new File([bytes],L10N.receiptFilename,{type:"image/png"});
  return shareImage;
}
async function saveShareCard() {
  if (!shareImage) await makeShareCard();
  if (!shareImage) return;
  const url = URL.createObjectURL(shareImage);
  const link = element("a","");
  link.href = url;
  link.download = shareImage.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}

// https://aiplanmix.app QR (25×25 모듈, EC level M) — 외부 CDN 없이 오프라인에서도 그린다.
const RECEIPT_QR_URL = "https://aiplanmix.app";
const RECEIPT_QR = [
  "1111111010101010101111111",
  "1000001010010000001000001",
  "1011101011110101101011101",
  "1011101001001101001011101",
  "1011101011110010101011101",
  "1000001001101000001000001",
  "1111111010101010101111111",
  "0000000000001100000000000",
  "1001111110110010110010111",
  "0001000100000001000111110",
  "0011001010010011110111001",
  "1111010100110000001001111",
  "1001001111101000101100001",
  "1000100011100101110010010",
  "1100101110111101101011111",
  "1011110010110011001101101",
  "1010001011000010111110110",
  "0000000011011100100010110",
  "1111111010010000101010001",
  "1000001010001011100010011",
  "1011101011101111111110011",
  "1011101011000011111000011",
  "1011101000101011010011111",
  "1000001000100010000110111",
  "1111111010100110111001001"
];
const receiptQrCache = {};
// 조용한 여백(quiet zone) 4모듈을 포함해 정수 배율로 그린 캔버스를 돌려준다.
function receiptQrCanvas(scale) {
  const px = scale || 12;
  if (receiptQrCache[px]) return receiptQrCache[px];
  const quiet = 4;
  const side = (RECEIPT_QR.length + quiet * 2) * px;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = side;
  canvas.dataset.scale = String(px);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0,0,side,side);
  ctx.fillStyle = "#0f172a";
  for (let y = 0; y < RECEIPT_QR.length; y++) {
    const row = RECEIPT_QR[y];
    for (let x = 0; x < row.length; x++) {
      if (row[x] === "1") ctx.fillRect((x + quiet) * px,(y + quiet) * px,px,px);
    }
  }
  receiptQrCache[px] = canvas;
  return canvas;
}
function receiptQrDataUrl() { return receiptQrCanvas().toDataURL("image/png"); }

// 감열지 영수증 프린터 효과 — 종이가 실제로 급지되는 동안 화면 애니메이션과
// 같은 리듬으로 지직거리는 소리를 Web Audio 로 합성한다(외부 파일 없음).
const PRINT_FEED_MS = 1680;   // 종이가 다 나올 때까지 (1.5~1.8초)
const PRINT_STEPS = 9;        // 급지 9회: 지직-지직-지직 … 탁
const PRINT_BURST = 0.74;     // 한 번의 급지 중 종이가 실제로 움직이는 구간 비율

// t(0~1) → 종이가 나온 비율(0~1). 급지 사이에 살짝 멈칫하는 프린터 리듬.
function printFeed(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const span = 1 / PRINT_STEPS;
  const index = Math.min(PRINT_STEPS - 1, Math.floor(t / span));
  const local = (t - index * span) / span;
  const x = Math.min(1,local / PRINT_BURST);
  const eased = x * x * (3 - 2 * x);   // 급지 시작·정지가 부드러운 스텝 모터 느낌
  return (index + eased) / PRINT_STEPS;
}

let audioContext = null;
function printerSound() {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    audioContext = audioContext || new AudioCtor();
    if (audioContext.state === "suspended") audioContext.resume();
    const ctx = audioContext;
    const now = ctx.currentTime;
    const duration = PRINT_FEED_MS / 1000;
    const buffer = ctx.createBuffer(1,Math.floor(ctx.sampleRate * duration),ctx.sampleRate);
    const data = buffer.getChannelData(0);
    const span = 1 / PRINT_STEPS;
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      const index = Math.min(PRINT_STEPS - 1,Math.floor(t / span));
      const local = (t - index * span) / span;
      let amp = 0;
      if (local < PRINT_BURST) {
        amp = Math.min(1,local / 0.08,(PRINT_BURST - local) / 0.1);
      }
      const grain = 0.72 + 0.28 * Math.sin(i * 0.11 + index);
      data[i] = (Math.random() * 2 - 1) * amp * grain;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 2300;
    band.Q.value = 0.9;
    const high = ctx.createBiquadFilter();
    high.type = "highpass";
    high.frequency.value = 1050;
    const gain = ctx.createGain();
    gain.gain.value = 0.14;
    noise.connect(band);
    band.connect(high);
    high.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);
    // 종이가 다 나온 순간의 "탁"
    const clickAt = now + duration + 0.02;
    const click = ctx.createOscillator();
    const clickGain = ctx.createGain();
    click.type = "triangle";
    click.frequency.setValueAtTime(1400,clickAt);
    click.frequency.exponentialRampToValueAtTime(260,clickAt + 0.06);
    clickGain.gain.setValueAtTime(0.16,clickAt);
    clickGain.gain.exponentialRampToValueAtTime(0.0001,clickAt + 0.09);
    click.connect(clickGain);
    clickGain.connect(ctx.destination);
    click.start(clickAt);
    click.stop(clickAt + 0.1);
  } catch {}
}
const receiptDrawer = get("receiptDrawer");
const receiptPaper = get("receiptPaper");
const receiptSlot = get("receiptSlot");
const receiptToggle = get("shareOpen");
let receiptOpen = false;
let printing = false;
let printFrame = 0;
let printTimer = 0;
let printPaper = 0;
let printFull = 0;

function receiptItem(plan) {
  const li = element("li","rp-item");
  const name = element("span","rp-name",plan.name);
  const logo = serviceLogo(plan.id);
  if (logo) {
    const image = document.createElement("img");
    image.src = logo; image.alt = ""; image.width = 18; image.height = 18;
    name.prepend(image);
  }
  const label = planLabel(catalog[plan.id]?.[plan.preset]?.[0]);
  if (label) name.append(element("em","",label));
  const {currency} = receiptTotals();
  const converted = plan.currency === currency ? plan.price : convert(plan.price,plan.currency,currency);
  li.append(name,element("span","rp-price",converted === null ? "—" : format(converted,currency)));
  return li;
}
function renderReceiptPaper() {
  const receiptData = receiptTotals();
  const {active, value, currency} = receiptData;
  const money = amount => amount === null ? "—" : format(amount, currency);
  const saving = receiptSaving(active);
  const nodes = [];
  const head = element("div","rp-head");
  const brand = document.createElement("img");
  brand.src = "brand.svg"; brand.alt = ""; brand.width = 30; brand.height = 30;
  const kicker = element("div","rp-kicker");
  kicker.append(element("strong","",L10N.receiptKicker),element("span","",L10N.receiptDate));
  head.append(brand,kicker,element("p","rp-title",L10N.receiptSub));
  head.append(element("p","rp-count",fillTemplate(L10N.receiptCount,{n:String(active.length)})));
  nodes.push(head,element("div","rp-rule"));
  if (active.length) {
    const list = element("ul","rp-items");
    for (const plan of active) list.append(receiptItem(plan));
    nodes.push(list);
  } else {
    nodes.push(element("p","rp-empty",L10N.receiptEmpty));
  }
  nodes.push(element("div","rp-rule"));
  const totals = element("div","rp-totals");
  const monthRow = element("div","rp-total-row");
  monthRow.append(element("span","",L10N.receiptMonth),element("strong","rp-grand",money(value)));
  const yearRow = element("div","rp-total-row is-sub");
  yearRow.append(element("span","",L10N.receiptYear),element("strong","",value === null ? "—" : money(value * 12)));
  totals.append(monthRow,yearRow);
  nodes.push(totals);
  const badge = element("p","rp-level");
  badge.append(element("span","",L10N.receiptLevel),element("strong","",receiptLevelName(active, receiptData)));
  nodes.push(badge);
  if (active.length && value !== null) {
    const count = Math.max(1,Math.round(value * 12 / L10N.treat));
    nodes.push(element("p","rp-fun",fillTemplate(L10N.receiptFun,{n:String(count)})));
  }
  if (saving) {
    const saved = saving.currency === currency ? saving.amount : convert(saving.amount,saving.currency,currency);
    nodes.push(element("p","rp-save",fillTemplate(L10N.receiptSave,{amount:saved === null ? format(saving.amount,saving.currency) : format(saved,currency)})));
  }
  const scan = element("div","rp-scan");
  const qrImage = document.createElement("img");
  qrImage.className = "rp-qr";
  qrImage.src = receiptQrDataUrl();
  qrImage.alt = RECEIPT_QR_URL;
  scan.append(qrImage);
  nodes.push(scan);
  nodes.push(element("div","rp-rule"));
  const foot = element("div","rp-foot");
  foot.append(element("strong","",new URL(shareData().url).hostname),element("span","",L10N.receiptTag));
  const codes = element("div","rp-codes");
  const barcode = element("div","rp-barcode");
  barcode.setAttribute("aria-hidden","true");
  codes.append(barcode);
  foot.append(codes);
  nodes.push(foot);
  if (!receiptTear) receiptTear = {bottom:makeTornEdge(tornSeed()), top:makeTornEdge(tornSeed())};
  nodes.push(tornEdgeNode(receiptTear.bottom));
  receiptPaper.replaceChildren(...nodes);
  receiptPaper.setAttribute("aria-label",L10N.receiptSub + " · " + receiptLevelName(active, receiptData));
}
function sizeReceipt() {
  if (!receiptOpen || printing) return;
  const previous = receiptDrawer.style.maxHeight;
  receiptDrawer.style.maxHeight = "none";
  const target = receiptDrawer.scrollHeight;
  receiptDrawer.style.maxHeight = previous;
  void receiptDrawer.offsetHeight;
  receiptDrawer.style.maxHeight = target + "px";
}
function finishPrint() {
  printing = false;
  cancelAnimationFrame(printFrame);
  clearTimeout(printTimer);
  receiptDrawer.style.maxHeight = printFull + "px";
  receiptDrawer.classList.remove("is-printing");
  receiptPaper.style.transform = "";
  receiptPaper.classList.add("is-printed");
  sizeReceipt();
}
// 출력구 위쪽에서 종이를 한 줄씩 밀어 내리듯 — 종이 아래쪽이 먼저 나오고
// 맨 윗부분(절취선)이 마지막에 출력구 입구에 딱 붙으며 멈춘다.
function printReceipt() {
  receiptPaper.classList.remove("is-printed");
  receiptDrawer.classList.add("is-open");
  receiptDrawer.style.maxHeight = "none";
  printFull = receiptDrawer.scrollHeight;
  printPaper = receiptPaper.offsetHeight;
  receiptPaper.style.transform = "translateY(-" + printPaper + "px)";
  receiptDrawer.style.maxHeight = "0px";
  void receiptDrawer.offsetHeight;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { finishPrint(); return; }
  receiptDrawer.classList.add("is-printing");
  printing = true;
  const started = performance.now();
  const step = (now) => {
    if (!printing) return;
    const t = Math.min(1,(now - started) / PRINT_FEED_MS);
    const p = printFeed(t);
    receiptDrawer.style.maxHeight = (p * printFull).toFixed(2) + "px";
    receiptPaper.style.transform = "translateY(" + (-(1 - p) * printPaper).toFixed(2) + "px)";
    if (t >= 1) { finishPrint(); return; }
    printFrame = requestAnimationFrame(step);
  };
  printFrame = requestAnimationFrame(step);
  clearTimeout(printTimer);
  printTimer = setTimeout(() => { if (printing) finishPrint(); },PRINT_FEED_MS + 500);
}
function openReceipt() {
  receiptSnapshot = plans.map(plan => ({...plan}));
  receiptTear = {bottom:makeTornEdge(tornSeed()), top:makeTornEdge(tornSeed())};
  renderReceiptPaper();
  receiptOpen = true;
  receiptDrawer.hidden = false;
  receiptSlot.hidden = false;
  receiptToggle.setAttribute("aria-expanded","true");
  get("shareStatus").textContent = "";
  printReceipt();
  printerSound();
  makeShareCard().catch(() => { get("shareStatus").textContent = L10N.receiptFailed; });
}
receiptToggle.setAttribute("aria-expanded","false");
receiptToggle.setAttribute("aria-controls","receiptDrawer");
const receiptReprint = get("receiptReprint");
const receiptConfirm = get("receiptConfirm");
// 놓친 구독이 없는지 한 번 더 확인시킨 뒤 출력한다.
function askPrintReceipt() {
  const {active, value, currency} = receiptTotals(true);
  get("receiptConfirmTitle").textContent = L10N.receiptConfirmTitle;
  get("receiptConfirmBody").textContent = fillTemplate(L10N.receiptConfirmBody,{
    n:String(active.length),
    amount:value === null ? "—" : format(value,currency)
  });
  if (typeof receiptConfirm.showModal === "function") receiptConfirm.showModal();
  else openReceipt();
}
receiptConfirm.addEventListener("close",() => {
  if (receiptConfirm.returnValue !== "print") return;
  openReceipt();
  if (receiptReprint) receiptReprint.hidden = false;
  receiptToggle.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
});
// 접기 없이 항상 영수증 출력 — 열려 있으면 재확인 모달을 거쳐 새로 출력한다.
receiptToggle.addEventListener("click",() => { askPrintReceipt(); });
if (receiptReprint) {
  receiptReprint.addEventListener("click",() => { askPrintReceipt(); });
}
get("receiptSave").addEventListener("click",async () => {
  try { await makeShareCard(); await saveShareCard(); }
  catch { get("shareStatus").textContent = L10N.receiptFailed; }
});
get("receiptCopy").addEventListener("click",async () => {
  try { await makeShareCard(); }
  catch { get("shareStatus").textContent = L10N.receiptFailed; return; }
  try {
    await navigator.clipboard.write([new ClipboardItem({"image/png":shareImage})]);
    get("shareStatus").textContent = L10N.receiptCopiedImage;
  } catch {
    get("shareStatus").textContent = L10N.receiptCopyBlocked;
  }
});
async function shareCopy(message) {
  const {title,text,url} = shareData();
  const content = [title,text,url].join("\n");
  try {
    await navigator.clipboard.writeText(content);
    get("shareStatus").textContent = message;
  } catch {
    window.prompt(content,content);
  }
}
get("receiptCopyText").addEventListener("click",() => {
  const {title,text,url} = shareData();
  get("shareX").href = "https://x.com/intent/tweet?" + new URLSearchParams({text:title + "\n" + text,url});
  shareCopy(L10N.receiptCopiedText);
});
get("shareX").addEventListener("click",() => {
  const {title,text,url} = shareData();
  get("shareX").href = "https://x.com/intent/tweet?" + new URLSearchParams({text:title + "\n" + text,url});
});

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
    const button = element("button","group-button",groupLabel(group));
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
  ["chatgpt-vs-gemini",[["chatgpt",2],["gemini",2]]],
  ["chatgpt-claude-gemini",[["chatgpt",2],["claude",1],["gemini",2]]],
  ["netflix-tving-disney-coupangplay",[["netflix",1],["tving",2],["disney",1],["coupang",0]]],
  ["baemin-club-vs-coupang-wow",[["baemin",0],["coupang",0]]]
]);
function applyPresetPlans(picks) {
  for (const [id,preset] of picks) {
    const plan = plans.find(item => item.id === id);
    const [,price,currency] = catalog[id][preset];
    Object.assign(plan,{preset:String(preset),price,currency,enabled:true});
  }
}
const comparison = comparisonPresets.get(new URLSearchParams(location.search).get("compare"));
if (comparison) {
  applyPresetPlans(comparison);
  /* 선택한 서비스가 다른 탭에 있으면 그 탭으로 이동해 결과가 바로 보이게 한다 */
  const firstPlan = plans.find(item => item.id === comparison[0][0]);
  if (firstPlan && firstPlan.category && firstPlan.category !== currentCategory) selectCategory(firstPlan.category);
}
render();

function showRate(cached = false) {
  const time = new Intl.DateTimeFormat(locale, {
    timeZone, month:"short", day:"numeric", hour:"2-digit", minute:"2-digit", hour12:false,timeZoneName:"short"
  }).format(exchange.updated * 1000);
  const referenceCurrencies = localCurrency === "USD" ? ["JPY","CNY","KRW"] : [localCurrency];
  const formatter = new Intl.NumberFormat(locale,{maximumFractionDigits:4});
  const rate = referenceCurrencies.map(code => formatter.format(exchange.rates[code]) + " " + code).join(" / ");
  get("rate").textContent = "1 USD ≈ " + rate + " · " + time + " · " + (cached ? S.rateCached : S.rateDaily);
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
