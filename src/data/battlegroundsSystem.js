// ASTRAL HEARTH — Update 4 (v7.3): ASTRAL BATTLEGROUNDS (선술집 전장 8인 오토배틀러!)
// 8 Heroes, 48 Tier 1★~6★ Minions, 6 Tribes, Shop Buy/Sell/Reroll/Freeze/Upgrade,
// Golden Triples + Next-Tier Discover Reward, Cleave/Reborn/Shield/Poison/Crit/Deathrattle Combat & BG MMR!

const A = {
  astra: './assets/art/char_astra.jpg',
  dh: './assets/art/hero_dh_class.jpg',
  dk: './assets/art/hero_dk_class.jpg',
  kael: './assets/art/char_kael.jpg',
  sera: './assets/art/char_seraphina.jpg',
  ignis: './assets/art/char_ignis.jpg',
  vesper: './assets/art/char_vesper.jpg',
  archon: './assets/art/raid_archon_zero.jpg',
  dragon: './assets/art/card_dragon.jpg',
  paladin: './assets/art/card_paladin.jpg',
  axe: './assets/art/card_axe.jpg',
  fire: './assets/art/card_fireball.jpg',
  voltron: './assets/art/mech_voltron.jpg',
  hydra: './assets/art/col_hydra.jpg',
  helios: './assets/art/raid_helios.jpg',
  lev: './assets/art/raid_leviathan_empress.jpg',
  sargeras: './assets/art/titan_sargeras.jpg',
  eonar: './assets/art/titan_eonar.jpg',
  norg: './assets/art/titan_norgannon.jpg',
  kagura: './assets/art/char_kagura.jpg',
  lunaria: './assets/art/char_lunaria.jpg',
  night: './assets/art/char_nightshade.jpg',
  void: './assets/art/lc_void_eclipse.jpg',
  star: './assets/art/lc_star_symphony.jpg',
  frozen: './assets/art/lc_frozen_oath.jpg',
  twGod: './assets/art/card_twilight_god.jpg'
};

export const BG_TRIBE_META = {
  beast: { name: '야수', icon: '🐺', color: '#7ee068' },
  mech: { name: '기계', icon: '⚙️', color: '#6ec6ff' },
  dragon: { name: '용족', icon: '🐉', color: '#ff8a47' },
  demon: { name: '악마', icon: '😈', color: '#d45eff' },
  undead: { name: '언데드', icon: '💀', color: '#47e8e0' },
  murloc: { name: '멀록', icon: '🐸', color: '#ffdb4d' },
  neutral: { name: '중립', icon: '✦', color: '#c8bda8' }
};

export const BG_HEROES = [
  { id: 'bg_astra', name: '대마법사 아스트라', art: A.astra, hp: 32, armor: 4, hpName: '성좌의 가호', hpCost: 1, hpDesc: '1G: 아군 무작위 1기에게 +2/+2 & 천상의 보호막!' },
  { id: 'bg_illiana', name: '추방자 일리아나', art: A.dh, hp: 30, armor: 5, hpName: '양날 습격 (패시브)', hpCost: 0, passive: true, hpDesc: '패시브: 전투 시작 시 양 끝 아군에게 공격력 +3 & 💥치명!' },
  { id: 'bg_arthas', name: '룬군주 아서', art: A.dk, hp: 32, armor: 4, hpName: '불사의 룬', hpCost: 1, hpDesc: '1G: 아군 1기에게 ♻️환생 & 공격력 +2 영구 부여!' },
  { id: 'bg_kael', name: '강철군주 카엘', art: A.kael, hp: 34, armor: 6, hpName: '전투 단조 (패시브)', hpCost: 0, passive: true, hpDesc: '패시브: 선술집 강화 비용 항상 -1G & 턴마다 아군 체력 +1!' },
  { id: 'bg_sera', name: '성기사 세라피나', art: A.sera, hp: 32, armor: 5, hpName: '성광 결집', hpCost: 2, hpDesc: '2G: 내 전장의 모든 아군에게 +1/+2 영구 부여!' },
  { id: 'bg_ignis', name: '공허술사 이그니스', art: A.ignis, hp: 35, armor: 3, hpName: '금단의 거래', hpCost: 0, hpDesc: '0G: 내 생명력 2 소모 → 이번 턴 골드 +2G 즉시 획득!' },
  { id: 'bg_vesper', name: '대드루이드 베스퍼', art: A.vesper, hp: 32, armor: 4, hpName: '세계수의 풍요', hpCost: 1, hpDesc: '1G: 선술집 무료 새로고침 + 상점 모든 하수인 +1/+1!' },
  { id: 'bg_archon', name: '창세신 아콘 Ω', art: A.archon, hp: 30, armor: 6, hpName: '성계 창조', hpCost: 2, hpDesc: '2G: 현재 선술집 단계의 무작위 하수인 1장을 손으로 즉시 획득!' }
];

const BM = (id, name, tier, tribe, atk, hp, art, desc, extra = {}) => ({
  id, name, tier, tribe, atk, hp, art, desc, ...extra
});

