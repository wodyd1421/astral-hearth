// ASTRAL HEARTH — Update 3 (v7.2): 4 Major Combat Mechanics & 3 New Tribes!
// 🧲 Magnetic (10) · 🔥 Frenzy (10) · 🌑 Dormant (10) · ⚒️ Forge (10) = 40 New Cards (incl. 10 Low-Cost Legendaries!)
// + New Tribes: mech (기계), undead (언데드), elemental (정령) + Tribe Retrofit!

const ART = {
  voltron: './assets/art/mech_voltron.jpg',
  colHyd: './assets/art/col_hydra.jpg',
  star: './assets/art/lc_star_symphony.jpg',
  edge: './assets/art/lc_astral_edge.jpg',
  void: './assets/art/lc_void_eclipse.jpg',
  frozen: './assets/art/lc_frozen_oath.jpg',
  paladin: './assets/art/card_paladin.jpg',
  axe: './assets/art/card_axe.jpg',
  excal: './assets/art/card_excalibur.jpg',
  fire: './assets/art/card_fireball.jpg',
  dragon: './assets/art/card_dragon.jpg',
  sanctum: './assets/art/loc_sanctum.jpg',
  citadel: './assets/art/loc_citadel.jpg',
  helios: './assets/art/raid_helios.jpg',
  levEmp: './assets/art/raid_leviathan_empress.jpg',
  twGod: './assets/art/card_twilight_god.jpg',
  dkHero: './assets/art/hero_dk_class.jpg',
  dhHero: './assets/art/hero_dh_class.jpg',
  kael: './assets/art/char_kael.jpg',
  sera: './assets/art/char_seraphina.jpg',
  astra: './assets/art/char_astra.jpg',
  kagura: './assets/art/char_kagura.jpg',
  ignis: './assets/art/char_ignis.jpg',
  vesper: './assets/art/char_vesper.jpg',
  lunaria: './assets/art/char_lunaria.jpg',
  night: './assets/art/char_nightshade.jpg'
};

const M = (id, name, classId, rarity, cost, atk, hp, artKey, desc, extra = {}) => ({
  id, name, classId, type: 'minion', rarity, cost, atk, hp,
  art: ART[artKey] || ART.voltron, desc, isExpansion: true, set: 'titan_war', ...extra
});
const S = (id, name, classId, rarity, cost, artKey, desc, effect, extra = {}) => ({
  id, name, classId, type: 'spell', rarity, cost,
  art: ART[artKey] || ART.star, desc, effect, isExpansion: true, set: 'titan_war', ...extra
});

