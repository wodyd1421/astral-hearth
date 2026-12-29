// ASTRAL HEARTH — Update 3 (v4.2): Hearthstone Arena Mode (3-Pick 30-Card Draft, 12 Wins / 3 Losses, Escalating Rewards!)
import { CLASSES, CARDS, COLLECTIBLE_CARDS } from './cards.js';
import { rollPackCards } from './collectionSystem.js';

export const ARENA_ENTRY_FEE = 150;
export const ARENA_DECK_SIZE = 30;
export const ARENA_MAX_WINS = 12;
export const ARENA_MAX_LOSSES = 3;

const ARENA_SKIP_IDS = new Set(['orb_flame', 'orb_frost', 'orb_astral', 'orb_void', 'orb_life', 'sp_spirit_bomb']);

function pickRandomDistinct(pool, count) {
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

export function rollArenaHeroChoices() {
  const playable = Object.values(CLASSES).filter(c => !c.isBossOnly).map(c => c.id);
  return pickRandomDistinct(playable, 3);
}

// Rarity-matched 3-card draft bucket; Rounds 1, 15, 30 guarantee Legendary/Epic power spikes!
export function rollArenaPickChoices(classId, roundNumber = 1) {
  const eligible = COLLECTIBLE_CARDS.filter(c =>
    !c.uncollectible && !ARENA_SKIP_IDS.has(c.id) && (c.classId === classId || c.classId === 'neutral')
  );

  let targetRarity;
  if (roundNumber === 1 || roundNumber === 30) {
    targetRarity = Math.random() < 0.72 ? 'legendary' : 'epic';
  } else if (roundNumber === 15) {
    targetRarity = Math.random() < 0.45 ? 'legendary' : 'epic';
  } else {
    const r = Math.random();
    if (r < 0.08) targetRarity = 'legendary';
    else if (r < 0.24) targetRarity = 'epic';
    else if (r < 0.58) targetRarity = 'rare';
    else targetRarity = 'common';
  }

  let pool = eligible.filter(c => c.rarity === targetRarity);
  if (pool.length < 3) pool = eligible;

  // Favor class cards (~60% chance per slot) for rich class identity
  const classPool = pool.filter(c => c.classId === classId);
  const neutralPool = pool.filter(c => c.classId === 'neutral');
  const picked = [];
  const usedIds = new Set();

  for (let i = 0; i < 3; i++) {
    const wantClass = classPool.length > 0 && Math.random() < 0.6;
    const src = (wantClass ? classPool : (neutralPool.length > 0 ? neutralPool : pool)).filter(c => !usedIds.has(c.id));
    const fallback = pool.filter(c => !usedIds.has(c.id));
    const list = src.length > 0 ? src : fallback;
    if (list.length === 0) break;
    const chosen = list[Math.floor(Math.random() * list.length)];
    usedIds.add(chosen.id);
    picked.push(chosen.id);
  }
  return picked;
}

export function startNewArenaRun(profile) {
  const usedTicket = (profile.freeArenaTickets || 0) > 0;
  if (usedTicket) {
    profile.freeArenaTickets -= 1;
  } else {
    if ((profile.gold || 0) < ARENA_ENTRY_FEE) return { ok: false, reason: `골드 부족 (${ARENA_ENTRY_FEE}G 필요)` };
    profile.gold -= ARENA_ENTRY_FEE;
  }
  profile.arenaRun = {
    status: 'pick_hero', // 'pick_hero' | 'drafting' | 'ready' | 'finished'
    heroChoices: rollArenaHeroChoices(),
    classId: null,
    deck: [],
    currentChoices: [],
    wins: 0,
    losses: 0,
    rewardClaimed: false,
    lastReward: null,
    history: []
  };
  return { ok: true, usedTicket, run: profile.arenaRun };
}

export function selectArenaHero(run, classId) {
  if (!run || run.status !== 'pick_hero') return false;
  run.classId = classId;
  run.deck = [];
  run.status = 'drafting';
  run.currentChoices = rollArenaPickChoices(classId, 1);
  return true;
}

export function pickArenaCard(run, cardId) {
  if (!run || run.status !== 'drafting') return false;
  if (!run.currentChoices.includes(cardId)) return false;
  run.deck.push(cardId);
  if (run.deck.length >= ARENA_DECK_SIZE) {
    run.status = 'ready';
    run.currentChoices = [];
  } else {
    run.currentChoices = rollArenaPickChoices(run.classId, run.deck.length + 1);
  }
  return true;
}

// Build a fair random 30-card Arena draft deck for the opponent!
export function buildArenaEnemyDeck(classId) {
  const deck = [];
  for (let r = 1; r <= ARENA_DECK_SIZE; r++) {
    const choices = rollArenaPickChoices(classId, r);
    // AI drafts with mild curve sense (prefer 2-5 cost cards early)
    const scored = choices.map(id => {
      const c = CARDS[id];
      const costFit = c && c.cost >= 2 && c.cost <= 5 ? 6 : 2;
      return { id, sc: costFit + Math.random() * 4 };
    }).sort((a, b) => b.sc - a.sc);
    if (scored[0]) deck.push(scored[0].id);
  }
  return deck;
}

export function createArenaMatchOptions(profile) {
  const run = profile.arenaRun;
  if (!run || run.status !== 'ready') return null;
  const playable = Object.values(CLASSES).filter(c => !c.isBossOnly).map(c => c.id);
  const enemyClass = playable[Math.floor(Math.random() * playable.length)];
  const w = run.wins;
  const tier = w <= 1 ? 'silver'
    : w <= 3 ? 'gold'
    : w <= 5 ? 'platinum'
    : w <= 8 ? 'diamond'
    : w <= 10 ? 'legend'
    : 'grandmaster';
  const eloMap = { silver: 1125, gold: 1200, platinum: 1305, diamond: 1535, legend: 1625, grandmaster: 1955 };
  return {
    matchMode: 'arena',
    playerClass: run.classId,
    enemyClass,
    playerDeckIds: [...run.deck],
    enemyDeckIds: buildArenaEnemyDeck(enemyClass),
    aiDifficulty: tier,
    playerElo: profile.elo,
    enemyElo: eloMap[tier],
    arenaWins: run.wins,
    arenaLosses: run.losses
  };
}

export function computeArenaReward(wins) {
  const table = [
    { gold: 50,  dust: 30,  packs: 0, title: '도전자 상자' },
    { gold: 80,  dust: 45,  packs: 0, title: '1승 견습 열쇠' },
    { gold: 115, dust: 60,  packs: 0, title: '2승 모험가 열쇠' },
    { gold: 155, dust: 85,  packs: 0, title: '3승 은빛 열쇠' },
    { gold: 195, dust: 110, packs: 0, title: '4승 강철 열쇠' },
    { gold: 240, dust: 140, packs: 1, title: '5승 황금 열쇠' },
    { gold: 285, dust: 175, packs: 1, title: '6승 사파이어 열쇠' },
    { gold: 340, dust: 220, packs: 1, title: '7승 무한 입장 열쇠' },
    { gold: 410, dust: 280, packs: 1, title: '8승 다이아 열쇠' },
    { gold: 490, dust: 350, packs: 2, title: '9승 백금 열쇠' },
    { gold: 580, dust: 430, packs: 2, title: '10승 영웅 열쇠' },
    { gold: 680, dust: 510, packs: 2, title: '11승 전설 열쇠' },
    { gold: 850, dust: 650, packs: 3, title: '🏆 12승 성계 지배자 열쇠!!' }
  ];
  return table[Math.max(0, Math.min(ARENA_MAX_WINS, wins))];
}

export function recordArenaMatchResult(profile, didWin, meta = {}) {
  const run = profile.arenaRun;
  if (!run || run.status !== 'ready') return null;
  if (didWin) run.wins += 1;
  else run.losses += 1;

  run.history.unshift({
    didWin,
    enemyClass: meta.enemyClass,
    enemyName: meta.enemyName || '투기장 도전자',
    turns: meta.turns || 1
  });

  if (run.wins > (profile.bestArenaWins || 0)) {
    profile.bestArenaWins = run.wins;
  }

  let finished = false;
  if (run.wins >= ARENA_MAX_WINS || run.losses >= ARENA_MAX_LOSSES) {
    run.status = 'finished';
    finished = true;
  }
  return { wins: run.wins, losses: run.losses, finished };
}

export function claimArenaReward(profile) {
  const run = profile.arenaRun;
  if (!run || run.status !== 'finished' || run.rewardClaimed) return null;
  const rew = computeArenaReward(run.wins);
  profile.gold = (profile.gold || 0) + rew.gold;
  profile.dust = (profile.dust || 0) + rew.dust;
  const bonusCards = [];
  for (let p = 0; p < rew.packs; p++) {
    bonusCards.push(...rollPackCards(profile, 'mega300'));
  }
  run.rewardClaimed = true;
  run.lastReward = { ...rew, bonusCards };
  return run.lastReward;
}
