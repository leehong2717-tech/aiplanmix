"use strict";
// 요금제 추천: 첫 질문(AI / OTT·멤버십 / 둘 다)으로 분기하고,
// 분기별 질문 흐름·추천 엔진·계산기 연동을 담당합니다. 문구는 advisor-i18n.js.
const AL = (typeof ADVISOR_STRINGS !== "undefined" && (ADVISOR_STRINGS[locale] || ADVISOR_STRINGS.ko)) || null;

const advisor = get("advisorBody");
const excludeDialog = get("excludeDialog");
let confirmExclusion;
if (excludeDialog) excludeDialog.addEventListener("close", () => {
  if (excludeDialog.returnValue === "exclude") confirmExclusion?.();
  confirmExclusion = undefined;
});

// ---------------------------------------------------------------- state
const answers = {};
const required = new Set();
const userRequired = new Set();   // 사용자가 필수 설문에서 직접 고른 서비스
const excluded = new Set();
let branch = null;           // "ai" | "ott" | "both"
let beginner = false;
let stepIndex = 0;

const HOBBY_IDS = {
  daily: ["none", "photo", "video", "music", "code", "game"],
  work: ["photo", "video", "code", "music", "game", "none"],
  research: ["photo", "video", "code", "music", "game", "none"],
  build: ["code", "mcp", "game", "photo", "video", "music", "none"],
  creative: ["video", "photo", "music", "code", "game"]
};
const USE_SERVICE = {
  daily: "chatgpt", work: "gemini", research: "perplexity", build: "claude", creative: "video",
  photo: "firefly", video: "runway", code: "github", game: "github", music: "suno", voice: "elevenlabs",
  alternateVideo: "kling", editVideo: "capcut", editCode: "cursor", reviewCode: "chatgpt"
};
const OTT_TIERS = {
  netflix: {ad: 0, standard: 1, premium: 2},
  disney: {ad: 0, standard: 1, premium: 2},
  tving: {ad: 0, standard: 2, premium: 3},
  wavve: {ad: 0, standard: 2, premium: 3},
  watcha: {ad: 0, standard: 0, premium: 1},
  appletv: {ad: 0, standard: 0, premium: 0},
  coupang: {ad: 0, standard: 0, premium: 0},
  naverplus: {ad: 0, standard: 0, premium: 0},
  youtube: {ad: 0, standard: 0, premium: 0},
  spotify: {ad: 1, standard: 0, premium: 0}
};
const OTT_DOWNGRADE = {
  netflix: {2: 1, 1: 0}, disney: {2: 1, 1: 0},
  tving: {3: 2, 2: 0}, wavve: {3: 2, 2: 0}, watcha: {1: 0}
};

function flowIds() {
  if (!branch) return ["branch"];
  if (branch === "ai") return beginner
    ? ["branch", "ai-beginner", "ai-budget"]
    : ["branch", "required", "ai-main", "ai-hobby", "ai-frequency", "ai-budget"];
  if (branch === "ott") return ["branch", "ott-content", "ott-quality", "ott-owned", "ott-budget"];
  return ["branch", "ai-main", "ai-budget", "ott-content", "ott-quality", "ott-owned", "ott-budget"];
}
function finished() {
  return stepIndex >= flowIds().length;
}
function resetAll() {
  for (const key of Object.keys(answers)) delete answers[key];
  required.clear();
  userRequired.clear();
  excluded.clear();
  beginner = false;
  branch = null;
  stepIndex = 0;
}

const selectView = () => {
  const showAdvisor = location.hash === "#advisor";
  if (!showAdvisor && !get("advisorView").hidden && finished()) {
    resetAll();
    renderAdvisor();
  }
  get("calculatorView").hidden = showAdvisor;
  get("advisorView").hidden = !showAdvisor;
  const showGuides = location.hash === "#guides";
  for (const [id, active] of [["calculatorTab", !showAdvisor && !showGuides], ["advisorTab", showAdvisor], ["guideTab", showGuides]]) {
    if (active) get(id).setAttribute("aria-current", "page");
    else get(id).removeAttribute("aria-current");
  }
};
window.addEventListener("hashchange", () => {
  selectView();
  if (location.hash === "#advisor" || location.hash === "#calculator") window.scrollTo({top: 0, behavior: "instant"});
  if (location.hash === "#guides") get("guides").scrollIntoView();
});
selectView();

