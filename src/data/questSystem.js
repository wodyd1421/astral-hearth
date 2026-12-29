// ASTRAL HEARTH — Update 5 (v4.4): Tavern Quests, 12 Achievements, Multi-Deck 3-Slots, Base64 Deck Codes, Auto-Fill & Combat Stats!
import { CARDS, COLLECTIBLE_CARDS, DEFAULT_DECKS } from './cards.js';
import { getCardCap, getDeckAllowedCount, getCollectionProgress } from './collectionSystem.js';

export const QUEST_POOL = [
  { id: 'q_win_2',    title: '여관의 승부사',      desc: '아무 모드에서 2회 승리',            stat: 'wins',           target: 2,  gold: 160, dust: 40 },
  { id: 'q_crit_5',   title: '치명적인 일격',      desc: '전투 중 💥 치명타 5회 발동',         stat: 'crits',          target: 5,  gold: 140, dust: 60 },
  { id: 'q_bleed_6',  title: '선혈의 장인',        desc: '전투 중 🩸 출혈 6회 부여',           stat: 'bleeds',         target: 6,  gold: 140, dust: 50 },
  { id: 'q_spell_10', title: '비전의 탐구자',      desc: '주문 카드 10회 시전',               stat: 'spellsCast',     target: 10, gold: 120, dust: 50 },
  { id: 'q_play_3',   title: '여관 단골 손님',     desc: '대전 3판 완료 (승패 무관)',         stat: 'gamesPlayed',    target: 3,  gold: 130, dust: 40 },
  { id: 'q_dk_1',     title: '어둠의 각성',        desc: '👑 전설 영웅 교체 카드 1회 변신',    stat: 'heroTransforms', target: 1,  gold: 180, dust: 80 },
  { id: 'q_mode_1',   title: '새로운 전장',        desc: '투기장 또는 보스 원정 1회 승리',    stat: 'specialWins',    target: 1,  gold: 180, dust: 80 },
  { id: 'q_dmg_80',   title: '파괴의 화신',        desc: '적 영웅에게 누적 피해 80 달성',     stat: 'heroDamageDealt',target: 80, gold: 150, dust: 50 },
  { id: 'q_excavate_4', title: '성계 광맥 탐사',    desc: '전투 중 ⛏️ 발굴 4회 달성',           stat: 'excavates',         target: 4,  gold: 160, dust: 70 },
  { id: 'q_finale_4',   title: '완벽한 마나 조율',  desc: '전투 중 🎵 피날레 4회 발동',         stat: 'finales',           target: 4,  gold: 160, dust: 70 },
  { id: 'q_starship_2', title: '성계 함대 사령관',  desc: '전투 중 🚀 우주선 2회 발사',         stat: 'starshipsLaunched', target: 2,  gold: 180, dust: 80 },
  { id: 'q_infuse_3',   title: '나스리아 영혼 주입', desc: '전투 중 🩸✨ 주입 3회 완료',        stat: 'infusedTriggered',  target: 3,  gold: 170, dust: 80 }
];

