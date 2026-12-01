"use strict";
const questions = [
  {title:"AI로 평소에 어떤 일을 하나요?",options:[
    ["daily","일상 질문이나 간단한 정보 검색"],["work","문서 작성·요약이나 업무 자료 정리"],
    ["research","출처를 확인하는 조사·리서치"],["build","코드 작성"],["creative","영상·사진 생성"]
  ]},
  {title:"앞으로 더 해보고 싶은 일이 있나요?",multiple:true,options:[
    ["photo","사진·이미지 생성"],["video","AI 영상 제작 · 음성·내레이션 포함"],["code","바이브코딩·앱 만들기"],
    ["game","게임 제작"],["music","작곡·음악"],["none","지금 하던 일 위주"]
  ]},
  {title:"얼마나 자주 쓰고, 어디서 막히나요?",options:[
    ["light","가끔 써요. 무료 한도로 충분해요"],
    ["regular","자주 쓰지만, 가끔 한도나 기능이 아쉬워요"],
    ["heavy","거의 매일 쓰고, 한도나 기능 때문에 작업이 자주 멈춰요"]
  ]},
  {title:"AI 구독에 월 얼마까지 쓸 생각인가요?",options:[
    ["0","무료로만 쓰고 싶어요"],...budgetPresets.map(amount => [String(amount),format(amount,localCurrency)]),["custom","직접 입력"]
  ]}
];
const taskLabels = Object.fromEntries(questions[1].options);
const taskBranches = {
  daily: ["일상 질문 외에 어떤 기능도 써보고 싶나요?",["none","photo","video","music","code","game"]],
  work: ["문서 작성이나 자료 정리 외에 어떤 결과물도 만들고 싶나요?",["photo","video","code","music","game","none"]],
  research: ["조사한 내용을 다음에 어떻게 활용하고 싶나요?",["photo","video","code","music","game","none"]],
  build: ["코드를 써서 어떤 프로젝트를 만들고 있나요?",["code","mcp","game","photo","video","music","none"]],
  creative: ["어떤 콘텐츠를 만들고 싶나요?",["video","photo","music","code","game"]]
};
const workloadBranches = {
  daily: ["일상 질문을 할 때 무료 사용 한도가 얼마나 자주 부족한가요?",[
    "가끔 질문해요. 무료 한도로 충분해요","자주 질문하고 가끔 한도에 닿아요","거의 매일 쓰고 한도 때문에 질문이 자주 끊겨요"]],
  work: ["메일이나 문서 작업이 AI 한도 때문에 얼마나 자주 끊기나요?",[
    "가끔 초안을 만들거나 문서 한두 개를 요약해요","매주 문서를 다루고 가끔 파일이나 사용량이 부족해요","거의 매일 여러 문서를 다루고 한도에 자주 닿아요"]],
  research: ["자료를 찾고 출처를 확인하는 작업은 얼마나 자주 하나요?",[
    "가끔 한두 출처만 확인해요","매주 여러 출처를 비교해요","거의 매일 긴 자료를 비교하고 심층 검색 한도에 자주 닿아요"]],
  build: ["코드 작성과 디버깅에 AI를 얼마나 자주 쓰나요?",[
    "짧은 코드나 오류 메시지를 가끔 물어봐요","매주 기능을 구현하거나 기존 코드를 고쳐요","거의 매일 여러 파일을 편집하고 한도에 자주 닿아요"]],
  creative: ["영상이나 사진을 보통 어느 정도 만드나요?",[
    "가끔 몇 장이나 짧은 영상 한두 컷을 시험해요","매주 콘텐츠를 만들고 가끔 생성 한도가 부족해요","거의 매일 여러 버전을 만들고 크레딧이 자주 부족해요"]]
};
const contextualTasks = {
  work:{photo:"발표 자료나 홍보용 이미지 만들기",video:"교육·안내 영상과 내레이션 만들기",code:"반복 업무를 자동화하는 도구 만들기"},
  research:{photo:"조사 결과를 설명하는 이미지 만들기",video:"조사 내용을 내레이션 영상으로 만들기",code:"자료 수집이나 정리를 코드로 자동화하기"},
  build:{code:"웹사이트·앱 기능 구현하기",mcp:"MCP로 외부 도구 연결해 개발하기",game:"게임 프로토타입 만들기",photo:"프로젝트용 이미지 만들기",video:"데모 영상과 내레이션 만들기"},
  creative:{video:"AI 영상과 음성·내레이션 만들기",photo:"사진·일러스트 생성하고 편집하기",music:"배경음악 만들기"}
};
const budgetTitles = {
  daily:"일상에서 쓸 AI 구독에 월 얼마까지 쓸 생각인가요?",
  work:"업무용 AI 구독에 월 얼마까지 쓸 생각인가요?",
  research:"검색·리서치 도구에 월 얼마까지 쓸 생각인가요?",
  build:"코딩·개발 도구에 월 얼마까지 쓸 생각인가요?",
  creative:"영상·사진 등 제작 도구에 월 얼마까지 쓸 생각인가요?"
};
const recommendations = {
  daily:["chatgpt",0,2,"일상 질문에는 무료로 시작하세요. 한도 때문에 질문을 자주 끊어야 한다면 사용량을 일주일 기록하고 Plus를 검토하세요."],
  work:["gemini",0,1,"메일·문서 작업을 먼저 무료로 시험하세요. Google 저장공간도 필요하고 무료 한도가 자주 부족하면 AI Plus의 번들을 살펴보세요."],
  research:["perplexity",0,1,"검색 결과에 붙은 출처를 열어 원문과 답변을 비교하세요. 심층 검색 한도가 실제로 반복해서 부족할 때 Pro를 고려하세요."],
  build:["claude",0,1,"구현 계획을 세우거나 오류 원인을 찾을 때 쓰기 좋아요. 수정 범위를 작게 나누고 변경한 코드마다 테스트를 실행해 보세요."],
  photo:["firefly",0,1,"무료 생성분으로 원하는 스타일을 시험하세요. 반복 생성이 필요한 경우 Standard의 생성 크레딧과 편집 기능을 확인하세요."],
  video:["runway",0,1,"무료 크레딧으로 짧은 컷 한두 개를 만들어 보세요. 반복 제작할 때는 Standard에서 몇 초까지 만들 수 있는지, 재생성에 드는 크레딧까지 계산하세요."],
  code:["github",0,1,"작은 저장소에서 한 기능을 구현하고 테스트해 보세요. 커밋과 테스트를 직접 확인하고, 반복 사용량이 충분할 때 Pro를 고려하세요."],
  game:["github",0,1,"Godot 같은 엔진에서 조작과 승패가 들어간 작은 프로토타입을 먼저 만드세요. GitHub Copilot은 코드 작성과 디버깅에 쓰고, 게임의 동작은 엔진에서 검증하세요."],
  music:["suno",0,1,"장르와 분위기를 바꿔 곡을 만들어 보고, 상업 프로젝트라면 배포 전에 선택한 플랜의 이용 조건을 확인하세요."],
  voice:["elevenlabs",0,1,"짧은 대본으로 발음과 속도를 시험하세요. 게시나 상업 이용 전에는 선택한 플랜의 라이선스를 확인하세요."]
};
Object.assign(recommendations,{
  alternateVideo:["kling",0,1,"이미지를 움직이는 장면이나 Runway와 다른 결과가 필요한 컷을 생성할 때 활용해 보세요."],
  editVideo:["capcut",0,1,"생성한 영상과 내레이션을 타임라인에서 합치고, 자막을 붙여 내보낼 때 활용해 보세요."],
  editCode:["cursor",0,1,"프로젝트 안에서 파일을 편집하고 테스트하며 개발 도구 연결을 관리하는 용도예요."],
  reviewCode:["chatgpt",0,2,"구현 계획과 테스트 결과를 검토할 때 보조 도구로 쓸 수 있어요. 기존 개발 플랜으로 충분하다면 빼도 괜찮아요."]
});
const answers = [];
const required = new Set();
let beginner = false;
let step = -1;
const advisor = get("advisorBody");
const excludeDialog = get("excludeDialog");
let confirmExclusion;
excludeDialog.addEventListener("close",() => {
  if (excludeDialog.returnValue === "exclude") confirmExclusion?.();
  confirmExclusion = undefined;
});
function currentQuestion() {
  if (beginner) {
    if (step === 0) return {title:"AI로 무엇을 해보고 싶나요?",multiple:true,options:[
      ["daily","궁금한 걸 묻거나 글을 다듬고 싶어요"],
      ["work","메일을 쓰거나 긴 문서를 정리하고 싶어요"],
      ["research","정보를 찾고 출처도 확인하고 싶어요"],
      ["code","홈페이지나 간단한 앱을 만들고 싶어요"],
      ["photo","사진이나 일러스트를 만들고 싶어요"],
      ["video","쇼츠에 넣을 영상과 목소리를 만들고 싶어요"],
      ["music","영상에 넣을 배경음악을 만들고 싶어요"]
    ]};
    return questions[3];
  }
  if (step === 1) {
    const [title,ids] = taskBranches[answers[0]];
    return {title,multiple:true,options:ids.map(id => [id,contextualTasks[answers[0]]?.[id] ?? taskLabels[id]])};
  }
  if (step === 2) {
    const [title,labels] = workloadBranches[answers[0]];
    return {title,options:questions[2].options.map(([id],index) => [id,labels[index]])};
  }
  return step === 3 ? {...questions[step],title:budgetTitles[answers[0]]} : questions[step];
}
const selectView = () => {
  const showAdvisor = location.hash === "#advisor";
  if (!showAdvisor && !get("advisorView").hidden && step === questions.length) {
    answers.length = 0;
    excluded.clear();
    required.clear();
    beginner = false;
    step = -1;
    renderAdvisor();
  }
  get("calculatorView").hidden = showAdvisor;
  get("advisorView").hidden = !showAdvisor;
  const showGuides = location.hash === "#guides";
  for (const [id, active] of [["calculatorTab", !showAdvisor && !showGuides], ["advisorTab", showAdvisor], ["guideTab", showGuides]]) {
    if (active) get(id).setAttribute("aria-current","page");
    else get(id).removeAttribute("aria-current");
  }
};
window.addEventListener("hashchange", () => {
  selectView();
  if (location.hash === "#advisor" || location.hash === "#calculator") window.scrollTo({top:0,behavior:"instant"});
  if (location.hash === "#guides") get("guides").scrollIntoView();
});
selectView();

