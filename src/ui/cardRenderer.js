// Authentic Hearthstone Card Frame & Board Minion Oval Token Renderer
import { CLASSES } from '../data/cards.js';
import { customArt } from '../data/customArtStore.js';
import { decorateKeywordsHTML } from '../data/glossary.js';

const RARITY_GEMS = {
  free: { color: '#9aa5bc', label: '기본' },
  common: { color: '#dce4f2', label: '일반' },
  rare: { color: '#389dff', label: '희귀' },
  epic: { color: '#c45cff', label: '영웅' },
  legendary: { color: '#ffae2b', label: '전설' },
  mythic: { color: '#ff3b9a', label: '신화' }
};

const TRIBE_LABELS = {
  beast: '야수',
  murloc: '멀록',
  dragon: '용족',
  demon: '악마',
  mech: '기계',
  undead: '언데드',
  elemental: '정령'
};

export function renderFullCardHTML(card, opts = {}) {
  const { playable = false, selected = false, descHTML = null, compact = false, extraClass = '', effectiveCost = null, canTrade = false, isGolden = false, outcastActive = false, canForge = false, finaleActive = false, colossalWarn = null, colossalConfirming = false } = opts;
  const cls = CLASSES[card.classId];
  const frameCol = cls ? cls.color : '#8a7b66';
  const gem = RARITY_GEMS[card.rarity] || RARITY_GEMS.common;
  const isMythic = card.rarity === 'mythic';
  const isLeg = card.rarity === 'legendary';
  const desc = decorateKeywordsHTML(descHTML !== null ? descHTML : (card.desc || ''));
  const plainDescLen = String(descHTML !== null ? descHTML : (card.desc || '')).replace(/<[^>]+>/g, '').trim().length;
  const descSizeCls = plainDescLen > 74 ? 'desc-xl' : plainDescLen > 50 ? 'desc-lg' : plainDescLen > 30 ? 'desc-md' : '';
  const shownCost = effectiveCost !== null ? effectiveCost : card.cost;
  const baseC = card.baseCost ?? card.cost;
  const costClass = shownCost < baseC ? 'discounted' : shownCost > baseC ? 'taxed' : '';
  const artSrc = customArt.resolveCardArt(card.id, card.art);
  const tribeName = TRIBE_LABELS[card.tribe || card.def?.tribe] || '';
  const kws = card.keywords || card.def?.keywords || [];
  const hasCrit = kws.includes('critical');
  const bleedVal = card.bleed || card.def?.bleed || 0;
  const isTradeable = !!(card.tradeable || card.def?.tradeable);
  const isColossal = !!(card.colossalTokens?.length || card.def?.colossalTokens?.length);
  const hasOutcast = !!(card.outcast || card.def?.outcast);
  const isTitan = !!(card.isTitan || card.def?.isTitan);
  const isMagnetic = !!(card.magnetic || card.def?.magnetic);
  const hasFrenzy = !!(card.frenzy || card.def?.frenzy);
  const dormantN = card.dormantTurns || card.def?.dormantTurns || 0;
  const hasForge = !!(card.def?.forge && !card.forged);
  const hasExcavate = !!(card.excavate || card.def?.excavate || card.battlecry?.type === 'excavate' || card.def?.battlecry?.type === 'excavate' || card.effect?.type === 'excavate' || card.def?.effect?.type === 'excavate');
  const hasMiniaturize = !!(card.miniaturize || card.def?.miniaturize);
  const hasFinale = !!(card.finale || card.def?.finale);
  const isMini = !!(card.isMini || card.def?.isMini);
  const isStarshipPiece = !!(card.starshipPiece || card.def?.starshipPiece);
  const isStarshipCard = !!(card.isStarship || card.def?.isStarship);
  const infuseSpec = card.infuse || card.def?.infuse;
  const isInfused = !!card.infused;
  const infuseProgress = card.infuseProgress || 0;
  const hasInfuse = !!infuseSpec;
  const hasOverkill = !!(card.overkill || card.def?.overkill);

  return `
    <div class="hs-card type-${card.type} rarity-${card.rarity} ${isTitan ? 'is-titan-card' : ''} ${card.forged ? 'is-forged-card' : ''} ${isMini ? 'is-mini-card' : ''} ${isInfused ? 'is-infused-card' : ''} ${(isStarshipPiece || isStarshipCard) ? 'is-starship-card' : ''} ${finaleActive ? 'finale-ready' : ''} ${colossalWarn ? 'colossal-warn' : ''} ${colossalConfirming ? 'colossal-confirming' : ''} ${hasCrit ? 'has-crit' : ''} ${bleedVal > 0 ? 'has-bleed' : ''} ${isGolden ? 'is-golden' : ''} ${outcastActive ? 'outcast-active' : ''} ${playable ? 'playable' : ''} ${selected ? 'selected' : ''} ${compact ? 'compact' : ''} ${extraClass}"
         data-card-uid="${card.uid || card.id}" style="--cls-col:${frameCol}; --gem-col:${gem.color}">
      ${isMythic ? '<div class="hs-leg-dragon mythic-crest">❖ MYTHIC ❖</div>' : (isTitan ? '<div class="hs-leg-dragon titan-crest">⚜️ TITAN ⚜️</div>' : (isLeg ? '<div class="hs-leg-dragon">✦ LEGENDARY ✦</div>' : ''))}
      ${(hasCrit || bleedVal > 0 || isColossal || isTradeable || hasOutcast || isTitan || isMagnetic || hasFrenzy || dormantN > 0 || hasForge || hasExcavate || hasMiniaturize || hasFinale || isMini || isStarshipPiece || isStarshipCard || hasInfuse || hasOverkill) ? `
        <div class="hs-kw-tags">
          ${isStarshipPiece ? '<span class="hs-starship-tag" data-kw-id="starship">🚀부품</span>' : (isStarshipCard ? '<span class="hs-starship-tag" data-kw-id="starship">🚀우주선</span>' : '')}
          ${hasInfuse ? (isInfused ? '<span class="hs-infuse-tag done" data-kw-id="infuse">✨주입완료</span>' : `<span class="hs-infuse-tag" data-kw-id="infuse">🩸주입 ${infuseProgress}/${infuseSpec.need}</span>`) : ''}
          ${hasOverkill ? '<span class="hs-overkill-tag" data-kw-id="overkill">💥압살</span>' : ''}
          ${isTitan ? '<span class="hs-titan-tag" data-kw-id="titan">⚜️티탄</span>' : ''}
          ${hasExcavate ? '<span class="hs-exc-tag" data-kw-id="excavate">⛏️발굴</span>' : ''}
          ${hasMiniaturize ? '<span class="hs-mini-tag" data-kw-id="miniaturize">🧩미니미</span>' : ''}
          ${isMini ? '<span class="hs-mini-copy-tag" data-kw-id="miniaturize">🧩미니</span>' : ''}
          ${hasFinale ? `<span class="hs-fin-tag ${finaleActive ? 'glow' : ''}" data-kw-id="finale">🎵피날레</span>` : ''}
          ${isMagnetic ? '<span class="hs-mag-tag" data-kw-id="magnetic">🧲합체</span>' : ''}
          ${hasFrenzy ? '<span class="hs-frz-tag" data-kw-id="frenzy">🔥광폭</span>' : ''}
          ${dormantN > 0 ? `<span class="hs-drm-tag" data-kw-id="dormant">🌑휴면${dormantN}</span>` : ''}
          ${hasForge && !canForge ? '<span class="hs-frg-tag" data-kw-id="forge">⚒️제련</span>' : ''}
          ${hasCrit ? '<span class="hs-crit-tag" data-kw-id="critical">💥치명</span>' : ''}
          ${bleedVal > 0 ? `<span class="hs-bleed-tag" data-kw-id="bleed">🩸출혈${bleedVal}</span>` : ''}
          ${isColossal ? '<span class="hs-col-tag" data-kw-id="colossal">⚡거수</span>' : ''}
          ${hasOutcast ? `<span class="hs-outcast-tag ${outcastActive ? 'glow' : ''}" data-kw-id="outcast">🟣추방자</span>` : ''}
          ${isTradeable && !canTrade ? '<span class="hs-trade-tag" data-kw-id="tradeable">🔄교환</span>' : ''}
        </div>
      ` : ''}
      ${finaleActive ? '<div class="hs-finale-ready-pill" data-kw-id="finale">🎵 피날레 활성!</div>' : ''}
      ${colossalWarn ? `<div class="hs-colossal-warn-pill ${colossalConfirming ? 'confirming' : ''}" data-kw-id="colossal">${colossalConfirming ? '⚠️ 재클릭 시 소환!' : `⚠️ 파츠 ${colossalWarn.skipped}기 스킵!`}</div>` : ''}
      ${canTrade ? `<button type="button" class="hs-trade-btn" data-trade-uid="${card.uid}" data-kw-id="tradeable">🔄 1코 교환</button>` : ''}
      ${canForge ? `<button type="button" class="hs-forge-btn" data-forge-uid="${card.uid}" data-kw-id="forge" title="클릭(또는 우클릭/덱으로 드래그)하여 2마나로 영구 제련 강화!">⚒️ 2코 제련</button>` : ''}
      <div class="hs-mana-gem ${costClass}">${shownCost}</div>
      <div class="hs-card-art">
        <img src="${artSrc}" alt="${card.name}" draggable="false">
      </div>
      <div class="hs-card-banner"><span>${card.name}</span></div>
      <div class="hs-rarity-jewel" title="${gem.label}"></div>
      <div class="hs-card-desc ${descSizeCls}"><div class="hs-card-desc-inner">${desc}</div></div>
      ${card.type === 'minion' ? `
        <div class="hs-stat-atk">${card.atk}</div>
        ${tribeName ? `<div class="hs-tribe-tag">${tribeName}</div>` : ''}
        <div class="hs-stat-hp">${card.hp}</div>
      ` : card.type === 'weapon' ? `
        <div class="hs-stat-atk weapon">${card.atk}</div>
        <div class="hs-stat-hp weapon">${card.dur}</div>
      ` : card.type === 'location' ? `
        <div class="hs-loc-tag" data-kw-id="location">🏛️ 장소</div>
        <div class="hs-stat-hp loc-dur">🏛${card.dur || card.def?.dur || 3}</div>
      ` : card.type === 'hero' ? `
        <div class="hs-hero-tag" data-kw-id="hero_card">👑 영웅 교체</div>
        <div class="hs-stat-hp hero-arm">🛡${card.def?.armorGain || card.armorGain || 5}</div>
      ` : `<div class="hs-spell-tag" ${card.def?.isQuest ? 'data-kw-id="quest"' : ''}>${card.def?.isQuest ? '📜 퀘스트' : '주문'}</div>`}
    </div>
  `;
}

