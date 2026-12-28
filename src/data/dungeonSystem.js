// ASTRAL HEARTH — Update 4 (v4.3): Roguelike Dungeon Run ("성계 보스 원정" — 5-Stage Boss Rush + 12 Relics + Synergy Buckets!)
import { CARDS, DEFAULT_DECKS, COLLECTIBLE_CARDS } from './cards.js';
import { rollPackCards } from './collectionSystem.js';

export const DUNGEON_RELICS = [
  { id: 'rel_blood_oath',   icon: '💥', name: '혈맹의 인장',     desc: '내 모든 치명 확률이 20% → 40%로 2배 폭증!' },
  { id: 'rel_hemorrhage',   icon: '🩸', name: '과다출혈 송곳니', desc: '내 출혈 수치 +2 & 대출혈 즉사 확률 10% → 25%!' },
  { id: 'rel_mana_crystal', icon: '💎', name: '성계의 마력석',   desc: '시작 마나 수정 +1 & 내 모든 주문 비용 (1) 감소!' },
  { id: 'rel_aegis',        icon: '🛡️', name: '불멸의 성갑',     desc: '전투 시작 시 방어도 +12 & 매 내 턴 종료 시 방어도 +2!' },
  { id: 'rel_warbanner',    icon: '🚩', name: '전장의 지배자',   desc: '내가 소환하는 모든 하수인에게 +1/+1 부여!' },
  { id: 'rel_twin_soul',    icon: '📚', name: '쌍둥이 영혼',     desc: '매 내 턴 시작 시 카드를 1장 추가로 뽑습니다!' },
  { id: 'rel_void_reaper',  icon: '🌌', name: '공허의 수확자',   desc: '매 내 턴 종료 시 모든 적 하수인에게 피해 1!' },
  { id: 'rel_excalibur',    icon: '⚔️', name: '성검의 가호',     desc: '전투 시작 시 손에 5코스트 [엑스칼리버]를 1장 추가!' },
  { id: 'rel_spell_nexus',  icon: '✦',  name: '비전 증폭핵',     desc: '영구 주문 공격력 +2!' },
  { id: 'rel_double_bc',    icon: '📣', name: '메아리의 왕관',   desc: '내 모든 전투의 함성이 2번 발동합니다!' },
  { id: 'rel_soul_siphon',  icon: '💜', name: '영혼 포식 반지',  desc: '적 하수인이 죽을 때마다 내 영웅 생명력 +2 회복!' },
  { id: 'rel_void_ritual',  icon: '🔮', name: '심연의 제단',     desc: '전투 시작 시 손에 [인신 공양] 1장 & 0코 1/3 도발 소환!' }
];

export const DUNGEON_BOSSES = [
  {
    stage: 1, id: 'db_kraken', name: '심연의 파수꾼 크라켄', title: 'STAGE 1 · 해저 심연',
    portrait: './assets/art/dungeon_boss_1.jpg', classId: 'shaman', aiDiff: 'silver', hp: 22, armor: 0,
    banter: '깊은 바닷속으로 가라앉아라!',
    heroPower: { id: 'hp_db_kraken', name: '심연의 촉수', cost: 2, needsTarget: false, desc: '무작위 적에게 피해 1을 주고 1/1 촉수를 소환합니다.', effect: { type: 'db_kraken' } }
  },
  {
    stage: 2, id: 'db_valkyr', name: '피의 검투사 발키르', title: 'STAGE 2 · 선혈의 투기장',
    portrait: './assets/art/dungeon_boss_2.jpg', classId: 'warrior', aiDiff: 'gold', hp: 28, armor: 2,
    banter: '네 피로 이 모래를 적셔주마!',
    heroPower: { id: 'hp_db_valkyr', name: '선혈의 일격', cost: 2, needsTarget: false, desc: '내 영웅에게 피해 1 및 출혈 1을 부여합니다!', effect: { type: 'db_valkyr' } }
  },
  {
    stage: 3, id: 'db_chronos', name: '시공의 대현자 크로노스', title: 'STAGE 3 · 천문 시계탑',
    portrait: './assets/art/dungeon_boss_3.jpg', classId: 'mage', aiDiff: 'platinum', hp: 34, armor: 4,
    banter: '시간의 흐름은 이미 내 손안에 있다!',
    heroPower: { id: 'hp_db_chronos', name: '시간 왜곡', cost: 2, needsTarget: false, desc: '방어도 +2 및 카드 1장을 뽑습니다.', effect: { type: 'db_chronos' } }
  },
  {
    stage: 4, id: 'db_nebula', name: '공허 포식자 네뷸라', title: 'STAGE 4 · 차원 균열',
    portrait: './assets/art/dungeon_boss_4.jpg', classId: 'warlock', aiDiff: 'diamond', hp: 40, armor: 4,
    banter: '모든 별빛이 공허 속으로 빨려 들어가리라!',
    heroPower: { id: 'hp_db_nebula', name: '성계 잠식', cost: 2, needsTarget: false, desc: '모든 적 하수인에게 피해 1 & 적 영웅에게 피해 2!', effect: { type: 'db_nebula' } }
  },
  {
    stage: 5, id: 'db_archon', name: '👁️ 종말의 신 아콘 Ω', title: 'FINAL STAGE · 종말의 성좌',
    portrait: './assets/art/boss_archon.jpg', classId: 'boss_lich', aiDiff: 'celestial', hp: 48, armor: 8,
    banter: '유물 따위로 종말을 거스를 수 있을 것 같으냐!!',
    heroPower: { id: 'hp_soul_reap', name: '영혼 수확 Ω', cost: 2, needsTarget: false, desc: '적 영웅에게 피해 3을 주고 3/3 공허 해골병을 소환합니다!', effect: { type: 'boss_reap' } }
  }
];