// ---------------------------------------------------------------- questions
function questionFor(id) {
  if (!AL) return null;
  if (id === "branch") return {title: AL.branch.title, hint: AL.branch.hint, options: AL.branch.options, layout: "branch"};
  if (id === "required") return {title: AL.ui.requiredTitle, hint: AL.ui.requiredHint, kind: "required"};
  if (id === "ai-main") return {title: AL.ai.main.title, hint: AL.ai.main.hint, options: AL.ai.main.options};
  if (id === "ai-hobby") {
    const main = answers["ai-main"];
    const ids = HOBBY_IDS[main] || HOBBY_IDS.daily;
    return {
      title: AL.ai.hobbyTitles[main] || AL.ai.hobby.title,
      multiple: true,
      options: ids.map(use => [use, (AL.ai.contextual[main] && AL.ai.contextual[main][use]) || AL.ai.hobby.options[use]])
    };
  }
  if (id === "ai-frequency") {
    const main = answers["ai-main"];
    const labels = (AL.ai.freq.labels[main]) || AL.ai.freq.options.map(option => option[1]);
    return {
      title: AL.ai.freq.titles[main] || AL.ai.freq.title,
      options: ["light", "regular", "heavy"].map((use, index) => [use, labels[index] || AL.ai.freq.options[index][1]])
    };
  }
  if (id === "ai-budget") return {
    title: (AL.ai.budget.titles[answers["ai-main"]]) || AL.ai.budget.title,
    budget: "ai"
  };
  if (id === "ai-beginner") return {title: AL.ai.beginner.title, hint: AL.ai.beginner.hint, multiple: true, options: AL.ai.beginner.options};
  if (id === "ott-content") return {title: AL.ott.content.title, hint: AL.ott.content.hint, multiple: true, options: AL.ott.content.options};
  if (id === "ott-quality") return {title: AL.ott.quality.title, hint: AL.ott.quality.hint, options: AL.ott.quality.options, layout: "quality"};
  if (id === "ott-owned") return {title: AL.ott.owned.title, hint: AL.ott.owned.hint, multiple: true, options: AL.ott.owned.options};
  if (id === "ott-budget") return {title: AL.ott.budget.title, budget: "ott"};
  return null;
}

// ---------------------------------------------------------------- rendering
function progressNode(index, total) {
  const wrap = element("div", "advisor-progress");
  const track = element("span", "advisor-progress-track");
  const bar = element("span", "advisor-progress-bar");
  bar.style.width = Math.round(((index + 1) / total) * 100) + "%";
  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-valuemin", "1");
  track.setAttribute("aria-valuemax", String(total));
  track.setAttribute("aria-valuenow", String(index + 1));
  track.setAttribute("aria-label", AL.ui.progressAria);
  track.append(bar);
  wrap.append(track, element("span", "advisor-step-label", AL.ui.stepLabel(index + 1, total)));
  return wrap;
}

function go(delta) {
  const total = flowIds().length;
  const next = Math.max(0, Math.min(total, stepIndex + delta));
  if (next === stepIndex) return;
  stepIndex = next;
  renderAdvisor();
  advisor.focus();
}

function advance() {
  stepIndex += 1;
  renderAdvisor();
  advisor.focus();
}

function backNode() {
  const back = element("button", "btn", AL.ui.prev);
  back.type = "button";
  back.addEventListener("click", () => go(-1));
  return back;
}

function renderAdvisor() {
  if (!AL) return;
  advisor.replaceChildren();
  advisor.tabIndex = -1;
  const steps = flowIds();
  if (stepIndex >= steps.length) {
    renderResult();
    return;
  }
  const id = steps[stepIndex];
  const question = questionFor(id);
  if (steps.length > 1) advisor.append(progressNode(stepIndex, steps.length));
  advisor.append(element("h3", "", question.title));
  if (question.hint) advisor.append(element("p", "quiet", question.hint));
  if (question.kind === "required") {
    renderRequiredStep();
    return;
  }
  if (question.budget) {
    renderBudgetStep(id, question);
    return;
  }
  const selected = new Set(question.multiple ? (answers[id] || []) : (answers[id] ? [answers[id]] : []));
  const choices = element("div", "choices" + (question.layout === "branch" || question.layout === "quality" ? " choices-stack" : ""));
  const next = element("button", "btn", AL.ui.next);
  next.type = "button";
  next.disabled = !selected.size;
  for (const [optionId, label, description] of question.options) {
    const button = element("button", "choice");
    button.type = "button";
    button.append(element("span", "choice-label", label));
    if (description) button.append(element("span", "choice-desc", description));
    if (question.multiple) button.setAttribute("aria-pressed", String(selected.has(optionId)));
    else if (selected.has(optionId)) button.setAttribute("aria-pressed", "true");
    button.addEventListener("click", () => {
      if (!question.multiple) {
        answers[id] = optionId;
        if (id === "branch") {
          branch = optionId;
          if (optionId !== "ai") beginner = false;
        }
        advance();
        return;
      }
      if (selected.has(optionId)) selected.delete(optionId);
      else {
        if (optionId === "none") selected.clear();
        else selected.delete("none");
        selected.add(optionId);
      }
      for (const child of choices.children) child.setAttribute("aria-pressed", String(selected.has(child.dataset.answer)));
      next.disabled = selected.size === 0;
    });
    button.dataset.answer = optionId;
    choices.append(button);
  }
  advisor.append(choices);
  const controls = element("div", "advisor-controls");
  if (stepIndex > 0) controls.append(backNode());
  if (question.multiple) {
    next.addEventListener("click", () => {
      answers[id] = Array.from(selected);
      if (id === "ai-hobby") answers["ai-hobby"] = answers[id].filter(value => value !== "none");
      advance();
    });
    controls.append(next);
  }
  advisor.append(controls);
}