export const ACHIEVEMENTS = [
  { id: 'ach_first_win',  icon: '🏆', name: '첫 승리의 축배',      desc: '대전 첫 승리 달성',                 gold: 150, dust: 60,  check: (p) => (p.combatStats.wins || 0) >= 1 },
  { id: 'ach_crit_20',    icon: '💥', name: '크리티컬 마스터',    desc: '누적 치명타 20회 발동',              gold: 200, dust: 120, check: (p) => (p.combatStats.crits || 0) >= 20 },
  { id: 'ach_hemo_kill',  icon: '🩸', name: '2%의 기적: 대출혈 즉사', desc: '대출혈 10% 즉사 최초 성공!',     gold: 350, dust: 250, check: (p) => (p.combatStats.hemoKills || 0) >= 1 },
  { id: 'ach_void_summon',icon: '🌌', name: '공허의 개방자',      desc: '인신 공양 → 공허의 생물 현현 성공',  gold: 250, dust: 150, check: (p) => (p.combatStats.voidSummons || 0) >= 1 },
  { id: 'ach_excalibur',  icon: '⚔️', name: '성검의 계승자',      desc: '전설 주문 [엑스칼리버] 장착 성공',   gold: 200, dust: 120, check: (p) => (p.combatStats.excaliburUsed || 0) >= 1 },
  { id: 'ach_dk_3',       icon: '👑', name: '죽음의 기사 군주',    desc: '전설 영웅 교체 변신 3회 달성',       gold: 280, dust: 180, check: (p) => (p.combatStats.heroTransforms || 0) >= 3 },
  { id: 'ach_arena_7',    icon: '🏟️', name: '투기장 무한 열쇠',   desc: '투기장 단일 런 7승 이상 달성',       gold: 300, dust: 200, check: (p) => (p.bestArenaWins || 0) >= 7 },
  { id: 'ach_arena_12',   icon: '👑', name: '투기장 12승 제왕',   desc: '투기장 꿈의 12승 완주!',             gold: 600, dust: 450, check: (p) => (p.bestArenaWins || 0) >= 12 },
  { id: 'ach_dungeon_1',  icon: '🗺️', name: '아콘 토벌대장',      desc: '성계 보스 원정 5스테이지 완주!',     gold: 400, dust: 300, check: (p) => (p.dungeonClears || 0) >= 1 },
  { id: 'ach_elo_1700',   icon: '🔥', name: '전설의 반열',        desc: '최고 ELO 1700 (전설 티어) 도달',     gold: 350, dust: 200, check: (p) => (p.peakElo || 0) >= 1700 },
  { id: 'ach_col_150',    icon: '📚', name: '대도서관 사서',      desc: '수집 가능 카드 150종 이상 보유',     gold: 250, dust: 150, check: (p) => getCollectionProgress(p).ownedAll >= 150 },
  { id: 'ach_col_350',    icon: '✨', name: '성계 컬렉터',        desc: '수집 가능 카드 350종 이상 보유',     gold: 500, dust: 350, check: (p) => getCollectionProgress(p).ownedAll >= 350 },
  { id: 'ach_col_600',    icon: '🌌', name: '우주 대도서관장',    desc: '수집 가능 카드 600종 이상 보유!',    gold: 700, dust: 500, check: (p) => getCollectionProgress(p).ownedAll >= 600 },
  { id: 'ach_dh_win',     icon: '🟣', name: '검은 사원의 추방자', desc: '악마사냥꾼으로 첫 승리 달성!',       gold: 200, dust: 120, check: (p) => (p.combatStats?.byClass?.demonhunter?.wins || 0) >= 1 },
  { id: 'ach_bg_top4',    icon: '♟️', name: '선술집 전장 입상',   desc: '선술집 전장 오토배틀러 Top 4 달성!', gold: 220, dust: 120, check: (p) => (p.bg?.top4 || 0) >= 1 },
  { id: 'ach_bg_win',     icon: '👑', name: '선술집 전장 1등',    desc: '선술집 전장 8인 1위 우승!!',         gold: 450, dust: 300, check: (p) => (p.bg?.wins || 0) >= 1 },
  { id: 'ach_tourney_1',  icon: '🏆', name: '그랑프리 챔피언',    desc: '8인 정복전 토너먼트 우승 달성!',     gold: 500, dust: 350, check: (p) => (p.tournament?.totalWins || 0) >= 1 },
  { id: 'ach_elo_2000',   icon: '⚡', name: '그랜드마스터 각성',  desc: '최고 ELO 2000 이상 돌파!',           gold: 500, dust: 350, check: (p) => (p.peakElo || 0) >= 2000 },
  { id: 'ach_master_1',   icon: '🌟', name: '직업 마스터리',      desc: '아무 직업이나 누적 10승 달성!',      gold: 300, dust: 200, check: (p) => Object.values(p.combatStats?.byClass || {}).some(c => (c.wins || 0) >= 10) },
  { id: 'ach_golden_hero',icon: '👑', name: '황금 영웅 탄생',     desc: '아무 직업이나 누적 50승 황금 영웅!', gold: 1000, dust: 800, check: (p) => Object.values(p.combatStats?.byClass || {}).some(c => (c.wins || 0) >= 50) },
  { id: 'ach_excavate_4', icon: '⛏️', name: '아제라이트 채굴왕',  desc: '누적 ⛏️ 발굴 4회 달성',              gold: 260, dust: 160, check: (p) => (p.combatStats.excavates || 0) >= 4 },
  { id: 'ach_finale_5',   icon: '🎵', name: '피날레 거장',        desc: '누적 🎵 피날레 5회 발동',            gold: 260, dust: 160, check: (p) => (p.combatStats.finales || 0) >= 5 },
  { id: 'ach_col_850',    icon: '🏛️', name: '태고의 대수집가',    desc: '수집 가능 카드 850종 이상 보유!',    gold: 900, dust: 700, check: (p) => getCollectionProgress(p).ownedAll >= 850 },
  { id: 'ach_starship_1', icon: '🚀', name: '엑소다르 출격!',     desc: '🚀 성계 우주선 1회 발사 성공!',      gold: 250, dust: 150, check: (p) => (p.combatStats.starshipsLaunched || 0) >= 1 },
  { id: 'ach_infuse_5',   icon: '🩸', name: '영혼 주입 대가',     desc: '누적 🩸✨ 주입 5회 완료!',           gold: 280, dust: 180, check: (p) => (p.combatStats.infusedTriggered || 0) >= 5 },
  { id: 'ach_overkill_5', icon: '💥', name: '압도적 압살자',      desc: '누적 💥⚔️ 압살 5회 발동!',          gold: 280, dust: 180, check: (p) => (p.combatStats.overkillsTriggered || 0) >= 5 },
  { id: 'ach_col_920',    icon: '🌠', name: '끝없는 어둠 마스터', desc: '수집 가능 카드 920종 이상 보유!',    gold: 1000, dust: 800, check: (p) => getCollectionProgress(p).ownedAll >= 920 }
];

