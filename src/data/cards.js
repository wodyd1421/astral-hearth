// ASTRAL HEARTH — 9 Playable Classes, 458 Collectible Hearthstone-Mechanics Cards & Custom Card Forge
import { EXPANSION_CLASSES, EXPANSION_TOKENS, EXPANSION_CARDS, EXPANSION_DEFAULT_DECKS } from './expansionCards.js';
import { MEGA_TOKENS, MEGA_EXPANSION_CARDS } from './megaExpansion300.js';
import { HERO_CARD_TOKENS, HERO_CARDS } from './heroCards.js';
import { DEATHKNIGHT_CLASS, SEASON1_TOKENS, SEASON1_CARDS, SEASON1_DEFAULT_DECKS, SEASON1_RETROFIT } from './season1Cards.js';
import { TWILIGHT_EXPANSION_60 } from './twilightExpansion60.js';
import { LOW_COST_LEGENDARIES_30 } from './lowCostLegendaries30.js';
import { LOW_COST_LEGENDARIES_WAVE2 } from './lowCostLegendariesWave2.js';
import { DEMONHUNTER_CLASS, DEMONHUNTER_TOKENS, DEMONHUNTER_CARDS, DEMONHUNTER_DEFAULT_DECK } from './demonHunterCards.js';
import { TITAN_CARDS } from './titanCards.js';
import { MECHANICS_V7_CARDS, MECHANICS_V7_TRIBE_RETROFIT } from './mechanicsV7Cards.js';
import { TITAN_WAR_EXPANSION_80 } from './titanWarExpansion80.js';
import { EXPEDITION_TOKENS, EXPEDITION_TREASURES, EXPEDITION_EXPANSION_70 } from './expeditionExpansion70.js';
import { GREAT_DARK_TOKENS, GREAT_DARK_EXPANSION_70 } from './greatDarkExpansion70.js';
import { COSMOS300_BATCH_A } from './cosmos300_batchA.js';
import { COSMOS300_BATCH_B } from './cosmos300_batchB.js';
import { COSMOS300_BATCH_C } from './cosmos300_batchC.js';
import { COSMOS300_BATCH_D } from './cosmos300_batchD.js';
import { GRIMOIRE_SPELLS_100 } from './grimoireSpells100.js';
import { SHADOWS_SECRETS_60 } from './shadowsSecrets60.js';
import { PANTHEON_1000 } from './pantheon1000.js';
import { ETERNITY_1000 } from './eternity1000.js';
import { MYTHIC_100 } from './mythic100.js';
import { CATACLYSM_60 } from './cataclysm60.js';

export const CLASSES = {
  mage: {
    id: 'mage',
    name: '마법사',
    heroName: '대마법사 아스트라',
    title: '별빛의 비전술사',
    color: '#3eb8ff',
    portrait: './assets/art/char_astra.jpg',
    heroPower: {
      id: 'hp_fireblast',
      name: '화염 작렬',
      cost: 2,
      needsTarget: true,
      targetFilter: 'any',
      desc: '대상에게 피해를 1 줍니다.',
      effect: { type: 'damage', amount: 1 }
    }
  },
  paladin: {
    id: 'paladin',
    name: '성기사',
    heroName: '수호기사 세라피나',
    title: '서리 성채의 성기사',
    color: '#f5c542',
    portrait: './assets/art/char_seraphina.jpg',
    heroPower: {
      id: 'hp_reinforce',
      name: '성기사단 소집',
      cost: 2,
      needsTarget: false,
      desc: '1/1 은빛 성기사 신병을 소환합니다.',
      effect: { type: 'summon', tokenId: 'tok_recruit' }
    }
  },
  warrior: {
    id: 'warrior',
    name: '전사',
    heroName: '대군주 카엘',
    title: '파멸의 강철 전사',
    color: '#d9483b',
    portrait: './assets/art/char_kael.jpg',
    heroPower: {
      id: 'hp_armorup',
      name: '방어도 강화',
      cost: 2,
      needsTarget: false,
      desc: '방어도를 +2 얻습니다.',
      effect: { type: 'armor', amount: 2 }
    }
  },
  rogue: {
    id: 'rogue',
    name: '도적',
    heroName: '그림자 암살자 녹스',
    title: '차원의 칼날',
    color: '#a864ff',
    portrait: './assets/art/char_nightshade.jpg',
    heroPower: {
      id: 'hp_dagger',
      name: '단검의 대가',
      cost: 2,
      needsTarget: false,
      desc: '1/2 차원 단검을 장착합니다.',
      effect: { type: 'weapon', name: '차원 단검', atk: 1, dur: 2, art: './assets/art/lc_void_eclipse.jpg' }
    }
  },
  boss_lich: {
    id: 'boss_lich',
    name: '리치 보스',
    heroName: '리치 군주 아콘',
    title: '종말의 여관 지배자',
    color: '#ff426b',
    portrait: './assets/art/boss_archon.jpg',
    isBossOnly: true,
    heroPower: {
      id: 'hp_soul_reap',
      name: '영혼 수확',
      cost: 2,
      needsTarget: false,
      desc: '적 영웅에게 피해를 2 주고 2/2 공허 해골을 소환합니다.',
      effect: { type: 'boss_reap' }
    }
  }
};

export const KEYWORD_INFO = {
  taunt: { name: '도발', desc: '적은 도발 하수인을 먼저 공격해야 합니다.' },
  divineShield: { name: '천상의 보호막', desc: '처음 받는 피해를 완전히 막아냅니다.' },
  charge: { name: '돌진', desc: '낸 턴에 즉시 영웅이나 하수인을 공격할 수 있습니다.' },
  rush: { name: '속공', desc: '낸 턴에 즉시 적 하수인을 공격할 수 있습니다.' },
  windfury: { name: '질풍', desc: '한 턴에 두 번 공격할 수 있습니다.' },
  lifesteal: { name: '생명력 흡수', desc: '준 피해만큼 내 영웅의 생명력을 회복합니다.' },
  poisonous: { name: '독성', desc: '피해를 입힌 하수인을 즉시 처치합니다.' }
};

