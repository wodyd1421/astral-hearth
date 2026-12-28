// ASTRAL HEARTH — Update 16 (v6.5): Expansion Pack "🌌 성좌의 황혼 (Astral Twilight)" — 60 Brand-New Collectible Cards!
// 4 Cards × 10 Classes (40) + 20 Neutrals = 60 Cards showcasing Stealth, Reflect, Reborn, Spellburst, Tradeable, Corpses, Crit & Bleed!

const ART = {
  twGod: './assets/art/card_twilight_god.jpg',
  citadel: './assets/art/loc_citadel.jpg',
  sanctum: './assets/art/loc_sanctum.jpg',
  starfall: './assets/art/quest_starfall.jpg',
  colBeh: './assets/art/col_behemoth.jpg',
  colHyd: './assets/art/col_hydra.jpg',
  helios: './assets/art/raid_helios.jpg',
  levEmp: './assets/art/raid_leviathan_empress.jpg',
  archZero: './assets/art/raid_archon_zero.jpg',
  dkHero: './assets/art/hero_dk_class.jpg',
  fire: './assets/art/card_fireball.jpg',
  dragon: './assets/art/card_dragon.jpg',
  paladin: './assets/art/card_paladin.jpg',
  axe: './assets/art/card_axe.jpg',
  excal: './assets/art/card_excalibur.jpg',
  sac: './assets/art/card_human_sacrifice.jpg',
  frozen: './assets/art/lc_frozen_oath.jpg',
  star: './assets/art/lc_star_symphony.jpg',
  edge: './assets/art/lc_astral_edge.jpg',
  void: './assets/art/lc_void_eclipse.jpg',
  astra: './assets/art/char_astra.jpg',
  kael: './assets/art/char_kael.jpg',
  kagura: './assets/art/char_kagura.jpg',
  sera: './assets/art/char_seraphina.jpg',
  night: './assets/art/char_nightshade.jpg',
  lunaria: './assets/art/char_lunaria.jpg',
  ignis: './assets/art/char_ignis.jpg',
  vesper: './assets/art/char_vesper.jpg'
};

const M = (id, name, classId, rarity, cost, atk, hp, artKey, desc, extra = {}) => ({
  id, name, classId, type: 'minion', rarity, cost, atk, hp,
  art: ART[artKey] || ART.star, desc, isExpansion: true, set: 'twilight60', ...extra
});
const S = (id, name, classId, rarity, cost, artKey, desc, effect, extra = {}) => ({
  id, name, classId, type: 'spell', rarity, cost,
  art: ART[artKey] || ART.starfall, desc, effect, isExpansion: true, set: 'twilight60', ...extra
});
const W = (id, name, classId, rarity, cost, atk, dur, artKey, desc, extra = {}) => ({
  id, name, classId, type: 'weapon', rarity, cost, atk, dur,
  art: ART[artKey] || ART.axe, desc, isExpansion: true, set: 'twilight60', ...extra
});

