// ASTRAL HEARTH — Update 6 (v5.5 -> v8.0.0): Weekly Tavern Brawl (8 Special Rule Modes!)
import { COLLECTIBLE_CARDS, DEFAULT_DECKS } from './cards.js';

export const TAVERN_BRAWLS = [
  {
    id: 'mana_surge',
    name: '⚡ 마나 폭주',
    badge: 'RULE 01',
    color: '#4de0ff',
    desc: '1턴부터 마나 5로 시작하며, 매 턴 최대 마나가 +2씩 폭증합니다! 초고속 고코스트 난타전!',
    aiDiff: 'platinum',
    firstWinGold: 150,
    firstWinDust: 100
  },
  {
    id: 'crit_carnival',
    name: '💥 크리티컬 카니발',
    badge: 'RULE 02',
    color: '#ff6644',
    desc: '전장의 모든 카드와 하수인에 💥 치명 (확률 50% · 1.5배 증폭!) 이 자동 부여됩니다!',
    aiDiff: 'platinum',
    firstWinGold: 150,
    firstWinDust: 100
  },
  {
    id: 'mini_board',
    name: '🐣 미니 전장',
    badge: 'RULE 03',
    color: '#7dff9b',
    desc: '모든 하수인의 비용이 1마나 · 스탯이 1/1로 고정됩니다! 함성·죽메·거수 콤보 폭발!',
    aiDiff: 'gold',
    firstWinGold: 150,
    firstWinDust: 100
  },
  {
    id: 'random_chaos',
    name: '🎲 운명의 무작위 덱',
    badge: 'RULE 04',
    color: '#ffbe3b',
    desc: '직업 제한 없이 전 500종+ 카드 풀에서 매 판 완전 무작위 30장 덱으로 격돌합니다!',
    aiDiff: 'gold',
    firstWinGold: 150,
    firstWinDust: 100
  },
  {
    id: 'eternal_void',
    name: '🌌 영원의 공허',
    badge: 'RULE 05',
    color: '#c86bff',
    desc: '1턴부터 공허가 영구 개방됩니다! 5턴마다 공허의 생물이 현현하고 즉시 새 공허가 시작됩니다!',
    aiDiff: 'platinum',
    firstWinGold: 150,
    firstWinDust: 100
  },
  {
    id: 'dk_war',
    name: '👑 죽음의 기사 전쟁',
    badge: 'RULE 06',
    color: '#34d4e6',
    desc: '양측 모두 시작부터 해당 직업의 전설 영웅 교체(죽음의 기사) 각성 완료 상태로 격돌합니다!',
    aiDiff: 'diamond',
    firstWinGold: 150,
    firstWinDust: 100
  },
  {
    id: 'finale_mania',
    name: '🎵 피날레 광시곡',
    badge: 'RULE 07',
    color: '#ff9de2',
    desc: '모든 카드의 비용이 (1) 감소(최소 0)하며, 마나 0 달성 시 추가 방어도 +2 & 카드 1장 드로우(턴당 1회)!',
    aiDiff: 'platinum',
    firstWinGold: 150,
    firstWinDust: 100
  },
  {
    id: 'excavate_rush',
    name: '⛏️ 황금 광맥 러시',
    badge: 'RULE 08',
    color: '#ffd166',
    desc: '매 내 턴 시작 시 자동으로 ⛏️ 발굴을 1회 진행합니다! 4단계 아제라이트 전설 보물로 전장을 지배하세요!',
    aiDiff: 'diamond',
    firstWinGold: 180,
    firstWinDust: 120
  }
];

export function getBrawlById(id) {
  return TAVERN_BRAWLS.find(b => b.id === id) || TAVERN_BRAWLS[0];
}

export function buildBrawlDeck(brawlId, classId, playerDeckIds = null) {
  if (brawlId === 'random_chaos') {
    const pool = COLLECTIBLE_CARDS.filter(c => !c.uncollectible);
    const out = [];
    for (let i = 0; i < 30; i++) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) out.push(pick.id);
    }
    return out;
  }
  return playerDeckIds && playerDeckIds.length >= 10
    ? [...playerDeckIds]
    : [...(DEFAULT_DECKS[classId] || DEFAULT_DECKS.mage)];
}

export function ensureBrawlProfile(profile) {
  if (!profile.brawl) {
    profile.brawl = { cleared: [], totalWins: 0 };
  }
  if (!Array.isArray(profile.brawl.cleared)) profile.brawl.cleared = [];
  return profile.brawl;
}

export function recordBrawlResult(profile, brawlId, won) {
  const bp = ensureBrawlProfile(profile);
  const brawl = getBrawlById(brawlId);
  if (!won) {
    profile.gold += 30;
    return { won: false, firstClear: false, goldEarned: 30, dustEarned: 0 };
  }
  bp.totalWins = (bp.totalWins || 0) + 1;
  const firstClear = !bp.cleared.includes(brawlId);
  let goldEarned = 60;
  let dustEarned = 0;
  if (firstClear) {
    bp.cleared.push(brawlId);
    goldEarned = brawl.firstWinGold || 150;
    dustEarned = brawl.firstWinDust || 100;
  }
  profile.gold += goldEarned;
  profile.dust += dustEarned;
  return { won: true, firstClear, goldEarned, dustEarned };
}