const LIST = [
  // ==================== 🧲 MAGNETIC (10 Mech Cards, incl. 3 Low-Cost Legendaries!) ====================
  M('mv7_mag_01', '성계 마이크로봇', 'neutral', 'common', 1, 1, 2, 'voltron', '기계. <b>🧲 합체</b>, <b>천상의 보호막</b>. 아군 기계에 영구 합체 가능!', { tribe: 'mech', magnetic: true, keywords: ['divineShield'] }),
  M('mv7_mag_02', '스파크 기어 드론', 'neutral', 'rare', 2, 2, 2, 'star', '기계. <b>🧲 합체</b>, <b>속공</b>, <b class="kw-crit">치명</b>.', { tribe: 'mech', magnetic: true, keywords: ['rush', 'critical'] }),
  M('mv7_mag_03', '황금 코어 미니 질리악스', 'neutral', 'legendary', 2, 2, 2, 'paladin', '기계. <b>🧲 합체</b>, <b>도발</b>, <b>천상의 보호막</b>, <b>생명력 흡수</b>!', { tribe: 'mech', magnetic: true, set: 'low_leg', keywords: ['taunt', 'divineShield', 'lifesteal'] }),
  M('mv7_mag_04', '강철 톱날 모듈', 'warrior', 'rare', 2, 2, 3, 'voltron', '기계. <b>🧲 합체</b>, <b>반사</b>, <b class="kw-bleed">출혈 2</b>.', { tribe: 'mech', magnetic: true, keywords: ['reflect'], bleed: 2 }),
  M('mv7_mag_05', '성광 방어 모듈', 'paladin', 'common', 3, 2, 4, 'sera', '기계. <b>🧲 합체</b>, <b>도발</b>, <b>천상의 보호막</b>.', { tribe: 'mech', magnetic: true, keywords: ['taunt', 'divineShield'] }),
  M('mv7_mag_06', '은신 암살 드론 X-9', 'rogue', 'legendary', 2, 3, 2, 'night', '기계. <b>🧲 합체</b>, <b>은신</b>, <b>독성</b>, <b class="kw-crit">치명</b>!', { tribe: 'mech', magnetic: true, set: 'low_leg', keywords: ['stealth', 'poisonous', 'critical'] }),
  M('mv7_mag_07', '회전폭풍 터빈', 'shaman', 'rare', 3, 3, 2, 'levEmp', '기계. <b>🧲 합체</b>, <b>질풍</b>, <b>환생</b>.', { tribe: 'mech', magnetic: true, keywords: ['windfury', 'reborn'] }),
  M('mv7_mag_08', '비전 과충전 코어', 'mage', 'legendary', 3, 2, 4, 'astra', '기계. <b>🧲 합체</b>, <b>주문 공격력 +2</b>, <b>천상의 보호막</b>!', { tribe: 'mech', magnetic: true, set: 'low_leg', spellDamage: 2, keywords: ['divineShield'] }),
  M('mv7_mag_09', '합체 거신: 아스트랄 메카', 'neutral', 'epic', 5, 4, 6, 'voltron', '기계. <b>🧲 합체</b>, <b>도발</b>, <b>반사</b>, <b>환생</b>.', { tribe: 'mech', magnetic: true, keywords: ['taunt', 'reflect', 'reborn'] }),
  M('mv7_mag_10', '볼트론 프라임·합체 군주', 'neutral', 'legendary', 6, 5, 6, 'voltron', '기계. <b>🧲 합체</b>, <b>질풍</b>, <b>천상의 보호막</b>, <b class="kw-crit">치명</b>, <b>생명력 흡수</b>!', { tribe: 'mech', magnetic: true, keywords: ['windfury', 'divineShield', 'critical', 'lifesteal'] }),

  // ==================== 🔥 FRENZY (10 Cards, incl. 3 Low-Cost Legendaries!) ====================
  M('mv7_frz_01', '광폭의 선봉기사', 'warrior', 'common', 2, 2, 4, 'kael', '<b>🔥 광폭:</b> 방어도 +5 획득 & 자신에게 +2/+1!', { frenzy: { type: 'armor_and_buff', armor: 5, atk: 2, hp: 1 } }),
  M('mv7_frz_02', '불꽃꼬리 광전사', 'neutral', 'common', 2, 2, 3, 'fire', '정령. <b>🔥 광폭:</b> 모든 적 하수인에게 피해 1!', { tribe: 'elemental', frenzy: { type: 'aoe_enemies', amount: 1 } }),
  M('mv7_frz_03', '황혼의 백부장 카시우스', 'neutral', 'legendary', 2, 2, 4, 'kael', '<b>도발</b>. <b>🔥 광폭:</b> 카드 2장 드로우 & 천상의 보호막 획득!', { set: 'low_leg', keywords: ['taunt'], frenzy: { type: 'draw_and_shield', draw: 2 } }),
  M('mv7_frz_04', '검투장 혈투사 리나', 'rogue', 'legendary', 3, 3, 4, 'kagura', '<b>속공</b>, <b class="kw-bleed">출혈 2</b>. <b>🔥 광폭:</b> 무작위 적 피해 4 & 은신!', { set: 'low_leg', keywords: ['rush'], bleed: 2, frenzy: { type: 'snipe_and_stealth', dmg: 4 } }),
  M('mv7_frz_05', '성광 성기사단장 로타르', 'paladin', 'rare', 3, 2, 5, 'sera', '<b>도발</b>. <b>🔥 광폭:</b> 모든 아군 하수인 +1/+2 & 3 회복!', { keywords: ['taunt'], frenzy: { type: 'buff_allies_heal', atk: 1, hp: 2, heal: 3 } }),
  M('mv7_frz_06', '서리 해골 광폭병', 'deathknight', 'rare', 3, 3, 4, 'dkHero', '언데드. <b>환생</b>. <b>🔥 광폭:</b> 💀 시체 +3 & 2/2 속공 죽음기사 소환!', { tribe: 'undead', keywords: ['reborn'], frenzy: { type: 'dk_corpse_summon', corpses: 3 } }),
  M('mv7_frz_07', '사막 폭풍 정령', 'shaman', 'rare', 4, 3, 6, 'levEmp', '정령. <b>🔥 광폭:</b> 모든 적 하수인에게 피해 2 & 빙결!', { tribe: 'elemental', frenzy: { type: 'aoe_freeze', amount: 2 } }),
  M('mv7_frz_08', '지옥불 광폭 추적자', 'demonhunter', 'legendary', 3, 3, 4, 'dhHero', '악마. <b>속공</b>. <b>🔥 광폭:</b> 이번 턴 영웅 공격력 +3 & 1드로우!', { tribe: 'demon', set: 'low_leg', keywords: ['rush'], frenzy: { type: 'dh_atk_draw', heroAtk: 3, draw: 1 } }),
  M('mv7_frz_09', '빛의 수호 천사장', 'priest', 'epic', 4, 3, 6, 'lunaria', '<b>도발</b>, <b>생명력 흡수</b>. <b>🔥 광폭:</b> 내 영웅 생명력 +6 회복!', { keywords: ['taunt', 'lifesteal'], frenzy: { type: 'heal_hero', amount: 6 } }),
  M('mv7_frz_10', '성계 강철 거신 바르가스', 'warrior', 'epic', 5, 4, 7, 'helios', '<b>도발</b>, <b>반사</b>. <b>🔥 광폭:</b> 모든 적 하수인에게 피해 2 & 방어도 +6!', { keywords: ['taunt', 'reflect'], frenzy: { type: 'aoe_and_armor', amount: 2, armor: 6 } }),

  // ==================== 🌑 DORMANT (10 Cards, incl. 2 Low-Cost Legendaries!) ====================
  M('mv7_drm_01', '잠든 성좌 불사조', 'mage', 'rare', 1, 3, 3, 'fire', '정령. <b>🌑 휴면 2턴</b>. <b>주문 공격력 +2</b>. 각성 시 무작위 적 피해 3!', { tribe: 'elemental', spellDamage: 2, dormantTurns: 2, dormantAwaken: { type: 'snipe', dmg: 3 } }),
  M('mv7_drm_02', '감금된 지옥불 사냥개', 'demonhunter', 'common', 2, 4, 3, 'dhHero', '악마. <b>🌑 휴면 2턴</b>, <b>돌진</b>. 각성 시 내 영웅 공격력 +2!', { tribe: 'demon', keywords: ['charge'], dormantTurns: 2, dormantAwaken: { type: 'hero_atk', amount: 2 } }),
  M('mv7_drm_03', '봉인된 별빛 용알', 'neutral', 'legendary', 2, 4, 5, 'dragon', '용족. <b>🌑 휴면 2턴</b>, <b>도발</b>. 각성 시 카드 2장 드로우 & 천보!', { tribe: 'dragon', set: 'low_leg', keywords: ['taunt'], dormantTurns: 2, dormantAwaken: { type: 'draw_shield', draw: 2 } }),
  M('mv7_drm_04', '감금된 공허 군주', 'warlock', 'rare', 3, 5, 5, 'void', '악마. <b>🌑 휴면 2턴</b>, <b>도발</b>, <b>생명력 흡수</b>. 각성 시 모든 적 하수인에게 피해 2!', { tribe: 'demon', keywords: ['taunt', 'lifesteal'], dormantTurns: 2, dormantAwaken: { type: 'aoe_enemies', amount: 2 } }),
  M('mv7_drm_05', '봉인된 숲의 정령왕', 'druid', 'rare', 3, 4, 6, 'vesper', '정령. <b>🌑 휴면 2턴</b>. 각성 시 빈 마나 수정 +1 (10 초과 가능) & 모든 아군 +2/+2!', { tribe: 'elemental', dormantTurns: 2, dormantAwaken: { type: 'ramp_buff_all', atk: 2, hp: 2 } }),
  M('mv7_drm_06', '동면한 사냥 매머드', 'hunter', 'common', 3, 5, 4, 'colHyd', '야수. <b>🌑 휴면 2턴</b>, <b>속공</b>, <b class="kw-crit">치명</b>. 각성 시 적 영웅 피해 4!', { tribe: 'beast', keywords: ['rush', 'critical'], dormantTurns: 2, dormantAwaken: { type: 'face_dmg', dmg: 4 } }),
  M('mv7_drm_07', '얼음관의 고대 리치', 'deathknight', 'legendary', 3, 4, 5, 'citadel', '언데드. <b>🌑 휴면 2턴</b>, <b>환생</b>. 각성 시 모든 적 하수인 빙결 & 💀 시체 +3!', { tribe: 'undead', set: 'low_leg', keywords: ['reborn'], dormantTurns: 2, dormantAwaken: { type: 'freeze_corpses', corpses: 3 } }),
  M('mv7_drm_08', '침묵의 빛 거신', 'priest', 'rare', 4, 5, 7, 'sanctum', '<b>🌑 휴면 2턴</b>, <b>도발</b>, <b>반사</b>. 각성 시 내 영웅 6 회복!', { keywords: ['taunt', 'reflect'], dormantTurns: 2, dormantAwaken: { type: 'heal_hero', amount: 6 } }),
  M('mv7_drm_09', '태양신전의 황금 사자', 'paladin', 'epic', 4, 6, 6, 'helios', '야수. <b>🌑 휴면 2턴</b>, <b>천상의 보호막</b>. 각성 시 모든 아군 보호막 부여!', { tribe: 'beast', keywords: ['divineShield'], dormantTurns: 2, dormantAwaken: { type: 'shield_allies' } }),
  M('mv7_drm_10', '감금된 종말의 용 말리고스 Ω', 'neutral', 'legendary', 6, 5, 7, 'twGod', '용족. <b>🌑 휴면 2턴</b>, <b>주문 공격력 +2</b>. 각성 시 모든 적 하수인에게 피해 3!', { tribe: 'dragon', spellDamage: 2, dormantTurns: 2, dormantAwaken: { type: 'aoe_enemies', amount: 3 } }),

  // ==================== ⚒️ FORGE (10 Cards, incl. 2 Low-Cost Legendaries!) ====================
  S('mv7_frg_01', '티탄의 불꽃 단조', 'mage', 'common', 2, 'fire', '<b>⚒️ 제련 (2코)</b>. 대상에게 피해 $3 (제련 시: 피해 $5 & 1드로우!)', { type: 'damage', amount: 3 }, {
    needsTarget: true, targetFilter: 'any',
    forge: { cost: 2, name: '티탄의 불꽃 단조 (제련★)', desc: '<b>★ 제련 완료!</b> 대상에게 피해 $5 & 카드 1장 드로우!', effect: { type: 'damage_and_draw', amount: 5, draw: 1 } }
  }),
  S('mv7_frg_02', '성광의 방패 단조', 'paladin', 'common', 2, 'paladin', '<b>⚒️ 제련 (2코)</b>. 아군 전체 +1/+1 (제련 시: +2/+2 & 천상의 보호막!)', { type: 'buff_all_allies', atk: 1, hp: 1 }, {
    forge: { cost: 2, name: '성광의 방패 단조 (제련★)', desc: '<b>★ 제련 완료!</b> 아군 전체 +2/+2 & <b>천상의 보호막</b>!', effect: { type: 'buff_all_allies', atk: 2, hp: 2, shield: true } }
  }),
  S('mv7_frg_03', '강철 요새 단조', 'warrior', 'common', 2, 'axe', '<b>⚒️ 제련 (2코)</b>. 방어도 +5 (제련 시: 방어도 +10 & 카드 1장 드로우!)', { type: 'armor_draw', armor: 5, draw: 0 }, {
    forge: { cost: 2, name: '강철 요새 단조 (제련★)', desc: '<b>★ 제련 완료!</b> 방어도 +10 & 카드 1장 드로우!', effect: { type: 'armor_draw', armor: 10, draw: 1 } }
  }),
  M('mv7_frg_04', '태엽 대장장이 틴커벨', 'neutral', 'legendary', 2, 2, 3, 'voltron', '기계. <b>⚒️ 제련 (2코)</b>. <b>함성:</b> 1드로우 (제련 시: 4/5 천보·도발 & 2드로우!)', {
    tribe: 'mech', set: 'low_leg', battlecry: { type: 'draw', amount: 1 },
    forge: { cost: 2, name: '태엽 대장장이 틴커벨 (제련★)', atk: 4, hp: 5, keywords: ['taunt', 'divineShield'], desc: '<b>★ 제련 완료!</b> 기계. <b>도발</b>, <b>천상의 보호막</b>. <b>함성:</b> 2드로우!', battlecry: { type: 'draw', amount: 2 } }
  }),
  M('mv7_frg_05', '암영 단검 장인', 'rogue', 'rare', 2, 2, 2, 'night', '<b>⚒️ 제련 (2코)</b>, <b>은신</b>. (제련 시: 4/4 은신·치명·출혈 2!)', {
    keywords: ['stealth'],
    forge: { cost: 2, name: '암영 단검 장인 (제련★)', atk: 4, hp: 4, keywords: ['stealth', 'critical'], bleed: 2, desc: '<b>★ 제련 완료!</b> <b>은신</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>!' }
  }),
  S('mv7_frg_06', '성계의 치유 빛줄기', 'priest', 'common', 2, 'lunaria', '<b>⚒️ 제련 (2코)</b>. 영웅 4 회복 (제련 시: 8 회복 & 카드 2장 드로우!)', { type: 'heal_and_draw', heal: 4, draw: 0 }, {
    forge: { cost: 2, name: '성계의 치유 빛줄기 (제련★)', desc: '<b>★ 제련 완료!</b> 영웅 8 회복 & 카드 2장 드로우!', effect: { type: 'heal_and_draw', heal: 8, draw: 2 } }
  }),
  M('mv7_frg_07', '영혼의 용광로 수호자', 'neutral', 'rare', 3, 3, 4, 'helios', '정령. <b>⚒️ 제련 (2코)</b>, <b>도발</b> (제련 시: 5/7 도발·반사·생흡!)', {
    tribe: 'elemental', keywords: ['taunt'],
    forge: { cost: 2, name: '영혼의 용광로 수호자 (제련★)', atk: 5, hp: 7, keywords: ['taunt', 'reflect', 'lifesteal'], desc: '<b>★ 제련 완료!</b> 정령. <b>도발</b>, <b>반사</b>, <b>생명력 흡수</b>!' }
  }),
  M('mv7_frg_08', '별빛 제련사 이그니스 Ω', 'neutral', 'legendary', 3, 3, 4, 'kael', '<b>⚒️ 제련 (2코)</b>. <b>함성:</b> 2/2 무기 장착 (제련 시: 5/3 치명·출혈 2 성검 장착!)', {
    set: 'low_leg', battlecry: { type: 'equip_weapon', name: '제련 검', atk: 2, dur: 2 },
    forge: { cost: 2, name: '별빛 제련사 이그니스 Ω (제련★)', atk: 4, hp: 5, keywords: ['divineShield'], desc: '<b>★ 제련 완료!</b> <b>천상의 보호막</b>. <b>함성:</b> 5/3 치명·출혈 2 성검 장착!', battlecry: { type: 'equip_weapon', name: '성좌 대검', atk: 5, dur: 3, critical: true, bleed: 2 } }
  }),
  S('mv7_frg_09', '지옥불 연성 파동', 'warlock', 'rare', 3, 'void', '<b>⚒️ 제련 (2코)</b>. 모든 적 하수인 피해 $2 (제련 시: 피해 $4 & 피해량만큼 회복!)', { type: 'aoe_enemies', amount: 2 }, {
    forge: { cost: 2, name: '지옥불 연성 파동 (제련★)', desc: '<b>★ 제련 완료!</b> 모든 적 하수인 피해 $4 & 피해량만큼 회복!', effect: { type: 'aoe_lifesteal', amount: 4 } }
  }),
  M('mv7_frg_10', '서리 룬 거신병', 'deathknight', 'epic', 4, 4, 5, 'citadel', '언데드. <b>⚒️ 제련 (2코)</b>, <b>환생</b>. (제련 시: 6/7 도발·환생·함성 시체+4!)', {
    tribe: 'undead', keywords: ['reborn'],
    forge: { cost: 2, name: '서리 룬 거신병 (제련★)', atk: 6, hp: 7, keywords: ['taunt', 'reborn'], desc: '<b>★ 제련 완료!</b> 언데드. <b>도발</b>, <b>환생</b>. <b>함성:</b> 💀 시체 +4!', battlecry: { type: 'gain_corpses', amount: 4 } }
  })
];

export const MECHANICS_V7_CARDS = Object.fromEntries(LIST.map(c => [c.id, c]));

// Retrofit mech / undead / elemental tribes onto iconic existing cards so tribal synergies thrive immediately!
export const MECHANICS_V7_TRIBE_RETROFIT = {
  mech: ['n_spider_tank', 'n_harvest_golem', 'n_zilliax', 'p_shielded_bot', 'n_dr_boom', 'n_annoy_o_tron', 'lc_n4', 'lw2_w2'],
  undead: ['n_loot_hoarder', 'n_sludge_belcher', 'n_sylvanas', 'n_thalnos', 'dkc_ghoul_lord', 'dkc_marrowgar', 'dkc_patchwerk', 'dkc_soulstealer', 'lc_dk1', 'lw2_dk3'],
  elemental: ['m_water_elem', 'n_ragnaros', 's_alakir', 'm_frost_elem', 's_fire_elem', 'lc_s1', 'lw2_s1']
};