export const CARDS = {
  // ==================== SPECIAL / TOKENS ====================
  the_coin: {
    id: 'the_coin', name: '동전 한 닢', classId: 'neutral', type: 'spell', rarity: 'free', cost: 0, uncollectible: true,
    art: './assets/art/lc_star_symphony.jpg',
    desc: '이번 턴에만 사용할 수 있는 마나 수정을 1개 얻습니다.',
    effect: { type: 'temp_mana', amount: 1 }
  },
  tok_recruit: {
    id: 'tok_recruit', name: '은빛 성기사 신병', classId: 'paladin', type: 'minion', rarity: 'free', cost: 1, atk: 1, hp: 1, uncollectible: true,
    art: './assets/art/card_paladin.jpg', desc: ''
  },
  tok_skeleton: {
    id: 'tok_skeleton', name: '공허 해골병', classId: 'neutral', type: 'minion', rarity: 'free', cost: 2, atk: 2, hp: 2, uncollectible: true,
    art: './assets/art/boss_archon.jpg', desc: ''
  },
  tok_whelp: {
    id: 'tok_whelp', name: '황금 새끼용', classId: 'neutral', type: 'minion', rarity: 'free', cost: 1, atk: 2, hp: 1, uncollectible: true,
    keywords: ['rush'], art: './assets/art/card_dragon.jpg', desc: '<b>속공</b>'
  },
  tok_shadow: {
    id: 'tok_shadow', name: '양자 분신', classId: 'rogue', type: 'minion', rarity: 'free', cost: 2, atk: 3, hp: 2, uncollectible: true,
    keywords: ['rush'], art: './assets/art/char_nightshade.jpg', desc: '<b>속공</b>'
  },

  // ==================== MAGE CARDS ====================
  m_mana_wyrm: {
    id: 'm_mana_wyrm', name: '별빛 마나 지룡', classId: 'mage', type: 'minion', rarity: 'common', cost: 1, atk: 1, hp: 3,
    art: './assets/art/boss_leviathan.jpg',
    desc: '<b>주문 공격력 +1</b>. 내 턴에 주문을 시전할 때마다 공격력 +1.',
    spellDamage: 1, onSpellCastBuffAtk: 1
  },
  m_frostbolt: {
    id: 'm_frostbolt', name: '얼음 화살', classId: 'mage', type: 'spell', rarity: 'common', cost: 2,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '대상에게 피해를 $3 주고 <b>빙결</b>시킵니다.',
    effect: { type: 'damage', amount: 3, freeze: true }
  },
  m_arcane_intellect: {
    id: 'm_arcane_intellect', name: '신비한 지능', classId: 'mage', type: 'spell', rarity: 'common', cost: 3,
    art: './assets/art/lc_star_symphony.jpg',
    desc: '방어도를 +4 얻고 카드를 2장 뽑습니다.',
    effect: { type: 'armor_draw', armor: 4, draw: 2 }
  },
  m_primordial_glyph: {
    id: 'm_primordial_glyph', name: '태고의 문양', classId: 'mage', type: 'spell', rarity: 'epic', cost: 1,
    art: './assets/art/char_astra.jpg',
    desc: '<b>발견:</b> 마법사 주문을 1장 발견하고 비용을 (1) 줄입니다.',
    effect: { type: 'discover', pool: 'mage_spell', costReduce: 1 }
  },
  m_fireball: {
    id: 'm_fireball', name: '화염구', classId: 'mage', type: 'spell', rarity: 'common', cost: 4,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/card_fireball.jpg',
    desc: '대상에게 피해를 $6 줍니다.',
    effect: { type: 'damage', amount: 6 }
  },
  m_water_elem: {
    id: 'm_water_elem', name: '서리 정령', classId: 'mage', type: 'minion', rarity: 'common', cost: 4, atk: 4, hp: 6,
    art: './assets/art/boss_empress.jpg',
    desc: '이 하수인에게 피해를 입은 대상을 <b>빙결</b>시킵니다.',
    freezeOnDamage: true
  },
  m_blizzard: {
    id: 'm_blizzard', name: '눈보라', classId: 'mage', type: 'spell', rarity: 'rare', cost: 5,
    art: './assets/art/boss_empress.jpg',
    desc: '모든 적 하수인에게 피해를 $3 주고 <b>빙결</b>시킵니다.',
    effect: { type: 'aoe_enemies', amount: 3, freeze: true }
  },
  m_flamestrike: {
    id: 'm_flamestrike', name: '불기둥', classId: 'mage', type: 'spell', rarity: 'rare', cost: 6,
    art: './assets/art/card_fireball.jpg',
    desc: '모든 적 하수인에게 피해를 $5 줍니다.',
    effect: { type: 'aoe_enemies', amount: 5 }
  },
  m_archmage: {
    id: 'm_archmage', name: '대마법사 이그니스', classId: 'mage', type: 'minion', rarity: 'legendary', cost: 6, atk: 5, hp: 7,
    art: './assets/art/char_ignis.jpg',
    desc: '<b>주문 공격력 +2</b>. <b>전투의 함성:</b> 내 손에 <b>화염구</b>를 1장 추가합니다.',
    spellDamage: 2,
    battlecry: { type: 'add_card', cardId: 'm_fireball' }
  },

  // ==================== PALADIN CARDS ====================
  p_righteous: {
    id: 'p_righteous', name: '정의로운 수호자', classId: 'paladin', type: 'minion', rarity: 'common', cost: 1, atk: 1, hp: 1,
    keywords: ['taunt', 'divineShield'],
    art: './assets/art/card_paladin.jpg',
    desc: '<b>도발</b>, <b>천상의 보호막</b>'
  },
  p_shielded_bot: {
    id: 'p_shielded_bot', name: '보호막을 쓴 꼬마로봇', classId: 'paladin', type: 'minion', rarity: 'common', cost: 2, atk: 2, hp: 1,
    keywords: ['divineShield'],
    art: './assets/art/char_vesper.jpg',
    desc: '<b>천상의 보호막</b>'
  },
  p_aldor: {
    id: 'p_aldor', name: '성채 평화감시단', classId: 'paladin', type: 'minion', rarity: 'rare', cost: 3, atk: 3, hp: 3,
    art: './assets/art/char_seraphina.jpg',
    desc: '<b>전투의 함성:</b> 무작위 적 하수인의 공격력을 1로 변경합니다.',
    battlecry: { type: 'humility_random' }
  },
  p_consecration: {
    id: 'p_consecration', name: '신성화', classId: 'paladin', type: 'spell', rarity: 'common', cost: 4,
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '모든 적(영웅 포함)에게 피해를 $2 줍니다.',
    effect: { type: 'aoe_all_enemies', amount: 2 }
  },
  p_blessing_kings: {
    id: 'p_blessing_kings', name: '왕의 축복', classId: 'paladin', type: 'spell', rarity: 'common', cost: 4,
    needsTarget: true, targetFilter: 'friendly_minion',
    art: './assets/art/card_paladin.jpg',
    desc: '아군 하수인에게 +3/+3을 부여합니다.',
    effect: { type: 'buff', atk: 3, hp: 3 }
  },
  p_truesilver: {
    id: 'p_truesilver', name: '진은검', classId: 'paladin', type: 'weapon', rarity: 'common', cost: 4, atk: 3, dur: 2,
    art: './assets/art/lc_astral_edge.jpg',
    desc: '내 영웅이 공격할 때마다 생명력을 2 회복합니다.',
    onAttackHeal: 2
  },
  p_guardian: {
    id: 'p_guardian', name: '비취빛 치유사 루나리아', classId: 'paladin', type: 'minion', rarity: 'rare', cost: 5, atk: 4, hp: 5,
    keywords: ['lifesteal', 'taunt'],
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>도발</b>, <b>생명력 흡수</b>. <b>전투의 함성:</b> 내 영웅의 생명력을 3 회복합니다.',
    battlecry: { type: 'heal_hero', amount: 3 }
  },
  p_tirion: {
    id: 'p_tirion', name: '서리 성채 대영주', classId: 'paladin', type: 'minion', rarity: 'legendary', cost: 8, atk: 6, hp: 6,
    keywords: ['taunt', 'divineShield'],
    art: './assets/art/card_paladin.jpg',
    desc: '<b>도발</b>, <b>천상의 보호막</b>. <b>죽음의 메아리:</b> 4/2 파멸의 인도자를 장착합니다.',
    deathrattle: { type: 'equip_weapon', name: '파멸의 인도자', atk: 4, dur: 2, art: './assets/art/lc_astral_edge.jpg' }
  },

  // ==================== WARRIOR CARDS ====================
  w_shield_slam: {
    id: 'w_shield_slam', name: '방패 밀쳐내기', classId: 'warrior', type: 'spell', rarity: 'epic', cost: 1,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/card_paladin.jpg',
    desc: '적 하수인에게 내 방어도+3만큼 피해를 줍니다.',
    effect: { type: 'shield_slam' }
  },
  w_war_axe: {
    id: 'w_war_axe', name: '이글거리는 전쟁 도끼', classId: 'warrior', type: 'weapon', rarity: 'common', cost: 2, atk: 3, dur: 2,
    art: './assets/art/card_axe.jpg',
    desc: '강력한 3/2 전사 전용 무기입니다.'
  },
  w_execute: {
    id: 'w_execute', name: '마무리 일격', classId: 'warrior', type: 'spell', rarity: 'common', cost: 1,
    needsTarget: true, targetFilter: 'damaged_enemy_minion',
    art: './assets/art/card_axe.jpg',
    desc: '피해를 입은 적 하수인을 처치합니다.',
    effect: { type: 'destroy' }
  },
  w_shield_block: {
    id: 'w_shield_block', name: '방패 막기', classId: 'warrior', type: 'spell', rarity: 'common', cost: 3,
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '방어도를 +5 얻고 카드를 1장 뽑습니다.',
    effect: { type: 'armor_draw', armor: 5, draw: 1 }
  },
  w_whirlwind: {
    id: 'w_whirlwind', name: '칼날 폭풍', classId: 'warrior', type: 'spell', rarity: 'rare', cost: 2,
    art: './assets/art/char_kagura.jpg',
    desc: '모든 적 하수인에게 피해를 $2 주고 방어도를 +2 얻습니다.',
    effect: { type: 'aoe_and_armor', amount: 2, armor: 2 }
  },
  w_kor_kron: {
    id: 'w_kor_kron', name: '선봉대 정예병', classId: 'warrior', type: 'minion', rarity: 'common', cost: 4, atk: 4, hp: 4,
    keywords: ['charge'],
    art: './assets/art/char_kael.jpg',
    desc: '<b>돌진</b>'
  },
  w_brawl: {
    id: 'w_brawl', name: '성계 대난투', classId: 'warrior', type: 'spell', rarity: 'epic', cost: 5,
    art: './assets/art/card_axe.jpg',
    desc: '전장의 무작위 하수인 1명만 남기고 모든 하수인을 처치합니다!',
    effect: { type: 'brawl' }
  },
  w_grommash: {
    id: 'w_grommash', name: '광전사 카엘', classId: 'warrior', type: 'minion', rarity: 'legendary', cost: 8, atk: 6, hp: 9,
    keywords: ['charge', 'windfury'],
    art: './assets/art/char_kael.jpg',
    desc: '<b>돌진</b>, <b>질풍</b>. 전설의 일격으로 게임을 끝냅니다.',
  },

  // ==================== ROGUE CARDS ====================
  r_backstab: {
    id: 'r_backstab', name: '기습', classId: 'rogue', type: 'spell', rarity: 'common', cost: 0,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '적 하수인에게 피해를 $2 줍니다.',
    effect: { type: 'damage', amount: 2 }
  },
  r_deadly_poison: {
    id: 'r_deadly_poison', name: '맹독', classId: 'rogue', type: 'spell', rarity: 'common', cost: 1,
    art: './assets/art/char_nightshade.jpg',
    desc: '내 무기에 공격력 +2를 부여합니다(무기가 없으면 3/2 단검 장착).',
    effect: { type: 'buff_weapon', atk: 2 }
  },
  r_eviscerate: {
    id: 'r_eviscerate', name: '절개', classId: 'rogue', type: 'spell', rarity: 'common', cost: 2,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/char_kagura.jpg',
    desc: '대상에게 피해를 $3 줍니다. <b>연계:</b> 대신 피해를 $5 줍니다.',
    effect: { type: 'damage', amount: 3, comboAmount: 5 }
  },
  r_si7_agent: {
    id: 'r_si7_agent', name: '차원 요원 베스퍼', classId: 'rogue', type: 'minion', rarity: 'rare', cost: 3, atk: 3, hp: 4,
    art: './assets/art/char_vesper.jpg',
    desc: '<b>연계:</b> 무작위 적에게 피해를 2 주고 카드를 1장 뽑습니다.',
    comboBattlecry: { type: 'random_enemy_dmg_draw', amount: 2, draw: 1 }
  },
  r_fan_knives: {
    id: 'r_fan_knives', name: '칼날 부채', classId: 'rogue', type: 'spell', rarity: 'common', cost: 2,
    art: './assets/art/char_lunaria.jpg',
    desc: '모든 적 하수인에게 피해를 $1 주고 카드를 1장 뽑습니다.',
    effect: { type: 'aoe_draw', amount: 1, draw: 1 }
  },
  r_assassinate: {
    id: 'r_assassinate', name: '차원 암살', classId: 'rogue', type: 'spell', rarity: 'common', cost: 3,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '적 하수인 하나를 즉시 처치합니다.',
    effect: { type: 'destroy' }
  },
  r_vancleef: {
    id: 'r_vancleef', name: '암살자 길드장 카구라', classId: 'rogue', type: 'minion', rarity: 'legendary', cost: 4, atk: 4, hp: 4,
    keywords: ['rush'],
    art: './assets/art/char_kagura.jpg',
    desc: '<b>속공</b>. <b>연계:</b> 이번 턴에 낸 카드마다 +2/+2를 얻고 3/2 양자 분신을 소환합니다.',
    comboBattlecry: { type: 'vancleef_combo' }
  },

  // ==================== NEUTRAL CLASSICS & LEGENDARIES ====================
  n_squire: {
    id: 'n_squire', name: '은빛십자군 종자', classId: 'neutral', type: 'minion', rarity: 'common', cost: 1, atk: 1, hp: 1,
    keywords: ['divineShield'], art: './assets/art/card_paladin.jpg', desc: '<b>천상의 보호막</b>'
  },
  n_leper: {
    id: 'n_leper', name: '성핵 자폭 드론', classId: 'neutral', type: 'minion', rarity: 'common', cost: 1, atk: 2, hp: 1,
    art: './assets/art/boss_archon.jpg',
    desc: '<b>죽음의 메아리:</b> 적 영웅에게 피해를 2 줍니다.',
    deathrattle: { type: 'dmg_enemy_hero', amount: 2 }
  },
  n_loot_hoarder: {
    id: 'n_loot_hoarder', name: '전리품 수집가', classId: 'neutral', type: 'minion', rarity: 'common', cost: 2, atk: 2, hp: 1,
    art: './assets/art/char_vesper.jpg',
    desc: '<b>죽음의 메아리:</b> 카드를 1장 뽑습니다.',
    deathrattle: { type: 'draw', amount: 1 }
  },
  n_thalnos: {
    id: 'n_thalnos', name: '혈법사 탈노스', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 2, atk: 1, hp: 1,
    spellDamage: 1,
    art: './assets/art/boss_conductor.jpg',
    desc: '<b>주문 공격력 +1</b>. <b>죽음의 메아리:</b> 카드를 1장 뽑습니다.',
    deathrattle: { type: 'draw', amount: 1 }
  },
  n_acidic_ooze: {
    id: 'n_acidic_ooze', name: '산성 늪수액괴물', classId: 'neutral', type: 'minion', rarity: 'common', cost: 2, atk: 3, hp: 2,
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>전투의 함성:</b> 상대방의 무기를 파괴합니다.',
    battlecry: { type: 'destroy_enemy_weapon' }
  },
  n_spider_tank: {
    id: 'n_spider_tank', name: '기갑 거미전차', classId: 'neutral', type: 'minion', rarity: 'common', cost: 3, atk: 3, hp: 4,
    art: './assets/art/lc_astral_edge.jpg', desc: '견고한 3코스트 기계 하수인.'
  },
  n_harvest_golem: {
    id: 'n_harvest_golem', name: '허수아비 골렘', classId: 'neutral', type: 'minion', rarity: 'common', cost: 3, atk: 2, hp: 3,
    art: './assets/art/boss_conductor.jpg',
    desc: '<b>죽음의 메아리:</b> 2/2 공허 해골병을 소환합니다.',
    deathrattle: { type: 'summon', tokenId: 'tok_skeleton' }
  },
  n_owl: {
    id: 'n_owl', name: '침묵의 부엉이', classId: 'neutral', type: 'minion', rarity: 'common', cost: 3, atk: 2, hp: 2,
    art: './assets/art/char_astra.jpg',
    desc: '<b>전투의 함성:</b> 무작위 적 하수인을 <b>침묵</b>시킵니다.',
    battlecry: { type: 'silence_random' }
  },
  n_senjin: {
    id: 'n_senjin', name: '센진 방패대가', classId: 'neutral', type: 'minion', rarity: 'common', cost: 4, atk: 3, hp: 5,
    keywords: ['taunt'], art: './assets/art/card_paladin.jpg', desc: '<b>도발</b>'
  },
  n_chillwind: {
    id: 'n_chillwind', name: '서리바람 설인', classId: 'neutral', type: 'minion', rarity: 'common', cost: 4, atk: 4, hp: 5,
    art: './assets/art/boss_empress.jpg', desc: '클래식 4코스트 4/5 깡스탯 하수인.'
  },
  n_venom_assassin: {
    id: 'n_venom_assassin', name: '맹독 사신', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 4, atk: 2, hp: 4,
    keywords: ['poisonous', 'rush'], art: './assets/art/char_nightshade.jpg',
    desc: '<b>속공</b>, <b>독성</b>'
  },
  n_azure_drake: {
    id: 'n_azure_drake', name: '하늘빛 비룡', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 5, atk: 4, hp: 4, tribe: 'dragon',
    spellDamage: 1,
    art: './assets/art/card_dragon.jpg',
    desc: '용족. <b>주문 공격력 +1</b>. <b>전투의 함성:</b> 카드를 1장 뽑습니다.',
    battlecry: { type: 'draw', amount: 1 }
  },
  n_sludge_belcher: {
    id: 'n_sludge_belcher', name: '성채 방벽 거신', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 5, atk: 3, hp: 5,
    keywords: ['taunt'],
    art: './assets/art/boss_archon.jpg',
    desc: '<b>도발</b>. <b>죽음의 메아리:</b> 1/1 신병을 소환합니다.',
    deathrattle: { type: 'summon', tokenId: 'tok_recruit' }
  },
  n_zilliax: {
    id: 'n_zilliax', name: '질리악스: 완벽한 결속', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 5, atk: 3, hp: 4,
    keywords: ['divineShield', 'taunt', 'lifesteal', 'rush'],
    art: './assets/art/char_seraphina.jpg',
    desc: '<b>천상의 보호막</b>, <b>도발</b>, <b>생명력 흡수</b>, <b>속공</b>'
  },
  n_leeroy: {
    id: 'n_leeroy', name: '돌격대장 리로이', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 5, atk: 6, hp: 2,
    keywords: ['charge'],
    art: './assets/art/card_axe.jpg',
    desc: '<b>돌진</b>. <b>전투의 함성:</b> 상대에게 1/1 신병을 2마리 소환해 줍니다.',
    battlecry: { type: 'summon_for_enemy', tokenId: 'tok_recruit', count: 2 }
  },
  n_sylvanas: {
    id: 'n_sylvanas', name: '하모니 콘덕터', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 6, atk: 5, hp: 5,
    art: './assets/art/boss_conductor.jpg',
    desc: '<b>전투의 함성:</b> <b>발견:</b> 전설 카드를 1장 발견합니다!',
    battlecry: { type: 'discover', pool: 'legendary', costReduce: 0 }
  },
  n_dr_boom: {
    id: 'n_dr_boom', name: '박사 성핵 붐', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 7, atk: 7, hp: 7,
    art: './assets/art/card_fireball.jpg',
    desc: '<b>전투의 함성:</b> 2/1 속공 황금 새끼용을 2마리 소환합니다.',
    battlecry: { type: 'summon_multiple', tokenId: 'tok_whelp', count: 2 }
  },
  n_ragnaros: {
    id: 'n_ragnaros', name: '불의 군주 라그나-이클립스', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 8, atk: 8, hp: 8,
    art: './assets/art/card_fireball.jpg',
    desc: '내 턴이 끝날 때마다 무작위 적에게 피해를 <b>8</b> 줍니다!',
    endOfTurnDmg: 8
  },
  n_alexstrasza: {
    id: 'n_alexstrasza', name: '황금 용의 여왕', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 9, atk: 8, hp: 8, tribe: 'dragon',
    keywords: ['lifesteal'],
    art: './assets/art/card_dragon.jpg',
    desc: '용족. <b>생명력 흡수</b>. <b>전투의 함성:</b> 적 영웅에게 피해를 6 주고 내 영웅 생명력을 6 회복합니다.',
    battlecry: { type: 'drain_hero', amount: 6 }
  },
  orb_flame: {
    id: 'orb_flame', name: '화염의 구슬', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 0, atk: 0, hp: 1,
    isExpansion: true, set: 'mega300',
    art: './assets/art/card_fireball.jpg',
    desc: '<b>원기옥</b> 5색 구슬 (1/5 · 화염). 패에 모아두세요!'
  },
  orb_frost: {
    id: 'orb_frost', name: '서리의 구슬', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 0, atk: 0, hp: 1,
    isExpansion: true, set: 'mega300',
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '<b>원기옥</b> 5색 구슬 (2/5 · 서리). 패에 모아두세요!'
  },
  orb_astral: {
    id: 'orb_astral', name: '별빛의 구슬', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 0, atk: 0, hp: 1,
    isExpansion: true, set: 'mega300',
    art: './assets/art/lc_star_symphony.jpg',
    desc: '<b>원기옥</b> 5색 구슬 (3/5 · 별빛). 패에 모아두세요!'
  },
  orb_void: {
    id: 'orb_void', name: '공허의 구슬', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 0, atk: 0, hp: 1,
    isExpansion: true, set: 'mega300',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '<b>원기옥</b> 5색 구슬 (4/5 · 공허). 패에 모아두세요!'
  },
  orb_life: {
    id: 'orb_life', name: '생명의 구슬', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 0, atk: 0, hp: 1,
    isExpansion: true, set: 'mega300',
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>원기옥</b> 5색 구슬 (5/5 · 생명). 패에 모아두세요!'
  },
  sp_spirit_bomb: {
    id: 'sp_spirit_bomb', name: '원기옥', classId: 'neutral', type: 'spell', rarity: 'legendary', cost: 10,
    isExpansion: true, set: 'mega300',
    requireAllHandCardIds: ['orb_flame', 'orb_frost', 'orb_astral', 'orb_void', 'orb_life'],
    art: './assets/art/card_fireball.jpg',
    desc: '<b>조건:</b> 내 패에 <b>5색 구슬</b>(화염·서리·별빛·공허·생명)이 모두 있어야 발동! 적 영웅에게 <b>방어 관통 피해 99</b>!',
    effect: { type: 'piercing_enemy_hero', amount: 99 }
  },
  sp_human_sacrifice: {
    id: 'sp_human_sacrifice', name: '인신 공양', classId: 'neutral', type: 'spell', rarity: 'legendary', cost: 0,
    isExpansion: true, set: 'mega300',
    needsTarget: true, targetFilter: 'friendly_minion',
    art: './assets/art/card_human_sacrifice.jpg',
    desc: '내 하수인 1장을 제물로 바쳐 5턴간 <b>공허</b> 발동(매 턴 끝 모든 하수인 체력 1 흡수·보호막 무시). 종료 시 중앙에서 <b>공허의 생물</b>이 현현해 무작위 대상(1/n)에게 흡수한 체력만큼 <b>도발·방어 관통</b> 일격!',
    effect: { type: 'human_sacrifice', turns: 5 }
  },
  tok_void_entity: {
    id: 'tok_void_entity', name: '공허의 생물', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 0, atk: 0, hp: 1,
    uncollectible: true,
    art: './assets/art/void_entity.jpg',
    desc: '공허가 닫힐 때 전장 중앙에 현현하여 흡수한 체력만큼 무작위 캐릭터에게 도발·방어 관통 일격을 가합니다.'
  },
  sp_excalibur: {
    id: 'sp_excalibur', name: '엑스칼리버', classId: 'neutral', type: 'spell', rarity: 'legendary', cost: 10,
    isExpansion: true, set: 'mega300',
    art: './assets/art/card_excalibur.jpg',
    desc: '내 영웅에게 <b>방어도 +10</b>을 부여하고, 성검 <b>엑스칼리버</b>(공격력 <b>10</b> / 내구도 <b>2</b>)를 장착합니다.',
    effect: { type: 'equip_weapon_and_armor', name: '엑스칼리버', atk: 10, dur: 2, armor: 10 }
  }
};

