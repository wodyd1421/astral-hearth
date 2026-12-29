// ASTRAL HEARTH — Season II Game Modes Hub Renderer (Brawl, Puzzle Lab, Local 2P, Endless Spire, World Boss Raids)
import { CLASSES, CARDS, DEFAULT_DECKS } from '../data/cards.js';
import { TAVERN_BRAWLS, buildBrawlDeck, ensureBrawlProfile } from '../data/brawlSystem.js';
import { PUZZLES, ensurePuzzleProfile } from '../data/puzzleSystem.js';
import {
  ensureSpireProfile, getSpireBossForFloor, startNewSpireRun,
  pickSpireRelic, pickSpireBucket, abandonSpireRun
} from '../data/spireSystem.js';
import { WORLD_RAID_BOSSES, ensureRaidProfile } from '../data/raidSystem.js';
import { TWIST_FORMATS, ensureTwistProfile, buildTwistDeck } from '../data/twistSystem.js';
import { DUNGEON_RELICS, DUNGEON_BUCKETS } from '../data/dungeonSystem.js';
import { customArt } from '../data/customArtStore.js';
import { getTalentBonuses } from '../data/cataclysmSystem.js';

export function renderBrawlScreen(hub) {
  const bp = ensureBrawlProfile(hub.profile);
  const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);
  const myCls = CLASSES[hub.selectedClass] || CLASSES.mage;
  const activeDeck = hub.getActiveDeckSlot(hub.selectedClass);

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>🎪 주간 선술집 난투 (TAVERN BRAWL · 10종 특수 룰)</h2>
        <div class="sub-stats">
          <span class="gold-pill">🏆 클리어 ${bp.cleared.length}/10</span>
          <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
        </div>
      </div>

      <div class="modes-class-bar">
        <span>참가 직업:</span>
        ${playableClasses.map(c => `
          <button class="tavern-chip sm ${c.id === hub.selectedClass ? 'gold' : ''}" data-brawl-cls="${c.id}" style="border-color:${c.color}">${c.name}</button>
        `).join('')}
      </div>
      ${hub.renderDeckPickerHTML(hub.selectedClass, {
        selectedValue: activeDeck.idx,
        attr: 'data-brawl-deck',
        editAttr: 'data-brawl-deck-edit',
        label: '🃏 난투 출전 덱:',
        extraHint: '※ [운명의 무작위 덱] 제외 9종 난투에 적용'
      })}

      <div class="modes-card-grid">
        ${TAVERN_BRAWLS.map(b => {
          const cleared = bp.cleared.includes(b.id);
          const btnTxt = b.id === 'random_chaos'
            ? `🎲 ${myCls.name} · 무작위 30장으로 입장!`
            : `⚔ ${myCls.name} · [${activeDeck.name}] 입장!`;
          return `
            <div class="mode-tile ${cleared ? 'cleared' : ''}" style="--m-col:${b.color}">
              <div class="mt-head">
                <span class="mt-badge">${b.badge}</span>
                ${cleared ? '<span class="mt-done">✔ 첫승 보상 완료</span>' : `<span class="mt-rew">첫승 🪙${b.firstWinGold}G + ✨${b.firstWinDust}</span>`}
              </div>
              <h3>${b.name}</h3>
              <p>${b.desc}</p>
              <button class="tavern-gold-btn" data-play-brawl="${b.id}">${btnTxt}</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelector('#btn-raid-to-cat')?.addEventListener('click', () => { hub.cataclysmTab = 'bosses'; hub.audio.play('legendary'); hub.open('cataclysm'); });
  hub.root.querySelectorAll('[data-brawl-cls]').forEach(btn => {
    btn.addEventListener('click', () => {
      hub.selectedClass = btn.dataset.brawlCls;
      hub.profile.lastSelectedClass = hub.selectedClass;
      hub.saveProfile();
      hub.audio.play('card_draw');
      hub.render();
    });
  });
  hub.root.querySelectorAll('[data-brawl-deck]').forEach(btn => {
    btn.addEventListener('click', () => {
      hub.setActiveDeckSlot(hub.selectedClass, Number(btn.dataset.brawlDeck));
      hub.audio.play('card_draw');
      hub.render();
    });
  });
  hub.root.querySelectorAll('[data-brawl-deck-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [cid, sidx] = btn.dataset.brawlDeckEdit.split(':');
      hub.openDeckEditorFor(cid, Number(sidx), 'brawl');
    });
  });
  hub.root.querySelectorAll('[data-play-brawl]').forEach(btn => {
    btn.addEventListener('click', () => {
      const bId = btn.dataset.playBrawl;
      const b = TAVERN_BRAWLS.find(x => x.id === bId) || TAVERN_BRAWLS[0];
      const curDeck = hub.getActiveDeckSlot(hub.selectedClass);
      if (b.id !== 'random_chaos' && curDeck.cards.length === 0) {
        hub.showHubToast('⚠️ 선택한 덱이 비어 있습니다! ✏️ 편집으로 카드를 채우거나 다른 덱을 선택하세요.', 'warn');
        return;
      }
      const allCls = Object.keys(CLASSES).filter(k => k !== 'boss_lich');
      const enCls = allCls[Math.floor(Math.random() * allCls.length)];
      hub.audio.play('end_turn');
      hub.onStartMatch?.({
        matchMode: 'brawl',
        brawlId: b.id,
        brawlName: b.name,
        brawlRule: b.id,
        playerClass: hub.selectedClass,
        enemyClass: enCls,
        playerDeckIds: buildBrawlDeck(b.id, hub.selectedClass, curDeck.cards),
        enemyDeckIds: buildBrawlDeck(b.id, enCls, null),
        aiDifficulty: b.aiDiff || 'platinum',
        playerElo: hub.profile.elo,
        enemyElo: 1400
      });
    });
  });
}

export function renderPuzzleScreen(hub) {
  const pp = ensurePuzzleProfile(hub.profile);
  const cat = hub.puzzleCategory || 'all';
  const filtered = cat === 'all' ? PUZZLES : PUZZLES.filter(p => p.category === cat);
  const catLabels = { all: '전체 (21)', lethal: '⚔ 킬각 (7)', survival: '🛡 생존 (7)', synergy: '✨ 시너지 (7)' };

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>🧩 전술 퍼즐 연구소 (PUZZLE LAB · 21스테이지)</h2>
        <div class="sub-stats">
          <span class="gold-pill">🧩 완료 ${pp.cleared.length}/${PUZZLES.length}</span>
          <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
        </div>
      </div>

      <div class="modes-class-bar">
        ${Object.entries(catLabels).map(([k, lbl]) => `
          <button class="tavern-chip ${cat === k ? 'gold' : ''}" data-puz-cat="${k}">${lbl}</button>
        `).join('')}
        <span class="sub-hint">각 퍼즐 최초 클리어 시 🪙 +80G · ✨ +50 가루!</span>
      </div>

      <div class="modes-card-grid">
        ${filtered.map(p => {
          const cleared = pp.cleared.includes(p.id);
          const cls = CLASSES[p.classId] || CLASSES.mage;
          return `
            <div class="mode-tile ${cleared ? 'cleared' : ''}" style="--m-col:${cls.color}">
              <div class="mt-head">
                <span class="mt-badge">${p.category === 'lethal' ? '⚔ 킬각' : p.category === 'survival' ? '🛡 생존' : '✨ 시너지'}</span>
                ${cleared ? '<span class="mt-done">✔ 클리어</span>' : '<span class="mt-rew">+80G · +50가루</span>'}
              </div>
              <h3>${p.name}</h3>
              <p>${p.goal}</p>
              <button class="tavern-gold-btn" data-play-puz="${p.id}">🧩 도전하기</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelector('#btn-raid-to-cat')?.addEventListener('click', () => { hub.cataclysmTab = 'bosses'; hub.audio.play('legendary'); hub.open('cataclysm'); });
  hub.root.querySelectorAll('[data-puz-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      hub.puzzleCategory = btn.dataset.puzCat;
      hub.render();
    });
  });
  hub.root.querySelectorAll('[data-play-puz]').forEach(btn => {
    btn.addEventListener('click', () => {
      const puz = PUZZLES.find(x => x.id === btn.dataset.playPuz);
      if (!puz) return;
      hub.audio.play('card_draw');
      hub.onStartMatch?.({
        matchMode: 'puzzle',
        puzzleId: puz.id,
        puzzleConfig: puz,
        playerClass: puz.classId,
        enemyClass: puz.enemyClass
      });
    });
  });
}

