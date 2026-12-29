// ASTRAL HEARTH — Real Card Collection, Pack Unlocks, Golden Cards & Arcane Dust Crafting
import { CARDS, COLLECTIBLE_CARDS, DEFAULT_DECKS } from './cards.js';

export const CRAFT_COST = {
  free: 0,
  common: 40,
  rare: 100,
  epic: 400,
  legendary: 1200,
  mythic: 6400
};

export const DISENCHANT_VALUE = {
  free: 5,
  common: 15,
  rare: 35,
  epic: 120,
  legendary: 400,
  mythic: 1600
};

export const GOLDEN_CRAFT_COST = {
  free: 80,
  common: 100,
  rare: 200,
  epic: 400,
  legendary: 800,
  mythic: 12800
};

export const MYTHIC_PITY_MAX = 15;

export function getPackUnitCost(packType = 'mega300') {
  return packType === 'mythic_vault' ? 500 : 100;
}

export const CARD_BACKS = [
  { id: 'classic', name: '🍺 클래식 여관', price: 0, desc: '기본 제공되는 따뜻한 여관 카드 뒷면' },
  { id: 'aurora', name: '🌌 성계 오로라', price: 300, desc: '성좌의 오로라 빛이 감도는 푸른 카드 뒷면 (리바이어던 레이드 해금 가능)' },
  { id: 'icecrown', name: '❄️ 얼음왕관 룬', price: 350, desc: '죽음의 기사 서리 룬이 새겨진 빙결 카드 뒷면' },
  { id: 'blood', name: '🩸 선혈의 서약', price: 350, desc: '출혈과 치명타의 검붉은 카드 뒷면 (시즌 패스 Lv.12 해금 가능)' },
  { id: 'void', name: '🔮 공허 균열', price: 400, desc: '인신 공양 공허의 심연이 소용돌이치는 뒷면 (시즌 패스 Lv.18 해금 가능)' },
  { id: 'excalibur', name: '⚔ 황금 성검', price: 450, desc: '전설 성검 엑스칼리버 문양 (헬리오스 레이드 해금 가능)' },
  { id: 'archon', name: '👁️ 창세신 아콘 Ω', price: 500, desc: '창세신 아콘 ZERO 격파 기념 신화 카드 뒷면' },
  { id: 'arena12', name: '👑 12승 제왕', price: 600, desc: '투기장 제왕 & 시즌 패스 Lv.28 최고 영예 카드 뒷면' },
  { id: 'illidari', name: '🟣 일리다리 문장', price: 400, desc: '악마사냥꾼 지옥불 에메랄드 쌍날검 문양 (시즌패스 Lv.33)' },
  { id: 'titan_awake', name: '⚜️ 티탄 각성', price: 500, desc: '천공의 3대 권능 성좌 링 카드 뒷면 (시즌패스 Lv.38)' },
  { id: 'bg_champ', name: '♟️ 전장 챔피언', price: 500, desc: '선술집 전장 8인 오토배틀러 1위 영예 뒷면 (시즌패스 Lv.44)' },
  { id: 'grand_prix', name: '🏆 그랑프리 트로피', price: 600, desc: '아스트랄 그랑프리 토너먼트 챔피언 카드 뒷면 (시즌패스 Lv.48)' },
  { id: 'expedition_gold', name: '⛏️ 아제라이트 보물', price: 550, desc: '성계 대발굴 아제라이트 전설 보물 문양 카드 뒷면 (시즌패스 Lv.60 해금 가능)' },
  { id: 'great_dark', name: '🌌 끝없는 어둠', price: 600, desc: '끝없는 어둠의 성운과 별빛이 흐르는 우주 카드 뒷면 (시즌패스 Lv.80 해금 가능)' },
  { id: 'starship_admiral', name: '🚀 성계 제독 함선', price: 580, desc: '성계 우주선 엑소다르 함대 문장 카드 뒷면 (시즌패스 Lv.75 해금 가능)' }
];