// Merge 11 Playable Classes, Tokens, Expansion Cards, Hero Cards, Season I, Twilight 60, Low-Cost Legendaries & Demon Hunter!
Object.assign(CLASSES, EXPANSION_CLASSES, DEATHKNIGHT_CLASS, DEMONHUNTER_CLASS);
Object.assign(CARDS, EXPANSION_TOKENS, MEGA_TOKENS, HERO_CARD_TOKENS, SEASON1_TOKENS, DEMONHUNTER_TOKENS, EXPEDITION_TOKENS, GREAT_DARK_TOKENS, EXPANSION_CARDS, MEGA_EXPANSION_CARDS, HERO_CARDS, SEASON1_CARDS, TWILIGHT_EXPANSION_60, LOW_COST_LEGENDARIES_30, LOW_COST_LEGENDARIES_WAVE2, DEMONHUNTER_CARDS, TITAN_CARDS, MECHANICS_V7_CARDS, TITAN_WAR_EXPANSION_80, EXPEDITION_TREASURES, EXPEDITION_EXPANSION_70, GREAT_DARK_EXPANSION_70, COSMOS300_BATCH_A, COSMOS300_BATCH_B, COSMOS300_BATCH_C, COSMOS300_BATCH_D, GRIMOIRE_SPELLS_100, SHADOWS_SECRETS_60, PANTHEON_1000, ETERNITY_1000, MYTHIC_100, CATACLYSM_60);