export const PROFILE_TITLES = [
  { id: 'novice', label: '🍺 별빛 여관 여행자', check: () => true },
  { id: 'winner', label: '⚔️ 여관의 승부사', check: (p) => (p.wins || 0) >= 3 },
  { id: 'crit_god', label: '💥 치명타 장인', check: (p) => (p.combatStats?.crits || 0) >= 20 },
  { id: 'blood_lord', label: '🩸 대출혈의 지배자', check: (p) => (p.combatStats?.hemoKills || 0) >= 1 },
  { id: 'void_walker', label: '🌌 공허 개방자', check: (p) => (p.combatStats?.voidSummons || 0) >= 1 },
  { id: 'illidari', label: '🟣 검은 사원 추방자', check: (p) => (p.combatStats?.byClass?.demonhunter?.wins || 0) >= 1 },
  { id: 'bg_master', label: '♟️ 전장 전략가', check: (p) => (p.bg?.top4 || 0) >= 1 },
  { id: 'bg_king', label: '👑 선술집 전장 제왕', check: (p) => (p.bg?.wins || 0) >= 1 },
  { id: 'gp_champ', label: '🏆 그랑프리 챔피언', check: (p) => (p.tournament?.totalWins || 0) >= 1 },
  { id: 'world_champ', label: '👁️ 월드 챔피언', check: (p) => (p.tournament?.trophies?.worlds || 0) >= 1 },
  { id: 'legend_rank', label: '🔥 전설 랭커', check: (p) => (p.peakElo || 0) >= 1700 },
  { id: 'gm_rank', label: '⚡ 그랜드마스터', check: (p) => (p.peakElo || 0) >= 1950 },
  { id: 'celestial_rank', label: '⚜️ 성계의 신', check: (p) => (p.peakElo || 0) >= 3000 },
  { id: 'librarian', label: '📚 우주 대도서관장', check: (p) => getCollectionProgress(p).ownedAll >= 600 },
  { id: 'golden_lord', label: '✨ 황금 영웅 군주', check: (p) => Object.values(p.combatStats?.byClass || {}).some(c => (c.wins || 0) >= 50) },
  { id: 'expedition_miner', label: '⛏️ 성계 대발굴가', check: (p) => (p.combatStats?.excavates || 0) >= 4 },
  { id: 'finale_maestro', label: '🎵 피날레 마에스트로', check: (p) => (p.combatStats?.finales || 0) >= 5 },
  { id: 'starship_captain', label: '🚀 성계 우주선 선장', check: (p) => (p.combatStats?.starshipsLaunched || 0) >= 1 },
  { id: 'soul_infuser', label: '🩸 나스리아 영혼 주입가', check: (p) => (p.combatStats?.infusedTriggered || 0) >= 5 },
  { id: 'twist_master', label: '🌌 아스트랄 트위스트 거장', check: (p) => (p.twist?.wins || 0) >= 1 }
];