function makeRecommendation() {
  const [main, hobbies,frequency,budgetText] = answers;
  if (beginner) {
    const services = new Map();
    for (const use of main) {
      const [id,,,reason] = recommendations[use];
      if (!services.has(id)) services.set(id,{id,index:catalog[id].findIndex(([,price]) => price === 0),reasons:[],uses:[]});
      services.get(id).reasons.push(reason);
      services.get(id).uses.push(use);
    }
    return [...services.values()].filter(item => item.index >= 0);
  }
  const budget = Number(budgetText);
  const tasks = hobbies.filter(value => value !== "none");
  const selections = [...new Set([...(main === "creative" ? [] : [main]), ...tasks.flatMap(value => {
    if (value === "video") {
      if (frequency === "light") return ["video","voice"];
      if (frequency === "heavy") return ["video","voice","editVideo","alternateVideo","photo"];
      return ["video","voice","editVideo","alternateVideo"];
    }
    if (value === "mcp") return ["build","editCode","reviewCode"];
    return [value];
  })])];
  const services = new Map();
  for (const use of selections) {
    const [id,,,reason] = recommendations[use];
    if (!services.has(id)) services.set(id,{id,reasons:[],uses:[]});
    services.get(id).reasons.push(reason);
    services.get(id).uses.push(use);
  }
  for (const id of required) {
    if (!services.has(id)) services.set(id,{id,reasons:["설문 시작 전에 필수로 지정한 서비스예요."],uses:[]});
  }
  const candidates = Array.from(services.values(), service => ({
    ...service,
    options:catalog[service.id].map(([,price,currency],index) => ({
      index,
      cost:convert(price,currency,localCurrency) ?? Infinity
    })).filter(option => option.cost <= budget)
  }));
  let totals = new Map([[0,{cost:0,items:[]}]]);
  const resolution = Math.max(10 ** -fractionDigits(localCurrency),budget / 8000);
  for (const {options,...service} of candidates) {
    const next = new Map();
    for (const state of totals.values()) {
      for (const option of options) {
        const cost = state.cost + option.cost;
        if (cost > budget) continue;
        const bucket = Math.floor(cost / resolution);
        if (next.has(bucket) && next.get(bucket).cost >= cost) continue;
        next.set(bucket,{cost,items:[...state.items,{...service,index:option.index}]});
      }
    }
    totals = next;
  }
  return [...totals.values()].reduce((best,state) => state.cost > best.cost ? state : best,{cost:-1,items:[]}).items;
}