// 48 Distinct Battlegrounds Minions (8 per Tavern Tier 1★ -> 6★!)
export const BG_MINIONS = [
  // ---- TIER 1★ (8) ----
  BM('bgm_1_1', '길고양이 야수', 1, 'beast', 2, 2, A.kagura, '함성: 1/1 아기 야수 1마리 소환(손으로).', { bc: { type: 'add_token_hand', token: { name: '아기 야수', tribe: 'beast', atk: 1, hp: 1, art: A.kagura } } }),
  BM('bgm_1_2', '마이크로 로봇', 1, 'mech', 2, 2, A.voltron, '천상의 보호막', { divineShield: true }),
  BM('bgm_1_3', '새끼 화염용', 1, 'dragon', 2, 3, A.dragon, '전투 시작: 적 무작위 하수인 피해 2!', { soc: { type: 'snipe', dmg: 2 } }),
  BM('bgm_1_4', '분노의 임프', 1, 'demon', 2, 3, A.ignis, '죽메: 다른 아군 1기에게 +2/+2!', { dr: { type: 'buff_ally', atk: 2, hp: 2 } }),
  BM('bgm_1_5', '되살아나는 해골', 1, 'undead', 2, 1, A.dk, '환생', { reborn: true }),
  BM('bgm_1_6', '바다사냥꾼 멀록', 1, 'murloc', 2, 2, A.lev, '함성: 아군 멀록 전체 +1/+1!', { bc: { type: 'buff_tribe', tribe: 'murloc', atk: 1, hp: 1 } }),
  BM('bgm_1_7', '황금 동전 고블린', 1, 'neutral', 2, 2, A.star, '판매 시 골드 +1 추가 (총 2G)!', { extraSellGold: 1 }),
  BM('bgm_1_8', '여관 수호병', 1, 'neutral', 1, 4, A.paladin, '도발, 천상의 보호막', { taunt: true, divineShield: true }),

  // ---- TIER 2★ (8) ----
  BM('bgm_2_1', '늑대 무리 대장', 2, 'beast', 3, 3, A.kagura, '죽메: 모든 아군 야수 +2/+2!', { dr: { type: 'buff_tribe_combat', tribe: 'beast', atk: 2, hp: 2 } }),
  BM('bgm_2_2', '합체 수리로봇', 2, 'mech', 3, 3, A.voltron, '함성: 아군 기계 전체 +1/+2!', { bc: { type: 'buff_tribe', tribe: 'mech', atk: 1, hp: 2 } }),
  BM('bgm_2_3', '하늘빛 비룡', 2, 'dragon', 3, 4, A.dragon, '턴 종료: 자신에게 +1/+2 영구 성장!', { eot: { type: 'scale_self', atk: 1, hp: 2 } }),
  BM('bgm_2_4', '영혼 포식 악마', 2, 'demon', 4, 4, A.ignis, '도발. 턴 종료: 아군 악마 1기 +2/+1!', { taunt: true, eot: { type: 'scale_tribe', tribe: 'demon', atk: 2, hp: 1 } }),
  BM('bgm_2_5', '강령 구울', 2, 'undead', 3, 2, A.dk, '환생. 죽메: 모든 아군 언데드 공격력 +2!', { reborn: true, dr: { type: 'buff_tribe_combat', tribe: 'undead', atk: 2, hp: 0 } }),
  BM('bgm_2_6', '독침 멀록', 2, 'murloc', 2, 3, A.lev, '독성!', { poisonous: true }),
  BM('bgm_2_7', '치명 암살자 녹스', 2, 'neutral', 4, 2, A.night, '💥 치명 (30% 확률 1.5배!), 🩸 출혈!', { critical: true }),
  BM('bgm_2_8', '성광 사제 루나', 2, 'neutral', 2, 5, A.lunaria, '턴 종료: 양옆 아군에게 +1/+2!', { eot: { type: 'scale_all', atk: 1, hp: 1 } }),

  // ---- TIER 3★ (8) ----
  BM('bgm_3_1', '동굴 히드라 새끼', 3, 'beast', 4, 4, A.hydra, '⚡ 광역 베기 (공격 시 인접 적 동시 타격!)', { cleave: true }),
  BM('bgm_3_2', '편향 방어 로봇', 3, 'mech', 4, 3, A.voltron, '천상의 보호막, 💥 치명. 죽메: 2/2 기계 소환!', { divineShield: true, critical: true, dr: { type: 'summon', count: 1, atk: 2, hp: 2, tribe: 'mech', name: '마이크로 봇' } }),
  BM('bgm_3_3', '황혼의 비룡기사', 3, 'dragon', 4, 5, A.dragon, '전투 시작: 모든 아군 용족 +2/+2!', { soc: { type: 'buff_tribe', tribe: 'dragon', atk: 2, hp: 2 } }),
  BM('bgm_3_4', '지옥불 공포군주', 3, 'demon', 5, 5, A.dh, '도발. 죽메: 3/2 악마 2기 소환!', { taunt: true, dr: { type: 'summon', count: 2, atk: 3, hp: 2, tribe: 'demon', name: '지옥 임프' } }),
  BM('bgm_3_5', '서리 기사단장', 3, 'undead', 5, 3, A.frozen, '환생, 💥 치명.', { reborn: true, critical: true }),
  BM('bgm_3_6', '시린빛 예언자', 3, 'murloc', 3, 4, A.lev, '함성: 모든 아군 멀록 +2/+3!', { bc: { type: 'buff_tribe', tribe: 'murloc', atk: 2, hp: 3 } }),
  BM('bgm_3_7', '강철 거울기사', 3, 'neutral', 3, 6, A.sera, '도발, 천상의 보호막, 질풍!', { taunt: true, divineShield: true, windfury: true }),
  BM('bgm_3_8', '황금 연금술사', 3, 'neutral', 4, 4, A.star, '턴 종료: 다음 턴 시작 시 보너스 +1G!', { eot: { type: 'bonus_gold', amount: 1 } }),

  // ---- TIER 4★ (8) ----
  BM('bgm_4_1', '초원의 사자왕', 4, 'beast', 6, 5, A.helios, '죽메: 3/3 야수 2마리 소환!', { dr: { type: 'summon', count: 2, atk: 3, hp: 3, tribe: 'beast', name: '하이에나' } }),
  BM('bgm_4_2', '기계 폭격수', 4, 'mech', 5, 5, A.voltron, '천상의 보호막. 죽메: 무작위 적 2명에게 피해 5!', { divineShield: true, dr: { type: 'snipe_multi', count: 2, dmg: 5 } }),
  BM('bgm_4_3', '성좌의 고대용', 4, 'dragon', 5, 7, A.dragon, '천상의 보호막, 💥 치명. 턴 종료: +2/+2!', { divineShield: true, critical: true, eot: { type: 'scale_self', atk: 2, hp: 2 } }),
  BM('bgm_4_4', '심연의 파멸수호병', 4, 'demon', 7, 6, A.sargeras, '💥 치명, 질풍!', { critical: true, windfury: true }),
  BM('bgm_4_5', '얼음왕관 리치', 4, 'undead', 5, 4, A.dk, '환생. 전투 시작: 모든 아군 언데드 공격력 +4!', { reborn: true, soc: { type: 'buff_tribe', tribe: 'undead', atk: 4, hp: 1 } }),
  BM('bgm_4_6', '심해 독성 멀록왕', 4, 'murloc', 4, 6, A.lev, '독성, 천상의 보호막!', { poisonous: true, divineShield: true }),
  BM('bgm_4_7', '전장 수호자 티르', 4, 'neutral', 5, 7, A.sera, '도발. 함성: 모든 아군 +2/+2!', { taunt: true, bc: { type: 'buff_all', atk: 2, hp: 2 } }),
  BM('bgm_4_8', '검투왕 막시무스', 4, 'neutral', 6, 6, A.kael, '⚡ 광역 베기, 💥 치명!', { cleave: true, critical: true }),

  // ---- TIER 5★ (8) ----
  BM('bgm_5_1', '거대 골드린 늑대신', 5, 'beast', 6, 6, A.hydra, '죽메: 모든 아군 야수에게 +5/+5!', { dr: { type: 'buff_tribe_combat', tribe: 'beast', atk: 5, hp: 5 } }),
  BM('bgm_5_2', '합체 거신 질리악스 Ω', 5, 'mech', 6, 6, A.voltron, '도발, 천상의 보호막, 질풍, 환생!', { taunt: true, divineShield: true, windfury: true, reborn: true }),
  BM('bgm_5_3', '비전 용왕 칼렉고스', 5, 'dragon', 6, 9, A.norg, '턴 종료: 모든 아군 용족 +3/+3 영구 강화!', { eot: { type: 'scale_tribe', tribe: 'dragon', atk: 3, hp: 3 } }),
  BM('bgm_5_4', '지옥군주 말가니스', 5, 'demon', 8, 8, A.sargeras, '턴 종료: 모든 아군 악마 +3/+3 영구 강화!', { eot: { type: 'scale_tribe', tribe: 'demon', atk: 3, hp: 3 } }),
  BM('bgm_5_5', '죽음의 군주 매로우가르', 5, 'undead', 7, 6, A.dk, '환생, 도발. 죽메: 4/4 언데드 2기 소환!', { reborn: true, taunt: true, dr: { type: 'summon', count: 2, atk: 4, hp: 4, tribe: 'undead', name: '해골 거인' } }),
  BM('bgm_5_6', '멀록 대왕 브란', 5, 'murloc', 5, 7, A.lev, '독성, 환생. 함성: 모든 아군 멀록 +3/+3!', { poisonous: true, reborn: true, bc: { type: 'buff_tribe', tribe: 'murloc', atk: 3, hp: 3 } }),
  BM('bgm_5_7', '티탄 수호자 아미투스', 5, 'neutral', 5, 10, A.sera, '도발, 천상의 보호막. 전투 시작: 아군 전체 천보 1기 부여 & +2/+3!', { taunt: true, divineShield: true, soc: { type: 'buff_all_shield', atk: 2, hp: 3 } }),
  BM('bgm_5_8', '별빛 현자 리븐데어', 5, 'neutral', 4, 8, A.norg, '턴 종료: 모든 아군에게 +2/+2 영구 강화!', { eot: { type: 'scale_all', atk: 2, hp: 2 } }),

  // ---- TIER 6★ (8 MYTHIC FINISHERS!) ----
  BM('bgm_6_1', '밀림의 신 킹 크루쉬 Ω', 6, 'beast', 11, 10, A.hydra, '⚡ 광역 베기, 💥 치명, 환생!', { cleave: true, critical: true, reborn: true }),
  BM('bgm_6_2', '볼트론 프라임 6★', 6, 'mech', 9, 10, A.voltron, '천상의 보호막, 질풍, ⚡ 광역 베기, 💥 치명!', { divineShield: true, windfury: true, cleave: true, critical: true }),
  BM('bgm_6_3', '종말의 용왕 데스윙 Ω', 6, 'dragon', 12, 12, A.twGod, '천상의 보호막. 전투 시작: 모든 적 하수인에게 피해 5!', { divineShield: true, soc: { type: 'aoe', dmg: 5 } }),
  BM('bgm_6_4', '파괴자 살게라스 6★', 6, 'demon', 10, 14, A.sargeras, '도발, 💥 치명. 죽메: 7/7 악마 2기 소환!', { taunt: true, critical: true, dr: { type: 'summon', count: 2, atk: 7, hp: 7, tribe: 'demon', name: '심연의 수호자' } }),
  BM('bgm_6_5', '시초자 프리머스 6★', 6, 'undead', 10, 10, A.dk, '환생, 독성. 전투 시작: 아군 언데드 전체 +5/+5!', { reborn: true, poisonous: true, soc: { type: 'buff_tribe', tribe: 'undead', atk: 5, hp: 5 } }),
  BM('bgm_6_6', '심해 여제 리바이어던', 6, 'murloc', 8, 10, A.lev, '천상의 보호막, 독성, 질풍, 환생!', { divineShield: true, poisonous: true, windfury: true, reborn: true }),
  BM('bgm_6_7', '생명의 어머니 이오나 6★', 6, 'neutral', 8, 14, A.eonar, '턴 종료: 내 모든 아군에게 +4/+4 & 천상의 보호막(1기)!', { eot: { type: 'scale_all', atk: 4, hp: 4 } }),
  BM('bgm_6_8', '창세신 아콘 ZERO 6★', 6, 'neutral', 12, 12, A.archon, '천상의 보호막, 질풍, ⚡ 광역 베기, 💥 치명, 환생!', { divineShield: true, windfury: true, cleave: true, critical: true, reborn: true })
];

