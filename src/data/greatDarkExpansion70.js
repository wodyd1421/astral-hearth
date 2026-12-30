// ASTRAL HEARTH v9.0.0 — GREAT DARK BEYOND (끝없는 어둠 · 성계 우주선 & 주입 & 압살)
// 70 New Collectible Cards (11 Classes × 5 = 55 + 15 Neutrals incl. 11 1~3 Mana Legendaries)
// + 4 Uncollectible Tokens
// Mechanics: Starship (우주선), Infuse (주입), Overkill (압살)

const A = {
  exodar: './assets/art/hs_exodar.jpg',
  arkonite: './assets/art/hs_arkonite_crystal.jpg',
  dimCore: './assets/art/hs_dimensional_core.jpg',
  schematic: './assets/art/hs_starship_schematic.jpg',
  cloakfield: './assets/art/hs_shatari_cloakfield.jpg',
  felThrusters: './assets/art/hs_felfire_thrusters.jpg',
  shattershard: './assets/art/hs_shattershard_turret.jpg',
  guiding: './assets/art/hs_guiding_figure.jpg',
  specimen: './assets/art/hs_specimen_claw.jpg',
  reactor: './assets/art/hs_starlight_reactor.jpg',
  heartLegion: './assets/art/hs_heart_legion.jpg',
  felfused: './assets/art/hs_felfused_battery.jpg',
  biopod: './assets/art/hs_biopod.jpg',
  soulSpire: './assets/art/hs_soulbound_spire.jpg',
  airlock: './assets/art/hs_airlock_breach.jpg',
  dirdra: './assets/art/hs_dirdra.jpg',
  xortoth: './assets/art/hs_xortoth.jpg',
  blackHole: './assets/art/hs_black_hole.jpg',
  kara: './assets/art/hs_kara_star.jpg',
  archimonde: './assets/art/hs_archimonde.jpg',
  velen: './assets/art/hs_velen.jpg',
  pocketDim: './assets/art/hs_pocket_dim.jpg',
  arkwing: './assets/art/hs_arkwing_pilot.jpg',
  hataaru: './assets/art/hs_hataaru.jpg',
  celestialAura: './assets/art/hs_celestial_aura.jpg',
  yrel: './assets/art/hs_yrel_beacon.jpg',
  ceaseless: './assets/art/hs_ceaseless.jpg',
  lumia: './assets/art/hs_lumia.jpg',
  kiljaeden: './assets/art/hs_kiljaeden.jpg',
  supernova: './assets/art/hs_supernova.jpg',
  saruun: './assets/art/hs_saruun.jpg',
  solarFlare: './assets/art/hs_solar_flare.jpg',
  oracle: './assets/art/hs_ethereal_oracle.jpg',
  redGiant: './assets/art/hs_red_giant.jpg',
  bolide: './assets/art/hs_bolide_behemoth.jpg',
  kure: './assets/art/hs_kure_light.jpg',
  meteor: './assets/art/hs_meteor_storm.jpg',
  nobundo: './assets/art/hs_nobundo.jpg',
  displacer: './assets/art/hs_grav_displacer.jpg',
  quasar: './assets/art/hs_quasar.jpg',
  maladaar: './assets/art/hs_maladaar.jpg',
  nebula: './assets/art/hs_nebula.jpg',
  starslicer: './assets/art/hs_starslicer.jpg',
  parallax: './assets/art/hs_parallax_cannon.jpg',
  greatmace: './assets/art/hs_greatmace.jpg',
  akama: './assets/art/hs_akama.jpg',
  renathal: './assets/art/hs_renathal.jpg',
  devourer: './assets/art/hs_devourer.jpg',
  remornia: './assets/art/hs_remornia.jpg',
  anima: './assets/art/hs_anima_extractor.jpg',
  denathrius: './assets/art/hs_denathrius.jpg',
  pelagos: './assets/art/hs_pelagos.jpg',
  baited: './assets/art/hs_baited_arrow.jpg',
  sulthraze: './assets/art/hs_sulthraze.jpg',
  linecracker: './assets/art/hs_linecracker.jpg',
  akali: './assets/art/hs_akali.jpg'
};

const M = (id, name, classId, rarity, cost, atk, hp, art, desc, extra = {}) => ({
  id, name, classId, type: 'minion', rarity, cost, atk, hp,
  art: A[art] || A.exodar, desc, isExpansion: true, set: 'great_dark', ...extra
});
const S = (id, name, classId, rarity, cost, art, desc, effect, extra = {}) => ({
  id, name, classId, type: 'spell', rarity, cost,
  art: A[art] || A.nebula, desc, effect, isExpansion: true, set: 'great_dark', ...extra
});
const W = (id, name, classId, rarity, cost, atk, dur, art, desc, extra = {}) => ({
  id, name, classId, type: 'weapon', rarity, cost, atk, dur,
  art: A[art] || A.starslicer, desc, isExpansion: true, set: 'great_dark', ...extra
});