const excluded = new Set();
const useDescription = {
  daily:"일상 질문·정보 검색",work:"문서 작성·자료 정리",research:"자료 조사와 출처 확인",
  build:"코드 작성과 디버깅",code:"바이브코딩·앱 제작",game:"게임 프로토타입 제작",
  video:"AI 영상 컷 생성",voice:"영상용 음성·내레이션 제작",photo:"이미지 생성·편집",music:"작곡·배경음악 제작",
  alternateVideo:"별도 영상 컷 생성",editVideo:"영상 편집·자막",editCode:"개발 도구 연결과 프로젝트 편집",reviewCode:"구현 계획과 테스트 검토"
};
const firstTasks = {
  daily:"실제로 궁금한 질문 하나를 입력하고, 답에서 모르는 용어를 다시 물어보세요.",
  work:"개인정보를 뺀 메모를 넣고 이메일 초안이나 세 줄 요약을 부탁해 보세요.",
  research:"조사할 주제 하나를 검색하고, 답에 붙은 출처 두 개를 직접 열어보세요.",
  code:"작은 기능 하나를 코드로 만들어 보고 브라우저에서 직접 실행해 보세요.",
  photo:"같은 이미지 설명을 두 가지 분위기로 바꿔 결과를 비교해 보세요.",
  video:"장면 하나를 문장으로 설명해 짧은 영상 컷을 만들어 보세요.",
  music:"장르와 분위기를 짧게 적고 배경음악을 만들어 보세요."
};

