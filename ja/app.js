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
const plans = [
  {id:"chatgpt",name:"ChatGPT",icon:"◉",bg:"#e8f7f2",fg:"#12755e"},
  {id:"gemini",name:"Gemini",icon:"✦",bg:"#eef0ff",fg:"#3a46ce"},
  {id:"claude",name:"Claude",icon:"✳",bg:"#f9eee5",fg:"#a34b23"},
  ...Object.entries(extraServices).map(([id,[name]]) => ({id,name,icon:name[0],bg:"#edf0ff",fg:"#3543bf"}))
].map(plan => ({...plan, price:0, enabled:false, currency:localCurrency}));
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
    ? "약 " + format(local,localCurrency) + " (" + original + ")"
    : format(amount,amount ? currency : localCurrency);
}
let calculated;
const popularPresets = new Map([
  ["work",[["chatgpt",2],["perplexity",1]]],
  ["developer",[["claude",1],["cursor",1]]],
  ["creator",[["chatgpt",2],["elevenlabs",1],["canva",1]]]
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
  get("monthlyUSD").textContent = localCurrency !== "USD" && monthly[localCurrency] !== null && monthly.USD !== null ? "약 " + format(monthly.USD, "USD") : "";
  get("annual").textContent = showAmounts(monthly, 12);
  get("count").textContent = active.length + "개";
  get("mobileMonthly").textContent = primary;
  get("mobileAnnual").textContent = primaryCurrency ? format(monthly[primaryCurrency] * 12,primaryCurrency) : "환산 대기 중";
  get("mobileCount").textContent = active.length === 1 ? "1개 구독" : active.length + "개 구독";
  get("presetReset").disabled = get("resetCalculator").hidden;
  for (const button of presetButtons) {
    const picks = popularPresets.get(button.dataset.preset);
    button.setAttribute("aria-pressed",String(active.length === picks.length &&
      picks.every(([id,index]) => active.some(plan => plan.id === id && plan.preset === String(index)))));
  }
  calculated = {monthly};
  for (const plan of plans) {
    const equivalent = get("eq-" + plan.id);
    if (!equivalent) continue;
    const other = plan.currency === localCurrency ? "USD" : localCurrency;
    const converted = convert(plan.price,plan.currency,other);
    equivalent.textContent = plan.price && other !== plan.currency && converted !== null ? "약 " + format(converted,other) : "";
  }
}

function element(tag, className, label) {
  const node = document.createElement(tag);
  node.className = className;
  if (label) node.textContent = label;
  return node;
}

function serviceLogo(id) {
  return (typeof embeddedLogos !== "undefined" && embeddedLogos[id]) || "./logos/" + id + ".png";
}

let currentGroup = "대화·검색";
function render() {
  get("rows").replaceChildren(...plans.filter(plan => serviceGroups[currentGroup].includes(plan.id)).map(plan => {
    const row = element("div", "row");
    const icon = element("span", "icon service-icon");
    const logo = document.createElement("img");
    logo.alt = "";
    logo.width = 25;
    logo.height = 25;
    logo.addEventListener("error", () => { icon.textContent = plan.icon; });
    logo.src = serviceLogo(plan.id);
    icon.append(logo);
    icon.style.background = plan.bg;
    icon.style.color = plan.fg;
    icon.setAttribute("aria-hidden", "true");
    const name = element("div", "name", plan.name);
    name.style.overflowWrap = "anywhere";
    const price = element("div", "money");
    const currency = document.createElement("select");
    currency.setAttribute("aria-label", plan.name + " 결제 통화");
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
    input.setAttribute("aria-label", plan.name + " 월 구독료");
    let picker;
    if (catalog[plan.id]?.length) {
      picker = element("select", "plan-pick");
      picker.id = "preset-" + plan.id;
      picker.setAttribute("aria-label", plan.name + " 플랜");
      picker.append(new Option("플랜 선택 / 직접 입력", ""));
      catalog[plan.id].forEach(([label, amount, code], index) => {
        picker.append(new Option(label + " · " + planPrice(amount,code), String(index)));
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
        Array.from(get("rows").querySelectorAll(".plan-pick")).find(item => item.getAttribute("aria-label") === plan.name + " 플랜")?.focus();
      });
      name.append(picker);
    }
    const source = element("a", "service-source", "공식 요금");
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
    toggle.setAttribute("aria-label", plan.name + " 합계에 포함");
    toggle.addEventListener("change", () => { plan.enabled = toggle.checked; update(); });
    row.append(icon, name, amount, toggle);
    return row;
  }));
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
    clearCalculatorPlans();
    applyPresetPlans(popularPresets.get(button.dataset.preset));
    render();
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
  return {title:"내 AI 구독료 · 플랜믹스", text:lines.join("\n"), url:location.protocol === "file:" ? "https://ai-plan-meter-kr.vcgrywnf6v.chatgpt.site/" : location.origin + location.pathname};
}
let shareImage = null;
async function makeShareCard() {
  const {monthly} = calculated;
  const active = plans.filter(plan => plan.enabled && plan.price > 0);
  const visible = active;
  const logos = await Promise.all(visible.map(async plan => {
    const image = new Image();
    image.src = serviceLogo(plan.id);
    try { await image.decode(); return image; } catch { return null; }
  }));
  const canvas = get("sharePreview");
  canvas.height = 470 + Math.ceil(visible.length / 2) * 54;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0,0,canvas.width,canvas.height);
  gradient.addColorStop(0,"#3036df");
  gradient.addColorStop(1,"#2820ac");
  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  const glow = ctx.createRadialGradient(970,5,0,970,5,500);
  glow.addColorStop(0,"#7774ff");
  glow.addColorStop(1,"#7774ff00");
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = "#ffffff19";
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
  line("플랜믹스  /  내 AI 구독료",28,63,52,896,"#cfceff");
  line("월 " + showAmounts(monthly),57,157,52,896,"#aef8dc");
  line("연 " + showAmounts(monthly,12),35,223);
  line("계산에 포함된 유료 구독 " + active.length + "개",25,290,52,896,"#e2d8ff");
  visible.forEach((plan,index) => {
    const label = catalog[plan.id]?.[plan.preset]?.[0];
    const x = 52 + index % 2 * 450;
    const y = 365 + Math.floor(index / 2) * 54;
    ctx.fillStyle = "#fff";
    ctx.fillRect(x,y-28,38,38);
    const logo = logos[index];
    if (logo) ctx.drawImage(logo,x+6,y-22,26,26);
    else line(plan.icon,20,y-2,x+8,22,"#3036df");
    line(plan.name,20,y-6,x+49,370);
    if (label) line(label,15,y+15,x+49,370,"#ddd8ff");
  });
  line(new URL(shareData().url).hostname,21,canvas.height-48,52,896,"#c6c7ff");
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
  for (const item of get("groupTabs").children) item.setAttribute("aria-pressed",String(item.textContent === group));
  render();
  get("rows").scrollTop = 0;
}
get("groupTabs").replaceChildren(...Object.keys(serviceGroups).map(group => {
  const button = element("button","group-button",group);
  button.type = "button";
  button.setAttribute("aria-pressed",String(group === currentGroup));
  button.addEventListener("click",() => selectGroup(group));
  return button;
}));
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
      picker.options[index+1].textContent = label + " · " + planPrice(amount,code);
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