function renderRequiredStep() {
  const choices = element("div", "choices required-choices");
  for (const plan of plans.filter(item => item.category !== "ott")) {
    const button = element("button", "choice", plan.name);
    button.type = "button";
    button.setAttribute("aria-pressed", String(userRequired.has(plan.id)));
    button.addEventListener("click", () => {
      if (required.has(plan.id)) { required.delete(plan.id); userRequired.delete(plan.id); }
      else { required.add(plan.id); userRequired.add(plan.id); }
      button.setAttribute("aria-pressed", String(userRequired.has(plan.id)));
    });
    choices.append(button);
  }
  const starter = element("button", "advisor-entry", "");
  starter.type = "button";
  const intro = element("span", "advisor-entry-copy", "");
  intro.append(element("strong", "", AL.ui.beginnerEntryTitle), element("span", "", AL.ui.beginnerEntryDesc));
  const arrow = element("span", "advisor-entry-arrow", "→");
  arrow.setAttribute("aria-hidden", "true");
  starter.append(intro, arrow);
  starter.addEventListener("click", () => {
    required.clear();
    userRequired.clear();
    for (const key of Object.keys(answers)) if (key !== "branch") delete answers[key];
    beginner = true;
    branch = "ai";
    answers["branch"] = "ai";
    stepIndex = 1;
    renderAdvisor();
    advisor.focus();
  });
  const controls = element("div", "advisor-controls");
  if (stepIndex > 0) controls.append(backNode());
  const next = element("button", "btn", AL.ui.next);
  next.type = "button";
  next.addEventListener("click", advance);
  controls.append(next);
  advisor.append(starter, choices, controls);
}

function renderBudgetStep(id, question) {
  const presets = question.budget === "ott"
    ? (AL.ott.budget.presets || [10000, 20000, 30000, 50000, 80000, 150000])
    : budgetPresets;
  const choices = element("div", "choices budget-choices");
  const controls = element("div", "advisor-controls");
  if (stepIndex > 0) controls.append(backNode());
  const pick = value => {
    answers[id] = String(value);
    advance();
  };
  for (const amount of presets) {
    const button = element("button", "choice", format(amount, localCurrency));
    button.type = "button";
    button.dataset.amount = String(amount);
    if (String(answers[id]) === String(amount)) button.setAttribute("aria-pressed", "true");
    button.addEventListener("click", () => pick(amount));
    choices.append(button);
  }
  const custom = element("button", "choice", AL.ui.customBudget);
  custom.type = "button";
  custom.addEventListener("click", () => {
    if (get("customBudget")) {
      get("customBudget").focus();
      return;
    }
    const form = element("form", "budget-form");
    const input = document.createElement("input");
    input.id = "customBudget";
    input.type = "number";
    input.inputMode = fractionDigits(localCurrency) ? "decimal" : "numeric";
    input.min = "0";
    input.step = String(10 ** -fractionDigits(localCurrency));
    input.required = true;
    input.placeholder = AL.ui.customBudgetPlaceholder + " (" + localCurrency + ")";
    input.setAttribute("aria-label", input.placeholder);
    const submit = element("button", "btn", AL.ui.next);
    submit.type = "submit";
    form.append(input, submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!Number.isFinite(input.valueAsNumber) || input.valueAsNumber < 0) return;
      answers[id] = input.value;
      advance();
    });
    choices.after(form);
    input.focus();
  });
  choices.append(custom);
  advisor.append(choices, controls);
}

// ---------------------------------------------------------------- AI engine
function reasonFor(use) {
  return AL.ai.reasons[use] || AL.ai.reasons[USE_SERVICE[use]] || "";
}

// 영상·숏폼 제작을 고르면 Flick을 1순위(필수) 후보로 넣습니다.
function wantsVideo() {
  if (beginner) return (answers["ai-beginner"] || []).includes("video");
  const tasks = answers["ai-hobby"] || [];
  return answers["ai-main"] === "creative" || tasks.includes("video");
}