const UPGRADE_BASE_COST = { 1: 5, 2: 7, 3: 8, 4: 9, 5: 10, 6: 99 };
let bgUid = 1;
const nextBgUid = () => `bgu_${bgUid++}`;

export function ensureBgProfile(profile) {
  if (!profile.bg || typeof profile.bg !== 'object') {
    profile.bg = { mmr: 4000, peakMmr: 4000, games: 0, top4: 0, wins: 0, activeRun: null };
  }
  return profile.bg;
}

export function makeBgUnit(def, golden = false) {
  const mult = golden ? 2 : 1;
  return {
    uid: nextBgUid(),
    id: def.id,
    name: golden ? `✨ 황금 ${def.name}` : def.name,
    tier: def.tier,
    tribe: def.tribe,
    atk: def.atk * mult,
    hp: def.hp * mult,
    maxHp: def.hp * mult,
    art: def.art,
    desc: def.desc,
    golden,
    taunt: !!def.taunt,
    divineShield: !!def.divineShield,
    poisonous: !!def.poisonous,
    reborn: !!def.reborn,
    windfury: !!def.windfury,
    critical: !!def.critical,
    cleave: !!def.cleave,
    extraSellGold: def.extraSellGold || 0,
    bc: def.bc ? { ...def.bc } : null,
    dr: def.dr ? { ...def.dr } : null,
    soc: def.soc ? { ...def.soc } : null,
    eot: def.eot ? { ...def.eot } : null
  };
}