export const BOARD_SKIN_SHOP = [
  { id: 'tavern', name: '🍺 별빛 여관', price: 0 },
  { id: 'icecrown', name: '❄️ 얼음왕관 성채', price: 350 },
  { id: 'void', name: '🌌 공허의 심연', price: 400 },
  { id: 'solar', name: '☀️ 황금 태양신전', price: 400 },
  { id: 'blood_arena', name: '🩸 선혈 투기장', price: 450 },
  { id: 'titan_sky', name: '⚜️ 티탄 천공신전', price: 500 },
  { id: 'fel_rift', name: '🟣 지옥불 균열', price: 500 },
  { id: 'clockwork_forge', name: '⚙️ 기계 태엽공방', price: 500 },
  { id: 'expedition_mine', name: '⛏️ 성계 수정 광산', price: 550 },
  { id: 'great_dark_nebula', name: '🌌 끝없는 어둠 성운', price: 600 },
  { id: 'nathria_castle', name: '🩸 나스리아 성채 연회장', price: 580 }
];
export function getCardCap(card) {
  return (card?.rarity === 'mythic' || card?.rarity === 'legendary') ? 1 : 2;
}

export function getDeckAllowedCount(profile, cardId) {
  const c = CARDS[cardId];
  if (!c) return 0;
  const owned = getOwnedCount(profile, cardId);
  if (owned <= 0) return 0;
  if (typeof c.deckCap === 'number') return c.deckCap;
  return owned;
}

