// ASTRAL HEARTH — Update 4 (v7.3): ASTRAL BATTLEGROUNDS Interactive Tabletop UI
import {
  BG_HEROES, BG_TRIBE_META, ensureBgProfile, startBgHeroSelection, selectBgHero,
  bgBuyMinion, bgPlayFromHand, bgPickDiscover, bgSellMinion, bgMoveBoardMinion,
  bgRerollShop, bgToggleFreeze, bgUpgradeTavern, bgUseHeroPower,
  bgStartCombatAndResolve, bgAdvanceToNextRound
} from '../data/battlegroundsSystem.js';
import { grantSeasonXp } from '../data/seasonPassSystem.js';

function renderBgUnitCard(u, kind = 'board', idx = 0, total = 1) {
  if (u.isTripleReward) {
    return `
      <div class="bg-unit triple-reward" data-bg-play="${u.uid}">
        <div class="bgu-tier">🎁 ${u.rewardTier}★</div>
        <img src="${u.art}" alt="${u.name}">
        <div class="bgu-name">${u.name}</div>
        <div class="bgu-desc">${u.desc}</div>
        <div class="bgu-btn-hint">클릭해 발견!</div>
      </div>
    `;
  }
  const tr = BG_TRIBE_META[u.tribe] || BG_TRIBE_META.neutral;
  const kwIcons = [
    u.taunt ? '🛡' : '',
    u.divineShield ? '✨' : '',
    u.poisonous ? '☠' : '',
    u.reborn ? '♻️' : '',
    u.windfury ? '🌪' : '',
    u.cleave ? '⚡광역' : '',
    u.critical ? '💥치명' : ''
  ].filter(Boolean).join(' ');

  return `
    <div class="bg-unit ${kind} ${u.golden ? 'is-golden' : ''}"
         ${kind === 'shop' ? `data-bg-buy="${u.uid}"` : kind === 'hand' ? `data-bg-play="${u.uid}"` : ''}
         title="${u.name} (${u.atk}/${u.hp}) · ${tr.name} · ${u.desc}">
      <div class="bgu-tier" style="color:${tr.color}">${u.tier}★ ${tr.icon}</div>
      <img src="${u.art}" alt="${u.name}" draggable="false">
      <div class="bgu-name">${u.name}</div>
      ${kwIcons ? `<div class="bgu-kws">${kwIcons}</div>` : ''}
      <div class="bgu-desc">${u.desc || tr.name}</div>
      <div class="bgu-stats">
        <span class="bgu-atk">${u.atk}</span>
        <span class="bgu-hp">${u.hp}</span>
      </div>
      ${kind === 'board' ? `
        <div class="bgu-actions">
          ${idx > 0 ? `<button class="bgu-act" data-bg-move="${u.uid}" data-dir="-1" title="왼쪽 이동">◀</button>` : ''}
          <button class="bgu-act sell" data-bg-sell="${u.uid}" title="판매 (+${1 + (u.extraSellGold || 0)}G)">🪙판매</button>
          ${idx < total - 1 ? `<button class="bgu-act" data-bg-move="${u.uid}" data-dir="1" title="오른쪽 이동">▶</button>` : ''}
        </div>
      ` : kind === 'shop' ? '<div class="bgu-btn-hint">🪙 3G 고용</div>' : '<div class="bgu-btn-hint">클릭해 배치</div>'}
    </div>
  `;
}