function rollShopOffers(tier, count) {
  const pool = BG_MINIONS.filter(m => m.tier <= tier);
  const out = [];
  for (let i = 0; i < count; i++) {
    // Slightly favor higher tiers when available
    const hiPool = pool.filter(m => m.tier >= Math.max(1, tier - 1));
    const src = (hiPool.length && Math.random() < 0.65) ? hiPool : pool;
    const pick = src[Math.floor(Math.random() * src.length)];
    out.push(makeBgUnit(pick, false));
  }
  return out;
}

function shopCountForTier(tier) {
  return tier <= 1 ? 3 : tier <= 3 ? 4 : tier <= 5 ? 5 : 6;
}

export function startBgHeroSelection(profile) {
  const bg = ensureBgProfile(profile);
  const shuffled = [...BG_HEROES].sort(() => Math.random() - 0.5);
  bg.activeRun = {
    status: 'pick_hero',
    heroChoices: shuffled.slice(0, 3).map(h => h.id)
  };
  return bg.activeRun;
}

export function selectBgHero(profile, heroId) {
  const bg = ensureBgProfile(profile);
  const myHero = BG_HEROES.find(h => h.id === heroId) || BG_HEROES[0];
  const others = BG_HEROES.filter(h => h.id !== myHero.id).sort(() => Math.random() - 0.5);

  const makeBot = (h, idx) => ({
    id: `bot_${idx}`,
    isPlayer: false,
    heroId: h.id,
    name: h.name,
    art: h.art,
    hp: h.hp,
    armor: h.armor,
    tier: 1,
    board: [makeBgUnit(BG_MINIONS[Math.floor(Math.random() * 8)], false)],
    alive: true,
    placement: 0
  });

  const roster = [
    {
      id: 'player', isPlayer: true, heroId: myHero.id, name: myHero.name, art: myHero.art,
      hp: myHero.hp, armor: myHero.armor, tier: 1, board: [], alive: true, placement: 0
    },
    ...others.slice(0, 7).map((h, i) => makeBot(h, i))
  ];

  const run = {
    status: 'recruit', // 'recruit' | 'combat' | 'ended'
    round: 1,
    heroId: myHero.id,
    gold: 3,
    maxGold: 3,
    bonusNextGold: 0,
    hpUsed: false,
    shopTier: 1,
    upgradeCost: Math.max(0, UPGRADE_BASE_COST[1] - (myHero.id === 'bg_kael' ? 1 : 0)),
    shopFrozen: false,
    shop: rollShopOffers(1, 3),
    hand: [],
    board: [],
    roster,
    nextOppId: roster[1].id,
    lastCombat: null,
    discoverReward: null,
    log: ['⚔️ 선술집 전장에 오신 것을 환영합니다! 하수인을 고용하고 3장을 모아 황금 트리플을 노려보세요!']
  };
  bg.activeRun = run;
  return run;
}