export function ensureCollectionProfile(profile) {
  if (!profile.collection || typeof profile.collection !== 'object') profile.collection = {};
  if (!profile.goldenCards || typeof profile.goldenCards !== 'object') profile.goldenCards = {};
  if (typeof profile.dust !== 'number' || Number.isNaN(profile.dust)) profile.dust = 0;

  // Purge any legacy custom-forged card IDs from collection, decks, deck slots & active runs (v13.2.0)
  for (const cid of Object.keys(profile.collection)) {
    if (!CARDS[cid] || cid.startsWith('custom_')) delete profile.collection[cid];
  }
  for (const cid of Object.keys(profile.goldenCards)) {
    if (!CARDS[cid] || cid.startsWith('custom_')) delete profile.goldenCards[cid];
  }

  // Ensure all playable classes have a clean, valid starter deck (strip any removed custom_* IDs!)
  if (!profile.customDecks) profile.customDecks = {};
  for (const [clsId, deck] of Object.entries(DEFAULT_DECKS)) {
    if (clsId === 'boss_lich') continue;
    if (!Array.isArray(profile.customDecks[clsId])) {
      profile.customDecks[clsId] = [...deck];
    } else {
      const cleaned = profile.customDecks[clsId].filter(id => !!CARDS[id] && !String(id).startsWith('custom_'));
      profile.customDecks[clsId] = cleaned.length > 0 ? cleaned : [...deck];
    }
  }
  if (profile.deckSlots && typeof profile.deckSlots === 'object') {
    for (const [clsId, slots] of Object.entries(profile.deckSlots)) {
      if (!Array.isArray(slots)) continue;
      const fallback = DEFAULT_DECKS[clsId] || DEFAULT_DECKS.mage;
      for (const sl of slots) {
        if (!sl || !Array.isArray(sl.cards)) continue;
        const hadCustom = sl.cards.some(id => !CARDS[id] || String(id).startsWith('custom_'));
        if (hadCustom) {
          const cleaned = sl.cards.filter(id => !!CARDS[id] && !String(id).startsWith('custom_'));
          sl.cards = cleaned.length > 0 ? cleaned : [...fallback];
        }
      }
    }
  }
  for (const runObj of [profile.dungeonRun, profile.spire?.activeRun, profile.cataclysm?.survivalRun]) {
    if (runObj && Array.isArray(runObj.deck)) {
      const hadCustom = runObj.deck.some(id => !CARDS[id] || String(id).startsWith('custom_'));
      if (hadCustom) {
        const cleaned = runObj.deck.filter(id => !!CARDS[id] && !String(id).startsWith('custom_'));
        const fb = DEFAULT_DECKS[runObj.classId] || DEFAULT_DECKS.mage;
        runObj.deck = cleaned.length > 0 ? cleaned : [...fb];
      }
    }
  }

  // Unlock all core (non-expansion) starter cards at full playset so all 9 classes play immediately
  for (const c of COLLECTIBLE_CARDS) {
    if (!c.isExpansion || c.isCustomForged) {
      const cap = getCardCap(c);
      if ((profile.collection[c.id] || 0) < cap) {
        profile.collection[c.id] = cap;
      }
    }
  }

  // One-time V2 Grand Expansion gift: +2,000G (20 packs!) & +800 Dust!
  if (!profile.v2ExpansionGrant) {
    profile.v2ExpansionGrant = true;
    profile.gold = (profile.gold || 0) + 2000;
    profile.dust = (profile.dust || 0) + 800;
  }

  // One-time V3 Mega-300 Expansion gift: +3,000G (30 packs!) & +1,600 Dust!
  if (!profile.v3Mega300Grant) {
    profile.v3Mega300Grant = true;
    profile.gold = (profile.gold || 0) + 3000;
    profile.dust = (profile.dust || 0) + 1600;
  }

  // One-time V4 Grand Update gift: +1,500G & +1,200 Dust + 1 Free Arena Ticket!
  if (!profile.v4GrandUpdateGrant) {
    profile.v4GrandUpdateGrant = true;
    profile.gold = (profile.gold || 0) + 1500;
    profile.dust = (profile.dust || 0) + 1200;
    profile.freeArenaTickets = (profile.freeArenaTickets || 0) + 1;
  }

  // One-time V6 Master 20-Update Celebration Gift: +2,000G & +1,200 Dust + 1 Free Arena Ticket!
  if (!profile.v6MasterUpdateGrant) {
    profile.v6MasterUpdateGrant = true;
    profile.gold = (profile.gold || 0) + 2000;
    profile.dust = (profile.dust || 0) + 1200;
    profile.freeArenaTickets = (profile.freeArenaTickets || 0) + 1;
  }

  // One-time v6.9.5 Low-Cost Legendaries Gift: +1,000G & +1,200 Dust!
  if (!profile.v695LowLegGrant) {
    profile.v695LowLegGrant = true;
    profile.gold = (profile.gold || 0) + 1000;
    profile.dust = (profile.dust || 0) + 1200;
  }

  // One-time v6.9.7 Low-Cost Legendaries Wave 2 (60 NEW!) Gift: +2,000G & +2,400 Dust!
  if (!profile.v697LowLegWave2Grant) {
    profile.v697LowLegWave2Grant = true;
    profile.gold = (profile.gold || 0) + 2000;
    profile.dust = (profile.dust || 0) + 2400;
  }

  // One-time v7.9 GENESIS 10-Update Grand Celebration Gift: +3,000G · +3,600 Dust · +2 Arena Tickets!
  if (!profile.v79GenesisGrant) {
    profile.v79GenesisGrant = true;
    profile.gold = (profile.gold || 0) + 3000;
    profile.dust = (profile.dust || 0) + 3600;
    profile.freeArenaTickets = (profile.freeArenaTickets || 0) + 2;
  }

  // One-time v8.0.0 EXPEDITION & FINALE Celebration Gift: +3,000G · +3,000 Dust · +2 Arena Tickets!
  if (!profile.v80ExpeditionGrant) {
    profile.v80ExpeditionGrant = true;
    profile.gold = (profile.gold || 0) + 3000;
    profile.dust = (profile.dust || 0) + 3000;
    profile.freeArenaTickets = (profile.freeArenaTickets || 0) + 2;
  }

  // One-time v9.0.0 GREAT DARK BEYOND Celebration Gift: +3,500G · +3,500 Dust · +2 Arena Tickets!
  if (!profile.v90GreatDarkGrant) {
    profile.v90GreatDarkGrant = true;
    profile.gold = (profile.gold || 0) + 3500;
    profile.dust = (profile.dust || 0) + 3500;
    profile.freeArenaTickets = (profile.freeArenaTickets || 0) + 2;
  }

  // Clean up deprecated orb_nameless if present from earlier test
  if (profile.collection.orb_nameless) delete profile.collection.orb_nameless;
  for (const d of Object.values(profile.customDecks)) {
    if (Array.isArray(d)) {
      for (let i = d.length - 1; i >= 0; i--) {
        if (d[i] === 'orb_nameless') d.splice(i, 1);
      }
    }
  }

  return profile;
}

