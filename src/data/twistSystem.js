// ASTRAL HEARTH v9.0.0 — Mode #11: 🌌 아스트랄 트위스트 (ASTRAL TWIST — 4 Special Seasonal Rule Formats)
import { CLASSES, CARDS, COLLECTIBLE_CARDS, DEFAULT_DECKS } from './cards.js';

export const TWIST_FORMATS = [
  {
    id: 'starship_orbit',
    name: '🚀 성계 함대 전선',
    badge: 'TWIST 01',
    color: '#5ecbff',
    desc: '양측 시작 시 2/3 우주선 부품(도발)이 전장에 배치되며, 🚀 우주선 발사 비용이 (2) 감소합니다!',
    aiDiff: 'diamond',
    firstWinGold: 180,
    firstWinDust: 120
  },
  {
    id: 'infuse_citadel',
    name: '🩸✨ 주입의 성채',
    badge: 'TWIST 02',
    color: '#ff6685',
    desc: '매 내 턴 시작 시 1/1 속공 [성계 유령]을 자동 소환합니다! 🩸 주입과 💀 시체가 초고속으로 가속됩니다!',
    aiDiff: 'diamond',
    firstWinGold: 180,
    firstWinDust: 120
  },
  {
    id: 'wonders_mini',
    name: '⚡ 4코 이하 경량전',
    badge: 'TWIST 03',
    color: '#7dff9b',
    desc: '비용 4 이하 카드만 덱에 허용(자동 필터·보충)되며, 시작 생명력 25 · 매 턴 카드 1장 추가 드로우!',
    aiDiff: 'platinum',
    firstWinGold: 180,
    firstWinDust: 120
  },
  {
    id: 'dual_class_chaos',
    name: '👑 이중 직업 성계전',
    badge: 'TWIST 04',
    color: '#ffd166',
    desc: '내 직업 덱에 제2 직업의 핵심 카드 8장을 혼합 편성해 꿈의 이중 직업 콤보를 펼칩니다!',
    aiDiff: 'diamond',
    firstWinGold: 180,
    firstWinDust: 120
  }
];

const EXODIA_SKIP = new Set(['orb_flame', 'orb_frost', 'orb_astral', 'orb_void', 'orb_life', 'sp_spirit_bomb']);

export function getTwistFormatById(id) {
  return TWIST_FORMATS.find(f => f.id === id) || TWIST_FORMATS[0];
}

export function ensureTwistProfile(profile) {
  if (!profile.twist || typeof profile.twist !== 'object') {
    profile.twist = { points: 0, wins: 0, games: 0, clearedFormats: [] };
  }
  if (typeof profile.twist.points !== 'number') profile.twist.points = 0;
  if (typeof profile.twist.wins !== 'number') profile.twist.wins = 0;
  if (typeof profile.twist.games !== 'number') profile.twist.games = 0;
  if (!Array.isArray(profile.twist.clearedFormats)) profile.twist.clearedFormats = [];
  return profile.twist;
}

