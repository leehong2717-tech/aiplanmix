"use strict";
// '구독료 아끼기'(savings) 다이얼로그 문구 4개 언어 데이터.
// 구조 키는 언어별로 같고 값만 번역합니다. savings.js는 네 언어가 같은 코드를 쓰고 <html lang>으로만 갈립니다.
const SAVE_STRINGS = {
  ko: {
    tasks: [
      "일상 질문·글쓰기","자료 검색·출처 확인","코딩·앱 제작","이미지 생성·편집","영상 제작·편집",
      "음성·내레이션","작곡·배경음악","영화·드라마 시청","음악 감상","쇼핑·배달 혜택","기타 작업·번들 혜택"
    ],
    currentCost:"현재 월 구독료",
    nextCost:"변경 후 예상 월 구독료",
    monthlySaving:"예상 월 절약액",
    yearlySaving:"예상 연 절약액",
    uncovered:"현재 유료 구독에서 해당 작업용 서비스를 확인하지 못했어요.",
    nothingToCut:"선택한 작업을 기준으로 바로 줄일 만한 구독을 찾지 못했어요.",
    reasonKeep:"선택한 작업에 쓰거나 유지하기로 한 구독이에요.",
    reasonReview:"선택한 작업에 쓰지 않는다면 제외를 검토해 보세요.",
    reasonFree:"자주 하는 질문과 글쓰기에서 무료 한도로 충분한지 먼저 확인해 보세요.",
    badgeReview:"제외 검토",
    badgeKeep:"유지",
    note:"절약액은 다음 결제부터 모든 변경을 적용한 경우의 추정치예요. 사용 한도, 저장공간, 번들 혜택, 갱신일을 확인한 뒤 변경하세요.",
    again:"다시 답하기",
    taskLegend:"주로 어떤 작업을 하나요?",
    keepLegend:"꼭 유지할 구독이 있나요?",
    light:"가끔 쓰고 무료 사용 한도로 충분해요",
    submit:"절약안 보기",
    noSubs:"구독료가 0원이라 더 줄일 구독료가 없어요."
  },
  en: {
    tasks: [
      "Everyday questions & writing","Research & source checks","Coding & app building","Image generation & editing","Video production & editing",
      "Voice & narration","Music composition & BGM","Movies & series","Music listening","Shopping & delivery perks","Other work & bundle perks"
    ],
    currentCost:"Current monthly cost",
    nextCost:"Estimated monthly cost after changes",
    monthlySaving:"Estimated monthly savings",
    yearlySaving:"Estimated yearly savings",
    uncovered:"None of your current paid subscriptions seem to cover these tasks.",
    nothingToCut:"Based on the tasks you picked, we found no subscriptions you could cut right away.",
    reasonKeep:"You use this for a task you picked, or you chose to keep it.",
    reasonReview:"If you don't use it for the tasks you picked, consider dropping it.",
    reasonFree:"Check first whether the free tier is enough for everyday questions and writing.",
    badgeReview:"Review",
    badgeKeep:"Keep",
    note:"Savings are estimates assuming every change applies from your next billing date. Check usage limits, storage, bundle perks and renewal dates before you change anything.",
    again:"Answer again",
    taskLegend:"What do you mainly use your subscriptions for?",
    keepLegend:"Any subscription you want to keep?",
    light:"I use them only now and then, and the free tier is enough",
    submit:"Show me the savings",
    noSubs:"Your total is 0, so there is nothing left to cut."
  },
  ja: {
    tasks: [
      "日常の質問・文章作成","資料検索・出典確認","コーディング・アプリ制作","画像生成・編集","動画制作・編集",
      "音声・ナレーション","作曲・BGM","映画・ドラマ視聴","音楽鑑賞","ショッピング・配送特典","その他の作業・セット特典"
    ],
    currentCost:"現在の月額",
    nextCost:"変更後の月額（予想）",
    monthlySaving:"月の節約額（予想）",
    yearlySaving:"年間の節約額（予想）",
    uncovered:"現在の有料サブスクには、選んだ作業向けのサービスが見当たりませんでした。",
    nothingToCut:"選んだ作業を基準に、すぐに減らせるサブスクは見つかりませんでした。",
    reasonKeep:"選んだ作業に使う、または残すと決めたサブスクです。",
    reasonReview:"選んだ作業に使わないなら、外すことを検討してください。",
    reasonFree:"よく使う質問・文章作成なら無料枠で足りるか、まず確認してみてください。",
    badgeReview:"見直し",
    badgeKeep:"継続",
    note:"節約額は、次回の請求からすべての変更を適用した場合の推計です。利用上限・保存容量・セット特典・更新日を確認してから変更してください。",
    again:"もう一度答える",
    taskLegend:"主にどんな作業に使いますか？",
    keepLegend:"残しておきたいサブスクはありますか？",
    light:"たまに使う程度で、無料枠で足りています",
    submit:"節約プランを見る",
    noSubs:"サブスク料金が0円なので、これ以上減らせる料金はありません。"
  },
  "zh-CN": {
    tasks: [
      "日常提问・写作","资料检索・核实来源","编程・应用制作","图片生成・编辑","视频制作・编辑",
      "语音・旁白","作曲・背景音乐","电影・剧集","听音乐","购物・配送福利","其他用途・套餐福利"
    ],
    currentCost:"当前每月订阅费",
    nextCost:"调整后预计每月订阅费",
    monthlySaving:"预计每月节省",
    yearlySaving:"预计每年节省",
    uncovered:"在你当前的付费订阅中，没有找到适合这些用途的服务。",
    nothingToCut:"按你选择的用途来看，暂时没有可以马上削减的订阅。",
    reasonKeep:"这项订阅用于你选择的用途，或你选择了保留。",
    reasonReview:"如果这些用途用不到它，可以考虑取消。",
    reasonFree:"日常提问和写作用免费额度够不够，请先确认。",
    badgeReview:"考虑取消",
    badgeKeep:"保留",
    note:"节省金额为从下次扣费起应用全部调整后的估算。调整前请确认使用额度、存储空间、套餐福利和续费日期。",
    again:"重新回答",
    taskLegend:"你主要用这些订阅做什么？",
    keepLegend:"有一定要保留的订阅吗？",
    light:"只是偶尔用，免费额度就够",
    submit:"查看节省方案",
    noSubs:"订阅费为 0，已经没有可以再削减的费用了。"
  }
};
const SAVE = SAVE_STRINGS[locale] || SAVE_STRINGS.ko;

