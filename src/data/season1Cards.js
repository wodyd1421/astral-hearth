// ASTRAL HEARTH — Season I (Updates 1~5 · v5.0~v5.4):
// 10th Class Death Knight (Corpses), 10 Locations, 10 Legendary Quests + Rewards,
// 4 New Keywords (Stealth, Reflect, Reborn, Spellburst), 6 Colossal Legendaries & Tradeable!

const ART = {
  dkHero: './assets/art/hero_dk_class.jpg',
  dkMage: './assets/art/dk_mage.jpg',
  dkPal: './assets/art/dk_paladin.jpg',
  dkWar: './assets/art/dk_warrior.jpg',
  dkRog: './assets/art/dk_rogue.jpg',
  dkHun: './assets/art/dk_hunter.jpg',
  dkPri: './assets/art/dk_priest.jpg',
  dkWlk: './assets/art/dk_warlock.jpg',
  dkDru: './assets/art/dk_druid.jpg',
  dkSha: './assets/art/dk_shaman.jpg',
  citadel: './assets/art/loc_citadel.jpg',
  sanctum: './assets/art/loc_sanctum.jpg',
  colBeh: './assets/art/col_behemoth.jpg',
  colHyd: './assets/art/col_hydra.jpg',
  questStar: './assets/art/quest_starfall.jpg',
  fire: './assets/art/card_fireball.jpg',
  dragon: './assets/art/card_dragon.jpg',
  paladin: './assets/art/card_paladin.jpg',
  axe: './assets/art/card_axe.jpg',
  excal: './assets/art/card_excalibur.jpg',
  sac: './assets/art/card_human_sacrifice.jpg',
  voidEnt: './assets/art/void_entity.jpg',
  frozen: './assets/art/lc_frozen_oath.jpg',
  star: './assets/art/lc_star_symphony.jpg',
  edge: './assets/art/lc_astral_edge.jpg',
  void: './assets/art/lc_void_eclipse.jpg',
  archon: './assets/art/boss_archon.jpg',
  empress: './assets/art/boss_empress.jpg',
  lev: './assets/art/boss_leviathan.jpg',
  night: './assets/art/char_nightshade.jpg',
  kagura: './assets/art/char_kagura.jpg',
  kael: './assets/art/char_kael.jpg',
  astra: './assets/art/char_astra.jpg',
  sera: './assets/art/char_seraphina.jpg',
  lunaria: './assets/art/char_lunaria.jpg',
  vesper: './assets/art/char_vesper.jpg',
  ignis: './assets/art/char_ignis.jpg'
};

export const DEATHKNIGHT_CLASS = {
  deathknight: {
    id: 'deathknight',
    name: '죽음의 기사',
    heroName: '룬군주 아서',
    title: '얼음왕관의 지배자',
    color: '#34d4e6',
    portrait: ART.dkHero,
    usesCorpses: true,
    heroPower: {
      id: 'hp_ghoul_charge',
      name: '구울 돌진',
      cost: 2,
      needsTarget: false,
      desc: '1/1 <b>돌진</b> 구울을 소환합니다. 내 턴 종료 시 파괴되어 <b>💀 시체 +1</b>을 남깁니다!',
      effect: { type: 'summon_temp_ghoul' }
    }
  }
};

