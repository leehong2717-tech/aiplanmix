(function () {
  const ELEM_BG = {
    wood: '#166534',
    fire: '#b91c1c',
    earth: '#b45309',
    metal: '#475569',
    water: '#1e3a8a'
  };
  const ELEM_KO = { wood: '목(木)', fire: '화(火)', earth: '토(土)', metal: '금(金)', water: '수(水)' };

  const state = {
    gender: 'M',
    calendar: 'solar',
    unknownTime: false,
    lastModel: null
  };

  // Segmented controls
  document.querySelectorAll('[data-gender]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.gender = btn.dataset.gender;
      document.querySelectorAll('[data-gender]').forEach(b => b.classList.toggle('active', b === btn));
    });
  });
  document.querySelectorAll('[data-cal]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.calendar = btn.dataset.cal;
      document.querySelectorAll('[data-cal]').forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  const timeInput = document.getElementById('birthTime');
  const unknownBtn = document.getElementById('unknownTimeBtn');
  unknownBtn.addEventListener('click', () => {
    state.unknownTime = !state.unknownTime;
    unknownBtn.classList.toggle('active', state.unknownTime);
    timeInput.disabled = state.unknownTime;
  });

  // Grade calculation based on strength balance, yongshin presence, gyeok, sinsal/guiren
  function computeGrade(m) {
    let score = 55;
    const pcts = Object.values(m.elements.pct);
    const activeCount = pcts.filter(p => p >= 10).length;
    score += activeCount * 4; // 오행 고름
    if (m.strength && m.strength.label && m.strength.label.includes('중화')) score += 12;
    else if (m.strength && m.strength.score >= 38 && m.strength.score <= 62) score += 8;
    if (m.sinsal && m.sinsal.guiren && m.sinsal.guiren.length) {
      score += Math.min(14, m.sinsal.guiren.length * 5);
    }
    if (m.gyeok && m.gyeok.name) score += 6;
    // Clamp into 1~7 grade
    let grade = 4;
    let topPct = '28.4%';
    if (score >= 88) { grade = 1; topPct = '3.9%'; }
    else if (score >= 81) { grade = 2; topPct = '11.2%'; }
    else if (score >= 74) { grade = 3; topPct = '21.8%'; }
    else if (score >= 66) { grade = 4; topPct = '36.5%'; }
    else if (score >= 58) { grade = 5; topPct = '58.0%'; }
    else if (score >= 50) { grade = 6; topPct = '79.2%'; }
    else { grade = 7; topPct = '91.4%'; }
    return { grade, topPct, score };
  }

  function renderPillarsHTML(m) {
    const labels = ['시주 (말년)', '일주 (나)', '월주 (청년)', '년주 (초년)'];
    const keys = ['hour', 'day', 'month', 'year'];
    return keys.map((k, idx) => {
      const p = m.pillars[k];
      if (!p) {
        return `<div class="pillar"><div class="p-head">${labels[idx]}</div><div class="p-ten">-</div><div class="p-char" style="background:#cbd5e1;color:#475569">?<small>미상</small></div><div class="p-char" style="background:#cbd5e1;color:#475569">?<small>미상</small></div><div class="p-un">시간모름</div></div>`;
      }
      const sElem = window.Saju.elemOfStem(p.stem);
      const bElem = window.Saju.elemOfBranch(p.zhi);
      const tenStem = k === 'day' ? '본원(나)' : (p.tenGodStem || '');
      return `
        <div class="pillar ${k === 'day' ? 'day' : ''}">
          <div class="p-head">${labels[idx]}</div>
          <div class="p-ten">${tenStem}</div>
          <div class="p-char" style="background:${ELEM_BG[sElem]}">${p.stem}<small>${p.stemKo}</small></div>
          <div class="p-char" style="background:${ELEM_BG[bElem]}">${p.zhi}<small>${p.zhiKo}</small></div>
          <div class="p-un">${p.unsung || ''}</div>
        </div>
      `;
    }).join('');
  }

  function renderResult(m, targetContainer) {
    const g = computeGrade(m);
    const dayKey = m.pillars.day.stem + m.pillars.day.zhi;
    const dayInfo = (window.DAY_CONTENT && window.DAY_CONTENT[dayKey]) || {};
    const distHeights = [16, 26, 42, 64, 52, 30, 18];

    const elemsHTML = ['wood', 'fire', 'earth', 'metal', 'water'].map(e => {
      const pct = Math.round(m.elements.pct[e] || 0);
      return `
        <div class="elem-row">
          <div class="elem-name">${ELEM_KO[e]}</div>
          <div class="elem-track"><div class="elem-fill" style="width:${Math.max(4, pct)}%;background:${ELEM_BG[e]}"></div></div>
          <div class="elem-pct">${pct}%</div>
        </div>
      `;
    }).join('');

    const guirenText = (m.sinsal && m.sinsal.guiren && m.sinsal.guiren.length)
      ? m.sinsal.guiren.map(x => x.name).join(', ')
      : '자력성가형 구조';

    targetContainer.innerHTML = `
      <div class="grade-box">
        <div class="grade-tag">格局 · 명식 구조 분석 · 상위 ${g.topPct}</div>
        <div class="grade-num">${g.grade}등급</div>
        <div class="grade-desc">
          <strong>${m.name}</strong>님은 <strong>${m.pillars.day.stemKo}${m.pillars.day.zhiKo}(${dayKey}) 일주</strong> ·
          <strong>${m.gyeok ? m.gyeok.name : '정통 격국'}</strong>입니다.<br>
          ${m.strength ? m.strength.label : ''} · 나를 살리는 핵심 기운(용신)은 <strong>${m.yongshin ? m.yongshin.mainKo : '목·화'}</strong>입니다.
        </div>
        <div class="dist-bars">
          ${distHeights.map((h, i) => `
            <div class="dist-col ${i + 1 === g.grade ? 'mine' : ''}">
              <div class="dist-bar" style="height:${h}px"></div>
              <div class="dist-lbl">${i + 1}등급</div>
            </div>
          `).join('')}
        </div>
      </div>

      <h3 class="serif" style="margin:0 0 10px;font-size:16.5px;">📜 나의 사주팔자 4기둥</h3>
      <div class="pillars">${renderPillarsHTML(m)}</div>

      <h3 class="serif" style="margin:0 0 10px;font-size:16.5px;">⚖️ 오행 균형 & 핵심 기운</h3>
      <div class="elem-list">${elemsHTML}</div>
      <p style="font-size:13.5px;color:var(--ink-sub);margin:0 0 16px;">
        <strong>귀인·신살:</strong> ${guirenText}
      </p>

      <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:16px;">
        <div style="font-weight:800;font-size:15px;margin-bottom:6px;">✨ ${m.pillars.day.stemKo}${m.pillars.day.zhiKo} 일주 타고난 성향 (무료 요약)</div>
        <p style="margin:0;font-size:14px;color:var(--ink-sub);">
          ${dayInfo.summary || dayInfo.personality || '기본에 충실하면서도 자기만의 뚜렷한 기준과 돌파력을 지닌 명식이에요. 특히 환경의 변화 속에서 기회를 포착하는 감각이 뛰어납니다.'}
        </p>
      </div>

      <div class="lock-list">
        <div class="lock-item">
          <div class="lock-head"><span>🔒 1. 판이 뒤바뀌는 대운 전환 시기</span><span style="color:var(--accent)">심층 리포트</span></div>
          <div class="blur-txt">${m.name}님의 대운 흐름이 급상승으로 꺾이는 결정적 연도는 2027년 하반기와 2029년으로, 이 시기 직업과 자산 구조가 완전히 재편됩니다.</div>
        </div>
        <div class="lock-item">
          <div class="lock-head"><span>🔒 2. 재물 새는 구멍 & 돈 들어오는 달</span><span style="color:var(--accent)">심층 리포트</span></div>
          <div class="blur-txt">용신인 ${m.yongshin ? m.yongshin.mainKo : '목'} 기운이 강해지는 4월·9월에 큰 현금 흐름이 열리지만, 7월에는 충동 지출과 계약 문서를 반드시 조심하셔야 합니다.</div>
        </div>
        <div class="lock-item">
          <div class="lock-head"><span>🔒 3. 2027년 월별 운세 · 연애 · 귀인 띠</span><span style="color:var(--accent)">심층 리포트</span></div>
          <div class="blur-txt">평생 나를 돕는 천을귀인은 특정 띠에서 들어오며, 올해 하반기 인연운과 이직/사업 타이밍이 동시에 겹쳐 있습니다.</div>
        </div>
      </div>

      <button type="button" class="btn-gold" onclick="openConsultModal()">
        📖 내 사주 20페이지 심층 PDF 리포트 신청하기 →
      </button>
    `;
  }

  // Analyze submit
  document.getElementById('sajuForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = (document.getElementById('userName').value || '').trim() || '홍길동';
    const bDate = document.getElementById('birthDate').value;
    if (!bDate) { alert('생년월일을 입력해 주세요.'); return; }
    const [y, m, d] = bDate.split('-').map(Number);
    let hh = 12, mm = 0;
    if (!state.unknownTime && timeInput.value) {
      const parts = timeInput.value.split(':').map(Number);
      hh = parts[0]; mm = parts[1];
    }
    const model = window.Saju.analyze({
      name,
      gender: state.gender,
      calendar: state.calendar,
      leap: false,
      y: y, m: m, d: d,
      hour: hh, minute: mm,
      unknownTime: state.unknownTime,
      sect: 1
    });
    state.lastModel = model;
    const resSec = document.getElementById('resultSection');
    resSec.style.display = 'block';
    renderResult(model, document.getElementById('resultContainer'));
    resSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // 12 Zodiac Today's Fortune
  const ZODIACS = [
    { ico: '🐭', name: '쥐띠', msg: '작은 문서나 연락에서 의외의 좋은 소식이 들어와요. 오전보다 오후 결정이 유리합니다.' },
    { ico: '🐮', name: '소띠', msg: '묵묵히 해오던 일에서 인정을 받는 날이에요. 지출은 한 번 더 확인하고 움직이세요.' },
    { ico: '🐯', name: '호랑이띠', msg: '추진력이 살아나는 날! 미루던 일 하나를 오늘 끝내면 큰 짐을 덜 수 있어요.' },
    { ico: '🐰', name: '토끼띠', msg: '대인관계 운이 부드럽게 열려요. 가까운 사람과의 대화에서 힌트를 얻게 됩니다.' },
    { ico: '🐲', name: '용띠', msg: '새로운 제안이나 아이디어가 떠오르기 좋은 날이에요. 메모해 두면 곧 쓰임이 생깁니다.' },
    { ico: '🐍', name: '뱀띠', msg: '예리한 직감이 빛나는 하루예요. 무리한 약속보다는 내 페이스를 지키는 게 좋아요.' },
    { ico: '🐴', name: '말띠', msg: '이동과 변화에 운이 따릅니다. 가벼운 외출이나 산책이 막힌 기운을 풀어줘요.' },
    { ico: '🐑', name: '양띠', msg: '차분하게 정리정돈하기 좋은 날이에요. 재물운은 안정적이니 조급해하지 마세요.' },
    { ico: '🐵', name: '원숭이띠', msg: '재치와 순발력이 돋보여요. 다만 말실수만 조심하면 하루가 매끄럽게 흘러갑니다.' },
    { ico: '🐔', name: '닭띠', msg: '꼼꼼함이 큰 실수를 막아주는 날이에요. 흩어져 있던 일들이 제자리를 찾습니다.' },
    { ico: '🐶', name: '개띠', msg: '신뢰가 재산이 되는 하루! 약속을 지키는 태도가 뜻밖의 귀인을 불러옵니다.' },
    { ico: '🐷', name: '돼지띠', msg: '마음이 편안해지고 소소한 행운이 따르는 날이에요. 맛있는 음식으로 기운을 채우세요.' }
  ];
  const zGrid = document.getElementById('zodiacGrid');
  const zBox = document.getElementById('zodiacResult');
  zGrid.innerHTML = ZODIACS.map((z, i) => `
    <button type="button" class="zodiac-btn ${i === 0 ? 'active' : ''}" data-zidx="${i}">
      <span class="z-ico">${z.ico}</span>
      <span class="z-name">${z.name}</span>
    </button>
  `).join('');
  function showZodiac(idx) {
    const z = ZODIACS[idx];
    const today = new Date().toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' });
    zBox.innerHTML = `<strong>${z.ico} ${z.name} 오늘의 운세 (${today})</strong><p style="margin:6px 0 0;color:var(--ink-sub);">${z.msg}</p>`;
  }
  showZodiac(0);
  zGrid.addEventListener('click', e => {
    const btn = e.target.closest('.zodiac-btn');
    if (!btn) return;
    zGrid.querySelectorAll('.zodiac-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    showZodiac(Number(btn.dataset.zidx));
  });

  // Celebs Grid
  const celebGrid = document.getElementById('celebGrid');
  celebGrid.innerHTML = (window.CELEBS || []).map((c, idx) => {
    const m = window.Saju.analyze({
      name: c.name, gender: c.gender, calendar: 'solar', leap: false,
      y: c.y, m: c.m, d: c.d, hour: 12, minute: 0, unknownTime: true, sect: 1
    });
    const ilju = m.pillars.day.stemKo + m.pillars.day.zhiKo + '일주';
    return `
      <button type="button" class="celeb-card" data-cidx="${idx}">
        <div>
          <div class="celeb-name">${c.name} 사주</div>
          <div class="celeb-meta">${c.y}.${c.m}.${c.d} · ${c.job}</div>
        </div>
        <span class="celeb-badge">${ilju}</span>
      </button>
    `;
  }).join('');

  celebGrid.addEventListener('click', e => {
    const card = e.target.closest('.celeb-card');
    if (!card) return;
    const c = window.CELEBS[Number(card.dataset.cidx)];
    const m = window.Saju.analyze({
      name: c.name, gender: c.gender, calendar: 'solar', leap: false,
      y: c.y, m: c.m, d: c.d, hour: 12, minute: 0, unknownTime: true, sect: 1
    });
    const modal = document.getElementById('infoModal');
    renderResult(m, document.getElementById('modalBody'));
    modal.classList.add('open');
  });

  // Modal helpers
  window.openConsultModal = function () {
    const m = state.lastModel;
    const summary = m
      ? `[심층 사주 PDF 신청]\n이름: ${m.name} (${m.gender === 'M' ? '남' : '여'})\n생년월일: ${m.solar.y}-${m.solar.m}-${m.solar.d} (${m.unknownTime ? '시간모름' : '시주포함'})\n일주: ${m.pillars.day.stemKo}${m.pillars.day.zhiKo}일주`
      : '[심층 사주 PDF 신청]\n이름 / 성별 / 생년월일(양·음력) / 태어난 시각';
    document.getElementById('modalBody').innerHTML = `
      <h2 class="serif" style="margin:0 0 8px;">📖 20페이지 정통 심층 사주 PDF 신청</h2>
      <p style="font-size:14px;color:var(--ink-sub);margin:0 0 14px;">
        무료 요약에서 잠겨 있던 <strong>대운 전환기 · 재물운 · 2027년 월별 흐름 · 귀인/궁합</strong>까지 총 12개 챕터(20페이지) 맞춤 PDF 리포트로 보내드려요.
      </p>
      <label class="lbl">복사해서 바로 보내실 신청 양식</label>
      <textarea id="consultText" rows="5" style="width:100%;padding:12px;border-radius:10px;border:1.5px solid var(--border);font-family:inherit;font-size:13.5px;">${summary}</textarea>
      <button type="button" class="btn-primary" onclick="copyConsult()" style="margin-top:10px;">📋 신청 양식 복사하기</button>
      <p style="font-size:12.5px;color:var(--ink-mute);margin:10px 0 0;text-align:center;">
        복사 후 당근 비즈프로필 또는 카카오톡 상담창에 붙여넣어 보내주세요!
      </p>
    `;
    document.getElementById('infoModal').classList.add('open');
  };

  window.copyConsult = function () {
    const ta = document.getElementById('consultText');
    ta.select();
    navigator.clipboard.writeText(ta.value).then(() => {
      alert('신청 양식이 복사되었습니다! 당근/카톡 창에 붙여넣어 주세요.');
    });
  };

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('infoModal').classList.remove('open');
  });
  document.getElementById('infoModal').addEventListener('click', e => {
    if (e.target.id === 'infoModal') e.target.classList.remove('open');
  });
})();