function tryAutoTriple(run, unitId) {
  const matchingHand = run.hand.filter(u => !u.golden && !u.isTripleReward && u.id === unitId);
  const matchingBoard = run.board.filter(u => !u.golden && u.id === unitId);
  if (matchingHand.length + matchingBoard.length < 3) return false;

  const def = BG_MINIONS.find(m => m.id === unitId);
  if (!def) return false;

  // Remove 3 non-golden copies (keep bonus stats gained on board!)
  let removed = 0;
  let bonusAtk = 0;
  let bonusHp = 0;
  for (let i = run.board.length - 1; i >= 0 && removed < 3; i--) {
    if (!run.board[i].golden && run.board[i].id === unitId) {
      bonusAtk += Math.max(0, run.board[i].atk - def.atk);
      bonusHp += Math.max(0, run.board[i].hp - def.hp);
      run.board.splice(i, 1);
      removed++;
    }
  }
  for (let i = run.hand.length - 1; i >= 0 && removed < 3; i--) {
    if (!run.hand[i].golden && !run.hand[i].isTripleReward && run.hand[i].id === unitId) {
      run.hand.splice(i, 1);
      removed++;
    }
  }

  const goldUnit = makeBgUnit(def, true);
  goldUnit.atk += bonusAtk;
  goldUnit.hp += bonusHp;
  goldUnit.maxHp += bonusHp;
  run.hand.push(goldUnit);

  // Also grant a Triple Discover Reward of Tier + 1!
  const rewTier = Math.min(6, run.shopTier + 1);
  run.hand.push({
    uid: nextBgUid(),
    isTripleReward: true,
    rewardTier: rewTier,
    name: `🎁 ${rewTier}★ 황금 트리플 보상`,
    desc: `클릭하면 ${rewTier}★ 하수인 3장 중 1장을 발견합니다!`,
    art: A.star
  });
  run.log.unshift(`✨ 황금 트리플 완성!! [${goldUnit.name}] + ${rewTier}★ 발견 보상 획득!`);
  return true;
}

export function bgBuyMinion(run, shopUid) {
  if (!run || run.status !== 'recruit' || run.gold < 3 || run.hand.length >= 10) return { ok: false, msg: '골드 부족 또는 손패 가득!' };
  const idx = run.shop.findIndex(u => u.uid === shopUid);
  if (idx < 0) return { ok: false, msg: '상점에 없음' };
  const unit = run.shop.splice(idx, 1)[0];
  run.gold -= 3;
  run.hand.push(unit);
  const tripled = tryAutoTriple(run, unit.id);
  return { ok: true, tripled, unit };
}

export function bgPlayFromHand(run, handUid) {
  if (!run || run.status !== 'recruit') return { ok: false, msg: '고용 페이즈 아님' };
  const idx = run.hand.findIndex(u => u.uid === handUid);
  if (idx < 0) return { ok: false, msg: '손패에 없음' };
  const item = run.hand[idx];

  // If it's a Triple Discover Reward, open discover modal!
  if (item.isTripleReward) {
    run.hand.splice(idx, 1);
    const pool = BG_MINIONS.filter(m => m.tier === item.rewardTier);
    const picks = [...pool].sort(() => Math.random() - 0.5).slice(0, 3).map(d => makeBgUnit(d, false));
    run.discoverReward = { tier: item.rewardTier, options: picks };
    return { ok: true, openedDiscover: true };
  }

  if (run.board.length >= 7) return { ok: false, msg: '전장이 가득 찼습니다 (최대 7기)!' };
  run.hand.splice(idx, 1);
  run.board.push(item);

  // Trigger Battlecry!
  const mult = item.golden ? 2 : 1;
  if (item.bc) {
    const bc = item.bc;
    if (bc.type === 'buff_tribe') {
      for (const u of run.board) {
        if (u.uid !== item.uid && u.tribe === bc.tribe) { u.atk += bc.atk * mult; u.hp += bc.hp * mult; u.maxHp += bc.hp * mult; }
      }
    } else if (bc.type === 'buff_all') {
      for (const u of run.board) {
        if (u.uid !== item.uid) { u.atk += bc.atk * mult; u.hp += bc.hp * mult; u.maxHp += bc.hp * mult; }
      }
    } else if (bc.type === 'add_token_hand' && run.hand.length < 10) {
      for (let i = 0; i < mult && run.hand.length < 10; i++) {
        run.hand.push(makeBgUnit({ id: 'bg_tok_cat', tier: 1, ...bc.token, desc: '야수 토큰' }, false));
      }
    }
  }
  return { ok: true };
}

export function bgPickDiscover(run, optUid) {
  if (!run?.discoverReward) return { ok: false };
  const pick = run.discoverReward.options.find(o => o.uid === optUid);
  run.discoverReward = null;
  if (!pick) return { ok: false };
  if (run.hand.length < 10) {
    run.hand.push(pick);
    tryAutoTriple(run, pick.id);
  }
  return { ok: true, pick };
}

export function bgSellMinion(run, boardUid) {
  if (!run || run.status !== 'recruit') return { ok: false };
  const idx = run.board.findIndex(u => u.uid === boardUid);
  if (idx < 0) return { ok: false };
  const u = run.board.splice(idx, 1)[0];
  const gain = 1 + (u.extraSellGold || 0);
  run.gold = Math.min(10, run.gold + gain);
  return { ok: true, gain };
}

export function bgMoveBoardMinion(run, boardUid, dir) {
  const idx = run.board.findIndex(u => u.uid === boardUid);
  const next = idx + dir;
  if (idx < 0 || next < 0 || next >= run.board.length) return false;
  [run.board[idx], run.board[next]] = [run.board[next], run.board[idx]];
  return true;
}

export function bgRerollShop(run) {
  if (!run || run.status !== 'recruit' || run.gold < 1) return { ok: false };
  run.gold -= 1;
  run.shopFrozen = false;
  run.shop = rollShopOffers(run.shopTier, shopCountForTier(run.shopTier));
  return { ok: true };
}

export function bgToggleFreeze(run) {
  if (!run || run.status !== 'recruit') return false;
  run.shopFrozen = !run.shopFrozen;
  return run.shopFrozen;
}

export function bgUpgradeTavern(run) {
  if (!run || run.status !== 'recruit' || run.shopTier >= 6 || run.gold < run.upgradeCost) return { ok: false };
  run.gold -= run.upgradeCost;
  run.shopTier += 1;
  const heroDisc = run.heroId === 'bg_kael' ? 1 : 0;
  run.upgradeCost = run.shopTier >= 6 ? 0 : Math.max(0, UPGRADE_BASE_COST[run.shopTier] - heroDisc);
  run.roster[0].tier = run.shopTier;
  run.log.unshift(`⬆️ 선술집 ${run.shopTier}★ 단계로 업그레이드!`);
  return { ok: true, tier: run.shopTier };
}