function beginnerPaidPlans(items, budget) {
  const candidates = items.flatMap(item => {
    const cheapest = catalog[item.id].map(([label,price,currency]) => ({
      label,price,currency,cost:convert(price,currency,localCurrency)
    })).filter(plan => plan.price > 0 && plan.cost !== null && plan.cost <= budget)
      .sort((a,b) => a.cost - b.cost)[0];
    return cheapest ? [{...item,...cheapest}] : [];
  }).sort((a,b) => a.cost - b.cost);
  let spent = 0;
  return candidates.filter(plan => {
    if (spent + plan.cost > budget) return false;
    spent += plan.cost;
    return true;
  });
}

function renderBeginnerPaidPlans(items,budget) {
  const section = element("section","advice-card beginner-paid","");
  section.append(element("h4","","예산 안에서 고를 수 있는 유료 플랜"));
  const alternatives = beginnerPaidPlans(items,budget);
  if (!alternatives.length) {
    section.append(element("p","",!exchange && localCurrency !== "USD"
      ? "환율을 확인하면 다른 통화의 유료 플랜도 비교해요."
      : "선택한 작업에 맞는 유료 플랜이 현재 예산 안에 없어요."));
    return section;
  }
  section.append(element("p","advice-plan","예상 월 " + showAmounts(amounts(alternatives))),
    element("p","","무료 사용 한도가 부족할 때 고려할 수 있는 유료 입문 조합이에요."));
  const list = element("ul","beginner-paid-list","");
  for (const item of alternatives) {
    const name = plans.find(plan => plan.id === item.id).name;
    const row = element("li","","");
    row.append(element("strong","",name + " · " + item.label + " · " + planPrice(item.price,item.currency)),
      element("p","",item.uses.map(use => useDescription[use]).join(" · ")));
    list.append(row);
  }
  section.append(list);
  return section;
}