export function getOwnedCount(profile, cardId) {
  const c = CARDS[cardId];
  if (!c) return 0;
  if (c.isCustomForged) return getCardCap(c);
  return profile?.collection?.[cardId] || 0;
}

export function getCollectionProgress(profile) {
  const expCards = COLLECTIBLE_CARDS.filter(c => c.isExpansion && !c.isCustomForged);
  let ownedExp = 0;
  for (const c of expCards) {
    if ((profile.collection?.[c.id] || 0) > 0) ownedExp += 1;
  }
  let ownedAll = 0;
  for (const c of COLLECTIBLE_CARDS) {
    if (getOwnedCount(profile, c.id) > 0) ownedAll += 1;
  }
  return {
    ownedExp,
    totalExp: expCards.length,
    ownedAll,
    totalAll: COLLECTIBLE_CARDS.length
  };
}

export function rollPackCards(profile, packType = 'mega300') {
  const mythicPool = COLLECTIBLE_CARDS.filter(c => c.rarity === 'mythic' && !c.isCustomForged);
  const nonMythic = (c) => c.rarity !== 'mythic' && !c.isCustomForged;
  const basePool = packType === 'mythic_vault'
    ? COLLECTIBLE_CARDS.filter(c => c.isExpansion && nonMythic(c))
    : packType === 'cataclysm60'
    ? COLLECTIBLE_CARDS.filter(c => c.set === 'cataclysm60' && nonMythic(c))
    : packType === 'eternity1000'
    ? COLLECTIBLE_CARDS.filter(c => c.set === 'eternity1000')
    : packType === 'pantheon1000'
    ? COLLECTIBLE_CARDS.filter(c => c.set === 'pantheon1000')
    : packType === 'shadows60'
    ? COLLECTIBLE_CARDS.filter(c => c.set === 'shadows60')
    : packType === 'grimoire100'
    ? COLLECTIBLE_CARDS.filter(c => c.set === 'grimoire100')
    : packType === 'cosmos300'
    ? COLLECTIBLE_CARDS.filter(c => c.set === 'cosmos300')
    : packType === 'great_dark'
      ? COLLECTIBLE_CARDS.filter(c => c.set === 'great_dark' || (nonMythic(c) && (c.starshipPiece || !!c.infuse || !!c.overkill)))
    : packType === 'expedition'
      ? COLLECTIBLE_CARDS.filter(c => c.set === 'expedition' || (nonMythic(c) && (c.excavate || c.miniaturize || !!c.finale)))
    : packType === 'titan_war'
      ? COLLECTIBLE_CARDS.filter(c => c.set === 'titan_war' || (nonMythic(c) && (c.isTitan || c.magnetic || c.frenzy || c.dormantTurns || c.forge)))
      : packType === 'dh_master'
        ? COLLECTIBLE_CARDS.filter(c => nonMythic(c) && (c.classId === 'demonhunter' || (c.classId === 'neutral' && c.set === 'titan_war')))
        : packType === 'low_leg'
          ? COLLECTIBLE_CARDS.filter(c => nonMythic(c) && (c.set === 'low_leg' || (c.cost <= 3 && c.isExpansion)))
          : packType === 'twilight60'
            ? COLLECTIBLE_CARDS.filter(c => c.set === 'twilight60' || c.set === 'season1' || c.set === 'low_leg')
            : packType === 'hero_dk'
              ? COLLECTIBLE_CARDS.filter(c => c.set === 'hero_dk' || (c.isExpansion && nonMythic(c)))
              : packType === 'mega300'
                ? COLLECTIBLE_CARDS.filter(c => c.set === 'mega300' || c.set === 'hero_dk')
                : packType === 'expansion'
                  ? COLLECTIBLE_CARDS.filter(c => c.isExpansion && nonMythic(c))
                  : COLLECTIBLE_CARDS.filter(c => nonMythic(c));

  const commons = basePool.filter(c => c.rarity === 'common');
  const rares = basePool.filter(c => c.rarity === 'rare');
  const epics = basePool.filter(c => c.rarity === 'epic');
  const legs = packType === 'low_leg'
    ? COLLECTIBLE_CARDS.filter(c => c.rarity === 'legendary' && c.cost <= 3 && !c.isCustomForged)
    : packType === 'hero_dk'
      ? COLLECTIBLE_CARDS.filter(c => c.set === 'hero_dk')
      : basePool.filter(c => c.rarity === 'legendary');

  const pickSmart = (arr, strictUnowned = false) => {
    const pool = arr.length > 0 ? arr : basePool;
    const unowned = pool.filter(c => (profile.collection[c.id] || 0) < getCardCap(c));
    const src = (unowned.length > 0 && (strictUnowned || Math.random() < 0.65)) ? unowned : pool;
    return src[Math.floor(Math.random() * src.length)];
  };

  let gotMythicInPack = false;
  const isVault = packType === 'mythic_vault';
  const isCatPack = packType === 'cataclysm60';
  const catMythicPool = isCatPack ? COLLECTIBLE_CARDS.filter(c => c.set === 'cataclysm60' && c.rarity === 'mythic') : [];
  const canJackpotMythic = packType === 'classic' || packType === 'expansion';
  const fortuneLv = profile.cataclysm?.talents?.t_mythic_fortune || 0;
  const effPityMax = Math.max(10, MYTHIC_PITY_MAX - fortuneLv);
  const vaultBonus = fortuneLv * 0.005;
  const forcePityMythic = isVault && mythicPool.length > 0 && (profile.mythicPity || 0) >= (effPityMax - 1);

  const results = [];
  for (let i = 0; i < 5; i++) {
    const r = Math.random();
    let card;
    if (isCatPack && catMythicPool.length > 0 && i === 4 && Math.random() < 0.015) {
      card = pickSmart(catMythicPool, true);
      gotMythicInPack = true;
    } else if (mythicPool.length > 0 && (
      (forcePityMythic && i === 4 && !gotMythicInPack) ||
      (isVault && Math.random() < ((i === 4 ? 0.06 : 0.015) + vaultBonus)) ||
      (canJackpotMythic && Math.random() < 0.002)
    )) {
      card = pickSmart(mythicPool, true);
      gotMythicInPack = true;
    } else if (isVault) {
      if (r < 0.45) card = pickSmart(legs);
      else if (r < 0.80) card = pickSmart(epics);
      else card = pickSmart(rares);
    } else {
      const legChance = packType === 'low_leg' ? (i === 4 ? 0.75 : 0.42)
        : (packType === 'cataclysm60' || packType === 'eternity1000' || packType === 'pantheon1000' || packType === 'shadows60' || packType === 'grimoire100' || packType === 'cosmos300' || packType === 'great_dark' || packType === 'expedition' || packType === 'titan_war') ? (i === 4 ? 0.65 : 0.35)
          : packType === 'dh_master' ? (i === 4 ? 0.60 : 0.28)
            : (packType === 'hero_dk' ? (i === 4 ? 0.55 : 0.25) : 0.18);
      if (r < legChance) card = pickSmart(legs);
      else if (r < 0.40) card = pickSmart(epics);
      else if (i === 4 || r < 0.72) card = pickSmart(rares);
      else card = pickSmart(commons);
    }

    const isGolden = Math.random() < 0.12;
    const cap = getCardCap(card);
    const before = profile.collection[card.id] || 0;
    let status = 'new'; // 'new' | 'added' | 'dusted'
    let dustGained = 0;

    if (before < cap) {
      profile.collection[card.id] = before + 1;
      status = before === 0 ? 'new' : 'added';
    } else {
      const baseDust = DISENCHANT_VALUE[card.rarity] || 15;
      dustGained = isGolden ? baseDust * 3 : baseDust;
      profile.dust = (profile.dust || 0) + dustGained;
      status = 'dusted';
    }
    if (isGolden) {
      profile.goldenCards[card.id] = true;
    }

    results.push({ card, isGolden, status, dustGained });
  }

  if (isVault) {
    profile.mythicPity = gotMythicInPack ? 0 : (profile.mythicPity || 0) + 1;
  }

  return results;
}

