// ASTRAL HEARTH — Grand Expansion Card Pack (~115+ Additional Iconic Hearthstone-Mechanics Cards!)
// Adds Hunter, Priest, Warlock, Druid, Shaman + Secrets, Jade Golems, Highlander, Murlocs, Dragons,
// Old Gods (C'Thun / Yogg), Giants, Deathwing, Malygos, Doomsayer, Thaurissan, Brann, Auctioneer, etc.

export const EXPANSION_CLASSES = {
  hunter: {
    id: 'hunter',
    name: '사냥꾼',
    heroName: '성계 사냥꾼 실바',
    title: '야생의 추적자',
    color: '#4cd964',
    portrait: './assets/art/char_kagura.jpg',
    heroPower: {
      id: 'hp_steady_shot',
      name: '고정 사격',
      cost: 2,
      needsTarget: false,
      desc: '적 영웅에게 피해를 2 줍니다.',
      effect: { type: 'enemy_hero_dmg', amount: 2 }
    }
  },
  priest: {
    id: 'priest',
    name: '사제',
    heroName: '성광 사제 루나리아',
    title: '치유와 그림자의 인도자',
    color: '#f2f4ff',
    portrait: './assets/art/char_lunaria.jpg',
    heroPower: {
      id: 'hp_lesser_heal',
      name: '하급 치유',
      cost: 2,
      needsTarget: true,
      targetFilter: 'any',
      desc: '대상의 생명력을 2 회복합니다.',
      effect: { type: 'heal_target', amount: 2 }
    }
  },
  warlock: {
    id: 'warlock',
    name: '흑마법사',
    heroName: '공허 술사 이그니스',
    title: '금단의 계약자',
    color: '#9b4dff',
    portrait: './assets/art/char_ignis.jpg',
    heroPower: {
      id: 'hp_life_tap',
      name: '생명력 전환',
      cost: 2,
      needsTarget: false,
      desc: '내 영웅이 피해를 2 입고 카드를 1장 뽑습니다.',
      effect: { type: 'life_tap', dmg: 2, draw: 1 }
    }
  },
  druid: {
    id: 'druid',
    name: '드루이드',
    heroName: '숲의 수호자 베스퍼',
    title: '자연과 비취의 화신',
    color: '#c98838',
    portrait: './assets/art/char_vesper.jpg',
    heroPower: {
      id: 'hp_shapeshift',
      name: '변신',
      cost: 2,
      needsTarget: false,
      desc: '내 영웅이 이번 턴 공격력 +1을 얻고, 방어도 +1을 얻습니다.',
      effect: { type: 'shapeshift', atk: 1, armor: 1 }
    }
  },
  shaman: {
    id: 'shaman',
    name: '주술사',
    heroName: '폭풍 주술사 아콘',
    title: '정령과 토템의 지배자',
    color: '#2e7bff',
    portrait: './assets/art/boss_leviathan.jpg',
    heroPower: {
      id: 'hp_totemic_call',
      name: '토템 소환',
      cost: 2,
      needsTarget: false,
      desc: '무작위 기본 토템(0/3 도발 · 0/3 주문 공격력 +1 · 0/3 치유 · 1/2 불타는 토템)을 소환합니다.',
      effect: { type: 'summon_totem' }
    }
  }
};

export const EXPANSION_TOKENS = {
  tok_sheep: {
    id: 'tok_sheep', name: '양', classId: 'neutral', type: 'minion', rarity: 'free', cost: 1, atk: 1, hp: 1, tribe: 'beast', uncollectible: true,
    art: './assets/art/lc_star_symphony.jpg', desc: '변이된 1/1 야수.'
  },
  tok_frog: {
    id: 'tok_frog', name: '개구리', classId: 'neutral', type: 'minion', rarity: 'free', cost: 0, atk: 0, hp: 1, tribe: 'beast', keywords: ['taunt'], uncollectible: true,
    art: './assets/art/lc_frozen_oath.jpg', desc: '<b>도발</b>'
  },
  tok_hound: {
    id: 'tok_hound', name: '사냥개', classId: 'hunter', type: 'minion', rarity: 'free', cost: 1, atk: 1, hp: 1, tribe: 'beast', keywords: ['charge'], uncollectible: true,
    art: './assets/art/hs_akali.jpg', desc: '<b>돌진</b> (야수)'
  },
  tok_hyena: {
    id: 'tok_hyena', name: '하이에나', classId: 'hunter', type: 'minion', rarity: 'free', cost: 2, atk: 2, hp: 2, tribe: 'beast', uncollectible: true,
    art: './assets/art/char_kael.jpg', desc: '야수'
  },
  tok_defender: {
    id: 'tok_defender', name: '수호병', classId: 'paladin', type: 'minion', rarity: 'free', cost: 1, atk: 2, hp: 1, uncollectible: true,
    art: './assets/art/card_paladin.jpg', desc: ''
  },
  tok_jade: {
    id: 'tok_jade', name: '비취 골렘', classId: 'neutral', type: 'minion', rarity: 'free', cost: 1, atk: 1, hp: 1, uncollectible: true,
    art: './assets/art/char_lunaria.jpg', desc: '소환될 때마다 +1/+1씩 영구 성장!'
  },
  tok_totem_taunt: {
    id: 'tok_totem_taunt', name: '돌발톱 토템', classId: 'shaman', type: 'minion', rarity: 'free', cost: 1, atk: 0, hp: 3, keywords: ['taunt'], uncollectible: true,
    art: './assets/art/lc_frozen_oath.jpg', desc: '<b>도발</b>'
  },
  tok_totem_spell: {
    id: 'tok_totem_spell', name: '천벌의 토템', classId: 'shaman', type: 'minion', rarity: 'free', cost: 1, atk: 0, hp: 3, spellDamage: 1, uncollectible: true,
    art: './assets/art/lc_star_symphony.jpg', desc: '<b>주문 공격력 +1</b>'
  },
  tok_totem_heal: {
    id: 'tok_totem_heal', name: '치유의 토템', classId: 'shaman', type: 'minion', rarity: 'free', cost: 1, atk: 0, hp: 3, endOfTurnHealAllies: 1, uncollectible: true,
    art: './assets/art/char_lunaria.jpg', desc: '턴 종료 시 모든 아군 하수인 생명력 +1 회복.'
  },
  tok_totem_searing: {
    id: 'tok_totem_searing', name: '불타는 토템', classId: 'shaman', type: 'minion', rarity: 'free', cost: 1, atk: 1, hp: 2, uncollectible: true,
    art: './assets/art/card_fireball.jpg', desc: ''
  },
  tok_imp: {
    id: 'tok_imp', name: '공허 임프', classId: 'warlock', type: 'minion', rarity: 'free', cost: 1, atk: 1, hp: 1, tribe: 'demon', uncollectible: true,
    art: './assets/art/boss_archon.jpg', desc: '악마'
  },
  tok_ghoul_5: {
    id: 'tok_ghoul_5', name: '역병 구울', classId: 'druid', type: 'minion', rarity: 'free', cost: 5, atk: 5, hp: 5, uncollectible: true,
    art: './assets/art/boss_conductor.jpg', desc: ''
  },
  tok_dk_obliterate: {
    id: 'tok_dk_obliterate', name: '말살 (죽음의 기사)', classId: 'neutral', type: 'spell', rarity: 'legendary', cost: 2, uncollectible: true,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '적 하수인을 처치합니다. 내 영웅이 그 생명력만큼 피해를 입습니다.',
    effect: { type: 'obliterate' }
  },
  tok_dk_deathcoil: {
    id: 'tok_dk_deathcoil', name: '죽음의 고리', classId: 'neutral', type: 'spell', rarity: 'legendary', cost: 2, uncollectible: true,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/boss_archon.jpg',
    desc: '적에게 피해 $5를 주거나 아군 생명력을 5 회복합니다.',
    effect: { type: 'dmg_or_heal', amount: 5 }
  },
  tok_dk_army: {
    id: 'tok_dk_army', name: '사자의 군대', classId: 'neutral', type: 'spell', rarity: 'legendary', cost: 6, uncollectible: true,
    art: './assets/art/boss_archon.jpg',
    desc: '2/2 공허 해골병을 4마리 소환합니다.',
    effect: { type: 'summon_multiple', tokenId: 'tok_skeleton', count: 4 }
  }
};