function aiRecommendation() {
  const main = answers["ai-main"];
  const videoPick = wantsVideo();
  if (videoPick) required.add("flick");
  else if (!userRequired.has("flick")) required.delete("flick");
  if (beginner) {
    const uses = answers["ai-beginner"] || [];
    const services = new Map();
    for (const use of uses) {
      const id = USE_SERVICE[use];
      if (!id || !catalog[id]) continue;
      if (!services.has(id)) services.set(id, {id, index: catalog[id].findIndex(([, price]) => price === 0), reasons: [], uses: []});
      services.get(id).reasons.push(reasonFor(use));
      services.get(id).uses.push(use);
    }
    if (videoPick && catalog.flick) {
      services.set("flick", {id: "flick", index: catalog.flick.findIndex(([, price]) => price === 0), reasons: [AL.ai.reasons.videoStudio], uses: ["video"]});
    }
    return [...services.values()].filter(item => item.index >= 0).map(item => ({...item, kind: "ai"}));
  }
  const budget = Number(answers["ai-budget"]);
  const tasks = (answers["ai-hobby"] || []).filter(value => value !== "none");
  const frequency = answers["ai-frequency"] || "regular";
  const selections = [...new Set([...(main === "creative" && tasks.length ? [] : [main]), ...tasks.flatMap(value => {
    if (value === "video") {
      if (frequency === "light") return ["video", "voice"];
      if (frequency === "heavy") return ["video", "voice", "editVideo", "alternateVideo", "photo"];
      return ["video", "voice", "editVideo", "alternateVideo"];
    }
    if (value === "mcp") return ["build", "editCode", "reviewCode"];
    return [value];
  })])].filter(use => USE_SERVICE[use]);
  const services = new Map();
  if (videoPick && catalog.flick) {
    services.set("flick", {id: "flick", reasons: [AL.ai.reasons.videoStudio], uses: ["video"]});
  }
  for (const use of selections) {
    const id = USE_SERVICE[use];
    if (!catalog[id]) continue;
    if (!services.has(id)) services.set(id, {id, reasons: [], uses: []});
    services.get(id).reasons.push(reasonFor(use));
    services.get(id).uses.push(use);
  }
  for (const id of required) {
    if (!services.has(id) && catalog[id]) services.set(id, {id, reasons: [AL.ui.requiredPre], uses: []});
  }
  const candidates = Array.from(services.values(), service => ({
    ...service,
    options: catalog[service.id].map(([, price, currency], index) => ({
      index,
      cost: convert(price, currency, localCurrency) ?? Infinity
    })).filter(option => option.cost <= budget)
  }));
  let totals = new Map([[0, {cost: 0, items: []}]]);
  const resolution = Math.max(10 ** -fractionDigits(localCurrency), budget / 8000);
  for (const {options, ...service} of candidates) {
    const next = new Map();
    for (const state of totals.values()) {
      for (const option of options) {
        const cost = state.cost + option.cost;
        if (cost > budget) continue;
        const bucket = Math.floor(cost / resolution);
        if (next.has(bucket) && next.get(bucket).cost >= cost) continue;
        next.set(bucket, {cost, items: [...state.items, {...service, index: option.index}]});
      }
    }
    totals = next;
  }
  return [...totals.values()].reduce((best, state) => state.cost > best.cost ? state : best, {cost: -1, items: []}).items
    .map(item => ({...item, kind: "ai"}));
}

// ---------------------------------------------------------------- OTT engine
function ottPrice(item) {
  const [, price, currency] = catalog[item.id][item.index];
  return convert(price, currency, localCurrency);
}

function ottBundleSavingKrw(items) {
  const by = new Map(items.map(item => [item.id, item]));
  const netflix = by.get("netflix"), naver = by.get("naverplus");
  const tving = by.get("tving"), wavve = by.get("wavve");
  let saving = 0;
  if (netflix && naver && catalog.netflix[netflix.index][2] === "KRW") {
    const price = catalog.netflix[netflix.index][1];
    const fee = bundleFacts.netflixUpgrade[netflix.index];
    saving += fee ? Math.max(0, price - fee) : price;
  }
  if (tving && wavve && catalog.tving[tving.index][2] === "KRW" && catalog.wavve[wavve.index][2] === "KRW") {
    const pair = tving.index + "-" + wavve.index;
    const list = catalog.tving[tving.index][1] + catalog.wavve[wavve.index][1];
    if (pair === "0-0") saving += Math.max(0, list - bundleFacts.tvingWavveDouble.ad);
    else if (pair === "2-2") saving += Math.max(0, list - bundleFacts.tvingWavveDouble.standard);
  }
  return saving;
}

function ottListLocal(items) {
  let sum = 0;
  for (const item of items) {
    const local = ottPrice(item);
    if (local === null) return null;
    sum += local;
  }
  return sum;
}

function ottCostLocal(items) {
  const list = ottListLocal(items);
  if (list === null) return null;
  const saving = convert(ottBundleSavingKrw(items), "KRW", localCurrency);
  if (saving === null) return null;
  return list - saving;
}

