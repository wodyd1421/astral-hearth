// ASTRAL HEARTH v8.0.0 — EXPEDITION & FINALE (성계의 대발굴과 피날레)
// 70 New Collectible Cards (11 Classes × 5 = 55 + 15 Neutrals incl. 11 1~3 Mana Legendaries)
// + 12 Uncollectible 4-Tier Excavate Treasures + 2 New Tokens
// Mechanics: Excavate (발굴), Miniaturize (미니미), Finale (피날레), 4 New Secrets, Targeted Battlecries

const A = {
  sargeras: './assets/art/titan_sargeras.jpg',
  eonar: './assets/art/titan_eonar.jpg',
  norg: './assets/art/titan_norgannon.jpg',
  amitus: './assets/art/titan_amitus.jpg',
  khaz: './assets/art/titan_khazgoroth.jpg',
  dh: './assets/art/hero_dh_class.jpg',
  dk: './assets/art/hero_dk_class.jpg',
  voltron: './assets/art/mech_voltron.jpg',
  hydra: './assets/art/col_hydra.jpg',
  behemoth: './assets/art/col_behemoth.jpg',
  helios: './assets/art/raid_helios.jpg',
  lev: './assets/art/raid_leviathan_empress.jpg',
  archon: './assets/art/raid_archon_zero.jpg',
  twGod: './assets/art/card_twilight_god.jpg',
  citadel: './assets/art/loc_citadel.jpg',
  sanctum: './assets/art/loc_sanctum.jpg',
  blackTemple: './assets/art/loc_black_temple.jpg',
  starfall: './assets/art/quest_starfall.jpg',
  fire: './assets/art/card_fireball.jpg',
  dragon: './assets/art/card_dragon.jpg',
  paladin: './assets/art/card_paladin.jpg',
  axe: './assets/art/card_axe.jpg',
  excal: './assets/art/card_excalibur.jpg',
  glaive: './assets/art/card_outcast_glaive.jpg',
  sac: './assets/art/card_human_sacrifice.jpg',
  star: './assets/art/lc_star_symphony.jpg',
  edge: './assets/art/lc_astral_edge.jpg',
  void: './assets/art/lc_void_eclipse.jpg',
  frozen: './assets/art/lc_frozen_oath.jpg',
  astra: './assets/art/char_astra.jpg',
  sera: './assets/art/char_seraphina.jpg',
  kael: './assets/art/char_kael.jpg',
  kagura: './assets/art/char_kagura.jpg',
  lunaria: './assets/art/char_lunaria.jpg',
  ignis: './assets/art/char_ignis.jpg',
  vesper: './assets/art/char_vesper.jpg',
  night: './assets/art/char_nightshade.jpg',
  empress: './assets/art/boss_empress.jpg',
  conductor: './assets/art/boss_conductor.jpg',
  bossArchon: './assets/art/boss_archon.jpg',
  bossLev: './assets/art/boss_leviathan.jpg',
  dkMage: './assets/art/dk_mage.jpg',
  dkPal: './assets/art/dk_paladin.jpg',
  dkWar: './assets/art/dk_warrior.jpg',
  dkRog: './assets/art/dk_rogue.jpg',
  dkHun: './assets/art/dk_hunter.jpg',
  dkPri: './assets/art/dk_priest.jpg',
  dkWlk: './assets/art/dk_warlock.jpg',
  dkDru: './assets/art/dk_druid.jpg',
  dkSha: './assets/art/dk_shaman.jpg',
  dkDh: './assets/art/dk_demonhunter.jpg'
};

const M = (id, name, classId, rarity, cost, atk, hp, art, desc, extra = {}) => ({
  id, name, classId, type: 'minion', rarity, cost, atk, hp,
  art: A[art] || A.star, desc, isExpansion: true, set: 'expedition', ...extra
});
const S = (id, name, classId, rarity, cost, art, desc, effect, extra = {}) => ({
  id, name, classId, type: 'spell', rarity, cost,
  art: A[art] || A.starfall, desc, effect, isExpansion: true, set: 'expedition', ...extra
});
const W = (id, name, classId, rarity, cost, atk, dur, art, desc, extra = {}) => ({
  id, name, classId, type: 'weapon', rarity, cost, atk, dur,
  art: A[art] || A.excal, desc, isExpansion: true, set: 'expedition', ...extra
});

// ==================== TOKENS (2) ====================
export const EXPEDITION_TOKENS = {
  tok_ambush_assassin: {
    id: 'tok_ambush_assassin', name: '그림자 매복자', classId: 'rogue', type: 'minion', rarity: 'free',
    cost: 2, atk: 2, hp: 3, keywords: ['poisonous'], uncollectible: true,
    art: A.night, desc: '<b>독성</b>'
  },
  tok_spark_bot: {
    id: 'tok_spark_bot', name: '미니 스파크봇', classId: 'neutral', type: 'minion', rarity: 'free',
    cost: 1, atk: 1, hp: 1, tribe: 'mech', keywords: ['rush'], uncollectible: true,
    art: A.voltron, desc: '기계. <b>속공</b>'
  }
};