export const EXPANSION_CARDS = {
  // ==================== NEW MAGE EXPANSION (SECRETS + POLYMORPH + PYROBLAST + APPRENTICE) ====================
  m_ice_block: {
    id: 'm_ice_block', name: '얼음 방패', classId: 'mage', type: 'spell', rarity: 'epic', cost: 3, isExpansion: true,
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '<b>비밀:</b> 내 영웅이 치명적인 피해를 입을 때 무효화하고 이번 턴 면역이 됩니다!',
    effect: { type: 'secret', secretId: 'ice_block' }
  },
  m_counterspell: {
    id: 'm_counterspell', name: '마법 차단', classId: 'mage', type: 'spell', rarity: 'rare', cost: 3, isExpansion: true,
    art: './assets/art/char_astra.jpg',
    desc: '<b>비밀:</b> 상대가 다음 주문을 시전할 때 그 주문을 무효화합니다.',
    effect: { type: 'secret', secretId: 'counterspell' }
  },
  m_mirror_entity: {
    id: 'm_mirror_entity', name: '거울상', classId: 'mage', type: 'spell', rarity: 'common', cost: 3, isExpansion: true,
    art: './assets/art/boss_empress.jpg',
    desc: '<b>비밀:</b> 상대가 다음 하수인을 낼 때 그 복사본을 내 전장에 소환합니다.',
    effect: { type: 'secret', secretId: 'mirror_entity' }
  },
  m_polymorph: {
    id: 'm_polymorph', name: '변이', classId: 'mage', type: 'spell', rarity: 'common', cost: 4, isExpansion: true,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/lc_star_symphony.jpg',
    desc: '적 하수인을 1/1 양으로 변이시킵니다 (죽음의 메아리 무효!).',
    effect: { type: 'transform', tokenId: 'tok_sheep' }
  },
  m_frost_nova: {
    id: 'm_frost_nova', name: '얼음 회오리', classId: 'mage', type: 'spell', rarity: 'common', cost: 3, isExpansion: true,
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '모든 적 하수인을 <b>빙결</b>시킵니다.',
    effect: { type: 'freeze_all_enemies' }
  },
  m_sorc_apprentice: {
    id: 'm_sorc_apprentice', name: '마법사의 수습생', classId: 'mage', type: 'minion', rarity: 'common', cost: 2, atk: 3, hp: 2, isExpansion: true,
    art: './assets/art/char_astra.jpg',
    desc: '내 주문의 비용이 (1) 감소합니다.',
    spellCostReduce: 1
  },
  m_pyroblast: {
    id: 'm_pyroblast', name: '불덩이 작렬', classId: 'mage', type: 'spell', rarity: 'epic', cost: 10, isExpansion: true,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/card_fireball.jpg',
    desc: '대상에게 피해를 $10 줍니다!',
    effect: { type: 'damage', amount: 10 }
  },
  m_antonidas_ex: {
    id: 'm_antonidas_ex', name: '무한 화염의 현자', classId: 'mage', type: 'minion', rarity: 'legendary', cost: 7, atk: 5, hp: 7, isExpansion: true,
    art: './assets/art/char_ignis.jpg',
    desc: '내가 주문을 시전할 때마다 내 손에 <b>화염구</b>를 1장 추가합니다!',
    onSpellCastAddCard: 'm_fireball'
  },

  // ==================== NEW PALADIN EXPANSION ====================
  p_noble_sac: {
    id: 'p_noble_sac', name: '고귀한 희생', classId: 'paladin', type: 'spell', rarity: 'common', cost: 1, isExpansion: true,
    art: './assets/art/card_paladin.jpg',
    desc: '<b>비밀:</b> 적이 공격할 때 2/1 수호병을 소환해 대신 맞게 합니다.',
    effect: { type: 'secret', secretId: 'noble_sacrifice' }
  },
  p_equality: {
    id: 'p_equality', name: '평등', classId: 'paladin', type: 'spell', rarity: 'rare', cost: 2, isExpansion: true,
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '전장의 모든 하수인의 생명력을 1로 변경합니다!',
    effect: { type: 'set_all_hp', hp: 1 }
  },
  p_muster: {
    id: 'p_muster', name: '병력 소집', classId: 'paladin', type: 'spell', rarity: 'rare', cost: 3, isExpansion: true,
    art: './assets/art/card_paladin.jpg',
    desc: '1/1 신병 3마리를 소환하고 1/4 정의의 망치를 장착합니다.',
    effect: { type: 'muster' }
  },
  p_lay_on_hands: {
    id: 'p_lay_on_hands', name: '신의 축복', classId: 'paladin', type: 'spell', rarity: 'epic', cost: 8, isExpansion: true,
    art: './assets/art/char_seraphina.jpg',
    desc: '내 영웅의 생명력을 8 회복하고 카드를 3장 뽑습니다.',
    effect: { type: 'heal_and_draw', heal: 8, draw: 3 }
  },
  p_tarim: {
    id: 'p_tarim', name: '태양지기 타림', classId: 'paladin', type: 'minion', rarity: 'legendary', cost: 6, atk: 3, hp: 7, isExpansion: true,
    keywords: ['taunt'],
    art: './assets/art/char_seraphina.jpg',
    desc: '<b>도발</b>. <b>전투의 함성:</b> 다른 모든 하수인의 공격력과 생명력을 3/3으로 변경합니다!',
    battlecry: { type: 'tarim_33' }
  },

  // ==================== NEW WARRIOR EXPANSION ====================
  w_armorsmith: {
    id: 'w_armorsmith', name: '방어구 제작자', classId: 'warrior', type: 'minion', rarity: 'rare', cost: 2, atk: 1, hp: 4, isExpansion: true,
    art: './assets/art/char_kael.jpg',
    desc: '아군 하수인이 피해를 입을 때마다 방어도를 +1 얻습니다.',
    onAllyDamagedArmor: 1
  },
  w_frothing: {
    id: 'w_frothing', name: '거품 무는 광전사', classId: 'warrior', type: 'minion', rarity: 'rare', cost: 3, atk: 2, hp: 4, isExpansion: true,
    art: './assets/art/char_kael.jpg',
    desc: '하수인이 피해를 입을 때마다 공격력 +1을 얻습니다.',
    onAnyMinionDamagedAtk: 1
  },
  w_deaths_bite: {
    id: 'w_deaths_bite', name: '죽음의 이빨', classId: 'warrior', type: 'weapon', rarity: 'common', cost: 4, atk: 4, dur: 2, isExpansion: true,
    art: './assets/art/card_axe.jpg',
    desc: '<b>죽음의 메아리:</b> 모든 하수인에게 피해를 1 줍니다.',
    deathrattle: { type: 'aoe_all_minions', amount: 1 }
  },
  w_shieldmaiden: {
    id: 'w_shieldmaiden', name: '방패 여전사', classId: 'warrior', type: 'minion', rarity: 'rare', cost: 6, atk: 5, hp: 5, isExpansion: true,
    art: './assets/art/char_seraphina.jpg',
    desc: '<b>전투의 함성:</b> 방어도를 +5 얻습니다.',
    battlecry: { type: 'gain_armor', amount: 5 }
  },
  w_gorehowl: {
    id: 'w_gorehowl', name: '피의 울음소리', classId: 'warrior', type: 'weapon', rarity: 'epic', cost: 7, atk: 7, dur: 1, isExpansion: true,
    art: './assets/art/card_axe.jpg',
    desc: '하수인을 공격할 때는 내구도 대신 공격력이 1 감소합니다!',
    gorehowl: true
  },
  w_dr_boom_hero: {
    id: 'w_dr_boom_hero', name: '강철의 파괴전차', classId: 'warrior', type: 'minion', rarity: 'legendary', cost: 7, atk: 6, hp: 8, isExpansion: true,
    keywords: ['taunt', 'rush'],
    art: './assets/art/boss_archon.jpg',
    desc: '<b>도발</b>, <b>속공</b>. <b>전투의 함성:</b> 방어도를 +7 얻고 2/1 속공 새끼용 2마리를 소환합니다.',
    battlecry: { type: 'armor_and_summon', armor: 7, tokenId: 'tok_whelp', count: 2 }
  },

  // ==================== NEW ROGUE EXPANSION (MIRACLE + BOUNCE + JADE) ====================
  r_shadowstep: {
    id: 'r_shadowstep', name: '그림자 밟기', classId: 'rogue', type: 'spell', rarity: 'common', cost: 0, isExpansion: true,
    needsTarget: true, targetFilter: 'friendly_minion',
    art: './assets/art/char_nightshade.jpg',
    desc: '아군 하수인을 내 손으로 되돌리고 그 비용을 (2) 줄입니다!',
    effect: { type: 'bounce_friendly', costReduce: 2 }
  },
  r_preparation: {
    id: 'r_preparation', name: '마음가짐', classId: 'rogue', type: 'spell', rarity: 'epic', cost: 0, isExpansion: true,
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '이번 턴에 시전하는 다음 주문의 비용이 (2) 감소합니다.',
    effect: { type: 'next_spell_discount', amount: 2 }
  },
  r_sap: {
    id: 'r_sap', name: '혼절시키기', classId: 'rogue', type: 'spell', rarity: 'common', cost: 2, isExpansion: true,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/char_nightshade.jpg',
    desc: '적 하수인을 상대방의 손으로 되돌립니다.',
    effect: { type: 'bounce_enemy', costIncrease: 0 }
  },
  r_jade_shuriken: {
    id: 'r_jade_shuriken', name: '비취 수리검', classId: 'rogue', type: 'spell', rarity: 'common', cost: 2, isExpansion: true,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/char_kagura.jpg',
    desc: '대상에게 피해 $2를 줍니다. <b>연계:</b> <b>비취 골렘</b>을 소환합니다.',
    effect: { type: 'damage_and_combo_jade', amount: 2 }
  },
  r_jade_swarmer: {
    id: 'r_jade_swarmer', name: '비취 무리꾼', classId: 'rogue', type: 'minion', rarity: 'common', cost: 2, atk: 1, hp: 1, isExpansion: true,
    art: './assets/art/char_vesper.jpg',
    desc: '<b>죽음의 메아리:</b> <b>비취 골렘</b>을 소환합니다.',
    deathrattle: { type: 'summon_jade' }
  },
  r_vanish: {
    id: 'r_vanish', name: '소멸', classId: 'rogue', type: 'spell', rarity: 'rare', cost: 6, isExpansion: true,
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '전장의 모든 하수인을 주인의 손으로 되돌립니다!',
    effect: { type: 'vanish_all' }
  },

  // ==================== CLASS 5: HUNTER (BEASTS + TRAPS + FACE BURST) ====================
  h_timber_wolf: {
    id: 'h_timber_wolf', name: '회색 늑대', classId: 'hunter', type: 'minion', rarity: 'common', cost: 1, atk: 2, hp: 1, tribe: 'beast',
    art: './assets/art/char_kagura.jpg',
    desc: '야수. <b>전투의 함성:</b> 내 다른 모든 야수에게 공격력 +1 부여.',
    battlecry: { type: 'buff_tribe', tribe: 'beast', atk: 1, hp: 0 }
  },
  h_alleycat: {
    id: 'h_alleycat', name: '길고양이', classId: 'hunter', type: 'minion', rarity: 'common', cost: 1, atk: 2, hp: 1, tribe: 'beast',
    art: './assets/art/char_vesper.jpg',
    desc: '야수. <b>전투의 함성:</b> 1/1 <b>돌진</b> 사냥개 1마리를 추가로 소환합니다.',
    battlecry: { type: 'summon_multiple', tokenId: 'tok_hound', count: 1 }
  },
  h_explosive_trap: {
    id: 'h_explosive_trap', name: '폭발의 덫', classId: 'hunter', type: 'spell', rarity: 'common', cost: 2, isExpansion: true,
    art: './assets/art/card_fireball.jpg',
    desc: '<b>비밀:</b> 적이 내 영웅을 공격할 때 모든 적에게 피해를 2 줍니다.',
    effect: { type: 'secret', secretId: 'explosive_trap' }
  },
  h_freezing_trap: {
    id: 'h_freezing_trap', name: '빙결의 덫', classId: 'hunter', type: 'spell', rarity: 'common', cost: 2, isExpansion: true,
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '<b>비밀:</b> 적 하수인이 공격할 때 손으로 되돌리고 비용을 (2) 늘립니다.',
    effect: { type: 'secret', secretId: 'freezing_trap' }
  },
  h_quick_shot: {
    id: 'h_quick_shot', name: '속사', classId: 'hunter', type: 'spell', rarity: 'common', cost: 2,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/card_axe.jpg',
    desc: '대상에게 피해를 $4 줍니다. 내 손이 비어있으면 카드를 1장 뽑습니다.',
    effect: { type: 'quick_shot', amount: 4 }
  },
  h_animal_companion: {
    id: 'h_animal_companion', name: '야생의 벗', classId: 'hunter', type: 'spell', rarity: 'common', cost: 3,
    art: './assets/art/char_kagura.jpg',
    desc: '강력한 야수 동료(4/2 돌진 또는 4/4 도발)를 소환합니다.',
    effect: { type: 'animal_companion' }
  },
  h_kill_command: {
    id: 'h_kill_command', name: '살상 명령', classId: 'hunter', type: 'spell', rarity: 'common', cost: 3,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/card_fireball.jpg',
    desc: '대상에게 피해를 $3 줍니다. 야수를 조종 중이면 대신 피해 $5!',
    effect: { type: 'kill_command', amount: 3, beastAmount: 5 }
  },
  h_eaglehorn_bow: {
    id: 'h_eaglehorn_bow', name: '독수리뿔 장궁', classId: 'hunter', type: 'weapon', rarity: 'rare', cost: 3, atk: 3, dur: 3,
    art: './assets/art/lc_astral_edge.jpg',
    desc: '강력한 사냥꾼의 3/3 장궁입니다.'
  },
  h_unleash_hounds: {
    id: 'h_unleash_hounds', name: '개들을 풀어라', classId: 'hunter', type: 'spell', rarity: 'common', cost: 3, isExpansion: true,
    art: './assets/art/card_axe.jpg',
    desc: '적 하수인 하나당 1/1 <b>돌진</b> 사냥개를 1마리 소환합니다!',
    effect: { type: 'unleash_hounds' }
  },
  h_houndmaster: {
    id: 'h_houndmaster', name: '사냥개 조련사', classId: 'hunter', type: 'minion', rarity: 'common', cost: 4, atk: 4, hp: 5,
    art: './assets/art/char_kael.jpg',
    desc: '<b>전투의 함성:</b> 무작위 아군 야수에게 +2/+2와 <b>도발</b>을 부여합니다.',
    battlecry: { type: 'buff_random_beast', atk: 2, hp: 2, taunt: true }
  },
  h_highmane: {
    id: 'h_highmane', name: '사바나 사자', classId: 'hunter', type: 'minion', rarity: 'rare', cost: 6, atk: 7, hp: 6, tribe: 'beast',
    art: './assets/art/card_dragon.jpg',
    desc: '야수. <b>죽음의 메아리:</b> 2/2 하이에나를 2마리 소환합니다.',
    deathrattle: { type: 'summon_multiple', tokenId: 'tok_hyena', count: 2 }
  },
  h_king_krush: {
    id: 'h_king_krush', name: '왕 크루쉬', classId: 'hunter', type: 'minion', rarity: 'legendary', cost: 8, atk: 8, hp: 8, tribe: 'beast', isExpansion: true,
    keywords: ['charge'],
    art: './assets/art/card_dragon.jpg',
    desc: '야수. <b>돌진</b>. 전장을 짓밟는 8/8 야수 군주!',
  },

  // ==================== CLASS 6: PRIEST (HEAL + SHADOW REMOVAL + MIND CONTROL + VELEN) ====================
  pr_northshire: {
    id: 'pr_northshire', name: '북녘골 성직자', classId: 'priest', type: 'minion', rarity: 'common', cost: 1, atk: 2, hp: 3,
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>전투의 함성:</b> 내 영웅 생명력을 2 회복하고 카드를 1장 뽑습니다.',
    battlecry: { type: 'heal_and_draw', heal: 2, draw: 1 }
  },
  pr_pw_shield: {
    id: 'pr_pw_shield', name: '신의 권능: 보호막', classId: 'priest', type: 'spell', rarity: 'common', cost: 1,
    needsTarget: true, targetFilter: 'friendly_minion',
    art: './assets/art/lc_star_symphony.jpg',
    desc: '아군 하수인에게 생명력 +3을 부여하고 카드를 1장 뽑습니다.',
    effect: { type: 'buff_and_draw', atk: 0, hp: 3, draw: 1 }
  },
  pr_sw_pain: {
    id: 'pr_sw_pain', name: '어둠의 권능: 고통', classId: 'priest', type: 'spell', rarity: 'common', cost: 2,
    needsTarget: true, targetFilter: 'enemy_minion_atk_le3',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '공격력이 3 이하인 적 하수인을 즉시 처치합니다.',
    effect: { type: 'destroy' }
  },
  pr_sw_death: {
    id: 'pr_sw_death', name: '어둠의 권능: 죽음', classId: 'priest', type: 'spell', rarity: 'common', cost: 2,
    needsTarget: true, targetFilter: 'enemy_minion_atk_ge5',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '공격력이 5 이상인 적 하수인을 즉시 처치합니다.',
    effect: { type: 'destroy' }
  },
  pr_mind_blast: {
    id: 'pr_mind_blast', name: '정신 분열', classId: 'priest', type: 'spell', rarity: 'common', cost: 2, isExpansion: true,
    art: './assets/art/boss_conductor.jpg',
    desc: '적 영웅에게 피해를 $5 줍니다!',
    effect: { type: 'enemy_hero_spell_dmg', amount: 5 }
  },
  pr_dark_cultist: {
    id: 'pr_dark_cultist', name: '어둠의 이교도', classId: 'priest', type: 'minion', rarity: 'common', cost: 3, atk: 3, hp: 5,
    art: './assets/art/boss_conductor.jpg',
    desc: '<b>죽음의 메아리:</b> 무작위 아군 하수인에게 생명력 +3 부여.',
    deathrattle: { type: 'buff_random_ally', atk: 0, hp: 3 }
  },
  pr_holy_nova: {
    id: 'pr_holy_nova', name: '신성한 폭발', classId: 'priest', type: 'spell', rarity: 'common', cost: 4,
    art: './assets/art/lc_star_symphony.jpg',
    desc: '모든 적 하수인에게 피해를 $2 주고 모든 아군 생명력을 3 회복합니다.',
    effect: { type: 'holy_nova', dmg: 2, heal: 3 }
  },
  pr_dragonfire: {
    id: 'pr_dragonfire', name: '용숨결 물약', classId: 'priest', type: 'spell', rarity: 'epic', cost: 6, isExpansion: true,
    art: './assets/art/card_fireball.jpg',
    desc: '용족이 아닌 모든 하수인에게 피해를 $5 줍니다!',
    effect: { type: 'dragonfire', amount: 5 }
  },
  pr_entomb: {
    id: 'pr_entomb', name: '생매장', classId: 'priest', type: 'spell', rarity: 'rare', cost: 6, isExpansion: true,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/boss_archon.jpg',
    desc: '적 하수인을 제거하고 내 손에 그 카드를 가져옵니다!',
    effect: { type: 'entomb' }
  },
  pr_mind_control: {
    id: 'pr_mind_control', name: '정신 지배', classId: 'priest', type: 'spell', rarity: 'epic', cost: 9, isExpansion: true,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/boss_conductor.jpg',
    desc: '적 하수인 하나의 조종권을 영구히 빼앗습니다!',
    effect: { type: 'mind_control' }
  },
  pr_velen: {
    id: 'pr_velen', name: '예언자 벨렌', classId: 'priest', type: 'minion', rarity: 'legendary', cost: 6, atk: 6, hp: 7, isExpansion: true,
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>주문 공격력 +3</b>. <b>전투의 함성:</b> 내 영웅의 생명력을 6 회복합니다.',
    spellDamage: 3,
    battlecry: { type: 'heal_hero', amount: 6 }
  },

  // ==================== CLASS 7: WARLOCK (DEMONS + SELF-DMG + BOARD CLEARS + GIANTS) ====================
  wl_voidwalker: {
    id: 'wl_voidwalker', name: '공허 방랑자', classId: 'warlock', type: 'minion', rarity: 'common', cost: 1, atk: 1, hp: 4, tribe: 'demon',
    keywords: ['taunt'],
    art: './assets/art/boss_archon.jpg',
    desc: '악마. <b>도발</b>'
  },
  wl_flame_imp: {
    id: 'wl_flame_imp', name: '화염 임프', classId: 'warlock', type: 'minion', rarity: 'common', cost: 1, atk: 3, hp: 2, tribe: 'demon',
    art: './assets/art/card_fireball.jpg',
    desc: '악마. <b>전투의 함성:</b> 내 영웅에게 피해를 1 줍니다.',
    battlecry: { type: 'dmg_own_hero', amount: 1 }
  },
  wl_mortal_coil: {
    id: 'wl_mortal_coil', name: '죽음의 고리 (흑마)', classId: 'warlock', type: 'spell', rarity: 'common', cost: 1,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '적 하수인에게 피해를 $2 줍니다. 이 피해로 처치하면 카드를 1장 뽑습니다.',
    effect: { type: 'mortal_coil', amount: 2 }
  },
  wl_darkbomb: {
    id: 'wl_darkbomb', name: '어둠의 폭탄', classId: 'warlock', type: 'spell', rarity: 'common', cost: 2,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '대상에게 피해를 $3 줍니다.',
    effect: { type: 'damage', amount: 3 }
  },
  wl_defile: {
    id: 'wl_defile', name: '모독', classId: 'warlock', type: 'spell', rarity: 'rare', cost: 2, isExpansion: true,
    art: './assets/art/boss_archon.jpg',
    desc: '모든 하수인에게 피해를 $1 줍니다. 하수인이 죽으면 다시 시전합니다!',
    effect: { type: 'defile', amount: 1 }
  },
  wl_imp_gang: {
    id: 'wl_imp_gang', name: '임프 두목', classId: 'warlock', type: 'minion', rarity: 'common', cost: 3, atk: 2, hp: 4, tribe: 'demon',
    art: './assets/art/char_ignis.jpg',
    desc: '악마. <b>죽음의 메아리:</b> 1/1 공허 임프를 2마리 소환합니다.',
    deathrattle: { type: 'summon_multiple', tokenId: 'tok_imp', count: 2 }
  },
  wl_hellfire: {
    id: 'wl_hellfire', name: '지옥불길', classId: 'warlock', type: 'spell', rarity: 'common', cost: 3,
    art: './assets/art/card_fireball.jpg',
    desc: '모든 하수인과 적 영웅에게 피해를 $3 주고, 내 영웅에게 피해를 2 줍니다!',
    effect: { type: 'hellfire', amount: 3, selfDmg: 2 }
  },
  wl_doomguard: {
    id: 'wl_doomguard', name: '파멸수호병', classId: 'warlock', type: 'minion', rarity: 'rare', cost: 5, atk: 5, hp: 7, tribe: 'demon', isExpansion: true,
    keywords: ['charge'],
    art: './assets/art/boss_archon.jpg',
    desc: '악마. <b>돌진</b>. <b>전투의 함성:</b> 내 손에서 무작위 카드 1장을 버립니다.',
    battlecry: { type: 'discard_random', count: 1 }
  },
  wl_siphon_soul: {
    id: 'wl_siphon_soul', name: '영혼 착취', classId: 'warlock', type: 'spell', rarity: 'rare', cost: 4,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/lc_void_eclipse.jpg',
    desc: '적 하수인을 처치하고 내 영웅의 생명력을 6 회복합니다.',
    effect: { type: 'destroy_and_heal', heal: 6 }
  },
  wl_twisting_nether: {
    id: 'wl_twisting_nether', name: '뒤틀린 황천', classId: 'warlock', type: 'spell', rarity: 'epic', cost: 8, isExpansion: true,
    art: './assets/art/boss_archon.jpg',
    desc: '전장의 <b>모든 하수인</b>을 즉시 처치합니다!',
    effect: { type: 'destroy_all_minions' }
  },
  wl_jaraxxus: {
    id: 'wl_jaraxxus', name: '군주 자락서스', classId: 'warlock', type: 'minion', rarity: 'legendary', cost: 8, atk: 7, hp: 7, tribe: 'demon', isExpansion: true,
    keywords: ['lifesteal'],
    art: './assets/art/char_ignis.jpg',
    desc: '악마. <b>생명력 흡수</b>. <b>전투의 함성:</b> 3/5 피의 격노 무기를 장착하고 방어도 +5!',
    battlecry: { type: 'jaraxxus_pack' }
  },

  // ==================== CLASS 8: DRUID (MANA RAMP + JADE + SWIPE + UI) ====================
  d_innervate: {
    id: 'd_innervate', name: '정신 자극', classId: 'druid', type: 'spell', rarity: 'common', cost: 0,
    art: './assets/art/lc_star_symphony.jpg',
    desc: '이번 턴에만 사용할 수 있는 마나 수정을 2개 얻습니다!',
    effect: { type: 'temp_mana', amount: 2 }
  },
  d_jade_idol: {
    id: 'd_jade_idol', name: '비취 우상', classId: 'druid', type: 'spell', rarity: 'rare', cost: 1, isExpansion: true,
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>비취 골렘</b>을 소환하고 내 덱에 비취 우상을 1장 섞어 넣습니다!',
    effect: { type: 'jade_idol' }
  },
  d_wild_growth: {
    id: 'd_wild_growth', name: '급속 성장', classId: 'druid', type: 'spell', rarity: 'common', cost: 2,
    art: './assets/art/char_vesper.jpg',
    desc: '영구히 빈 마나 수정을 +1 얻습니다 (10 초과 가능!).',
    effect: { type: 'ramp_mana', amount: 1 }
  },
  d_wrath: {
    id: 'd_wrath', name: '천벌', classId: 'druid', type: 'spell', rarity: 'common', cost: 2,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/card_fireball.jpg',
    desc: '적 하수인에게 피해를 $3 줍니다. 처치하면 카드를 1장 뽑습니다.',
    effect: { type: 'mortal_coil', amount: 3 }
  },
  d_jade_blossom: {
    id: 'd_jade_blossom', name: '비취 꽃', classId: 'druid', type: 'spell', rarity: 'common', cost: 3, isExpansion: true,
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>비취 골렘</b>을 소환하고 빈 마나 수정을 +1 얻습니다 (10 초과 가능!).',
    effect: { type: 'jade_ramp' }
  },
  d_savage_roar: {
    id: 'd_savage_roar', name: '야생의 포효', classId: 'druid', type: 'spell', rarity: 'common', cost: 3, isExpansion: true,
    art: './assets/art/card_axe.jpg',
    desc: '이번 턴에 내 영웅과 모든 아군 하수인의 공격력 +2!',
    effect: { type: 'savage_roar', atk: 2 }
  },
  d_swipe: {
    id: 'd_swipe', name: '휘둘러치기', classId: 'druid', type: 'spell', rarity: 'common', cost: 4,
    needsTarget: true, targetFilter: 'enemy_any',
    art: './assets/art/card_axe.jpg',
    desc: '적 하나에게 피해 $4를 주고, 다른 모든 적에게 피해 $1을 줍니다.',
    effect: { type: 'swipe', main: 4, splash: 1 }
  },
  d_druid_claw: {
    id: 'd_druid_claw', name: '발톱의 드루이드', classId: 'druid', type: 'minion', rarity: 'common', cost: 5, atk: 5, hp: 7, tribe: 'beast',
    keywords: ['taunt'],
    art: './assets/art/char_vesper.jpg',
    desc: '야수. <b>도발</b>'
  },
  d_jade_behemoth: {
    id: 'd_jade_behemoth', name: '비취 거수', classId: 'druid', type: 'minion', rarity: 'common', cost: 6, atk: 3, hp: 6, isExpansion: true,
    keywords: ['taunt'],
    art: './assets/art/boss_archon.jpg',
    desc: '<b>도발</b>. <b>전투의 함성:</b> <b>비취 골렘</b>을 소환합니다.',
    battlecry: { type: 'summon_jade' }
  },
  d_ancient_lore: {
    id: 'd_ancient_lore', name: '지식의 고대정령', classId: 'druid', type: 'minion', rarity: 'epic', cost: 6, atk: 6, hp: 6,
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>전투의 함성:</b> 카드를 2장 뽑고 내 영웅 생명력을 5 회복합니다.',
    battlecry: { type: 'heal_and_draw', heal: 5, draw: 2 }
  },
  d_ultimate_infestation: {
    id: 'd_ultimate_infestation', name: '궁극의 역병', classId: 'druid', type: 'spell', rarity: 'epic', cost: 10, isExpansion: true,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/boss_conductor.jpg',
    desc: '피해 $5, 방어도 +5, 5/5 구울 소환, 카드 5장 드로우!',
    effect: { type: 'ultimate_infestation' }
  },
  d_cenarius: {
    id: 'd_cenarius', name: '세나리우스', classId: 'druid', type: 'minion', rarity: 'legendary', cost: 8, atk: 5, hp: 8, isExpansion: true,
    art: './assets/art/char_vesper.jpg',
    desc: '<b>전투의 함성:</b> 다른 모든 아군 하수인에게 +2/+2를 부여합니다!',
    battlecry: { type: 'buff_all_allies', atk: 2, hp: 2 }
  },

  // ==================== CLASS 9: SHAMAN (HEX + LIGHTNING + JADE + BLOODLUST + AL'AKIR) ====================
  s_lightning_bolt: {
    id: 's_lightning_bolt', name: '번개 화살', classId: 'shaman', type: 'spell', rarity: 'common', cost: 1,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/lc_star_symphony.jpg',
    desc: '대상에게 피해를 $4 줍니다.',
    effect: { type: 'damage', amount: 4 }
  },
  s_totem_golem: {
    id: 's_totem_golem', name: '토템 골렘', classId: 'shaman', type: 'minion', rarity: 'common', cost: 2, atk: 3, hp: 4,
    keywords: ['taunt'],
    art: './assets/art/boss_leviathan.jpg',
    desc: '<b>도발</b>. 초반을 장악하는 2코스트 3/4 정령 토템!'
  },
  s_maelstrom: {
    id: 's_maelstrom', name: '혼돈의 소용돌이 차원문', classId: 'shaman', type: 'spell', rarity: 'rare', cost: 2, isExpansion: true,
    art: './assets/art/boss_leviathan.jpg',
    desc: '모든 적 하수인에게 피해를 $1 주고 1/2 불타는 토템을 소환합니다.',
    effect: { type: 'aoe_and_summon', amount: 1, tokenId: 'tok_totem_searing' }
  },
  s_hex: {
    id: 's_hex', name: '사술', classId: 'shaman', type: 'spell', rarity: 'common', cost: 3, isExpansion: true,
    needsTarget: true, targetFilter: 'enemy_minion',
    art: './assets/art/lc_frozen_oath.jpg',
    desc: '적 하수인을 0/1 <b>도발</b> 개구리로 변이시킵니다!',
    effect: { type: 'transform', tokenId: 'tok_frog' }
  },
  s_lightning_storm: {
    id: 's_lightning_storm', name: '번개 폭풍', classId: 'shaman', type: 'spell', rarity: 'rare', cost: 3,
    art: './assets/art/boss_leviathan.jpg',
    desc: '모든 적 하수인에게 피해를 $4 줍니다.',
    effect: { type: 'aoe_enemies', amount: 4 }
  },
  s_jade_lightning: {
    id: 's_jade_lightning', name: '비취 번개', classId: 'shaman', type: 'spell', rarity: 'common', cost: 4, isExpansion: true,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/char_lunaria.jpg',
    desc: '대상에게 피해 $4를 주고 <b>비취 골렘</b>을 소환합니다!',
    effect: { type: 'damage_and_jade', amount: 4 }
  },
  s_jade_claws: {
    id: 's_jade_claws', name: '비취 발톱', classId: 'shaman', type: 'weapon', rarity: 'rare', cost: 2, atk: 2, dur: 2, isExpansion: true,
    art: './assets/art/lc_astral_edge.jpg',
    desc: '<b>전투의 함성:</b> <b>비취 골렘</b>을 소환합니다.',
    battlecry: { type: 'summon_jade' }
  },
  s_bloodlust: {
    id: 's_bloodlust', name: '피의 욕망', classId: 'shaman', type: 'spell', rarity: 'common', cost: 5, isExpansion: true,
    art: './assets/art/card_fireball.jpg',
    desc: '이번 턴에 모든 아군 하수인의 공격력 +3!',
    effect: { type: 'bloodlust', atk: 3 }
  },
  s_fire_elem: {
    id: 's_fire_elem', name: '불의 정령', classId: 'shaman', type: 'minion', rarity: 'common', cost: 5, atk: 5, hp: 5,
    needsTarget: true, targetFilter: 'any',
    art: './assets/art/card_fireball.jpg',
    desc: '<b>전투의 함성:</b> 대상에게 피해를 4 줍니다.',
    battlecry: { type: 'target_dmg', amount: 4 }
  },
  s_alakir: {
    id: 's_alakir', name: '바람의 군주 알아키르', classId: 'shaman', type: 'minion', rarity: 'legendary', cost: 8, atk: 3, hp: 6, isExpansion: true,
    keywords: ['charge', 'divineShield', 'taunt', 'windfury'],
    art: './assets/art/boss_leviathan.jpg',
    desc: '<b>돌진</b>, <b>질풍</b>, <b>천상의 보호막</b>, <b>도발</b>!'
  },

  // ==================== NEUTRAL ICONIC EXPANSION (MURLOCS + TECH + HIGHLANDER + OLD GODS + DRAGONS + GIANTS) ====================
  n_murloc_tidecaller: {
    id: 'n_murloc_tidecaller', name: '멀록 파도술사', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 1, atk: 1, hp: 2, tribe: 'murloc', isExpansion: true,
    art: './assets/art/boss_leviathan.jpg',
    desc: '멀록. 멀록이 소환될 때마다 공격력 +1을 얻습니다.',
    onMurlocSummonAtk: 1
  },
  n_murloc_tidehunter: {
    id: 'n_murloc_tidehunter', name: '멀록 바다사냥꾼', classId: 'neutral', type: 'minion', rarity: 'common', cost: 2, atk: 2, hp: 1, tribe: 'murloc', isExpansion: true,
    art: './assets/art/boss_leviathan.jpg',
    desc: '멀록. <b>전투의 함성:</b> 1/1 멀록 1마리를 추가로 소환합니다.',
    battlecry: { type: 'summon_murloc_scout' }
  },
  n_murloc_warleader: {
    id: 'n_murloc_warleader', name: '멀록 전투대장', classId: 'neutral', type: 'minion', rarity: 'epic', cost: 3, atk: 3, hp: 3, tribe: 'murloc', isExpansion: true,
    art: './assets/art/boss_leviathan.jpg',
    desc: '멀록. <b>전투의 함성:</b> 다른 모든 아군 멀록에게 +2/+1을 부여합니다!',
    battlecry: { type: 'buff_tribe', tribe: 'murloc', atk: 2, hp: 1 }
  },
  n_old_murk_eye: {
    id: 'n_old_murk_eye', name: '늙은 거먹눈 멀록', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 4, atk: 2, hp: 4, tribe: 'murloc', isExpansion: true,
    keywords: ['charge'],
    art: './assets/art/boss_leviathan.jpg',
    desc: '멀록. <b>돌진</b>. <b>전투의 함성:</b> 전장의 다른 멀록 하나당 공격력 +1!',
    battlecry: { type: 'murk_eye_buff' }
  },
  n_doomsayer: {
    id: 'n_doomsayer', name: '파멸의 예언자', classId: 'neutral', type: 'minion', rarity: 'epic', cost: 2, atk: 0, hp: 7, isExpansion: true,
    art: './assets/art/boss_archon.jpg',
    desc: '<b>내 턴 시작 시:</b> 전장의 <b>모든 하수인</b>을 처치합니다!',
    startOfTurnDoom: true
  },
  n_knife_juggler: {
    id: 'n_knife_juggler', name: '단검 곡예사', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 2, atk: 3, hp: 2, isExpansion: true,
    art: './assets/art/char_kagura.jpg',
    desc: '내가 하수인을 소환할 때마다 무작위 적에게 피해를 1 줍니다.',
    knifeJuggler: true
  },
  n_beckoner_evil: {
    id: 'n_beckoner_evil', name: '악의 소환사', classId: 'neutral', type: 'minion', rarity: 'common', cost: 2, atk: 2, hp: 3, isExpansion: true,
    art: './assets/art/boss_conductor.jpg',
    desc: '<b>전투의 함성:</b> 내 <b>크툰</b>에게 어디에 있든 +2/+2를 부여합니다.',
    battlecry: { type: 'buff_cthun', amount: 2 }
  },
  n_disciple_cthun: {
    id: 'n_disciple_cthun', name: '크툰의 사도', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 3, atk: 2, hp: 1, isExpansion: true,
    art: './assets/art/boss_archon.jpg',
    desc: '<b>전투의 함성:</b> 무작위 적에게 피해 2를 주고 내 <b>크툰</b>에게 +2/+2 부여.',
    battlecry: { type: 'cthun_disciple', dmg: 2, buff: 2 }
  },
  n_brann: {
    id: 'n_brann', name: '브란 브론즈비어드', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 3, atk: 2, hp: 4, isExpansion: true,
    art: './assets/art/char_kael.jpg',
    desc: '내 <b>전투의 함성</b> 효과가 <b>2번</b> 발동합니다!',
    doubleBattlecry: true
  },
  n_zephrys: {
    id: 'n_zephrys', name: '위대한 제프리스', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 2, atk: 3, hp: 2, isExpansion: true,
    art: './assets/art/lc_star_symphony.jpg',
    desc: '<b>하이랜더:</b> 내 덱에 중복 카드가 없으면 전설/핵심 주문 중 1장을 비용 -2로 발견!',
    battlecry: { type: 'highlander_wish' }
  },
  n_barnes_spirit: {
    id: 'n_barnes_spirit', name: '비취 정령', classId: 'neutral', type: 'minion', rarity: 'common', cost: 4, atk: 2, hp: 3, isExpansion: true,
    art: './assets/art/char_lunaria.jpg',
    desc: '<b>전투의 함성:</b> <b>비취 골렘</b>을 소환합니다.',
    battlecry: { type: 'summon_jade' }
  },
  n_loatheb: {
    id: 'n_loatheb', name: '로데브', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 5, atk: 5, hp: 5, isExpansion: true,
    art: './assets/art/boss_archon.jpg',
    desc: '<b>전투의 함성:</b> 다음 턴 상대방의 모든 주문 비용이 (5) 증가합니다!',
    battlecry: { type: 'loatheb_lock' }
  },
  n_antique_healbot: {
    id: 'n_antique_healbot', name: '낡은 치유로봇', classId: 'neutral', type: 'minion', rarity: 'common', cost: 5, atk: 3, hp: 3, isExpansion: true,
    art: './assets/art/char_vesper.jpg',
    desc: '<b>전투의 함성:</b> 내 영웅의 생명력을 8 회복합니다.',
    battlecry: { type: 'heal_hero', amount: 8 }
  },
  n_reno: {
    id: 'n_reno', name: '리노 잭슨', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 6, atk: 4, hp: 6, isExpansion: true,
    art: './assets/art/char_seraphina.jpg',
    desc: '<b>하이랜더:</b> 내 덱에 중복 카드가 없으면 내 영웅의 생명력을 <b>완전히 회복</b>합니다!',
    battlecry: { type: 'highlander_full_heal' }
  },
  n_emperor_thaurissan: {
    id: 'n_emperor_thaurissan', name: '제왕 타우릿산', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 6, atk: 5, hp: 5, isExpansion: true,
    art: './assets/art/char_ignis.jpg',
    desc: '<b>내 턴 종료 시:</b> 내 손에 있는 모든 카드의 비용을 (1) 줄입니다!',
    endOfTurnDiscountHand: 1
  },
  n_aya: {
    id: 'n_aya', name: '아이야 블랙포우', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 6, atk: 5, hp: 3, isExpansion: true,
    art: './assets/art/char_kagura.jpg',
    desc: '<b>전투의 함성 & 죽음의 메아리:</b> <b>비취 골렘</b>을 소환합니다!',
    battlecry: { type: 'summon_jade' },
    deathrattle: { type: 'summon_jade' }
  },
  n_auctioneer: {
    id: 'n_auctioneer', name: '가젯잔 경매인', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 6, atk: 4, hp: 4, isExpansion: true,
    art: './assets/art/char_astra.jpg',
    desc: '내가 주문을 시전할 때마다 카드를 1장 뽑습니다!',
    onSpellCastDraw: 1
  },
  n_lich_king_card: {
    id: 'n_lich_king_card', name: '리치 왕', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 8, atk: 8, hp: 8, isExpansion: true,
    keywords: ['taunt'],
    art: './assets/art/boss_archon.jpg',
    desc: '<b>도발</b>. <b>내 턴 종료 시:</b> 강력한 죽음의 기사 카드를 1장 손에 추가합니다!',
    endOfTurnDkCard: true
  },
  n_malygos: {
    id: 'n_malygos', name: '말리고스', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 9, atk: 4, hp: 12, tribe: 'dragon', isExpansion: true,
    spellDamage: 5,
    art: './assets/art/card_dragon.jpg',
    desc: '용족. <b>주문 공격력 +5</b>! 주문 원턴킬의 핵심 거룡!'
  },
  n_ysera: {
    id: 'n_ysera', name: '이세라', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 9, atk: 4, hp: 12, tribe: 'dragon', isExpansion: true,
    art: './assets/art/card_dragon.jpg',
    desc: '용족. <b>내 턴 종료 시:</b> 0코 꿈의 카드(화염구/얼음 화살/하늘빛 비룡 중 1장)를 손에 추가합니다.',
    endOfTurnDream: true
  },
  n_dq_alex: {
    id: 'n_dq_alex', name: '용의 여왕 알렉스트라자', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 9, atk: 8, hp: 8, tribe: 'dragon', isExpansion: true,
    art: './assets/art/card_dragon.jpg',
    desc: '용족. <b>하이랜더:</b> 덱에 중복이 없으면 비용 (0)인 무작위 전설 용 2장을 손에 추가!',
    battlecry: { type: 'highlander_dragons' }
  },
  n_deathwing: {
    id: 'n_deathwing', name: '데스윙', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 10, atk: 12, hp: 12, tribe: 'dragon', isExpansion: true,
    art: './assets/art/card_dragon.jpg',
    desc: '용족. <b>전투의 함성:</b> 다른 모든 하수인을 처치하고 내 손패를 모두 버립니다!',
    battlecry: { type: 'deathwing' }
  },
  n_cthun: {
    id: 'n_cthun', name: '크툰', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 10, atk: 6, hp: 6, isExpansion: true,
    art: './assets/art/boss_conductor.jpg',
    desc: '<b>전투의 함성:</b> 이 하수인의 공격력만큼 모든 적에게 피해를 무작위로 나누어 줍니다!',
    isCthun: true,
    battlecry: { type: 'cthun_blast' }
  },
  n_yogg: {
    id: 'n_yogg', name: '요그사론', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 10, atk: 7, hp: 5, isExpansion: true,
    art: './assets/art/boss_leviathan.jpg',
    desc: '<b>전투의 함성:</b> 이번 게임에서 내가 시전한 주문 수만큼 무작위 혼돈 주문을 연사합니다!',
    battlecry: { type: 'yogg_storm' }
  },
  n_mountain_giant: {
    id: 'n_mountain_giant', name: '산악 거인', classId: 'neutral', type: 'minion', rarity: 'epic', cost: 12, atk: 8, hp: 8, isExpansion: true,
    art: './assets/art/boss_empress.jpg',
    desc: '내 손에 있는 다른 카드 1장마다 비용이 (1) 감소합니다!',
    costReducePerHand: 1
  },
  n_molten_giant: {
    id: 'n_molten_giant', name: '용암 거인', classId: 'neutral', type: 'minion', rarity: 'epic', cost: 20, atk: 8, hp: 8, isExpansion: true,
    art: './assets/art/card_fireball.jpg',
    desc: '내 영웅이 잃은 생명력 1마다 비용이 (1) 감소합니다!',
    costReducePerMissingHp: 1
  }
};