// ==================== TOKENS (4) ====================
export const GREAT_DARK_TOKENS = {
  tok_starship_hull: {
    id: 'tok_starship_hull', name: '성계 우주선', classId: 'neutral', type: 'minion', rarity: 'legendary',
    cost: 5, atk: 1, hp: 1, tribe: 'mech', uncollectible: true, isStarship: true,
    art: A.exodar, desc: '우주선 부품들이 합체되어 출격한 성계 전함!'
  },
  tok_astral_wisp: {
    id: 'tok_astral_wisp', name: '성계 유령', classId: 'neutral', type: 'minion', rarity: 'free',
    cost: 1, atk: 1, hp: 1, tribe: 'undead', keywords: ['rush'], uncollectible: true,
    art: A.guiding, desc: '언데드. <b>속공</b>'
  },
  tok_void_drone: {
    id: 'tok_void_drone', name: '공허 드론', classId: 'neutral', type: 'minion', rarity: 'free',
    cost: 1, atk: 2, hp: 1, tribe: 'mech', keywords: ['rush'], uncollectible: true,
    art: A.dimCore, desc: '기계. <b>속공</b>'
  },
  tok_blood_thrall: {
    id: 'tok_blood_thrall', name: '선혈 노예', classId: 'neutral', type: 'minion', rarity: 'free',
    cost: 2, atk: 2, hp: 2, keywords: ['lifesteal'], uncollectible: true,
    art: A.devourer, desc: '<b>생명력 흡수</b>'
  }
};