export function getClassMastery(profile, classId) {
  const st = profile?.combatStats?.byClass?.[classId] || { wins: 0, losses: 0 };
  const wins = st.wins || 0;
  const losses = st.losses || 0;
  const level = Math.min(60, 1 + wins * 2 + Math.floor(losses * 0.5));
  const isGoldenHero = wins >= 50 || level >= 60;
  return { wins, losses, level, isGoldenHero, toGolden: Math.max(0, 50 - wins) };
}

export function getUnlockedTitles(profile) {
  return PROFILE_TITLES.filter(t => t.check(profile));
}

export function ensureMetaProfile(profile) {
  if (!profile.combatStats || typeof profile.combatStats !== 'object') {
    profile.combatStats = {
      gamesPlayed: 0, wins: 0, crits: 0, bleeds: 0, hemoKills: 0,
      voidSummons: 0, heroTransforms: 0, spellsCast: 0, excaliburUsed: 0,
      specialWins: 0, heroDamageDealt: 0,
      excavates: 0, minisPlayed: 0, finales: 0, secretsTriggered: 0,
      starshipsLaunched: 0, infusedTriggered: 0, overkillsTriggered: 0,
      byClass: {}
    };
  }
  for (const k of ['excavates', 'minisPlayed', 'finales', 'secretsTriggered', 'starshipsLaunched', 'infusedTriggered', 'overkillsTriggered']) {
    if (typeof profile.combatStats[k] !== 'number') profile.combatStats[k] = 0;
  }
  if (!profile.combatStats.byClass) profile.combatStats.byClass = {};
  if (!Array.isArray(profile.activeQuests)) profile.activeQuests = [];
  if (!profile.claimedAchievements || typeof profile.claimedAchievements !== 'object') profile.claimedAchievements = {};

  // Ensure 3 active quests at all times
  refillQuests(profile);

  // Migrate single customDecks[cls] -> 5-slot deckSlots[cls]
  if (!profile.deckSlots || typeof profile.deckSlots !== 'object') profile.deckSlots = {};
  if (!profile.activeDeckSlot || typeof profile.activeDeckSlot !== 'object') profile.activeDeckSlot = {};
  if (!profile.equippedTitle) profile.equippedTitle = 'novice';
  for (const [clsId, defDeck] of Object.entries(DEFAULT_DECKS)) {
    if (clsId === 'boss_lich') continue;
    if (!Array.isArray(profile.deckSlots[clsId]) || profile.deckSlots[clsId].length < 3) {
      const existing = Array.isArray(profile.customDecks?.[clsId])
        ? [...profile.customDecks[clsId]]
        : [...defDeck];
      profile.deckSlots[clsId] = [
        { name: '메인 덱 #1', cards: existing },
        { name: '커스텀 덱 #2', cards: [...defDeck] },
        { name: '실험실 덱 #3', cards: [...defDeck] },
        { name: '티탄 덱 #4', cards: [...defDeck] },
        { name: '그랑프리 #5', cards: [...defDeck] }
      ];
    } else while (profile.deckSlots[clsId].length < 5) {
      const n = profile.deckSlots[clsId].length + 1;
      profile.deckSlots[clsId].push({ name: n === 4 ? '티탄 덱 #4' : '그랑프리 #5', cards: [...defDeck] });
    }
    if (typeof profile.activeDeckSlot[clsId] !== 'number') profile.activeDeckSlot[clsId] = 0;
    const slotIdx = Math.max(0, Math.min(4, profile.activeDeckSlot[clsId]));
    profile.customDecks[clsId] = profile.deckSlots[clsId][slotIdx].cards;
  }
  return profile;
}

export function refillQuests(profile) {
  const activeIds = new Set(profile.activeQuests.map(q => q.id));
  const pool = QUEST_POOL.filter(q => !activeIds.has(q.id));
  while (profile.activeQuests.length < 3 && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    const q = pool.splice(idx, 1)[0];
    profile.activeQuests.push({ id: q.id, progress: 0 });
  }
}