export const SEASON1_TOKENS = {
  tok_dk_ghoul_charge: {
    id: 'tok_dk_ghoul_charge', name: '부서지기 쉬운 구울', classId: 'deathknight', type: 'minion', rarity: 'free', cost: 1, atk: 1, hp: 1,
    keywords: ['charge'], dieEndOfTurn: true, uncollectible: true,
    art: ART.dkHero, desc: '<b>돌진</b>. 내 턴 종료 시 파괴됩니다 (시체 +1).'
  },
  tok_dk_risen_knight: {
    id: 'tok_dk_risen_knight', name: '되살아난 죽음기사', classId: 'deathknight', type: 'minion', rarity: 'free', cost: 2, atk: 2, hp: 2,
    keywords: ['rush'], uncollectible: true,
    art: ART.dkWar, desc: '<b>속공</b>'
  },
  tok_dk_bloodworm: {
    id: 'tok_dk_bloodworm', name: '선혈 구더기', classId: 'deathknight', type: 'minion', rarity: 'free', cost: 2, atk: 2, hp: 2,
    keywords: ['lifesteal'], bleed: 1, uncollectible: true,
    art: ART.dkWlk, desc: '<b>생명력 흡수</b>, <b class="kw-bleed">출혈 1</b>'
  },
  // Colossal Appendage Tokens
  tok_col_claw: {
    id: 'tok_col_claw', name: '리바이어던의 집게발', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 2, atk: 3, hp: 4,
    keywords: ['rush', 'divineShield'], uncollectible: true,
    art: ART.colBeh, desc: '<b>속공</b>, <b>천상의 보호막</b>. 거수 부속.'
  },
  tok_col_head: {
    id: 'tok_col_head', name: '공허 히드라의 머리', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 2, atk: 4, hp: 3,
    keywords: ['critical'], bleed: 2, uncollectible: true,
    art: ART.colHyd, desc: '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 거수 부속.'
  },
  tok_col_wing: {
    id: 'tok_col_wing', name: '서리고룡의 날개', classId: 'deathknight', type: 'minion', rarity: 'legendary', cost: 2, atk: 2, hp: 5,
    keywords: ['taunt', 'reborn'], uncollectible: true,
    art: ART.frozen, desc: '<b>도발</b>, <b>환생</b>. 거수 부속.'
  },
  tok_col_turret: {
    id: 'tok_col_turret', name: '성계 포탑', classId: 'mage', type: 'minion', rarity: 'legendary', cost: 2, atk: 2, hp: 4,
    spellDamage: 1, endOfTurnDmg: 2, uncollectible: true,
    art: ART.star, desc: '<b>주문 공격력 +1</b>. 턴 종료 시 무작위 적 피해 2.'
  },
  tok_col_shield: {
    id: 'tok_col_shield', name: '성광 거신의 방패', classId: 'paladin', type: 'minion', rarity: 'legendary', cost: 2, atk: 2, hp: 6,
    keywords: ['taunt', 'reflect'], uncollectible: true,
    art: ART.paladin, desc: '<b>도발</b>, <b>반사</b>. 거수 부속.'
  },
  tok_col_fang: {
    id: 'tok_col_fang', name: '심연 거수의 독니', classId: 'rogue', type: 'minion', rarity: 'legendary', cost: 2, atk: 3, hp: 2,
    keywords: ['stealth', 'poisonous'], uncollectible: true,
    art: ART.night, desc: '<b>은신</b>, <b>독성</b>. 거수 부속.'
  },
  // 10 Legendary Quest Rewards (5 mana massive finishers!)
  qr_mage: {
    id: 'qr_mage', name: '성좌 대현자 아스트라', classId: 'mage', type: 'minion', rarity: 'legendary', cost: 5, atk: 7, hp: 7,
    spellDamage: 3, uncollectible: true, art: ART.questStar,
    desc: '<b>퀘스트 보상!</b> <b>주문 공격력 +3</b>. <b>함성:</b> 0코스트 화염구 2장을 손에 추가!',
    battlecry: { type: 'add_cards_zero', cardId: 'm_fireball', count: 2 }
  },
  qr_paladin: {
    id: 'qr_paladin', name: '여명의 대원수 세라피나', classId: 'paladin', type: 'minion', rarity: 'legendary', cost: 5, atk: 6, hp: 8,
    keywords: ['taunt', 'divineShield', 'reflect'], uncollectible: true, art: ART.paladin,
    desc: '<b>퀘스트 보상!</b> <b>도발</b>, <b>천보</b>, <b>반사</b>. <b>함성:</b> 모든 아군 +3/+3 및 보호막!',
    battlecry: { type: 'buff_all_allies', atk: 3, hp: 3 }
  },
  qr_warrior: {
    id: 'qr_warrior', name: '파괴신 카엘의 화신', classId: 'warrior', type: 'minion', rarity: 'legendary', cost: 5, atk: 8, hp: 8,
    keywords: ['charge', 'critical'], bleed: 3, uncollectible: true, art: ART.kael,
    desc: '<b>퀘스트 보상!</b> <b>돌진</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>. <b>함성:</b> 방어도 +10!',
    battlecry: { type: 'gain_armor', amount: 10 }
  },
  qr_rogue: {
    id: 'qr_rogue', name: '심연의 그림자 군주', classId: 'rogue', type: 'minion', rarity: 'legendary', cost: 5, atk: 7, hp: 6,
    keywords: ['stealth', 'critical', 'windfury'], bleed: 3, uncollectible: true, art: ART.kagura,
    desc: '<b>퀘스트 보상!</b> <b>은신</b>, <b>질풍</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>!'
  },
  qr_hunter: {
    id: 'qr_hunter', name: '고대 야수왕 크루쉬 Ω', classId: 'hunter', type: 'minion', rarity: 'legendary', cost: 5, atk: 9, hp: 9,
    tribe: 'beast', keywords: ['charge', 'critical'], bleed: 3, uncollectible: true, art: ART.dkHun,
    desc: '<b>퀘스트 보상!</b> 야수. <b>돌진</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>!'
  },
  qr_priest: {
    id: 'qr_priest', name: '빛과 어둠의 대천사', classId: 'priest', type: 'minion', rarity: 'legendary', cost: 5, atk: 6, hp: 10,
    keywords: ['taunt', 'lifesteal', 'reborn'], uncollectible: true, art: ART.sera,
    desc: '<b>퀘스트 보상!</b> <b>도발</b>, <b>생흡</b>, <b>환생</b>. <b>함성:</b> 내 영웅 생명력 15 회복!',
    battlecry: { type: 'heal_hero', amount: 15 }
  },
  qr_warlock: {
    id: 'qr_warlock', name: '공허의 군주 사르게라스', classId: 'warlock', type: 'minion', rarity: 'legendary', cost: 5, atk: 8, hp: 8,
    tribe: 'demon', keywords: ['lifesteal'], uncollectible: true, art: ART.dkWlk,
    desc: '<b>퀘스트 보상!</b> 악마. <b>생흡</b>. <b>함성:</b> 적 영웅 8피해 & 8회복!',
    battlecry: { type: 'drain_hero', amount: 8 }
  },
  qr_druid: {
    id: 'qr_druid', name: '세계수의 화신 세나리우스', classId: 'druid', type: 'minion', rarity: 'legendary', cost: 5, atk: 7, hp: 9,
    keywords: ['taunt', 'reflect'], uncollectible: true, art: ART.dkDru,
    desc: '<b>퀘스트 보상!</b> <b>도발</b>, <b>반사</b>. <b>함성:</b> 카드 3장 드로우 & 방어도 +8!',
    battlecry: { type: 'draw', amount: 3, armor: 8 }
  },
  qr_shaman: {
    id: 'qr_shaman', name: '폭풍군주 넵튤론', classId: 'shaman', type: 'minion', rarity: 'legendary', cost: 5, atk: 7, hp: 7,
    keywords: ['windfury', 'divineShield', 'critical'], uncollectible: true, art: ART.dkSha,
    desc: '<b>퀘스트 보상!</b> <b>질풍</b>, <b>천보</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 모든 적 하수인에게 피해 4!',
    battlecry: { type: 'damage_enemies_aoe', amount: 4 }
  },
  qr_deathknight: {
    id: 'qr_deathknight', name: '서리한 영혼 지배자', classId: 'deathknight', type: 'minion', rarity: 'legendary', cost: 5, atk: 8, hp: 8,
    keywords: ['lifesteal', 'reborn', 'critical'], bleed: 3, uncollectible: true, art: ART.dkHero,
    desc: '<b>퀘스트 보상!</b> <b>생흡</b>, <b>환생</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>. <b>함성:</b> 5/3 서리한 장착!',
    battlecry: { type: 'equip_weapon', name: '서리한', atk: 5, dur: 3 }
  }
};