function renderAdvisor() {
  advisor.replaceChildren();
  advisor.tabIndex = -1;
  if (step < 0) {
    advisor.append(element("p","quiet","1 / 5"),element("h3","","요금제를 찾기 전에 꼭 포함해야 할 서비스가 있나요?"),
      element("p","quiet","여러 개를 고를 수 있어요. 정해진 서비스가 없다면 바로 다음으로 넘어가세요."));
    const choices = element("div","choices required-choices");
    for (const plan of plans.filter(item => item.category !== "ott")) {
      const button = element("button","choice",plan.name);
      button.type = "button";
      button.setAttribute("aria-pressed",String(required.has(plan.id)));
      button.addEventListener("click",() => {
        if (required.has(plan.id)) required.delete(plan.id);
        else required.add(plan.id);
        button.setAttribute("aria-pressed",String(required.has(plan.id)));
      });
      choices.append(button);
    }
    const next = element("button","btn","다음");
    next.type = "button";
    next.addEventListener("click",() => {step=0;renderAdvisor();});
    const starter = element("button","advisor-entry","");
    starter.type = "button";
    const intro = element("span","advisor-entry-copy","");
    intro.append(element("strong","","AI 처음 써요"),element("span","","하고 싶은 일을 고르면 무료 시작안과 예산에 맞는 플랜을 찾아드려요."));
    const arrow = element("span","advisor-entry-arrow","→");
    arrow.setAttribute("aria-hidden","true");
    starter.append(intro,arrow);
    starter.addEventListener("click",() => {
      required.clear();
      answers.length = 0;
      beginner = true;
      step = 0;
      renderAdvisor();
      advisor.focus();
    });
    advisor.prepend(starter);
    advisor.append(choices,next);
    return;
  }
  if (step === questions.length) {
    const heading = element("h3","",beginner ? "무료로 시작하기" : "추천 조합");
    const cardOrder = ({id}) => id === "elevenlabs" ? 2 : required.has(id) ? 0 : 1;
    const items = makeRecommendation().sort((left,right) => cardOrder(left) - cardOrder(right));
    const selections = new Map(items.filter(({id}) => !excluded.has(id)).map(({id,index}) => {
      const [,price,currency] = catalog[id][index];
      return [id,{price,currency,preset:String(index),enabled:true}];
    }));
    const forecast = amounts(selections.values());
    const summary = element("div","advice-summary");
    const overview = element("div","");
    const budget = Number(answers[3]);
    const localTotal = forecast[localCurrency];
    const budgetLeft = localTotal === null ? "" : " · 남은 예산 " + format(Math.max(0,budget-localTotal),localCurrency);
    overview.append(heading,element("p","quiet","예상 월 " + showAmounts(forecast) + " · 선택한 예산 " + format(budget,localCurrency) + budgetLeft));
    const apply = element("button","btn apply-combination","요금 적용");
    apply.type = "button";
    apply.disabled = !selections.size;
    apply.addEventListener("click",() => {
      for (const plan of plans) {
        plan.enabled = false;
        Object.assign(plan,selections.get(plan.id));
      }
      render();
      location.hash = "result";
      selectView();
      requestAnimationFrame(() => {
        const result = get("result");
        result.focus({preventScroll:true});
        result.scrollIntoView({block:"nearest"});
      });
    });
    summary.append(overview);
    if (!beginner) summary.append(apply);
    advisor.append(summary);
    if (beginner) {
      const tip = element("p","quiet free-start-tip","");
      tip.append(element("strong","","먼저 무료 플랜으로 실제 작업을 한 번 해보세요."),
        " ", "예산은 필요할 때 쓸 수 있는 상한선이에요.");
      advisor.append(tip);
      if (budget > 0) advisor.append(renderBeginnerPaidPlans(items,budget));
    } else if (!excluded.size && localTotal !== null && budget > localTotal) {
      advisor.append(element("p","quiet","선택한 작업과 필수 서비스의 플랜을 조합했어요. 예산에 맞는 상위 플랜이 없으면 남은 예산이 표시돼요."));
    }
    if (!items.length) advisor.append(element("p","quiet","이 예산으로 필수 서비스를 모두 담을 수 없어요. 처음 화면에서 필수 서비스나 예산을 바꿔 보세요."));
    if (!beginner && !exchange && budget > 0) advisor.append(element("p","quiet","환율을 확인하기 전에는 다른 통화의 유료 플랜을 예산 추천에 포함하지 않아요."));
    for (const item of items) {
      const plan = plans.find(plan => plan.id === item.id);
      const [label,price,currency] = catalog[item.id][item.index];
      const card = element("article","advice-card");
      const isExcluded = excluded.has(item.id);
      card.classList.toggle("advice-excluded",isExcluded);
      const cardHead = element("div","advice-card-head");
      const toggle = element("button","btn advice-toggle",isExcluded ? "다시 포함" : "제외");
      toggle.type = "button";
      toggle.setAttribute("aria-label",plan.name + (isExcluded ? " 다시 포함" : " 제외"));
      toggle.dataset.service = item.id;
      toggle.addEventListener("click",() => {
        if (isExcluded) excluded.delete(item.id);
        else {
          const uses = item.uses.map(use => useDescription[use]).join(", ");
          get("excludeName").textContent = plan.name + "을(를) 제외할까요?";
          get("excludeReason").textContent = required.has(item.id) ? "설문에서 필수로 지정한 서비스예요." : uses + "에 추천한 서비스예요.";
          get("excludeSavings").textContent = "제외하면 월 " + showAmounts(amounts([{price,currency}])) + " 줄어들어요.";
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
      cardHead.append(element("h4","",plan.name));
      if (!beginner) cardHead.append(toggle);
      if (required.has(item.id)) cardHead.firstChild.append(element("span","required-badge","필수"));
      card.append(cardHead,
        element("p","advice-plan",label + " · 월 " + planPrice(price,currency)));
      const rationale = element("div","recommendation-reason","");
      rationale.append(element("h5","advice-reason","추천 이유"));
      if (item.uses.length) rationale.append(element("p","reason-key",item.uses.map(use => useDescription[use]).join(" · ")));
      else if (required.has(item.id)) rationale.append(element("p","reason-key","설문에서 필수로 지정한 서비스예요."));
      card.append(rationale);
      if (!price) {
        if (item.uses.length) for (const reason of item.reasons) rationale.append(element("p","",reason));
        if (beginner) {
          card.append(element("h5","advice-reason","오늘 해볼 것"),
            ...item.uses.map(use => element("p","",firstTasks[use])),
            element("h5","advice-reason","언제 유료로 바꿀까요?"),
            element("p","","무료 한도 때문에 같은 작업이 반복해서 멈추거나, 꼭 필요한 기능이 유료일 때 비교해 보세요."));
        }
      } else {
        if (required.has(item.id) && item.uses.length) rationale.append(element("p","","설문에서 필수로 지정한 서비스예요."));
        const cost = convert(price,currency,localCurrency);
        const lower = catalog[item.id]
          .map(([name,amount,code]) => ({name,cost:convert(amount,code,localCurrency)}))
          .filter(option => option.cost !== null && cost !== null && option.cost < cost)
          .sort((a,b) => b.cost - a.cost)[0];
        if (lower) {
          rationale.append(element("p","","이 등급은 선택한 작업에 맞는 서비스 중 예산에 가까운 조합을 기준으로 골랐어요."),
            element("p","quiet","한도를 자주 넘기지 않는다면 더 저렴한 플랜도 확인해 보세요." + " " + lower.name + " · " + format(lower.cost,localCurrency)));
        }
      }
      if (item.id === "elevenlabs" && item.uses.includes("voice")) {
        card.append(element("p","quiet","직접 녹음하거나 편집 앱의 음성을 쓴다면 이 서비스를 제외해도 돼요."));
      }
      if (item.id === "elevenlabs" && !isExcluded) appendElevenLabsLink(card);
      if (item.id !== "elevenlabs") {
        const officialLink = element("a","btn affiliate-link",beginner ? "공식 사이트에서 시작하기 ↗" : "공식 요금 확인 ↗");
        officialLink.href = official[item.id];
        officialLink.target = "_blank";
        officialLink.rel = "noopener";
        if (!isExcluded) card.append(officialLink);
      }
      advisor.append(card);
    }
    if (beginner && answers[0].includes("video")) {
      const narration = element("aside","advice-card");
      narration.append(element("h4","","ElevenLabs"),
        element("p","","영상에 목소리가 필요할 때 대본을 읽어주는 도구예요. 직접 녹음한다면 건너뛰어도 돼요."));
      appendElevenLabsLink(narration);
      advisor.append(narration);
    }
    const reset = element("button","btn","다시 답하기");
    reset.type = "button";
    reset.addEventListener("click",() => { answers.length = 0; excluded.clear(); required.clear(); beginner = false; step = -1; renderAdvisor(); advisor.focus(); });
    advisor.append(reset);
    return;
  }
  const question = currentQuestion();
  advisor.append(element("p","quiet",beginner ? (step === 0 ? "1 / 2" : "2 / 2") : (step + 2) + " / " + (questions.length + 1)),
    element("h3","",question.title));
  if (beginner && step === 0) advisor.append(element("p","quiet","하고 싶은 작업을 모두 골라주세요."));
  const choices = element("div","choices");
  const selected = new Set(question.multiple ? answers[step] ?? [] : []);
  for (const [id,label] of question.options) {
    const button = element("button","choice",label);
    button.type = "button";
    if (question.multiple) button.setAttribute("aria-pressed",String(selected.has(id)));
    button.addEventListener("click",() => {
      if (id === "custom") {
        if (get("customBudget")) { get("customBudget").focus(); return; }
        const form = element("form","budget-form");
        const input = document.createElement("input");
        input.id = "customBudget";
        input.type = "number";
        input.inputMode = fractionDigits(localCurrency) ? "decimal" : "numeric";
        input.min = "0";
        input.step = String(10 ** -fractionDigits(localCurrency));
        input.required = true;
        input.placeholder = "월 예산" + " (" + localCurrency + ")";
        input.setAttribute("aria-label",input.placeholder);
        const submit = element("button","btn","추천 보기");
        submit.type = "submit";
        form.append(input,submit);
        form.addEventListener("submit",event => {
          event.preventDefault();
          if (!Number.isFinite(input.valueAsNumber) || input.valueAsNumber < 0) return;
          answers[step++] = input.value;
          renderAdvisor();
          advisor.focus();
        });
        choices.after(form);
        input.focus();
        return;
      }
      if (!question.multiple) {
        if (answers[step] !== id) answers.length = step;
        answers[step++] = id;
        renderAdvisor();
        advisor.focus();
        return;
      }
      if (selected.has(id)) selected.delete(id);
      else {
        if (id === "none") selected.clear();
        else selected.delete("none");
        selected.add(id);
      }
      for (const child of choices.children) child.setAttribute("aria-pressed",String(selected.has(child.dataset.answer)));
      next.disabled = selected.size === 0;
    });
    button.dataset.answer = id;
    choices.append(button);
  }
  advisor.append(choices);
  const controls = element("div","advisor-controls");
  const next = element("button","btn","다음");
  next.type = "button";
  next.disabled = !selected.size;
  if (question.multiple) {
    next.addEventListener("click",() => {
      const nextAnswers = Array.from(selected);
      if (nextAnswers.join() !== answers[step]?.join()) answers.length = step;
      answers[step++] = nextAnswers;
      if (beginner) step = 3;
      renderAdvisor();
      advisor.focus();
    });
  }
  if (step >= 0) {
    const back = element("button","btn","이전");
    back.type = "button";
    back.addEventListener("click",() => {
      step = beginner && step === 3 ? 0 : step - 1;
      if (step < 0) beginner = false;
      renderAdvisor();
      advisor.focus();
    });
    controls.append(back);
  }
  if (question.multiple) controls.append(next);
  advisor.append(controls);
}
function appendElevenLabsLink(card) {
  const affiliate = element("a","btn affiliate-link","ElevenLabs 시작하기 ↗");
  affiliate.href = "https://try.elevenlabs.io/1ab9ngpghf2i";
  affiliate.target = "_blank";
  affiliate.rel = "sponsored noopener";
  card.append(element("p","quiet","제휴 링크 · 이 링크로 결제하면 운영자가 수수료를 받을 수 있어요."),affiliate);
}
renderAdvisor();
window.addEventListener("ratesupdated",() => {
  if (step === questions.length && !excluded.size && !excludeDialog.open) renderAdvisor();
});