function fitOtt(entries, budget) {
  let items = entries.slice();
  let guard = 0;
  while (guard++ < 40) {
    const cost = ottCostLocal(items);
    if (cost === null || cost <= budget) break;
    const optional = items.filter(item => item.priority < 100);
    if (!optional.length) break;
    const lowest = optional.slice().sort((a, b) => a.priority - b.priority)[0];
    if (lowest.priority < 65) {
      items = items.filter(item => item !== lowest);
      continue;
    }
    const downgradable = optional
      .filter(item => OTT_DOWNGRADE[item.id] && OTT_DOWNGRADE[item.id][item.index] != null)
      .sort((a, b) => (ottPrice(b) ?? 0) - (ottPrice(a) ?? 0))[0];
    if (downgradable) {
      downgradable.index = OTT_DOWNGRADE[downgradable.id][downgradable.index];
      continue;
    }
    items = items.filter(item => item !== lowest);
  }
  return items;
}

function ottTips(items) {
  const by = new Map(items.map(item => [item.id, item]));
  const netflix = by.get("netflix"), naver = by.get("naverplus");
  const tving = by.get("tving"), wavve = by.get("wavve");
  const coupang = by.get("coupang"), youtube = by.get("youtube"), spotify = by.get("spotify"), appletv = by.get("appletv");
  const tips = [];
  if (netflix && naver) {
    const price = format(catalog.netflix[netflix.index][1], "KRW");
    if (netflix.index === 0) tips.push({savingKrw: catalog.netflix[0][1], detail: AL.ott.tips.naverAd({price})});
    else {
      const fee = bundleFacts.netflixUpgrade[netflix.index];
      const saving = Math.max(0, catalog.netflix[netflix.index][1] - (fee || 0));
      tips.push({
        savingKrw: saving,
        detail: AL.ott.tips.naverUpgrade({plan: planLabel(catalog.netflix[netflix.index][0]), fee: format(fee || 0, "KRW"), price, saving: format(saving, "KRW")})
      });
    }
  }
  if (tving && wavve) {
    const pair = tving.index + "-" + wavve.index;
    const double = bundleFacts.tvingWavveDouble;
    if (pair === "0-0" || pair === "2-2") {
      const target = pair === "0-0" ? double.ad : double.standard;
      const saving = Math.max(0, catalog.tving[tving.index][1] + catalog.wavve[wavve.index][1] - target);
      tips.push({savingKrw: saving, detail: AL.ott.tips.tvingWavveSave({saving: format(saving, "KRW")})});
    } else {
      tips.push({detail: AL.ott.tips.tvingWavveCheck({ad: format(double.ad, "KRW"), standard: format(double.standard, "KRW")})});
    }
  }
  if (coupang) tips.push({detail: AL.ott.tips.coupang});
  if (youtube && spotify) tips.push({tag: "dup", detail: AL.ott.tips.youtubeSpotify});
  if (appletv && tving && [3, 6].includes(tving.index)) tips.push({detail: AL.ott.tips.tvingApple});
  if (youtube && !spotify) tips.push({detail: AL.ott.tips.youtubeMusic});
  if (naver) tips.push({detail: AL.ott.tips.naverAnnual});
  return tips;
}

function ottRecommendation() {
  const content = new Set(answers["ott-content"] || []);
  const quality = answers["ott-quality"] || "standard";
  const owned = new Set((answers["ott-owned"] || []).filter(value => value !== "none"));
  const budget = Number(answers["ott-budget"]) || 0;
  const entries = [];
  const add = (id, priority, reasonId) => {
    if (!catalog[id] || entries.some(item => item.id === id)) return;
    entries.push({id, index: OTT_TIERS[id][quality], priority, reasonId, kind: "ott"});
  };
  if (owned.has("naver")) add("naverplus", 100, "owned");
  if (owned.has("coupang")) add("coupang", 100, "coupangOwned");
  if (owned.has("youtube")) add("youtube", 100, "owned");
  if (owned.has("spotify")) add("spotify", 100, "owned");
  if (content.has("kr")) {
    add("tving", 92, "kr");
    add("wavve", 62, "wavve");
  }
  if (content.has("global")) {
    add("netflix", 90, "global");
    add("disney", 52, "disney");
  }
  if (content.has("movie")) add("watcha", 46, "movie");
  if (content.has("music") && !owned.has("youtube") && !owned.has("spotify")) add("spotify", 74, "music");
  if (content.has("shopping")) {
    if (!owned.has("coupang")) add("coupang", 76, "shopping");
    if (!owned.has("naver")) add("naverplus", 80, "naverplus");
  }
  if (!entries.length) {
    add("naverplus", 80, "naverplus");
    add("netflix", 90, "global");
  }
  const items = fitOtt(entries, budget);
  const by = new Map(items.map(item => [item.id, item]));
  for (const item of items) {
    let reasonId = item.reasonId;
    if (item.id === "netflix" && by.has("naverplus") && item.index === 0) reasonId = "netflixNaver";
    if (item.id === "youtube" && content.has("music")) reasonId = "musicOwned";
    item.reasons = [AL.ott.reasons[reasonId] || ""].filter(Boolean);
  }
  const tips = ottTips(items);
  if (items.length < entries.length) tips.unshift({detail: AL.ott.tips.budgetTight});
  if (!items.length) tips.unshift({detail: AL.ott.tips.noBudget});
  return {items, savingKrw: ottBundleSavingKrw(items), tips};
}