// Retrofit mech, undead, elemental tribes onto iconic existing cards!
for (const [tr, ids] of Object.entries(MECHANICS_V7_TRIBE_RETROFIT)) {
  for (const cid of ids) {
    if (CARDS[cid] && !CARDS[cid].tribe) CARDS[cid].tribe = tr;
  }
}

// Retrofit new Season I keywords (stealth, reflect, reborn, tradeable) cleanly onto iconic existing cards
for (const kw of ['stealth', 'reflect', 'reborn']) {
  const ko = { stealth: '은신', reflect: '반사', reborn: '환생' }[kw];
  for (const cid of (SEASON1_RETROFIT[kw] || [])) {
    const c = CARDS[cid];
    if (!c) continue;
    if (!Array.isArray(c.keywords)) c.keywords = [];
    if (!c.keywords.includes(kw)) c.keywords.push(kw);
    if (!(c.desc || '').includes(ko)) c.desc = `<b>${ko}</b>${c.desc ? '. ' + c.desc : ''}`;
  }
}
for (const cid of (SEASON1_RETROFIT.tradeable || [])) {
  const c = CARDS[cid];
  if (!c) continue;
  c.tradeable = true;
  if (!(c.desc || '').includes('교환성')) c.desc = `<b>교환성</b>. ${c.desc || ''}`;
}