export function buildTwistDeck(formatId, classId = 'mage', customDeckIds = null) {
  const base = (Array.isArray(customDeckIds) && customDeckIds.length >= 1)
    ? [...customDeckIds]
    : [...(DEFAULT_DECKS[classId] || DEFAULT_DECKS.mage)];

  if (formatId === 'wonders_mini') {
    const filtered = base.filter(id => {
      const c = CARDS[id];
      return c && !c.uncollectible && c.cost <= 4 && !EXODIA_SKIP.has(id);
    });
    const counts = {};
    for (const id of filtered) counts[id] = (counts[id] || 0) + 1;
    const pool = COLLECTIBLE_CARDS.filter(c =>
      !c.uncollectible && c.rarity !== 'mythic' && !c.isCustomForged && !EXODIA_SKIP.has(c.id) &&
      c.cost <= 4 && (c.classId === classId || c.classId === 'neutral')
    );
    pool.sort((a, b) => (a.classId === classId ? -1 : 1) - (b.classId === classId ? -1 : 1) || Math.random() - 0.5);
    let idx = 0;
    let safety = 0;
    while (filtered.length < 30 && safety++ < 200 && pool.length > 0) {
      const pick = pool[idx % pool.length];
      idx++;
      const cap = pick.rarity === 'legendary' ? 1 : 2;
      if ((counts[pick.id] || 0) < cap) {
        filtered.push(pick.id);
        counts[pick.id] = (counts[pick.id] || 0) + 1;
      }
    }
    return filtered.slice(0, 30);
  }

  if (formatId === 'dual_class_chaos') {
    const playable = Object.keys(CLASSES).filter(id => !CLASSES[id].isBossOnly && id !== classId);
    const secondClass = playable[Math.floor(Math.random() * playable.length)] || 'paladin';
    const secondPool = COLLECTIBLE_CARDS.filter(c =>
      !c.uncollectible && c.rarity !== 'mythic' && !c.isCustomForged && !EXODIA_SKIP.has(c.id) && c.classId === secondClass
    );
    const shuffledSecond = [...secondPool].sort(() => Math.random() - 0.5);
    const deck = [...base].slice(0, 30);
    const counts = {};
    for (const id of deck) counts[id] = (counts[id] || 0) + 1;
    let replaced = 0;
    for (const sc of shuffledSecond) {
      if (replaced >= 8) break;
      const cap = sc.rarity === 'legendary' ? 1 : 2;
      if ((counts[sc.id] || 0) >= cap) continue;
      // Replace high-index or neutral filler slots cleanly
      const swapIdx = deck.findIndex((id, i) => i >= 4 && CARDS[id]?.classId === 'neutral');
      const targetIdx = swapIdx >= 0 ? swapIdx : (deck.length - 1 - replaced);
      if (targetIdx >= 0 && targetIdx < deck.length) {
        const oldId = deck[targetIdx];
        counts[oldId] = Math.max(0, (counts[oldId] || 1) - 1);
        deck[targetIdx] = sc.id;
        counts[sc.id] = (counts[sc.id] || 0) + 1;
        replaced++;
      }
    }
    return deck;
  }

  if (formatId === 'starship_orbit') {
    // Ensure at least a couple of starship pieces are present if deck had none
    const hasPiece = base.some(id => CARDS[id]?.starshipPiece);
    if (!hasPiece) {
      const pieces = COLLECTIBLE_CARDS.filter(c => c.starshipPiece && (c.classId === classId || c.classId === 'neutral'));
      const deck = [...base].slice(0, 30);
      for (let i = 0; i < Math.min(2, pieces.length); i++) {
        const idx = deck.length - 1 - i;
        if (idx >= 0) deck[idx] = pieces[i].id;
      }
      return deck;
    }
  }

  if (formatId === 'infuse_citadel') {
    const hasInfuse = base.some(id => !!CARDS[id]?.infuse);
    if (!hasInfuse) {
      const infs = COLLECTIBLE_CARDS.filter(c => !!c.infuse && (c.classId === classId || c.classId === 'neutral'));
      const deck = [...base].slice(0, 30);
      for (let i = 0; i < Math.min(2, infs.length); i++) {
        const idx = deck.length - 1 - i;
        if (idx >= 0) deck[idx] = infs[i].id;
      }
      return deck;
    }
  }

  return base.slice(0, 30);
}

export function recordTwistResult(profile, formatId, won) {
  const tp = ensureTwistProfile(profile);
  const fmt = getTwistFormatById(formatId);
  tp.games = (tp.games || 0) + 1;

  if (!won) {
    tp.points = (tp.points || 0) + 10;
    profile.gold = (profile.gold || 0) + 35;
    return { won: false, firstClear: false, goldEarned: 35, dustEarned: 0, pointsEarned: 10, format: fmt };
  }

  tp.wins = (tp.wins || 0) + 1;
  const firstClear = !tp.clearedFormats.includes(fmt.id);
  let goldEarned = 90;
  let dustEarned = 30;
  let pointsEarned = 30;
  if (firstClear) {
    tp.clearedFormats.push(fmt.id);
    goldEarned = fmt.firstWinGold || 180;
    dustEarned = fmt.firstWinDust || 120;
    pointsEarned = 60;
  }
  tp.points = (tp.points || 0) + pointsEarned;
  profile.gold = (profile.gold || 0) + goldEarned;
  profile.dust = (profile.dust || 0) + dustEarned;
  return { won: true, firstClear, goldEarned, dustEarned, pointsEarned, format: fmt };
}