// ---------------------------------------------------------------- result
function resultTitle() {
  if (beginner) return AL.ui.titles.beginner;
  if (branch === "ott") return AL.ui.titles.ott;
  if (branch === "both") return AL.ui.titles.both;
  return AL.ui.titles.ai;
}

function toAmount(item) {
  const [, price, currency] = catalog[item.id][item.index];
  return {price, currency};
}

function buildResult() {
  const items = [];
  let ott = null;
  if (branch === "ai" || branch === "both") items.push(...aiRecommendation());
  if (branch === "ott" || branch === "both") {
    ott = ottRecommendation();
    items.push(...ott.items);
  }
  return {items, ott};
}

function budgetLine(label, totalAmounts, budgetValue, savingLocal) {
  const local = totalAmounts[localCurrency];
  const parts = [label + " " + showAmounts(totalAmounts)];
  if (savingLocal) parts.push(AL.ui.summarySaving + " " + format(savingLocal, localCurrency));
  if (Number.isFinite(budgetValue) && budgetValue > 0) {
    parts.push(AL.ui.summaryBudget + " " + format(budgetValue, localCurrency));
    const paid = savingLocal && local !== null ? local - savingLocal : local;
    if (paid !== null) parts.push(AL.ui.summaryLeft + " " + format(Math.max(0, budgetValue - paid), localCurrency));
  }
  return element("p", "quiet", parts.join(" · "));
}

function renderResult() {
  const steps = flowIds();
  advisor.append(progressNode(steps.length - 1, steps.length));
  const result = buildResult();
  const items = result.items;
  const aiItems = items.filter(item => item.kind === "ai");
  const ottItems = items.filter(item => item.kind === "ott");
  const aiTotal = amounts(aiItems.map(toAmount));
  const ottTotal = amounts(ottItems.map(toAmount));
  const savingLocal = result.ott && result.ott.savingKrw ? convert(result.ott.savingKrw, "KRW", localCurrency) : 0;

  const summary = element("div", "advice-summary");
  const lines = element("div", "advice-lines");
  lines.append(element("h3", "", resultTitle()));
  if (aiItems.length) lines.append(budgetLine(AL.ui.summaryAi, aiTotal, Number(answers["ai-budget"]), 0));
  if (ottItems.length) lines.append(budgetLine(AL.ui.summaryOtt, ottTotal, Number(answers["ott-budget"]), savingLocal));
  if (aiItems.length && ottItems.length) {
    const combined = amounts(items.map(toAmount));
    const local = combined[localCurrency];
    const paid = local !== null && savingLocal !== null ? local - savingLocal : null;
    const parts = [AL.ui.summaryTotal + " " + showAmounts(combined)];
    if (savingLocal && paid !== null) parts.push(AL.ui.summaryActual + " " + format(paid, localCurrency));
    lines.append(element("p", "quiet", parts.join(" · ")));
  }
  summary.append(lines);

  const visible = items.filter(item => !excluded.has(item.id));
  const apply = element("button", "btn apply-combination", AL.ui.apply);
  apply.type = "button";
  apply.disabled = !visible.length;
  apply.addEventListener("click", () => applyToCalculator(visible));
  if (!beginner && visible.length) summary.append(apply);
  advisor.append(summary);

  if (!items.length) advisor.append(element("p", "quiet", AL.ui.noItems));
  else if (!beginner) advisor.append(element("p", "quiet", AL.ui.budgetFit));
  if (!exchange && Number(answers["ai-budget"] || answers["ott-budget"] || 0) > 0) {
    advisor.append(element("p", "quiet", AL.ui.rateNote));
  }

  if (result.ott && result.ott.tips.length) {
    const tipsBox = element("section", "advice-card saving-tips");
    tipsBox.append(element("h4", "", AL.ui.tipsTitle));
    const list = element("ul", "tip-list");
    for (const tip of result.ott.tips) {
      const row = element("li", "tip-item");
      const head = element("strong", "");
      if (tip.savingKrw) head.append(element("span", "bundle-tag is-save", "−" + format(convert(tip.savingKrw, "KRW", localCurrency) ?? tip.savingKrw, localCurrency)));
      else if (tip.tag === "dup") head.append(element("span", "bundle-tag", S.tagDup));
      head.append(document.createTextNode(tip.detail));
      row.append(head);
      list.append(row);
    }
    tipsBox.append(list);
    advisor.append(tipsBox);
  }

  const cardOrder = ({id}) => id === "flick" ? -1 : id === "elevenlabs" ? 2 : required.has(id) ? 0 : 1;
  for (const item of items.slice().sort((left, right) => cardOrder(left) - cardOrder(right))) {
    advisor.append(renderCard(item));
  }

  if (beginner) {
    const tip = element("p", "quiet free-start-tip", "");
    tip.append(element("strong", "", AL.ui.beginnerTipStrong), " ", AL.ui.beginnerTipText);
    advisor.append(tip);
    const budget = Number(answers["ai-budget"]);
    if (budget > 0) advisor.append(renderBeginnerPaidPlans(items, budget));
    if (aiItems.length && answers["ai-beginner"] && answers["ai-beginner"].includes("video")) {
      const narration = element("aside", "advice-card");
      narration.append(element("h4", "", "ElevenLabs"), element("p", "", AL.ui.elevenNote));
      appendElevenLabsLink(narration);
      advisor.append(narration);
    }
  }

  const reset = element("button", "btn", AL.ui.reset);
  reset.type = "button";
  reset.addEventListener("click", () => {
    resetAll();
    renderAdvisor();
    advisor.focus();
  });
  advisor.append(reset);
}

