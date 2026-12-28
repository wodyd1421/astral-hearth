// ASTRAL HEARTH — Update 9 (v5.8): Endless Spire (Floor 1 → ∞ Scaling Roguelike Tower!)
import { CLASSES, COLLECTIBLE_CARDS, DEFAULT_DECKS } from './cards.js';
import { DUNGEON_RELICS, DUNGEON_BUCKETS } from './dungeonSystem.js';

const SPIRE_CLASSES = ['mage', 'paladin', 'warrior', 'rogue', 'hunter', 'priest', 'warlock', 'druid', 'shaman', 'deathknight', 'demonhunter'];
const SPIRE_TITLES = [
  '첨탑의 문지기', '성좌 파수꾼', '피의 검투사', '서리 룬술사', '공허의 추적자',
  '황혼의 대현자', '심연의 사도', '별빛 심판관', '파멸의 집행자', '무한 탑의 군주'
];
const SPIRE_TIERS = ['silver', 'gold', 'platinum', 'diamond', 'legend', 'grandmaster', 'challenger', 'mythic', 'celestial'];

export function ensureSpireProfile(profile) {
  if (!profile.spire) {
    profile.spire = { bestFloor: 0, totalClears: 0, activeRun: null };
  }
  return profile.spire;
}

export function getSpireBossForFloor(floor = 1) {
  const f = Math.max(1, floor);
  const clsId = SPIRE_CLASSES[(f - 1) % SPIRE_CLASSES.length];
  const cls = CLASSES[clsId] || CLASSES.mage;
  const title = SPIRE_TITLES[(f - 1) % SPIRE_TITLES.length];
  const tierIdx = Math.min(SPIRE_TIERS.length - 1, Math.floor((f - 1) / 2));
  const aiDiff = SPIRE_TIERS[tierIdx];
  const hp = Math.min(120, 22 + f * 4);
  const armor = Math.min(30, Math.floor(f / 2) * 2);
  const bonusMana = Math.min(3, Math.floor((f - 1) / 4));
  return {
    floor: f,
    classId: clsId,
    aiDiff,
    hp,
    armor,
    bonusMana,
    heroName: `${f}F ${title} (${cls.heroName})`,
    portrait: cls.portrait,
    banter: `무한 승천 타워 ${f}층에 오신 것을 환영한다! 네 한계를 시험해주지!`,
    goldReward: 50 + f * 15,
    dustReward: 20 + f * 10
  };
}

export function startNewSpireRun(profile, classId, customDeckIds = null, deckLabel = null) {
  const sp = ensureSpireProfile(profile);
  const baseDeck = (Array.isArray(customDeckIds) && customDeckIds.length > 0)
    ? [...customDeckIds]
    : (DEFAULT_DECKS[classId] || DEFAULT_DECKS.mage).slice(0, 20);
  sp.activeRun = {
    classId,
    deckLabel: deckLabel || '기본 등반 덱 (20장)',
    floor: 1,
    deck: [...baseDeck],
    relics: [],
    status: 'fighting', // 'fighting' | 'pick_relic' | 'pick_cards' | 'lost'
    offerRelics: [],
    offerBuckets: []
  };
  return sp.activeRun;
}

export function recordSpireFloorResult(profile, won) {
  const sp = ensureSpireProfile(profile);
  const run = sp.activeRun;
  if (!run) return null;
  const boss = getSpireBossForFloor(run.floor);
  if (!won) {
    const reached = run.floor - 1;
    if (reached > (sp.bestFloor || 0)) sp.bestFloor = reached;
    const consolation = 40 + reached * 20;
    profile.gold += consolation;
    run.status = 'lost';
    return { won: false, floorReached: reached, goldEarned: consolation, dustEarned: 0 };
  }
  sp.totalClears = (sp.totalClears || 0) + 1;
  if (run.floor > (sp.bestFloor || 0)) sp.bestFloor = run.floor;
  profile.gold += boss.goldReward;
  profile.dust += boss.dustReward;

  // Alternate Relic offer (even floors or floor 1) and Card Bucket offer!
  if (run.floor % 2 === 1 && run.relics.length < 5) {
    const avail = DUNGEON_RELICS.filter(r => !run.relics.includes(r.id));
    run.offerRelics = [...avail].sort(() => Math.random() - 0.5).slice(0, 3).map(r => r.id);
    run.status = 'pick_relic';
  } else {
    run.offerBuckets = [...DUNGEON_BUCKETS].sort(() => Math.random() - 0.5).slice(0, 3).map(b => b.id);
    run.status = 'pick_cards';
  }
  return { won: true, floorCleared: run.floor, goldEarned: boss.goldReward, dustEarned: boss.dustReward, nextStatus: run.status };
}

export function pickSpireRelic(profile, relicId) {
  const run = ensureSpireProfile(profile).activeRun;
  if (!run || run.status !== 'pick_relic') return null;
  if (!run.relics.includes(relicId)) run.relics.push(relicId);
  run.offerRelics = [];
  run.floor += 1;
  run.status = 'fighting';
  return run;
}

export function pickSpireBucket(profile, bucketId) {
  const run = ensureSpireProfile(profile).activeRun;
  if (!run || run.status !== 'pick_cards') return null;
  const b = DUNGEON_BUCKETS.find(x => x.id === bucketId) || DUNGEON_BUCKETS[0];
  if (b) run.deck.push(...b.cards);
  run.offerBuckets = [];
  run.floor += 1;
  run.status = 'fighting';
  return run;
}

export function abandonSpireRun(profile) {
  const sp = ensureSpireProfile(profile);
  sp.activeRun = null;
}