// ==================== EXCAVATE TREASURES (12 Uncollectible: 4 Tiers × 3) ====================
export const EXPEDITION_TREASURES = {
  // Tier 1 (1-Cost Common)
  tre_t1_ore: {
    id: 'tre_t1_ore', name: '아제라이트 광석', classId: 'neutral', type: 'spell', rarity: 'common',
    cost: 1, uncollectible: true, isTreasure: true, excavateTier: 1,
    art: A.sanctum, desc: '<b>발굴 1단계 보물.</b> 방어도를 +4 얻고 카드를 1장 뽑습니다.',
    effect: { type: 'armor_draw', armor: 4, draw: 1 }
  },
  tre_t1_spark: {
    id: 'tre_t1_spark', name: '수정 불꽃', classId: 'neutral', type: 'spell', rarity: 'common',
    cost: 1, uncollectible: true, isTreasure: true, excavateTier: 1,
    needsTarget: true, targetFilter: 'any',
    art: A.fire, desc: '<b>발굴 1단계 보물.</b> 대상에게 피해를 $3 줍니다.',
    effect: { type: 'damage', amount: 3 }
  },
  tre_t1_kobold: {
    id: 'tre_t1_kobold', name: '코볼트 광부', classId: 'neutral', type: 'minion', rarity: 'common',
    cost: 1, atk: 2, hp: 2, uncollectible: true, isTreasure: true, excavateTier: 1,
    keywords: ['rush', 'taunt'],
    art: A.kael, desc: '<b>발굴 1단계 보물.</b> <b>속공</b>, <b>도발</b>'
  },

  // Tier 2 (2-Cost Rare)
  tre_t2_amber: {
    id: 'tre_t2_amber', name: '태양빛 호박석', classId: 'neutral', type: 'spell', rarity: 'rare',
    cost: 2, uncollectible: true, isTreasure: true, excavateTier: 2,
    needsTarget: true, targetFilter: 'friendly_minion',
    art: A.paladin, desc: '<b>발굴 2단계 보물.</b> 아군 하수인에게 +3/+3과 <b>천상의 보호막</b>을 부여합니다.',
    effect: { type: 'buff_shield', atk: 3, hp: 3 }
  },
  tre_t2_bomb: {
    id: 'tre_t2_bomb', name: '지진 폭약', classId: 'neutral', type: 'spell', rarity: 'rare',
    cost: 2, uncollectible: true, isTreasure: true, excavateTier: 2,
    art: A.fire, desc: '<b>발굴 2단계 보물.</b> 모든 적 하수인에게 피해를 $3 줍니다.',
    effect: { type: 'aoe_enemies', amount: 3 }
  },
  tre_t2_drill: {
    id: 'tre_t2_drill', name: '아제라이트 드릴', classId: 'neutral', type: 'weapon', rarity: 'rare',
    cost: 2, atk: 3, dur: 2, uncollectible: true, isTreasure: true, excavateTier: 2,
    onAttackArmor: 2,
    art: A.axe, desc: '<b>발굴 2단계 보물.</b> 내 영웅이 공격할 때마다 방어도를 +2 얻습니다.'
  },

  // Tier 3 (3-Cost Epic)
  tre_t3_pickaxe: {
    id: 'tre_t3_pickaxe', name: '별빛 곡괭이', classId: 'neutral', type: 'weapon', rarity: 'epic',
    cost: 3, atk: 4, dur: 2, uncollectible: true, isTreasure: true, excavateTier: 3,
    keywords: ['critical'], bleed: 2,
    art: A.edge, desc: '<b>발굴 3단계 보물.</b> <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>'
  },
  tre_t3_golem: {
    id: 'tre_t3_golem', name: '수정 수호 골렘', classId: 'neutral', type: 'minion', rarity: 'epic',
    cost: 3, atk: 4, hp: 5, uncollectible: true, isTreasure: true, excavateTier: 3,
    keywords: ['taunt', 'reborn'],
    art: A.amitus, desc: '<b>발굴 3단계 보물.</b> <b>도발</b>, <b>환생</b>'
  },
  tre_t3_chest: {
    id: 'tre_t3_chest', name: '고대 보물 상자', classId: 'neutral', type: 'spell', rarity: 'epic',
    cost: 3, uncollectible: true, isTreasure: true, excavateTier: 3,
    art: A.star, desc: '<b>발굴 3단계 보물.</b> 카드를 2장 뽑고, 뽑은 카드의 비용을 (1) 줄입니다.',
    effect: { type: 'draw_discount', amount: 2, discount: 1 }
  },

  // Tier 4 (4-Cost Legendary)
  tre_t4_chalice: {
    id: 'tre_t4_chalice', name: '아제라이트 성배수호자', classId: 'neutral', type: 'minion', rarity: 'legendary',
    cost: 4, atk: 6, hp: 6, uncollectible: true, isTreasure: true, excavateTier: 4,
    keywords: ['taunt', 'lifesteal', 'critical'],
    art: A.eonar, desc: '<b>발굴 4단계 전설!</b> <b>도발</b>, <b>생명력 흡수</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 다른 모든 아군 하수인 +2/+2 & 내 영웅 생명력 6 회복!',
    battlecry: { type: 'buff_all_and_heal', atk: 2, hp: 2, heal: 6 }
  },
  tre_t4_dragon: {
    id: 'tre_t4_dragon', name: '아제라이트 비룡', classId: 'neutral', type: 'minion', rarity: 'legendary',
    cost: 4, atk: 6, hp: 6, tribe: 'dragon', uncollectible: true, isTreasure: true, excavateTier: 4,
    keywords: ['charge'],
    art: A.dragon, desc: '<b>발굴 4단계 전설!</b> 용족. <b>돌진</b>. <b>함성:</b> 모든 적 하수인에게 피해 4 & 카드 2장 드로우!',
    battlecry: { type: 'aoe_and_draw', dmg: 4, draw: 2 }
  },
  tre_t4_heart: {
    id: 'tre_t4_heart', name: '아제라이트의 심장', classId: 'neutral', type: 'spell', rarity: 'legendary',
    cost: 4, uncollectible: true, isTreasure: true, excavateTier: 4,
    bleed: 3,
    art: A.starfall, desc: '<b>발굴 4단계 전설!</b> <b class="kw-bleed">출혈 3</b>. 적 영웅에게 <b>방어 관통 피해 $8</b> & 방어도 +8!',
    effect: { type: 'piercing_and_armor', amount: 8, armor: 8 }
  }
};