function renderCard(item) {
  const plan = plans.find(entry => entry.id === item.id);
  const [label, price, currency] = catalog[item.id][item.index];
  const isExcluded = excluded.has(item.id);
  const card = element("article", "advice-card");
  card.classList.toggle("advice-excluded", isExcluded);
  const head = element("div", "advice-card-head");
  const title = element("h4", "", plan ? plan.name : item.id);
  if (item.kind === "ott") title.append(element("span", "advice-kind", "🎬"));
  else if (branch === "both") title.append(element("span", "advice-kind", "🤖"));
  if (required.has(item.id)) title.append(element("span", "required-badge", AL.ui.requiredBadge));
  const toggle = element("button", "btn advice-toggle", isExcluded ? AL.ui.include : AL.ui.exclude);
  toggle.type = "button";
  toggle.dataset.service = item.id;
  toggle.setAttribute("aria-label", (plan ? plan.name : item.id) + " " + (isExcluded ? AL.ui.include : AL.ui.exclude));
  toggle.addEventListener("click", () => {
    if (isExcluded) excluded.delete(item.id);
    else {
      get("excludeName").textContent = AL.ui.excludeName(plan ? plan.name : item.id);
      const useText = (item.uses || []).map(use => AL.ai.uses[use] || use).join(", ");
      get("excludeReason").textContent = userRequired.has(item.id) ? AL.ui.excludeRequired : AL.ui.excludeReason(useText);
      get("excludeSavings").textContent = AL.ui.excludeSaving(showAmounts(amounts([{price, currency}])));
      confirmExclusion = () => {
        excluded.add(item.id);
        renderAdvisor();
        advisor.querySelector('[data-service="' + item.id + '"]')?.focus();
      };
      excludeDialog.returnValue = "";
      excludeDialog.showModal();
      return;
    }
    renderAdvisor();
    advisor.querySelector('[data-service="' + item.id + '"]')?.focus();
  });
  head.append(title, toggle);
  card.append(head, element("p", "advice-plan", planLabel(label) + " · " + planPrice(price, currency)));

  const rationale = element("div", "recommendation-reason");
  rationale.append(element("h5", "advice-reason", AL.ui.reason));
  if (item.uses && item.uses.length) rationale.append(element("p", "reason-key", item.uses.map(use => AL.ai.uses[use] || use).join(" · ")));
  else if (userRequired.has(item.id)) rationale.append(element("p", "reason-key", AL.ui.requiredPick));
  for (const text of item.reasons || []) if (text) rationale.append(element("p", "", text));
  card.append(rationale);

  const cost = convert(price, currency, localCurrency);
  if (price && userRequired.has(item.id) && item.uses && item.uses.length) {
    rationale.append(element("p", "", AL.ui.requiredPick));
  }
  if (price) {
    const lower = catalog[item.id]
      .map(([name, amount, code]) => ({name, cost: convert(amount, code, localCurrency)}))
      .filter(option => option.cost !== null && cost !== null && option.cost < cost)
      .sort((a, b) => b.cost - a.cost)[0];
    if (lower && item.kind === "ai") {
      rationale.append(element("p", "", AL.ui.chosenByBudget),
        element("p", "quiet", AL.ui.lowerPlan + " " + planLabel(lower.name) + " · " + format(lower.cost, localCurrency)));
    }
  } else if (beginner && item.kind === "ai") {
    card.append(element("h5", "advice-reason", AL.ui.firstTaskTitle),
      ...(item.uses || []).map(use => element("p", "", AL.ai.firstTasks[use] || "")),
      element("h5", "advice-reason", AL.ui.upgradeTitle),
      element("p", "", AL.ui.upgradeText));
  }
  if (item.id === "elevenlabs") {
    card.append(element("p", "quiet", AL.ui.elevenNote));
    if (!isExcluded) appendElevenLabsLink(card);
  } else if (referralCopy && typeof referralLinks !== "undefined" && referralLinks[item.id]) {
    if (referralCopy.note) card.append(element("p", "quiet", referralCopy.note));
    if (!isExcluded) appendReferralLink(card, item.id);
  } else {
    const link = element("a", "btn affiliate-link", beginner ? AL.ui.officialStart : AL.ui.official);
    link.href = official[item.id];
    link.target = "_blank";
    link.rel = "noopener";
    if (!isExcluded) card.append(link);
  }
  return card;
}