export function bgUseHeroPower(run) {
  const hero = BG_HEROES.find(h => h.id === run.heroId);
  if (!hero || hero.passive || run.hpUsed || run.gold < hero.hpCost) return { ok: false, msg: '영웅 능력 사용 불가' };
  run.gold -= hero.hpCost;
  run.hpUsed = true;
  if (hero.id === 'bg_astra' && run.board.length > 0) {
    const t = run.board[Math.floor(Math.random() * run.board.length)];
    t.atk += 2; t.hp += 2; t.maxHp += 2; t.divineShield = true;
    run.log.unshift(`✨ 영능 [성좌의 가호] → [${t.name}] +2/+2 & 천보!`);
  } else if (hero.id === 'bg_arthas' && run.board.length > 0) {
    const t = run.board[Math.floor(Math.random() * run.board.length)];
    t.reborn = true; t.atk += 2;
    run.log.unshift(`♻️ 영능 [불사의 룬] → [${t.name}] 환생 & 공+2!`);
  } else if (hero.id === 'bg_sera') {
    for (const u of run.board) { u.atk += 1; u.hp += 2; u.maxHp += 2; }
    run.log.unshift('🛡️ 영능 [성광 결집] → 모든 아군 +1/+2!');
  } else if (hero.id === 'bg_ignis') {
    run.roster[0].hp = Math.max(1, run.roster[0].hp - 2);
    run.gold = Math.min(12, run.gold + 2);
    run.log.unshift('😈 영능 [금단의 거래] → 체력 -2, 골드 +2G!');
  } else if (hero.id === 'bg_vesper') {
    run.shopFrozen = false;
    run.shop = rollShopOffers(run.shopTier, shopCountForTier(run.shopTier));
    for (const s of run.shop) { s.atk += 1; s.hp += 1; s.maxHp += 1; }
    run.log.unshift('🌿 영능 [세계수의 풍요] → 무료 리롤 & 상점 전체 +1/+1!');
  } else if (hero.id === 'bg_archon' && run.hand.length < 10) {
    const pool = BG_MINIONS.filter(m => m.tier === run.shopTier);
    const pick = makeBgUnit(pool[Math.floor(Math.random() * pool.length)], false);
    run.hand.push(pick);
    tryAutoTriple(run, pick.id);
    run.log.unshift(`👁️ 영능 [성계 창조] → ${run.shopTier}★ [${pick.name}] 획득!`);
  }
  return { ok: true };
}

function scaleBotBoards(run) {
  for (const bot of run.roster) {
    if (bot.isPlayer || !bot.alive) continue;
    bot.tier = Math.min(6, 1 + Math.floor((run.round - 1) / 2));
    const targetSize = Math.min(7, 1 + Math.floor(run.round * 0.72));
    const pool = BG_MINIONS.filter(m => m.tier <= bot.tier);
    while (bot.board.length < targetSize) {
      const hi = pool.filter(m => m.tier >= Math.max(1, bot.tier - 1));
      const pick = hi[Math.floor(Math.random() * hi.length)] || pool[0];
      bot.board.push(makeBgUnit(pick, run.round >= 9 && Math.random() < 0.2));
    }
    if (bot.board.length > 0 && run.round >= 4) {
      bot.board.sort((a, b) => a.tier - b.tier);
      const hi = pool.filter(m => m.tier === bot.tier);
      if (hi.length && Math.random() < 0.5) {
        bot.board[0] = makeBgUnit(hi[Math.floor(Math.random() * hi.length)], run.round >= 10 && Math.random() < 0.2);
      }
      if (run.round >= 5) {
        const u = bot.board[Math.floor(Math.random() * bot.board.length)];
        u.atk += 1; u.hp += 1; u.maxHp += 1;
      }
    }
  }
}

function applyEndOfRecruitEffects(run) {
  const heroBonus = run.heroId === 'bg_kael' ? 1 : 0;
  for (const u of run.board) {
    if (heroBonus) { u.hp += heroBonus; u.maxHp += heroBonus; }
    if (!u.eot) continue;
    const m = u.golden ? 2 : 1;
    if (u.eot.type === 'scale_self') { u.atk += u.eot.atk * m; u.hp += u.eot.hp * m; u.maxHp += u.eot.hp * m; }
    else if (u.eot.type === 'scale_tribe') {
      for (const a of run.board) { if (a.tribe === u.eot.tribe) { a.atk += u.eot.atk * m; a.hp += u.eot.hp * m; a.maxHp += u.eot.hp * m; } }
    } else if (u.eot.type === 'scale_all') {
      for (const a of run.board) { a.atk += u.eot.atk * m; a.hp += u.eot.hp * m; a.maxHp += u.eot.hp * m; }
    } else if (u.eot.type === 'bonus_gold') {
      run.bonusNextGold = (run.bonusNextGold || 0) + u.eot.amount * m;
    }
  }
}