// Assign Critical ('치명': 20% chance for 1.5x effect!) to iconic burst/assassin/weapon cards across all 9 classes + Neutral!
export const CRITICAL_CARD_IDS = [
  // Mage
  'm_fireball', 'm_pyroblast', 'mx_m19',
  // Paladin
  'p_truesilver', 'p_lay_on_hands', 'mx_p14',
  // Warrior
  'w_kor_kron', 'w_grommash', 'w_gorehowl',
  // Rogue
  'r_backstab', 'r_eviscerate', 'r_vancleef', 'r_jade_shuriken',
  // Hunter
  'h_quick_shot', 'h_kill_command', 'h_eaglehorn_bow', 'h_king_krush',
  // Priest
  'pr_mind_blast', 'pr_holy_nova', 'pr_velen',
  // Warlock
  'wl_darkbomb', 'wl_hellfire', 'wl_doomguard',
  // Druid
  'd_wrath', 'd_swipe', 'd_savage_roar', 'd_ultimate_infestation',
  // Shaman
  's_lightning_bolt', 's_bloodlust', 's_alakir',
  // Neutral
  'n_leeroy', 'n_ragnaros', 'n_old_murk_eye', 'n_deathwing'
];

for (const cid of CRITICAL_CARD_IDS) {
  const c = CARDS[cid];
  if (!c) continue;
  if (!Array.isArray(c.keywords)) c.keywords = [];
  if (!c.keywords.includes('critical')) c.keywords.push('critical');
  if (!(c.desc || '').includes('치명')) {
    c.desc = `<b class="kw-crit">치명</b>${c.desc ? '. ' + c.desc : ''}`;
  }
}