export function craftCardWithDust(profile, cardId) {
  const c = CARDS[cardId];
  if (!c) return { ok: false, reason: '카드 없음' };
  const cap = getCardCap(c);
  const owned = profile.collection[cardId] || 0;
  if (owned >= cap) return { ok: false, reason: '이미 최대 보유' };
  const cost = CRAFT_COST[c.rarity] || 40;
  if ((profile.dust || 0) < cost) return { ok: false, reason: `가루 부족 (${cost} 필요)` };
  profile.dust -= cost;
  profile.collection[cardId] = owned + 1;
  return { ok: true, cost };
}

export function disenchantCardWithDust(profile, cardId) {
  const c = CARDS[cardId];
  if (!c || !c.isExpansion || c.isCustomForged) return { ok: false, reason: '기본 스타터 카드는 분해 불가' };
  const owned = profile.collection?.[cardId] || 0;
  if (owned <= 0) return { ok: false, reason: '보유한 카드가 없습니다' };
  const refund = DISENCHANT_VALUE[c.rarity] || 15;
  profile.collection[cardId] = owned - 1;
  profile.dust = (profile.dust || 0) + refund;
  return { ok: true, refund };
}

export function craftGoldenCard(profile, cardId) {
  const c = CARDS[cardId];
  if (!c) return { ok: false, reason: '카드 없음' };
  if (getOwnedCount(profile, cardId) <= 0) return { ok: false, reason: '먼저 일반 카드를 보유해야 황금 업그레이드 가능!' };
  profile.goldenCards = profile.goldenCards || {};
  if (profile.goldenCards[cardId]) return { ok: false, reason: '이미 황금 카드입니다' };
  const cost = GOLDEN_CRAFT_COST[c.rarity] || 100;
  if ((profile.dust || 0) < cost) return { ok: false, reason: `가루 부족 (${cost} 필요)` };
  profile.dust -= cost;
  profile.goldenCards[cardId] = true;
  return { ok: true, cost };
}