export function applyMatchStatsToQuests(profile, matchStats = {}, didWin = false, mode = 'ranked', playerClass = 'mage') {
  ensureMetaProfile(profile);
  const cs = profile.combatStats;
  const delta = {
    gamesPlayed: 1,
    wins: didWin ? 1 : 0,
    specialWins: (didWin && (mode === 'arena' || mode === 'dungeon')) ? 1 : 0,
    crits: matchStats.crits || 0,
    bleeds: matchStats.bleeds || 0,
    hemoKills: matchStats.hemoKills || 0,
    voidSummons: matchStats.voidSummons || 0,
    heroTransforms: matchStats.heroTransforms || 0,
    spellsCast: matchStats.spellsCast || 0,
    excaliburUsed: matchStats.excaliburUsed || 0,
    heroDamageDealt: matchStats.heroDamageDealt || 0,
    excavates: matchStats.excavates || 0,
    minisPlayed: matchStats.minisPlayed || 0,
    finales: matchStats.finales || 0,
    secretsTriggered: matchStats.secretsTriggered || 0,
    starshipsLaunched: matchStats.starshipsLaunched || 0,
    infusedTriggered: matchStats.infusedTriggered || 0,
    overkillsTriggered: matchStats.overkillsTriggered || 0
  };
  for (const [k, v] of Object.entries(delta)) {
    cs[k] = (cs[k] || 0) + v;
  }
  if (!cs.byClass[playerClass]) cs.byClass[playerClass] = { wins: 0, losses: 0 };
  if (didWin) cs.byClass[playerClass].wins += 1;
  else cs.byClass[playerClass].losses += 1;

  for (const aq of profile.activeQuests) {
    const def = QUEST_POOL.find(q => q.id === aq.id);
    if (!def) continue;
    aq.progress = Math.min(def.target, (aq.progress || 0) + (delta[def.stat] || 0));
  }
}

export function claimQuestReward(profile, questId) {
  const idx = (profile.activeQuests || []).findIndex(q => q.id === questId);
  if (idx < 0) return null;
  const aq = profile.activeQuests[idx];
  const def = QUEST_POOL.find(q => q.id === questId);
  if (!def || (aq.progress || 0) < def.target) return null;
  profile.gold = (profile.gold || 0) + def.gold;
  profile.dust = (profile.dust || 0) + def.dust;
  profile.activeQuests.splice(idx, 1);
  refillQuests(profile);
  return { gold: def.gold, dust: def.dust, title: def.title };
}

export function claimAchievementReward(profile, achId) {
  const def = ACHIEVEMENTS.find(a => a.id === achId);
  if (!def || profile.claimedAchievements?.[achId] || !def.check(profile)) return null;
  profile.claimedAchievements[achId] = true;
  profile.gold = (profile.gold || 0) + def.gold;
  profile.dust = (profile.dust || 0) + def.dust;
  return { gold: def.gold, dust: def.dust, name: def.name };
}

export function countUnclaimedRewards(profile) {
  ensureMetaProfile(profile);
  let cnt = 0;
  for (const aq of profile.activeQuests) {
    const def = QUEST_POOL.find(q => q.id === aq.id);
    if (def && (aq.progress || 0) >= def.target) cnt++;
  }
  for (const a of ACHIEVEMENTS) {
    if (!profile.claimedAchievements?.[a.id] && a.check(profile)) cnt++;
  }
  return cnt;
}

// ==================== MULTI-DECK CODE (Base64) & AUTO-FILL ====================
export function encodeDeckCode(classId, cardIds) {
  const payload = JSON.stringify({ v: 4, c: classId, d: cardIds });
  if (typeof btoa === 'function') {
    return 'AH4_' + btoa(unescape(encodeURIComponent(payload)));
  }
  return 'AH4_RAW_' + payload;
}

export function decodeDeckCode(codeStr) {
  try {
    const s = String(codeStr || '').trim();
    let jsonStr = '';
    if (s.startsWith('AH4_RAW_')) jsonStr = s.slice(8);
    else if (s.startsWith('AH4_') && typeof atob === 'function') {
      jsonStr = decodeURIComponent(escape(atob(s.slice(4))));
    } else return { ok: false, reason: '올바른 ASTRAL HEARTH 덱 코드(AH4_...)가 아닙니다.' };
    const parsed = JSON.parse(jsonStr);
    if (!parsed || !parsed.c || !Array.isArray(parsed.d)) return { ok: false, reason: '덱 코드 형식 오류' };
    const validIds = parsed.d.filter(id => CARDS[id] && !CARDS[id].uncollectible);
    return { ok: true, classId: parsed.c, cardIds: validIds.slice(0, 30) };
  } catch (_) {
    return { ok: false, reason: '덱 코드 해석 실패' };
  }
}