// Assign Bleed ('출혈 N': reduces target healing by 50% & deals N damage/turn for 3 turns, stackable!)
// Per-card tiered bleed damage (1 -> 4) across Rogue, Warrior, Hunter, Druid, Warlock, Priest, Paladin & Neutral!
export const BLEED_CARD_VALUES = {
  // Tier 1 (fast / AoE / low-cost)
  r_backstab: 1,
  r_fan_knives: 1,
  w_whirlwind: 1,
  h_quick_shot: 1,
  d_swipe: 1,
  mx_w02: 1,
  // Tier 2 (core midgame weapons / burst / assassins)
  r_eviscerate: 2,
  r_si7_agent: 2,
  w_war_axe: 2,
  w_deaths_bite: 2,
  h_eaglehorn_bow: 2,
  wl_darkbomb: 2,
  pr_mind_blast: 2,
  n_venom_assassin: 2,
  mx_w07: 2,
  mx_p07: 2,
  // Tier 3 (heavy weapons / beasts / elite finishers)
  h_kill_command: 3,
  w_gorehowl: 3,
  r_vancleef: 3,
  w_grommash: 3,
  d_druid_claw: 3,
  mx_w15: 3,
  // Tier 4 (apex legendaries!)
  h_king_krush: 4,
  n_deathwing: 4
};

for (const [cid, dmg] of Object.entries(BLEED_CARD_VALUES)) {
  const c = CARDS[cid];
  if (!c) continue;
  c.bleed = dmg;
  if (!Array.isArray(c.keywords)) c.keywords = [];
  if (!c.keywords.includes('bleed')) c.keywords.push('bleed');
  if (!(c.desc || '').includes('출혈')) {
    c.desc = `<b class="kw-bleed">출혈 ${dmg}</b>${c.desc ? '. ' + c.desc : ''}`;
  }
}

export const COLLECTIBLE_CARDS = Object.values(CARDS).filter(c => !c.uncollectible);

// User-Forged Custom Cards Registry (persisted in localStorage!)
const CUSTOM_CARDS_STORAGE = 'astral_hearth_custom_cards_v1';

export function loadCustomCards() {
  try {
    const raw = localStorage.getItem(CUSTOM_CARDS_STORAGE);
    if (!raw) return [];
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    for (const c of list) {
      if (c && c.id) {
        CARDS[c.id] = c;
        if (!COLLECTIBLE_CARDS.some(x => x.id === c.id)) COLLECTIBLE_CARDS.push(c);
      }
    }
    return list;
  } catch (_) {
    return [];
  }
}

export function saveCustomCard(cardDef) {
  CARDS[cardDef.id] = cardDef;
  const idx = COLLECTIBLE_CARDS.findIndex(x => x.id === cardDef.id);
  if (idx >= 0) COLLECTIBLE_CARDS[idx] = cardDef;
  else COLLECTIBLE_CARDS.push(cardDef);
  try {
    const existing = loadCustomCards().filter(x => x.id !== cardDef.id);
    existing.push(cardDef);
    localStorage.setItem(CUSTOM_CARDS_STORAGE, JSON.stringify(existing));
  } catch (_) {}
}

export function deleteCustomCard(cardId) {
  delete CARDS[cardId];
  const idx = COLLECTIBLE_CARDS.findIndex(x => x.id === cardId);
  if (idx >= 0) COLLECTIBLE_CARDS.splice(idx, 1);
  try {
    const existing = loadCustomCards().filter(x => x.id !== cardId);
    localStorage.setItem(CUSTOM_CARDS_STORAGE, JSON.stringify(existing));
  } catch (_) {}
}

export function getCustomCardsList() {
  return COLLECTIBLE_CARDS.filter(c => c.isCustomForged);
}

const TYPE_SEARCH_TERMS = {
  spell: ['주문', '스펠', 'spell'],
  minion: ['하수인', '미니언', 'minion'],
  weapon: ['무기', '웨폰', 'weapon'],
  location: ['장소', '로케이션', 'location'],
  hero: ['영웅', '영웅교체', '영웅 교체', 'hero']
};
const RARITY_SEARCH_TERMS = {
  mythic: ['신화', '초월', '미식', 'mythic'],
  legendary: ['전설', '레전드', 'legendary'],
  epic: ['특급', '에픽', 'epic'],
  rare: ['희귀', '레어', 'rare'],
  common: ['일반', '커먼', 'common']
};
const TRIBE_SEARCH_TERMS = {
  dragon: ['용족', '드래곤', 'dragon'],
  mech: ['기계', '메카', 'mech'],
  beast: ['야수', '비스트', 'beast'],
  demon: ['악마', '데몬', 'demon'],
  elemental: ['정령', '원소', 'elemental'],
  undead: ['언데드', 'undead'],
  murloc: ['멀록', 'murloc'],
  pirate: ['해적', 'pirate']
};
const KW_SEARCH_TERMS = {
  taunt: ['도발', 'taunt'],
  charge: ['돌진', 'charge'],
  rush: ['속공', 'rush'],
  divine_shield: ['천상의보호막', '천보', '보호막', 'divine'],
  lifesteal: ['생명력흡수', '생흡', '흡혈', 'lifesteal'],
  poisonous: ['독성', 'poisonous'],
  windfury: ['질풍', 'windfury'],
  reborn: ['환생', 'reborn'],
  stealth: ['은신', 'stealth'],
  critical: ['치명', '크리', 'critical'],
  reflect: ['반사', 'reflect'],
  spellburst: ['마법폭주', 'spellburst'],
  tradeable: ['교환성', '거래성', 'tradeable']
};