export const EXPANSION_DEFAULT_DECKS = {
  hunter: [
    'h_timber_wolf', 'h_timber_wolf', 'h_alleycat', 'h_alleycat', 'n_leper', 'n_leper',
    'h_quick_shot', 'h_quick_shot', 'n_loot_hoarder', 'n_loot_hoarder',
    'h_animal_companion', 'h_animal_companion', 'h_kill_command', 'h_kill_command', 'h_eaglehorn_bow', 'h_eaglehorn_bow', 'n_spider_tank',
    'h_houndmaster', 'h_houndmaster', 'n_senjin', 'n_chillwind', 'n_venom_assassin',
    'n_sludge_belcher', 'n_azure_drake', 'n_zilliax', 'n_leeroy',
    'h_highmane', 'h_highmane', 'n_dr_boom', 'n_ragnaros'
  ],
  priest: [
    'pr_northshire', 'pr_northshire', 'pr_pw_shield', 'pr_pw_shield', 'n_squire',
    'pr_sw_pain', 'pr_sw_pain', 'n_loot_hoarder', 'n_loot_hoarder', 'n_thalnos',
    'pr_sw_death', 'pr_sw_death', 'pr_dark_cultist', 'pr_dark_cultist', 'n_spider_tank', 'n_harvest_golem',
    'pr_holy_nova', 'pr_holy_nova', 'n_senjin', 'n_senjin', 'n_chillwind', 'n_venom_assassin',
    'n_sludge_belcher', 'n_azure_drake', 'n_azure_drake', 'n_zilliax',
    'n_sylvanas', 'n_dr_boom', 'n_ragnaros', 'n_alexstrasza'
  ],
  warlock: [
    'wl_voidwalker', 'wl_voidwalker', 'wl_flame_imp', 'wl_flame_imp', 'wl_mortal_coil', 'wl_mortal_coil',
    'wl_darkbomb', 'wl_darkbomb', 'n_loot_hoarder', 'n_loot_hoarder', 'n_acidic_ooze',
    'wl_imp_gang', 'wl_imp_gang', 'n_spider_tank', 'n_harvest_golem', 'n_harvest_golem',
    'wl_hellfire', 'wl_hellfire', 'n_senjin', 'n_chillwind', 'n_venom_assassin',
    'wl_siphon_soul', 'wl_siphon_soul', 'n_sludge_belcher', 'n_azure_drake', 'n_zilliax', 'n_leeroy',
    'n_sylvanas', 'n_dr_boom', 'n_ragnaros'
  ],
  druid: [
    'd_innervate', 'd_innervate', 'n_squire', 'n_squire',
    'd_wild_growth', 'd_wild_growth', 'd_wrath', 'd_wrath', 'n_loot_hoarder', 'n_loot_hoarder',
    'n_spider_tank', 'n_spider_tank', 'n_harvest_golem', 'n_harvest_golem',
    'd_swipe', 'd_swipe', 'n_senjin', 'n_senjin', 'n_chillwind', 'n_venom_assassin',
    'd_druid_claw', 'd_druid_claw', 'n_azure_drake', 'n_azure_drake', 'n_zilliax',
    'n_sylvanas', 'd_ancient_lore', 'd_ancient_lore', 'n_dr_boom', 'n_ragnaros'
  ],
  shaman: [
    's_lightning_bolt', 's_lightning_bolt', 'n_squire', 'n_squire',
    's_totem_golem', 's_totem_golem', 'n_loot_hoarder', 'n_loot_hoarder', 'n_thalnos', 'n_acidic_ooze',
    's_lightning_storm', 's_lightning_storm', 'n_spider_tank', 'n_spider_tank', 'n_harvest_golem', 'n_harvest_golem',
    'n_senjin', 'n_senjin', 'n_chillwind', 'n_venom_assassin', 'n_venom_assassin',
    'n_sludge_belcher', 'n_azure_drake', 'n_azure_drake', 'n_zilliax',
    's_fire_elem', 's_fire_elem', 'n_sylvanas', 'n_dr_boom', 'n_ragnaros'
  ]
};
