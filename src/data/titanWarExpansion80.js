// ASTRAL HEARTH — Update 6 (v7.5): ETERNAL TITAN WAR (영겁의 티탄 전쟁) — 80-Card Grand Expansion!
// 11 Classes × 6 Cards (66) + 14 Neutrals = 80 Cards (incl. 20 Brand-New 0~3 Cost Legendaries & Elemental Chain Synergy!)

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
  helios: './assets/art/raid_helios.jpg',
  lev: './assets/art/raid_leviathan_empress.jpg',
  archon: './assets/art/raid_archon_zero.jpg',
  twGod: './assets/art/card_twilight_god.jpg',
  citadel: './assets/art/loc_citadel.jpg',
  sanctum: './assets/art/loc_sanctum.jpg',
  starfall: './assets/art/quest_starfall.jpg',
  fire: './assets/art/card_fireball.jpg',
  dragon: './assets/art/card_dragon.jpg',
  paladin: './assets/art/card_paladin.jpg',
  axe: './assets/art/card_axe.jpg',
  excal: './assets/art/card_excalibur.jpg',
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
  night: './assets/art/char_nightshade.jpg'
};

const M = (id, name, classId, rarity, cost, atk, hp, art, desc, extra = {}) => ({
  id, name, classId, type: 'minion', rarity, cost, atk, hp,
  art: A[art] || A.star, desc, isExpansion: true, set: 'titan_war', ...extra
});
const S = (id, name, classId, rarity, cost, art, desc, effect, extra = {}) => ({
  id, name, classId, type: 'spell', rarity, cost,
  art: A[art] || A.starfall, desc, effect, isExpansion: true, set: 'titan_war', ...extra
});
const W = (id, name, classId, rarity, cost, atk, dur, art, desc, extra = {}) => ({
  id, name, classId, type: 'weapon', rarity, cost, atk, dur,
  art: A[art] || A.excal, desc, isExpansion: true, set: 'titan_war', ...extra
});