export function matchesCardSearchQuery(c, rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return true;
  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;

  const nameL = (c.name || '').toLowerCase();
  const descL = (c.desc || '').toLowerCase();
  const idL = (c.id || '').toLowerCase();
  const extra = [];
  if (TYPE_SEARCH_TERMS[c.type]) extra.push(...TYPE_SEARCH_TERMS[c.type]);
  if (RARITY_SEARCH_TERMS[c.rarity]) extra.push(...RARITY_SEARCH_TERMS[c.rarity]);
  if (c.tribe && TRIBE_SEARCH_TERMS[c.tribe]) extra.push(...TRIBE_SEARCH_TERMS[c.tribe]);
  for (const kw of (c.keywords || [])) {
    extra.push(kw.toLowerCase());
    if (KW_SEARCH_TERMS[kw]) extra.push(...KW_SEARCH_TERMS[kw]);
  }
  if (c.isSecret || c.effect?.type === 'secret' || c.secretTrigger) extra.push('비밀', 'secret');
  if (c.isQuest) extra.push('퀘스트', 'quest');
  if (c.isTitan) extra.push('티탄', 'titan');
  if (c.starshipPiece || c.isStarship) extra.push('우주선', 'starship');
  if (c.infuse) extra.push('주입', 'infuse');
  if (c.overkill) extra.push('압살', 'overkill');
  if (c.excavate || c.battlecry?.type === 'excavate' || c.effect?.type === 'excavate' || c.finale?.excavate) extra.push('발굴', 'excavate');
  if (c.miniaturize) extra.push('미니미', 'miniaturize');
  if (c.finale) extra.push('피날레', 'finale');
  if (c.outcast) extra.push('추방자', 'outcast');
  if (c.magnetic) extra.push('합체', 'magnetic');
  if (c.frenzy) extra.push('광폭', 'frenzy');
  if ((c.dormantTurns || 0) > 0) extra.push('휴면', 'dormant');
  if (c.forge) extra.push('제련', 'forge');
  if ((c.bleed || 0) > 0) extra.push('출혈', '절개', 'bleed');
  if (c.colossalTokens?.length) extra.push('거수', 'colossal');
  if (c.tradeable) extra.push('교환성', '거래성', 'tradeable');
  if (c.cataclysm) extra.push('대격변', 'cataclysm');
  if ((c.spellDamage || 0) > 0) extra.push('주문공격력', '주문 공격력', '주공');
  const tagHaystack = extra.join(' ');

  return tokens.every(tok =>
    nameL.includes(tok) || descL.includes(tok) || idL.includes(tok) || tagHaystack.includes(tok)
  );
}

export function restoreCustomCards(cardsList) {
  if (!Array.isArray(cardsList) || cardsList.length === 0) return 0;
  let restored = 0;
  for (const c of cardsList) {
    if (!c || typeof c !== 'object' || !c.id) continue;
    const def = { ...c, isCustomForged: true };
    CARDS[def.id] = def;
    const idx = COLLECTIBLE_CARDS.findIndex(x => x.id === def.id);
    if (idx >= 0) COLLECTIBLE_CARDS[idx] = def;
    else COLLECTIBLE_CARDS.push(def);
    restored++;
  }
  try {
    const allCustom = getCustomCardsList();
    localStorage.setItem(CUSTOM_CARDS_STORAGE, JSON.stringify(allCustom));
  } catch (_) {}
  return restored;
}

// Auto-load user custom cards on module import when in browser
if (typeof localStorage !== 'undefined') loadCustomCards();

// Pre-built Balanced 30-Card Archetype Decks for All 4 Classes + Lich Boss
export const DEFAULT_DECKS = {
  mage: [
    'm_mana_wyrm', 'm_mana_wyrm', 'n_squire', 'n_leper',
    'm_frostbolt', 'm_frostbolt', 'm_primordial_glyph', 'n_loot_hoarder', 'n_loot_hoarder', 'n_thalnos',
    'm_arcane_intellect', 'n_spider_tank', 'n_spider_tank', 'n_harvest_golem', 'n_harvest_golem',
    'm_fireball', 'm_fireball', 'm_water_elem', 'm_water_elem', 'n_senjin', 'n_venom_assassin',
    'n_azure_drake', 'n_azure_drake', 'n_zilliax', 'm_blizzard', 'n_sylvanas',
    'm_flamestrike', 'm_archmage', 'n_dr_boom', 'n_ragnaros'
  ],
  ...EXPANSION_DEFAULT_DECKS,
  ...SEASON1_DEFAULT_DECKS,
  demonhunter: DEMONHUNTER_DEFAULT_DECK,
  paladin: [
    'p_righteous', 'n_squire', 'n_squire', 'n_leper',
    'p_shielded_bot', 'p_shielded_bot', 'n_loot_hoarder', 'n_loot_hoarder', 'n_acidic_ooze',
    'p_aldor', 'n_spider_tank', 'n_spider_tank', 'n_harvest_golem', 'n_harvest_golem', 'n_owl',
    'p_consecration', 'p_blessing_kings', 'p_truesilver', 'p_truesilver', 'n_senjin', 'n_chillwind', 'n_chillwind',
    'p_guardian', 'n_sludge_belcher', 'n_zilliax', 'n_azure_drake',
    'n_sylvanas', 'n_dr_boom', 'p_tirion', 'n_ragnaros'
  ],
  warrior: [
    'w_shield_slam', 'w_shield_slam', 'w_execute', 'n_squire', 'n_squire',
    'w_war_axe', 'w_war_axe', 'n_loot_hoarder', 'n_loot_hoarder', 'n_acidic_ooze',
    'w_shield_block', 'w_shield_block', 'w_whirlwind', 'w_whirlwind', 'n_spider_tank', 'n_spider_tank', 'n_harvest_golem',
    'w_kor_kron', 'w_kor_kron', 'n_senjin', 'n_chillwind', 'n_venom_assassin',
    'w_brawl', 'n_sludge_belcher', 'n_azure_drake', 'n_zilliax', 'n_leeroy',
    'n_dr_boom', 'w_grommash', 'n_ragnaros'
  ],
  rogue: [
    'r_backstab', 'r_backstab', 'r_deadly_poison', 'r_deadly_poison', 'n_squire', 'n_leper',
    'r_eviscerate', 'r_eviscerate', 'n_loot_hoarder', 'n_loot_hoarder', 'n_thalnos',
    'r_si7_agent', 'r_si7_agent', 'r_fan_knives', 'n_spider_tank', 'n_harvest_golem', 'n_owl',
    'r_assassinate', 'r_assassinate', 'r_vancleef', 'n_venom_assassin', 'n_chillwind', 'n_senjin',
    'n_azure_drake', 'n_azure_drake', 'n_zilliax', 'n_leeroy',
    'n_sylvanas', 'n_dr_boom', 'n_ragnaros'
  ],
  boss_lich: [
    'p_righteous', 'p_righteous', 'm_mana_wyrm', 'n_squire',
    'm_frostbolt', 'm_frostbolt', 'w_war_axe', 'n_thalnos', 'n_loot_hoarder',
    'w_shield_block', 'm_arcane_intellect', 'n_harvest_golem', 'n_harvest_golem',
    'm_fireball', 'm_fireball', 'p_consecration', 'n_senjin', 'n_venom_assassin', 'n_chillwind',
    'n_sludge_belcher', 'n_sludge_belcher', 'n_azure_drake', 'n_zilliax', 'm_blizzard',
    'n_sylvanas', 'n_dr_boom', 'm_archmage', 'p_tirion', 'n_ragnaros', 'n_alexstrasza'
  ]
};

// Tiered AI Deck Builder: scales deck card quality honestly by AI difficulty tier
// AND lets opponents use expansion, mega300, special legendaries (Excalibur / Human Sacrifice), & custom forged cards!
const EXODIA_SOLO_SKIP = new Set(['orb_flame', 'orb_frost', 'orb_astral', 'orb_void', 'orb_life', 'sp_spirit_bomb']);