export function renderBoardMinionHTML(m, side, opts = {}) {
  const { canAttack = false, isTargetable = false, isSelected = false, canActivateLoc = false, canUseTitan = false, locFullWarn = null, locConfirming = false } = opts;
  if (m.isLocation) {
    const ready = canActivateLoc && m.cooldown === 0 && m.dur > 0;
    const topLabel = m.cooldown > 0
      ? '⏳ 쿨타임'
      : (ready && locConfirming)
        ? '⚠️ 재클릭 발동'
        : (ready && locFullWarn)
          ? '⚠️ 전장 가득!'
          : '⚡ 클릭 발동';
    const warnTip = (ready && locFullWarn)
      ? ` · ⚠️ 전장이 가득 차서 지금 발동 시 [${locFullWarn}] 소환 불가!`
      : '';
    return `
      <div class="hs-minion is-location ${ready ? 'loc-ready can-attack' : 'loc-cooling'} ${ready && locFullWarn ? 'loc-full-warn' : ''} ${ready && locConfirming ? 'loc-confirming' : ''}"
           data-minion-uid="${m.uid}" data-loc-uid="${m.uid}" data-side="${side}"
           title="🏛️ 장소 [${m.name}] (남은 내구도 ${m.dur}/${m.maxDur}) — ${m.cooldown > 0 ? '다음 턴 재사용 가능' : '클릭하여 장소 효과 발동!'}${warnTip}">
        <div class="loc-frame-top">🏛️ ${topLabel}</div>
        <div class="hs-minion-oval loc-oval">
          <img src="${customArt.resolveCardArt(m.id, m.art)}" alt="${m.name}" draggable="false">
        </div>
        <div class="hs-minion-name">${m.name}</div>
        <div class="hs-m-hp loc-dur-badge">${m.dur}</div>
      </div>
    `;
  }
  const damaged = m.hp < m.maxHp;
  const buffedAtk = m.atk > m.baseAtk;
  const badges = [];
  if (m.deathrattle) badges.push('<span class="mb-icon dr" data-kw-id="deathrattle">💀</span>');
  if (m.lifesteal) badges.push('<span class="mb-icon ls" data-kw-id="lifesteal">💜</span>');
  if (m.poisonous) badges.push('<span class="mb-icon ps" data-kw-id="poisonous">☠</span>');
  if (m.windfury) badges.push('<span class="mb-icon wf" data-kw-id="windfury">🌪</span>');
  if (m.stealth) badges.push('<span class="mb-icon st" data-kw-id="stealth">👤</span>');
  if (m.reflect) badges.push('<span class="mb-icon rf" data-kw-id="reflect">🪞</span>');
  if (m.reborn) badges.push('<span class="mb-icon rb" data-kw-id="reborn">♻️</span>');
  if (m.spellburst) badges.push('<span class="mb-icon sb" data-kw-id="spellburst">✨</span>');
  if (m.frenzy && !m.frenzyUsed) badges.push('<span class="mb-icon frz" data-kw-id="frenzy">🔥</span>');
  if (m.critical) badges.push('<span class="mb-icon crit" data-kw-id="critical">💥</span>');
  if (m.bleed > 0) badges.push(`<span class="mb-icon bleed" data-kw-id="bleed">🩸${m.bleed}</span>`);
  if (m.spellDamage > 0) badges.push(`<span class="mb-icon sp" data-kw-id="spellDamage">✦+${m.spellDamage}</span>`);
  if (m.endOfTurnDmg > 0) badges.push('<span class="mb-icon eot" title="턴 종료 시 피해">🔥</span>');
  if (m.isMini) badges.push('<span class="mb-icon mini" data-kw-id="miniaturize">🧩</span>');
  if (m.def?.starshipPiece && !m.silenced) badges.push('<span class="mb-icon starship-piece" data-kw-id="starship">🚀</span>');
  if ((m.overkill || m.def?.overkill) && !m.silenced) badges.push('<span class="mb-icon overkill" data-kw-id="overkill">💥⚔️</span>');
  if (m.isStarship) badges.push('<span class="mb-icon starship-assembled" data-kw-id="starship">🚀</span>');
  const isBleeding = (m.bleedTurns || 0) > 0 && (m.bleedDmg || 0) > 0;
  const titanRem = m.isTitan ? (m.titanAbilities?.length || 3) - (m.titanUsed?.length || 0) : 0;
  const isDormant = (m.dormantTurns || 0) > 0;

  return `
    <div class="hs-minion ${m.isTitan ? 'is-titan' : ''} ${m.isMini ? 'is-mini' : ''} ${m.isStarship ? 'is-starship' : ''} ${isDormant ? 'is-dormant' : ''} ${canUseTitan ? 'titan-ready can-attack' : ''} ${m.taunt && !isDormant ? 'has-taunt' : ''} ${m.divineShield ? 'has-shield' : ''} ${m.stealth ? 'is-stealth' : ''} ${m.reflect ? 'has-reflect' : ''} ${m.reborn ? 'has-reborn' : ''} ${m.frozen ? 'is-frozen' : ''} ${isBleeding ? 'is-bleeding' : ''} ${canAttack && !isDormant ? 'can-attack' : ''} ${isTargetable && !isDormant ? 'valid-target' : ''} ${isSelected ? 'selected-attacker' : ''} ${m.rarity === 'mythic' ? 'is-mythic' : (m.rarity === 'legendary' ? 'is-legendary' : '')}"
         data-minion-uid="${m.uid}" data-side="${side}" title="${m.name} (${m.atk}/${m.hp})${m.isStarship ? ' · 🚀 성계 우주선' : (m.def?.starshipPiece && !m.silenced ? ' · 🚀 우주선 부품' : '')}${isDormant ? ` · 🌑 휴면 (${m.dormantTurns}턴 후 각성 · 무적)` : ''}${m.isTitan ? ` · ⚜️ 티탄 (남은 권능 ${titanRem}/3 — 클릭해 발동!)` : ''}${isBleeding ? ` · 🩸 출혈 -${m.bleedDmg}/턴 (${m.bleedTurns}턴, 회복 -50%)` : ''}">
      ${isDormant ? `<div class="dormant-badge" data-kw-id="dormant">🌑 휴면 ${m.dormantTurns}T</div>` : ''}
      ${m.isTitan && !isDormant ? `<div class="titan-pip-bar" data-kw-id="titan">⚜️ ${'●'.repeat(Math.max(0, titanRem))}${'○'.repeat(Math.max(0, 3 - titanRem))}</div>` : ''}
      ${m.taunt ? '<div class="taunt-crest"></div>' : ''}
      ${m.divineShield ? '<div class="divine-shield-bubble"></div>' : ''}
      ${m.stealth ? '<div class="stealth-shroud"></div>' : ''}
      ${m.frozen ? '<div class="frozen-shell">❄</div>' : ''}
      ${isBleeding ? `<div class="bleed-debuff-pill" title="출혈 상태: 회복 50% 감소 · 턴 종료마다 피해 ${m.bleedDmg} (${m.bleedTurns}턴 남음)">🩸-${m.bleedDmg} (${m.bleedTurns}T)</div>` : ''}
      ${m.summoningSick && !canAttack && !m.frozen ? '<div class="zzz-tag">Zzz</div>' : ''}
      <div class="hs-minion-oval">
        <img src="${customArt.resolveCardArt(m.id, m.art)}" alt="${m.name}" draggable="false">
      </div>
      <div class="hs-minion-name">${m.name}</div>
      ${badges.length ? `<div class="hs-minion-badges">${badges.join('')}</div>` : ''}
      <div class="hs-m-atk ${buffedAtk ? 'buffed' : ''}">${m.atk}</div>
      <div class="hs-m-hp ${damaged ? 'damaged' : ''}">${m.hp}</div>
    </div>
  `;
}