export function renderLocal2PScreen(hub) {
  const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);
  const p1Cls = hub.p1LocalClass || hub.selectedClass || 'mage';
  const p2Cls = hub.p2LocalClass || 'deathknight';
  const p1Slots = hub.getClassDeckSlots(p1Cls);
  const p2Slots = hub.getClassDeckSlots(p2Cls);
  const p1Val = hub.p1LocalDeck !== null && hub.p1LocalDeck !== undefined ? hub.p1LocalDeck : hub.getActiveDeckSlotIndex(p1Cls);
  const p2Val = hub.p2LocalDeck !== null && hub.p2LocalDeck !== undefined ? hub.p2LocalDeck : hub.getActiveDeckSlotIndex(p2Cls);

  const resolveLocalDeck = (clsId, val, slots) => {
    if (val === 'default') return { name: '기본 30장 덱', cards: [...(DEFAULT_DECKS[clsId] || DEFAULT_DECKS.mage)] };
    const idx = Math.max(0, Math.min(slots.length - 1, Number(val) || 0));
    const sl = slots[idx] || slots[0];
    return { name: `#${idx + 1} ${sl.name}`, cards: sl.cards || [] };
  };
  const p1Deck = resolveLocalDeck(p1Cls, p1Val, p1Slots);
  const p2Deck = resolveLocalDeck(p2Cls, p2Val, p2Slots);

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>🤝 2인 로컬 핫시트 대전 (Pass-and-Play)</h2>
        <div class="sub-stats"><span class="gold-pill">한 화면에서 번갈아 대전!</span></div>
      </div>

      <div class="mode-hero-stage">
        <div class="mode-hero-card">
          <div class="mhc-badge">LOCAL 2-PLAYER HOTSEAT</div>
          <h2>친구와 한 PC에서 하스스톤 진검승부!</h2>
          <p>턴을 종료할 때마다 손패 가림막이 켜지고 다음 플레이어로 시점이 자동 전환됩니다. P1·P2 각각 원하는 직업과 덱(#1~#5 또는 기본 덱)을 선택하세요!</p>

          <div class="local2p-pick-grid">
            <div class="l2p-col">
              <h4>🔵 PLAYER 1 직업 & 덱 (${CLASSES[p1Cls]?.name} · ${p1Deck.name})</h4>
              <div class="l2p-cls-list">
                ${playableClasses.map(c => `
                  <button class="tavern-chip sm ${c.id === p1Cls ? 'gold' : ''}" data-l2p-p1="${c.id}" style="border-color:${c.color}">${c.name}</button>
                `).join('')}
              </div>
              ${hub.renderDeckPickerHTML(p1Cls, {
                selectedValue: p1Val,
                starterValue: 'default',
                starterLabel: '기본 30장',
                starterTitle: '이 직업의 기본 30장 덱으로 대전',
                attr: 'data-l2p-p1-deck',
                editAttr: 'data-l2p-deck-edit',
                label: '🔵 P1 덱:',
                compact: true
              })}
            </div>
            <div class="l2p-col">
              <h4>🔴 PLAYER 2 직업 & 덱 (${CLASSES[p2Cls]?.name} · ${p2Deck.name})</h4>
              <div class="l2p-cls-list">
                ${playableClasses.map(c => `
                  <button class="tavern-chip sm ${c.id === p2Cls ? 'gold' : ''}" data-l2p-p2="${c.id}" style="border-color:${c.color}">${c.name}</button>
                `).join('')}
              </div>
              ${hub.renderDeckPickerHTML(p2Cls, {
                selectedValue: p2Val,
                starterValue: 'default',
                starterLabel: '기본 30장',
                starterTitle: '이 직업의 기본 30장 덱으로 대전',
                attr: 'data-l2p-p2-deck',
                editAttr: 'data-l2p-deck-edit',
                label: '🔴 P2 덱:',
                compact: true
              })}
            </div>
          </div>

          <button class="tavern-gold-btn lg" id="btn-start-local2p">⚔ ${CLASSES[p1Cls]?.name} [${p1Deck.name}] vs ${CLASSES[p2Cls]?.name} [${p2Deck.name}] 시작!</button>
        </div>
      </div>
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelector('#btn-raid-to-cat')?.addEventListener('click', () => { hub.cataclysmTab = 'bosses'; hub.audio.play('legendary'); hub.open('cataclysm'); });
  hub.root.querySelectorAll('[data-l2p-p1]').forEach(b => b.addEventListener('click', () => {
    hub.p1LocalClass = b.dataset.l2pP1;
    hub.p1LocalDeck = hub.getActiveDeckSlotIndex(hub.p1LocalClass);
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-l2p-p2]').forEach(b => b.addEventListener('click', () => {
    hub.p2LocalClass = b.dataset.l2pP2;
    hub.p2LocalDeck = hub.getActiveDeckSlotIndex(hub.p2LocalClass);
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-l2p-p1-deck]').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.l2pP1Deck;
    hub.p1LocalDeck = v === 'default' ? 'default' : Number(v);
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-l2p-p2-deck]').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.l2pP2Deck;
    hub.p2LocalDeck = v === 'default' ? 'default' : Number(v);
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-l2p-deck-edit]').forEach(b => b.addEventListener('click', () => {
    const [cid, sidx] = b.dataset.l2pDeckEdit.split(':');
    hub.openDeckEditorFor(cid, Number(sidx), 'local2p');
  }));
  hub.root.querySelector('#btn-start-local2p')?.addEventListener('click', () => {
    if (p1Deck.cards.length === 0 || p2Deck.cards.length === 0) {
      hub.showHubToast('⚠️ 비어 있는 덱이 있습니다! 카드를 채우거나 기본 30장 덱을 선택하세요.', 'warn');
      return;
    }
    hub.audio.play('end_turn');
    hub.onStartMatch?.({
      matchMode: 'local2p',
      local2P: true,
      playerClass: p1Cls,
      enemyClass: p2Cls,
      playerDeckIds: [...p1Deck.cards],
      enemyDeckIds: [...p2Deck.cards]
    });
  });
}