export const SEASON1_CARDS = {
  // ==================== UPDATE 1 (v5.0): 10TH CLASS — DEATH KNIGHT (18 CARDS + HERO CARD) ====================
  dkc_body_bagger: {
    id: 'dkc_body_bagger', name: '시체 운반꾼', classId: 'deathknight', type: 'minion', rarity: 'common', cost: 1, atk: 1, hp: 3,
    art: ART.dkHero, desc: '<b>전투의 함성:</b> 💀 <b>시체 +1</b>을 획득합니다.',
    battlecry: { type: 'gain_corpses', amount: 1 }
  },
  dkc_icy_touch: {
    id: 'dkc_icy_touch', name: '얼음 손길 (죽기)', classId: 'deathknight', type: 'spell', rarity: 'common', cost: 1,
    needsTarget: true, targetFilter: 'any', art: ART.frozen,
    desc: '대상에게 피해 $2를 주고 <b>빙결</b>시킵니다.',
    effect: { type: 'damage', amount: 2, freeze: true }
  },
  dkc_heart_strike: {
    id: 'dkc_heart_strike', name: '심장 강타', classId: 'deathknight', type: 'spell', rarity: 'common', cost: 1,
    needsTarget: true, targetFilter: 'enemy_minion', bleed: 1, keywords: ['bleed'], art: ART.dkWar,
    desc: '<b class="kw-bleed">출혈 1</b>. 적 하수인에게 피해 $2를 줍니다. 처치 시 💀 <b>시체 +1</b>.',
    effect: { type: 'dk_heart_strike', amount: 2 }
  },
  dkc_bone_breaker: {
    id: 'dkc_bone_breaker', name: '뼈분쇄기', classId: 'deathknight', type: 'weapon', rarity: 'common', cost: 2, atk: 2, dur: 2,
    bleed: 1, keywords: ['bleed'], art: ART.axe,
    desc: '<b class="kw-bleed">출혈 1</b>. <b>전투의 함성:</b> 💀 <b>시체 +1</b>.',
    battlecry: { type: 'gain_corpses', amount: 1 }
  },
  dkc_plague_strike: {
    id: 'dkc_plague_strike', name: '역병의 일격', classId: 'deathknight', type: 'spell', rarity: 'common', cost: 3,
    needsTarget: true, targetFilter: 'enemy_minion', art: ART.dkDru,
    desc: '적 하수인에게 피해 $3을 주고 2/2 속공 죽음기사를 소환합니다.',
    effect: { type: 'dk_plague_strike', amount: 3 }
  },
  dkc_necrotic_mortician: {
    id: 'dkc_necrotic_mortician', name: '강령 장의사', classId: 'deathknight', type: 'minion', rarity: 'common', cost: 2, atk: 2, hp: 3,
    keywords: ['reborn'], art: ART.dkHero,
    desc: '<b>환생</b>. <b>전투의 함성:</b> 💀 <b>시체 +1</b>.',
    battlecry: { type: 'gain_corpses', amount: 1 }
  },
  dkc_chillfallen_baron: {
    id: 'dkc_chillfallen_baron', name: '서리몰락 남작', classId: 'deathknight', type: 'minion', rarity: 'common', cost: 3, atk: 2, hp: 3,
    art: ART.frozen, desc: '<b>함성 & 죽음의 메아리:</b> 카드를 1장 뽑습니다.',
    battlecry: { type: 'draw', amount: 1 }, deathrattle: { type: 'draw', amount: 1 }
  },
  dkc_nerubian_vizier: {
    id: 'dkc_nerubian_vizier', name: '네루비안 장로', classId: 'deathknight', type: 'minion', rarity: 'rare', cost: 3, atk: 3, hp: 3,
    keywords: ['reborn'], art: ART.void, desc: '<b>환생</b>. <b>함성:</b> 내 직업 카드 1장을 비용 -1로 발견!',
    battlecry: { type: 'discover_class', costReduce: 1 }
  },
  dkc_corpse_explosion: {
    id: 'dkc_corpse_explosion', name: '시체 폭발', classId: 'deathknight', type: 'spell', rarity: 'epic', cost: 4,
    art: ART.sac, desc: '💀 <b>시체 3 소모:</b> 모든 적 하수인에게 피해 $4! (시체 부족 시 $2 피해)',
    effect: { type: 'corpse_aoe', corpseCost: 3, amount: 2, bonusAmount: 4 }
  },
  dkc_blood_vampire: {
    id: 'dkc_blood_vampire', name: '선혈 흡혈귀', classId: 'deathknight', type: 'minion', rarity: 'rare', cost: 4, atk: 4, hp: 4,
    keywords: ['lifesteal'], bleed: 2, art: ART.dkWlk,
    desc: '<b>생명력 흡수</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 💀 시체 2 소모 시 +2/+2!',
    battlecry: { type: 'corpse_buff_self', corpseCost: 2, atk: 2, hp: 2 }
  },
  dkc_death_strike: {
    id: 'dkc_death_strike', name: '죽음의 일격', classId: 'deathknight', type: 'spell', rarity: 'common', cost: 4,
    needsTarget: true, targetFilter: 'enemy_minion', keywords: ['critical'], art: ART.dkWar,
    desc: '<b class="kw-crit">치명</b>. 적 하수인에게 피해 $5를 주고 내 영웅 생명력을 3 회복합니다.',
    effect: { type: 'dk_death_strike', amount: 5, heal: 3 }
  },
  dkc_corpse_bride: {
    id: 'dkc_corpse_bride', name: '유령 신부', classId: 'deathknight', type: 'minion', rarity: 'rare', cost: 5, atk: 4, hp: 4,
    art: ART.empress, desc: '<b>함성:</b> 💀 시체를 최대 2개 소모해 2/2 속공 기사를 그 수만큼 소환!',
    battlecry: { type: 'corpse_summon_swarm', maxCorpses: 2, tokenId: 'tok_dk_risen_knight' }
  },
  dkc_gnome_muncher: {
    id: 'dkc_gnome_muncher', name: '영혼 포식 구울', classId: 'deathknight', type: 'minion', rarity: 'rare', cost: 6, atk: 4, hp: 5,
    keywords: ['taunt', 'lifesteal', 'reborn'], art: ART.dkHero,
    desc: '<b>도발</b>, <b>생명력 흡수</b>, <b>환생</b>'
  },
  dkc_frostwyrm_fury: {
    id: 'dkc_frostwyrm_fury', name: '서리고룡의 격노', classId: 'deathknight', type: 'spell', rarity: 'epic', cost: 7,
    keywords: ['critical'], art: ART.frozen,
    desc: '<b class="kw-crit">치명</b>. 적 영웅에게 피해 $4, 모든 적 하수인 <b>빙결</b>, 5/5 구울 소환!',
    effect: { type: 'dk_frostwyrm_fury', amount: 4 }
  },
  dkc_patchwerk: {
    id: 'dkc_patchwerk', name: '패치워크', classId: 'deathknight', type: 'minion', rarity: 'legendary', cost: 7, atk: 4, hp: 6,
    keywords: ['taunt'], bleed: 2, art: ART.dkWar,
    desc: '<b>도발</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 무작위 적 하수인 1명을 즉시 처치합니다!',
    battlecry: { type: 'destroy_random_enemy' }
  },
  dkc_marrowgar: {
    id: 'dkc_marrowgar', name: '군주 매로우가르', classId: 'deathknight', type: 'minion', rarity: 'legendary', cost: 8, atk: 5, hp: 6,
    keywords: ['reborn', 'reflect'], art: ART.archon,
    desc: '<b>환생</b>, <b>반사</b>. <b>함성:</b> 💀 시체 3 소모 시 2/2 속공 기사 2마리 소환!',
    battlecry: { type: 'corpse_summon_swarm', maxCorpses: 2, tokenId: 'tok_dk_risen_knight' }
  },
  dkc_soulstealer: {
    id: 'dkc_soulstealer', name: '영혼 약탈자', classId: 'deathknight', type: 'minion', rarity: 'epic', cost: 8, atk: 5, hp: 5,
    art: ART.void, desc: '<b>전투의 함성:</b> 다른 모든 하수인을 파괴하고 파괴된 수만큼 💀 시체 획득!',
    battlecry: { type: 'dk_soulstealer' }
  },
  dkc_vampiric_blood: {
    id: 'dkc_vampiric_blood', name: '흡혈의 피', classId: 'deathknight', type: 'spell', rarity: 'rare', cost: 2,
    tradeable: true, art: ART.dkWlk,
    desc: '<b>교환성</b>. 내 영웅 방어도 +4 & 카드 1장 드로우 (💀 시체 2 소모 시 방어도 +7!).',
    effect: { type: 'corpse_armor_draw', corpseCost: 2, armor: 4, bonusArmor: 7, draw: 1 }
  },
  dk_deathknight: {
    id: 'dk_deathknight', name: '절대 영주 리치 아서', classId: 'deathknight', type: 'hero', rarity: 'legendary', cost: 8,
    armorGain: 5, isExpansion: true, set: 'hero_dk', art: ART.dkHero,
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>함성:</b> 💀 시체 +4 & 4/3 생흡 서리한 장착! 영능: <b>망자의 군대</b>(2/2 속공 기사 소환).',
    battlecry: { type: 'dk_arthas_awake' },
    heroPower: {
      id: 'hp_dk_deathknight', name: '망자의 군대', cost: 2, needsTarget: false,
      desc: '2/2 속공 죽음기사를 소환하고 💀 시체 +1을 얻습니다.',
      effect: { type: 'dk_raise_knight' }
    }
  },

  // ==================== UPDATE 2 (v5.1): 10 CLASS LOCATIONS (🏛️ 장소 카드!) ====================
  loc_mage: {
    id: 'loc_mage', name: '별빛 대성소', classId: 'mage', type: 'location', rarity: 'rare', cost: 3, dur: 3,
    isExpansion: true, set: 'season1', art: ART.sanctum,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 무작위 적에게 피해 2 & <b>빙결</b> + 카드 1장 드로우!',
    locEffect: { type: 'loc_freeze_draw', amount: 2 }
  },
  loc_paladin: {
    id: 'loc_paladin', name: '성광 대성당', classId: 'paladin', type: 'location', rarity: 'rare', cost: 3, dur: 3,
    isExpansion: true, set: 'season1', art: ART.paladin,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 아군 하수인에게 +2/+2와 <b>천상의 보호막</b> (없으면 2/2 소환).',
    locEffect: { type: 'loc_buff_shield', atk: 2, hp: 2 }
  },
  loc_warrior: {
    id: 'loc_warrior', name: '선혈 대장간', classId: 'warrior', type: 'location', rarity: 'rare', cost: 2, dur: 3,
    isExpansion: true, set: 'season1', art: ART.axe,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 방어도 +4 및 내 무기 공격력 +1 (무기 없으면 2/2 도끼 장착).',
    locEffect: { type: 'loc_forge_armor', armor: 4 }
  },
  loc_rogue: {
    id: 'loc_rogue', name: '그림자 길드 아지트', classId: 'rogue', type: 'location', rarity: 'rare', cost: 2, dur: 3,
    isExpansion: true, set: 'season1', art: ART.night,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 0코 치명·출혈 [그림자 단검] 1장 생성 & 아군 1체 <b>은신</b>!',
    locEffect: { type: 'loc_shadow_guild' }
  },
  loc_hunter: {
    id: 'loc_hunter', name: '야수의 둥지', classId: 'hunter', type: 'location', rarity: 'rare', cost: 2, dur: 3,
    isExpansion: true, set: 'season1', art: ART.dkHun,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 2/1 <b>돌진</b> 사냥개 소환 & 적 영웅 피해 2!',
    locEffect: { type: 'loc_beast_nest' }
  },
  loc_priest: {
    id: 'loc_priest', name: '치유의 성소', classId: 'priest', type: 'location', rarity: 'rare', cost: 2, dur: 3,
    isExpansion: true, set: 'season1', art: ART.lunaria,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 내 영웅 생명력 4 회복 & 무작위 아군 +1/+3!',
    locEffect: { type: 'loc_heal_sanctum', heal: 4 }
  },
  loc_warlock: {
    id: 'loc_warlock', name: '공허 소환문', classId: 'warlock', type: 'location', rarity: 'rare', cost: 3, dur: 3,
    isExpansion: true, set: 'season1', art: ART.void,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 3/2 악마 임프 1마리 소환 & 카드 1장 드로우 (영웅 피해 1).',
    locEffect: { type: 'loc_void_portal' }
  },
  loc_druid: {
    id: 'loc_druid', name: '세계수의 뿌리', classId: 'druid', type: 'location', rarity: 'rare', cost: 3, dur: 2,
    isExpansion: true, set: 'season1', art: ART.dkDru,
    desc: '<b>🏛️ 장소 (내구도 2)</b>. 발동: 빈 마나 수정 +1, 방어도 +3 & <b>비취 골렘</b> 소환!',
    locEffect: { type: 'loc_world_tree' }
  },
  loc_shaman: {
    id: 'loc_shaman', name: '폭풍의 제단', classId: 'shaman', type: 'location', rarity: 'rare', cost: 2, dur: 3,
    isExpansion: true, set: 'season1', art: ART.dkSha,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 모든 적 하수인에게 피해 1 & 무작위 아군 +2/+1!',
    locEffect: { type: 'loc_storm_altar' }
  },
  loc_deathknight: {
    id: 'loc_deathknight', name: '얼음왕관 첨탑', classId: 'deathknight', type: 'location', rarity: 'rare', cost: 3, dur: 3,
    isExpansion: true, set: 'season1', art: ART.citadel,
    desc: '<b>🏛️ 장소 (내구도 3)</b>. 발동: 💀 <b>시체 +2</b> & 2/2 <b>속공</b> 죽음기사 소환!',
    locEffect: { type: 'loc_icecrown_spire' }
  },

  // ==================== UPDATE 3 (v5.2): 10 LEGENDARY 1-COST QUESTS (📜 퀘스트!) ====================
  qst_mage: {
    id: 'qst_mage', name: '📜 성좌의 서약', classId: 'mage', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.questStar,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 주문을 4회 시전하세요. <b>보상:</b> [성좌 대현자 아스트라]!',
    effect: { type: 'start_quest', trigger: 'spell', goal: 4, rewardId: 'qr_mage', label: '주문 시전' }
  },
  qst_paladin: {
    id: 'qst_paladin', name: '📜 여명의 서약', classId: 'paladin', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.paladin,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 하수인을 5마리 소환하세요. <b>보상:</b> [여명의 대원수 세라피나]!',
    effect: { type: 'start_quest', trigger: 'summon', goal: 5, rewardId: 'qr_paladin', label: '하수인 소환' }
  },
  qst_warrior: {
    id: 'qst_warrior', name: '📜 불굴의 전선', classId: 'warrior', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.kael,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 방어도를 누적 10 얻으세요. <b>보상:</b> [파괴신 카엘의 화신]!',
    effect: { type: 'start_quest', trigger: 'armor', goal: 10, rewardId: 'qr_warrior', label: '방어도 획득' }
  },
  qst_rogue: {
    id: 'qst_rogue', name: '📜 선혈의 암살 계약', classId: 'rogue', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.kagura,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 출혈을 3회 부여하세요. <b>보상:</b> [심연의 그림자 군주]!',
    effect: { type: 'start_quest', trigger: 'bleed', goal: 3, rewardId: 'qr_rogue', label: '출혈 부여' }
  },
  qst_hunter: {
    id: 'qst_hunter', name: '📜 원시 사냥의 부름', classId: 'hunter', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.dkHun,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 적 영웅에게 피해를 12 주세요. <b>보상:</b> [고대 야수왕 크루쉬 Ω]!',
    effect: { type: 'start_quest', trigger: 'hero_dmg', goal: 12, rewardId: 'qr_hunter', label: '적 영웅 피해' }
  },
  qst_priest: {
    id: 'qst_priest', name: '📜 천상의 계시', classId: 'priest', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.sera,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 생명력을 누적 8 회복하세요. <b>보상:</b> [빛과 어둠의 대천사]!',
    effect: { type: 'start_quest', trigger: 'heal', goal: 8, rewardId: 'qr_priest', label: '생명력 회복' }
  },
  qst_warlock: {
    id: 'qst_warlock', name: '📜 심연의 계약서', classId: 'warlock', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.dkWlk,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 카드를 5장 뽑으세요. <b>보상:</b> [공허의 군주 사르게라스]!',
    effect: { type: 'start_quest', trigger: 'draw', goal: 5, rewardId: 'qr_warlock', label: '카드 드로우' }
  },
  qst_druid: {
    id: 'qst_druid', name: '📜 세계수의 각성', classId: 'druid', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.dkDru,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 주문을 4회 시전하세요. <b>보상:</b> [세계수의 화신 세나리우스]!',
    effect: { type: 'start_quest', trigger: 'spell', goal: 4, rewardId: 'qr_druid', label: '주문 시전' }
  },
  qst_shaman: {
    id: 'qst_shaman', name: '📜 폭풍의 부름', classId: 'shaman', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.dkSha,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 하수인을 5마리 소환하세요. <b>보상:</b> [폭풍군주 넵튤론]!',
    effect: { type: 'start_quest', trigger: 'summon', goal: 5, rewardId: 'qr_shaman', label: '하수인 소환' }
  },
  qst_deathknight: {
    id: 'qst_deathknight', name: '📜 얼음왕관의 부름', classId: 'deathknight', type: 'spell', rarity: 'legendary', cost: 1,
    isQuest: true, isExpansion: true, set: 'season1', art: ART.dkHero,
    desc: '<b>📜 퀘스트 (시작 손패 확정):</b> 💀 시체를 6개 획득하세요. <b>보상:</b> [서리한 영혼 지배자]!',
    effect: { type: 'start_quest', trigger: 'corpse', goal: 6, rewardId: 'qr_deathknight', label: '시체 획득' }
  },

  // ==================== UPDATE 5 (v5.4): 6 COLOSSAL LEGENDARIES (⚡ 거수 +2!) & NEW KEYWORD SHOWCASES ====================
  col_leviathan: {
    id: 'col_leviathan', name: '성계 리바이어던 거수', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 8, atk: 5, hp: 7,
    keywords: ['taunt'], colossalTokens: ['tok_col_claw', 'tok_col_claw'], isExpansion: true, set: 'season1', art: ART.colBeh,
    desc: '<b>⚡ 거수 +2</b>, <b>도발</b>. 소환 시 3/4 속공·천보 집게발 2기를 동시 소환합니다!'
  },
  col_void_hydra: {
    id: 'col_void_hydra', name: '공허의 삼두 히드라', classId: 'neutral', type: 'minion', rarity: 'legendary', cost: 9, atk: 6, hp: 8,
    keywords: ['critical'], bleed: 2, colossalTokens: ['tok_col_head', 'tok_col_head'], isExpansion: true, set: 'season1', art: ART.colHyd,
    desc: '<b>⚡ 거수 +2</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 소환 시 4/3 치명·출혈 히드라 머리 2기 소환!'
  },
  col_frost_sindragosa: {
    id: 'col_frost_sindragosa', name: '서리고룡 여왕 신드라고사', classId: 'deathknight', type: 'minion', rarity: 'legendary', cost: 8, atk: 6, hp: 6,
    tribe: 'dragon', keywords: ['reborn'], colossalTokens: ['tok_col_wing', 'tok_col_wing'], isExpansion: true, set: 'season1', art: ART.frozen,
    desc: '<b>⚡ 거수 +2</b>, <b>환생</b>. 소환 시 2/5 도발·환생 날개 2기 소환!'
  },
  col_star_dreadnought: {
    id: 'col_star_dreadnought', name: '별빛 성계 전함', classId: 'mage', type: 'minion', rarity: 'legendary', cost: 8, atk: 5, hp: 8,
    spellDamage: 1, colossalTokens: ['tok_col_turret', 'tok_col_turret'], isExpansion: true, set: 'season1', art: ART.star,
    desc: '<b>⚡ 거수 +2</b>, <b>주문 공격력 +1</b>. 소환 시 2/4 성계 포탑 2기 소환!'
  },
  col_aegis_colossus: {
    id: 'col_aegis_colossus', name: '황금 성광 거신', classId: 'paladin', type: 'minion', rarity: 'legendary', cost: 8, atk: 5, hp: 8,
    keywords: ['divineShield', 'reflect'], colossalTokens: ['tok_col_shield', 'tok_col_shield'], isExpansion: true, set: 'season1', art: ART.paladin,
    desc: '<b>⚡ 거수 +2</b>, <b>천보</b>, <b>반사</b>. 소환 시 2/6 도발·반사 방패 2기 소환!'
  },
  col_abyss_stalker: {
    id: 'col_abyss_stalker', name: '심연의 그림자 거수', classId: 'rogue', type: 'minion', rarity: 'legendary', cost: 7, atk: 5, hp: 5,
    keywords: ['stealth'], colossalTokens: ['tok_col_fang', 'tok_col_fang'], isExpansion: true, set: 'season1', art: ART.night,
    desc: '<b>⚡ 거수 +2</b>, <b>은신</b>. 소환 시 3/2 은신·독성 독니 2기 소환!'
  },
  // Tradeable & New Keyword Showcase Neutrals
  s1_mirror_guardian: {
    id: 's1_mirror_guardian', name: '거울 방패 수호자', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 4, atk: 3, hp: 6,
    keywords: ['taunt', 'reflect'], tradeable: true, isExpansion: true, set: 'season1', art: ART.sera,
    desc: '<b>교환성</b>, <b>도발</b>, <b>반사</b> (피해의 50% 반사!).'
  },
  s1_phantom_blade: {
    id: 's1_phantom_blade', name: '유령 은신 검객', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 3, atk: 4, hp: 2,
    keywords: ['stealth', 'critical'], isExpansion: true, set: 'season1', art: ART.kagura,
    desc: '<b>은신</b>, <b class="kw-crit">치명</b>'
  },
  s1_phoenix_initiate: {
    id: 's1_phoenix_initiate', name: '불사조 수련생', classId: 'neutral', type: 'minion', rarity: 'common', cost: 2, atk: 2, hp: 2,
    keywords: ['reborn'], tradeable: true, isExpansion: true, set: 'season1', art: ART.ignis,
    desc: '<b>교환성</b>, <b>환생</b>'
  },
  s1_arcane_catalyst: {
    id: 's1_arcane_catalyst', name: '마력 폭주 촉매체', classId: 'neutral', type: 'minion', rarity: 'epic', cost: 4, atk: 3, hp: 5,
    keywords: ['spellburst'], spellburst: { type: 'aoe_enemies', amount: 2 }, tradeable: true, isExpansion: true, set: 'season1', art: ART.astra,
    desc: '<b>교환성</b>, <b>✨ 마법폭주:</b> 모든 적 하수인에게 피해 2!'
  },
  s1_runic_scribe: {
    id: 's1_runic_scribe', name: '별빛 서기관', classId: 'neutral', type: 'minion', rarity: 'rare', cost: 3, atk: 3, hp: 3,
    keywords: ['spellburst'], spellburst: { type: 'draw', amount: 2 }, isExpansion: true, set: 'season1', art: ART.star,
    desc: '<b>✨ 마법폭주:</b> 카드를 2장 뽑습니다!'
  },
  s1_royal_librarian: {
    id: 's1_royal_librarian', name: '왕실 교환 사서', classId: 'neutral', type: 'minion', rarity: 'common', cost: 3, atk: 3, hp: 4,
    tradeable: true, isExpansion: true, set: 'season1', art: ART.vesper,
    desc: '<b>교환성</b>. <b>전투의 함성:</b> 무작위 적 하수인을 <b>침묵</b>시킵니다.',
    battlecry: { type: 'silence_random' }
  }
};