export const DUNGEON_BUCKETS = [
  { id: 'b_crit',   name: '💥 치명 폭딜 묶음',    cards: ['m_fireball', 'r_eviscerate', 'n_leeroy'] },
  { id: 'b_bleed',  name: '🩸 대출혈 암살 묶음',  cards: ['r_backstab', 'w_war_axe', 'n_venom_assassin'] },
  { id: 'b_dk',     name: '👑 전설 각성 묶음',    cards: ['sp_excalibur', 'n_zilliax', 'n_ragnaros'] },
  { id: 'b_void',   name: '🌌 공허 지배 묶음',    cards: ['sp_human_sacrifice', 'n_sludge_belcher', 'n_dr_boom'] },
  { id: 'b_dragon', name: '🐉 고대 거룡 묶음',    cards: ['n_azure_drake', 'n_alexstrasza', 'n_deathwing'] },
  { id: 'b_tempo',  name: '⚡ 황금 템포 묶음',    cards: ['n_loot_hoarder', 'n_harvest_golem', 'n_sylvanas'] },
  { id: 'b_armor',  name: '🛡️ 철벽 수호 묶음',   cards: ['w_shield_block', 'n_senjin', 'n_antique_healbot'] },
  { id: 'b_jade',   name: '💚 비취·신화 묶음',    cards: ['n_aya', 'n_barnes_spirit', 'n_lich_king_card'] }
];

function shufflePick(arr, n) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

export function startNewDungeonRun(profile, classId, customDeckIds = null, deckLabel = null) {
  let base;
  if (Array.isArray(customDeckIds) && customDeckIds.length > 0) {
    base = [...customDeckIds];
  } else {
    base = (DEFAULT_DECKS[classId] || DEFAULT_DECKS.mage).slice(0, 15);
    // Always inject the class's Death Knight Hero Card into the starting expedition deck if it exists!
    const dkId = `dk_${classId}`;
    if (CARDS[dkId] && !base.includes(dkId)) {
      base[base.length - 1] = dkId;
    }
  }
  profile.dungeonRun = {
    status: 'ready', // 'ready' | 'pick_relic' | 'pick_bucket' | 'victory' | 'defeat'
    classId,
    deckLabel: deckLabel || '원정 스타터 덱 (15장)',
    stage: 1, // 1..5
    deck: base,
    relics: [],
    relicChoices: [],
    bucketChoices: [],
    clearedStages: [],
    rewardClaimed: false,
    lastReward: null
  };
  return profile.dungeonRun;
}

export function createDungeonMatchOptions(profile) {
  const run = profile.dungeonRun;
  if (!run || run.status !== 'ready') return null;
  const boss = DUNGEON_BOSSES[run.stage - 1] || DUNGEON_BOSSES[0];
  return {
    matchMode: 'dungeon',
    playerClass: run.classId,
    enemyClass: boss.classId,
    playerDeckIds: [...run.deck],
    aiDifficulty: boss.aiDiff,
    playerElo: profile.elo,
    enemyElo: 1100 + run.stage * 400,
    playerRelics: [...run.relics],
    dungeonStage: run.stage,
    bossOverride: {
      id: boss.id,
      heroName: boss.name,
      portrait: boss.portrait,
      hp: boss.hp,
      armor: boss.armor,
      banter: boss.banter,
      heroPower: boss.heroPower
    }
  };
}

export function recordDungeonMatchResult(profile, didWin) {
  const run = profile.dungeonRun;
  if (!run || run.status !== 'ready') return null;
  if (!didWin) {
    run.status = 'defeat';
    return { status: 'defeat', stage: run.stage };
  }
  run.clearedStages.push(run.stage);
  if (run.stage >= DUNGEON_BOSSES.length) {
    run.status = 'victory';
    profile.dungeonClears = (profile.dungeonClears || 0) + 1;
    // Reward: 500G + 350 Dust + 2 Bonus Packs!
    if (!run.rewardClaimed) {
      run.rewardClaimed = true;
      profile.gold = (profile.gold || 0) + 500;
      profile.dust = (profile.dust || 0) + 350;
      const bonusCards = [...rollPackCards(profile, 'hero_dk'), ...rollPackCards(profile, 'mega300')];
      run.lastReward = { gold: 500, dust: 350, packs: 2, bonusCards };
    }
    return { status: 'victory', reward: run.lastReward };
  }

  // Stage 1 and Stage 3 award a Legendary Passive Relic FIRST, then a Loot Bucket!
  run.stage += 1;
  const availBuckets = DUNGEON_BUCKETS.map(b => ({
    ...b,
    cards: b.cards.filter(id => !!CARDS[id])
  }));
  run.bucketChoices = shufflePick(availBuckets, 3);

  if (run.clearedStages.length === 1 || run.clearedStages.length === 3) {
    const unownedRelics = DUNGEON_RELICS.filter(r => !run.relics.includes(r.id));
    run.relicChoices = shufflePick(unownedRelics, 3).map(r => r.id);
    run.status = 'pick_relic';
  } else {
    run.status = 'pick_bucket';
  }
  return { status: run.status, nextStage: run.stage };
}

export function pickDungeonRelic(run, relicId) {
  if (!run || run.status !== 'pick_relic') return false;
  if (!run.relicChoices.includes(relicId)) return false;
  run.relics.push(relicId);
  run.relicChoices = [];
  run.status = 'pick_bucket';
  return true;
}

export function pickDungeonBucket(run, bucketId) {
  if (!run || run.status !== 'pick_bucket') return false;
  const bucket = run.bucketChoices.find(b => b.id === bucketId);
  if (!bucket) return false;
  for (const cid of bucket.cards) run.deck.push(cid);
  run.bucketChoices = [];
  run.status = 'ready';
  return true;
}
