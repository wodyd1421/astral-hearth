// ASTRAL HEARTH — Season III & IV Meta UI Module:
// Deck Doctor Analyzer, Match Replay Timeline Viewer, Card Encyclopedia / Golden Craft / Disenchant / Cosmetics Shop,
// Season Pass Lv.1~30 Track & Save JSON Backup/Restore!
import { CARDS, CLASSES, COLLECTIBLE_CARDS, getCustomCardsList, restoreCustomCards, matchesCardSearchQuery } from '../data/cards.js';
import { customArt } from '../data/customArtStore.js';
import {
  CRAFT_COST, DISENCHANT_VALUE, GOLDEN_CRAFT_COST, CARD_BACKS, BOARD_SKIN_SHOP,
  getOwnedCount, getCardCap, craftCardWithDust, disenchantCardWithDust, craftGoldenCard,
  buyOrEquipCardBack, buyOrEquipBoardSkin
} from '../data/collectionSystem.js';
import {
  SEASON_PASS_TIERS, MAX_PASS_LEVEL, ensureSeasonPassProfile, getSeasonPassLevel, claimSeasonPassTier
} from '../data/seasonPassSystem.js';
import { BGM_TRACKS } from '../audio/TavernAudio.js';
import { renderFullCardHTML } from './cardRenderer.js';

// ==================== UPDATE 14 (v6.3): DECK DOCTOR ANALYZER ====================
export function analyzeDeck(deckIds = [], classId = 'mage') {
  const cards = deckIds.map(id => CARDS[id]).filter(Boolean);
  if (cards.length === 0) {
    return { grade: 'C', avgCost: '0.0', score: 0, tips: ['덱이 비어 있습니다. 카드를 추가하거나 ⚡자동 완성을 눌러보세요!'] };
  }
  const avgCost = cards.reduce((s, c) => s + (c.cost || 0), 0) / cards.length;
  const early = cards.filter(c => c.cost <= 2).length;
  const mid = cards.filter(c => c.cost >= 3 && c.cost <= 5).length;
  const late = cards.filter(c => c.cost >= 6).length;
  const removal = cards.filter(c => c.type === 'spell' && (c.def?.effect?.type || c.effect?.type || '').match(/damage|aoe|destroy|transform|brawl|corpse_aoe|dk_/)).length;
  const draw = cards.filter(c => (c.desc || '').includes('뽑') || (c.desc || '').includes('드로우') || c.tradeable).length;
  const taunts = cards.filter(c => (c.keywords || []).includes('taunt')).length;
  const synergies = cards.filter(c => (c.keywords || []).some(k => ['critical', 'stealth', 'reflect', 'reborn', 'spellburst'].includes(k)) || c.bleed > 0 || c.type === 'location' || c.type === 'hero' || c.isQuest || c.colossalTokens?.length).length;

  let score = 50;
  const tips = [];
  if (cards.length === 30) score += 12; else tips.push(`현재 ${cards.length}/30장입니다. 30장을 채워주세요.`);
  if (early >= 6 && early <= 13) score += 10; else tips.push(early < 6 ? '0~2코 초반 카드가 부족합니다(최소 6장 권장).' : '초반 카드가 너무 많아 후반 힘이 빠질 수 있습니다.');
  if (mid >= 9 && mid <= 16) score += 8;
  if (late >= 3 && late <= 8) score += 8; else if (late < 3) tips.push('6코+ 후반 피니셔(전설·거수·영웅교체)를 3장 이상 넣어보세요!');
  if (removal >= 4) score += 8; else tips.push('제압기/광역 주문을 최소 4장 이상 확보하면 안정적입니다.');
  if (draw >= 3) score += 7; else tips.push('드로우나 🔄교환성 카드를 추가하면 패 마름을 방지할 수 있습니다.');
  if (taunts >= 2) score += 4;
  if (synergies >= 5) score += 6;
  if (tips.length === 0) tips.push('✨ 완벽한 밸런스! 마나 커브, 제압기, 드로우, 시너지가 최상위 수준입니다!');

  const grade = score >= 90 ? 'S' : score >= 78 ? 'A' : score >= 64 ? 'B' : 'C';
  return {
    grade,
    score: Math.min(100, score),
    avgCost: avgCost.toFixed(2),
    early, mid, late, removal, draw, synergies,
    tips: tips.slice(0, 2)
  };
}

// ==================== UPDATE 13 (v6.2): INTERACTIVE MATCH REPLAY TIMELINE ====================
export function ensureReplayProfile(profile) {
  if (!Array.isArray(profile.replays)) profile.replays = [];
  return profile.replays;
}

export function saveMatchReplay(profile, replayEntry) {
  const list = ensureReplayProfile(profile);
  if (!replayEntry?.frames?.length) return;
  list.unshift(replayEntry);
  if (list.length > 5) list.length = 5;
}