const savingsTaskIds = [
  ["chatgpt","gemini","claude","copilot","grok","deepseek"],
  ["chatgpt","gemini","claude","perplexity","notebook","copilot","grok"],
  ["chatgpt","gemini","claude","cursor","github","lovable","replit","windsurf","bolt","grok","deepseek"],
  ["chatgpt","gemini","grok","copilot","midjourney","firefly","canva","kling","flick"],
  ["gemini","grok","runway","kling","flick","firefly","capcut","canva"],
  ["elevenlabs","capcut","canva"],
  ["suno"],
  ["netflix","disney","tving","wavve","watcha","appletv","coupang","naverplus"],
  ["spotify","youtube"],
  ["coupang","naverplus","baemin"],
  []
];
const savingsTasks = savingsTaskIds.map((ids,index) => [SAVE.tasks[index],ids]);

const savingsDialog = get("saveDialog");
const savingsBody = get("saveBody");
const basicSavingsServices = new Set(["chatgpt","gemini","claude","grok","deepseek"]);
const paidSubscriptions = () => plans.filter(plan => plan.enabled && plan.price > 0);

function estimateSavings(subscriptions, tasks, lightUse, protectedIds) {
  const hasOtherWork = tasks.some(([label,ids]) => !ids.length);
  const covered = new Set(tasks.flatMap(([,ids]) => ids));
  const onlyBasic = lightUse && tasks.length === 1 && tasks[0] === savingsTasks[0];
  return subscriptions.map(plan => {
    if (protectedIds.has(plan.id) || hasOtherWork) return {plan,action:"keep"};
    if (!covered.has(plan.id)) return {plan,action:"review"};
    const free = catalog[plan.id]?.find(([,price]) => price === 0);
    if (onlyBasic && basicSavingsServices.has(plan.id) && free) {
      return {plan,action:"free",label:free[0]};
    }
    return {plan,action:"keep"};
  });
}

function savingsAmount(rows, multiplier = 1) {
  if (!rows.length) return showAmounts(amounts([]),multiplier);
  const totals = amounts(rows);
  if (totals[localCurrency] !== null) return showAmounts(totals,multiplier);
  const separate = new Map();
  for (const {price,currency} of rows) separate.set(currency,(separate.get(currency) ?? 0) + price);
  return Array.from(separate,([currency,value]) => format(value * multiplier,currency)).join(" + ");
}

