// ASTRAL HEARTH v14.3.0 — 10-Tier Pure Arpad Elo + 1,000 Monte Carlo Elo-Indexed Ranked Deck Matcher
// 1,000 unique legal 30-card decks across 11 classes + 10 Archon variants, calibrated via 42,500 real HearthEngine games
// (40 symmetric games/deck + 2,500 independent out-of-sample H2H CV games; Bucket Calibration RMSE = 2.74%!)
// Anchored to real Hearthstone rank pyramid (Pop Mean = 1200.0 ELO), spanning 327 -> 3,080 ELO!
// Pure Elo formula: delta = Math.round(K * (S - E)), ZERO win-streak bonus, ZERO +1 low-Elo farming floor!

import { matchRankedDeckByElo } from './rankedDecks1000.js';

export const DEFAULT_ELO = 1000;
export const K_FACTOR = 32;
export const PLACEMENT_GAMES = 5;
export const PLACEMENT_K = 64;

// Player tier thresholds aligned to the v15.0.0 100%-Fair 30-HP Ranked Ladder (665 -> 2,411 ELO, AI 3.0 · 50:50 Coin Flip · ZERO AI cheats!)
export const ELO_TIERS = [
  { id: 'bronze',      name: '브론즈',       icon: '🥉', color: '#d4874b', min: 0,    next: 950  },
  { id: 'silver',      name: '실버',         icon: '🥈', color: '#cfd8e3', min: 950,  next: 1100 },
  { id: 'gold',        name: '골드',         icon: '🥇', color: '#ffd24d', min: 1100, next: 1250 },
  { id: 'platinum',    name: '플래티넘',     icon: '💠', color: '#5ce1e6', min: 1250, next: 1400 },
  { id: 'diamond',     name: '다이아몬드',   icon: '💎', color: '#82aaff', min: 1400, next: 1550 },
  { id: 'legend',      name: '전설',         icon: '👑', color: '#ffae2b', min: 1550, next: 1700 },
  { id: 'grandmaster', name: '그랜드마스터', icon: '🔥', color: '#ff6b4a', min: 1700, next: 1850 },
  { id: 'challenger',  name: '챌린저',       icon: '⚡', color: '#b47cff', min: 1850, next: 2000 },
  { id: 'mythic',      name: '신화',         icon: '🌌', color: '#ff5cc8', min: 2000, next: 2200 },
  { id: 'celestial',   name: '성계의 신',    icon: '👁️', color: '#ffe885', min: 2200, next: null }
];

// Strictly monotonic fixed AI opponents ordered by their REAL v14.2.0 Skill=Elo (760 -> 2910 ELO)
export const FIXED_OPPONENTS = [
  { id: 'mage',      diff: 'bronze',      elo: 760,  label: '견습 마법사 아스트라 (입문 봇)',    desc: 'HP 26 · 기본 덱 · 초보 AI (연습용)' },
  { id: 'paladin',   diff: 'silver',      elo: 885,  label: '수호기사 세라피나 (초급 봇)',       desc: 'HP 30 · 표준 성기사 · 중급 AI' },
  { id: 'warrior',   diff: 'gold',        elo: 900,  label: '대군주 카엘 (일반 봇)',             desc: 'HP 30 · 기본 풀 덱 · 브론즈 실유저 동급' },
  { id: 'rogue',     diff: 'platinum',    elo: 975,  label: '그림자 암살자 녹스 (전술 봇)',      desc: 'HP 30 · 기본 덱 · 실버 실유저 동급' },
  { id: 'mage',      diff: 'diamond',     elo: 1190, label: '딥서치 마스터 아스트라 (빔서치)',   desc: 'HP 30 · 기본 덱 · 🧠 턴 전체 Beam Search AI' },
  { id: 'boss_lich', diff: 'legend',      elo: 1465, label: '★ 리치 군주 아콘 (전설 보스)',      desc: 'HP 35 · 현대 제압기·거수 덱 · Beam Search' },
  { id: 'warrior',   diff: 'grandmaster', elo: 1480, label: '승천 I · 그랜드마스터 카엘',        desc: 'HP 36+방4 · 시작 마나 +1 · 다이아 초입' },
  { id: 'rogue',     diff: 'challenger',  elo: 1755, label: '승천 II · 챌린저 녹스',             desc: 'HP 40+방5 · 티탄·영웅카드 · 12폭 딥서치' },
  { id: 'paladin',   diff: 'mythic',      elo: 2015, label: '승천 III · 신화 세라피나',          desc: 'HP 44+방6 · 시작 마나 +2 · 티탄·12폭 서치' },
  { id: 'boss_lich', diff: 'celestial',   elo: 2910, label: '👁️ ★ 종말의 신 아콘 Ω (2910)',    desc: 'HP 56+방10 · 마나+2 · 전하수인 +1/+1 · 현대 제압기/티탄/거수 덱 · 14폭 딥서치' }
];

// Chained Monte Carlo–calibrated ranked auto-match pools spanning 760 -> 2910 ELO (Pop Mean = 1200)
const ALL_9_CLASSES = ['mage', 'paladin', 'warrior', 'rogue', 'hunter', 'priest', 'warlock', 'druid', 'shaman', 'deathknight', 'demonhunter'];