export function renderBattlegroundsScreen(hub) {
  const bg = ensureBgProfile(hub.profile);
  const run = bg.activeRun;

  // 1) Lobby / Start Screen
  if (!run) {
    hub.root.innerHTML = `
      <div class="tavern-subscreen">
        <div class="sub-header">
          <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
          <h2>♟️ 선술집 전장 (ASTRAL BATTLEGROUNDS · 8인 오토배틀러)</h2>
          <div class="sub-stats">
            <span class="gold-pill">🏅 전장 MMR ${bg.mmr} (최고 ${bg.peakMmr})</span>
            <span class="gold-pill">🏆 1등 ${bg.wins}회 · Top4 ${bg.top4}/${bg.games}</span>
          </div>
        </div>
        <div class="mode-hero-stage">
          <div class="mode-hero-card bg-hero-card" style="background-image:linear-gradient(rgba(16,10,6,0.78), rgba(16,10,6,0.88)), url('./assets/art/bg_tavern_banner.jpg'); background-size:cover; background-position:center;">
            <div class="mhc-badge">NEW MODE #9 · FREE ENTRY · 8-PLAYER AUTOBATTLER</div>
            <h2>선술집에서 군단을 고용하고 황금 트리플을 완성하세요!</h2>
            <p>
              매 라운드 <b>골드(3G→10G)</b>로 1★~6★ 하수인을 고용·판매·강화하고, 같은 하수인 3장을 모으면 <b>✨ 황금 트리플 합체 + 상위 단계 발견 보상</b>이 터집니다!<br>
              야수·기계·용족·악마·언데드·멀록 6대 종족 시너지와 치명·광역베기·환생·독성 조합으로 8인 최후의 1인이 되어보세요!
            </p>
            <button class="tavern-gold-btn lg" id="btn-bg-new">♟️ 선술집 전장 입장 (무료!)</button>
          </div>
        </div>
      </div>
    `;
    hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
    hub.root.querySelector('#btn-bg-new')?.addEventListener('click', () => {
      hub.audio.play('end_turn');
      startBgHeroSelection(hub.profile);
      hub.saveProfile();
      hub.render();
    });
    return;
  }

  // 2) Hero Selection (3 Choices)
  if (run.status === 'pick_hero') {
    const choices = run.heroChoices.map(id => BG_HEROES.find(h => h.id === id)).filter(Boolean);
    hub.root.innerHTML = `
      <div class="tavern-subscreen">
        <div class="sub-header">
          <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
          <h2>♟️ 선술집 전장 — 영웅 선택 (3택 1)</h2>
          <div class="sub-stats"><span class="gold-pill">🏅 MMR ${bg.mmr}</span></div>
        </div>
        <div class="bg-hero-pick-grid">
          ${choices.map(h => `
            <button class="bg-hero-tile" data-bg-hero="${h.id}">
              <img src="${h.art}" alt="${h.name}">
              <h3>${h.name}</h3>
              <div class="bgh-stats">❤️ ${h.hp} · 🛡 ${h.armor}</div>
              <div class="bgh-hp"><b>${h.hpName}</b><p>${h.hpDesc}</p></div>
              <span class="tavern-gold-btn sm">이 영웅으로 출전!</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => { bg.activeRun = null; hub.saveProfile(); hub.open('lobby'); });
    hub.root.querySelectorAll('[data-bg-hero]').forEach(btn => {
      btn.addEventListener('click', () => {
        hub.audio.play('legendary');
        selectBgHero(hub.profile, btn.dataset.bgHero);
        hub.bgCombatStep = 0;
        hub.saveProfile();
        hub.render();
      });
    });
    return;
  }

  // 3) Ended Screen
  if (run.status === 'ended' && run.finalResult) {
    const fr = run.finalResult;
    hub.root.innerHTML = `
      <div class="tavern-subscreen">
        <div class="sub-header">
          <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
          <h2>♟️ 선술집 전장 최종 결과</h2>
          <div class="sub-stats"><span class="gold-pill">🏅 MMR ${fr.newMmr} (${fr.mmrDelta >= 0 ? '+' : ''}${fr.mmrDelta})</span></div>
        </div>
        <div class="mode-hero-stage">
          <div class="mode-hero-card">
            <div class="mhc-badge">${fr.place === 1 ? '👑 1ST PLACE CHAMPION!' : fr.place <= 4 ? `🏆 TOP 4 (#${fr.place}위)` : `💀 #${fr.place}위 탈락`}</div>
            <h2>최종 순위: ${fr.place}위 / 8명!</h2>
            <p>
              전장 MMR: <b>${fr.newMmr}</b> (${fr.mmrDelta >= 0 ? `+${fr.mmrDelta}` : fr.mmrDelta})<br>
              획득 보상: 🪙 <b>+${fr.goldEarned}G</b> · ✨ <b>+${fr.dustEarned} 가루</b> · 🎖️ 시즌 XP +${fr.place <= 4 ? 75 : 35}
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="tavern-gold-btn lg" id="btn-bg-again">♟️ 새 전장 시작</button>
              <button class="tavern-chip" id="btn-bg-exit">여관으로 돌아가기</button>
            </div>
          </div>
        </div>
      </div>
    `;
    const finishExit = (again) => {
      bg.activeRun = null;
      if (again) startBgHeroSelection(hub.profile);
      hub.saveProfile();
      if (again) hub.render(); else hub.open('lobby');
    };
    hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => finishExit(false));
    hub.root.querySelector('#btn-bg-exit')?.addEventListener('click', () => finishExit(false));
    hub.root.querySelector('#btn-bg-again')?.addEventListener('click', () => finishExit(true));
    return;
  }

  // 4) Combat Replay View
  if (run.status === 'combat' && run.lastCombat) {
    const lc = run.lastCombat;
    const stepIdx = Math.max(0, Math.min(lc.steps.length - 1, hub.bgCombatStep || 0));
    const cur = lc.steps[stepIdx];
    const isLast = stepIdx >= lc.steps.length - 1;

    hub.root.innerHTML = `
      <div class="tavern-subscreen bg-screen">
        <div class="sub-header">
          <h2>⚔️ 선술집 전장 라운드 ${run.round} — 자동 전투! (vs ${lc.oppName})</h2>
          <div class="sub-stats">
            <span class="gold-pill">STEP ${stepIdx + 1} / ${lc.steps.length}</span>
            ${!isLast ? '<button class="tavern-chip" id="btn-bg-step-next">다음 충돌 ▶</button><button class="tavern-chip gold" id="btn-bg-step-skip">⚡ 결과 즉시 보기</button>' : ''}
            ${isLast ? '<button class="tavern-gold-btn" id="btn-bg-next-round">다음 고용 라운드 →</button>' : ''}
          </div>
        </div>
        <div class="bg-combat-banner">${cur.msg}</div>
        <div class="bg-combat-arena">
          <div class="bg-combat-row enemy">
            <div class="bg-row-label">🔴 ${lc.oppName} 전장</div>
            <div class="bg-units-row">
              ${cur.opp.length ? cur.opp.map(u => renderBgUnitCard(u, 'combat')).join('') : '<div class="board-empty-hint">전멸!</div>'}
            </div>
          </div>
          <div class="bg-combat-row player">
            <div class="bg-row-label">🔵 내 전장</div>
            <div class="bg-units-row">
              ${cur.my.length ? cur.my.map(u => renderBgUnitCard(u, 'combat')).join('') : '<div class="board-empty-hint">전멸!</div>'}
            </div>
          </div>
        </div>
      </div>
    `;

    // Auto-play combat steps smoothly every 480ms!
    if (hub._bgTimer) { clearTimeout(hub._bgTimer); hub._bgTimer = null; }
    if (!isLast) {
      hub._bgTimer = setTimeout(() => {
        if (hub.screen === 'battlegrounds' && bg.activeRun?.status === 'combat') {
          hub.bgCombatStep = stepIdx + 1;
          hub.render();
        }
      }, 480);
    }

    hub.root.querySelector('#btn-bg-step-next')?.addEventListener('click', () => {
      if (hub._bgTimer) clearTimeout(hub._bgTimer);
      hub.bgCombatStep = Math.min(lc.steps.length - 1, stepIdx + 1);
      hub.render();
    });
    hub.root.querySelector('#btn-bg-step-skip')?.addEventListener('click', () => {
      if (hub._bgTimer) clearTimeout(hub._bgTimer);
      hub.bgCombatStep = lc.steps.length - 1;
      hub.render();
    });
    hub.root.querySelector('#btn-bg-next-round')?.addEventListener('click', () => {
      if (hub._bgTimer) clearTimeout(hub._bgTimer);
      const next = bgAdvanceToNextRound(hub.profile);
      if (run.status === 'ended' && next) {
        grantSeasonXp(hub.profile, next.place <= 4 ? 75 : 35);
      }
      hub.saveProfile();
      hub.render();
    });
    return;
  }

  // 5) Main Recruit Phase Tabletop
  const myHero = BG_HEROES.find(h => h.id === run.heroId) || BG_HEROES[0];
  const me = run.roster[0];
  const sortedRoster = [...run.roster].sort((a, b) => (b.alive - a.alive) || ((b.hp + b.armor) - (a.hp + a.armor)));
  const nextOpp = run.roster.find(r => r.id === run.nextOppId);

  hub.root.innerHTML = `
    <div class="tavern-subscreen bg-screen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관 (진행 저장)</button>
        <h2>♟️ 선술집 전장 · R${run.round} · 선술집 ${run.shopTier}★</h2>
        <div class="sub-stats">
          <span class="gold-pill">❤️ ${me.hp}${me.armor ? ` + 🛡${me.armor}` : ''}</span>
          <span class="gold-pill">🪙 골드 ${run.gold}/${run.maxGold}G</span>
          <span class="gold-pill">다음 상대: ${nextOpp?.name || '결승'}</span>
          <button class="tavern-chip danger sm" id="btn-bg-quit">기권</button>
        </div>
      </div>

      <div class="bg-layout">
        <!-- Left 8-Player Standings Sidebar -->
        <div class="bg-roster-col">
          <h4>👥 8인 순위</h4>
          ${sortedRoster.map((r, i) => `
            <div class="bg-roster-row ${r.isPlayer ? 'is-me' : ''} ${r.id === run.nextOppId ? 'next-opp' : ''} ${!r.alive ? 'dead' : ''}">
              <span class="br-rank">#${i + 1}</span>
              <img src="${r.art}" alt="${r.name}">
              <div class="br-info">
                <b>${r.isPlayer ? '🔵 ' : ''}${r.name}</b>
                <small>${r.alive ? `❤️${r.hp}${r.armor ? `+${r.armor}` : ''} · ${r.tier}★` : '💀 탈락'}</small>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Main Tavern Shop + My Board + Hand -->
        <div class="bg-main-col">
          <!-- Shop Controls -->
          <div class="bg-controls-bar">
            <button class="tavern-chip gold" id="btn-bg-upgrade" ${run.shopTier >= 6 || run.gold < run.upgradeCost ? 'disabled' : ''}>
              ${run.shopTier >= 6 ? '👑 최대 6★ 달성' : `⬆️ ${run.shopTier + 1}★ 강화 (${run.upgradeCost}G)`}
            </button>
            <button class="tavern-chip" id="btn-bg-reroll" ${run.gold < 1 ? 'disabled' : ''}>🔄 새로고침 (1G)</button>
            <button class="tavern-chip ${run.shopFrozen ? 'gold' : ''}" id="btn-bg-freeze">${run.shopFrozen ? '❄️ 빙결됨 (해제)' : '❄️ 빙결 (0G)'}</button>
            <button class="tavern-chip ${!myHero.passive && !run.hpUsed && run.gold >= myHero.hpCost ? 'gold' : ''}" id="btn-bg-hp" ${myHero.passive || run.hpUsed || run.gold < myHero.hpCost ? 'disabled' : ''} title="${myHero.hpDesc}">
              ⚡ ${myHero.hpName} (${myHero.passive ? '패시브' : `${myHero.hpCost}G`})
            </button>
            <button class="tavern-gold-btn" id="btn-bg-fight" style="margin-left:auto">⚔️ 전투 개시!</button>
          </div>

          <!-- Bob's Tavern Shop -->
          <div class="bg-zone shop ${run.shopFrozen ? 'frozen' : ''}">
            <div class="bg-zone-label">🍺 선술집 상점 (${run.shopTier}★ · 클릭해 3G 고용) ${run.shopFrozen ? '❄️ 빙결됨' : ''}</div>
            <div class="bg-units-row">
              ${run.shop.length ? run.shop.map(u => renderBgUnitCard(u, 'shop')).join('') : '<div class="board-empty-hint">상점이 비었습니다 — 🔄 새로고침하세요!</div>'}
            </div>
          </div>

          <!-- My 7-Slot Board -->
          <div class="bg-zone my-board">
            <div class="bg-zone-label">⚔️ 내 전장 (${run.board.length}/7 · 왼쪽부터 순서대로 공격!)</div>
            <div class="bg-units-row">
              ${run.board.length ? run.board.map((u, i) => renderBgUnitCard(u, 'board', i, run.board.length)).join('') : '<div class="board-empty-hint">상점에서 하수인을 고용한 뒤 손패에서 클릭해 배치하세요!</div>'}
            </div>
          </div>

          <!-- My Hand -->
          <div class="bg-zone my-hand">
            <div class="bg-zone-label">🃏 내 손패 (${run.hand.length}/10 · 클릭해 전장 배치 · 3장 모으면 자동 ✨황금 트리플!)</div>
            <div class="bg-units-row compact">
              ${run.hand.length ? run.hand.map(u => renderBgUnitCard(u, 'hand')).join('') : '<div class="board-empty-hint">손패가 비어 있습니다</div>'}
            </div>
          </div>
          ${run.log?.[0] ? `<div class="bg-log-strip">📢 ${run.log[0]}</div>` : ''}
        </div>
      </div>

      ${run.discoverReward ? `
        <div class="hs-modal-backdrop">
          <div class="hs-mulligan-box">
            <h2>🎁 ${run.discoverReward.tier}★ 황금 트리플 발견 보상!</h2>
            <p>손으로 가져올 상위 단계 하수인 1장을 선택하세요!</p>
            <div class="bg-units-row">
              ${run.discoverReward.options.map(o => `
                <div data-bg-disc="${o.uid}" style="cursor:pointer">${renderBgUnitCard(o, 'hand')}</div>
              `).join('')}
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => { hub.saveProfile(); hub.open('lobby'); });
  hub.root.querySelector('#btn-bg-quit')?.addEventListener('click', () => { bg.activeRun = null; hub.saveProfile(); hub.render(); });
  hub.root.querySelector('#btn-bg-upgrade')?.addEventListener('click', () => { hub.audio.play('armor'); bgUpgradeTavern(run); hub.saveProfile(); hub.render(); });
  hub.root.querySelector('#btn-bg-reroll')?.addEventListener('click', () => { hub.audio.play('card_draw'); bgRerollShop(run); hub.saveProfile(); hub.render(); });
  hub.root.querySelector('#btn-bg-freeze')?.addEventListener('click', () => { hub.audio.play('board_click'); bgToggleFreeze(run); hub.saveProfile(); hub.render(); });
  hub.root.querySelector('#btn-bg-hp')?.addEventListener('click', () => { hub.audio.play('spell_cast'); bgUseHeroPower(run); hub.saveProfile(); hub.render(); });
  hub.root.querySelector('#btn-bg-fight')?.addEventListener('click', () => {
    hub.audio.play('end_turn');
    bgStartCombatAndResolve(hub.profile);
    hub.bgCombatStep = 0;
    hub.saveProfile();
    hub.render();
  });
  hub.root.querySelectorAll('[data-bg-buy]').forEach(el => el.addEventListener('click', () => {
    const r = bgBuyMinion(run, el.dataset.bgBuy);
    if (r.ok) { hub.audio.play(r.tripled ? 'legendary' : 'coin'); hub.saveProfile(); hub.render(); }
  }));
  hub.root.querySelectorAll('[data-bg-play]').forEach(el => el.addEventListener('click', () => {
    const r = bgPlayFromHand(run, el.dataset.bgPlay);
    if (r.ok) { hub.audio.play('card_slam'); hub.saveProfile(); hub.render(); }
  }));
  hub.root.querySelectorAll('[data-bg-sell]').forEach(btn => btn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (bgSellMinion(run, btn.dataset.bgSell).ok) { hub.audio.play('coin'); hub.saveProfile(); hub.render(); }
  }));
  hub.root.querySelectorAll('[data-bg-move]').forEach(btn => btn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (bgMoveBoardMinion(run, btn.dataset.bgMove, Number(btn.dataset.dir))) { hub.audio.play('board_click'); hub.saveProfile(); hub.render(); }
  }));
  hub.root.querySelectorAll('[data-bg-disc]').forEach(el => el.addEventListener('click', () => {
    if (bgPickDiscover(run, el.dataset.bgDisc).ok) { hub.audio.play('legendary'); hub.saveProfile(); hub.render(); }
  }));
}