function renderBeginnerPaidPlans(items, budget) {
  const section = element("section", "advice-card beginner-paid", "");
  section.append(element("h4", "", AL.ui.beginnerPaidTitle));
  const alternatives = beginnerPaidPlans(items, budget);
  if (!alternatives.length) {
    section.append(element("p", "", !exchange && localCurrency !== "USD" ? AL.ui.beginnerPaidExchange : AL.ui.beginnerPaidNone));
    return section;
  }
  section.append(element("p", "advice-plan", AL.ui.summaryAi + " " + showAmounts(amounts(alternatives))),
    element("p", "", AL.ui.beginnerPaidNote));
  const list = element("ul", "beginner-paid-list", "");
  for (const item of alternatives) {
    const plan = plans.find(entry => entry.id === item.id);
    const row = element("li", "", "");
    row.append(element("strong", "", plan.name + " · " + planLabel(item.label) + " · " + planPrice(item.price, item.currency)),
      element("p", "", (item.uses || []).map(use => AL.ai.uses[use] || use).join(" · ")));
    list.append(row);
  }
  section.append(list);
  return section;
}

function beginnerPaidPlans(items, budget) {
  const candidates = items.flatMap(item => {
    const cheapest = catalog[item.id].map(([label, price, currency]) => ({
      label, price, currency, cost: convert(price, currency, localCurrency)
    })).filter(plan => plan.price > 0 && plan.cost !== null && plan.cost <= budget)
      .sort((a, b) => a.cost - b.cost)[0];
    return cheapest ? [{...item, ...cheapest}] : [];
  }).sort((a, b) => a.cost - b.cost);
  let spent = 0;
  return candidates.filter(plan => {
    if (spent + plan.cost > budget) return false;
    spent += plan.cost;
    return true;
  });
}

// ---------------------------------------------------------------- calculator link
function applyToCalculator(items) {
  if (!items.length) return;
  for (const plan of plans) plan.enabled = false;
  for (const item of items) {
    const plan = plans.find(entry => entry.id === item.id);
    const [, price, currency] = catalog[item.id][item.index];
    Object.assign(plan, {preset: String(item.index), price, currency, enabled: true});
  }
  const category = branch === "ott" ? "ott" : branch === "both" ? "all" : "ai";
  let group = null;
  if (category !== "all") {
    const definitions = groupDefinitions(category);
    const applied = items
      .filter(item => plans.find(plan => plan.id === item.id)?.category === category)
      .map(item => item.id);
    const groups = Object.keys(definitions)
      .filter(name => name !== GROUP_ALL && definitions[name].some(id => applied.includes(id)));
    // 추천 서비스가 여러 분류에 걸쳐 있으면 "전체 보기"로 보여 줘야 빠진 행이 없다.
    group = groups.length > 1 ? GROUP_ALL : (groups[0] || null);
  }
  currentCategory = category;
  if (category === "all") currentGroup = rememberedGroups.ai;
  else if (group) {
    currentGroup = group;
    rememberedGroups[category] = group;
  }
  renderCategoryTabs();
  renderGroupTabs();
  renderPresets();
  render();
  location.hash = "result";
  selectView();
  requestAnimationFrame(() => {
    const result = get("result");
    result.focus({preventScroll: true});
    result.scrollIntoView({block: "nearest"});
    get("status").textContent = AL.ui.applied;
  });
}

function appendReferralLink(card, id) {
  const affiliate = element("a", "btn affiliate-link", referralCopy.ctaLong || referralCopy.cta);
  affiliate.href = referralLinks[id];
  affiliate.target = "_blank";
  affiliate.rel = "sponsored noopener noreferrer";
  affiliate.setAttribute("aria-label", referralCopy.aria);
  card.append(affiliate);
}

function appendElevenLabsLink(card) {
  const affiliate = element("a", "btn affiliate-link", AL.ui.elevenCta);
  affiliate.href = "https://try.elevenlabs.io/1ab9ngpghf2i";
  affiliate.target = "_blank";
  affiliate.rel = "sponsored noopener";
  card.append(element("p", "quiet", AL.ui.affiliateNote), affiliate);
}

renderAdvisor();
window.addEventListener("ratesupdated", () => {
  if (finished() && !excluded.size && !excludeDialog.open) renderAdvisor();
});