export function simulateBgCombat(myBoard, myTier, myHeroId, oppBoard, oppTier, oppHeroId) {
  const cloneSide = (arr) => arr.map(u => ({ ...u, hp: u.maxHp || u.hp, _rebornDone: false }));
  const A1 = cloneSide(myBoard);
  const B1 = cloneSide(oppBoard);
  const steps = [];
  const snap = (msg) => steps.push({
    msg,
    my: A1.map(u => ({ uid: u.uid, name: u.name, atk: u.atk, hp: u.hp, art: u.art, golden: u.golden, taunt: u.taunt, divineShield: u.divineShield, poisonous: u.poisonous, reborn: u.reborn && !u._rebornDone, cleave: u.cleave, critical: u.critical })),
    opp: B1.map(u => ({ uid: u.uid, name: u.name, atk: u.atk, hp: u.hp, art: u.art, golden: u.golden, taunt: u.taunt, divineShield: u.divineShield, poisonous: u.poisonous, reborn: u.reborn && !u._rebornDone, cleave: u.cleave, critical: u.critical }))
  });

  // Hero Passives (Illiana)
  if (myHeroId === 'bg_illiana' && A1.length > 0) {
    A1[0].atk += 3; A1[0].critical = true;
    if (A1.length > 1) { A1[A1.length - 1].atk += 3; A1[A1.length - 1].critical = true; }
  }
  if (oppHeroId === 'bg_illiana' && B1.length > 0) {
    B1[0].atk += 3; B1[0].critical = true;
  }

  // Start of Combat effects
  const runSoc = (mine, theirs, label) => {
    for (const u of mine) {
      if (!u.soc) continue;
      const m = u.golden ? 2 : 1;
      if (u.soc.type === 'snipe' && theirs.length > 0) {
        const t = theirs[Math.floor(Math.random() * theirs.length)];
        if (t.divineShield) t.divineShield = false; else t.hp -= u.soc.dmg * m;
        snap(`${label} [${u.name}] 전투 시작 포격 → [${t.name}] -${u.soc.dmg * m}!`);
      } else if (u.soc.type === 'aoe') {
        for (const t of theirs) { if (t.divineShield) t.divineShield = false; else t.hp -= u.soc.dmg * m; }
        snap(`${label} [${u.name}] 전투 시작 화염 파동 (-${u.soc.dmg * m})!`);
      } else if (u.soc.type === 'buff_tribe') {
        for (const a of mine) { if (a.tribe === u.soc.tribe) { a.atk += u.soc.atk * m; a.hp += u.soc.hp * m; } }
      } else if (u.soc.type === 'buff_all_shield') {
        for (const a of mine) { a.atk += u.soc.atk * m; a.hp += u.soc.hp * m; }
        const un = mine.find(a => !a.divineShield);
        if (un) un.divineShield = true;
      }
    }
  };

  snap('⚔️ 전장 전투 개시!');
  runSoc(A1, B1, '🔵 아군');
  runSoc(B1, A1, '🔴 상대');

  const cleanupDead = (sideArr, oppArr) => {
    for (let i = sideArr.length - 1; i >= 0; i--) {
      const u = sideArr[i];
      if (u.hp > 0) continue;
      sideArr.splice(i, 1);
      const mult = u.golden ? 2 : 1;
      if (u.dr) {
        if (u.dr.type === 'summon') {
          for (let k = 0; k < u.dr.count && sideArr.length < 7; k++) {
            sideArr.splice(i, 0, {
              uid: nextBgUid(), id: 'bg_tok', name: u.dr.name, tier: 1, tribe: u.dr.tribe || 'neutral',
              atk: u.dr.atk * mult, hp: u.dr.hp * mult, maxHp: u.dr.hp * mult, art: u.art, golden: false, _rebornDone: true
            });
          }
        } else if (u.dr.type === 'buff_tribe_combat') {
          for (const a of sideArr) { if (a.tribe === u.dr.tribe) { a.atk += u.dr.atk * mult; a.hp += u.dr.hp * mult; } }
        } else if (u.dr.type === 'buff_ally' && sideArr.length > 0) {
          const t = sideArr[Math.floor(Math.random() * sideArr.length)];
          t.atk += u.dr.atk * mult; t.hp += u.dr.hp * mult;
        } else if (u.dr.type === 'snipe_multi') {
          for (let k = 0; k < u.dr.count && oppArr.length > 0; k++) {
            const live = oppArr.filter(x => x.hp > 0);
            if (!live.length) break;
            const t = live[Math.floor(Math.random() * live.length)];
            if (t.divineShield) t.divineShield = false; else t.hp -= u.dr.dmg * mult;
          }
        }
      }
      if (u.reborn && !u._rebornDone && sideArr.length < 7) {
        sideArr.splice(i, 0, { ...u, uid: nextBgUid(), hp: 1, _rebornDone: true, divineShield: false });
      }
    }
  };

  cleanupDead(A1, B1);
  cleanupDead(B1, A1);

  let turn = A1.length >= B1.length ? 0 : 1;
  let idxA = 0, idxB = 0, guard = 0;

  while (A1.length > 0 && B1.length > 0 && guard++ < 80) {
    const atkSide = turn % 2 === 0 ? A1 : B1;
    const defSide = turn % 2 === 0 ? B1 : A1;
    const isMine = turn % 2 === 0;
    const curIdx = isMine ? (idxA % atkSide.length) : (idxB % atkSide.length);
    const attacker = atkSide[curIdx];
    if (isMine) idxA = curIdx + 1; else idxB = curIdx + 1;
    turn++;
    if (!attacker || attacker.atk <= 0) continue;

    const swings = attacker.windfury ? 2 : 1;
    for (let sw = 0; sw < swings && attacker.hp > 0 && defSide.length > 0; sw++) {
      const taunts = defSide.filter(d => d.taunt);
      const pool = taunts.length > 0 ? taunts : defSide;
      const def = pool[Math.floor(Math.random() * pool.length)];
      const defIdx = defSide.indexOf(def);

      const isCrit = attacker.critical && Math.random() < 0.30;
      const dmgA = isCrit ? Math.max(attacker.atk + 1, Math.round(attacker.atk * 1.5)) : attacker.atk;

      const targets = attacker.cleave
        ? [defSide[defIdx - 1], def, defSide[defIdx + 1]].filter(Boolean)
        : [def];

      for (const t of targets) {
        if (t.divineShield) t.divineShield = false;
        else { t.hp -= dmgA; if (attacker.poisonous && dmgA > 0) t.hp = 0; }
      }

      if (def.atk > 0) {
        if (attacker.divineShield) attacker.divineShield = false;
        else { attacker.hp -= def.atk; if (def.poisonous) attacker.hp = 0; }
      }

      snap(`${isMine ? '🔵' : '🔴'} [${attacker.name}]${isCrit ? ' 💥치명!' : ''}${attacker.cleave ? ' ⚡광역베기' : ''} (${dmgA}) ⚔ [${def.name}]`);
      cleanupDead(A1, B1);
      cleanupDead(B1, A1);
      if (steps.length > 40) break;
    }
  }

  let winner = 'tie';
  let heroDmg = 0;
  if (A1.length > 0 && B1.length === 0) {
    winner = 'player';
    heroDmg = myTier + A1.reduce((s, u) => s + (u.tier || 1), 0);
  } else if (B1.length > 0 && A1.length === 0) {
    winner = 'enemy';
    heroDmg = oppTier + B1.reduce((s, u) => s + (u.tier || 1), 0);
  }
  snap(winner === 'player' ? `👑 라운드 승리! 상대 영웅에게 -${heroDmg} 피해!` : winner === 'enemy' ? `💀 라운드 패배! 내 영웅 -${heroDmg} 피해!` : '🤝 무승부!');
  return { winner, heroDmg, steps };
}