export function renderSpireScreen(hub) {
  const sp = ensureSpireProfile(hub.profile);
  const run = sp.activeRun;
  const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);

  let bodyHTML = '';
  if (!run || run.status === 'lost') {
    const clsId = hub.spireClass || hub.selectedClass || 'mage';
    const spSlots = hub.getClassDeckSlots(clsId);
    const spIsCustom = typeof hub.spireDeckMode === 'number' && !!spSlots[hub.spireDeckMode];
    const spDeckLabel = spIsCustom
      ? `#${hub.spireDeckMode + 1} ${spSlots[hub.spireDeckMode].name} (${spSlots[hub.spireDeckMode].cards.length}장)`
      : '기본 등반 덱 (20장)';
    bodyHTML = `
      <div class="mode-hero-stage">
        <div class="mode-hero-card dungeon">
          <div class="mhc-badge">♾️ ENDLESS SPIRE</div>
          <h2>무한 승천 타워 (Floor 1 → ∞)</h2>
          <p>끝없이 높아지는 층수! 기본 20장 등반 덱 또는 <b>내가 편성한 커스텀 덱(#1~#5)</b> 중 원하는 덱으로 1층부터 등반을 시작하고, 층을 돌파할 때마다 유물과 시너지 카드를 보강하세요!</p>
          <div class="mode-stat-pills">
            <span>🏆 최고 도달 층수: <b>${sp.bestFloor || 0}F</b></span>
            <span>⚔ 누적 격파 층수: <b>${sp.totalClears || 0}층</b></span>
          </div>
          <div class="dungeon-cls-row">
            ${playableClasses.map(c => `
              <button class="tavern-chip sm ${c.id === clsId ? 'gold' : ''}" data-spire-cls="${c.id}" style="border-color:${c.color}">${c.name}</button>
            `).join('')}
          </div>
          ${hub.renderDeckPickerHTML(clsId, {
            selectedValue: spIsCustom ? hub.spireDeckMode : 'starter',
            starterValue: 'starter',
            starterLabel: '♾️ 기본 등반 덱 (20장)',
            starterTitle: '20장 클래식 타워 등반 덱으로 시작합니다',
            attr: 'data-spire-deck',
            editAttr: 'data-spire-deck-edit',
            label: '🃏 시작 덱 선택:'
          })}
          <button class="tavern-gold-btn lg" id="btn-spire-start">♾️ ${CLASSES[clsId]?.name} · [${spDeckLabel}] 1층 등반 시작!</button>
        </div>
      </div>
    `;
  } else if (run.status === 'pick_relic') {
    const relics = run.offerRelics.map(rid => DUNGEON_RELICS.find(r => r.id === rid)).filter(Boolean);
    bodyHTML = `
      <div class="mode-hero-stage">
        <div class="arena-pick-panel">
          <h3>✨ ${run.floor}층 돌파 보상 — 패시브 유물 1종 선택!</h3>
          <div class="relic-3-grid">
            ${relics.map(r => `
              <button class="relic-pick-card" data-spire-relic="${r.id}">
                <div class="rpc-icon">${r.icon}</div>
                <strong>${r.name}</strong>
                <p>${r.desc}</p>
                <span class="tavern-gold-btn sm">장착하고 ${run.floor + 1}층으로!</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (run.status === 'pick_cards') {
    const buckets = run.offerBuckets.map(bid => DUNGEON_BUCKETS.find(b => b.id === bid)).filter(Boolean);
    bodyHTML = `
      <div class="mode-hero-stage">
        <div class="arena-pick-panel">
          <h3>🃏 ${run.floor}층 돌파 보상 — 시너지 카드 묶음(+3장) 선택!</h3>
          <div class="relic-3-grid">
            ${buckets.map(b => `
              <button class="relic-pick-card" data-spire-bucket="${b.id}">
                <div class="rpc-icon">${b.icon}</div>
                <strong>${b.name}</strong>
                <div class="bucket-mini-list">
                  ${b.cards.map(cid => `<div class="deck-row-item"><span class="dr-cost">${CARDS[cid]?.cost ?? 0}</span><span class="dr-name">${CARDS[cid]?.name || cid}</span></div>`).join('')}
                </div>
                <span class="tavern-gold-btn sm">덱에 추가 & ${run.floor + 1}층!</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else {
    const boss = getSpireBossForFloor(run.floor);
    const ownedRelics = (run.relics || []).map(rid => DUNGEON_RELICS.find(r => r.id === rid)).filter(Boolean);
    bodyHTML = `
      <div class="mode-hero-stage">
        <div class="mode-hero-card dungeon">
          <div class="mhc-badge">FLOOR ${run.floor} · ${boss.aiDiff.toUpperCase()} AI</div>
          <div class="dungeon-next-boss" style="width:100%">
            <img src="${boss.portrait}" alt="${boss.heroName}">
            <div style="text-align:left">
              <h3>${boss.heroName}</h3>
              <p>❤️ HP ${boss.hp} · 🛡 방어도 ${boss.armor} · ⚡ 보너스 마나 +${boss.bonusMana}</p>
              <p>승리 보상: 🪙 +${boss.goldReward}G · ✨ +${boss.dustReward} 가루</p>
            </div>
          </div>
          <div class="dungeon-relics-owned" style="width:100%">
            <b>내 유물 (${ownedRelics.length}):</b>
            ${ownedRelics.length ? ownedRelics.map(r => `<span class="hs-relic-chip">${r.icon} ${r.name}</span>`).join('') : '<small>없음 (1층 클리어 시 획득!)</small>'}
          </div>
          <div class="ar-actions">
            <button class="tavern-gold-btn lg" id="btn-spire-fight">⚔ ${run.floor}층 보스 도전! (${run.deckLabel ? `${run.deckLabel} · ` : ''}덱 ${run.deck.length}장)</button>
            <button class="tavern-chip" id="btn-spire-abandon">등반 포기</button>
          </div>
        </div>
      </div>
    `;
  }

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>♾️ 무한 승천 타워 (최고 ${sp.bestFloor || 0}F)</h2>
        <div class="sub-stats">
          <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
          <span class="gold-pill dust-pill">✨ ${hub.profile.dust} 가루</span>
        </div>
      </div>
      ${bodyHTML}
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelector('#btn-raid-to-cat')?.addEventListener('click', () => { hub.cataclysmTab = 'bosses'; hub.audio.play('legendary'); hub.open('cataclysm'); });
  hub.root.querySelectorAll('[data-spire-cls]').forEach(b => b.addEventListener('click', () => {
    hub.spireClass = b.dataset.spireCls;
    hub.profile.lastSpireClass = hub.spireClass;
    hub.saveProfile();
    hub.render();
  }));
  hub.root.querySelectorAll('[data-spire-deck]').forEach(b => b.addEventListener('click', () => {
    const val = b.dataset.spireDeck;
    hub.spireDeckMode = val === 'starter' ? 'starter' : Number(val);
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-spire-deck-edit]').forEach(b => b.addEventListener('click', () => {
    const [cid, sidx] = b.dataset.spireDeckEdit.split(':');
    hub.openDeckEditorFor(cid, Number(sidx), 'spire');
  }));
  hub.root.querySelector('#btn-spire-start')?.addEventListener('click', () => {
    const clsId = hub.spireClass || hub.selectedClass || 'mage';
    const slots = hub.getClassDeckSlots(clsId);
    if (typeof hub.spireDeckMode === 'number' && slots[hub.spireDeckMode]) {
      const sl = slots[hub.spireDeckMode];
      if (!sl.cards || sl.cards.length === 0) {
        hub.showHubToast('⚠️ 선택한 커스텀 덱이 비어 있습니다! ✏️ 편집으로 카드를 채우거나 다른 덱을 선택하세요.', 'warn');
        return;
      }
      startNewSpireRun(hub.profile, clsId, sl.cards, `#${hub.spireDeckMode + 1} ${sl.name}`);
    } else {
      startNewSpireRun(hub.profile, clsId, null, '기본 등반 덱 (20장)');
    }
    hub.saveProfile();
    hub.audio.play('legendary');
    hub.render();
  });
  hub.root.querySelectorAll('[data-spire-relic]').forEach(b => b.addEventListener('click', () => {
    pickSpireRelic(hub.profile, b.dataset.spireRelic);
    hub.saveProfile();
    hub.audio.play('legendary');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-spire-bucket]').forEach(b => b.addEventListener('click', () => {
    pickSpireBucket(hub.profile, b.dataset.spireBucket);
    hub.saveProfile();
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelector('#btn-spire-abandon')?.addEventListener('click', () => {
    abandonSpireRun(hub.profile);
    hub.saveProfile();
    hub.render();
  });
  hub.root.querySelector('#btn-spire-fight')?.addEventListener('click', () => {
    const boss = getSpireBossForFloor(run.floor);
    hub.audio.play('end_turn');
    hub.onStartMatch?.({
      matchMode: 'spire',
      spireFloor: run.floor,
      playerClass: run.classId,
      playerDeckIds: [...run.deck],
      playerRelics: [...run.relics],
      enemyClass: boss.classId,
      aiDifficulty: boss.aiDiff,
      bossOverride: {
        heroName: boss.heroName,
        portrait: boss.portrait,
        hp: boss.hp,
        armor: boss.armor,
        bonusMana: boss.bonusMana,
        banter: boss.banter
      },
      playerElo: hub.profile.elo,
      enemyElo: 1200 + run.floor * 120
    });
  });
}

export function renderRaidScreen(hub) {
  const rp = ensureRaidProfile(hub.profile);
  const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);
  const myCls = CLASSES[hub.selectedClass] || CLASSES.mage;
  const activeDeck = hub.getActiveDeckSlot(hub.selectedClass);

      hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>🐉 성계 3대 고대신 레이드 (3-PHASE WORLD BOSS)</h2>
        <div class="sub-stats">
          <button class="tavern-chip sm gold" id="btn-raid-to-cat">🌋 4페이즈 대격변 보스 도전 →</button>
          <span class="gold-pill">🏆 격파 ${rp.cleared.length}/3</span>
          <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
        </div>
      </div>

      <div class="modes-class-bar">
        <span>출전 직업:</span>
        ${playableClasses.map(c => `
          <button class="tavern-chip sm ${c.id === hub.selectedClass ? 'gold' : ''}" data-raid-cls="${c.id}" style="border-color:${c.color}">${c.name}</button>
        `).join('')}
      </div>
      ${hub.renderDeckPickerHTML(hub.selectedClass, {
        selectedValue: activeDeck.idx,
        attr: 'data-raid-deck',
        editAttr: 'data-raid-deck-edit',
        label: '🃏 레이드 출전 덱:'
      })}

      <div class="raid-boss-grid">
        ${WORLD_RAID_BOSSES.map(boss => {
          const cleared = rp.cleared.includes(boss.id);
          return `
            <div class="raid-card ${cleared ? 'cleared' : ''}" style="--m-col:${boss.color}">
              <div class="rc-img-wrap">
                <img src="${customArt.resolveCardArt(boss.id, boss.portrait)}" alt="${boss.name}">
                <span class="rc-hp">❤️ ${boss.hp} · 🛡 ${boss.armor}</span>
                ${cleared ? '<span class="rc-cleared">👑 격파 완료</span>' : ''}
              </div>
              <div class="rc-body">
                <small class="rc-sub">${boss.subtitle}</small>
                <h3>${boss.name}</h3>
                <div class="rc-phases">
                  ${boss.phases.map(p => `<div class="rcp-row"><b>P${p.phase} (${p.hpText}):</b> ${p.desc}</div>`).join('')}
                </div>
                <div class="rc-rew">최초 격파 보상: 🪙 +${boss.firstClearGold}G · ✨ +${boss.firstClearDust} 가루 · 🃏 전용 카드 뒷면!</div>
                <button class="tavern-gold-btn" data-start-raid="${boss.id}">⚔ ${myCls.name} · [${activeDeck.name}] 도전!</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelector('#btn-raid-to-cat')?.addEventListener('click', () => { hub.cataclysmTab = 'bosses'; hub.audio.play('legendary'); hub.open('cataclysm'); });
  hub.root.querySelectorAll('[data-raid-cls]').forEach(b => b.addEventListener('click', () => {
    hub.selectedClass = b.dataset.raidCls;
    hub.profile.lastSelectedClass = hub.selectedClass;
    hub.saveProfile();
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-raid-deck]').forEach(b => b.addEventListener('click', () => {
    hub.setActiveDeckSlot(hub.selectedClass, Number(b.dataset.raidDeck));
    hub.audio.play('card_draw');
    hub.render();
  }));
  hub.root.querySelectorAll('[data-raid-deck-edit]').forEach(b => b.addEventListener('click', () => {
    const [cid, sidx] = b.dataset.raidDeckEdit.split(':');
    hub.openDeckEditorFor(cid, Number(sidx), 'raid');
  }));
  hub.root.querySelectorAll('[data-start-raid]').forEach(b => {
    b.addEventListener('click', () => {
      const boss = WORLD_RAID_BOSSES.find(x => x.id === b.dataset.startRaid);
      if (!boss) return;
      const curDeck = hub.getActiveDeckSlot(hub.selectedClass);
      if (curDeck.cards.length === 0) {
        hub.showHubToast('⚠️ 선택한 덱이 비어 있습니다! ✏️ 편집으로 카드를 채우거나 다른 덱을 선택하세요.', 'warn');
        return;
      }
      hub.audio.play('legendary');
      hub.onStartMatch?.({
        matchMode: 'raid',
        raidId: boss.id,
        raidConfig: boss,
        playerClass: hub.selectedClass,
        playerDeckIds: [...curDeck.cards],
        enemyClass: boss.classId,
        aiDifficulty: boss.aiDiff,
        anomalyId: hub.profile.cataclysm?.activeAnomaly || null,
        playerTalents: getTalentBonuses(hub.profile),
        bossOverride: {
          heroName: boss.name,
          portrait: boss.portrait,
          hp: boss.hp,
          armor: boss.armor,
          heroPower: boss.heroPower,
          banter: boss.banter
        },
        playerElo: hub.profile.elo,
        enemyElo: 2200
      });
    });
  });
}

export function renderTwistScreen(hub) {
  const tp = ensureTwistProfile(hub.profile);
  const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);
  const myCls = CLASSES[hub.selectedClass] || CLASSES.mage;
  const activeDeck = hub.getActiveDeckSlot(hub.selectedClass);

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
        <h2>🌌 아스트랄 트위스트 (ASTRAL TWIST · 4종 특별 규칙)</h2>
        <div class="sub-stats">
          <span class="gold-pill">⭐ 트위스트 ${tp.points || 0}PT (${tp.wins || 0}승)</span>
          <span class="gold-pill">🏆 정복 ${tp.clearedFormats.length}/${TWIST_FORMATS.length}</span>
          <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
        </div>
      </div>

      <div class="modes-class-bar">
        <span>참가 직업:</span>
        ${playableClasses.map(c => `
          <button class="tavern-chip sm ${c.id === hub.selectedClass ? 'gold' : ''}" data-twist-cls="${c.id}" style="border-color:${c.color}">${c.name}</button>
        `).join('')}
      </div>
      ${hub.renderDeckPickerHTML(hub.selectedClass, {
        selectedValue: activeDeck.idx,
        attr: 'data-twist-deck',
        editAttr: 'data-twist-deck-edit',
        label: '🃏 트위스트 기본 덱:',
        extraHint: '※ 선택한 덱을 기반으로 각 트위스트 룰이 적용됩니다'
      })}

      <div class="modes-card-grid">
        ${TWIST_FORMATS.map(fmt => {
          const cleared = tp.clearedFormats.includes(fmt.id);
          return `
            <div class="mode-tile twist-tile ${cleared ? 'cleared' : ''}" style="--m-col:${fmt.color}">
              <div class="mt-head">
                <span class="mt-badge">${fmt.badge}</span>
                ${cleared ? '<span class="mt-done">✔ 첫승 보상 완료</span>' : `<span class="mt-rew">첫승 🪙${fmt.firstWinGold}G + ✨${fmt.firstWinDust}</span>`}
              </div>
              <h3>${fmt.name}</h3>
              <p>${fmt.desc}</p>
              <button class="tavern-gold-btn" data-play-twist="${fmt.id}">🌌 ${myCls.name} · [${activeDeck.name}] 입장!</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
  hub.root.querySelector('#btn-raid-to-cat')?.addEventListener('click', () => { hub.cataclysmTab = 'bosses'; hub.audio.play('legendary'); hub.open('cataclysm'); });
  hub.root.querySelectorAll('[data-twist-cls]').forEach(btn => {
    btn.addEventListener('click', () => {
      hub.selectedClass = btn.dataset.twistCls;
      hub.profile.lastSelectedClass = hub.selectedClass;
      hub.saveProfile();
      hub.audio.play('card_draw');
      hub.render();
    });
  });
  hub.root.querySelectorAll('[data-twist-deck]').forEach(btn => {
    btn.addEventListener('click', () => {
      hub.setActiveDeckSlot(hub.selectedClass, Number(btn.dataset.twistDeck));
      hub.audio.play('card_draw');
      hub.render();
    });
  });
  hub.root.querySelectorAll('[data-twist-deck-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [cid, sidx] = btn.dataset.twistDeckEdit.split(':');
      hub.openDeckEditorFor(cid, Number(sidx), 'twist');
    });
  });
  hub.root.querySelectorAll('[data-play-twist]').forEach(btn => {
    btn.addEventListener('click', () => {
      const fId = btn.dataset.playTwist;
      const fmt = TWIST_FORMATS.find(x => x.id === fId) || TWIST_FORMATS[0];
      const curDeck = hub.getActiveDeckSlot(hub.selectedClass);
      if (curDeck.cards.length === 0) {
        hub.showHubToast('⚠️ 선택한 덱이 비어 있습니다! ✏️ 편집으로 카드를 채우거나 다른 덱을 선택하세요.', 'warn');
        return;
      }
      const allCls = Object.keys(CLASSES).filter(k => k !== 'boss_lich');
      const enCls = allCls[Math.floor(Math.random() * allCls.length)];
      hub.audio.play('end_turn');
      hub.onStartMatch?.({
        matchMode: 'twist',
        twistFormatId: fmt.id,
        twistFormatName: fmt.name,
        twistRule: fmt.id,
        playerClass: hub.selectedClass,
        enemyClass: enCls,
        playerDeckIds: buildTwistDeck(fmt.id, hub.selectedClass, curDeck.cards),
        enemyDeckIds: buildTwistDeck(fmt.id, enCls, null),
        aiDifficulty: fmt.aiDiff || 'diamond',
        playerElo: hub.profile.elo,
        enemyElo: 1650
      });
    });
  });
}