export function buyOrEquipCardBack(profile, cardBackId) {
  const cb = CARD_BACKS.find(x => x.id === cardBackId);
  if (!cb) return { ok: false, msg: '존재하지 않는 뒷면' };
  profile.cosmetics = profile.cosmetics || { cardBack: 'classic', ownedCardBacks: ['classic'], boardSkin: 'tavern', ownedBoardSkins: ['tavern'], bgmTrack: 'lute' };
  if (!profile.cosmetics.ownedCardBacks.includes(cb.id)) {
    if ((profile.gold || 0) < cb.price) return { ok: false, msg: `골드 부족 (${cb.price}G 필요)` };
    profile.gold -= cb.price;
    profile.cosmetics.ownedCardBacks.push(cb.id);
  }
  profile.cosmetics.cardBack = cb.id;
  return { ok: true, msg: `🃏 [${cb.name}] 장착 완료!` };
}

export function buyOrEquipBoardSkin(profile, skinId) {
  const sk = BOARD_SKIN_SHOP.find(x => x.id === skinId);
  if (!sk) return { ok: false, msg: '존재하지 않는 전장 스킨' };
  profile.cosmetics = profile.cosmetics || { cardBack: 'classic', ownedCardBacks: ['classic'], boardSkin: 'tavern', ownedBoardSkins: ['tavern'], bgmTrack: 'lute' };
  if (!profile.cosmetics.ownedBoardSkins.includes(sk.id)) {
    if ((profile.gold || 0) < sk.price) return { ok: false, msg: `골드 부족 (${sk.price}G 필요)` };
    profile.gold -= sk.price;
    profile.cosmetics.ownedBoardSkins.push(sk.id);
  }
  profile.cosmetics.boardSkin = sk.id;
  return { ok: true, msg: `🎨 [${sk.name}] 전장 스킨 적용 완료!` };
}