function trySwapAiCard(deck, slotIdx, cardId) {
  const c = CARDS[cardId];
  if (!c || c.uncollectible) return false;
  const cap = (c.rarity === 'mythic' || c.rarity === 'legendary') ? 1 : 2;
  const existing = deck.filter((id, idx) => idx !== slotIdx && id === cardId).length;
  if (existing >= cap) return false;
  deck[slotIdx] = cardId;
  return true;
}

function injectExpansionVariety(deck, classId, swapCount, allowLegendaries = true, specialChance = 0.25) {
  const isBoss = classId === 'boss_lich';
  const pool = COLLECTIBLE_CARDS.filter(c => {
    if (c.uncollectible || EXODIA_SOLO_SKIP.has(c.id)) return false;
    if (c.rarity === 'mythic' || c.set === 'mythic100') return false;
    if (isBoss && (c.set === 'great_dark' || c.set === 'cosmos300' || c.set === 'grimoire100' || c.set === 'shadows60' || c.set === 'pantheon1000' || c.set === 'eternity1000' || c.set === 'cataclysm60')) return false;
    if (!isBoss && c.classId !== classId && c.classId !== 'neutral') return false;
    if (!allowLegendaries && (c.rarity === 'mythic' || c.rarity === 'legendary' || c.rarity === 'epic')) return false;
    return c.isExpansion || c.isCustomForged;
  });
  if (pool.length === 0) return deck;

  // Give AI real access to signature special legendaries (Class TITANs, Hero Cards, Excalibur & Human Sacrifice!)
  if (allowLegendaries) {
    const titanId = `titan_${classId}`;
    if (CARDS[titanId] && Math.random() < Math.min(0.70, specialChance + 0.30)) {
      const hiIdx = deck.findIndex(id => (CARDS[id]?.cost || 0) >= 6);
      trySwapAiCard(deck, hiIdx >= 0 ? hiIdx : deck.length - 1, titanId);
    }
    const dkId = `dk_${classId}`;
    if (CARDS[dkId] && Math.random() < Math.min(0.65, specialChance + 0.25)) {
      const hiIdx = deck.findIndex(id => (CARDS[id]?.cost || 0) >= 6 && id !== titanId);
      trySwapAiCard(deck, hiIdx >= 0 ? hiIdx : deck.length - 1, dkId);
    }
    const specialPool = ['sp_excalibur', 'sp_human_sacrifice'];
    for (const spId of specialPool) {
      if (CARDS[spId] && Math.random() < specialChance) {
        // Swap into a high-cost or flex slot near the end of the deck
        const targetIdx = spId === 'sp_excalibur'
          ? deck.findIndex(id => (CARDS[id]?.cost || 0) >= 7)
          : deck.findIndex(id => id === 'n_owl' || id === 'n_leper' || id === 'n_acidic_ooze' || id === 'n_chillwind');
        const idx = targetIdx >= 0 ? targetIdx : deck.length - 1;
        trySwapAiCard(deck, idx, spId);
      }
    }
    const customList = getCustomCardsList().filter(c => isBoss || c.classId === classId || c.classId === 'neutral');
    if (customList.length > 0 && Math.random() < 0.5) {
      const pickCustom = customList[Math.floor(Math.random() * customList.length)];
      const idx = deck.findIndex(id => Math.abs((CARDS[id]?.cost || 3) - pickCustom.cost) <= 2);
      if (idx >= 0) trySwapAiCard(deck, idx, pickCustom.id);
    }
  }

  // Curve-matched random swaps from the expansion & mega300 pool
  let swapped = 0;
  for (let tries = 0; tries < swapCount * 5 && swapped < swapCount; tries++) {
    const idx = Math.floor(Math.random() * deck.length);
    const cur = CARDS[deck[idx]];
    if (!cur || deck[idx] === 'sp_excalibur' || deck[idx] === 'sp_human_sacrifice') continue;
    const matched = pool.filter(c => Math.abs(c.cost - cur.cost) <= 1 && c.id !== deck[idx]);
    if (matched.length === 0) continue;
    const pick = matched[Math.floor(Math.random() * matched.length)];
    if (trySwapAiCard(deck, idx, pick.id)) swapped++;
  }
  return deck;
}

export function buildAiDeckForTier(classId, tier = 'gold') {
  const base = DEFAULT_DECKS[classId] || DEFAULT_DECKS.mage;
  if (tier === 'bronze' || tier === 'easy') {
    // Starter deck: replace legendaries & epics with solid vanilla minions (strictly obeying 2-copy cap!)
    const fillers = COLLECTIBLE_CARDS
      .filter(c => c.classId === 'neutral' && c.type === 'minion' && (c.rarity === 'free' || c.rarity === 'common') && !c.isExpansion && c.cost >= 1 && c.cost <= 5)
      .map(c => c.id);
    const deck = [...base];
    for (let i = 0; i < deck.length; i++) {
      const c = CARDS[deck[i]];
      if (!c || c.rarity === 'mythic' || c.rarity === 'legendary' || c.rarity === 'epic') {
        for (const fid of fillers) {
          if (trySwapAiCard(deck, i, fid)) break;
        }
      }
    }
    return deck;
  }
  if (tier === 'silver' || tier === 'normal') {
    // Casual deck: soften only 2 peak power cards while mixing 2 low-rarity expansion cards for variety
    const deck = [...base];
    for (let i = 0; i < deck.length; i++) {
      if (deck[i] === 'n_zilliax') trySwapAiCard(deck, i, 'n_senjin') || trySwapAiCard(deck, i, 'n_spider_tank');
      else if (deck[i] === 'n_dr_boom') trySwapAiCard(deck, i, 'n_chillwind') || trySwapAiCard(deck, i, 'n_senjin');
    }
    return injectExpansionVariety(deck, classId, 2, false, 0);
  }
  if (tier === 'diamond' || tier === 'legend' || tier === 'boss') {
    const deck = [...base];
    if (classId !== 'boss_lich') {
      // Elite tuned deck: swap weak 1-2 drops for high-impact tempo & legendaries
      const upgrades = ['n_zilliax', 'n_dr_boom', 'n_ragnaros', 'n_alexstrasza', 'n_venom_assassin', 'n_sludge_belcher'];
      let ui = 0;
      for (let i = 0; i < deck.length && ui < upgrades.length; i++) {
        if (deck[i] === 'n_leper' || deck[i] === 'n_owl' || deck[i] === 'n_acidic_ooze' || deck[i] === 'n_chillwind') {
          trySwapAiCard(deck, i, upgrades[ui]);
          ui++;
        }
      }
    }
    const specialProb = classId === 'boss_lich' ? 0.5 : 0.35;
    return injectExpansionVariety(deck, classId, 5, true, specialProb);
  }
  // Gold / Platinum: full archetype deck + curve-matched expansion cards & chance for Excalibur/Human Sacrifice
  return injectExpansionVariety([...base], classId, 4, true, 0.22);
}
