// ASTRAL HEARTH v13.0.0 — CATACLYSM: SHATTERED COSMOS 5-Tab Hub UI
// Tabs: 'bosses' (3x 4-Phase Superbosses) | 'survival' (10-Wave Gauntlet) | 'anomalies' (12 Mutators) | 'talents' (12-Node Tree) | 'fortune' (Wheel & Bounties)

import { CLASSES, CARDS } from '../data/cards.js';
import { customArt } from '../data/customArtStore.js';
import { DUNGEON_RELICS } from '../data/dungeonSystem.js';
import {
  COSMIC_ANOMALIES, getAnomalyById,
  CATACLYSM_BOSSES,
  CONSTELLATION_TALENTS, getTalentBonuses, upgradeTalent, resetTalents,
  SURVIVAL_WAVES, SURVIVAL_BOONS, startSurvivalRun, createSurvivalMatchOptions, pickSurvivalBoon, abandonSurvivalRun,
  WHEEL_PRIZES, BOUNTY_POOL, ensureCataclysmProfile, canFreeSpinWheel, spinStarlightWheel, claimBountyReward, rerollBounties
} from '../data/cataclysmSystem.js';

export function renderCataclysmScreen(hub) {
  const cat = ensureCataclysmProfile(hub.profile);
  const tab = hub.cataclysmTab || 'bosses';
  const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);
  const myCls = CLASSES[hub.selectedClass] || CLASSES.mage;
  const activeDeck = hub.getActiveDeckSlot(hub.selectedClass);
  const activeAnom = getAnomalyById(cat.activeAnomaly);
  const tBonus = getTalentBonuses(hub.profile);
  const totalTalentLvs = Object.values(cat.talents || {}).reduce((s, v) => s + (v || 0), 0);
  const claimableBounties = (cat.bounties || []).filter(b => {
    const d = BOUNTY_POOL.find(x => x.id === b.id);
    return d && !b.claimed && b.progress >= d.target;
  }).length;
  const freeSpin = canFreeSpinWheel(hub.profile);

  let bodyHTML = '';

  // ==================== TAB 1: 4-PHASE CATACLYSM SUPERBOSSES ====================
  if (tab === 'bosses') {
    bodyHTML = `
      <div class="modes-class-bar">
        <span>출전 직업:</span>
        ${playableClasses.map(c => `
          <button class="tavern-chip sm ${c.id === hub.selectedClass ? 'gold' : ''}" data-cat-cls="${c.id}" style="border-color:${c.color}">${c.name}</button>
        `).join('')}
      </div>
      ${hub.renderDeckPickerHTML(hub.selectedClass, {
        selectedValue: activeDeck.idx,
        attr: 'data-cat-deck',
        editAttr: 'data-cat-deck-edit',
        label: '🃏 대격변 레이드 덱:',
        extraHint: activeAnom ? `☄️ 활성 이상 현상: [${activeAnom.icon} ${activeAnom.name}] (+25% 골드·파편)` : '※ 신화 카드·성좌 재능을 총동원해 도전하는 4페이즈 초월 보스!'
      })}

      <div class="raid-boss-grid">
        ${CATACLYSM_BOSSES.map(boss => {
          const cleared = cat.clearedBosses.includes(boss.id);
          return `
            <div class="raid-card cataclysm-boss-card ${cleared ? 'cleared' : ''}" style="--m-col:${boss.color}">
              <div class="rc-img-wrap">
                <img src="${customArt.resolveCardArt(boss.id, boss.portrait)}" alt="${boss.name}">
                <span class="rc-hp">❤️ ${boss.hp} · 🛡 ${boss.armor} · ⚡+${boss.bonusMana + 2}마나</span>
                ${cleared ? '<span class="rc-cleared">👑 초월 격파</span>' : boss.isMirrorDeck ? '<span class="rc-cleared" style="background:rgba(30,175,215,0.92);">🪞 내 덱 복제</span>' : '<span class="rc-cleared" style="background:rgba(255,66,184,0.85);">4-PHASE</span>'}
              </div>
              <div class="rc-body">
                <small class="rc-sub">${boss.subtitle}</small>
                <h3>${boss.name}</h3>
                <div class="rc-phases">
                  ${boss.phases.map(p => `<div class="rcp-row"><b>P${p.phase} (${p.hpText}):</b> ${p.desc}</div>`).join('')}
                </div>
                <div class="rc-rew">
                  최초 격파: 🪙+${boss.firstClearGold}G · ✨+${boss.firstClearDust}가루 · ⭐+${boss.firstClearShards}파편
                  ${boss.grantGuaranteedMythic ? ' · <b style="color:#ff6bd6;">❖ 미보유 신화 1장 확정!!</b>' : boss.grantMythicVaultPack ? ' · <b style="color:#ff8ae2;">❖ 신화 성좌 팩 1개!</b>' : ''}
                </div>
                <button class="tavern-gold-btn" data-start-cat-boss="${boss.id}">🌋 ${myCls.name} · [${activeDeck.name}] 도전!</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ==================== TAB 2: 10-WAVE SURVIVAL GAUNTLET ====================
  else if (tab === 'survival') {
    const run = cat.survivalRun;
    if (!run || run.status === 'lost' || run.status === 'victory') {
      const sCls = hub.survivalClass || hub.selectedClass;
      const sDeck = hub.getActiveDeckSlot(sCls);
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="mode-hero-card cataclysm-card">
            <div class="mhc-badge">CATACLYSM SURVIVAL · 10-WAVE ENDURANCE GAUNTLET</div>
            <h3>⚔️ 대격변 10웨이브 생존 건틀렛</h3>
            <p>체력과 방어도가 다음 웨이브로 <b>그대로 계승</b>되는 10연속 보스 러시! 매 웨이브 격파 후 3가지 보급(치유 · 방어 보강 · 유물 · 대격변 보급 · ❖신화 원군) 중 1개를 골라 끝까지 살아남으세요. <b>10웨이브 완주 시 ❖ 신화 성좌 팩 즉시 무료 개봉!</b></p>
            ${run?.status === 'victory' ? `<div class="bulk-summary-banner">🏆 10웨이브 완전 정복 달성!! 누적 보상: 🪙${run.totalGold}G · ✨${run.totalDust}가루 · ⭐${run.totalShards}파편 + ❖신화 성좌 팩!</div>` : ''}
            ${run?.status === 'lost' ? `<div class="forge-notice">💀 ${run.wave}웨이브에서 전사 (최고 돌파 ${cat.survivalBestWave}/10). 다시 도전하세요!</div>` : ''}
            <div class="modes-class-bar" style="justify-content:center;">
              ${playableClasses.map(c => `
                <button class="tavern-chip sm ${c.id === sCls ? 'gold' : ''}" data-surv-cls="${c.id}" style="border-color:${c.color}">${c.name}</button>
              `).join('')}
            </div>
            ${hub.renderDeckPickerHTML(sCls, {
              selectedValue: sDeck.idx,
              attr: 'data-surv-deck',
              editAttr: 'data-surv-deck-edit',
              label: '🃏 생존 출전 덱:'
            })}
            <button class="tavern-gold-btn xl" id="btn-surv-start">⚔️ ${CLASSES[sCls]?.name} · [${sDeck.name}] 생존 건틀렛 출격!</button>
          </div>
        </div>
      `;
    } else if (run.status === 'pick_boon') {
      const choices = (run.boonChoices || []).map(id => SURVIVAL_BOONS.find(b => b.id === id)).filter(Boolean);
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="mode-hero-card cataclysm-card">
            <div class="mhc-badge">WAVE ${run.wave} CLEARED! · PICK SUPPLY BOON</div>
            <h3>🎁 웨이브 ${run.wave} 돌파! 전투 보급을 1개 선택하세요</h3>
            <p>현재 상태: ❤️ HP <b>${run.hp}/${run.maxHp}</b> · 🛡️ 계승 방어도 <b>${run.armor}</b> · 🃏 덱 <b>${run.deck.length}장</b> · 🏆 유물 <b>${run.relics.length}개</b></p>
            <div class="cat-boon-grid">
              ${choices.map(b => `
                <button class="cat-boon-card" data-pick-boon="${b.id}">
                  <div class="cb-icon">${b.icon}</div>
                  <h4>${b.name}</h4>
                  <p>${b.desc}</p>
                  <span class="tavern-gold-btn sm">선택 & WAVE ${run.wave + 1} →</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      const w = SURVIVAL_WAVES[Math.min(SURVIVAL_WAVES.length - 1, Math.max(0, run.wave - 1))];
      const wCls = CLASSES[w.cls] || CLASSES.mage;
      const ownedRelics = (run.relics || []).map(rid => DUNGEON_RELICS.find(r => r.id === rid)).filter(Boolean);
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="mode-hero-card cataclysm-card">
            <div class="mhc-badge">WAVE ${run.wave} / 10 · ${w.diff.toUpperCase()} AI</div>
            <div class="dungeon-next-boss" style="width:100%">
              <img src="${wCls.portrait}" alt="${w.name}">
              <div style="text-align:left">
                <h3>${w.name}</h3>
                <p>적 스펙: ❤️ HP ${w.hp} · 🛡️ 방어도 ${w.armor} · ⚡ 보너스 마나 +${w.bonusMana}</p>
                <p>돌파 보상: 🪙 +${w.gold}G · ✨ +${w.dust}가루 · ⭐ +${w.shards}파편</p>
              </div>
            </div>
            <div class="dungeon-relics-owned" style="width:100%">
              <b>내 계승 상태:</b> ❤️ HP ${run.hp}/${run.maxHp} · 🛡️ 방어 ${run.armor} · 🃏 덱 ${run.deck.length}장 (${run.deckLabel})
              ${ownedRelics.length ? ` · 유물: ${ownedRelics.map(r => `${r.icon}${r.name}`).join(', ')}` : ''}
            </div>
            <div class="ar-actions">
              <button class="tavern-gold-btn xl" id="btn-surv-fight">⚔️ WAVE ${run.wave} 출격!</button>
              <button class="tavern-chip" id="btn-surv-abandon">포기</button>
            </div>
          </div>
        </div>
      `;
    }
  }

  // ==================== TAB 3: 12 COSMIC ANOMALIES ====================
  else if (tab === 'anomalies') {
    bodyHTML = `
      <div class="cat-top-banner">
        <div>
          <b>☄️ 성좌 이상 현상 (Global Mutator):</b>
          ${activeAnom
            ? `<span style="color:${activeAnom.color}"><b>${activeAnom.icon} ${activeAnom.name}</b> 활성화 중! (랭크·레이드·대격변 보스·생존 건틀렛 승리 시 골드·파편 <b>+25%</b>!)</span>`
            : '<span>현재 꺼짐 (원하는 이상 현상을 켜면 대전 규칙이 완전히 바뀌고 보상이 +25% 상승합니다!)</span>'}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="tavern-chip sm gold" id="btn-anom-random">🎲 무작위 선택</button>
          ${activeAnom ? '<button class="tavern-chip sm" id="btn-anom-clear">✕ 이상 현상 끄기</button>' : ''}
        </div>
      </div>

      <div class="modes-card-grid">
        ${COSMIC_ANOMALIES.map(a => {
          const isOn = cat.activeAnomaly === a.id;
          return `
            <div class="mode-tile ${isOn ? 'cleared anomaly-active' : ''}" style="--m-col:${a.color}">
              <div class="mt-head">
                <span class="mt-badge">${a.icon} ANOMALY</span>
                ${isOn ? '<span class="mt-done">✔ 활성화됨</span>' : '<span class="mt-rew">보상 +25%</span>'}
              </div>
              <h3>${a.name}</h3>
              <p>${a.desc}</p>
              <button class="${isOn ? 'tavern-chip' : 'tavern-gold-btn'}" data-toggle-anom="${a.id}">${isOn ? '해제하기' : '☄️ 이 이상 현상 켜기'}</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ==================== TAB 4: CONSTELLATION TALENT TREE ====================
  else if (tab === 'talents') {
    const branches = [
      { id: 'offense', title: '🔥 파괴의 성좌 (공격 · 치명 · 출혈)', color: '#ff664d' },
      { id: 'defense', title: '🛡️ 불멸의 성좌 (방어 · 체력 · 수호)', color: '#5ce1e6' },
      { id: 'fortune', title: '🌌 지혜와 행운의 성좌 (마나 · 골드 · 신화운)', color: '#d57bff' }
    ];
    bodyHTML = `
      <div class="cat-top-banner">
        <div>
          <b>⭐ 성좌 재능 트리 (총 강화 ${totalTalentLvs} / 36):</b>
          모든 대전에서 얻는 <b>⭐ 성좌 파편 (${cat.starShards}개 보유)</b>으로 영구 패시브를 각성하세요!
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="tavern-chip sm ${cat.talentsEnabled ? 'gold' : ''}" id="btn-talent-toggle">전투 효과: ${cat.talentsEnabled ? '✔ ON (적용 중)' : 'OFF (순수 모드)'}</button>
          <button class="tavern-chip sm" id="btn-talent-reset">🔄 무료 초기화 (100% 환급)</button>
        </div>
      </div>

      <div class="cat-talent-branches">
        ${branches.map(br => {
          const nodes = CONSTELLATION_TALENTS.filter(t => t.branch === br.id);
          return `
            <div class="cat-branch-col" style="--br-col:${br.color}">
              <h3 class="cat-branch-title">${br.title}</h3>
              ${nodes.map(t => {
                const lv = cat.talents[t.id] || 0;
                const maxed = lv >= t.maxLv;
                const nextCost = maxed ? 0 : t.costs[lv];
                const canBuy = !maxed && cat.starShards >= nextCost;
                return `
                  <div class="cat-talent-node ${lv > 0 ? 'unlocked' : ''} ${maxed ? 'maxed' : ''}">
                    <div class="ctn-head">
                      <span class="ctn-icon">${t.icon}</span>
                      <div class="ctn-meta">
                        <b>${t.name}</b>
                        <span class="ctn-lv">Lv.${lv} / ${t.maxLv}</span>
                      </div>
                    </div>
                    <p class="ctn-desc">${t.desc(Math.max(1, lv))}</p>
                    <button class="tavern-gold-btn sm" data-up-talent="${t.id}" ${!canBuy ? 'disabled' : ''}>
                      ${maxed ? '✦ MAX 각성 완료' : `⭐ 강화 (${nextCost} 파편)`}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ==================== TAB 5: STARLIGHT WHEEL & DAILY BOUNTIES ====================
  else if (tab === 'fortune') {
    const lastW = cat.lastWheelResult;
    bodyHTML = `
      <div class="cat-fortune-grid">
        <div class="lobby-panel cat-wheel-panel">
          <h3>🎡 성좌 운명의 룰렛 (누적 ${cat.wheelSpins || 0}회)</h3>
          <p class="sub-hint">매일 1회 <b>완전 무료 스핀!</b> 추가 스핀은 150G로 언제든 도전 가능 (초특급 ❖ 신화 성좌 팩 당첨 기회!)</p>
          <div class="cat-wheel-prizes">
            ${WHEEL_PRIZES.map(pr => `
              <div class="cwp-pill ${lastW?.id === pr.id ? 'hit' : ''}" style="--p-col:${pr.color}">
                <span>${pr.icon}</span>
                <b>${pr.label}</b>
                <small>${pr.weight}%</small>
              </div>
            `).join('')}
          </div>
          ${lastW ? `<div class="bulk-summary-banner" style="margin:10px 0;">🎉 최근 결과: <b>${lastW.icon} ${lastW.msg}</b></div>` : ''}
          <button class="tavern-gold-btn xl" id="btn-spin-wheel" ${!freeSpin && hub.profile.gold < 150 ? 'disabled' : ''}>
            ${freeSpin ? '🎁 오늘의 무료 룰렛 돌리기! (FREE)' : '🎰 성좌 룰렛 돌리기 (150G)'}
          </button>
        </div>

        <div class="lobby-panel cat-bounty-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <h3 style="margin:0;">🎯 대격변 현상금 사냥 (3계약 동시 진행)</h3>
            <button class="tavern-chip sm" id="btn-reroll-bounties">🔄 새 계약 리롤 (무료)</button>
          </div>
          <div class="cat-bounty-list">
            ${(cat.bounties || []).map(entry => {
              const def = BOUNTY_POOL.find(x => x.id === entry.id);
              if (!def) return '';
              const pct = Math.min(100, Math.round((entry.progress / def.target) * 100));
              const ready = !entry.claimed && entry.progress >= def.target;
              return `
                <div class="cat-bounty-row ${entry.claimed ? 'claimed' : ready ? 'ready' : ''}">
                  <div class="cbr-top">
                    <b>${def.icon} ${def.name}</b>
                    <span class="cbr-prog">${entry.progress} / ${def.target}</span>
                  </div>
                  <p>${def.desc}</p>
                  <div class="les-bar" style="margin:6px 0;"><div style="width:${pct}%"></div></div>
                  <div class="cbr-foot">
                    <span>보상: 🪙${def.gold}G · ✨${def.dust}가루 · ⭐${def.shards}파편</span>
                    ${entry.claimed
                      ? '<span class="mt-done">✔ 수령 완료</span>'
                      : ready
                        ? `<button class="tavern-gold-btn sm" data-claim-bounty="${def.id}">🎁 보상 수령!</button>`
                        : '<span class="sub-hint">진행 중…</span>'}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  hub.root.innerHTML = `
    <div class="tavern-subscreen cataclysm-hub">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>🌋 대격변: 부서진 성좌 (CATACLYSM HUB · v13.0.0)</h2>
        <div class="sub-stats">
          <span class="gold-pill shard-pill">⭐ ${cat.starShards} 파편</span>
          <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
          <span class="gold-pill dust-pill">✨ ${hub.profile.dust} 가루</span>
        </div>
      </div>

      <div class="cat-tab-bar">
        <button class="tavern-chip ${tab === 'bosses' ? 'gold' : ''}" data-cat-tab="bosses">🌋 4페이즈 초월 보스 (${cat.clearedBosses.length}/${CATACLYSM_BOSSES.length})</button>
        <button class="tavern-chip ${tab === 'survival' ? 'gold' : ''}" data-cat-tab="survival">⚔️ 10웨이브 생존 건틀렛 (최고 ${cat.survivalBestWave}/10)</button>
        <button class="tavern-chip ${tab === 'anomalies' ? 'gold' : ''}" data-cat-tab="anomalies">☄️ 이상 현상 12종 ${activeAnom ? `(${activeAnom.icon}ON)` : ''}</button>
        <button class="tavern-chip ${tab === 'talents' ? 'gold' : ''}" data-cat-tab="talents">⭐ 성좌 재능 트리 (${totalTalentLvs}/36)</button>
        <button class="tavern-chip ${tab === 'fortune' ? 'gold' : ''} ${(freeSpin || claimableBounties > 0) ? 'pulse-glow' : ''}" data-cat-tab="fortune">🎡 룰렛 & 현상금${(freeSpin || claimableBounties > 0) ? ' (!)' : ''}</button>
      </div>

      ${bodyHTML}
    </div>
  `;

  // Bind common handlers
  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelectorAll('[data-cat-tab]').forEach(b => b.addEventListener('click', () => {
    hub.cataclysmTab = b.dataset.catTab;
    hub.audio.play('card_draw');
    hub.render();
  }));

  // Tab 1: Bosses
  hub.root.querySelectorAll('[data-cat-cls]').forEach(b => b.addEventListener('click', () => {
    hub.selectedClass = b.dataset.catCls;
    hub.profile.lastSelectedClass = hub.selectedClass;
    hub.saveProfile();
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-cat-deck]').forEach(b => b.addEventListener('click', () => {
    hub.setActiveDeckSlot(hub.selectedClass, Number(b.dataset.catDeck));
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-cat-deck-edit]').forEach(b => b.addEventListener('click', () => {
    const [cid, sidx] = b.dataset.catDeckEdit.split(':');
    hub.openDeckEditorFor(cid, Number(sidx), 'cataclysm');
  }));
  hub.root.querySelectorAll('[data-start-cat-boss]').forEach(b => b.addEventListener('click', () => {
    const boss = CATACLYSM_BOSSES.find(x => x.id === b.dataset.startCatBoss);
    if (!boss) return;
    const curDeck = hub.getActiveDeckSlot(hub.selectedClass);
    if (curDeck.cards.length === 0) {
      hub.showHubToast('⚠️ 선택한 덱이 비어 있습니다! ✏️ 편집으로 카드를 채워주세요.', 'warn');
      return;
    }
    hub.audio.play('legendary');
    hub.onStartMatch?.({
      matchMode: 'cataclysm_boss',
      catBossId: boss.id,
      raidConfig: boss,
      playerClass: hub.selectedClass,
      playerDeckIds: [...curDeck.cards],
      enemyClass: boss.isMirrorDeck ? hub.selectedClass : boss.classId,
      enemyDeckIds: boss.isMirrorDeck ? [...curDeck.cards] : null,
      aiDifficulty: boss.aiDiff,
      anomalyId: cat.activeAnomaly || null,
      playerTalents: getTalentBonuses(hub.profile),
      bossOverride: {
        heroName: boss.name,
        portrait: boss.portrait,
        hp: boss.hp,
        armor: boss.armor,
        bonusMana: boss.bonusMana || 0,
        heroPower: boss.heroPower,
        banter: boss.banter
      },
      playerElo: hub.profile.elo,
      enemyElo: 3400
    });
  }));

  // Tab 2: Survival Gauntlet
  hub.root.querySelectorAll('[data-surv-cls]').forEach(b => b.addEventListener('click', () => {
    hub.survivalClass = b.dataset.survCls;
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-surv-deck]').forEach(b => b.addEventListener('click', () => {
    const sCls = hub.survivalClass || hub.selectedClass;
    hub.setActiveDeckSlot(sCls, Number(b.dataset.survDeck));
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-surv-deck-edit]').forEach(b => b.addEventListener('click', () => {
    const [cid, sidx] = b.dataset.survDeckEdit.split(':');
    hub.openDeckEditorFor(cid, Number(sidx), 'cataclysm');
  }));
  hub.root.querySelector('#btn-surv-start')?.addEventListener('click', () => {
    const sCls = hub.survivalClass || hub.selectedClass;
    const sDeck = hub.getActiveDeckSlot(sCls);
    if (sDeck.cards.length === 0) {
      hub.showHubToast('⚠️ 선택한 덱이 비어 있습니다!', 'warn');
      return;
    }
    startSurvivalRun(hub.profile, sCls, sDeck.cards, `#${sDeck.idx + 1} ${sDeck.name}`);
    hub.saveProfile();
    hub.audio.play('legendary');
    hub.render();
  });
  hub.root.querySelector('#btn-surv-fight')?.addEventListener('click', () => {
    const opts = createSurvivalMatchOptions(hub.profile);
    if (!opts) return;
    opts.anomalyId = cat.activeAnomaly || null;
    opts.playerTalents = getTalentBonuses(hub.profile);
    hub.audio.play('end_turn');
    hub.onStartMatch?.(opts);
  });
  hub.root.querySelector('#btn-surv-abandon')?.addEventListener('click', () => {
    abandonSurvivalRun(hub.profile);
    hub.saveProfile();
    hub.audio.play('card_draw');
    hub.render();
  });
  hub.root.querySelectorAll('[data-pick-boon]').forEach(b => b.addEventListener('click', () => {
    const res = pickSurvivalBoon(hub.profile, b.dataset.pickBoon);
    hub.saveProfile();
    hub.audio.play('legendary');
    if (res?.notice) hub.showHubToast(res.notice, 'ok');
    hub.render();
  }));

  // Tab 3: Anomalies
  hub.root.querySelector('#btn-anom-random')?.addEventListener('click', () => {
    const pick = COSMIC_ANOMALIES[Math.floor(Math.random() * COSMIC_ANOMALIES.length)];
    cat.activeAnomaly = pick.id;
    hub.saveProfile();
    hub.audio.play('spell_cast');
    hub.showHubToast(`☄️ 이상 현상 [${pick.name}] 활성화!`, 'ok');
    hub.render();
  });
  hub.root.querySelector('#btn-anom-clear')?.addEventListener('click', () => {
    cat.activeAnomaly = null;
    hub.saveProfile();
    hub.audio.play('card_draw');
    hub.render();
  });
  hub.root.querySelectorAll('[data-toggle-anom]').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.toggleAnom;
    cat.activeAnomaly = (cat.activeAnomaly === id) ? null : id;
    hub.saveProfile();
    hub.audio.play(cat.activeAnomaly ? 'spell_cast' : 'card_draw');
    hub.render();
  }));

  // Tab 4: Talents
  hub.root.querySelector('#btn-talent-toggle')?.addEventListener('click', () => {
    cat.talentsEnabled = !cat.talentsEnabled;
    hub.saveProfile();
    hub.audio.play('card_draw');
    hub.render();
  });
  hub.root.querySelector('#btn-talent-reset')?.addEventListener('click', () => {
    const res = resetTalents(hub.profile);
    hub.saveProfile();
    hub.audio.play('coin');
    hub.showHubToast(`🔄 재능 초기화 완료! ⭐ +${res.refunded} 파편 전액 환급!`, 'ok');
    hub.render();
  });
  hub.root.querySelectorAll('[data-up-talent]').forEach(b => b.addEventListener('click', () => {
    const res = upgradeTalent(hub.profile, b.dataset.upTalent);
    hub.saveProfile();
    hub.audio.play(res.ok ? 'legendary' : 'card_draw');
    hub.showHubToast(res.msg, res.ok ? 'ok' : 'warn');
    hub.render();
  }));

  // Tab 5: Fortune Wheel & Bounties
  hub.root.querySelector('#btn-spin-wheel')?.addEventListener('click', () => {
    const res = spinStarlightWheel(hub.profile);
    hub.saveProfile();
    hub.audio.play(res.ok ? (res.prize.id === 'mythic_pack' || res.prize.id === 'gold_750' ? 'legendary' : 'coin') : 'card_draw');
    hub.showHubToast(res.msg, res.ok ? 'ok' : 'warn');
    hub.render();
  });
  hub.root.querySelector('#btn-reroll-bounties')?.addEventListener('click', () => {
    rerollBounties(hub.profile);
    hub.saveProfile();
    hub.audio.play('card_draw');
    hub.showHubToast('🔄 새로운 현상금 계약 3종이 도착했습니다!', 'ok');
    hub.render();
  });
  hub.root.querySelectorAll('[data-claim-bounty]').forEach(b => b.addEventListener('click', () => {
    const res = claimBountyReward(hub.profile, b.dataset.claimBounty);
    if (res.ok) {
      hub.saveProfile();
      hub.audio.play('legendary');
      hub.showHubToast(`🎁 현상금 수령! 🪙+${res.gold}G · ✨+${res.dust} · ⭐+${res.shards}`, 'ok');
      hub.render();
    }
  }));
}