const LIST = [
  // ==================== 1. MAGE (6) ====================
  M('twar_m1', '성좌 불꽃 정령', 'mage', 'common', 1, 1, 2, 'fire', '정령. <b>정령 연쇄:</b> 직전 턴에 정령을 냈으면 +1/+1 & 1드로우!', { tribe: 'elemental', elementalChain: { bonusAtk: 1, bonusHp: 1, draw: 1 } }),
  M('twar_m2', '비전 꼬마 티탄 사서', 'mage', 'legendary', 1, 1, 3, 'norg', '<b>주문 공격력 +1</b>, <b>교환성</b>. <b>✨ 마법폭주:</b> 0코 [화염구] 1장 획득!', { set: 'low_leg', spellDamage: 1, tradeable: true, keywords: ['spellburst'], spellburst: { type: 'add_fireball' } }),
  S('twar_m3', '노르간논의 별비', 'mage', 'rare', 2, 'norg', '<b class="kw-crit">치명</b>. 무작위 적에게 피해 $2를 2회 & 방어도 +2!', { type: 'arcane_missiles', count: 2, dmg: 2, armor: 2 }, { keywords: ['critical'] }),
  M('twar_m4', '서리 수정 골렘', 'mage', 'rare', 3, 3, 4, 'frozen', '정령. <b>정령 연쇄:</b> 모든 적 하수인 피해 2 & 빙결!', { tribe: 'elemental', elementalChain: { aoe: 2, freezeAll: true } }),
  M('twar_m5', '별빛 천문대 기계병', 'mage', 'epic', 4, 4, 4, 'voltron', '기계. <b>🧲 합체</b>, <b>주문 공격력 +1</b>, <b>환생</b>.', { tribe: 'mech', magnetic: true, spellDamage: 1, keywords: ['reborn'] }),
  S('twar_m6', '성계의 대폭발', 'mage', 'epic', 7, 'starfall', '<b class="kw-crit">치명</b>. 모든 적 하수인에게 피해 $5 & 카드 2장 드로우!', { type: 'aoe_draw', amount: 5, draw: 2 }, { keywords: ['critical'] }),

  // ==================== 2. PALADIN (6) ====================
  M('twar_p1', '성광 꼬마 기계기사', 'paladin', 'common', 1, 1, 2, 'paladin', '기계. <b>천상의 보호막</b>, <b>도발</b>.', { tribe: 'mech', keywords: ['divineShield', 'taunt'] }),
  M('twar_p2', '아미투스의 전령 루미', 'paladin', 'legendary', 2, 2, 3, 'amitus', '<b>천상의 보호막</b>, <b>반사</b>. <b>함성:</b> 아군 전체 +1/+1!', { set: 'low_leg', keywords: ['divineShield', 'reflect'], battlecry: { type: 'buff_all_allies', atk: 1, hp: 1 } }),
  S('twar_p3', '여명의 기계 축복', 'paladin', 'common', 2, 'sera', '대상 아군에게 +2/+3과 <b>천상의 보호막</b>을 부여합니다!', { type: 'buff_shield', atk: 2, hp: 3 }, { needsTarget: true, targetFilter: 'friendly_minion' }),
  M('twar_p4', '태양검 수호자', 'paladin', 'rare', 3, 3, 4, 'helios', '<b>🔥 광폭:</b> 내 영웅 생명력 5 회복 & 2/2 성기사 소환!', { frenzy: { type: 'heal_hero', amount: 5 } }),
  W('twar_p5', '평화수호자의 성창', 'paladin', 'epic', 4, 4, 3, 'amitus', '<b class="kw-crit">치명</b>. 공격 시 영웅 생명력 +3 회복! <b>함성:</b> 아군 전체 보호막!', { keywords: ['critical'], onAttackHeal: 3, battlecry: { type: 'grant_shield_allies' } }),
  M('twar_p6', '황금 성전 거신', 'paladin', 'legendary', 7, 6, 8, 'amitus', '기계. <b>🧲 합체</b>, <b>도발</b>, <b>천상의 보호막</b>, <b>환생</b>.', { tribe: 'mech', magnetic: true, keywords: ['taunt', 'divineShield', 'reborn'] }),

  // ==================== 3. WARRIOR (6) ====================
  M('twar_w1', '용광로 미니 모루봇', 'warrior', 'common', 1, 1, 3, 'khaz', '기계. <b>도발</b>. <b>함성:</b> 방어도 +3!', { tribe: 'mech', keywords: ['taunt'], battlecry: { type: 'gain_armor', amount: 3 } }),
  W('twar_w2', '카즈고로스의 소형 망치', 'warrior', 'legendary', 2, 3, 2, 'khaz', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 방어도 +4!', { set: 'low_leg', keywords: ['critical'], bleed: 2, battlecry: { type: 'gain_armor', amount: 4 } }),
  S('twar_w3', '티탄 강철 방벽', 'warrior', 'common', 2, 'kael', '<b>교환성</b>. 방어도 +7 & 카드 1장 드로우!', { type: 'armor_draw', armor: 7, draw: 1 }, { tradeable: true }),
  M('twar_w4', '선혈 화염 광전사', 'warrior', 'rare', 3, 3, 5, 'khaz', '<b>🔥 광폭:</b> 방어도 +6 & 자신에게 +3/+1!', { frenzy: { type: 'armor_and_buff', armor: 6, atk: 3, hp: 1 } }),
  M('twar_w5', '강철 폭격 메카', 'warrior', 'epic', 4, 4, 5, 'voltron', '기계. <b>🧲 합체</b>, <b>속공</b>, <b>반사</b>.', { tribe: 'mech', magnetic: true, keywords: ['rush', 'reflect'] }),
  M('twar_w6', '용암 대장장이 오딘 Ω', 'warrior', 'legendary', 8, 7, 9, 'khaz', '<b>도발</b>, <b>반사</b>, <b class="kw-bleed">출혈 3</b>. <b>함성:</b> 방어도 +10 & 모든 적 하수인 피해 3!', { keywords: ['taunt', 'reflect'], bleed: 3, battlecry: { type: 'armor_and_aoe', armor: 10, dmg: 3 } }),

  // ==================== 4. ROGUE (6) ====================
  M('twar_r1', '스텔스 스파이더봇', 'rogue', 'common', 1, 2, 1, 'night', '기계. <b>은신</b>, <b class="kw-bleed">출혈 1</b>.', { tribe: 'mech', keywords: ['stealth'], bleed: 1 }),
  M('twar_r2', '볼트론 미니 드론 V-1', 'rogue', 'legendary', 1, 2, 2, 'voltron', '기계. <b>🧲 합체</b>, <b>은신</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 카드 1장 드로우!', { tribe: 'mech', magnetic: true, set: 'low_leg', keywords: ['stealth', 'critical'], battlecry: { type: 'draw', amount: 1 } }),
  S('twar_r3', '플라즈마 암살 절단', 'rogue', 'rare', 2, 'kagura', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 대상에게 피해 $3 (연계: $5)!', { type: 'damage', amount: 3, comboAmount: 5 }, { needsTarget: true, targetFilter: 'any', keywords: ['critical'], bleed: 2 }),
  M('twar_r4', '그림자 기계 자객', 'rogue', 'rare', 3, 4, 2, 'night', '기계. <b>은신</b>, <b>속공</b>, <b>독성</b>.', { tribe: 'mech', keywords: ['stealth', 'rush', 'poisonous'] }),
  M('twar_r5', '암흑 시계태엽 도적', 'rogue', 'epic', 4, 4, 4, 'kagura', '<b>질풍</b>, <b>은신</b>, <b class="kw-bleed">출혈 2</b>.', { keywords: ['windfury', 'stealth'], bleed: 2 }),
  S('twar_r6', '차원 암살 연쇄', 'rogue', 'epic', 5, 'void', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 모든 적 하수인 피해 $3 & 카드 2장 드로우!', { type: 'aoe_draw', amount: 3, draw: 2 }, { keywords: ['critical'], bleed: 2 }),

  // ==================== 5. HUNTER (6) ====================
  M('twar_h1', '태엽 사냥개 봇', 'hunter', 'common', 1, 2, 1, 'voltron', '기계. <b>돌진</b>, <b class="kw-crit">치명</b>.', { tribe: 'mech', keywords: ['charge', 'critical'] }),
  M('twar_h2', '아그라마르의 새끼 늑대', 'hunter', 'legendary', 2, 3, 2, 'kagura', '야수. <b>돌진</b>, <b>환생</b>, <b class="kw-bleed">출혈 2</b>!', { tribe: 'beast', set: 'low_leg', keywords: ['charge', 'reborn'], bleed: 2 }),
  S('twar_h3', '티탄 사냥 화살', 'hunter', 'common', 2, 'edge', '<b class="kw-crit">치명</b>. 대상에게 피해 $3 & 적 영웅에게 피해 $2!', { type: 'damage_and_face', amount: 3, face: 2 }, { needsTarget: true, targetFilter: 'any', keywords: ['critical'] }),
  M('twar_h4', '화염 갈기 사자', 'hunter', 'rare', 3, 4, 3, 'helios', '야수. <b>속공</b>, <b>🔥 광폭:</b> 적 영웅에게 피해 3!', { tribe: 'beast', keywords: ['rush'], frenzy: { type: 'snipe_and_stealth', dmg: 3 } }),
  M('twar_h5', '기계 야수 폭격룡', 'hunter', 'epic', 5, 5, 5, 'dragon', '기계. <b>🧲 합체</b>, <b>돌진</b>, <b class="kw-crit">치명</b>.', { tribe: 'mech', magnetic: true, keywords: ['charge', 'critical'] }),
  M('twar_h6', '원시 티탄 히드라 렉스', 'hunter', 'legendary', 7, 7, 7, 'hydra', '야수. <b>돌진</b>, <b>환생</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>!', { tribe: 'beast', keywords: ['charge', 'reborn', 'critical'], bleed: 3 }),

  // ==================== 6. PRIEST (6) ====================
  M('twar_pr1', '성좌 빛의 정령', 'priest', 'common', 1, 1, 3, 'lunaria', '정령. <b>생명력 흡수</b>. <b>정령 연쇄:</b> 영웅 생명력 4 회복!', { tribe: 'elemental', keywords: ['lifesteal'], elementalChain: { healHero: 4 } }),
  M('twar_pr2', '아만툴의 축복 사제', 'priest', 'legendary', 2, 2, 4, 'lunaria', '<b>생명력 흡수</b>, <b>환생</b>. <b>✨ 마법폭주:</b> 영웅 5 회복 & 1드로우!', { set: 'low_leg', keywords: ['lifesteal', 'reborn', 'spellburst'], spellburst: { type: 'heal_hero', amount: 5 } }),
  S('twar_pr3', '시간의 정화 빛', 'priest', 'common', 2, 'sanctum', '<b>교환성</b>. 영웅 생명력 5 회복 & 카드 1장 드로우!', { type: 'heal_and_draw', heal: 5, draw: 1 }, { tradeable: true }),
  M('twar_pr4', '성광 부활 언데드', 'priest', 'rare', 3, 3, 4, 'dk', '언데드. <b>도발</b>, <b>환생</b>, <b>생명력 흡수</b>.', { tribe: 'undead', keywords: ['taunt', 'reborn', 'lifesteal'] }),
  S('twar_pr5', '성좌의 어둠 파동', 'priest', 'epic', 4, 'void', '<b class="kw-crit">치명</b>. 모든 적 하수인에게 피해 $3 & 피해량만큼 회복!', { type: 'aoe_lifesteal', amount: 3 }, { keywords: ['critical'] }),
  M('twar_pr6', '영원의 대천사 세라프 Ω', 'priest', 'legendary', 6, 5, 8, 'amitus', '<b>도발</b>, <b>생명력 흡수</b>, <b>반사</b>, <b>환생</b>.', { keywords: ['taunt', 'lifesteal', 'reflect', 'reborn'] }),

  // ==================== 7. WARLOCK (6) ====================
  M('twar_wl1', '공허 불꽃 임프', 'warlock', 'common', 1, 2, 2, 'ignis', '악마. <b>함성:</b> 적 영웅 피해 1 & 내 영웅 1 회복.', { tribe: 'demon', battlecry: { type: 'drain_hero', amount: 1 } }),
  M('twar_wl2', '살게라스의 전령 임프왕', 'warlock', 'legendary', 2, 3, 2, 'sargeras', '악마. <b>속공</b>, <b>생명력 흡수</b>, <b class="kw-bleed">출혈 2</b>. <b>죽메:</b> 카드 1장 드로우!', { tribe: 'demon', set: 'low_leg', keywords: ['rush', 'lifesteal'], bleed: 2, deathrattle: { type: 'draw', amount: 1 } }),
  S('twar_wl3', '심연의 영혼 착취', 'warlock', 'common', 2, 'void', '<b class="kw-crit">치명</b>. 대상에게 피해 $3 & 피해량만큼 내 영웅 회복!', { type: 'damage_lifesteal', amount: 3 }, { needsTarget: true, targetFilter: 'any', keywords: ['critical'] }),
  M('twar_wl4', '불타는 언데드 지옥견', 'warlock', 'rare', 3, 4, 3, 'sargeras', '언데드. <b>돌진</b>, <b>환생</b>.', { tribe: 'undead', keywords: ['charge', 'reborn'] }),
  M('twar_wl5', '혼돈의 수호 거신', 'warlock', 'epic', 5, 5, 6, 'sargeras', '악마. <b>도발</b>, <b>생명력 흡수</b>, <b>반사</b>.', { tribe: 'demon', keywords: ['taunt', 'lifesteal', 'reflect'] }),
  S('twar_wl6', '살게라스의 화염비', 'warlock', 'epic', 6, 'sargeras', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 모든 적 하수인에게 피해 $4 & 4/4 악마 소환!', { type: 'aoe_and_summon', amount: 4, tokenId: 'tok_fel_demon' }, { keywords: ['critical'], bleed: 2 }),

  // ==================== 8. DRUID (6) ====================
  M('twar_d1', '이오나의 새싹 정령', 'druid', 'common', 1, 1, 2, 'eonar', '정령. <b>정령 연쇄:</b> 방어도 +3 & 카드 1장 드로우!', { tribe: 'elemental', elementalChain: { armor: 3, draw: 1 } }),
  M('twar_d2', '생명의 꼬마 수호수', 'druid', 'legendary', 2, 2, 4, 'eonar', '<b>도발</b>, <b>환생</b>. <b>함성:</b> 빈 마나 수정 +1!', { set: 'low_leg', keywords: ['taunt', 'reborn'], battlecry: { type: 'ramp_mana', amount: 1 } }),
  S('twar_d3', '세계수의 풍요', 'druid', 'common', 2, 'eonar', '<b>교환성</b>. 빈 마나 수정 +1 & 방어도 +3!', { type: 'ramp_and_armor', mana: 1, armor: 3 }, { tradeable: true }),
  M('twar_d4', '에메랄드 비취 정령', 'druid', 'rare', 3, 3, 4, 'vesper', '정령. <b>정령 연쇄:</b> 비취 골렘 소환 & +1/+1!', { tribe: 'elemental', elementalChain: { bonusAtk: 1, bonusHp: 1, summonJade: true } }),
  M('twar_d5', '고대 숲의 별빛 곰', 'druid', 'epic', 5, 5, 7, 'vesper', '야수. <b>도발</b>, <b>반사</b>, <b>🔥 광폭:</b> 내 영웅 생명력 6 회복!', { tribe: 'beast', keywords: ['taunt', 'reflect'], frenzy: { type: 'heal_hero', amount: 6 } }),
  M('twar_d6', '별빛 세계수 화신 Ω', 'druid', 'legendary', 8, 7, 10, 'eonar', '정령. <b>도발</b>, <b>천상의 보호막</b>, <b>환생</b>. <b>함성:</b> 모든 아군 +2/+2!', { tribe: 'elemental', keywords: ['taunt', 'divineShield', 'reborn'], battlecry: { type: 'buff_all_allies', atk: 2, hp: 2 } }),

  // ==================== 9. SHAMAN (6) ====================
  M('twar_s1', '번개 불꽃 정령', 'shaman', 'common', 1, 2, 1, 'lev', '정령. <b>정령 연쇄:</b> 무작위 적에게 피해 2!', { tribe: 'elemental', elementalChain: { snipe: 2 } }),
  M('twar_s2', '골가네스의 폭풍 꼬마령', 'shaman', 'legendary', 2, 2, 3, 'lev', '정령. <b>주문 공격력 +1</b>, <b>질풍</b>. <b>정령 연쇄:</b> 카드 2장 드로우!', { tribe: 'elemental', set: 'low_leg', spellDamage: 1, keywords: ['windfury'], elementalChain: { draw: 2 } }),
  S('twar_s3', '천둥 연쇄 번개', 'shaman', 'common', 2, 'lev', '<b class="kw-crit">치명</b>. 대상에게 피해 $3 & 적 전체 하수인 피해 $1!', { type: 'damage_and_aoe', amount: 3, aoe: 1 }, { needsTarget: true, targetFilter: 'any', keywords: ['critical'] }),
  M('twar_s4', '폭풍우 거대 정령', 'shaman', 'rare', 4, 4, 5, 'lev', '정령. <b>도발</b>, <b>정령 연쇄:</b> 모든 적 하수인에게 피해 2!', { tribe: 'elemental', keywords: ['taunt'], elementalChain: { aoe: 2 } }),
  W('twar_s5', '골가네스의 번개 창', 'shaman', 'epic', 3, 3, 3, 'lev', '<b class="kw-crit">치명</b>. <b>함성:</b> 2/2 비취 골렘 소환!', { keywords: ['critical'], battlecry: { type: 'summon_jade' } }),
  M('twar_s6', '폭풍의 군주 알라키르 Ω', 'shaman', 'legendary', 7, 5, 7, 'lev', '정령. <b>돌진</b>, <b>질풍</b>, <b>천상의 보호막</b>, <b>도발</b>, <b class="kw-crit">치명</b>!', { tribe: 'elemental', keywords: ['charge', 'windfury', 'divineShield', 'taunt', 'critical'] }),

  // ==================== 10. DEATH KNIGHT (6) ====================
  M('twar_dk1', '서리 해골 정찰병', 'deathknight', 'common', 1, 2, 1, 'dk', '언데드. <b>환생</b>. <b>함성:</b> 💀 시체 +1!', { tribe: 'undead', keywords: ['reborn'], battlecry: { type: 'gain_corpses', amount: 1 } }),
  M('twar_dk2', '시초자의 룬 기사 미니', 'deathknight', 'legendary', 2, 3, 2, 'dk', '언데드. <b>속공</b>, <b>환생</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 💀 시체 +2!', { tribe: 'undead', set: 'low_leg', keywords: ['rush', 'reborn'], bleed: 2, battlecry: { type: 'gain_corpses', amount: 2 } }),
  S('twar_dk3', '부정의 룬 폭발', 'deathknight', 'rare', 2, 'citadel', '💀 시체 2 소모 시 모든 적 하수인에게 피해 $3 (부족 시 $1)!', { type: 'corpse_aoe', corpseCost: 2, amount: 1, bonusAmount: 3 }),
  M('twar_dk4', '얼음왕관 언데드 수호병', 'deathknight', 'common', 3, 3, 5, 'frozen', '언데드. <b>도발</b>, <b>환생</b>.', { tribe: 'undead', keywords: ['taunt', 'reborn'] }),
  M('twar_dk5', '선혈 룬 학살자', 'deathknight', 'epic', 5, 5, 5, 'dk', '언데드. <b>생명력 흡수</b>, <b>환생</b>, <b class="kw-bleed">출혈 2</b>.', { tribe: 'undead', keywords: ['lifesteal', 'reborn'], bleed: 2 }),
  M('twar_dk6', '서리고룡 군주 사피론 Ω', 'deathknight', 'legendary', 7, 6, 8, 'frozen', '용족. <b>도발</b>, <b>환생</b>. <b>함성:</b> 모든 적 빙결 & 💀 시체 +4!', { tribe: 'dragon', keywords: ['taunt', 'reborn'], battlecry: { type: 'dk_freeze_corpses', corpses: 4 } }),

  // ==================== 11. DEMON HUNTER (6) ====================
  M('twar_dh1', '지옥불 정찰 악마', 'demonhunter', 'common', 1, 2, 1, 'dh', '악마. <b>속공</b>. <b>추방자:</b> 공격력 +2!', { tribe: 'demon', keywords: ['rush'], outcast: { bonusAtk: 2 } }),
  M('twar_dh2', '아르거스의 꼬마 추적자', 'demonhunter', 'legendary', 2, 3, 2, 'dh', '<b>돌진</b>, <b class="kw-crit">치명</b>. <b>추방자:</b> 영웅 공격력 +2 & 1드로우!', { set: 'low_leg', keywords: ['charge', 'critical'], outcast: { heroAtk: 2, draw: 1 } }),
  S('twar_dh3', '에메랄드 쌍검 베기', 'demonhunter', 'common', 2, 'edge', '<b class="kw-crit">치명</b>. 이번 턴 영웅 공격력 +3 & <b>추방자:</b> 생명력 3 회복!', { type: 'temp_hero_atk', amount: 3 }, { keywords: ['critical'], outcast: { healHero: 3 } }),
  M('twar_dh4', '지옥불 기계 악마', 'demonhunter', 'rare', 3, 3, 4, 'voltron', '기계. <b>🧲 합체</b>, <b>생명력 흡수</b>, <b class="kw-bleed">출혈 1</b>.', { tribe: 'mech', magnetic: true, keywords: ['lifesteal'], bleed: 1 }),
  M('twar_dh5', '검은 사원 암살단장', 'demonhunter', 'epic', 4, 5, 3, 'dh', '<b>속공</b>, <b>은신</b>, <b class="kw-crit">치명</b>. <b>추방자:</b> 비용 (1) 감소!', { keywords: ['rush', 'stealth', 'critical'], outcast: { costReduce: 1 } }),
  M('twar_dh6', '혼돈의 날개 일리아나 Ω', 'demonhunter', 'legendary', 6, 6, 6, 'dh', '악마. <b>돌진</b>, <b>질풍</b>, <b>생명력 흡수</b>. <b>추방자:</b> 비용 (2) 감소!', { tribe: 'demon', keywords: ['charge', 'windfury', 'lifesteal'], outcast: { costReduce: 2 } }),

  // ==================== 12. NEUTRAL (14: incl. 9 Brand-New 0~3 Cost Legendaries!) ====================
  M('twar_n01', '티탄의 꼬마 정령 루미', 'neutral', 'legendary', 0, 1, 2, 'eonar', '정령. <b>도발</b>, <b>교환성</b>. <b>정령 연쇄:</b> 카드 1장 드로우!', { tribe: 'elemental', set: 'low_leg', keywords: ['taunt'], tradeable: true, elementalChain: { draw: 1 } }),
  M('twar_n02', '미니 합체 스파크봇', 'neutral', 'legendary', 0, 1, 1, 'voltron', '기계. <b>🧲 합체</b>, <b>천상의 보호막</b>, <b class="kw-crit">치명</b>!', { tribe: 'mech', magnetic: true, set: 'low_leg', keywords: ['divineShield', 'critical'] }),
  M('twar_n03', '황금 태엽 요정 핑키', 'neutral', 'legendary', 1, 2, 1, 'star', '기계. <b>속공</b>, <b>환생</b>. <b>함성:</b> 방어도 +2!', { tribe: 'mech', set: 'low_leg', keywords: ['rush', 'reborn'], battlecry: { type: 'gain_armor', amount: 2 } }),
  M('twar_n04', '별빛 해골 악사 본즈', 'neutral', 'legendary', 1, 2, 2, 'dk', '언데드. <b>환생</b>, <b class="kw-bleed">출혈 1</b>. <b>죽메:</b> 카드 1장 드로우!', { tribe: 'undead', set: 'low_leg', keywords: ['reborn'], bleed: 1, deathrattle: { type: 'draw', amount: 1 } }),
  M('twar_n05', '티탄 파수꾼 미니 오딘', 'neutral', 'legendary', 2, 2, 4, 'amitus', '<b>도발</b>, <b>반사</b>, <b>🔥 광폭:</b> 방어도 +4 & 천보!', { set: 'low_leg', keywords: ['taunt', 'reflect'], frenzy: { type: 'armor_and_shield', armor: 4 } }),
  M('twar_n06', '정령 군주 미니 라그나로스', 'neutral', 'legendary', 2, 2, 3, 'fire', '정령. <b class="kw-crit">치명</b>. <b>정령 연쇄:</b> 무작위 적에게 피해 3!', { tribe: 'elemental', set: 'low_leg', keywords: ['critical'], elementalChain: { snipe: 3 } }),
  M('twar_n07', '은신 기계 스파이 007', 'neutral', 'legendary', 2, 3, 2, 'night', '기계. <b>🧲 합체</b>, <b>은신</b>, <b class="kw-bleed">출혈 2</b>!', { tribe: 'mech', magnetic: true, set: 'low_leg', keywords: ['stealth'], bleed: 2 }),
  M('twar_n08', '별빛 시공 마술사 제피', 'neutral', 'legendary', 3, 3, 4, 'norg', '<b>주문 공격력 +1</b>, <b>교환성</b>. <b>함성:</b> 카드 2장 드로우!', { set: 'low_leg', spellDamage: 1, tradeable: true, battlecry: { type: 'draw', amount: 2 } }),
  M('twar_n09', '언데드 뱀파이어 백작', 'neutral', 'legendary', 3, 3, 4, 'dk', '언데드. <b>생명력 흡수</b>, <b>환생</b>, <b class="kw-bleed">출혈 2</b>.', { tribe: 'undead', set: 'low_leg', keywords: ['lifesteal', 'reborn'], bleed: 2 }),
  M('twar_n10', '성계 정령 군단장', 'neutral', 'rare', 4, 4, 5, 'helios', '정령. <b>도발</b>. <b>정령 연쇄:</b> 모든 아군 +1/+2!', { tribe: 'elemental', keywords: ['taunt'], elementalChain: { buffAllAtk: 1, buffAllHp: 2 } }),
  M('twar_n11', '태엽 합체 방어포탑', 'neutral', 'common', 4, 3, 6, 'voltron', '기계. <b>🧲 합체</b>, <b>도발</b>, <b>반사</b>.', { tribe: 'mech', magnetic: true, keywords: ['taunt', 'reflect'] }),
  M('twar_n12', '언데드 망령 기병대', 'neutral', 'rare', 5, 5, 4, 'citadel', '언데드. <b>속공</b>, <b>환생</b>, <b class="kw-crit">치명</b>.', { tribe: 'undead', keywords: ['rush', 'reborn', 'critical'] }),
  M('twar_n13', '별빛 거대 정령 아스트랄', 'neutral', 'epic', 6, 6, 7, 'twGod', '정령. <b>천상의 보호막</b>. <b>정령 연쇄:</b> 적 영웅 피해 5 & 5회복!', { tribe: 'elemental', keywords: ['divineShield'], elementalChain: { faceDmg: 5, healHero: 5 } }),
  M('twar_n14', '영겁의 신수 바하무트 Ω', 'neutral', 'legendary', 9, 9, 9, 'dragon', '용족. <b>⚡ 거수 +2</b>, <b>천상의 보호막</b>, <b class="kw-crit">치명</b>. 소환 시 집게발·히드라 머리 동시 소환!', { tribe: 'dragon', keywords: ['divineShield', 'critical'], colossalTokens: ['tok_col_claw', 'tok_col_head'] })
];

export const TITAN_WAR_EXPANSION_80 = Object.fromEntries(LIST.map(c => [c.id, c]));