export const SEASON1_DEFAULT_DECKS = {
  deathknight: [
    'dkc_body_bagger', 'dkc_body_bagger', 'n_squire', 'dkc_icy_touch', 'dkc_heart_strike', 'dkc_heart_strike',
    'dkc_bone_breaker', 'dkc_bone_breaker', 'n_loot_hoarder', 'n_loot_hoarder', 'dkc_necrotic_mortician', 'dkc_vampiric_blood',
    'dkc_plague_strike', 'dkc_chillfallen_baron', 'dkc_nerubian_vizier', 'n_spider_tank', 'n_harvest_golem', 'n_harvest_golem',
    'dkc_corpse_explosion', 'dkc_blood_vampire', 'dkc_death_strike', 'n_senjin', 'n_chillwind',
    'dkc_corpse_bride', 'n_sludge_belcher', 'n_azure_drake', 'dkc_gnome_muncher',
    'dkc_frostwyrm_fury', 'dkc_patchwerk', 'dkc_marrowgar'
  ]
};

// Also sprinkle the 4 new keywords + Tradeable onto a few iconic existing cards!
export const SEASON1_RETROFIT = {
  stealth: ['n_venom_assassin', 'r_jade_swarmer'],
  reflect: ['n_sludge_belcher', 'w_dr_boom_hero', 'p_tarim'],
  reborn: ['n_harvest_golem', 'p_tirion'],
  tradeable: ['n_acidic_ooze', 'n_owl', 'w_brawl', 'm_blizzard']
};