export function renderReplayScreen(hub) {
  const replays = ensureReplayProfile(hub.profile);
  const selIdx = Math.max(0, Math.min(replays.length - 1, hub.replayIndex || 0));
  const rep = replays[selIdx] || null;
  const fIdx = rep ? Math.max(0, Math.min(rep.frames.length - 1, hub.replayStep || 0)) : 0;
  const frame = rep ? rep.frames[fIdx] : null;

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>🎞️ 매치 리플레이 & 전투 타임라인 복기 (최근 5경기)</h2>
        <div class="sub-stats"><span class="gold-pill">저장된 리플레이 ${replays.length}/5</span></div>
      </div>

      ${!rep ? `
        <div class="mode-hero-stage">
          <div class="mode-hero-card">
            <h2>아직 저장된 리플레이가 없습니다</h2>
            <p>아무 대전이나 1경기 플레이하면 모든 턴과 행동 스냅샷이 자동으로 기록되어 여기서 턴별로 복기할 수 있습니다!</p>
            <button class="tavern-gold-btn" id="btn-rep-go-play">여관 로비로 가서 대전하기</button>
          </div>
        </div>
      ` : `
        <div class="replay-tabs">
          ${replays.map((r, i) => `
            <button class="tavern-chip ${i === selIdx ? 'gold' : ''}" data-rep-idx="${i}">
              ${r.didWin ? '👑 승' : '💀 패'} · ${CLASSES[r.playerClass]?.name || r.playerClass} vs ${r.enemyName} (${r.turns}T)
            </button>
          `).join('')}
        </div>

        <div class="replay-stage">
          <div class="rep-controls">
            <button class="tavern-chip" id="btn-rep-prev" ${fIdx <= 0 ? 'disabled' : ''}>◀ 이전 수</button>
            <input type="range" id="rng-rep-step" min="0" max="${Math.max(0, rep.frames.length - 1)}" value="${fIdx}" style="flex:1">
            <button class="tavern-chip" id="btn-rep-next" ${fIdx >= rep.frames.length - 1 ? 'disabled' : ''}>다음 수 ▶</button>
            <span class="gold-pill" id="rep-step-pill">STEP ${fIdx + 1} / ${rep.frames.length}</span>
          </div>

          <div class="rep-action-banner" id="rep-action-banner">
            <b>TURN ${frame.turn}</b> · ${frame.action}
            ${typeof frame.winProbPct === 'number' ? `<span class="rep-wp-pill">📊 AI 승률 평가: 🔵 ${frame.winProbPct}% vs 🔴 ${100 - frame.winProbPct}%</span>` : ''}
          </div>

          ${rep.frames.length >= 2 ? (() => {
            const w = 640, h = 92, pad = 12;
            const n = rep.frames.length;
            const pts = rep.frames.map((fr, idx) => {
              const x = pad + (idx / Math.max(1, n - 1)) * (w - pad * 2);
              const wp = typeof fr.winProbPct === 'number' ? fr.winProbPct : 50;
              const y = h - pad - (wp / 100) * (h - pad * 2);
              return { x, y, wp, idx, turn: fr.turn, action: fr.action };
            });
            const poly = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
            const curPt = pts[fIdx] || pts[0];
            const swings = [];
            for (let i = 1; i < pts.length; i++) {
              const d = pts[i].wp - pts[i - 1].wp;
              if (Math.abs(d) >= 14) swings.push({ idx: i, delta: d, turn: pts[i].turn, action: pts[i].action });
            }
            swings.sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
            return `
              <div class="rep-chart-box">
                <div class="rep-chart-head">
                  <span>📈 턴별 AI 승률 추이 그래프 (50% 기준선)</span>
                  <div class="rep-swings">
                    ${swings.slice(0, 3).map(sw => `
                      <button class="tavern-chip sm ${sw.delta < 0 ? 'danger' : 'gold'}" data-rep-jump="${sw.idx}" title="${sw.action}">
                        🔎 T${sw.turn} (${sw.delta > 0 ? '+' : ''}${sw.delta}%p)
                      </button>
                    `).join('')}
                  </div>
                </div>
                <svg class="rep-wp-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
                  <line x1="${pad}" y1="${h / 2}" x2="${w - pad}" y2="${h / 2}" stroke="rgba(255,255,255,0.22)" stroke-dasharray="4 4" />
                  <polyline fill="none" stroke="#53d8ff" stroke-width="2.5" points="${poly}" />
                  <circle id="rep-cur-pt" cx="${curPt.x.toFixed(1)}" cy="${curPt.y.toFixed(1)}" r="5.5" fill="#ffd24d" stroke="#fff" stroke-width="2" />
                </svg>
              </div>
            `;
          })() : ''}

          <div class="rep-board-box" id="rep-board-box">
            <div class="rep-side enemy">
              <div class="rep-hero-bar">
                <b>🔴 상대 (${rep.enemyName})</b>
                <span>❤️ ${frame.enHp} ${frame.enArm ? `🛡 ${frame.enArm}` : ''} · 💎 마나 ${frame.enMana} · 🃏 패 ${frame.enHand}장</span>
              </div>
              <div class="rep-units">
                ${frame.enBoard.length ? frame.enBoard.map(u => `<span class="rep-unit-chip enemy">${u}</span>`).join('') : '<small>빈 전장</small>'}
              </div>
            </div>
            <div class="rep-side player">
              <div class="rep-hero-bar">
                <b>🔵 나 (${CLASSES[rep.playerClass]?.name || rep.playerClass})</b>
                <span>❤️ ${frame.plHp} ${frame.plArm ? `🛡 ${frame.plArm}` : ''} · 💎 마나 ${frame.plMana} · 🃏 패 ${frame.plHand}장</span>
              </div>
              <div class="rep-units">
                ${frame.plBoard.length ? frame.plBoard.map(u => `<span class="rep-unit-chip player">${u}</span>`).join('') : '<small>빈 전장</small>'}
              </div>
            </div>
          </div>
        </div>
      `}
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelector('#btn-rep-go-play')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelectorAll('[data-rep-idx]').forEach(b => b.addEventListener('click', () => {
    hub.replayIndex = Number(b.dataset.repIdx);
    hub.replayStep = 0;
    hub.render();
  }));
  hub.root.querySelector('#btn-rep-prev')?.addEventListener('click', () => { hub.replayStep = Math.max(0, fIdx - 1); hub.render(); });
  hub.root.querySelector('#btn-rep-next')?.addEventListener('click', () => { hub.replayStep = Math.min((rep?.frames.length || 1) - 1, fIdx + 1); hub.render(); });
  // Smooth range-scrubber update in-place (NEVER destroy #rng-rep-step mid-drag!)
  hub.root.querySelector('#rng-rep-step')?.addEventListener('input', (ev) => {
    if (!rep) return;
    const step = Math.max(0, Math.min(rep.frames.length - 1, Number(ev.target.value) || 0));
    hub.replayStep = step;
    const fr = rep.frames[step];
    if (!fr) return;
    const prevBtn = hub.root.querySelector('#btn-rep-prev');
    const nextBtn = hub.root.querySelector('#btn-rep-next');
    if (prevBtn) prevBtn.disabled = step <= 0;
    if (nextBtn) nextBtn.disabled = step >= rep.frames.length - 1;
    const pill = hub.root.querySelector('#rep-step-pill');
    if (pill) pill.textContent = `STEP ${step + 1} / ${rep.frames.length}`;
    const banner = hub.root.querySelector('#rep-action-banner');
    if (banner) {
      banner.innerHTML = `<b>TURN ${fr.turn}</b> · ${fr.action}${typeof fr.winProbPct === 'number' ? `<span class="rep-wp-pill">📊 AI 승률 평가: 🔵 ${fr.winProbPct}% vs 🔴 ${100 - fr.winProbPct}%</span>` : ''}`;
    }
    const dot = hub.root.querySelector('#rep-cur-pt');
    if (dot && rep.frames.length >= 2) {
      const w = 640, h = 92, pad = 12;
      const x = pad + (step / Math.max(1, rep.frames.length - 1)) * (w - pad * 2);
      const wp = typeof fr.winProbPct === 'number' ? fr.winProbPct : 50;
      const y = h - pad - (wp / 100) * (h - pad * 2);
      dot.setAttribute('cx', x.toFixed(1));
      dot.setAttribute('cy', y.toFixed(1));
    }
    const box = hub.root.querySelector('#rep-board-box');
    if (box) {
      box.innerHTML = `
        <div class="rep-side enemy">
          <div class="rep-hero-bar">
            <b>🔴 상대 (${rep.enemyName})</b>
            <span>❤️ ${fr.enHp} ${fr.enArm ? `🛡 ${fr.enArm}` : ''} · 💎 마나 ${fr.enMana} · 🃏 패 ${fr.enHand}장</span>
          </div>
          <div class="rep-units">
            ${fr.enBoard.length ? fr.enBoard.map(u => `<span class="rep-unit-chip enemy">${u}</span>`).join('') : '<small>빈 전장</small>'}
          </div>
        </div>
        <div class="rep-side player">
          <div class="rep-hero-bar">
            <b>🔵 나 (${CLASSES[rep.playerClass]?.name || rep.playerClass})</b>
            <span>❤️ ${fr.plHp} ${fr.plArm ? `🛡 ${fr.plArm}` : ''} · 💎 마나 ${fr.plMana} · 🃏 패 ${fr.plHand}장</span>
          </div>
          <div class="rep-units">
            ${fr.plBoard.length ? fr.plBoard.map(u => `<span class="rep-unit-chip player">${u}</span>`).join('') : '<small>빈 전장</small>'}
          </div>
        </div>
      `;
    }
  });
  hub.root.querySelectorAll('[data-rep-jump]').forEach(b => b.addEventListener('click', () => {
    hub.replayStep = Number(b.dataset.repJump);
    hub.render();
  }));
}