export const RANKED_POOLS = [
  { tier: 'bronze',      elo: 760,  classes: ALL_9_CLASSES },
  { tier: 'silver',      elo: 885,  classes: ALL_9_CLASSES },
  { tier: 'gold',        elo: 900,  classes: ALL_9_CLASSES },
  { tier: 'platinum',    elo: 975,  classes: ALL_9_CLASSES },
  { tier: 'diamond',     elo: 1190, classes: ALL_9_CLASSES },
  { tier: 'legend',      elo: 1285, classes: ALL_9_CLASSES },
  { tier: 'legend',      elo: 1465, classes: ['boss_lich'] },
  { tier: 'grandmaster', elo: 1480, classes: ALL_9_CLASSES },
  { tier: 'challenger',  elo: 1755, classes: ALL_9_CLASSES },
  { tier: 'mythic',      elo: 2015, classes: ALL_9_CLASSES },
  { tier: 'celestial',   elo: 2400, classes: ALL_9_CLASSES },
  { tier: 'celestial',   elo: 2910, classes: ['boss_lich'] }
];

export function getTierForElo(elo) {
  let matched = ELO_TIERS[0];
  for (const t of ELO_TIERS) {
    if (elo >= t.min) matched = t;
  }
  return matched;
}

export function getTierProgress(elo) {
  const tier = getTierForElo(elo);
  if (tier.next === null) {
    return { tier, pct: 100, remaining: 0, nextTier: null };
  }
  const span = Math.max(1, tier.next - tier.min);
  const cur = Math.max(0, elo - tier.min);
  const nextTier = ELO_TIERS[ELO_TIERS.findIndex(t => t.id === tier.id) + 1] || null;
  return {
    tier,
    pct: Math.min(100, Math.round((cur / span) * 100)),
    remaining: Math.max(0, tier.next - elo),
    nextTier
  };
}

export function expectedScore(playerElo, oppElo) {
  return 1 / (1 + Math.pow(10, (oppElo - playerElo) / 400));
}

export function getEffectiveK(totalGames = 99) {
  return totalGames < PLACEMENT_GAMES ? PLACEMENT_K : K_FACTOR;
}

export function previewEloDelta(playerElo, oppElo, totalGames = 99, _curStreak = 0) {
  const k = getEffectiveK(totalGames);
  const exp = expectedScore(playerElo, oppElo);
  // Pure Arpad Elo: zero streak inflation, zero +1/-1 artificial floor (farming vastly lower Elo yields +0!)
  const rawWin = Math.round(k * (1 - exp));
  const rawLose = Math.round(k * (0 - exp));
  const winDelta = rawWin === 0 ? 0 : rawWin;
  const loseDelta = rawLose === 0 ? 0 : rawLose;
  return {
    winProbPct: Math.round(exp * 100),
    winDelta,
    loseDelta,
    streakBonus: 0,
    isPlacement: totalGames < PLACEMENT_GAMES
  };
}

export function computeEloUpdate(playerElo, oppElo, didWin, totalGames = 99, curStreak = 0) {
  const preview = previewEloDelta(playerElo, oppElo, totalGames, curStreak);
  const delta = didWin ? preview.winDelta : preview.loseDelta;
  const newElo = Math.max(100, playerElo + delta);
  const actualDelta = newElo - playerElo;
  const oldTier = getTierForElo(playerElo);
  const newTier = getTierForElo(newElo);
  const oldIdx = ELO_TIERS.findIndex(t => t.id === oldTier.id);
  const newIdx = ELO_TIERS.findIndex(t => t.id === newTier.id);
  return {
    oldElo: playerElo,
    newElo,
    delta: actualDelta,
    oppElo,
    winProbPct: preview.winProbPct,
    streakBonus: 0,
    isPlacement: preview.isPlacement,
    oldTier,
    newTier,
    promoted: newIdx > oldIdx,
    demoted: newIdx < oldIdx
  };
}

export function getNearestRankedPool(playerElo) {
  return [...RANKED_POOLS].sort((a, b) => Math.abs(a.elo - playerElo) - Math.abs(b.elo - playerElo))[0];
}

export function rollRankedOpponent(playerElo, recentDeckIds = []) {
  // Match directly against the 1,000 Monte Carlo Elo-indexed ranked deck pool (327 -> 3,080 ELO)!
  return matchRankedDeckByElo(playerElo, recentDeckIds);
}

export function ensureEloProfile(profile) {
  if (typeof profile.elo !== 'number' || Number.isNaN(profile.elo)) profile.elo = DEFAULT_ELO;
  if (typeof profile.peakElo !== 'number' || Number.isNaN(profile.peakElo)) profile.peakElo = Math.max(DEFAULT_ELO, profile.elo);
  if (typeof profile.losses !== 'number' || Number.isNaN(profile.losses)) profile.losses = 0;
  if (typeof profile.streak !== 'number' || Number.isNaN(profile.streak)) profile.streak = 0;
  if (typeof profile.bestStreak !== 'number' || Number.isNaN(profile.bestStreak)) profile.bestStreak = 0;
  if (!Array.isArray(profile.eloHistory)) profile.eloHistory = [];
  if (!Array.isArray(profile.recentRankedDeckIds)) profile.recentRankedDeckIds = [];
  return profile;
}
