/* ======================================================
   DYNASTY ENGINE v1.0
   Pocket Aces / Lamario War Room
   Tabs: Players · Trade Calc · Buy-Low Board · Roster Grade
   Data: FantasyCalc values via /api/values proxy + age-curve model
   ====================================================== */
(function () {
  'use strict';

  // ── Position Age Curves ───────────────────────────────
  const CURVES = {
    QB: { peak: [27, 32], decline: 35, drop: 0.03 },
    RB: { peak: [22, 25], decline: 28, drop: 0.09 },
    WR: { peak: [24, 27], decline: 31, drop: 0.05 },
    TE: { peak: [25, 29], decline: 33, drop: 0.05 },
    K:  { peak: [26, 36], decline: 38, drop: 0.04 },
  };

  // ── State ─────────────────────────────────────────────
  let _fc = null;         // FantasyCalc player value objects
  let _subtab = 'players';
  let _tradeA = [], _tradeB = [];
  let _searchMode = null; // 'A' or 'B'
  let _filter = 'ALL';

  // ── Helpers ───────────────────────────────────────────
  function curve(pos) { return CURVES[pos] || CURVES.WR; }

  function signal(pos, age, value) {
    if (!age || !value) return { code: 'hold', label: 'HOLD', cls: 'sig-hold' };
    const c = curve(pos);
    const a = parseInt(age, 10);
    if (a <= c.peak[0]) return { code: 'buy',  label: 'BUY',  cls: 'sig-buy'  };
    if (a <= c.peak[1]) return { code: 'hold', label: 'HOLD', cls: 'sig-hold' };
    if (a <= c.decline) return { code: 'sell', label: 'SELL', cls: 'sig-sell' };
    return { code: 'sell', label: 'SELL NOW', cls: 'sig-sell-now' };
  }

  function adjValue(value, pos, age) {
    if (!age || !value) return value || 0;
    const c = curve(pos);
    const a = parseInt(age, 10);
    if (a <= c.peak[1]) return value;
    const over = a - c.peak[1];
    return Math.round(value * Math.max(0.1, 1 - over * c.drop));
  }

  function posColor(pos) {
    const m = { QB: '#ff6ec7', RB: '#ffd23f', WR: '#4aa8ff', TE: '#b57bff', K: '#aaa' };
    return m[pos] || '#aaa';
  }

  function posBg(pos) {
    return `background:${posColor(pos)};color:#07090d;`;
  }

  function fmt(n) { return (n || 0).toLocaleString(); }

  // ── Inject Styles ─────────────────────────────────────
  function injectStyles() {
    if (document.getElementById('de-styles')) return;
    const s = document.createElement('style');
    s.id = 'de-styles';
    s.textContent = `
      #de-sec { padding: 16px 0 60px; }
      .de-head { margin-bottom: 20px; }
      .de-head h2 { font-size: 22px; font-weight: 800; margin: 0 0 4px; letter-spacing: -.5px; }
      .de-head p { color: #6b7a8d; font-size: 13px; margin: 0; }
      .de-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 18px; }
      .de-tab { padding: 7px 14px; border-radius: 8px; border: 1.5px solid #2a3340; background: #121820; color: #9ba8b5; font-size: 13px; font-weight: 600; cursor: pointer; transition: all .15s; }
      .de-tab.on { border-color: #4aa8ff; background: rgba(74,168,255,.12); color: #4aa8ff; }
      .de-tab:hover:not(.on) { border-color: #3a4555; color: #d0d8e4; }
      .de-loading { display: flex; align-items: center; gap: 10px; color: #6b7a8d; padding: 40px 0; }
      .de-spin { width: 20px; height: 20px; border: 2px solid #2a3340; border-top-color: #4aa8ff; border-radius: 50%; animation: de-spin .7s linear infinite; }
      @keyframes de-spin { to { transform: rotate(360deg); } }
      .de-err { color: #ff5667; padding: 20px; text-align: center; background: rgba(255,86,103,.08); border-radius: 10px; }
      .de-filter { display: flex; gap: 6px; margin-bottom: 14px; flex-wrap: wrap; }
      .de-pill { padding: 5px 12px; border-radius: 20px; border: 1.5px solid #2a3340; background: #121820; color: #9ba8b5; font-size: 12px; font-weight: 700; cursor: pointer; transition: all .15s; letter-spacing: .4px; }
      .de-pill.on { border-color: var(--c); background: rgba(var(--cr),var(--cg),var(--cb),.12); color: var(--c); }
      .de-pill:hover:not(.on) { border-color: #3a4555; }
      .de-plist { display: flex; flex-direction: column; gap: 8px; }
      .de-prow { display: grid; grid-template-columns: 32px 1fr auto; gap: 10px; align-items: center; padding: 11px 14px; background: #121820; border-radius: 10px; border-left: 3px solid transparent; cursor: pointer; transition: background .12s; }
      .de-prow:hover { background: #19212c; }
      .de-rk { font-family: var(--dsp, monospace); font-weight: 700; font-size: 15px; color: #3a4555; text-align: center; }
      .de-name { font-weight: 700; font-size: 15px; color: #d0d8e4; }
      .de-meta { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; margin-top: 3px; font-size: 12px; color: #6b7a8d; }
      .de-pbadge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 800; line-height: 1.4; letter-spacing: .3px; }
      .de-sig { display: inline-block; padding: 2px 7px; border-radius: 4px; font-size: 11px; font-weight: 800; letter-spacing: .4px; }
      .sig-buy     { background: rgba(53,208,127,.15); color: #35d07f; }
      .sig-hold    { background: rgba(74,168,255,.12); color: #4aa8ff; }
      .sig-sell    { background: rgba(255,210,63,.12); color: #ffd23f; }
      .sig-sell-now { background: rgba(255,86,103,.12); color: #ff5667; }
      .de-vbox { text-align: right; }
      .de-v { font-family: var(--dsp, monospace); font-size: 18px; font-weight: 700; color: #d0d8e4; }
      .de-av { font-size: 11px; color: #6b7a8d; }
      .de-ph { color: #6b7a8d; font-size: 13px; padding: 20px 0; text-align: center; }
      /* Trade Calc */
      .de-tc { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      @media(max-width:600px) { .de-tc { grid-template-columns: 1fr; } }
      .de-tc-side { background: #121820; border-radius: 12px; padding: 14px; }
      .de-tc-side h4 { margin: 0 0 10px; font-size: 14px; font-weight: 700; }
      .de-tc-total { font-size: 13px; color: #4aa8ff; font-weight: 700; margin-left: 8px; }
      .de-search-box { width: 100%; box-sizing: border-box; padding: 9px 12px; border-radius: 8px; border: 1.5px solid #2a3340; background: #0a0d12; color: #d0d8e4; font-size: 13px; outline: none; margin-bottom: 8px; }
      .de-search-box:focus { border-color: #4aa8ff; }
      .de-search-results { max-height: 180px; overflow-y: auto; display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; }
      .de-srow { display: flex; align-items: center; gap: 8px; padding: 7px 10px; background: #19212c; border-radius: 7px; cursor: pointer; }
      .de-srow:hover { background: #202a37; }
      .de-srow-name { flex: 1; font-size: 13px; font-weight: 600; color: #d0d8e4; }
      .de-srow-v { font-family: var(--dsp,monospace); font-size: 13px; font-weight: 700; color: #9ba8b5; }
      .de-player-chip { display: flex; align-items: center; gap: 8px; padding: 7px 10px; background: #19212c; border-radius: 8px; margin-bottom: 5px; }
      .de-chip-name { flex: 1; font-size: 13px; font-weight: 600; }
      .de-chip-v { font-family: var(--dsp,monospace); font-size: 13px; font-weight: 700; }
      .de-chip-rm { background: none; border: none; color: #ff5667; cursor: pointer; font-size: 18px; line-height: 1; padding: 0; }
      .de-verdict { margin-top: 16px; padding: 16px; border-radius: 12px; text-align: center; }
      .de-verdict-label { font-size: 18px; font-weight: 800; letter-spacing: -.3px; }
      .de-verdict-sub { font-size: 13px; margin-top: 5px; opacity: .8; }
      .verd-fair { background: rgba(74,168,255,.1); border: 1.5px solid rgba(74,168,255,.3); color: #4aa8ff; }
      .verd-a { background: rgba(53,208,127,.1); border: 1.5px solid rgba(53,208,127,.3); color: #35d07f; }
      .verd-b { background: rgba(255,210,63,.1); border: 1.5px solid rgba(255,210,63,.3); color: #ffd23f; }
      .verd-abig { background: rgba(53,208,127,.15); border: 1.5px solid rgba(53,208,127,.5); color: #35d07f; }
      .verd-bbig { background: rgba(255,86,103,.12); border: 1.5px solid rgba(255,86,103,.4); color: #ff5667; }
      /* Buy-Low Board */
      .de-bl-head { font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #6b7a8d; padding: 14px 0 6px; }
      .de-gap { font-family: var(--dsp,monospace); font-size: 15px; font-weight: 700; }
      /* Roster Grade */
      .de-grade-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 10px; margin-bottom: 20px; }
      .de-gcard { background: #121820; border-radius: 10px; padding: 12px; text-align: center; }
      .de-gcard-label { font-size: 11px; color: #6b7a8d; font-weight: 600; letter-spacing: .5px; text-transform: uppercase; margin-bottom: 6px; }
      .de-gcard-val { font-size: 24px; font-weight: 800; }
    `;
    document.head.appendChild(s);
  }

  // ── Inject Section & Nav Item ─────────────────────────
  function boot() {
    injectStyles();

    // Add dynasty section
    if (!document.getElementById('de-sec')) {
      const sec = document.createElement('section');
      sec.id = 'de-sec';
      sec.hidden = true;
      const wrap = document.querySelector('.wrap') || document.body;
      wrap.appendChild(sec);
    }

    // Inject nav item — wait for navmenu to be populated
    scheduleNavInject();
  }

  function doNavInject(menu) {
    if (menu.querySelector('[data-de-nav]')) return;
    const sep = document.createElement('div');
    sep.style.cssText = 'padding:8px 14px 4px;font-size:10px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#3a4555;';
    sep.textContent = '🧬 Dynasty Engine';
    const btn = document.createElement('button');
    btn.dataset.deNav = '1';
    btn.className = 'navitem';
    btn.textContent = 'Dynasty Intelligence';
    btn.onclick = (e) => { e.stopPropagation(); activateDynasty(); };
    menu.appendChild(sep);
    menu.appendChild(btn);
    menu.addEventListener('click', e => {
      const item = e.target.closest('.navitem');
      if (item && !item.dataset.deNav) hideDynasty();
    });
  }

  function scheduleNavInject(attempt) {
    attempt = attempt || 0;
    if (attempt > 40) return;
    setTimeout(() => {
      const menu = document.getElementById('navmenu');
      if (!menu || menu.children.length < 3) { scheduleNavInject(attempt + 1); return; }
      doNavInject(menu);
      const obs = new MutationObserver(() => {
        if (!menu.querySelector('[data-de-nav]')) doNavInject(menu);
      });
      obs.observe(menu, { childList: true });
    }, attempt === 0 ? 800 : 400);
  }

  function activateDynasty() {
    // Hide all sections that warroom manages
    document.querySelectorAll('.wrap section, #app section, section').forEach(s => {
      if (s.id !== 'de-sec') s.hidden = true;
    });

    const sec = document.getElementById('de-sec');
    if (sec) sec.hidden = false;

    // Update nav label
    const lbl = document.getElementById('navlabel');
    if (lbl) lbl.textContent = '🧬 Dynasty Intelligence';

    // Close menu
    const menu = document.getElementById('navmenu');
    const btn = document.getElementById('navbtn');
    if (menu) menu.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');

    // Render shell + load data
    renderShell();
    if (!_fc) loadData();
    else renderSubtab(_subtab);
  }

  function hideDynasty() {
    const sec = document.getElementById('de-sec');
    if (sec) sec.hidden = true;
  }

  // ── Shell ─────────────────────────────────────────────
  function renderShell() {
    const sec = document.getElementById('de-sec');
    if (!sec) return;
    sec.innerHTML = `
      <div class="de-head">
        <h2>Dynasty Intelligence</h2>
        <p>Player values · Trade analysis · Roster intelligence · Powered by FantasyCalc + age-curve model</p>
      </div>
      <div class="de-tabs">
        <button class="de-tab${_subtab==='players'?' on':''}" data-st="players">🃏 Players</button>
        <button class="de-tab${_subtab==='trade'?' on':''}" data-st="trade">⚖️ Trade Calc</button>
        <button class="de-tab${_subtab==='board'?' on':''}" data-st="board">📊 Buy-Low Board</button>
        <button class="de-tab${_subtab==='roster'?' on':''}" data-st="roster">🏆 Roster Grade</button>
      </div>
      <div id="de-body">
        <div class="de-loading"><div class="de-spin"></div><span>Loading player values…</span></div>
      </div>
    `;
    sec.addEventListener('click', e => {
      const tb = e.target.closest('[data-st]');
      if (tb) switchSub(tb.dataset.st);
    });
  }

  // ── Data ──────────────────────────────────────────────
  async function loadData() {
    try {
      const r = await fetch('/api/values');
      if (!r.ok) throw new Error(`/api/values returned ${r.status}`);
      const raw = await r.json();
      // FantasyCalc returns array of objects with { value, overallRank, player: { ... } }
      _fc = Array.isArray(raw) ? raw : (raw.players || raw.data || []);
      renderSubtab(_subtab);
    } catch (e) {
      const body = document.getElementById('de-body');
      if (body) body.innerHTML = `<div class="de-err">⚠️ Could not load player values: ${e.message}<br><small>Make sure /api/values is deployed</small></div>`;
    }
  }

  function switchSub(tab) {
    _subtab = tab;
    document.querySelectorAll('.de-tab').forEach(b => b.classList.toggle('on', b.dataset.st === tab));
    renderSubtab(tab);
  }

  function renderSubtab(tab) {
    const body = document.getElementById('de-body');
    if (!body) return;
    if (!_fc) { body.innerHTML = '<div class="de-loading"><div class="de-spin"></div><span>Loading…</span></div>'; return; }

    if (tab === 'players') body.innerHTML = buildPlayers();
    else if (tab === 'trade') { body.innerHTML = buildTradeCalc(); wireTrade(); }
    else if (tab === 'board') body.innerHTML = buildBoard();
    else if (tab === 'roster') body.innerHTML = buildRoster();
  }

  // ── Enrich FC player ─────────────────────────────────
  function enrich(item) {
    const p = item.player || {};
    const name = p.name || p.displayName || p.playerName || '—';
    const pos = (p.position || p.pos || 'WR').toUpperCase().split('/')[0];
    const age = parseInt(p.age, 10) || null;
    const team = p.nflTeamAbbr || p.team || '—';
    const value = item.value || item.playerValue || 0;
    const adj = adjValue(value, pos, age);
    const sig = signal(pos, age, value);
    const sleeperID = p.sleeperId || p.id || '';
    return { name, pos, age, team, value, adj, sig, sleeperID, rank: item.overallRank || item.rank || 999 };
  }

  // ── Players Tab ───────────────────────────────────────
  function buildPlayers() {
    const all = _fc.filter(x => (x.value || 0) > 400).map(enrich).sort((a,b) => b.value - a.value);
    const positions = ['ALL','QB','RB','WR','TE'];
    const filtered = _filter === 'ALL' ? all : all.filter(p => p.pos === _filter);

    const pills = positions.map(pos => {
      const colors = { ALL:'155,164,181', QB:'255,110,199', RB:'255,210,63', WR:'74,168,255', TE:'181,123,255' };
      const hex = { ALL:'#9ba4b5', QB:'#ff6ec7', RB:'#ffd23f', WR:'#4aa8ff', TE:'#b57bff' };
      const [r,g,b] = (colors[pos] || '155,164,181').split(',');
      return `<button class="de-pill${_filter===pos?' on':''}" data-pos="${pos}" style="--c:${hex[pos]};--cr:${r};--cg:${g};--cb:${b}">${pos}</button>`;
    }).join('');

    const rows = filtered.slice(0, 120).map((p, i) => `
      <div class="de-prow" style="border-left-color:${posColor(p.pos)}">
        <div class="de-rk">${i+1}</div>
        <div>
          <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
            <span class="de-name">${p.name}</span>
            <span class="de-sig ${p.sig.cls}">${p.sig.label}</span>
          </div>
          <div class="de-meta">
            <span class="de-pbadge" style="${posBg(p.pos)}">${p.pos}</span>
            <span>${p.team}</span>
            ${p.age ? `<span>Age ${p.age}</span>` : ''}
            ${p.adj !== p.value ? `<span>Adj: <b style="color:#9ba8b5">${fmt(p.adj)}</b></span>` : ''}
          </div>
        </div>
        <div class="de-vbox">
          <div class="de-v">${fmt(p.value)}</div>
          <div class="de-av">FC Value</div>
        </div>
      </div>
    `).join('');

    return `
      <div class="de-filter" id="de-pos-filter">${pills}</div>
      <div class="de-plist">${rows || '<div class="de-ph">No players found</div>'}</div>
    `;
  }

  // ── Trade Calc ────────────────────────────────────────
  function buildTradeCalc() {
    const totA = _tradeA.reduce((s,p) => s+p.value, 0);
    const totB = _tradeB.reduce((s,p) => s+p.value, 0);

    const renderSide = (side, label, players) => {
      const chips = players.map((p,i) => `
        <div class="de-player-chip">
          <span class="de-pbadge" style="${posBg(p.pos)};font-size:9px">${p.pos}</span>
          <span class="de-chip-name">${p.name}</span>
          <span class="de-chip-v">${fmt(p.value)}</span>
          <button class="de-chip-rm" data-rm="${side}" data-idx="${i}">×</button>
        </div>
      `).join('');
      const isActive = _searchMode === side;
      return `
        <div class="de-tc-side">
          <h4>${label} <span class="de-tc-total">${players.length ? fmt(players.reduce((s,p)=>s+p.value,0)) : ''}</span></h4>
          <input class="de-search-box" placeholder="Search to add players…" id="de-search-${side}" value="${isActive ? (document.getElementById('de-search-'+side)?.value||'') : ''}">
          <div class="de-search-results" id="de-res-${side}"></div>
          ${chips || '<div class="de-ph" style="font-size:12px">No players added</div>'}
        </div>
      `;
    };

    const verdHtml = buildVerdict(totA, totB);

    return `
      <div class="de-tc">
        ${renderSide('A','Side A',_tradeA)}
        ${renderSide('B','Side B',_tradeB)}
      </div>
      ${verdHtml}
    `;
  }

  function buildVerdict(totA, totB) {
    if (!_tradeA.length && !_tradeB.length) return '';
    const diff = totA - totB;
    const abs = Math.abs(diff);

    let cls, label, sub;
    if (abs < 150) {
      cls = 'verd-fair';
      label = '⚖️ FAIR TRADE';
      sub = `Values are essentially even (${abs} pt difference).`;
    } else if (diff > 0) {
      if (abs > 600) { cls='verd-bbig'; label='🔴 SIDE B WINS BIG'; sub=`Side A overpays by ${fmt(abs)} pts — take this all day if you're B.`; }
      else { cls='verd-b'; label='🟡 SIDE B WINS'; sub=`Side A gives up ${fmt(abs)} pts more. Slight edge to Side B.`; }
    } else {
      if (abs > 600) { cls='verd-abig'; label='🟢 SIDE A WINS BIG'; sub=`Side B overpays by ${fmt(abs)} pts — massive win for Side A.`; }
      else { cls='verd-a'; label='🟢 SIDE A WINS'; sub=`Side B gives up ${fmt(abs)} pts more. Edge to Side A.`; }
    }

    return `<div class="de-verdict ${cls}"><div class="de-verdict-label">${label}</div><div class="de-verdict-sub">${sub}</div></div>`;
  }

  function wireTrade() {
    ['A','B'].forEach(side => {
      const input = document.getElementById(`de-search-${side}`);
      const results = document.getElementById(`de-res-${side}`);
      if (!input || !results) return;

      input.addEventListener('input', () => {
        _searchMode = side;
        const q = input.value.trim().toLowerCase();
        if (q.length < 2) { results.innerHTML = ''; return; }
        const matches = _fc
          .map(enrich)
          .filter(p => p.name.toLowerCase().includes(q) && p.value > 100)
          .sort((a,b) => b.value - a.value)
          .slice(0, 8);
        results.innerHTML = matches.map(p => `
          <div class="de-srow" data-add="${side}" data-sid="${p.sleeperID}" data-name="${p.name.replace(/"/g,'&quot;')}" data-pos="${p.pos}" data-val="${p.value}">
            <span class="de-pbadge" style="${posBg(p.pos)};font-size:9px">${p.pos}</span>
            <span class="de-srow-name">${p.name}</span>
            <span class="de-srow-v">${fmt(p.value)}</span>
          </div>
        `).join('');
      });
    });

    // Event delegation for clicks inside the trade calc
    const body = document.getElementById('de-body');
    if (!body._deWired) {
      body._deWired = true;
      body.addEventListener('click', e => {
        const addRow = e.target.closest('[data-add]');
        if (addRow) {
          const side = addRow.dataset.add;
          const player = { name: addRow.dataset.name, pos: addRow.dataset.pos, value: parseInt(addRow.dataset.val,10), sleeperID: addRow.dataset.sid };
          if (side === 'A') _tradeA.push(player);
          else _tradeB.push(player);
          const resEl = document.getElementById(`de-res-${side}`);
          if (resEl) resEl.innerHTML = '';
          const inputEl = document.getElementById(`de-search-${side}`);
          if (inputEl) inputEl.value = '';
          _searchMode = null;
          reRenderTrade();
          return;
        }
        const rmBtn = e.target.closest('[data-rm]');
        if (rmBtn) {
          const side = rmBtn.dataset.rm;
          const idx = parseInt(rmBtn.dataset.idx, 10);
          if (side === 'A') _tradeA.splice(idx, 1);
          else _tradeB.splice(idx, 1);
          reRenderTrade();
        }
      });
    }
  }

  function reRenderTrade() {
    const body = document.getElementById('de-body');
    if (!body) return;
    body.innerHTML = buildTradeCalc();
    wireTrade();
  }

  // ── Buy-Low Board ─────────────────────────────────────
  function buildBoard() {
    const enriched = _fc
      .filter(x => (x.value||0) > 400)
      .map(enrich)
      .filter(p => p.age);

    // Buy-low: age-adjusted value > market value (player is cheap for their age)
    const buyLow = enriched
      .filter(p => p.adj > p.value + 50)
      .sort((a,b) => (b.adj - b.value) - (a.adj - a.value))
      .slice(0, 20);

    // Sell-high: market value >> age-adjusted value (player is expensive relative to age)
    const sellHigh = enriched
      .filter(p => p.value > p.adj + 50)
      .sort((a,b) => (b.value - b.adj) - (a.value - a.adj))
      .slice(0, 20);

    const renderList = (players, isBuy) => players.map((p, i) => {
      const gap = isBuy ? (p.adj - p.value) : (p.value - p.adj);
      const gapColor = isBuy ? '#35d07f' : '#ff5667';
      return `
        <div class="de-prow" style="border-left-color:${isBuy ? '#35d07f' : '#ff5667'}">
          <div class="de-rk">${i+1}</div>
          <div>
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
              <span class="de-name">${p.name}</span>
              <span class="de-sig ${isBuy ? 'sig-buy' : 'sig-sell'}">${isBuy ? '📈 BUY LOW' : '📉 SELL HIGH'}</span>
            </div>
            <div class="de-meta">
              <span class="de-pbadge" style="${posBg(p.pos)}">${p.pos}</span>
              <span>${p.team}</span>
              ${p.age ? `<span>Age ${p.age}</span>` : ''}
              <span>Market: <b style="color:#9ba8b5">${fmt(p.value)}</b></span>
              <span>Fair: <b style="color:#4aa8ff">${fmt(p.adj)}</b></span>
            </div>
          </div>
          <div class="de-vbox">
            <div class="de-gap" style="color:${gapColor}">${isBuy ? '+' : '-'}${fmt(gap)}</div>
            <div class="de-av">edge</div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="de-bl-head">🟢 Buy-Low Opportunities</div>
      <div class="de-plist" style="margin-bottom:24px">${renderList(buyLow, true) || '<div class="de-ph">No buy-low targets identified</div>'}</div>
      <div class="de-bl-head">🔴 Sell-High Candidates</div>
      <div class="de-plist">${renderList(sellHigh, false) || '<div class="de-ph">No sell-high candidates identified</div>'}</div>
    `;
  }

  // ── Roster Grade ──────────────────────────────────────
  function buildRoster() {
    // Try to detect roster from existing app state
    let rosterPlayers = [];

    // Try SNAPS global (Pocket Aces)
    const snapData = window.SNAPS || window._snaps || window.snapPlayers;
    if (snapData && (snapData.players || Array.isArray(snapData))) {
      const list = snapData.players || snapData;
      list.forEach(p => {
        const name = p.n || p.name || '';
        const fcMatch = _fc.map(enrich).find(e =>
          e.name.toLowerCase() === name.toLowerCase() ||
          (p.id && e.sleeperID === String(p.id))
        );
        if (fcMatch) rosterPlayers.push(fcMatch);
      });
    }

    // Try ROSTER global (Lamario)
    if (!rosterPlayers.length) {
      const r = window.ROSTER || window._roster || window.teamRoster;
      if (r && Array.isArray(r)) {
        r.forEach(p => {
          const name = p.name || p.n || '';
          const fcMatch = _fc.map(enrich).find(e => e.name.toLowerCase() === name.toLowerCase());
          if (fcMatch) rosterPlayers.push(fcMatch);
        });
      }
    }

    if (!rosterPlayers.length) {
      return `
        <div style="text-align:center;padding:30px 20px">
          <div style="font-size:40px;margin-bottom:12px">🔍</div>
          <div style="font-weight:700;font-size:16px;color:#d0d8e4;margin-bottom:8px">Roster Not Detected</div>
          <div style="color:#6b7a8d;font-size:13px;max-width:380px;margin:0 auto">
            This tab auto-detects your roster from the main app. Navigate to your Roster or Players tab first, then come back to Dynasty → Roster Grade.
          </div>
        </div>
      `;
    }

    rosterPlayers.sort((a,b) => b.value - a.value);
    const totalValue = rosterPlayers.reduce((s,p) => s+p.value, 0);
    const withAge = rosterPlayers.filter(p => p.age);
    const avgAge = withAge.length ? withAge.reduce((s,p) => s+p.age, 0) / withAge.length : 0;
    const buys = rosterPlayers.filter(p => p.sig.code === 'buy').length;
    const holds = rosterPlayers.filter(p => p.sig.code === 'hold').length;
    const sells = rosterPlayers.filter(p => p.sig.code === 'sell').length;

    const futurePct = rosterPlayers.length ? ((buys + holds * 0.5) / rosterPlayers.length) : 0;
    const grade = futurePct > .75 ? 'A+' : futurePct > .65 ? 'A' : futurePct > .55 ? 'B+' : futurePct > .45 ? 'B' : futurePct > .35 ? 'C' : futurePct > .25 ? 'D' : 'F';
    const gradeColor = ['A+','A'].includes(grade) ? '#35d07f' : ['B+','B'].includes(grade) ? '#4aa8ff' : grade === 'C' ? '#ffd23f' : '#ff5667';

    const rows = rosterPlayers.map((p,i) => `
      <div class="de-prow" style="border-left-color:${posColor(p.pos)}">
        <div class="de-rk">${i+1}</div>
        <div>
          <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
            <span class="de-name">${p.name}</span>
            <span class="de-sig ${p.sig.cls}">${p.sig.label}</span>
          </div>
          <div class="de-meta">
            <span class="de-pbadge" style="${posBg(p.pos)}">${p.pos}</span>
            ${p.team !== '—' ? `<span>${p.team}</span>` : ''}
            ${p.age ? `<span>Age ${p.age}</span>` : ''}
          </div>
        </div>
        <div class="de-vbox">
          <div class="de-v">${fmt(p.value)}</div>
        </div>
      </div>
    `).join('');

    return `
      <div class="de-grade-cards">
        <div class="de-gcard"><div class="de-gcard-label">Dynasty Grade</div><div class="de-gcard-val" style="color:${gradeColor}">${grade}</div></div>
        <div class="de-gcard"><div class="de-gcard-label">Total Value</div><div class="de-gcard-val" style="font-size:16px">${fmt(totalValue)}</div></div>
        <div class="de-gcard"><div class="de-gcard-label">Avg Age</div><div class="de-gcard-val">${avgAge ? avgAge.toFixed(1) : '—'}</div></div>
        <div class="de-gcard"><div class="de-gcard-label">Buy Assets</div><div class="de-gcard-val" style="color:#35d07f">${buys}</div></div>
        <div class="de-gcard"><div class="de-gcard-label">Hold</div><div class="de-gcard-val" style="color:#4aa8ff">${holds}</div></div>
        <div class="de-gcard"><div class="de-gcard-label">Sell Now</div><div class="de-gcard-val" style="color:#ff5667">${sells}</div></div>
      </div>
      <div class="de-plist">${rows}</div>
    `;
  }

  // ── Position filter delegation ────────────────────────
  document.addEventListener('click', e => {
    const pill = e.target.closest('[data-pos]');
    if (pill) {
      _filter = pill.dataset.pos;
      const body = document.getElementById('de-body');
      if (body) body.innerHTML = buildPlayers();
    }
  });

  // ── Init ─────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    setTimeout(boot, 50);
  }

})();