// ==================== UPDATE 17 (v6.6): ENCYCLOPEDIA, GOLDEN CRAFT, DISENCHANT & COSMETICS SHOP ====================
export function renderCosmeticsScreen(hub) {
  ensureSeasonPassProfile(hub.profile);
  const cos = hub.profile.cosmetics;
  const tab = hub.cosmeticsTab || 'cosmetics'; // 'cosmetics' | 'encyclopedia'
  const q = (hub.encycSearch || '').trim().toLowerCase();
  const clsFilter = hub.encycClass || 'all';
  const list = COLLECTIBLE_CARDS
    .filter(c => clsFilter === 'all' || c.classId === clsFilter)
    .filter(c => matchesCardSearchQuery(c, q))
    .sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));

  const ownedUnique = COLLECTIBLE_CARDS.filter(c => getOwnedCount(hub.profile, c.id) > 0).length;
  const goldenCnt = Object.keys(hub.profile.goldenCards || {}).filter(k => hub.profile.goldenCards[k]).length;

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>📚 카드 도감 · ✨ 황금 제작 · 🃏 카드 뒷면 & 전장 스킨</h2>
        <div class="sub-stats">
          <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
          <span class="gold-pill dust-pill" id="enc-dust-pill">✨ ${hub.profile.dust} 가루</span>
          <span class="gold-pill" id="enc-prog-pill">📖 도감 ${ownedUnique}/${COLLECTIBLE_CARDS.length} · ✨황금 ${goldenCnt}</span>
        </div>
      </div>

      <div class="modes-class-bar">
        <button class="tavern-chip ${tab === 'cosmetics' ? 'gold' : ''}" data-ctab="cosmetics">🎨 카드 뒷면(${CARD_BACKS.length}종) · 전장 스킨(${BOARD_SKIN_SHOP.length}종) · BGM(${BGM_TRACKS.length}곡)</button>
        <button class="tavern-chip ${tab === 'encyclopedia' ? 'gold' : ''}" data-ctab="encyclopedia">📚 전체 카드 도감 · 황금 제작 · 개별 분해 (${COLLECTIBLE_CARDS.length}종)</button>
        <span class="deck-code-msg" id="enc-notice-msg">${hub.cosNotice || ''}</span>
      </div>

      ${tab === 'cosmetics' ? `
        <div class="cosmetics-scroll">
          <h3 class="art-section-title">🃏 카드 뒷면 상점 & 장착 (${CARD_BACKS.length}종)</h3>
          <div class="modes-card-grid">
            ${CARD_BACKS.map(cb => {
              const owned = cos.ownedCardBacks.includes(cb.id);
              const equipped = cos.cardBack === cb.id;
              return `
                <div class="mode-tile ${equipped ? 'cleared' : ''}">
                  <div class="cb-preview cb-${cb.id}"><div class="hs-card-back" style="position:relative;transform:none;width:62px;height:86px;margin:0 auto"></div></div>
                  <h3>${cb.name}</h3>
                  <p>${cb.desc}</p>
                  <button class="tavern-gold-btn sm" data-buy-cb="${cb.id}" ${equipped ? 'disabled' : ''}>
                    ${equipped ? '✔ 장착 중' : owned ? '장착하기' : `🪙 ${cb.price}G 구매`}
                  </button>
                </div>
              `;
            }).join('')}
          </div>

          <h3 class="art-section-title">🏟️ 전장 스킨 테마 (${BOARD_SKIN_SHOP.length}종)</h3>
          <div class="modes-card-grid">
            ${BOARD_SKIN_SHOP.map(sk => {
              const owned = cos.ownedBoardSkins.includes(sk.id);
              const equipped = cos.boardSkin === sk.id;
              return `
                <div class="mode-tile ${equipped ? 'cleared' : ''}">
                  <h3>${sk.name}</h3>
                  <button class="tavern-gold-btn sm" data-buy-skin="${sk.id}" ${equipped ? 'disabled' : ''}>
                    ${equipped ? '✔ 적용 중' : owned ? '적용하기' : `🪙 ${sk.price}G 구매`}
                  </button>
                </div>
              `;
            }).join('')}
          </div>

          <h3 class="art-section-title">🎵 기본 BGM 트랙 (${BGM_TRACKS.length}곡)</h3>
          <div class="modes-class-bar">
            ${BGM_TRACKS.map(tr => `
              <button class="tavern-chip ${cos.bgmTrack === tr.id ? 'gold' : ''}" data-set-bgm="${tr.id}">${tr.name}</button>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="modes-class-bar">
          <input type="text" class="tavern-search-input" id="inp-encyc-q" value="${hub.encycSearch || ''}" placeholder="🔍 도감 검색 (예: 주문, 무기, 전설, 주문 전설, 우주선...)">
          <button class="tavern-chip sm ${clsFilter === 'all' ? 'gold' : ''}" data-ecls="all">전체</button>
          ${Object.values(CLASSES).filter(c => !c.isBossOnly).map(c => `<button class="tavern-chip sm ${clsFilter === c.id ? 'gold' : ''}" data-ecls="${c.id}">${c.name}</button>`).join('')}
          <button class="tavern-chip sm ${clsFilter === 'neutral' ? 'gold' : ''}" data-ecls="neutral">중립</button>
        </div>
        <div class="collection-grid" id="enc-col-grid" style="flex:1;overflow-y:auto;padding-top:8px">
          ${list.slice(0, hub.encycLimit || 120).map(c => {
            const owned = getOwnedCount(hub.profile, c.id);
            const cap = getCardCap(c);
            const isGolden = !!hub.profile.goldenCards?.[c.id];
            const cCost = CRAFT_COST[c.rarity] || 40;
            const gCost = GOLDEN_CRAFT_COST[c.rarity] || 100;
            const dVal = DISENCHANT_VALUE[c.rarity] || 15;
            return `
              <div class="col-card-wrap ${owned === 0 ? 'locked' : ''}" data-enc-wrap="${c.id}">
                ${renderFullCardHTML({ ...c, baseCost: c.cost, def: c }, { playable: owned > 0, compact: true, isGolden })}
                <div class="col-foot-row" style="flex-wrap:wrap;gap:3px">
                  <span class="col-qty-pill">${owned}/${cap}${isGolden ? ' ✨황금' : ''}</span>
                  ${owned < cap ? `<button class="col-craft-btn" data-enc-craft="${c.id}">제작 ${cCost}</button>` : ''}
                  ${owned > 0 && !isGolden ? `<button class="col-craft-btn" style="background:#94660c" data-enc-gold="${c.id}">✨황금 ${gCost}</button>` : ''}
                  ${owned > 0 && c.isExpansion && !c.isCustomForged ? `<button class="at-reset" data-enc-dis="${c.id}">분해 +${dVal}</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
          ${list.length > (hub.encycLimit || 120) ? `
            <div style="grid-column:1/-1;display:flex;justify-content:center;padding:10px 0;">
              <button class="tavern-gold-btn sm" id="btn-enc-more">📄 도감 더 보기 (+120장 · 남은 ${list.length - (hub.encycLimit || 120)}장)</button>
            </div>
          ` : ''}
        </div>
      `}
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelectorAll('[data-ctab]').forEach(b => b.addEventListener('click', () => { hub.cosmeticsTab = b.dataset.ctab; hub.render(); }));
  hub.root.querySelectorAll('[data-buy-cb]').forEach(b => b.addEventListener('click', () => {
    const res = buyOrEquipCardBack(hub.profile, b.dataset.buyCb);
    hub.cosNotice = res.msg;
    hub.saveProfile();
    hub.audio.play(res.ok ? 'legendary' : 'card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-buy-skin]').forEach(b => b.addEventListener('click', () => {
    const res = buyOrEquipBoardSkin(hub.profile, b.dataset.buySkin);
    hub.cosNotice = res.msg;
    hub.saveProfile();
    hub.audio.play(res.ok ? 'legendary' : 'card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-set-bgm]').forEach(b => b.addEventListener('click', () => {
    hub.setBgmTrack(b.dataset.setBgm);
    hub.cosNotice = `🎵 BGM 트랙 변경 완료!`;
    hub.render();
  }));
  const encInp = hub.root.querySelector('#inp-encyc-q');
  if (encInp) {
    // Korean IME-safe live search in Encyclopedia (NEVER destroy <input>!)
    encInp.addEventListener('input', (ev) => {
      hub.encycSearch = ev.target.value;
      const grid = hub.root.querySelector('#enc-col-grid');
      if (!grid) return;
      const q2 = (hub.encycSearch || '').trim().toLowerCase();
      const filtered = COLLECTIBLE_CARDS
        .filter(c => clsFilter === 'all' || c.classId === clsFilter)
        .filter(c => matchesCardSearchQuery(c, q2))
        .sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));
      grid.innerHTML = filtered.slice(0, 120).map(c => {
        const owned = getOwnedCount(hub.profile, c.id);
        const cap = getCardCap(c);
        const isGolden = !!hub.profile.goldenCards?.[c.id];
        const cCost = CRAFT_COST[c.rarity] || 40;
        const gCost = GOLDEN_CRAFT_COST[c.rarity] || 100;
        const dVal = DISENCHANT_VALUE[c.rarity] || 15;
        return `
          <div class="col-card-wrap ${owned === 0 ? 'locked' : ''}" data-enc-wrap="${c.id}">
            ${renderFullCardHTML({ ...c, baseCost: c.cost, def: c }, { playable: owned > 0, compact: true, isGolden })}
            <div class="col-foot-row" style="flex-wrap:wrap;gap:3px">
              <span class="col-qty-pill">${owned}/${cap}${isGolden ? ' ✨황금' : ''}</span>
              ${owned < cap ? `<button class="col-craft-btn" data-enc-craft="${c.id}">제작 ${cCost}</button>` : ''}
              ${owned > 0 && !isGolden ? `<button class="col-craft-btn" style="background:#94660c" data-enc-gold="${c.id}">✨황금 ${gCost}</button>` : ''}
              ${owned > 0 && c.isExpansion && !c.isCustomForged ? `<button class="at-reset" data-enc-dis="${c.id}">분해 +${dVal}</button>` : ''}
            </div>
          </div>
        `;
      }).join('');
      grid.scrollTop = 0;
      bindEncButtons(grid);
    });
  }
  hub.root.querySelectorAll('[data-ecls]').forEach(b => b.addEventListener('click', () => { hub.encycClass = b.dataset.ecls; hub.encycLimit = 120; hub.render(); }));
  hub.root.querySelector('#btn-enc-more')?.addEventListener('click', () => { hub.encycLimit = (hub.encycLimit || 120) + 120; hub.render(); });
  const patchEncCard = (cid) => {
    const c = CARDS[cid];
    const wrap = hub.root.querySelector(`.col-card-wrap[data-enc-wrap="${cid}"]`);
    if (c && wrap) {
      const owned = getOwnedCount(hub.profile, cid);
      const cap = getCardCap(c);
      const isGolden = !!hub.profile.goldenCards?.[cid];
      const cCost = CRAFT_COST[c.rarity] || 40;
      const gCost = GOLDEN_CRAFT_COST[c.rarity] || 100;
      const dVal = DISENCHANT_VALUE[c.rarity] || 15;
      wrap.classList.toggle('locked', owned === 0);
      const cardEl = wrap.querySelector('.hs-card');
      if (cardEl) {
        cardEl.classList.toggle('playable', owned > 0);
        cardEl.classList.toggle('is-golden', isGolden);
      }
      const foot = wrap.querySelector('.col-foot-row');
      if (foot) {
        foot.innerHTML = `
          <span class="col-qty-pill">${owned}/${cap}${isGolden ? ' ✨황금' : ''}</span>
          ${owned < cap ? `<button class="col-craft-btn" data-enc-craft="${c.id}">제작 ${cCost}</button>` : ''}
          ${owned > 0 && !isGolden ? `<button class="col-craft-btn" style="background:#94660c" data-enc-gold="${c.id}">✨황금 ${gCost}</button>` : ''}
          ${owned > 0 && c.isExpansion && !c.isCustomForged ? `<button class="at-reset" data-enc-dis="${c.id}">분해 +${dVal}</button>` : ''}
        `;
        bindEncButtons(foot);
      }
    }
    const dustEl = hub.root.querySelector('#enc-dust-pill');
    if (dustEl) dustEl.textContent = `✨ ${hub.profile.dust} 가루`;
    const progEl = hub.root.querySelector('#enc-prog-pill');
    if (progEl) {
      const uq = COLLECTIBLE_CARDS.filter(x => getOwnedCount(hub.profile, x.id) > 0).length;
      const gc = Object.keys(hub.profile.goldenCards || {}).filter(k => hub.profile.goldenCards[k]).length;
      progEl.textContent = `📖 도감 ${uq}/${COLLECTIBLE_CARDS.length} · ✨황금 ${gc}`;
    }
    const msgEl = hub.root.querySelector('#enc-notice-msg');
    if (msgEl) msgEl.textContent = hub.cosNotice || '';
  };

  const bindEncButtons = (scope) => {
    scope.querySelectorAll('[data-enc-craft]').forEach(b => b.addEventListener('click', () => {
      const cid = b.dataset.encCraft;
      const res = craftCardWithDust(hub.profile, cid);
      hub.cosNotice = res.ok ? `✨ 제작 완료 (-${res.cost} 가루)` : `❌ ${res.reason}`;
      hub.saveProfile();
      hub.audio.play(res.ok ? 'legendary' : 'card_draw');
      patchEncCard(cid);
    }));
    scope.querySelectorAll('[data-enc-gold]').forEach(b => b.addEventListener('click', () => {
      const cid = b.dataset.encGold;
      const res = craftGoldenCard(hub.profile, cid);
      hub.cosNotice = res.ok ? `🌟 황금 카드 업그레이드 완료 (-${res.cost} 가루)!` : `❌ ${res.reason}`;
      hub.saveProfile();
      hub.audio.play(res.ok ? 'legendary' : 'card_draw');
      patchEncCard(cid);
    }));
    scope.querySelectorAll('[data-enc-dis]').forEach(b => b.addEventListener('click', () => {
      const cid = b.dataset.encDis;
      const res = disenchantCardWithDust(hub.profile, cid);
      hub.cosNotice = res.ok ? `♻️ 분해 완료 (+${res.refund} 가루)` : `❌ ${res.reason}`;
      hub.saveProfile();
      hub.audio.play('coin');
      patchEncCard(cid);
    }));
  };
  bindEncButtons(hub.root);
}

// ==================== UPDATE 18 (v6.7) & UPDATE 20 (v6.9 -> v7.9.7): SEASON PASS Lv.1~50 & FULL SAVE BACKUP/RESTORE ====================
export function exportProfileJson(profile, opts = {}) {
  const { compact = false, includeReplays = true, customCards = getCustomCardsList(), customArtMap = null } = opts;
  const profCopy = includeReplays
    ? profile
    : { ...profile, replays: undefined, matchReplays: undefined };
  const payload = {
    version: '9.0.0',
    exportedAt: new Date().toISOString(),
    profile: profCopy,
    customCards: Array.isArray(customCards) ? customCards : []
  };
  if (customArtMap && Object.keys(customArtMap).length > 0) {
    payload.customArt = customArtMap;
  }
  return compact ? JSON.stringify(payload) : JSON.stringify(payload, null, 2);
}

export async function exportFullBackupJson(profile, { includeArt = true, compact = false, includeReplays = true } = {}) {
  const customCards = getCustomCardsList();
  const customArtMap = includeArt ? await customArt.exportAllAsDataUrls() : null;
  const json = exportProfileJson(profile, { compact, includeReplays, customCards, customArtMap });
  return {
    json,
    customCardCount: customCards.length,
    customArtCount: customArtMap ? Object.keys(customArtMap).length : 0
  };
}

function sanitizeJsonInput(rawText) {
  let s = String(rawText || '');
  // Remove UTF-8 BOM and zero-width characters (often added by mobile messengers/notes)
  s = s.replace(/^\uFEFF/, '').replace(/[\u200B-\u200D\u2060]/g, '').trim();
  // Strip accidental markdown code fences
  if (s.startsWith('```')) {
    s = s.replace(/^```[a-zA-Z]*\s*/, '').replace(/\s*```$/, '').trim();
  }
  // Normalize curly/smart quotes only if standard parse fails later (handled in fallback)
  return s;
}

function tryParseJsonRobust(rawText) {
  const cleaned = sanitizeJsonInput(rawText);
  if (!cleaned) {
    return { ok: false, msg: '백업 JSON이 비어 있습니다. 파일을 선택하거나 텍스트를 붙여넣어 주세요.' };
  }
  const attempts = [
    cleaned,
    // Extract outermost { ... } if user pasted extra chat header/footer text
    (() => {
      const a = cleaned.indexOf('{');
      const b = cleaned.lastIndexOf('}');
      return (a >= 0 && b > a) ? cleaned.slice(a, b + 1) : null;
    })(),
    // Normalize smart quotes from iOS/Android notes or KakaoTalk
    cleaned.replace(/[“”]/g, '"').replace(/[‘’]/g, "'"),
    (() => {
      const norm = cleaned.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
      const a = norm.indexOf('{');
      const b = norm.lastIndexOf('}');
      return (a >= 0 && b > a) ? norm.slice(a, b + 1) : null;
    })()
  ].filter(Boolean);

  let lastErr = null;
  for (const candidate of attempts) {
    try {
      return { ok: true, parsed: JSON.parse(candidate) };
    } catch (e) {
      lastErr = e;
    }
  }

  const msg = String(lastErr?.message || lastErr || '');
  const looksTruncated = cleaned.startsWith('{') && (!cleaned.endsWith('}') || /Unexpected end|Unterminated|EOF/i.test(msg));
  if (looksTruncated) {
    return {
      ok: false,
      msg: 'JSON이 끝까지 복사되지 않고 중간에 잘렸습니다! (카톡/메신저 글자 수 제한 가능) 👉 위 "📂 JSON 파일 불러오기" 버튼으로 파일째 복원하거나, PC에서 "📋 경량 텍스트 복사"를 사용해 주세요.'
    };
  }
  return { ok: false, msg: `JSON 파싱 실패: ${msg}` };
}

export function importProfileJson(rawText) {
  const res = tryParseJsonRobust(rawText);
  if (!res.ok) return res;
  const parsed = res.parsed;
  const prof = parsed?.profile && typeof parsed.profile === 'object' ? parsed.profile : parsed;
  if (!prof || typeof prof !== 'object' || (typeof prof.gold !== 'number' && typeof prof.elo !== 'number' && !prof.collection)) {
    return { ok: false, msg: '올바른 ASTRAL HEARTH 백업 JSON 형식이 아닙니다.' };
  }
  return {
    ok: true,
    profile: prof,
    customCards: Array.isArray(parsed?.customCards) ? parsed.customCards : [],
    customArt: parsed?.customArt && typeof parsed.customArt === 'object' ? parsed.customArt : null
  };
}

export function renderSeasonPassScreen(hub) {
  const sp = ensureSeasonPassProfile(hub.profile);
  const info = getSeasonPassLevel(hub.profile);
  const pct = Math.min(100, Math.round((info.currXp / info.nextXp) * 100));
  const customCardCnt = getCustomCardsList().length;
  const customArtCnt = customArt.getCustomCount();

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>🎖️ 여관 시즌 패스 (Lv.${info.level}/${MAX_PASS_LEVEL}) & 💾 데이터 백업·이전</h2>
        <div class="sub-stats">
          <span class="gold-pill">⭐ Lv.${info.level} (${info.currXp}/${info.nextXp} XP)</span>
          <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
          <span class="gold-pill dust-pill">✨ ${hub.profile.dust} 가루</span>
        </div>
      </div>

      <div class="pass-progress-box">
        <div class="les-top">
          <span><b>🎖️ 현재 시즌 패스 레벨: Lv.${info.level}</b> (누적 ${info.totalXp} XP · 모든 대전·퀘스트·레이드·타워에서 XP 자동 적립!)</span>
          <span>${info.currXp} / ${info.nextXp} XP</span>
        </div>
        <div class="les-bar big" style="--tier-col:#ffd24d"><div style="width:${pct}%"></div></div>
        ${hub.passNotice ? `<div class="deck-code-msg" style="margin-top:6px">${hub.passNotice}</div>` : ''}
      </div>

      <!-- FULL SAVE BACKUP / RESTORE (Profile + Custom Art + 1-Tap File Import!) -->
      <div class="backup-panel" id="backup-panel">
        <h3>💾 전체 데이터 백업 & 기기 이전 (프로필 + 커스텀 일러스트 ${customArtCnt}장)</h3>
        <div class="backup-actions" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <button class="tavern-gold-btn sm" id="btn-export-full">📤 전체 백업 파일 저장 (프로필+일러스트)</button>
          <button class="tavern-chip gold" id="btn-export-lite">📋 경량 텍스트 복사 (카톡/클립보드용 · 잘림 없음)</button>
          <button class="tavern-gold-btn sm" id="btn-import-file">📂 JSON 백업 파일 불러오기 (추천 · 1탭 복원)</button>
          <input type="file" id="inp-import-json-file" accept=".json,application/json,text/plain" hidden />
          <button class="tavern-chip" id="btn-import-json">📥 아래 JSON 붙여넣어 복원</button>
        </div>
        <textarea id="txt-backup-json" rows="4" class="backup-textarea" placeholder="파일 불러오기를 쓰면 붙여넣기 없이 바로 복원됩니다! 텍스트로 옮길 때는 '📋 경량 텍스트 복사' 결과를 여기에 붙여넣으세요..."></textarea>
      </div>

      <div class="pass-grid">
        ${SEASON_PASS_TIERS.map(t => {
          const unlocked = info.level >= t.level;
          const claimed = sp.claimedLevels.includes(t.level);
          return `
            <div class="pass-tile ${claimed ? 'claimed' : unlocked ? 'ready' : 'locked'}">
              <div class="pt-lv">LV.${t.level}</div>
              <div class="pt-lbl">${t.label}</div>
              ${claimed
                ? '<span class="ach-done-tag">✔ 수령 완료</span>'
                : unlocked
                  ? `<button class="tavern-gold-btn sm" data-claim-pass="${t.level}">🎁 수령</button>`
                  : `<span class="ach-lock-tag">🔒 Lv.${t.level}</span>`}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  const txtEl = hub.root.querySelector('#txt-backup-json');
  if (txtEl && hub.backupText) txtEl.value = hub.backupText;

  if (hub.scrollToBackup) {
    hub.scrollToBackup = false;
    hub.root.querySelector('#backup-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const applyRestoredBackup = async (rawText, sourceLabel) => {
    const res = importProfileJson(rawText);
    if (!res.ok) {
      hub.passNotice = `❌ ${res.msg}`;
      hub.render();
      return;
    }
    hub.restoreFullProfile(res.profile);
    restoreCustomCards();
    const artCnt = res.customArt ? await customArt.importAllFromDataUrls(res.customArt) : 0;
    const extraTxt = artCnt > 0 ? ` + 커스텀 일러스트 ${artCnt}장` : '';
    hub.passNotice = `✅ ${sourceLabel} 복원 완료! 골드·가루·덱·ELO·컬렉션${extraTxt} 모두 복구되었습니다!`;
    hub.backupText = '';
    hub.audio.play('victory');
    hub.render();
  };

  const triggerDownloadFile = (filename, content) => {
    // Native Android APK bridge writes directly to Galaxy Downloads folder!
    if (window.AndroidBridge && typeof window.AndroidBridge.saveBackupFile === 'function') {
      try {
        const ok = window.AndroidBridge.saveBackupFile(filename, content);
        if (ok) return 'android_downloads';
      } catch (_) {}
    }
    try {
      const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return 'browser_download';
    } catch (_) {
      return 'failed';
    }
  };

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelectorAll('[data-claim-pass]').forEach(b => b.addEventListener('click', () => {
    const res = claimSeasonPassTier(hub.profile, Number(b.dataset.claimPass));
    hub.passNotice = res.msg;
    hub.saveProfile();
    hub.audio.play(res.ok ? 'victory' : 'card_draw');
    hub.render();
  }));

  // 1) Full File Export (Profile + Replays + Custom Cards + Custom Art)
  hub.root.querySelector('#btn-export-full')?.addEventListener('click', async () => {
    hub.passNotice = '⏳ 전체 백업 파일 생성 중 (커스텀 일러스트 포함)...';
    hub.render();
    try {
      const { json, customCardCount, customArtCount } = await exportFullBackupJson(hub.profile, {
        includeArt: true,
        compact: true,
        includeReplays: true
      });
      const stamp = new Date().toISOString().slice(0, 10);
      const fname = `astral-hearth-backup-${stamp}.json`;
      const dlMode = triggerDownloadFile(fname, json);
      const sizeKb = (json.length / 1024).toFixed(1);
      // Only push into clipboard/textarea if reasonably sized (< 250 KB) so browser/OS clipboard never truncates silently
      if (json.length < 250 * 1024) {
        hub.backupText = json;
        try { await navigator.clipboard?.writeText(json); } catch (_) {}
      } else {
        hub.backupText = '';
      }
      const where = dlMode === 'android_downloads' ? '갤럭시 다운로드(Download) 폴더에 저장됨' : `파일(${fname}) 다운로드 완료`;
      hub.passNotice = `💾 전체 백업 ${where}! (${sizeKb} KB · 제작카드 ${customCardCount}장 · 일러스트 ${customArtCount}장) — 다른 기기에서 "📂 JSON 백업 파일 불러오기"로 복원하세요!`;
      hub.audio.play('coin');
    } catch (e) {
      hub.passNotice = `❌ 백업 생성 실패: ${e?.message || e}`;
    }
    hub.render();
  });

  // 2) Lightweight Compact Text Export (Zero truncation on KakaoTalk / Clipboard!)
  hub.root.querySelector('#btn-export-lite')?.addEventListener('click', async () => {
    const { json, customCardCount } = await exportFullBackupJson(hub.profile, {
      includeArt: false,
      compact: true,
      includeReplays: false
    });
    hub.backupText = json;
    let copied = false;
    try { await navigator.clipboard?.writeText(json); copied = true; } catch (_) {}
    const sizeKb = (json.length / 1024).toFixed(1);
    hub.passNotice = `📋 경량 백업 텍스트 ${copied ? '클립보드 복사 완료' : '생성 완료'}! (${sizeKb} KB · 제작카드 ${customCardCount}장 포함, 카톡 붙여넣기 최적화)`;
    hub.audio.play('coin');
    hub.render();
  });

  // 3) 1-Tap File Import
  const fileInput = hub.root.querySelector('#inp-import-json-file');
  hub.root.querySelector('#btn-import-file')?.addEventListener('click', () => {
    fileInput?.click();
  });
  fileInput?.addEventListener('change', async (ev) => {
    const file = ev.target?.files?.[0];
    if (!file) return;
    hub.passNotice = `⏳ "${file.name}" 불러오는 중...`;
    hub.render();
    try {
      const text = await file.text();
      await applyRestoredBackup(text, `파일(${file.name})`);
    } catch (e) {
      hub.passNotice = `❌ 파일 읽기 실패: ${e?.message || e}`;
      hub.render();
    }
  });

  // 4) Text Paste Import
  hub.root.querySelector('#btn-import-json')?.addEventListener('click', async () => {
    const raw = hub.root.querySelector('#txt-backup-json')?.value || '';
    await applyRestoredBackup(raw, '텍스트 JSON');
  });
}