function renderSavingsResult(subscriptions, tasks, lightUse, protectedIds) {
  const advice = estimateSavings(subscriptions,tasks,lightUse,protectedIds);
  const next = advice.filter(({action}) => action === "keep").map(({plan}) => plan);
  const reduced = advice.filter(({action}) => action !== "keep").map(({plan}) => plan);
  const summary = element("div","save-summary","");
  for (const [label,value] of [
    [SAVE.currentCost,savingsAmount(subscriptions)],
    [SAVE.nextCost,savingsAmount(next)],
    [SAVE.monthlySaving,savingsAmount(reduced)],
    [SAVE.yearlySaving,savingsAmount(reduced,12)]
  ]) {
    const metric = element("div","","");
    metric.append(element("span","",label),element("strong","",value));
    summary.append(metric);
  }
  savingsBody.replaceChildren(summary);
  const uncovered = tasks.filter(([,ids]) => ids.length && !subscriptions.some(plan => ids.includes(plan.id)));
  if (uncovered.length) savingsBody.append(element("p","quiet",SAVE.uncovered + " " + uncovered.map(([label]) => label).join(" · ")));
  if (!reduced.length) savingsBody.append(element("p","quiet",SAVE.nothingToCut));
  const list = element("ul","save-list","");
  for (const {plan,action,label} of advice) {
    const row = element("li","save-item","");
    const content = element("div","","");
    const reason = {
      keep:SAVE.reasonKeep,
      review:SAVE.reasonReview,
      free:SAVE.reasonFree
    }[action];
    content.append(element("strong","",plan.name),element("p","",reason));
    const badge = element("span","save-action",action === "free" ? label : action === "review" ? SAVE.badgeReview : SAVE.badgeKeep);
    badge.dataset.action = action;
    row.append(content,badge);
    list.append(row);
  }
  savingsBody.append(list,element("p","quiet",SAVE.note));
  const shortcuts = element("section","cancel-shortcuts","");
  shortcuts.append(element("h3","",L10N.cancelTitle));
  const shortcutList = element("ul","cancel-list","");
  for (const plan of subscriptions) {
    const url = typeof cancelPages !== "undefined" ? cancelPages[plan.id] : "";
    const item = element("li","cancel-item","");
    const name = element("span","cancel-name",plan.name);
    const price = element("span","cancel-price",format(plan.price,plan.currency));
    item.append(name,price);
    if (url) {
      const link = element("a","cancel-link",L10N.cancelLink + " ↗");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      link.title = plan.name + " — " + L10N.cancelAria;
      item.append(link);
    }
    shortcutList.append(item);
  }
  shortcuts.append(shortcutList,element("p","quiet",L10N.cancelNote));
  savingsBody.append(shortcuts);
  const back = element("button","btn",SAVE.again);
  back.type = "button";
  back.addEventListener("click",() => renderSavingsForm(subscriptions));
  savingsBody.append(back);
  back.focus();
}

function renderSavingsForm(subscriptions) {
  const form = element("form","save-form","");
  const tasks = element("fieldset","save-fields","");
  tasks.append(element("legend","",SAVE.taskLegend));
  const grid = element("div","save-choices","");
  for (const [index,[label]] of savingsTasks.entries()) {
    grid.append(savingsOption("task",String(index),label));
  }
  tasks.append(grid);
  const keep = element("fieldset","save-fields","");
  keep.append(element("legend","",SAVE.keepLegend));
  const protectedPlans = element("div","save-choices","");
  for (const plan of subscriptions) protectedPlans.append(savingsOption("keep",plan.id,plan.name));
  keep.append(protectedPlans);
  const submit = element("button","btn apply-combination",SAVE.submit);
  submit.type = "submit";
  submit.disabled = true;
  form.addEventListener("change",() => { submit.disabled = !form.querySelector('[name="task"]:checked'); });
  form.addEventListener("submit",event => {
    event.preventDefault();
    const data = new FormData(form);
    const selected = data.getAll("task").map(index => savingsTasks[Number(index)]);
    if (selected.length) renderSavingsResult(subscriptions,selected,data.has("light"),new Set(data.getAll("keep")));
  });
  form.append(tasks,savingsOption("light","yes",SAVE.light),keep,submit);
  savingsBody.replaceChildren(form);
}

function savingsOption(name,value,label) {
  const option = element("label","save-choice","");
  const input = document.createElement("input");
  Object.assign(input,{type:"checkbox",name,value});
  option.append(input,element("span","",label));
  return option;
}

get("saveOpen").addEventListener("click",() => {
  const subscriptions = paidSubscriptions();
  if (!subscriptions.length) {
    get("saveStatus").textContent = SAVE.noSubs;
    return;
  }
  renderSavingsForm(subscriptions);
  savingsDialog.showModal();
});