export function bgStartCombatAndResolve(profile) {
  const bg = ensureBgProfile(profile);
  const run = bg.activeRun;
  if (!run || run.status !== 'recruit') return null;

  applyEndOfRecruitEffects(run);
  scaleBotBoards(run);

  const me = run.roster[0];
  me.board = run.board;
  const opp = run.roster.find(r => r.id === run.nextOppId && r.alive) || run.roster.find(r => !r.isPlayer && r.alive);
  if (!opp) {
    return finishBgRun(profile, 1);
  }

  const res = simulateBgCombat(run.board, run.shopTier, run.heroId, opp.board, opp.tier, opp.heroId);
  const applyHeroDmg = (target, dmg) => {
    let rem = dmg;
    if (target.armor > 0) { const abs = Math.min(target.armor, rem); target.armor -= abs; rem -= abs; }
    target.hp = Math.max(0, target.hp - rem);
  };

  if (res.winner === 'player') applyHeroDmg(opp, res.heroDmg);
  else if (res.winner === 'enemy') applyHeroDmg(me, res.heroDmg);

  // Resolve other AI pairs off-screen
  const otherBots = run.roster.filter(r => !r.isPlayer && r.id !== opp.id && r.alive);
  for (let i = 0; i + 1 < otherBots.length; i += 2) {
    const dmg = Math.min(12, 2 + run.round + Math.floor(Math.random() * 4));
    const loser = Math.random() < 0.5 ? otherBots[i] : otherBots[i + 1];
    applyHeroDmg(loser, dmg);
  }

  // Eliminate 0 HP heroes & assign placements
  const aliveBefore = run.roster.filter(r => r.alive).length;
  let deadCount = 0;
  for (const r of run.roster) {
    if (r.alive && r.hp <= 0) {
      r.alive = false;
      r.placement = aliveBefore - deadCount;
      deadCount++;
    }
  }

  run.lastCombat = { oppName: opp.name, oppArt: opp.art, ...res };
  run.status = 'combat';

  const aliveLeft = run.roster.filter(r => r.alive);
  if (!me.alive || aliveLeft.length <= 1) {
    const finalPlace = me.alive ? 1 : (me.placement || aliveLeft.length + 1);
    run.pendingFinishPlace = finalPlace;
  }
  return run.lastCombat;
}

export function bgAdvanceToNextRound(profile) {
  const bg = ensureBgProfile(profile);
  const run = bg.activeRun;
  if (!run) return null;

  if (run.pendingFinishPlace) {
    return finishBgRun(profile, run.pendingFinishPlace);
  }

  run.round += 1;
  run.status = 'recruit';
  run.maxGold = Math.min(10, 2 + run.round);
  run.gold = Math.min(12, run.maxGold + (run.bonusNextGold || 0));
  run.bonusNextGold = 0;
  run.hpUsed = false;
  if (run.shopTier < 6) run.upgradeCost = Math.max(0, run.upgradeCost - 1);

  if (!run.shopFrozen) {
    run.shop = rollShopOffers(run.shopTier, shopCountForTier(run.shopTier));
  }
  run.shopFrozen = false;

  const liveBots = run.roster.filter(r => !r.isPlayer && r.alive);
  const nextOpp = liveBots[Math.floor(Math.random() * liveBots.length)];
  run.nextOppId = nextOpp ? nextOpp.id : null;
  return { status: 'recruit', round: run.round };
}

function finishBgRun(profile, place) {
  const bg = ensureBgProfile(profile);
  const run = bg.activeRun;
  bg.games = (bg.games || 0) + 1;
  if (place <= 4) bg.top4 = (bg.top4 || 0) + 1;
  if (place === 1) bg.wins = (bg.wins || 0) + 1;

  const mmrTable = { 1: 110, 2: 75, 3: 45, 4: 20, 5: -15, 6: -35, 7: -55, 8: -75 };
  const mmrDelta = mmrTable[place] ?? -20;
  bg.mmr = Math.max(1000, (bg.mmr || 4000) + mmrDelta);
  bg.peakMmr = Math.max(bg.peakMmr || 4000, bg.mmr);

  const goldEarned = place === 1 ? 260 : place <= 4 ? 140 : 60;
  const dustEarned = place === 1 ? 150 : place <= 4 ? 70 : 25;
  profile.gold = (profile.gold || 0) + goldEarned;
  profile.dust = (profile.dust || 0) + dustEarned;

  if (run) {
    run.status = 'ended';
    run.finalResult = { place, mmrDelta, newMmr: bg.mmr, goldEarned, dustEarned };
  }
  return run?.finalResult;
}
