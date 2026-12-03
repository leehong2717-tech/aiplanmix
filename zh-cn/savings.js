"use strict";

const savingsTasks = [
  ["일상 질문·글쓰기",["chatgpt","gemini","claude","copilot","grok","deepseek"]],
  ["자료 검색·출처 확인",["chatgpt","gemini","claude","perplexity","notebook","copilot","grok"]],
  ["코딩·앱 제작",["chatgpt","gemini","claude","cursor","github","lovable","replit","windsurf","bolt","grok","deepseek"]],
  ["이미지 생성·편집",["chatgpt","gemini","grok","copilot","midjourney","firefly","canva","kling","flick"]],
  ["영상 제작·편집",["gemini","grok","runway","kling","flick","firefly","capcut","canva"]],
  ["음성·내레이션",["elevenlabs","capcut","canva"]],
  ["작곡·배경음악",["suno"]],
  ["영화·드라마 시청",["netflix","disney","tving","wavve","watcha","appletv","coupang","naverplus"]],
  ["음악 감상",["spotify","youtube"]],
  ["쇼핑·배달 혜택",["coupang","naverplus","baemin"]],
  ["기타 작업·번들 혜택",[]]
];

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
    ["현재 월 구독료",savingsAmount(subscriptions)],
    ["변경 후 예상 월 구독료",savingsAmount(next)],
    ["예상 월 절약액",savingsAmount(reduced)],
    ["예상 연 절약액",savingsAmount(reduced,12)]
  ]) {
    const metric = element("div","","");
    metric.append(element("span","",label),element("strong","",value));
    summary.append(metric);
  }
  savingsBody.replaceChildren(summary);
  const uncovered = tasks.filter(([,ids]) => ids.length && !subscriptions.some(plan => ids.includes(plan.id)));
  if (uncovered.length) savingsBody.append(element("p","quiet","현재 유료 구독에서 해당 작업용 서비스를 확인하지 못했어요." + " " + uncovered.map(([label]) => label).join(" · ")));
  if (!reduced.length) savingsBody.append(element("p","quiet","선택한 작업을 기준으로 바로 줄일 만한 구독을 찾지 못했어요."));
  const list = element("ul","save-list","");
  for (const {plan,action,label} of advice) {
    const row = element("li","save-item","");
    const content = element("div","","");
    const reason = {
      keep:"선택한 작업에 쓰거나 유지하기로 한 구독이에요.",
      review:"선택한 작업에 쓰지 않는다면 제외를 검토해 보세요.",
      free:"자주 하는 질문과 글쓰기에서 무료 한도로 충분한지 먼저 확인해 보세요."
    }[action];
    content.append(element("strong","",plan.name),element("p","",reason));
    const badge = element("span","save-action",action === "free" ? label : action === "review" ? "제외 검토" : "유지");
    badge.dataset.action = action;
    row.append(content,badge);
    list.append(row);
  }
  savingsBody.append(list,element("p","quiet","절약액은 다음 결제부터 모든 변경을 적용한 경우의 추정치예요. 사용 한도, 저장공간, 번들 혜택, 갱신일을 확인한 뒤 변경하세요."));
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
  const back = element("button","btn","다시 답하기");
  back.type = "button";
  back.addEventListener("click",() => renderSavingsForm(subscriptions));
  savingsBody.append(back);
  back.focus();
}

function renderSavingsForm(subscriptions) {
  const form = element("form","save-form","");
  const tasks = element("fieldset","save-fields","");
  tasks.append(element("legend","","주로 어떤 작업을 하나요?"));
  const grid = element("div","save-choices","");
  for (const [index,[label]] of savingsTasks.entries()) {
    grid.append(savingsOption("task",String(index),label));
  }
  tasks.append(grid);
  const keep = element("fieldset","save-fields","");
  keep.append(element("legend","","꼭 유지할 구독이 있나요?"));
  const protectedPlans = element("div","save-choices","");
  for (const plan of subscriptions) protectedPlans.append(savingsOption("keep",plan.id,plan.name));
  keep.append(protectedPlans);
  const submit = element("button","btn apply-combination","절약안 보기");
  submit.type = "submit";
  submit.disabled = true;
  form.addEventListener("change",() => { submit.disabled = !form.querySelector('[name="task"]:checked'); });
  form.addEventListener("submit",event => {
    event.preventDefault();
    const data = new FormData(form);
    const selected = data.getAll("task").map(index => savingsTasks[Number(index)]);
    if (selected.length) renderSavingsResult(subscriptions,selected,data.has("light"),new Set(data.getAll("keep")));
  });
  form.append(tasks,savingsOption("light","yes","가끔 쓰고 무료 사용 한도로 충분해요"),keep,submit);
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
    get("saveStatus").textContent = "구독료가 0원이라 더 줄일 구독료가 없어요.";
    return;
  }
  renderSavingsForm(subscriptions);
  savingsDialog.showModal();
});