// ==================== 70 COLLECTIBLE EXPANSION CARDS ====================
const LIST = [
  // -------------------- 1. MAGE (5) --------------------
  S('m_explosive_runes', '폭발 룬', 'mage', 'rare', 3, 'fire',
    '<b>비밀:</b> 상대가 하수인을 낸 후 그 하수인에게 피해를 5 주고, 초과 피해는 적 영웅에게 줍니다.',
    { type: 'secret', secretId: 'explosive_runes' }),
  M('exp_m2', '비전 탐사원', 'mage', 'common', 2, 2, 2, 'astra',
    '<b>함성:</b> ⛏️ <b>발굴</b>을 1회 진행합니다.',
    { excavate: true, battlecry: { type: 'excavate' } }),
  M('exp_m3', '별빛 태엽 마도학자', 'mage', 'epic', 3, 2, 3, 'norg',
    '<b>주문 공격력 +1</b>, 🧩 <b>미니미</b>.',
    { spellDamage: 1, miniaturize: true }),
  S('exp_m4', '별무리 협주곡', 'mage', 'rare', 4, 'star',
    '대상에게 피해를 $4 줍니다. 🎵 <b>피날레:</b> 카드를 2장 뽑습니다.',
    { type: 'damage', amount: 4 },
    { needsTarget: true, targetFilter: 'any', finale: { draw: 2 } }),
  M('exp_m5', '대마도사 이그니스 피날레', 'mage', 'legendary', 5, 4, 5, 'ignis',
    '<b class="kw-crit">치명</b>. <b>함성:</b> 대상에게 피해 4. 🎵 <b>피날레:</b> 모든 적 하수인에게 피해 2!',
    { keywords: ['critical'], needsTarget: true, targetFilter: 'any', battlecry: { type: 'target_dmg', amount: 4 }, finale: { aoe: 2 } }),

  // -------------------- 2. PALADIN (5) --------------------
  S('p_reckoning', '심판의 성서', 'paladin', 'common', 1, 'paladin',
    '<b>비밀:</b> 공격력이 2 이상인 적 하수인이 공격할 때, 그 하수인의 공격력을 1로 변경합니다.',
    { type: 'secret', secretId: 'reckoning_humility' }),
  M('exp_p2', '태양광 성전사', 'paladin', 'common', 2, 2, 2, 'sera',
    '<b>천상의 보호막</b>. <b>함성:</b> 아군 하수인에게 +1/+2와 <b>천상의 보호막</b>을 부여합니다.',
    { keywords: ['divineShield'], needsTarget: true, targetFilter: 'friendly_minion', battlecry: { type: 'target_buff', atk: 1, hp: 2, shield: true } }),
  M('exp_p3', '미니 성광 방패병', 'paladin', 'rare', 3, 3, 3, 'amitus',
    '<b>도발</b>, 🧩 <b>미니미</b>. 🎵 <b>피날레:</b> 다른 모든 아군 하수인에게 +1/+1!',
    { keywords: ['taunt'], miniaturize: true, finale: { buffAll: { atk: 1, hp: 1 } } }),
  W('exp_p4', '성빛 미니 성검', 'paladin', 'epic', 4, 3, 2, 'excal',
    '<b>생명력 흡수</b>, 🧩 <b>미니미</b>.',
    { keywords: ['lifesteal'], miniaturize: true }),
  M('exp_p5', '대성당 지휘관 세라피나 Ω', 'paladin', 'legendary', 6, 5, 6, 'dkPal',
    '<b>도발</b>, <b>천상의 보호막</b>. 🎵 <b>피날레:</b> 내 영웅 생명력 6 회복 & 1/1 신병 소환!',
    { keywords: ['taunt', 'divineShield'], finale: { healHero: 6, summonToken: 'tok_recruit' } }),

  // -------------------- 3. WARRIOR (5) --------------------
  S('exp_w1', '깊은 광맥 채굴', 'warrior', 'common', 2, 'khaz',
    '방어도를 +4 얻고 ⛏️ <b>발굴</b>을 1회 진행합니다.',
    { type: 'excavate', armor: 4 },
    { excavate: true }),
  M('exp_w2', '황금 트롬본 수호병', 'warrior', 'common', 3, 3, 4, 'kael',
    '<b>도발</b>. 🎵 <b>피날레:</b> 방어도를 +6 얻습니다.',
    { keywords: ['taunt'], finale: { gainArmor: 6 } }),
  W('exp_w3', '태엽 피의 도끼', 'warrior', 'rare', 4, 4, 3, 'axe',
    '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>, 🧩 <b>미니미</b>.',
    { keywords: ['critical'], bleed: 2, miniaturize: true }),
  M('exp_w4', '아제라이트 광전사', 'warrior', 'epic', 5, 5, 5, 'dkWar',
    '<b>속공</b>. <b>함성:</b> ⛏️ <b>발굴</b>! 🎵 <b>피날레:</b> +2/+2!',
    { keywords: ['rush'], excavate: true, battlecry: { type: 'excavate' }, finale: { buffSelf: { atk: 2, hp: 2 } } }),
  M('exp_w5', '강철 교향곡 대군주 카엘 Ω', 'warrior', 'legendary', 6, 5, 7, 'helios',
    '<b>도발</b>, <b>반사</b>. <b>함성:</b> 적 하수인에게 피해 4. 🎵 <b>피날레:</b> 방어도 +8!',
    { keywords: ['taunt', 'reflect'], needsTarget: true, targetFilter: 'enemy_minion', battlecry: { type: 'target_dmg', amount: 4 }, finale: { gainArmor: 8 } }),

  // -------------------- 4. ROGUE (5) --------------------
  S('r_ambush', '그림자 매복', 'rogue', 'rare', 2, 'night',
    '<b>비밀:</b> 상대가 하수인을 낸 후 2/3 <b>독성</b> 그림자 매복자를 소환합니다.',
    { type: 'secret', secretId: 'ambush' }),
  S('r_cheat_death', '구사일생', 'rogue', 'epic', 2, 'dkRog',
    '<b>비밀:</b> 상대 턴에 내 하수인이 죽으면 비용이 (2) 감소한 상태로 내 손으로 되돌립니다.',
    { type: 'secret', secretId: 'cheat_death' }),
  M('exp_r3', '땅굴 약탈자', 'rogue', 'common', 2, 2, 2, 'vesper',
    '<b>함성:</b> ⛏️ <b>발굴</b>을 1회 진행합니다.',
    { excavate: true, battlecry: { type: 'excavate' } }),
  M('exp_r4', '모형 암살자', 'rogue', 'rare', 3, 3, 2, 'kagura',
    '<b>은신</b>, <b class="kw-bleed">출혈 1</b>, 🧩 <b>미니미</b>.',
    { keywords: ['stealth'], bleed: 1, miniaturize: true }),
  M('exp_r5', '암흑 협주자 카구라 Ω', 'rogue', 'legendary', 4, 4, 3, 'void',
    '<b>속공</b>, <b class="kw-crit">치명</b>. 🎵 <b>피날레:</b> 적 영웅에게 피해 4 & 카드 1장 드로우!',
    { keywords: ['rush', 'critical'], finale: { dmgEnemyHero: 4, draw: 1 } }),

  // -------------------- 5. HUNTER (5) --------------------
  M('exp_h1', '초원 뿔피리 늑대', 'hunter', 'common', 1, 2, 1, 'dkHun',
    '야수. <b>속공</b>. 🎵 <b>피날레:</b> 적 영웅에게 피해 2!',
    { tribe: 'beast', keywords: ['rush'], finale: { dmgEnemyHero: 2 } }),
  S('exp_h2', '야생 협주 사격', 'hunter', 'common', 2, 'edge',
    '<b class="kw-crit">치명</b>. 대상에게 피해 $3. 🎵 <b>피날레:</b> 1/1 돌진 사냥개 소환!',
    { type: 'damage', amount: 3 },
    { needsTarget: true, targetFilter: 'any', keywords: ['critical'], finale: { summonToken: 'tok_hound' } }),
  M('exp_h3', '태엽 사냥매', 'hunter', 'rare', 3, 3, 3, 'voltron',
    '야수. <b>속공</b>, 🧩 <b>미니미</b>.',
    { tribe: 'beast', keywords: ['rush'], miniaturize: true }),
  M('exp_h4', '밀림 조련사 렉스', 'hunter', 'epic', 4, 4, 4, 'hydra',
    '야수. <b>함성:</b> 아군 하수인에게 +2/+2를 부여합니다.',
    { tribe: 'beast', needsTarget: true, targetFilter: 'friendly_minion', battlecry: { type: 'target_buff', atk: 2, hp: 2 } }),
  M('exp_h5', '광야의 군주 킹 크러쉬 Ω', 'hunter', 'legendary', 5, 5, 4, 'behemoth',
    '야수. <b>돌진</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 🎵 <b>피날레:</b> 적 영웅에게 피해 4!',
    { tribe: 'beast', keywords: ['charge', 'critical'], bleed: 2, finale: { dmgEnemyHero: 4 } }),

  // -------------------- 6. PRIEST (5) --------------------
  M('exp_pr1', '성가의 수녀', 'priest', 'common', 1, 1, 3, 'lunaria',
    '<b>생명력 흡수</b>. <b>함성:</b> 대상의 생명력을 3 회복합니다.',
    { keywords: ['lifesteal'], needsTarget: true, targetFilter: 'any', battlecry: { type: 'target_heal', amount: 3 } }),
  S('exp_pr2', '치유의 서곡', 'priest', 'common', 2, 'sanctum',
    '아군 하수인에게 +1/+3을 부여합니다. 🎵 <b>피날레:</b> 내 영웅 생명력 4 회복!',
    { type: 'buff', atk: 1, hp: 3 },
    { needsTarget: true, targetFilter: 'friendly_minion', finale: { healHero: 4 } }),
  M('exp_pr3', '미니 성광 천사', 'priest', 'rare', 3, 3, 3, 'amitus',
    '<b>환생</b>, 🧩 <b>미니미</b>.',
    { keywords: ['reborn'], miniaturize: true }),
  M('exp_pr4', '고대 사원의 침묵사', 'priest', 'epic', 4, 3, 5, 'dkPri',
    '<b>도발</b>. <b>함성:</b> 적 하수인 하나를 <b>침묵</b>시킵니다.',
    { keywords: ['taunt'], needsTarget: true, targetFilter: 'enemy_minion', battlecry: { type: 'target_silence' } }),
  M('exp_pr5', '빛의 하모니 루나리아 Ω', 'priest', 'legendary', 5, 4, 6, 'conductor',
    '<b>도발</b>, <b>생명력 흡수</b>. 🎵 <b>피날레:</b> 영웅 6 회복 & 다른 아군 전체 +1/+2!',
    { keywords: ['taunt', 'lifesteal'], finale: { healHero: 6, buffAll: { atk: 1, hp: 2 } } }),

  // -------------------- 7. WARLOCK (5) --------------------
  S('exp_wl1', '영혼 광맥 착취', 'warlock', 'common', 2, 'void',
    '대상에게 <b>생명력 흡수</b> 피해 $2. 🎵 <b>피날레:</b> ⛏️ <b>발굴</b>!',
    { type: 'damage_lifesteal', amount: 2 },
    { needsTarget: true, targetFilter: 'any', excavate: true, finale: { excavate: true } }),
  M('exp_wl2', '심연의 광부 임프', 'warlock', 'common', 3, 3, 4, 'sargeras',
    '악마. <b>함성:</b> ⛏️ <b>발굴</b>을 1회 진행합니다.',
    { tribe: 'demon', excavate: true, battlecry: { type: 'excavate' } }),
  M('exp_wl3', '꼬마 흡혈 공허마귀', 'warlock', 'rare', 3, 3, 3, 'dkWlk',
    '악마. <b>생명력 흡수</b>, 🧩 <b>미니미</b>.',
    { tribe: 'demon', keywords: ['lifesteal'], miniaturize: true }),
  M('exp_wl4', '불협화음 지옥수호병', 'warlock', 'epic', 4, 4, 5, 'sac',
    '악마. <b>도발</b>. 🎵 <b>피날레:</b> 모든 적 하수인에게 피해 2 & 내 영웅 4 회복!',
    { tribe: 'demon', keywords: ['taunt'], finale: { aoe: 2, healHero: 4 } }),
  M('exp_wl5', '지하 대군주 살게라스 Ω', 'warlock', 'legendary', 6, 5, 6, 'twGod',
    '악마. <b>생명력 흡수</b>, <b>반사</b>. <b>함성:</b> ⛏️ <b>발굴</b>! 🎵 <b>피날레:</b> 적 영웅 피해 5!',
    { tribe: 'demon', keywords: ['lifesteal', 'reflect'], excavate: true, battlecry: { type: 'excavate' }, finale: { dmgEnemyHero: 5 } }),

  // -------------------- 8. DRUID (5) --------------------
  S('exp_d1', '숲의 아리아', 'druid', 'common', 1, 'eonar',
    '방어도를 +4 얻습니다. 🎵 <b>피날레:</b> 카드를 1장 뽑습니다.',
    { type: 'heal_and_armor', armor: 4 },
    { finale: { draw: 1 } }),
  M('exp_d2', '별빛 숲 정원사', 'druid', 'common', 2, 2, 3, 'dkDru',
    '<b>함성:</b> 아군 하수인에게 +1/+2를 부여합니다.',
    { needsTarget: true, targetFilter: 'friendly_minion', battlecry: { type: 'target_buff', atk: 1, hp: 2 } }),
  M('exp_d3', '미니 나무정령', 'druid', 'rare', 4, 3, 5, 'eonar',
    '<b>도발</b>, 🧩 <b>미니미</b>. 🎵 <b>피날레:</b> 방어도 +5!',
    { keywords: ['taunt'], miniaturize: true, finale: { gainArmor: 5 } }),
  S('exp_d4', '자연의 교향곡', 'druid', 'epic', 4, 'sanctum',
    '빈 마나 수정 +1 (10 초과 가능!) & 방어도 +4. 🎵 <b>피날레:</b> 카드를 2장 뽑습니다!',
    { type: 'ramp_and_armor', mana: 1, armor: 4 },
    { finale: { draw: 2 } }),
  M('exp_d5', '세계수 피날레 수호자 Ω', 'druid', 'legendary', 7, 6, 8, 'eonar',
    '<b>도발</b>, <b>환생</b>. 🎵 <b>피날레:</b> 다른 아군 +2/+2 & 방어도 +6!',
    { keywords: ['taunt', 'reborn'], finale: { buffAll: { atk: 2, hp: 2 }, gainArmor: 6 } }),

  // -------------------- 9. SHAMAN (5) --------------------
  S('exp_s1', '재즈 번개 화살', 'shaman', 'common', 2, 'lev',
    '대상에게 피해를 $3 줍니다. 🎵 <b>피날레:</b> 1/1 속공 스파크봇 소환!',
    { type: 'damage', amount: 3 },
    { needsTarget: true, targetFilter: 'any', finale: { summonToken: 'tok_spark_bot' } }),
  M('exp_s2', '서리 동굴 정령', 'shaman', 'common', 2, 2, 3, 'frozen',
    '정령. <b>함성:</b> 적 대상에게 피해 1 & <b>빙결</b>시킵니다.',
    { tribe: 'elemental', needsTarget: true, targetFilter: 'enemy_any', battlecry: { type: 'target_freeze', amount: 1 } }),
  M('exp_s3', '미니 폭풍 정령', 'shaman', 'rare', 3, 2, 4, 'bossLev',
    '정령. <b>질풍</b>, 🧩 <b>미니미</b>.',
    { tribe: 'elemental', keywords: ['windfury'], miniaturize: true }),
  W('exp_s4', '천둥의 지휘봉', 'shaman', 'epic', 4, 3, 3, 'dkSha',
    '<b>질풍</b>. 🎵 <b>피날레:</b> 모든 적 하수인에게 피해 2!',
    { keywords: ['windfury'], finale: { aoe: 2 } }),
  M('exp_s5', '폭풍 오케스트라 군주 Ω', 'shaman', 'legendary', 6, 5, 6, 'lev',
    '정령. <b>도발</b>, <b>질풍</b>, 🧩 <b>미니미</b>. 🎵 <b>피날레:</b> 적 하수인 전체 피해 3 & 1드로우!',
    { tribe: 'elemental', keywords: ['taunt', 'windfury'], miniaturize: true, finale: { aoe: 3, draw: 1 } }),

  // -------------------- 10. DEATH KNIGHT (5) --------------------
  M('exp_dk1', '얼음왕관 광부 구울', 'deathknight', 'common', 2, 2, 2, 'dk',
    '언데드. <b>환생</b>. <b>함성:</b> ⛏️ <b>발굴</b>을 1회 진행합니다.',
    { tribe: 'undead', keywords: ['reborn'], excavate: true, battlecry: { type: 'excavate' } }),
  S('exp_dk2', '혈룬 광맥 베기', 'deathknight', 'common', 2, 'citadel',
    '<b class="kw-bleed">출혈 2</b>. 적 대상에게 피해 $2. 🎵 <b>피날레:</b> ⛏️ <b>발굴</b>!',
    { type: 'damage', amount: 2 },
    { needsTarget: true, targetFilter: 'enemy_any', bleed: 2, excavate: true, finale: { excavate: true } }),
  M('exp_dk3', '미니 서리 기사', 'deathknight', 'rare', 3, 3, 3, 'frozen',
    '언데드. <b>속공</b>, <b>환생</b>, 🧩 <b>미니미</b>.',
    { tribe: 'undead', keywords: ['rush', 'reborn'], miniaturize: true }),
  M('exp_dk4', '빙결 룬 집행자', 'deathknight', 'epic', 4, 4, 4, 'citadel',
    '언데드. <b>함성:</b> 적 대상에게 피해 2 & <b>빙결</b>! 🎵 <b>피날레:</b> 2/2 언데드 기사 소환!',
    { tribe: 'undead', needsTarget: true, targetFilter: 'enemy_any', battlecry: { type: 'target_freeze', amount: 2 }, finale: { summonToken: 'tok_dk_risen_knight' } }),
  M('exp_dk5', '죽음의 오페라 군주 아서스 Ω', 'deathknight', 'legendary', 5, 5, 5, 'dk',
    '언데드. <b>생명력 흡수</b>, <b>환생</b>. <b>함성:</b> ⛏️ <b>발굴</b>! 🎵 <b>피날레:</b> 적 영웅 피해 4 & 영웅 4 회복!',
    { tribe: 'undead', keywords: ['lifesteal', 'reborn'], excavate: true, battlecry: { type: 'excavate' }, finale: { dmgEnemyHero: 4, healHero: 4 } }),

  // -------------------- 11. DEMON HUNTER (5) --------------------
  M('exp_dh1', '지옥불 악단 악마', 'demonhunter', 'common', 1, 2, 1, 'dh',
    '악마. <b>속공</b>. 🎵 <b>피날레:</b> +2/+1을 얻습니다!',
    { tribe: 'demon', keywords: ['rush'], finale: { buffSelf: { atk: 2, hp: 1 } } }),
  S('exp_dh2', '쌍검 앵콜 베기', 'demonhunter', 'common', 2, 'glaive',
    '<b class="kw-crit">치명</b>. 이번 턴 영웅 공격력 +2 & 1드로우! 🎵 <b>피날레:</b> 적 영웅에게 피해 3!',
    { type: 'dh_strike_draw', atk: 2, draw: 1 },
    { keywords: ['critical'], finale: { dmgEnemyHero: 3 } }),
  W('exp_dh3', '미니 아지노스 쌍날검', 'demonhunter', 'rare', 3, 3, 2, 'glaive',
    '<b>생명력 흡수</b>, 🧩 <b>미니미</b>.',
    { keywords: ['lifesteal'], miniaturize: true }),
  M('exp_dh4', '검은 사원 저격수', 'demonhunter', 'epic', 4, 4, 3, 'blackTemple',
    '<b>속공</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 적 대상에게 피해 2!',
    { keywords: ['rush', 'critical'], needsTarget: true, targetFilter: 'enemy_any', battlecry: { type: 'target_dmg', amount: 2 } }),
  M('exp_dh5', '지옥불 피날레 일리단 Ω', 'demonhunter', 'legendary', 5, 5, 4, 'dkDh',
    '악마. <b>돌진</b>, <b>생명력 흡수</b>, <b>추방자:</b> 비용 (1) 감소. 🎵 <b>피날레:</b> 적 영웅 피해 4 & 1드로우!',
    { tribe: 'demon', keywords: ['charge', 'lifesteal'], outcast: { costReduce: 1 }, finale: { dmgEnemyHero: 4, draw: 1 } }),

  // -------------------- 12. NEUTRAL (15: 4 Core + 11 New 1~3 Mana Legendaries!) --------------------
  M('exp_n01', '코볼트 탐사꾼', 'neutral', 'common', 2, 2, 2, 'kael',
    '<b>함성:</b> ⛏️ <b>발굴</b>을 1회 진행합니다.',
    { excavate: true, battlecry: { type: 'excavate' } }),
  M('exp_n02', '태엽 장난감 로봇', 'neutral', 'common', 3, 3, 3, 'voltron',
    '기계. 🧩 <b>미니미</b>.',
    { tribe: 'mech', miniaturize: true }),
  M('exp_n03', '지하 광산 감시자', 'neutral', 'rare', 4, 3, 5, 'bossArchon',
    '<b>도발</b>. <b>함성:</b> ⛏️ <b>발굴</b>을 1회 진행합니다.',
    { keywords: ['taunt'], excavate: true, battlecry: { type: 'excavate' } }),
  M('exp_n04', '미니 요새 수호봇', 'neutral', 'epic', 5, 4, 5, 'voltron',
    '기계. <b>도발</b>, <b>천상의 보호막</b>, 🧩 <b>미니미</b>. 🎵 <b>피날레:</b> 1/1 속공 스파크봇 소환!',
    { tribe: 'mech', keywords: ['taunt', 'divineShield'], miniaturize: true, finale: { summonToken: 'tok_spark_bot' } }),

  // 11 Brand-New 1~3 Mana Legendaries
  M('exp_nl01', '탐험대장 브란 미니', 'neutral', 'legendary', 1, 1, 2, 'star',
    '🧩 <b>미니미</b>. <b>함성:</b> ⛏️ <b>발굴</b>을 1회 진행합니다!',
    { miniaturize: true, excavate: true, battlecry: { type: 'excavate' } }),
  M('exp_nl02', '아제라이트 요정 피피', 'neutral', 'legendary', 1, 1, 3, 'astra',
    '<b>천상의 보호막</b>. 🎵 <b>피날레:</b> 방어도 +3 & 카드 1장 드로우!',
    { keywords: ['divineShield'], finale: { draw: 1, gainArmor: 3 } }),
  M('exp_nl03', '수정 지휘관 리노 미니', 'neutral', 'legendary', 2, 2, 2, 'khaz',
    '<b>속공</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 적 대상에게 피해 2!',
    { keywords: ['rush', 'critical'], needsTarget: true, targetFilter: 'enemy_any', battlecry: { type: 'target_dmg', amount: 2 } }),
  M('exp_nl04', '황혼의 마에스트로 카야', 'neutral', 'legendary', 2, 2, 3, 'twGod',
    '<b>주문 공격력 +1</b>, 🧩 <b>미니미</b>. 🎵 <b>피날레:</b> 적 영웅에게 피해 3!',
    { spellDamage: 1, miniaturize: true, finale: { dmgEnemyHero: 3 } }),
  M('exp_nl05', '태엽 엔지니어 지글스', 'neutral', 'legendary', 2, 2, 3, 'voltron',
    '기계. <b>🧲 합체</b>, 🧩 <b>미니미</b>.',
    { tribe: 'mech', magnetic: true, miniaturize: true }),
  M('exp_nl06', '침묵의 감시자 녹스', 'neutral', 'legendary', 2, 2, 3, 'night',
    '<b>은신</b>. <b>함성:</b> 적 하수인 하나를 <b>침묵</b>시킵니다!',
    { keywords: ['stealth'], needsTarget: true, targetFilter: 'enemy_minion', battlecry: { type: 'target_silence' } }),
  M('exp_nl07', '성광의 치유사 세라', 'neutral', 'legendary', 2, 2, 3, 'lunaria',
    '<b>생명력 흡수</b>. <b>함성:</b> 대상 생명력 4 회복! 🎵 <b>피날레:</b> 영웅 3 회복!',
    { keywords: ['lifesteal'], needsTarget: true, targetFilter: 'any', battlecry: { type: 'target_heal', amount: 4 }, finale: { healHero: 3 } }),
  M('exp_nl08', '별빛 서리정령 플루리', 'neutral', 'legendary', 3, 2, 4, 'empress',
    '정령. <b>도발</b>. <b>함성:</b> 적 대상에게 피해 2 & <b>빙결</b>!',
    { tribe: 'elemental', keywords: ['taunt'], needsTarget: true, targetFilter: 'enemy_any', battlecry: { type: 'target_freeze', amount: 2 } }),
  M('exp_nl09', '심연의 굴착가 핀리', 'neutral', 'legendary', 3, 3, 3, 'archon',
    '<b>속공</b>. <b>함성:</b> ⛏️ <b>발굴</b>! 🎵 <b>피날레:</b> ⛏️ 추가 <b>발굴</b>!',
    { keywords: ['rush'], excavate: true, battlecry: { type: 'excavate' }, finale: { excavate: true } }),
  M('exp_nl10', '황금 성가대 지휘자 모짜', 'neutral', 'legendary', 3, 3, 4, 'conductor',
    '<b>반사</b>. <b>함성:</b> 아군 하수인에게 +2/+2! 🎵 <b>피날레:</b> 다른 모든 아군 +1/+1!',
    { keywords: ['reflect'], needsTarget: true, targetFilter: 'friendly_minion', battlecry: { type: 'target_buff', atk: 2, hp: 2 }, finale: { buffAll: { atk: 1, hp: 1 } } }),
  W('exp_nl11', '미니 단검 장인 조라', 'neutral', 'legendary', 3, 3, 2, 'kagura',
    '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 1</b>, 🧩 <b>미니미</b>. 🎵 <b>피날레:</b> 방어도 +4!',
    { keywords: ['critical'], bleed: 1, miniaturize: true, finale: { gainArmor: 4 } })
];

export const EXPEDITION_EXPANSION_70 = Object.fromEntries(LIST.map(c => [c.id, c]));