// ==================== 70 COLLECTIBLE EXPANSION CARDS ====================
const LIST = [
  // -------------------- 1. MAGE (5) --------------------
  M('gd_m1', '성계 비전 추진기', 'mage', 'common', 2, 2, 3, 'arkwing',
    '기계. <b>주문 공격력 +1</b>. 🚀 <b>우주선 부품</b> (발사 시 적 하수인 전체 피해 2).',
    { tribe: 'mech', spellDamage: 1, starshipPiece: true, starshipBonus: { type: 'aoe_enemies', amount: 2 } }),
  S('gd_m2', '초신성 작렬', 'mage', 'common', 3, 'supernova',
    '대상에게 피해를 $4 줍니다. 💥 <b>압살:</b> 카드 1장 드로우!',
    { type: 'damage', amount: 4 },
    { needsTarget: true, targetFilter: 'any', overkill: { type: 'draw', amount: 1 } }),
  S('gd_m3', '차원 주머니', 'mage', 'rare', 3, 'pocketDim',
    '카드를 2장 뽑습니다. 🩸 <b>주입 (2):</b> 대신 뽑고 방어도 +6!',
    { type: 'draw', amount: 2 },
    { infuse: { need: 2, name: '차원 주머니 (주입)', effect: { type: 'armor_draw', armor: 6, draw: 2 }, desc: '✨ <b>주입 완료!</b> 방어도 +6 & 카드 2장 드로우!' } }),
  M('gd_m4', '태양 플레어 마도사', 'mage', 'epic', 4, 3, 5, 'solarFlare',
    '정령. 💥 <b>압살:</b> 모든 적 하수인에게 피해 2!',
    { tribe: 'elemental', overkill: { type: 'aoe_enemies', amount: 2 } }),
  M('gd_m5', '총독 하타루 Ω', 'mage', 'legendary', 5, 4, 6, 'hataaru',
    '<b>주문 공격력 +1</b>. <b>함성:</b> 2/3 성계 부품 건조. 🩸 <b>주입 (3):</b> +2/+2 & 우주선 즉시 발사!',
    {
      spellDamage: 1,
      battlecry: { type: 'build_starship', atk: 2, hp: 3, keywords: ['taunt'], name: '하타루 함선 선체', art: A.hataaru },
      infuse: {
        need: 3, name: '총독 하타루 Ω (주입)', atk: 6, hp: 8,
        battlecry: { type: 'launch_starship_now' },
        desc: '✨ <b>주입 완료!</b> <b>주문 공격력 +1</b>. <b>함성:</b> 내 🚀 <b>우주선</b>을 비용 0으로 즉시 발사!'
      }
    }),

  // -------------------- 2. PALADIN (5) --------------------
  M('gd_p1', '성계 천광 방어기', 'paladin', 'common', 2, 2, 2, 'yrel',
    '기계. <b>천상의 보호막</b>. 🚀 <b>우주선 부품</b> (발사 시 내 영웅 4 회복).',
    { tribe: 'mech', keywords: ['divineShield'], starshipPiece: true, starshipBonus: { type: 'heal_hero', amount: 4 } }),
  W('gd_p2', '별빛 절단검', 'paladin', 'common', 3, 3, 2, 'starslicer',
    '💥 <b>압살:</b> 내 영웅 생명력 3 회복!',
    { overkill: { type: 'heal_hero', amount: 3 } }),
  S('gd_p3', '천상의 성계 오라', 'paladin', 'rare', 3, 'celestialAura',
    '아군 하수인에게 +2/+2를 부여합니다. 🩸 <b>주입 (2):</b> 대신 아군 전체 +2/+2 & 천상의 보호막!',
    { type: 'buff', atk: 2, hp: 2 },
    { needsTarget: true, targetFilter: 'friendly_minion', infuse: { need: 2, name: '천상의 성계 오라 (주입)', needsTarget: false, effect: { type: 'buff_all_allies', atk: 2, hp: 2, shield: true }, desc: '✨ <b>주입 완료!</b> 모든 아군 하수인에게 +2/+2와 <b>천상의 보호막</b>!' } }),
  M('gd_p4', '성빛 수호자 펠라고스', 'paladin', 'epic', 4, 3, 5, 'pelagos',
    '<b>도발</b>, <b>천상의 보호막</b>. 🩸 <b>주입 (3):</b> +2/+3 & 생명력 흡수 획득!',
    { keywords: ['taunt', 'divineShield'], infuse: { need: 3, name: '성빛 수호자 펠라고스 (주입)', atk: 5, hp: 8, keywords: ['taunt', 'divineShield', 'lifesteal'], desc: '✨ <b>주입 완료!</b> <b>도발</b>, <b>천상의 보호막</b>, <b>생명력 흡수</b>' } }),
  M('gd_p5', '여명빛 사도 루미아 Ω', 'paladin', 'legendary', 6, 5, 6, 'lumia',
    '<b>도발</b>, <b>생명력 흡수</b>. 💥 <b>압살:</b> 아군 전체 +1/+2 & 🚀 2/2 부품 추가!',
    { keywords: ['taunt', 'lifesteal'], overkill: { type: 'build_starship', atk: 2, hp: 2, keywords: ['divineShield'], name: '루미아 성광 갑판', art: A.lumia, buffAtk: 1, buffHp: 2 } }),

  // -------------------- 3. WARRIOR (5) --------------------
  M('gd_w1', '수정 대장간 파편', 'warrior', 'common', 2, 2, 3, 'shattershard',
    '기계. <b>도발</b>. 🚀 <b>우주선 부품</b> (발사 시 방어도 +5).',
    { tribe: 'mech', keywords: ['taunt'], starshipPiece: true, starshipBonus: { type: 'gain_armor', amount: 5 } }),
  M('gd_w2', '아칼리의 돌격대장', 'warrior', 'common', 4, 5, 4, 'akali',
    '<b>속공</b>. 💥 <b>압살:</b> 방어도 +4 획득!',
    { keywords: ['rush'], overkill: { type: 'gain_armor', amount: 4 } }),
  S('gd_w3', '처형 도약', 'warrior', 'rare', 3, 'baited',
    '적 하수인에게 피해를 $5 줍니다. 💥 <b>압살:</b> 적 영웅에게 피해 5!',
    { type: 'damage', amount: 5 },
    { needsTarget: true, targetFilter: 'enemy_minion', overkill: { type: 'dmg_enemy_hero', amount: 5 } }),
  W('gd_w4', '레모르니아의 피검', 'warrior', 'epic', 4, 4, 3, 'remornia',
    '🩸 <b>주입 (3):</b> 공격력 +2 & 내구도 +1 & 💥 <b>압살:</b> 카드 1장 드로우!',
    { infuse: { need: 3, name: '레모르니아의 피검 (주입)', atk: 6, dur: 4, overkill: { type: 'draw', amount: 1 }, desc: '✨ <b>주입 완료!</b> 6/4 & 💥 <b>압살:</b> 카드 1장 드로우!' } }),
  M('gd_w5', '구원자 아카마 Ω', 'warrior', 'legendary', 5, 5, 6, 'akama',
    '<b>도발</b>, <b>반사</b>. <b>함성:</b> 적 하수인 피해 3. 💥 <b>압살:</b> 2/1 공허 드론 소환!',
    { keywords: ['taunt', 'reflect'], needsTarget: true, targetFilter: 'enemy_minion', battlecry: { type: 'target_dmg', amount: 3 }, overkill: { type: 'summon', tokenId: 'tok_void_drone' } }),

  // -------------------- 4. ROGUE (5) --------------------
  M('gd_r1', '중력 왜곡 선체', 'rogue', 'common', 2, 2, 2, 'displacer',
    '기계. <b>은신</b>. 🚀 <b>우주선 부품</b> (발사 시 카드 1장 드로우).',
    { tribe: 'mech', keywords: ['stealth'], starshipPiece: true, starshipBonus: { type: 'draw', amount: 1 } }),
  S('gd_r2', '우주선 설계도', 'rogue', 'common', 1, 'schematic',
    '내 🚀 <b>우주선</b> 발사 비용 (2) 감소 & 카드 1장 드로우!',
    { type: 'discount_starship', amount: 2, draw: 1 }),
  M('gd_r3', '선혈 추출 암살자', 'rogue', 'rare', 3, 3, 3, 'anima',
    '<b>속공</b>, <b class="kw-bleed">출혈 2</b>. 💥 <b>압살:</b> 카드 1장 드로우!',
    { keywords: ['rush'], bleed: 2, overkill: { type: 'draw', amount: 1 } }),
  S('gd_r4', '퀘이사 폭주', 'rogue', 'epic', 4, 'quasar',
    '모든 적 하수인에게 피해를 $2 줍니다. 💥 <b>압살:</b> 적 영웅에게 피해 4!',
    { type: 'aoe_enemies', amount: 2 },
    { overkill: { type: 'dmg_enemy_hero', amount: 4 } }),
  M('gd_r5', '검은 별의 암살자 탈가스 Ω', 'rogue', 'legendary', 4, 4, 4, 'kara',
    '<b>은신</b>, <b class="kw-crit">치명</b>. 🩸 <b>주입 (3):</b> +2/+2 & <b>질풍</b> 획득!',
    { keywords: ['stealth', 'critical'], infuse: { need: 3, name: '탈가스 Ω (주입)', atk: 6, hp: 6, keywords: ['stealth', 'critical', 'windfury'], desc: '✨ <b>주입 완료!</b> <b>은신</b>, <b class="kw-crit">치명</b>, <b>질풍</b>!' } }),

  // -------------------- 5. HUNTER (5) --------------------
  M('gd_h1', '생체포드 모체', 'hunter', 'common', 2, 2, 3, 'biopod',
    '야수. <b>속공</b>. 🚀 <b>우주선 부품</b> (발사 시 적 영웅에게 피해 4).',
    { tribe: 'beast', keywords: ['rush'], starshipPiece: true, starshipBonus: { type: 'dmg_enemy_hero', amount: 4 } }),
  M('gd_h2', '표본 집게발', 'hunter', 'common', 3, 4, 2, 'specimen',
    '야수. <b>돌진</b>. 🚀 <b>우주선 부품</b>.',
    { tribe: 'beast', keywords: ['charge'], starshipPiece: true }),
  W('gd_h3', '시차 에너지 포', 'hunter', 'rare', 3, 3, 3, 'parallax',
    '<b class="kw-crit">치명</b>. 💥 <b>압살:</b> 적 영웅에게 피해 3!',
    { keywords: ['critical'], overkill: { type: 'dmg_enemy_hero', amount: 3 } }),
  S('gd_h4', '미끼 화살 일제사격', 'hunter', 'epic', 3, 'baited',
    '대상에게 피해를 $4 줍니다. 💥 <b>압살:</b> 2/1 공허 드론 소환!',
    { type: 'damage', amount: 4 },
    { needsTarget: true, targetFilter: 'any', overkill: { type: 'summon', tokenId: 'tok_void_drone' } }),
  M('gd_h5', '성계 반란 선장 디르드라 Ω', 'hunter', 'legendary', 5, 5, 4, 'dirdra',
    '<b>속공</b>. 🩸 <b>주입 (3):</b> +2/+2 & <b>질풍</b> & 함성 적 영웅 피해 4!',
    { keywords: ['rush'], infuse: { need: 3, name: '선장 디르드라 Ω (주입)', atk: 7, hp: 6, keywords: ['rush', 'windfury'], battlecry: { type: 'damage_enemy_hero', amount: 4 }, desc: '✨ <b>주입 완료!</b> <b>속공</b>, <b>질풍</b>. <b>함성:</b> 적 영웅에게 피해 4!' } }),

  // -------------------- 6. PRIEST (5) --------------------
  M('gd_pr1', '길잡이 별빛 조각', 'priest', 'common', 2, 2, 3, 'guiding',
    '<b>생명력 흡수</b>. 🚀 <b>우주선 부품</b> (발사 시 아군 전체 +1/+2).',
    { keywords: ['lifesteal'], starshipPiece: true, starshipBonus: { type: 'buff_all_allies', atk: 1, hp: 2 } }),
  S('gd_pr2', '빛의 심판 광선', 'priest', 'common', 2, 'kure',
    '대상에게 <b>생명력 흡수</b> 피해 $3 줍니다. 💥 <b>압살:</b> 카드 1장 드로우!',
    { type: 'damage_lifesteal', amount: 3 },
    { needsTarget: true, targetFilter: 'any', overkill: { type: 'draw', amount: 1 } }),
  M('gd_pr3', '아스카라 성채 방패병', 'priest', 'rare', 5, 3, 5, 'velen',
    '<b>도발</b>. 🩸 <b>주입 (3):</b> 5/7 <b>도발</b>·<b>생명력 흡수</b> & 함성 영웅 14 회복!',
    {
      keywords: ['taunt'],
      infuse: {
        need: 3, name: '성채 수호자 아스카라 (주입)', atk: 5, hp: 7,
        keywords: ['taunt', 'lifesteal'],
        battlecry: { type: 'heal_hero', amount: 14 },
        desc: '✨ <b>주입 완료!</b> <b>도발</b>, <b>생명력 흡수</b>. <b>함성:</b> 내 영웅 생명력 14 회복!'
      }
    }),
  M('gd_pr4', '성계 빛의 핵 쿠레', 'priest', 'epic', 4, 4, 5, 'kure',
    '<b>생명력 흡수</b>. <b>함성:</b> 대상 생명력 4 회복. 🩸 <b>주입 (2):</b> 내 영웅 방어도 +6!',
    {
      keywords: ['lifesteal'], needsTarget: true, targetFilter: 'any', battlecry: { type: 'target_heal', amount: 4 },
      infuse: { need: 2, name: '빛의 핵 쿠레 (주입)', atk: 5, hp: 6, needsTarget: false, battlecry: { type: 'gain_armor', amount: 6 }, desc: '✨ <b>주입 완료!</b> <b>생명력 흡수</b>. <b>함성:</b> 방어도 +6!' }
    }),
  M('gd_pr5', '추방자의 지도자 벨렌 Ω', 'priest', 'legendary', 7, 6, 7, 'velen',
    '<b>도발</b>, <b>주문 공격력 +2</b>. <b>함성:</b> 2/3 성계 부품 건조 & 영웅 6 회복!',
    {
      keywords: ['taunt'], spellDamage: 2,
      battlecry: { type: 'build_starship', atk: 2, hp: 3, keywords: ['lifesteal', 'taunt'], name: '엑소다르 선체', art: A.velen, heal: 6 }
    }),

  // -------------------- 7. WARLOCK (5) --------------------
  M('gd_wl1', '군단의 심장 핵', 'warlock', 'common', 2, 2, 3, 'heartLegion',
    '악마. <b>생명력 흡수</b>. 🚀 <b>우주선 부품</b> (발사 시 적 영웅 피해 4).',
    { tribe: 'demon', keywords: ['lifesteal'], starshipPiece: true, starshipBonus: { type: 'dmg_enemy_hero', amount: 4 } }),
  M('gd_wl2', '지옥불 추진 엔진', 'warlock', 'common', 3, 3, 3, 'felThrusters',
    '악마. <b>속공</b>. 🚀 <b>우주선 부품</b> (발사 시 적 하수인 전체 피해 2).',
    { tribe: 'demon', keywords: ['rush'], starshipPiece: true, starshipBonus: { type: 'aoe_enemies', amount: 2 } }),
  S('gd_wl3', '영혼 포식 착취', 'warlock', 'rare', 3, 'devourer',
    '대상에게 <b>생명력 흡수</b> 피해 $4. 🩸 <b>주입 (3):</b> 대신 피해 $6!',
    { type: 'damage_lifesteal', amount: 4 },
    {
      needsTarget: true, targetFilter: 'any',
      infuse: { need: 3, name: '영혼 포식 착취 (주입)', needsTarget: true, targetFilter: 'any', effect: { type: 'damage_lifesteal', amount: 6 }, desc: '✨ <b>주입 완료!</b> 대상에게 <b>생명력 흡수</b> 피해 $6!' }
    }),
  S('gd_wl4', '심연의 블랙홀', 'warlock', 'epic', 6, 'blackHole',
    '모든 적 하수인에게 피해를 $4 줍니다. 💥 <b>압살:</b> 2/2 선혈 노예 소환!',
    { type: 'aoe_enemies', amount: 4 },
    { overkill: { type: 'summon', tokenId: 'tok_blood_thrall' } }),
  M('gd_wl5', '영원의 악마 킬제덴 Ω', 'warlock', 'legendary', 6, 6, 6, 'kiljaeden',
    '악마. <b>도발</b>, <b>생명력 흡수</b>. 🩸 <b>주입 (4):</b> 8/8 & 함성 적 전체 피해 4!',
    {
      tribe: 'demon', keywords: ['taunt', 'lifesteal'],
      infuse: { need: 4, name: '군단 지배자 킬제덴 Ω (주입)', atk: 8, hp: 8, battlecry: { type: 'damage_enemies_aoe', amount: 4 }, desc: '✨ <b>주입 완료!</b> <b>도발</b>, <b>생명력 흡수</b>. <b>함성:</b> 모든 적 하수인에게 피해 4!' }
    }),

  // -------------------- 8. DRUID (5) --------------------
  M('gd_d1', '샤타리 은폐막', 'druid', 'common', 2, 2, 3, 'cloakfield',
    '기계. <b>은신</b>. 🚀 <b>우주선 부품</b> (발사 시 아군 전체 +2/+2).',
    { tribe: 'mech', keywords: ['stealth'], starshipPiece: true, starshipBonus: { type: 'buff_all_allies', atk: 2, hp: 2 } }),
  M('gd_d2', '별빛 반응로', 'druid', 'common', 3, 3, 4, 'reactor',
    '기계. <b>도발</b>. 🚀 <b>우주선 부품</b> (발사 시 방어도 +5).',
    { tribe: 'mech', keywords: ['taunt'], starshipPiece: true, starshipBonus: { type: 'gain_armor', amount: 5 } }),
  M('gd_d3', '굶주린 포식자', 'druid', 'rare', 4, 4, 4, 'devourer',
    '<b>속공</b>. 🩸 <b>주입 (3):</b> 7/7 <b>속공</b> & <b>생명력 흡수</b>로 진화!',
    { keywords: ['rush'], infuse: { need: 3, name: '만찬의 포식자 (주입)', atk: 7, hp: 7, keywords: ['rush', 'lifesteal'], desc: '✨ <b>주입 완료!</b> 7/7 <b>속공</b>, <b>생명력 흡수</b>!' } }),
  M('gd_d4', '전선 파괴 괴수', 'druid', 'epic', 5, 5, 6, 'linecracker',
    '야수. 💥 <b>압살:</b> 자신의 공격력·체력 +3/+3 증가!',
    { tribe: 'beast', overkill: { type: 'buff_self', atk: 3, hp: 3 } }),
  M('gd_d5', '적색 거성 모선 Ω', 'druid', 'legendary', 6, 5, 7, 'redGiant',
    '<b>도발</b>, <b>환생</b>. <b>함성:</b> 🚀 <b>우주선</b> 발사 비용 (3) 감소 & 방어도 +5!',
    { keywords: ['taunt', 'reborn'], battlecry: { type: 'discount_starship', amount: 3, armor: 5 } }),

  // -------------------- 9. SHAMAN (5) --------------------
  M('gd_s1', '유성 거수 부품', 'shaman', 'common', 3, 3, 4, 'bolide',
    '정령. <b>도발</b>. 🚀 <b>우주선 부품</b> (발사 시 적 하수인 전체 피해 2).',
    { tribe: 'elemental', keywords: ['taunt'], starshipPiece: true, starshipBonus: { type: 'aoe_enemies', amount: 2 } }),
  S('gd_s2', '성계 성운 소환', 'shaman', 'common', 3, 'nebula',
    '🚀 3/3 <b>질풍</b> 우주선 부품을 건조하고 카드 1장을 뽑습니다.',
    { type: 'build_starship', atk: 3, hp: 3, keywords: ['windfury'], name: '성운 폭풍 추진기', art: A.nebula, draw: 1 }),
  S('gd_s3', '유성 폭풍', 'shaman', 'rare', 4, 'meteor',
    '모든 적 하수인에게 피해를 $3 줍니다. 💥 <b>압살:</b> 적 영웅에게 피해 3!',
    { type: 'aoe_enemies', amount: 3 },
    { overkill: { type: 'dmg_enemy_hero', amount: 3 } }),
  M('gd_s4', '별무리 정령 사룬', 'shaman', 'epic', 4, 4, 4, 'saruun',
    '정령. <b>주문 공격력 +1</b>, <b>질풍</b>. 🩸 <b>주입 (2):</b> 6/6 <b class="kw-crit">치명</b> & 적 하수인 전체 피해 2 함성!',
    { tribe: 'elemental', spellDamage: 1, keywords: ['windfury'], infuse: { need: 2, name: '작열하는 사룬 (주입)', atk: 6, hp: 6, keywords: ['windfury', 'critical'], battlecry: { type: 'damage_enemies_aoe', amount: 2 }, desc: '✨ <b>주입 완료!</b> <b>주문 공격력 +1</b>, <b>질풍</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 모든 적 하수인 피해 2!' } }),
  M('gd_s5', '선견자 노분도 Ω', 'shaman', 'legendary', 5, 4, 6, 'nobundo',
    '<b>질풍</b>. 🩸 <b>주입 (3):</b> 6/8 & <b>함성:</b> 카드 2장 드로우!',
    {
      keywords: ['windfury'],
      infuse: { need: 3, name: '대선견자 노분도 Ω (주입)', atk: 6, hp: 8, battlecry: { type: 'draw', amount: 2 }, desc: '✨ <b>주입 완료!</b> <b>질풍</b>. <b>함성:</b> 카드 2장 드로우!' }
    }),

  // -------------------- 10. DEATH KNIGHT (5) --------------------
  M('gd_dk1', '영혼결속 첨탑', 'deathknight', 'common', 3, 2, 4, 'soulSpire',
    '언데드. <b>환생</b>. 🚀 <b>우주선 부품</b> (발사 시 카드 1장 드로우).',
    { tribe: 'undead', keywords: ['reborn'], starshipPiece: true, starshipBonus: { type: 'draw', amount: 1 } }),
  S('gd_dk2', '에어락 균열', 'deathknight', 'common', 3, 'airlock',
    '적 하수인에게 피해를 $4 줍니다. 💥 <b>압살:</b> 1/1 속공 성계 유령 소환!',
    { type: 'damage', amount: 4 },
    { needsTarget: true, targetFilter: 'enemy_minion', overkill: { type: 'summon', tokenId: 'tok_astral_wisp' } }),
  M('gd_dk3', '성계 대주교 말라다르', 'deathknight', 'rare', 4, 4, 4, 'maladaar',
    '언데드. <b>생명력 흡수</b>. 🩸 <b>주입 (2):</b> +2/+2 & <b>환생</b> 획득!',
    { tribe: 'undead', keywords: ['lifesteal'], infuse: { need: 2, name: '선혈 주교 말라다르 (주입)', atk: 6, hp: 6, keywords: ['lifesteal', 'reborn'], desc: '✨ <b>주입 완료!</b> <b>생명력 흡수</b>, <b>환생</b>!' } }),
  W('gd_dk4', '술트라제 학살검', 'deathknight', 'epic', 5, 4, 3, 'sulthraze',
    '<b class="kw-bleed">출혈 2</b>. 💥 <b>압살:</b> 카드 1장 드로우!',
    { bleed: 2, overkill: { type: 'draw', amount: 1 } }),
  M('gd_dk5', '영주 데나트리우스 Ω', 'deathknight', 'legendary', 6, 6, 6, 'denathrius',
    '<b>생명력 흡수</b>, <b>도발</b>. 🩸 <b>주입 (4):</b> 8/8 & <b>함성:</b> 적 영웅 피해 6 & 영웅 6 회복!',
    {
      keywords: ['lifesteal', 'taunt'],
      infuse: { need: 4, name: '대영주 데나트리우스 Ω (주입)', atk: 8, hp: 8, battlecry: { type: 'drain_hero', amount: 6 }, desc: '✨ <b>주입 완료!</b> <b>생명력 흡수</b>, <b>도발</b>. <b>함성:</b> 적 영웅 6 흡수!' }
    }),

  // -------------------- 11. DEMON HUNTER (5) --------------------
  M('gd_dh1', '파쇄파편 포탑', 'demonhunter', 'common', 3, 3, 2, 'shattershard',
    '기계. <b>속공</b>. 🚀 <b>우주선 부품</b> (발사 시 적 영웅 피해 3).',
    { tribe: 'mech', keywords: ['rush'], starshipPiece: true, starshipBonus: { type: 'dmg_enemy_hero', amount: 3 } }),
  M('gd_dh2', '지옥융합 배터리', 'demonhunter', 'common', 2, 3, 2, 'felfused',
    '기계. <b class="kw-crit">치명</b>. 🚀 <b>우주선 부품</b>.',
    { tribe: 'mech', keywords: ['critical'], starshipPiece: true }),
  S('gd_dh3', '지옥 사냥 일섬', 'demonhunter', 'rare', 2, 'xortoth',
    '대상에게 피해를 $3 줍니다. 💥 <b>압살:</b> 적 영웅에게 피해 3!',
    { type: 'damage', amount: 3 },
    { needsTarget: true, targetFilter: 'any', overkill: { type: 'dmg_enemy_hero', amount: 3 } }),
  M('gd_dh4', '별의 파괴자 조르토스', 'demonhunter', 'epic', 4, 4, 4, 'xortoth',
    '악마. <b>돌진</b>. 🩸 <b>주입 (3):</b> +2/+2 & <b class="kw-crit">치명</b> 획득!',
    { tribe: 'demon', keywords: ['charge'], infuse: { need: 3, name: '별의 파괴자 조르토스 (주입)', atk: 6, hp: 6, keywords: ['charge', 'critical'], desc: '✨ <b>주입 완료!</b> <b>돌진</b>, <b class="kw-crit">치명</b>!' } }),
  M('gd_dh5', '뒤틀린 아키몬드 Ω', 'demonhunter', 'legendary', 6, 6, 5, 'archimonde',
    '악마. <b>돌진</b>, <b>생명력 흡수</b>. 💥 <b>압살:</b> 🚀 3/3 돌진 우주선 부품 건조!',
    { tribe: 'demon', keywords: ['charge', 'lifesteal'], overkill: { type: 'build_starship', atk: 3, hp: 3, keywords: ['charge'], name: '아키몬드 지옥포', art: A.archimonde } }),

  // -------------------- 12. NEUTRAL (15: 4 Core + 11 New 1~3 Mana Legendaries!) --------------------
  M('gd_n01', '아르코나이트 방어 수정', 'neutral', 'common', 3, 2, 4, 'arkonite',
    '기계. <b>도발</b>. 🚀 <b>우주선 부품</b> (발사 시 방어도 +6).',
    { tribe: 'mech', keywords: ['taunt'], starshipPiece: true, starshipBonus: { type: 'gain_armor', amount: 6 } }),
  M('gd_n02', '차원 코어 모듈', 'neutral', 'common', 2, 2, 2, 'dimCore',
    '기계. <b>천상의 보호막</b>. 🚀 <b>우주선 부품</b>.',
    { tribe: 'mech', keywords: ['divineShield'], starshipPiece: true }),
  M('gd_n03', '에테리얼 점성술사', 'neutral', 'rare', 3, 2, 3, 'oracle',
    '<b>주문 공격력 +1</b>. 🩸 <b>주입 (2):</b> +1/+2 & 함성 카드 2장 드로우!',
    { spellDamage: 1, infuse: { need: 2, name: '각성한 에테리얼 점성술사 (주입)', atk: 3, hp: 5, battlecry: { type: 'draw', amount: 2 }, desc: '✨ <b>주입 완료!</b> <b>주문 공격력 +1</b>. <b>함성:</b> 카드 2장 드로우!' } }),
  M('gd_n04', '끝없는 우주의 거신', 'neutral', 'epic', 7, 6, 7, 'ceaseless',
    '<b>도발</b>, <b>반사</b>. 💥 <b>압살:</b> 모든 적 하수인에게 피해 2!',
    { keywords: ['taunt', 'reflect'], overkill: { type: 'aoe_enemies', amount: 2 } }),

  // 11 Brand-New 1~3 Mana Legendaries
  M('gd_nl01', '엑소다르 선체 공학자', 'neutral', 'legendary', 1, 1, 3, 'exodar',
    '기계. <b>도발</b>. 🚀 <b>우주선 부품</b>. <b>함성:</b> 내 🚀 <b>우주선</b> 발사 비용 (1) 감소!',
    { tribe: 'mech', keywords: ['taunt'], starshipPiece: true, battlecry: { type: 'discount_starship', amount: 1 } }),
  M('gd_nl02', '대영주 레나탈 미니', 'neutral', 'legendary', 1, 1, 3, 'renathal',
    '<b>생명력 흡수</b>. 🩸 <b>주입 (2):</b> +2/+2 & 함성 내 영웅 생명력 5 회복!',
    { keywords: ['lifesteal'], infuse: { need: 2, name: '왕자 레나탈 (주입)', atk: 3, hp: 5, battlecry: { type: 'heal_hero', amount: 5 }, desc: '✨ <b>주입 완료!</b> <b>생명력 흡수</b>. <b>함성:</b> 영웅 5 회복!' } }),
  M('gd_nl03', '별빛 정찰 드론 K-9', 'neutral', 'legendary', 2, 2, 2, 'dimCore',
    '기계. <b>속공</b>. 💥 <b>압살:</b> 카드 1장 드로우!',
    { tribe: 'mech', keywords: ['rush'], overkill: { type: 'draw', amount: 1 } }),
  M('gd_nl04', '성운 사도 아우레아', 'neutral', 'legendary', 2, 2, 3, 'guiding',
    '<b>주문 공격력 +1</b>. 🩸 <b>주입 (2):</b> +1/+2 & 방어도 +4 함성!',
    { spellDamage: 1, infuse: { need: 2, name: '성운 대사도 아우레아 (주입)', atk: 3, hp: 5, battlecry: { type: 'gain_armor', amount: 4 }, desc: '✨ <b>주입 완료!</b> <b>주문 공격력 +1</b>. <b>함성:</b> 방어도 +4!' } }),
  M('gd_nl05', '차원의 추진체 Z-1', 'neutral', 'legendary', 2, 2, 3, 'arkonite',
    '기계. <b>돌진</b>. 🚀 <b>우주선 부품</b> (발사 시 적 영웅 피해 3).',
    { tribe: 'mech', keywords: ['charge'], starshipPiece: true, starshipBonus: { type: 'dmg_enemy_hero', amount: 3 } }),
  M('gd_nl06', '나스리아의 혈액 수집가', 'neutral', 'legendary', 2, 2, 3, 'anima',
    '<b class="kw-bleed">출혈 2</b>. 🩸 <b>주입 (2):</b> +2/+2 & <b>속공</b> 획득!',
    { bleed: 2, infuse: { need: 2, name: '나스리아 대수집가 (주입)', atk: 4, hp: 5, keywords: ['rush'], desc: '✨ <b>주입 완료!</b> 4/5 <b>속공</b>, <b class="kw-bleed">출혈 2</b>!' } }),
  M('gd_nl07', '은하 함대 선임 항해사', 'neutral', 'legendary', 2, 2, 3, 'exodar',
    '<b>함성:</b> 🚀 2/2 <b>도발</b> 우주선 부품 건조 & 방어도 +3!',
    { battlecry: { type: 'build_starship', atk: 2, hp: 2, keywords: ['taunt'], name: '항해사 선체', art: A.exodar, armor: 3 } }),
  M('gd_nl08', '심연의 압살자 크롤', 'neutral', 'legendary', 3, 3, 3, 'linecracker',
    '<b>속공</b>, <b class="kw-crit">치명</b>. 💥 <b>압살:</b> 자신의 공격력·체력 +2/+2!',
    { keywords: ['rush', 'critical'], overkill: { type: 'buff_self', atk: 2, hp: 2 } }),
  M('gd_nl09', '별빛 성가대 세라핌', 'neutral', 'legendary', 3, 2, 4, 'celestialAura',
    '<b>도발</b>, <b>천상의 보호막</b>. 🚀 <b>우주선 부품</b> (발사 시 아군 전체 +1/+1).',
    { keywords: ['taunt', 'divineShield'], starshipPiece: true, starshipBonus: { type: 'buff_all_allies', atk: 1, hp: 1 } }),
  M('gd_nl10', '공허의 함선 지휘관', 'neutral', 'legendary', 3, 3, 3, 'ceaseless',
    '<b>반사</b>. <b>함성:</b> 내 🚀 <b>우주선</b> 발사 비용 (2) 감소!',
    { keywords: ['reflect'], battlecry: { type: 'discount_starship', amount: 2 } }),
  W('gd_nl11', '성계 제독의 레이저검', 'neutral', 'legendary', 3, 3, 2, 'starslicer',
    '<b class="kw-crit">치명</b>. 💥 <b>압살:</b> 🚀 2/2 <b>속공</b> 우주선 부품 건조!',
    { keywords: ['critical'], overkill: { type: 'build_starship', atk: 2, hp: 2, keywords: ['rush'], name: '레이저 포탑', art: A.starslicer } })
];

export const GREAT_DARK_EXPANSION_70 = Object.fromEntries(LIST.map(c => [c.id, c]));