const LIST = [
  // ==================== MAGE (4) ====================
  M('tw_m1', '황혼 성좌 학자', 'mage', 'common', 2, 2, 3, 'astra', '<b>✨ 마법폭주:</b> 카드를 1장 뽑습니다.', { keywords: ['spellburst'], spellburst: { type: 'draw', amount: 1 } }),
  S('tw_m2', '유성 쇄도', 'mage', 'rare', 3, 'starfall', '<b>교환성</b>. 대상에게 피해 $4를 주고 <b>빙결</b>시킵니다.', { type: 'damage', amount: 4, freeze: true }, { needsTarget: true, targetFilter: 'any', tradeable: true }),
  M('tw_m3', '성계 거울 정령', 'mage', 'epic', 5, 4, 6, 'sanctum', '<b>주문 공격력 +1</b>, <b>반사</b>, <b>✨ 마법폭주:</b> 모든 적 하수인에게 피해 2!', { spellDamage: 1, keywords: ['reflect', 'spellburst'], spellburst: { type: 'aoe_enemies', amount: 2 } }),
  M('tw_m4', '황혼 대마법사 셀레네', 'mage', 'legendary', 7, 6, 7, 'twGod', '<b>주문 공격력 +2</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 0코스트 화염구 1장 생성!', { spellDamage: 2, keywords: ['critical'], battlecry: { type: 'add_cards_zero', cardId: 'm_fireball', count: 1 } }),

  // ==================== PALADIN (4) ====================
  M('tw_p1', '여명 방패 수습생', 'paladin', 'common', 2, 2, 3, 'paladin', '<b>도발</b>, <b>반사</b>', { keywords: ['taunt', 'reflect'] }),
  S('tw_p2', '황혼의 축복', 'paladin', 'rare', 3, 'excal', '<b>교환성</b>. 아군 하수인에게 +3/+3 부여.', { type: 'buff', atk: 3, hp: 3 }, { needsTarget: true, targetFilter: 'friendly_minion', tradeable: true }),
  M('tw_p3', '불멸의 성기사단장', 'paladin', 'epic', 6, 5, 6, 'sera', '<b>천상의 보호막</b>, <b>환생</b>, <b>도발</b>', { keywords: ['divineShield', 'reborn', 'taunt'] }),
  W('tw_p4', '성좌 심판 대검', 'paladin', 'legendary', 6, 5, 3, 'excal', '<b class="kw-crit">치명</b>. 공격 시 생명력 +4 회복. <b>함성:</b> 모든 아군에게 +1/+1!', { keywords: ['critical'], onAttackHeal: 4, battlecry: { type: 'buff_all_allies', atk: 1, hp: 1 } }),

  // ==================== WARRIOR (4) ====================
  M('tw_w1', '강철 가시 검투사', 'warrior', 'common', 3, 3, 4, 'kael', '<b>속공</b>, <b>반사</b>', { keywords: ['rush', 'reflect'] }),
  S('tw_w2', '선혈 쇄도', 'warrior', 'rare', 2, 'axe', '<b>교환성</b>, <b class="kw-bleed">출혈 2</b>. 대상에게 피해 $2, 방어도 +4.', { type: 'damage_and_armor', amount: 2, armor: 4 }, { needsTarget: true, targetFilter: 'enemy_any', bleed: 2, tradeable: true }),
  M('tw_w3', '불굴의 황혼 거신', 'warrior', 'epic', 6, 5, 8, 'citadel', '<b>도발</b>, <b>반사</b>, <b>환생</b>', { keywords: ['taunt', 'reflect', 'reborn'] }),
  M('tw_w4', '전쟁군주 크로노스', 'warrior', 'legendary', 8, 7, 8, 'helios', '<b>돌진</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>. <b>함성:</b> 방어도 +8!', { keywords: ['charge', 'critical'], bleed: 3, battlecry: { type: 'gain_armor', amount: 8 } }),

  // ==================== ROGUE (4) ====================
  M('tw_r1', '황혼 그림자 첩자', 'rogue', 'common', 2, 3, 2, 'night', '<b>은신</b>, <b class="kw-bleed">출혈 1</b>', { keywords: ['stealth'], bleed: 1 }),
  S('tw_r2', '밤안개 기습', 'rogue', 'rare', 2, 'kagura', '<b>교환성</b>, <b class="kw-crit">치명</b>. 대상에게 피해 $3 (연계: $5) + 1드로우!', { type: 'damage_and_draw', amount: 3, draw: 1 }, { needsTarget: true, targetFilter: 'any', keywords: ['critical'], tradeable: true }),
  M('tw_r3', '유령 단검 암살자', 'rogue', 'epic', 4, 5, 3, 'kagura', '<b>은신</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>, <b>✨ 마법폭주:</b> +2/+2!', { keywords: ['stealth', 'critical', 'spellburst'], bleed: 2, spellburst: { type: 'buff_self', atk: 2, hp: 2 } }),
  M('tw_r4', '심연의 검희 미카엘라', 'rogue', 'legendary', 6, 6, 5, 'night', '<b>은신</b>, <b>질풍</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>!', { keywords: ['stealth', 'windfury', 'critical'], bleed: 2 }),

  // ==================== HUNTER (4) ====================
  M('tw_h1', '별빛 숲 표범', 'hunter', 'common', 2, 3, 2, 'ignis', '야수. <b>은신</b>, <b>속공</b>', { tribe: 'beast', keywords: ['stealth', 'rush'] }),
  S('tw_h2', '황혼의 화살비', 'hunter', 'rare', 3, 'starfall', '<b>교환성</b>. 적 전체 피해 $2 (영웅 포함)!', { type: 'aoe_all_enemies', amount: 2 }, { tradeable: true }),
  M('tw_h3', '불사조 천둥매', 'hunter', 'epic', 5, 5, 4, 'helios', '야수. <b>돌진</b>, <b>환생</b>', { tribe: 'beast', keywords: ['charge', 'reborn'] }),
  M('tw_h4', '성계 야수왕 레오니다스', 'hunter', 'legendary', 7, 7, 7, 'colBeh', '야수. <b>돌진</b>, <b class="kw-crit">치명</b>, <b>✨ 마법폭주:</b> 2/1 사냥개 2마리 소환!', { tribe: 'beast', keywords: ['charge', 'critical', 'spellburst'], spellburst: { type: 'summon', tokenId: 'tok_hound' } }),

  // ==================== PRIEST (4) ====================
  M('tw_pr1', '황혼 성직자', 'priest', 'common', 2, 2, 4, 'lunaria', '<b>✨ 마법폭주:</b> 내 영웅 생명력 5 회복!', { keywords: ['spellburst'], spellburst: { type: 'heal_hero', amount: 5 } }),
  S('tw_pr2', '별빛의 정화', 'priest', 'rare', 4, 'sanctum', '<b>교환성</b>. 모든 적 하수인에게 피해 $3 & 내 영웅 회복 4!', { type: 'holy_nova', dmg: 3, heal: 4 }, { tradeable: true }),
  M('tw_pr3', '영원의 빛 수호천사', 'priest', 'epic', 6, 4, 8, 'sera', '<b>도발</b>, <b>생명력 흡수</b>, <b>반사</b>, <b>환생</b>', { keywords: ['taunt', 'lifesteal', 'reflect', 'reborn'] }),
  M('tw_pr4', '성좌 대천사 루나리아', 'priest', 'legendary', 8, 6, 9, 'lunaria', '<b>생흡</b>, <b>환생</b>. <b>함성:</b> 아군 전체 생명력 8 회복 & 카드 2장 드로우!', { keywords: ['lifesteal', 'reborn'], battlecry: { type: 'heal_and_draw', heal: 8, draw: 2 } }),

  // ==================== WARLOCK (4) ====================
  M('tw_wl1', '공허 균열 임프', 'warlock', 'common', 1, 2, 2, 'void', '악마. <b>환생</b>. <b>함성:</b> 내 영웅 피해 1.', { tribe: 'demon', keywords: ['reborn'], battlecry: { type: 'dmg_own_hero', amount: 1 } }),
  S('tw_wl2', '심연의 착취', 'warlock', 'rare', 3, 'sac', '<b>교환성</b>, <b class="kw-bleed">출혈 2</b>. 모든 적 하수인에게 피해 $2 & 피해량만큼 회복!', { type: 'aoe_lifesteal', amount: 2 }, { bleed: 2, tradeable: true }),
  M('tw_wl3', '공허 반사 마군', 'warlock', 'epic', 6, 6, 6, 'colHyd', '악마. <b>도발</b>, <b>반사</b>, <b>생명력 흡수</b>', { tribe: 'demon', keywords: ['taunt', 'reflect', 'lifesteal'] }),
  M('tw_wl4', '황혼 심연군주 말가니스', 'warlock', 'legendary', 8, 8, 8, 'archZero', '악마. <b>생흡</b>, <b>환생</b>. <b>함성:</b> 적 영웅 6피해 & 6회복!', { tribe: 'demon', keywords: ['lifesteal', 'reborn'], battlecry: { type: 'drain_hero', amount: 6 } }),

  // ==================== DRUID (4) ====================
  M('tw_d1', '황혼 숲 수호수', 'druid', 'common', 3, 2, 5, 'sanctum', '<b>도발</b>, <b>반사</b>, <b>✨ 마법폭주:</b> 방어도 +5!', { keywords: ['taunt', 'reflect', 'spellburst'], spellburst: { type: 'armor', amount: 5 } }),
  S('tw_d2', '별빛 만개', 'druid', 'rare', 3, 'starfall', '<b>교환성</b>. 빈 마나 수정 +1 획득 & 비취 골렘 소환!', { type: 'jade_ramp' }, { tradeable: true }),
  M('tw_d3', '고대 비취 거목', 'druid', 'epic', 6, 5, 7, 'colBeh', '<b>도발</b>, <b>환생</b>. <b>함성 & 죽메:</b> 비취 골렘 소환!', { keywords: ['taunt', 'reborn'], battlecry: { type: 'summon_jade' }, deathrattle: { type: 'summon_jade' } }),
  M('tw_d4', '황혼의 세계수 이세라', 'druid', 'legendary', 9, 6, 11, 'twGod', '용족. <b>도발</b>, <b>반사</b>. 턴 종료 시 0코 꿈의 카드 생성!', { tribe: 'dragon', keywords: ['taunt', 'reflect'], endOfTurnDream: true }),

  // ==================== SHAMAN (4) ====================
  M('tw_s1', '폭풍 구름 정령', 'shaman', 'common', 3, 3, 4, 'levEmp', '<b>✨ 마법폭주:</b> 모든 적 하수인에게 피해 2!', { keywords: ['spellburst'], spellburst: { type: 'aoe_enemies', amount: 2 } }),
  S('tw_s2', '성계 번개 폭풍', 'shaman', 'rare', 4, 'levEmp', '<b>교환성</b>, <b class="kw-crit">치명</b>. 모든 적 하수인에게 피해 $3!', { type: 'aoe_enemies', amount: 3 }, { keywords: ['critical'], tradeable: true }),
  M('tw_s3', '번개 질풍 원소술사', 'shaman', 'epic', 5, 4, 6, 'levEmp', '<b>질풍</b>, <b>천상의 보호막</b>, <b>환생</b>', { keywords: ['windfury', 'divineShield', 'reborn'] }),
  M('tw_s4', '심해 폭풍신 알라키르 Ω', 'shaman', 'legendary', 8, 5, 7, 'levEmp', '<b>돌진</b>, <b>질풍</b>, <b>천보</b>, <b>반사</b>, <b class="kw-crit">치명</b>!', { keywords: ['charge', 'windfury', 'divineShield', 'reflect', 'critical'] }),

  // ==================== DEATH KNIGHT (4) ====================
  M('tw_dk1', '서리 룬 강령술사', 'deathknight', 'common', 2, 2, 3, 'dkHero', '<b>환생</b>. <b>함성:</b> 💀 <b>시체 +2</b>!', { keywords: ['reborn'], battlecry: { type: 'gain_corpses', amount: 2 } }),
  S('tw_dk2', '얼음왕관의 심판', 'deathknight', 'rare', 3, 'citadel', '<b>교환성</b>. 💀 시체 2 소모 시 모든 적 하수인에게 피해 $3 (부족 시 $1)!', { type: 'corpse_aoe', corpseCost: 2, amount: 1, bonusAmount: 3 }, { tradeable: true }),
  M('tw_dk3', '선혈 룬 기사단장', 'deathknight', 'epic', 5, 5, 5, 'dkHero', '<b>생흡</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 💀 시체 2 소모 시 +3/+3!', { keywords: ['lifesteal'], bleed: 2, battlecry: { type: 'corpse_buff_self', corpseCost: 2, atk: 3, hp: 3 } }),
  M('tw_dk4', '죽음의 대군주 볼바르', 'deathknight', 'legendary', 7, 6, 8, 'citadel', '<b>도발</b>, <b>환생</b>, <b>반사</b>. <b>함성:</b> 💀 시체 3 소모 시 2/2 속공 기사 3마리 소환!', { keywords: ['taunt', 'reborn', 'reflect'], battlecry: { type: 'corpse_marrowgar' } }),

  // ==================== NEUTRAL (20) ====================
  M('tw_n01', '황혼 정찰병', 'neutral', 'common', 1, 2, 1, 'night', '<b>은신</b>, <b>교환성</b>', { keywords: ['stealth'], tradeable: true }),
  M('tw_n02', '수정 거울 파수꾼', 'neutral', 'common', 2, 2, 3, 'sanctum', '<b>반사</b>', { keywords: ['reflect'] }),
  M('tw_n03', '불멸의 해골 보병', 'neutral', 'common', 2, 2, 2, 'citadel', '<b>도발</b>, <b>환생</b>', { keywords: ['taunt', 'reborn'] }),
  M('tw_n04', '별빛 교환 상인', 'neutral', 'common', 2, 2, 3, 'vesper', '<b>교환성</b>. <b>함성:</b> 내 영웅 생명력 3 회복.', { tradeable: true, battlecry: { type: 'heal_hero', amount: 3 } }),
  M('tw_n05', '황혼 비술 견습생', 'neutral', 'common', 3, 3, 3, 'astra', '<b>✨ 마법폭주:</b> +2/+2 획득!', { keywords: ['spellburst'], spellburst: { type: 'buff_self', atk: 2, hp: 2 } }),
  M('tw_n06', '어둠 송곳니 추적자', 'neutral', 'common', 3, 3, 3, 'kagura', '<b>속공</b>, <b class="kw-bleed">출혈 1</b>', { keywords: ['rush'], bleed: 1 }),
  M('tw_n07', '성좌 방패 골렘', 'neutral', 'common', 4, 3, 5, 'paladin', '<b>도발</b>, <b>천상의 보호막</b>, <b>교환성</b>', { keywords: ['taunt', 'divineShield'], tradeable: true }),
  M('tw_n08', '황혼 서리 비룡', 'neutral', 'rare', 4, 4, 4, 'dragon', '용족. <b>주문 공격력 +1</b>, <b>함성:</b> 카드 1장 드로우!', { tribe: 'dragon', spellDamage: 1, battlecry: { type: 'draw', amount: 1 } }),
  M('tw_n09', '유령 암살 검사', 'neutral', 'rare', 4, 5, 3, 'night', '<b>은신</b>, <b>독성</b>', { keywords: ['stealth', 'poisonous'] }),
  M('tw_n10', '성광 반사 기사', 'neutral', 'rare', 5, 4, 6, 'sera', '<b>도발</b>, <b>반사</b>, <b>생명력 흡수</b>', { keywords: ['taunt', 'reflect', 'lifesteal'] }),
  M('tw_n11', '불사조 선봉대', 'neutral', 'rare', 5, 5, 4, 'ignis', '<b>속공</b>, <b>환생</b>, <b class="kw-crit">치명</b>', { keywords: ['rush', 'reborn', 'critical'] }),
  M('tw_n12', '공허 촉매 대현자', 'neutral', 'rare', 5, 4, 5, 'void', '<b>✨ 마법폭주:</b> 카드를 2장 뽑고 방어도 +4!', { keywords: ['spellburst'], spellburst: { type: 'draw', amount: 2, armor: 4 } }),
  M('tw_n13', '황혼 가시 히드라', 'neutral', 'epic', 6, 6, 6, 'colHyd', '야수. <b>반사</b>, <b class="kw-bleed">출혈 2</b>, <b>교환성</b>', { tribe: 'beast', keywords: ['reflect'], bleed: 2, tradeable: true }),
  M('tw_n14', '별빛 은신 용기사', 'neutral', 'epic', 6, 6, 5, 'dragon', '용족. <b>은신</b>, <b class="kw-crit">치명</b>, <b>환생</b>', { tribe: 'dragon', keywords: ['stealth', 'critical', 'reborn'] }),
  M('tw_n15', '성계 심판 골렘', 'neutral', 'epic', 7, 6, 8, 'helios', '<b>도발</b>, <b>반사</b>, <b>천상의 보호막</b>', { keywords: ['taunt', 'reflect', 'divineShield'] }),
  M('tw_n16', '황혼의 무기 파괴자', 'neutral', 'epic', 4, 4, 5, 'axe', '<b>교환성</b>. <b>함성:</b> 상대 무기 파괴 & 방어도 +4!', { tradeable: true, battlecry: { type: 'destroy_enemy_weapon', armor: 4 } }),
  M('tw_n17', '성좌의 암살자 제로', 'neutral', 'legendary', 6, 5, 5, 'archZero', '<b>은신</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>. <b>함성:</b> 무작위 적 하수인 처치!', { keywords: ['stealth', 'critical'], bleed: 3, battlecry: { type: 'destroy_random_enemy' } }),
  M('tw_n18', '영원의 불사조 헬리오스', 'neutral', 'legendary', 8, 7, 7, 'helios', '<b>돌진</b>, <b>환생</b>, <b class="kw-crit">치명</b>. 턴 종료 시 무작위 적에게 피해 4!', { keywords: ['charge', 'reborn', 'critical'], endOfTurnDmg: 4 }),
  M('tw_n19', '공허의 심연신 니알라토텝', 'neutral', 'legendary', 9, 8, 9, 'colHyd', '<b>도발</b>, <b>반사</b>, <b>환생</b>. <b>함성:</b> 모든 적 하수인에게 피해 3!', { keywords: ['taunt', 'reflect', 'reborn'], battlecry: { type: 'damage_enemies_aoe', amount: 3 } }),
  M('tw_n20', '성좌의 황혼 군주 아우렐리아', 'neutral', 'legendary', 10, 9, 10, 'twGod', '<b>⚡ 신화 전설 · 거수 +2</b>, <b>천보</b>, <b>반사</b>, <b class="kw-crit">치명</b>. 소환 시 집게발 & 포탑 동시 소환 + 3드로우!', {
    keywords: ['divineShield', 'reflect', 'critical'],
    colossalTokens: ['tok_col_claw', 'tok_col_turret'],
    battlecry: { type: 'draw', amount: 3 }
  })
];

export const TWILIGHT_EXPANSION_60 = Object.fromEntries(LIST.map(c => [c.id, c]));
