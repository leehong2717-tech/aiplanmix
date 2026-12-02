/* ============================================================
   사주 계산 엔진 (만세력) — lunar-javascript 기반 + KST 절입 보정
   ============================================================ */
(function (global) {
  'use strict';

  /* ---------- 기본 상수 ---------- */
  const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const STEM_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  const STEM_ELEM = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'];
  const STEM_YANG = [true, false, true, false, true, false, true, false, true, false];
  const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const BRANCH_KO = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  const BRANCH_ELEM = ['수', '토', '목', '목', '토', '화', '화', '토', '금', '금', '토', '수'];
  const BRANCH_YANG = [true, false, true, false, true, false, true, false, true, false, true, false];
  const ANIMALS = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  const ELEMENTS = ['목', '화', '토', '금', '수'];
  const ELEM_HANJA = { 목: '木', 화: '火', 토: '土', 금: '金', 수: '水' };
  const ELEM_COLOR = { 목: '#3f6b4f', 화: '#a8452f', 토: '#9a7736', 금: '#7c7a70', 수: '#33546e' };
  const ELEM_LIGHT = { 목: '#e8f0e6', 화: '#f7e6df', 토: '#f3ead6', 금: '#eeeeea', 수: '#e3ecf2' };
  const HIDDEN = {
    子: ['癸'], 丑: ['己', '癸', '辛'], 寅: ['甲', '丙', '戊'], 卯: ['乙'],
    辰: ['戊', '乙', '癸'], 巳: ['丙', '戊', '庚'], 午: ['丁', '己'], 未: ['己', '丁', '乙'],
    申: ['庚', '壬', '戊'], 酉: ['辛'], 戌: ['戊', '辛', '丁'], 亥: ['壬', '甲']
  };
  const SHISHEN = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
  const SHISHEN_HANJA = { 비견: '比肩', 겁재: '劫財', 식신: '食神', 상관: '傷官', 편재: '偏財', 정재: '正財', 편관: '偏官', 정관: '正官', 편인: '偏印', 정인: '正印' };
  const UNSUNG = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
  const UNSUNG_START = { 甲: '亥', 乙: '午', 丙: '寅', 丁: '酉', 戊: '寅', 己: '酉', 庚: '巳', 辛: '子', 壬: '申', 癸: '卯' };
  const NAYIN = {
    '甲子': '해중금', '乙丑': '해중금', '丙寅': '노중화', '丁卯': '노중화', '戊辰': '대림목', '己巳': '대림목',
    '庚午': '노방토', '辛未': '노방토', '壬申': '검봉금', '癸酉': '검봉금', '甲戌': '산두화', '乙亥': '산두화',
    '丙子': '간하수', '丁丑': '간하수', '戊寅': '성두토', '己卯': '성두토', '庚辰': '백랍금', '辛巳': '백랍금',
    '壬午': '양류목', '癸未': '양류목', '甲申': '천중수', '乙酉': '천중수', '丙戌': '옥상토', '丁亥': '옥상토',
    '戊子': '벽력화', '己丑': '벽력화', '庚寅': '송백목', '辛卯': '송백목', '壬辰': '장류수', '癸巳': '장류수',
    '甲午': '사중금', '乙未': '사중금', '丙申': '산하화', '丁酉': '산하화', '戊戌': '평지목', '己亥': '평지목',
    '庚子': '벽상토', '辛丑': '벽상토', '壬寅': '금박금', '癸卯': '금박금', '甲辰': '복등화', '乙巳': '복등화',
    '丙午': '천하수', '丁未': '천하수', '戊申': '대역토', '己酉': '대역토', '庚戌': '차천금', '辛亥': '차천금',
    '壬子': '상자목', '癸丑': '상자목', '甲寅': '대계수', '乙卯': '대계수', '丙辰': '사중토', '丁巳': '사중토',
    '戊午': '천상화', '己未': '천상화', '庚申': '석류목', '辛酉': '석류목', '壬戌': '대해수', '癸亥': '대해수'
  };

  /* ---------- 오행 관계 ---------- */
  const GEN = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };   // 내가 생하는
  const CTL = { 목: '토', 화: '금', 토: '수', 금: '목', 수: '화' };   // 내가 극하는
  const MOTHER = { 화: '목', 토: '화', 금: '토', 수: '금', 목: '수' }; // 나를 생하는
  const FOE = { 목: '금', 화: '수', 토: '목', 금: '화', 수: '토' };    // 나를 극하는

  const TERMS = ['小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至',
    '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', '冬至'];
  const TERM_KO = {
    小寒: '소한', 大寒: '대한', 立春: '입춘', 雨水: '우수', 惊蛰: '경칩', 春分: '춘분', 清明: '청명', 谷雨: '곡우',
    立夏: '입하', 小满: '소만', 芒种: '망종', 夏至: '하지', 小暑: '소서', 大暑: '대서', 立秋: '입추', 处暑: '처서',
    白露: '백로', 秋分: '추분', 寒露: '한로', 霜降: '상강', 立冬: '입동', 小雪: '소설', 大雪: '대설', 冬至: '동지'
  };
  // 12절(월주를 바꾸는 절) — 지지 index
  const JEOL = [
    { name: '立春', zhi: 2 }, { name: '惊蛰', zhi: 3 }, { name: '清明', zhi: 4 }, { name: '立夏', zhi: 5 },
    { name: '芒种', zhi: 6 }, { name: '小暑', zhi: 7 }, { name: '立秋', zhi: 8 }, { name: '白露', zhi: 9 },
    { name: '寒露', zhi: 10 }, { name: '立冬', zhi: 11 }, { name: '大雪', zhi: 0 }, { name: '小寒', zhi: 1 }
  ];

  /* ---------- 유틸 ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
  function addHours(y, m, d, h, mi, s, add) {
    let mm = mi + add * 60, hh = h + Math.floor(mm / 60), ss = s;
    mi = ((mm % 60) + 60) % 60;
    while (hh >= 24) { hh -= 24; d += 1; if (d > daysInMonth(y, m)) { d = 1; m += 1; if (m > 12) { m = 1; y += 1; } } }
    return { y: y, m: m, d: d, h: hh, mi: mi, s: ss };
  }
  function cmp(a, b) {
    if (a.y !== b.y) return a.y - b.y; if (a.m !== b.m) return a.m - b.m;
    if (a.d !== b.d) return a.d - b.d; if (a.h !== b.h) return a.h - b.h; return a.mi - b.mi;
  }
  function fmtDT(o, withTime) {
    const w = ['일', '월', '화', '수', '목', '금', '토'][new Date(o.y, o.m - 1, o.d).getDay()];
    return o.y + '년 ' + o.m + '월 ' + o.d + '일(' + w + ')' + (withTime ? ' ' + pad(o.h) + ':' + pad(o.mi) : '');
  }
  function fmtDate(o) { return o.y + '.' + pad(o.m) + '.' + pad(o.d); }

  function stemIndex(ch) { return STEMS.indexOf(ch); }
  function branchIndex(ch) { return BRANCHES.indexOf(ch); }
  function elemOfStem(ch) { return STEM_ELEM[stemIndex(ch)]; }
  function elemOfBranch(ch) { return BRANCH_ELEM[branchIndex(ch)]; }

  /* 십성: 일간(dayStem) 기준 대상 천간 */
  function sipsin(dayStem, target) {
    const de = elemOfStem(dayStem), te = elemOfStem(target);
    const dy = STEM_YANG[stemIndex(dayStem)], ty = STEM_YANG[stemIndex(target)];
    const same = (dy === ty);
    if (de === te) return same ? '비견' : '겁재';
    if (GEN[de] === te) return same ? '식신' : '상관';
    if (CTL[de] === te) return same ? '편재' : '정재';
    if (FOE[de] === te) return same ? '편관' : '정관';
    if (MOTHER[de] === te) return same ? '편인' : '정인';
    return '';
  }
  function sipsinGroup(ss) {
    if (ss === '비견' || ss === '겁재') return '비겁';
    if (ss === '식신' || ss === '상관') return '식상';
    if (ss === '편재' || ss === '정재') return '재성';
    if (ss === '편관' || ss === '정관') return '관성';
    return '인성';
  }
  function unsungOf(dayStem, branch) {
    const start = UNSUNG_START[dayStem];
    const si = branchIndex(start), bi = branchIndex(branch);
    const dir = STEM_YANG[stemIndex(dayStem)] ? 1 : -1;
    let k = ((bi - si) * dir) % 12; if (k < 0) k += 12;
    return UNSUNG[k];
  }
  function xunkong(dayGan, dayZhi) {
    // 순공 계산: 60갑자 순에서 일주가 속한 순의 공망 2지지
    const gi = STEMS.indexOf(dayGan), zi = BRANCHES.indexOf(dayZhi);
    let idx = -1;
    for (let i = 0; i < 60; i++) { if (i % 10 === gi && i % 12 === zi) { idx = i; break; } }
    if (idx < 0) return [];
    const start = idx - (idx % 10);
    const used = [];
    for (let i = start; i < start + 10; i++) used.push(i % 12);
    const out = [];
    for (let b = 0; b < 12; b++) if (used.indexOf(b) < 0) out.push(BRANCHES[b]);
    return out;
  }

  /* ---------- 절기 (KST 보정) ----------
     lunar-javascript 의 절기 시각은 동경 120도(UTC+8) 기준이므로
     한국 표준시(UTC+9)로 +1시간 보정한다. */
  const JQ_CACHE = {};
  function jieqiYear(year) {
    if (JQ_CACHE[year]) return JQ_CACHE[year];
    const list = [];
    [year - 1, year, year + 1].forEach(function (yy) {
      const table = Solar.fromYmd(yy, 7, 1).getLunar().getJieQiTable();
      Object.keys(table).forEach(function (k) {
        if (TERMS.indexOf(k) < 0) return;
        const s = table[k];
        let o = addHours(s.getYear(), s.getMonth(), s.getDay(), s.getHour(), s.getMinute(), s.getSecond(), 1);
        // KASI 월력요항처럼 분 단위로 반올림(초 30 이상 올림)
        if (s.getSecond() >= 30) o = addHours(o.y, o.m, o.d, o.h, o.mi + 1, 0, 0);
        o.name = k;
        list.push(o);
      });
    });
    list.sort(cmp);
    JQ_CACHE[year] = list;
    return list;
  }
  function findJieqi(year, name, nearY) {
    const list = jieqiYear(nearY || year);
    let best = null;
    list.forEach(function (o) {
      if (o.name !== name) return;
      if (!best || Math.abs(o.y - year) < Math.abs(best.y - year)) best = o;
    });
    return best;
  }
  function prevTerm(birth) {
    const list = jieqiYear(birth.y);
    let found = null;
    list.forEach(function (o) { if (cmp(o, birth) <= 0 && (!found || cmp(o, found) > 0)) found = o; });
    return found;
  }
  function nextTerm(birth) {
    const list = jieqiYear(birth.y);
    let found = null;
    list.forEach(function (o) { if (cmp(o, birth) > 0 && (!found || cmp(o, found) < 0)) found = o; });
    return found;
  }
  function prevJeol(birth) {
    const list = jieqiYear(birth.y);
    let found = null;
    const names = JEOL.map(function (j) { return j.name; });
    list.forEach(function (o) { if (names.indexOf(o.name) >= 0 && cmp(o, birth) <= 0 && (!found || cmp(o, found) > 0)) found = o; });
    return found;
  }
  function nextJeol(birth) {
    const list = jieqiYear(birth.y);
    let found = null;
    const names = JEOL.map(function (j) { return j.name; });
    list.forEach(function (o) { if (names.indexOf(o.name) >= 0 && cmp(o, birth) > 0 && (!found || cmp(o, found) < 0)) found = o; });
    return found;
  }

  /* ---------- 사주 산출 ---------- */
  function computePillars(input) {
    // input: {calendar:'solar'|'lunar', leap, y,m,d, hour, minute, unknownTime, sect, gender}
    const KL = global.KoreanLunar;
    let solarY, solarM, solarD;
    let lunarInfo = null;
    if (input.calendar === 'lunar') {
      const s = KL.lunarToSolar(input.y, input.m, input.d, !!input.leap);
      solarY = s.y; solarM = s.m; solarD = s.d;
      lunarInfo = { y: input.y, m: input.m, d: input.d, leap: !!input.leap };
    } else {
      solarY = input.y; solarM = input.m; solarD = input.d;
      lunarInfo = KL.solarToLunar(solarY, solarM, solarD);
    }
    const birth = { y: solarY, m: solarM, d: solarD, h: input.unknownTime ? 12 : input.hour, mi: input.unknownTime ? 0 : input.minute };
    // 일주: 한국 음양력 데이터의 절대일수에서 산출 (23시 이후는 야자시/조자시 선택)
    const dAbs = KL.dayGanZhi(birth.y, birth.m, birth.d);
    const shift = (!input.unknownTime && input.hour >= 23 && input.sect !== 2) ? 1 : 0;
    const dGan = STEMS[(dAbs.ganIndex + shift) % 10];
    const dZhi = BRANCHES[(dAbs.zhiIndex + shift) % 12];
    const dayGZ = dGan + dZhi;

    // 연주 (입춘 기준, KST 보정)
    const ipchun = findJieqi(birth.y, '立春', birth.y);
    const sajuYear = cmp(birth, ipchun) >= 0 ? birth.y : birth.y - 1;
    const yGanIdx = ((sajuYear - 4) % 10 + 10) % 10;
    const yZhiIdx = ((sajuYear - 4) % 12 + 12) % 12;

    // 월주 (12절 기준)
    const all = jieqiYear(birth.y);
    let lastJeol = null;
    all.forEach(function (o) {
      const j = JEOL.filter(function (x) { return x.name === o.name; })[0];
      if (j && cmp(o, birth) <= 0 && (!lastJeol || cmp(o, lastJeol) > 0)) lastJeol = Object.assign({}, o, { zhi: j.zhi });
    });
    const mZhiIdx = lastJeol ? lastJeol.zhi : 0;
    // 오호둔법: 년간에 따라 인월 천간 결정
    const inGan = [2, 4, 6, 8, 0][yGanIdx % 5]; // 甲己丙, 乙庚戊, 丙辛庚, 丁壬壬, 戊癸甲
    const mGanIdx = (inGan + ((mZhiIdx - 2) % 12 + 12) % 12) % 10;

    // 일주·시주
    let tGan = null, tZhi = null;
    if (!input.unknownTime) {
      const hour = input.hour;
      let bi;
      if (hour >= 23) bi = 0; else bi = Math.floor((hour + 1) / 2) % 12;
      tZhi = BRANCHES[bi];
      const base = (STEMS.indexOf(dGan) % 5) * 2;
      tGan = STEMS[(base + bi) % 10];
    }

    function makePillar(gan, zhi, label) {
      if (!gan || !zhi) return null;
      const hidden = HIDDEN[zhi].map(function (h) {
        return { stem: h, elem: elemOfStem(h), sipsin: sipsin(dGan, h) };
      });
      return {
        label: label, gan: gan, zhi: zhi,
        ganKo: STEM_KO[stemIndex(gan)], zhiKo: BRANCH_KO[branchIndex(zhi)],
        ganElem: elemOfStem(gan), zhiElem: elemOfBranch(zhi),
        ganYang: STEM_YANG[stemIndex(gan)], zhiYang: BRANCH_YANG[branchIndex(zhi)],
        ganSipsin: (gan === dGan && label === '일') ? '일간' : sipsin(dGan, gan),
        zhiSipsin: sipsin(dGan, hidden[0].stem),
        hidden: hidden,
        unsung: unsungOf(dGan, zhi),
        nayin: NAYIN[gan + zhi] || '',
        text: gan + zhi, textKo: STEM_KO[stemIndex(gan)] + BRANCH_KO[branchIndex(zhi)]
      };
    }
    const pillars = {
      year: makePillar(STEMS[yGanIdx], BRANCHES[yZhiIdx], '년'),
      month: makePillar(STEMS[mGanIdx], BRANCHES[mZhiIdx], '월'),
      day: makePillar(dGan, dZhi, '일'),
      hour: tGan ? makePillar(tGan, tZhi, '시') : null
    };

    const prev = prevJeol(birth), next = nextJeol(birth);
    return {
      solar: { y: birth.y, m: birth.m, d: birth.d, h: birth.h, mi: birth.mi },
      lunar: lunarInfo,
      unknownTime: !!input.unknownTime,
      sect: input.sect === 2 ? 2 : 1,
      sajuYear: sajuYear,
      pillars: pillars,
      prevTerm: prev ? { name: TERM_KO[prev.name], hanja: prev.name, time: prev } : null,
      nextTerm: next ? { name: TERM_KO[next.name], hanja: next.name, time: next } : null,
      ipchun: ipchun,
      xunkong: xunkong(dGan, dZhi)
    };
  }

  /* ---------- 신살 ---------- */
  const SAMHAP = { 寅: '화', 午: '화', 戌: '화', 申: '수', 子: '수', 辰: '수', 巳: '금', 酉: '금', 丑: '금', 亥: '목', 卯: '목', 未: '목' };
  const DOHWA = { 화: '卯', 수: '酉', 금: '午', 목: '子' };
  const YEOKMA = { 화: '申', 수: '寅', 금: '亥', 목: '巳' };
  const HWAGAE = { 화: '戌', 수: '辰', 금: '丑', 목: '未' };
  const CHEONEUL = { 甲: ['丑', '未'], 乙: ['子', '申'], 丙: ['亥', '酉'], 丁: ['亥', '酉'], 戊: ['丑', '未'], 己: ['子', '申'], 庚: ['丑', '未'], 辛: ['寅', '午'], 壬: ['卯', '巳'], 癸: ['卯', '巳'] };
  const MUNCHANG = { 甲: '巳', 乙: '午', 丙: '申', 丁: '酉', 戊: '申', 己: '酉', 庚: '亥', 辛: '子', 壬: '寅', 癸: '卯' };
  const HONGYEOM = { 甲: '午', 乙: '午', 丙: '寅', 丁: '未', 戊: '辰', 己: '辰', 庚: '戌', 辛: '酉', 壬: '子', 癸: '申' };
  const GOES = { 寅: '巳', 卯: '巳', 辰: '巳', 巳: '申', 午: '申', 未: '申', 申: '亥', 酉: '亥', 戌: '亥', 亥: '寅', 子: '寅', 丑: '寅' };
  const GWASUK = { 寅: '丑', 卯: '丑', 辰: '丑', 巳: '辰', 午: '辰', 未: '辰', 申: '未', 酉: '未', 戌: '未', 亥: '戌', 子: '戌', 丑: '戌' };
  const YANGIN = { 甲: '卯', 丙: '午', 戊: '午', 庚: '酉', 壬: '子' };
  const GWIMUN = { 子: '酉', 丑: '午', 寅: '未', 卯: '申', 辰: '亥', 巳: '戌', 午: '亥', 未: '戌', 申: '巳', 酉: '辰', 戌: '巳', 亥: '辰' };

  function sinsalOf(model) {
    const P = model.pillars;
    const list = [];
    const all = [P.year, P.month, P.day].concat(P.hour ? [P.hour] : []);
    function positionsOf(branch) {
      return all.filter(function (p) { return p.zhi === branch; }).map(function (p) { return p.label; });
    }
    function add(name, branch, basis, desc) {
      const pos = positionsOf(branch);
      if (pos.length) list.push({ name: name, branch: branch, positions: pos, basis: basis, desc: desc });
    }
    const refs = [
      { zhi: P.year.zhi, label: '년지' },
      { zhi: P.day.zhi, label: '일지' }
    ];
    refs.forEach(function (r) {
      const g = SAMHAP[r.zhi];
      add('도화', DOHWA[g], r.label, '사람을 끄는 매력과 인연의 별');
      add('역마', YEOKMA[g], r.label, '이동·변화·해외의 별');
      add('화개', HWAGAE[g], r.label, '예술·종교·학문의 별');
    });
    const de = CHEONEUL[P.day.gan] || [];
    de.forEach(function (b) { add('천을귀인', b, '일간', '어려울 때 돕는 사람이 나타나는 귀인의 별'); });
    add('문창귀인', MUNCHANG[P.day.gan], '일간', '학문·문서·표현에 재능을 주는 별');
    add('홍염', HONGYEOM[P.day.gan], '일간', '분위기와 색기를 더하는 별');
    if (YANGIN[P.day.gan]) add('양인', YANGIN[P.day.gan], '일간', '강한 추진력과 승부기질의 별');
    add('고신', GOES[P.year.zhi], '년지', '혼자만의 시간이 필요한 별');
    add('과숙', GWASUK[P.year.zhi], '년지', '관계의 거리를 두는 별');
    const GWP = [[P.year.zhi, '년지'], [P.day.zhi, '일지']];
    GWP.forEach(function (gp) {
      if (GWIMUN[gp[0]]) add('귀문관살', GWIMUN[gp[0]], gp[1], '직관과 예민함이 강한 별');
    });
    // 공망
    model.xunkong.forEach(function (b) {
      const pos = positionsOf(b);
      if (pos.length) list.push({ name: '공망', branch: b, positions: pos, basis: '일주', desc: '채워지지 않는 허(虛)의 자리' });
    });
    // 중복 제거(이름+지지)
    const seen = {};
    return list.filter(function (s) {
      const k = s.name + s.branch;
      if (seen[k]) { seen[k].positions = Array.from(new Set(seen[k].positions.concat(s.positions))); return false; }
      seen[k] = s; return true;
    });
  }

  /* ---------- 오행 분포 ---------- */
  function elementStats(model) {
    const P = model.pillars;
    const ps = [P.year, P.month, P.day].concat(P.hour ? [P.hour] : []);
    const cnt = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
    const weighted = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
    ps.forEach(function (p) {
      cnt[p.ganElem] += 1; cnt[p.zhiElem] += 1;
      weighted[p.ganElem] += 1.0; weighted[p.zhiElem] += 1.2;
      p.hidden.forEach(function (h, i) { weighted[h.elem] += (i === 0 ? 0.7 : i === 1 ? 0.35 : 0.2); });
    });
    const total = Object.keys(cnt).reduce(function (a, k) { return a + cnt[k]; }, 0);
    const wtotal = Object.keys(weighted).reduce(function (a, k) { return a + weighted[k]; }, 0);
    const pct = {}; const wpct = {};
    ELEMENTS.forEach(function (e) { pct[e] = Math.round(cnt[e] / total * 1000) / 10; wpct[e] = Math.round(weighted[e] / wtotal * 1000) / 10; });
    const missing = ELEMENTS.filter(function (e) { return cnt[e] === 0; });
    const sorted = ELEMENTS.slice().sort(function (a, b) { return weighted[b] - weighted[a]; });
    return { count: cnt, pct: pct, weighted: weighted, wpct: wpct, total: total, missing: missing, strongest: sorted[0], weakest: sorted[4], sorted: sorted };
  }

  /* ---------- 신강·신약 / 격국 / 용신 ---------- */
  function strength(model, stats) {
    const P = model.pillars;
    const day = P.day.gan;
    const de = elemOfStem(day);
    const score = { total: 0, detail: [] };
    function rel(e) {
      if (e === de) return '비겁';
      if (GEN[de] === e) return '식상';
      if (CTL[de] === e) return '재성';
      if (FOE[de] === e) return '관성';
      return '인성';
    }
    const W = {
      monthZhi: { 비겁: 3.0, 인성: 2.5, 식상: -1.2, 재성: -2.0, 관성: -2.2 },
      dayZhi: { 비겁: 2.0, 인성: 1.6, 식상: -0.8, 재성: -1.4, 관성: -1.6 },
      otherZhi: { 비겁: 1.0, 인성: 0.8, 식상: -0.4, 재성: -0.7, 관성: -0.8 },
      gan: { 비겁: 1.2, 인성: 1.0, 식상: -0.5, 재성: -0.8, 관성: -0.9 }
    };
    score.total += W.monthZhi[rel(P.month.zhiElem)];
    score.detail.push({ what: '월령', rel: rel(P.month.zhiElem), v: W.monthZhi[rel(P.month.zhiElem)] });
    score.total += W.dayZhi[rel(P.day.zhiElem)];
    score.detail.push({ what: '일지', rel: rel(P.day.zhiElem), v: W.dayZhi[rel(P.day.zhiElem)] });
    [P.year, P.hour].forEach(function (p) {
      if (!p) return;
      score.total += W.otherZhi[rel(p.zhiElem)];
      score.total += W.gan[rel(p.ganElem)];
    });
    score.total += W.gan[rel(P.month.ganElem)];
    // 통근
    let roots = 0;
    [P.year, P.month, P.day, P.hour].forEach(function (p) {
      if (!p) return;
      p.hidden.forEach(function (h) { if (h.elem === de) roots += 1; });
    });
    score.total += roots * 0.7;
    score.roots = roots;
    let label = '중화';
    if (score.total >= 3.2) label = '신강';
    else if (score.total <= -2.2) label = '신약';
    if (score.total >= 6.0) label = '태강';
    if (score.total <= -5.0) label = '태약';
    return { score: Math.round(score.total * 10) / 10, label: label, detail: score.detail, roots: roots, dayElem: de };
  }

  function gyeok(model) {
    const P = model.pillars;
    const mainHidden = P.month.hidden[0].stem;
    const name = sipsin(P.day.gan, mainHidden) + '격';
    // 투출 여부
    const stems = [P.year.gan, P.month.gan].concat(P.hour ? [P.hour.gan] : []);
    const exposed = stems.some(function (s) { return s === mainHidden; });
    return { name: name, sipsin: sipsin(P.day.gan, mainHidden), hidden: mainHidden, exposed: exposed, monthZhi: P.month.zhi };
  }

  function yongshin(model, stats, st) {
    const de = elemOfStem(model.pillars.day.gan);
    const monthZhi = model.pillars.month.zhi;
    const season = ['寅', '卯', '辰'].indexOf(monthZhi) >= 0 ? '봄' : ['巳', '午', '未'].indexOf(monthZhi) >= 0 ? '여름' : ['申', '酉', '戌'].indexOf(monthZhi) >= 0 ? '가을' : '겨울';
    let candidates = [];
    if (st.label === '신강' || st.label === '태강') {
      candidates = [CTL[de], GEN[de], FOE[de]]; // 재성, 식상, 관성
    } else if (st.label === '신약' || st.label === '태약') {
      candidates = [MOTHER[de], de]; // 인성, 비겁
    } else {
      // 중화: 부족한 오행과 조후를 함께 고려
      candidates = ELEMENTS.slice().sort(function (a, b) { return stats.wpct[a] - stats.wpct[b]; }).slice(0, 3);
    }
    // 조후 가중치
    const johu = (season === '겨울') ? '화' : (season === '여름') ? '수' : (season === '봄') ? '금' : '화';
    const scored = candidates.map(function (e) {
      let s = (100 - stats.wpct[e]) / 10;
      if (e === johu) s += 3.0;
      if (stats.count[e] === 0) s += 1.0;
      return { e: e, s: s };
    });
    scored.sort(function (a, b) { return b.s - a.s; });
    const yong = scored[0].e;
    const strong = (st.label === '신강' || st.label === '태강');
    const weak = (st.label === '신약' || st.label === '태약');
    let hee, gi, gu;
    if (strong) {
      // 신강: 식상·재성·관성 중 용신을 돕는 오행을 희신으로
      const useful = [GEN[de], CTL[de], FOE[de]];
      hee = useful.filter(function (e) { return e !== yong && GEN[e] === yong; })[0] ||
            useful.filter(function (e) { return e !== yong; })[0] || GEN[yong];
      const inSeong = MOTHER[de], biGyeop = de;
      gi = (stats.wpct[inSeong] >= stats.wpct[biGyeop]) ? inSeong : biGyeop;
      gu = (gi === inSeong) ? biGyeop : inSeong;
    } else if (weak) {
      const support = [MOTHER[de], de];
      hee = (yong === MOTHER[de]) ? de : MOTHER[de];
      const giCands = [FOE[de], CTL[de], GEN[de]].sort(function (a, b) { return stats.wpct[b] - stats.wpct[a]; });
      gi = giCands[0];
      gu = MOTHER[gi];
    } else {
      hee = (MOTHER[yong] === yong) ? GEN[yong] : MOTHER[yong];
      gi = FOE[yong];
      gu = MOTHER[gi];
    }
    if (hee === yong) hee = GEN[yong];
    if (gi === yong) gi = FOE[yong];
    if (gu === yong || gu === hee) gu = MOTHER[gi] === yong ? null : MOTHER[gi];
    const relYong = (function () { const de2 = de; if (yong === de2) return '비겁'; if (GEN[de2] === yong) return '식상'; if (CTL[de2] === yong) return '재성'; if (FOE[de2] === yong) return '관성'; return '인성'; })();
    return { yong: yong, hee: hee, gi: gi, gu: gu, season: season, johu: johu, relYong: relYong };
  }

  /* ---------- 대운 ---------- */
  function ganzhiIndex(gan, zhi) {
    const gi = STEMS.indexOf(gan), zi = BRANCHES.indexOf(zhi);
    for (let i = 0; i < 60; i++) if (i % 10 === gi && i % 12 === zi) return i;
    return 0;
  }
  function daewoon(model) {
    const P = model.pillars;
    const birth = { y: model.solar.y, m: model.solar.m, d: model.solar.d, h: model.unknownTime ? 12 : model.solar.h, mi: model.unknownTime ? 0 : model.solar.mi };
    const yangYear = STEM_YANG[stemIndex(P.year.gan)];
    const male = model.gender === 'M';
    const forward = (yangYear && male) || (!yangYear && !male);
    const target = forward ? nextJeol(birth) : prevJeol(birth);
    // 절입까지의 일수(소수) → 3일=1년
    let days = 0;
    if (target) {
      const t = target, b = birth;
      const d1 = Date.UTC(t.y, t.m - 1, t.d, t.h, t.mi);
      const d2 = Date.UTC(b.y, b.m - 1, b.d, b.h, b.mi);
      days = Math.abs(d1 - d2) / 86400000;
    }
    const totalMonths = days / 3 * 12;
    const years = Math.floor(totalMonths / 12);
    const months = Math.floor(totalMonths % 12);
    const dd = Math.round((totalMonths % 1) * 30);
    const startAge = years; // 만 나이
    const daewoonSu = years + (months > 0 || dd > 0 ? 1 : 0);
    const startDate = addMonths(model.solar.y, model.solar.m, model.solar.d, years * 12 + months);
    const startYear = startDate.y;
    const mIdx = ganzhiIndex(P.month.gan, P.month.zhi);
    const rows = [];
    for (let i = 1; i <= 9; i++) {
      const idx = ((mIdx + (forward ? i : -i)) % 60 + 60) % 60;
      const gan = STEMS[idx % 10], zhi = BRANCHES[idx % 12];
      const pm = yearPillarModel(startYear + (i - 1) * 10, gan, zhi, model, model.strength, model.yongshin);
      rows.push({
        index: i, gan: gan, zhi: zhi, text: gan + zhi, textKo: STEM_KO[stemIndex(gan)] + BRANCH_KO[branchIndex(zhi)],
        ganSipsin: sipsin(P.day.gan, gan),
        zhiSipsin: sipsin(P.day.gan, HIDDEN[zhi][0]),
        startAge: startAge + (i - 1) * 10,
        endAge: startAge + i * 10 - 1,
        startYear: startYear + (i - 1) * 10,
        endYear: startYear + i * 10 - 1,
        unsung: unsungOf(P.day.gan, zhi),
        score: pm.score, band: pm.band, rels: pm.rels
      });
    }
    return {
      years: years, months: months, days: dd,
      startDate: startDate,
      daewoonSu: daewoonSu,
      rows: rows,
      forward: forward
    };
  }
  function addMonths(y, m, d, add) {
    let tm = m + add, ty = y + Math.floor((tm - 1) / 12);
    tm = ((tm - 1) % 12 + 12) % 12 + 1;
    const dim = daysInMonth(ty, tm);
    return { y: ty, m: tm, d: Math.min(d, dim) };
  }

  /* ---------- 세운(2027) 및 월운 ---------- */
  const HAP_GAN = [['甲', '己'], ['乙', '庚'], ['丙', '辛'], ['丁', '壬'], ['戊', '癸']];
  const CHUNG_GAN = [['甲', '庚'], ['乙', '辛'], ['丙', '壬'], ['丁', '癸']];
  const HAP_ZHI = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
  const CHUNG_ZHI = { 子: '午', 午: '子', 丑: '未', 未: '丑', 寅: '申', 申: '寅', 卯: '酉', 酉: '卯', 辰: '戌', 戌: '辰', 巳: '亥', 亥: '巳' };
  const HAE_ZHI = { 子: '未', 未: '子', 丑: '午', 午: '丑', 寅: '巳', 巳: '寅', 卯: '辰', 辰: '卯', 申: '亥', 亥: '申', 酉: '戌', 戌: '酉' };
  const PA_ZHI = { 子: '酉', 酉: '子', 丑: '辰', 辰: '丑', 寅: '亥', 亥: '寅', 卯: '午', 午: '卯', 巳: '申', 申: '巳', 未: '戌', 戌: '未' };
  const HYEONG = [['寅', '巳', '申'], ['丑', '戌', '未'], ['子', '卯'], ['辰'], ['午'], ['酉'], ['亥']];

  function relationsWith(targetGan, targetZhi, model) {
    const P = model.pillars;
    const ps = [P.year, P.month, P.day].concat(P.hour ? [P.hour] : []);
    const rels = [];
    ps.forEach(function (p) {
      // 천간합
      HAP_GAN.forEach(function (h) {
        if ((targetGan === h[0] && p.gan === h[1]) || (targetGan === h[1] && p.gan === h[0])) {
          rels.push({ type: '천간합', with: p.label + '간 ' + p.gan, good: true, note: p.gan + targetGan + ' 합' });
        }
      });
      CHUNG_GAN.forEach(function (h) {
        if ((targetGan === h[0] && p.gan === h[1]) || (targetGan === h[1] && p.gan === h[0])) {
          rels.push({ type: '천간충', with: p.label + '간 ' + p.gan, good: false, note: p.gan + targetGan + ' 충' });
        }
      });
      if (HAP_ZHI[p.zhi] === targetZhi) rels.push({ type: '지지육합', with: p.label + '지 ' + p.zhi, good: true, note: p.zhi + targetZhi + ' 합' });
      if (CHUNG_ZHI[p.zhi] === targetZhi) rels.push({ type: '지지충', with: p.label + '지 ' + p.zhi, good: false, note: p.zhi + targetZhi + ' 충' });
      if (HAE_ZHI[p.zhi] === targetZhi) rels.push({ type: '지지해', with: p.label + '지 ' + p.zhi, good: false, note: p.zhi + targetZhi + ' 해' });
      if (PA_ZHI[p.zhi] === targetZhi) rels.push({ type: '지지파', with: p.label + '지 ' + p.zhi, good: false, note: p.zhi + targetZhi + ' 파' });
      HYEONG.forEach(function (h) {
        if (h.length >= 3 && h.indexOf(p.zhi) >= 0 && h.indexOf(targetZhi) >= 0 && p.zhi !== targetZhi) {
          rels.push({ type: '지지형', with: p.label + '지 ' + p.zhi, good: false, note: p.zhi + targetZhi + ' 형' });
        }
        if (h.length === 1 && h[0] === p.zhi && p.zhi === targetZhi) rels.push({ type: '자형', with: p.label + '지 ' + p.zhi, good: false, note: p.zhi + targetZhi + ' 자형' });
        if (h.length === 2 && h.indexOf(p.zhi) >= 0 && h.indexOf(targetZhi) >= 0 && p.zhi !== targetZhi) rels.push({ type: '지지형', with: p.label + '지 ' + p.zhi, good: false, note: p.zhi + targetZhi + ' 형' });
      });
      // 삼합 (target + natal 2지지)
    });
    // 삼합 검사
    const SAMHAP_GROUPS = [['申', '子', '辰', '수'], ['亥', '卯', '未', '목'], ['寅', '午', '戌', '화'], ['巳', '酉', '丑', '금']];
    SAMHAP_GROUPS.forEach(function (g) {
      if (g.indexOf(targetZhi) < 0) return;
      const others = g.slice(0, 3).filter(function (x) { return x !== targetZhi; });
      const hits = ps.filter(function (p) { return others.indexOf(p.zhi) >= 0; });
      if (hits.length >= 1 && ps.some(function (p) { return others.indexOf(p.zhi) >= 0 && p.zhi !== hits[0].zhi; })) {
        rels.push({ type: '삼합', with: '원국', good: true, note: '삼합(' + g[3] + ') 형성' });
      } else if (hits.length >= 1) {
        rels.push({ type: '반합', with: hits[0].label + '지 ' + hits[0].zhi, good: true, note: '반합' });
      }
    });
    const seen = {};
    return rels.filter(function (r) { const k = r.type + r.note; if (seen[k]) return false; seen[k] = 1; return true; });
  }

  function seun(year, model, st, ys) {
    const yGanIdx = ((year - 4) % 10 + 10) % 10;
    const yZhiIdx = ((year - 4) % 12 + 12) % 12;
    const gan = STEMS[yGanIdx], zhi = BRANCHES[yZhiIdx];
    return yearPillarModel(year, gan, zhi, model, st, ys);
  }

  function yearPillarModel(year, gan, zhi, model, st, ys) {
    const ss = sipsin(model.pillars.day.gan, gan);
    const zss = sipsin(model.pillars.day.gan, HIDDEN[zhi][0]);
    const rels = relationsWith(gan, zhi, model);
    const eGan = elemOfStem(gan), eZhi = elemOfBranch(zhi);
    let score = 58;
    [eGan, eZhi].forEach(function (e) {
      if (e === ys.yong) score += 13; else if (e === ys.hee) score += 7;
      else if (e === ys.gi) score -= 8; else if (e === ys.gu) score -= 4;
    });
    rels.forEach(function (r) {
      if (r.type === '천간합' || r.type === '지지육합') score += 5;
      if (r.type === '지지충' || r.type === '천간충') score -= 6;
      if (r.type === '지지형' || r.type === '자형') score -= 4;
      if (r.type === '지지해' || r.type === '지지파') score -= 3;
      if (r.type === '삼합') score += 6;
      if (r.type === '반합') score += 2;
    });
    if (ss === '정관' || ss === '정재' || ss === '정인' || ss === '식신') score += 3;
    if (ss === '편관' || ss === '상관' || ss === '겁재') score -= 2;
    score = Math.max(5, Math.min(95, Math.round(score)));
    return {
      year: year, gan: gan, zhi: zhi, text: gan + zhi, textKo: STEM_KO[stemIndex(gan)] + BRANCH_KO[branchIndex(zhi)],
      ganSipsin: ss, zhiSipsin: zss, rels: rels, score: score,
      band: score >= 72 ? '대길' : score >= 58 ? '길' : score >= 45 ? '무난' : score >= 35 ? '주의' : '신중',
      ganElem: eGan, zhiElem: eZhi
    };
  }

  function monthly2027(model, st, ys) {
    const year = 2027;
    // 2027년 12절 시각(KST) 및 월건
    const list = jieqiYear(year);
    const jeolList = [];
    list.forEach(function (o) {
      const j = JEOL.filter(function (x) { return x.name === o.name; })[0];
      if (j && o.y === year) jeolList.push({ name: o.name, ko: TERM_KO[o.name], zhi: j.zhi, time: o });
    });
    // 입춘 이전(1월)은 2026년 辛丑월
    const before = [];
    list.forEach(function (o) {
      if (o.name === '小寒' && o.y === year) before.push(o);
    });
    const rows = [];
    // 1월: 소한 이후 辛丑, 소한 전은 庚子
    const jan = before[0] || null;
    // 2027년 월건: 정미년 → 임인월부터
    const inGan = [2, 4, 6, 8, 0][3 % 5]; // 丁 → 壬寅
    function monthGZ(zhiIdx, sajuYearGanIdx) {
      const ig = [2, 4, 6, 8, 0][sajuYearGanIdx % 5];
      const gi = (ig + ((zhiIdx - 2) % 12 + 12) % 12) % 10;
      return STEMS[gi] + BRANCHES[zhiIdx];
    }
    const y2027GanIdx = ((2027 - 4) % 10 + 10) % 10;
    const y2026GanIdx = ((2026 - 4) % 10 + 10) % 10;
    // 월별 대표 월건 (달력월 기준 대부분을 차지하는 절)
    const monthDefs = [
      { m: 1, zhi: 1, y: 2026, note: jan ? '1월 5일 ' + pad(jan.h) + ':' + pad(jan.mi) + ' 소한부터 辛丑월' : '辛丑월', start: jan },
      { m: 2, zhi: 2, y: 2027, note: '' },
      { m: 3, zhi: 3, y: 2027, note: '' }, { m: 4, zhi: 4, y: 2027, note: '' },
      { m: 5, zhi: 5, y: 2027, note: '' }, { m: 6, zhi: 6, y: 2027, note: '' },
      { m: 7, zhi: 7, y: 2027, note: '' }, { m: 8, zhi: 8, y: 2027, note: '' },
      { m: 9, zhi: 9, y: 2027, note: '' }, { m: 10, zhi: 10, y: 2027, note: '' },
      { m: 11, zhi: 11, y: 2027, note: '' }, { m: 12, zhi: 0, y: 2027, note: '' }
    ];
    const jeolByZhi = {};
    jeolList.forEach(function (j) { jeolByZhi[j.zhi] = j; });
    monthDefs.forEach(function (d) {
      const gz = d.m === 1 ? monthGZ(1, y2026GanIdx) : monthGZ(d.zhi, y2027GanIdx);
      const gan = gz[0], zhi = gz[1];
      const pm = yearPillarModel(2027, gan, zhi, model, st, ys);
      pm.month = d.m;
      pm.jeol = jeolByZhi[d.zhi] || null;
      pm.note = d.note;
      rows.push(pm);
    });
    return rows;
  }

  /* ---------- 공개 API ---------- */
  function analyze(input) {
    const model = computePillars(input);
    model.gender = input.gender;
    model.name = input.name || '고객';
    model.product = input.product || 'comprehensive';
    model.publisher = input.publisher || '운명연구소';
    model.sinsal = sinsalOf(model);
    model.elements = elementStats(model);
    model.strength = strength(model, model.elements);
    model.gyeok = gyeok(model);
    model.yongshin = yongshin(model, model.elements, model.strength);
    model.daewoon = daewoon(model);
    model.seun2027 = seun(2027, model, model.strength, model.yongshin);
    model.monthly2027 = monthly2027(model, model.strength, model.yongshin);
    model.age = (function () {
      const t = new Date();
      const b = new Date(model.solar.y, model.solar.m - 1, model.solar.d);
      let a = t.getFullYear() - b.getFullYear();
      if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) a--;
      return a;
    })();
    return model;
  }

  global.Saju = {
    analyze: analyze,
    computePillars: computePillars,
    sipsin: sipsin, unsungOf: unsungOf,
    STEMS: STEMS, STEM_KO: STEM_KO, BRANCHES: BRANCHES, BRANCH_KO: BRANCH_KO,
    ELEMENTS: ELEMENTS, ELEM_COLOR: ELEM_COLOR, ELEM_LIGHT: ELEM_LIGHT, ELEM_HANJA: ELEM_HANJA,
    SHISHEN: SHISHEN, SHISHEN_HANJA: SHISHEN_HANJA, UNSUNG: UNSUNG,
    TERM_KO: TERM_KO, fmtDT: fmtDT, fmtDate: fmtDate, pad: pad,
    jieqiYear: jieqiYear, _rels: relationsWith,
    elemOfStem: elemOfStem, elemOfBranch: elemOfBranch
  };
})(window);