export function autoFillDeck(profile, classId, currentDeck) {
  const deck = [...currentDeck];
  const counts = {};
  for (const id of deck) counts[id] = (counts[id] || 0) + 1;

  const ownedPool = COLLECTIBLE_CARDS
    .filter(c => (c.classId === classId || c.classId === 'neutral') && getDeckAllowedCount(profile, c.id) > 0)
    .filter(c => !['orb_flame', 'orb_frost', 'orb_astral', 'orb_void', 'orb_life', 'sp_spirit_bomb'].includes(c.id));

  // Target healthy mana curve weights (prefer 2-5 drops first, then 1/6+ drops)
  const targetBuckets = [2, 3, 4, 2, 3, 5, 1, 4, 6, 3, 2, 7, 5, 1, 8];
  let safety = 0;
  while (deck.length < 30 && safety++ < 120) {
    const wantCost = targetBuckets[deck.length % targetBuckets.length];
    const cands = ownedPool.filter(c => (counts[c.id] || 0) < getDeckAllowedCount(profile, c.id));
    if (cands.length === 0) break;
    const near = cands.filter(c => Math.abs(c.cost - wantCost) <= 1);
    const src = near.length > 0 ? near : cands;
    // Slight preference for class cards & higher rarity!
    src.sort((a, b) => {
      const sa = (a.classId === classId ? 4 : 0) + (a.rarity === 'mythic' ? 12 : a.rarity === 'legendary' ? 3 : a.rarity === 'epic' ? 2 : 0) + Math.random() * 5;
      const sb = (b.classId === classId ? 4 : 0) + (b.rarity === 'mythic' ? 12 : b.rarity === 'legendary' ? 3 : b.rarity === 'epic' ? 2 : 0) + Math.random() * 5;
      return sb - sa;
    });
    const pick = src[0];
    deck.push(pick.id);
    counts[pick.id] = (counts[pick.id] || 0) + 1;
  }
  return deck;
}

export function autoBuildArchetypeDeck(profile, classId, archetype = 'aggro') {
  const ownedPool = COLLECTIBLE_CARDS
    .filter(c => (c.classId === classId || c.classId === 'neutral') && getDeckAllowedCount(profile, c.id) > 0)
    .filter(c => !['orb_flame', 'orb_frost', 'orb_astral', 'orb_void', 'orb_life', 'sp_spirit_bomb'].includes(c.id));

  const scoreCard = (c) => {
    const kws = c.keywords || [];
    let sc = (c.classId === classId ? 6 : 0) + (c.rarity === 'mythic' ? 22 : 0);
    if (archetype === 'aggro') {
      sc += c.cost <= 2 ? 14 : c.cost === 3 ? 10 : c.cost <= 5 ? 3 : -10;
      if (kws.includes('charge') || kws.includes('rush') || kws.includes('critical') || kws.includes('windfury')) sc += 8;
      if (c.bleed > 0 || c.outcast) sc += 7;
    } else if (archetype === 'titan_control') {
      if (c.isTitan || c.type === 'hero' || c.type === 'location') sc += 25;
      if (kws.includes('taunt') || kws.includes('lifesteal') || kws.includes('reflect') || kws.includes('reborn')) sc += 9;
      if (c.forge || c.dormantTurns || c.tradeable) sc += 6;
      if (c.cost >= 5) sc += 4;
    } else if (archetype === 'low_legendary') {
      if (c.rarity === 'legendary' && c.cost <= 3) sc += 32;
      else if (c.rarity === 'legendary') sc += 14;
      else if (c.cost <= 3) sc += 6;
    }
    return sc + Math.random() * 4;
  };

  const sorted = [...ownedPool].sort((a, b) => scoreCard(b) - scoreCard(a));
  const deck = [];
  const counts = {};
  for (const c of sorted) {
    if (deck.length >= 30) break;
    const cap = getDeckAllowedCount(profile, c.id);
    while ((counts[c.id] || 0) < cap && deck.length < 30) {
      deck.push(c.id);
      counts[c.id] = (counts[c.id] || 0) + 1;
    }
  }
  return deck;
}
