// ASTRAL HEARTH v13.0.0 — CATACLYSM 60 EXPANSION (60 Brand-New Cataclysm Cards!)
// 11 Classes x 4 (44) + 16 Neutral = EXACTLY 60 Unique Cards (set: 'cataclysm60')
// Includes 52 Rare/Epic/Legendary Cataclysm cards + 8 ultra-rare MYTHIC Cataclysm Apex cards!
// Introduces the new [🌋 대격변 (Cataclysm)] keyword: seismic board/hero/tempo burst effects!

const A = {
  fireball: './assets/art/card_fireball.jpg', excalibur: './assets/art/card_excalibur.jpg',
  sacrifice: './assets/art/card_human_sacrifice.jpg', glaive: './assets/art/card_outcast_glaive.jpg',
  twilight: './assets/art/card_twilight_god.jpg', paladin: './assets/art/card_paladin.jpg',
  axe: './assets/art/card_axe.jpg', dragon: './assets/art/card_dragon.jpg',
  starfall: './assets/art/quest_starfall.jpg', lcAstral: './assets/art/lc_astral_edge.jpg',
  lcFrozen: './assets/art/lc_frozen_oath.jpg', lcStar: './assets/art/lc_star_symphony.jpg',
  lcVoid: './assets/art/lc_void_eclipse.jpg', voidEnt: './assets/art/void_entity.jpg',
  sanctum: './assets/art/loc_sanctum.jpg', citadel: './assets/art/loc_citadel.jpg',
  blackTemple: './assets/art/loc_black_temple.jpg', voltron: './assets/art/mech_voltron.jpg',
  colBehemoth: './assets/art/col_behemoth.jpg', colHydra: './assets/art/col_hydra.jpg',
  solarFlare: './assets/art/hs_solar_flare.jpg', meteor: './assets/art/hs_meteor_storm.jpg',
  supernova: './assets/art/hs_supernova.jpg', nebula: './assets/art/hs_nebula.jpg',
  quasar: './assets/art/hs_quasar.jpg', blackHole: './assets/art/hs_black_hole.jpg',
  ceaseless: './assets/art/hs_ceaseless.jpg', celestialAura: './assets/art/hs_celestial_aura.jpg',
  airlock: './assets/art/hs_airlock_breach.jpg', akali: './assets/art/hs_akali.jpg',
  akama: './assets/art/hs_akama.jpg', anima: './assets/art/hs_anima_extractor.jpg',
  archimonde: './assets/art/hs_archimonde.jpg', arkonite: './assets/art/hs_arkonite_crystal.jpg',
  arkwing: './assets/art/hs_arkwing_pilot.jpg', baitedArrow: './assets/art/hs_baited_arrow.jpg',
  biopod: './assets/art/hs_biopod.jpg', bolide: './assets/art/hs_bolide_behemoth.jpg',
  denathrius: './assets/art/hs_denathrius.jpg', devourer: './assets/art/hs_devourer.jpg',
  dimCore: './assets/art/hs_dimensional_core.jpg', dirdra: './assets/art/hs_dirdra.jpg',
  oracle: './assets/art/hs_ethereal_oracle.jpg', exodar: './assets/art/hs_exodar.jpg',
  felfire: './assets/art/hs_felfire_thrusters.jpg', felBattery: './assets/art/hs_felfused_battery.jpg',
  grav: './assets/art/hs_grav_displacer.jpg', greatmace: './assets/art/hs_greatmace.jpg',
  guiding: './assets/art/hs_guiding_figure.jpg', hataaru: './assets/art/hs_hataaru.jpg',
  heartLegion: './assets/art/hs_heart_legion.jpg', kara: './assets/art/hs_kara_star.jpg',
  kiljaeden: './assets/art/hs_kiljaeden.jpg', kure: './assets/art/hs_kure_light.jpg',
  linecracker: './assets/art/hs_linecracker.jpg', lumia: './assets/art/hs_lumia.jpg',
  maladaar: './assets/art/hs_maladaar.jpg', nobundo: './assets/art/hs_nobundo.jpg',
  parallax: './assets/art/hs_parallax_cannon.jpg', pelagos: './assets/art/hs_pelagos.jpg',
  pocketDim: './assets/art/hs_pocket_dim.jpg', redGiant: './assets/art/hs_red_giant.jpg',
  remornia: './assets/art/hs_remornia.jpg', renathal: './assets/art/hs_renathal.jpg',
  saruun: './assets/art/hs_saruun.jpg', cloakfield: './assets/art/hs_shatari_cloakfield.jpg',
  shattershard: './assets/art/hs_shattershard_turret.jpg', soulSpire: './assets/art/hs_soulbound_spire.jpg',
  specimen: './assets/art/hs_specimen_claw.jpg', reactor: './assets/art/hs_starlight_reactor.jpg',
  schematic: './assets/art/hs_starship_schematic.jpg', starslicer: './assets/art/hs_starslicer.jpg',
  sulthraze: './assets/art/hs_sulthraze.jpg', velen: './assets/art/hs_velen.jpg',
  xortoth: './assets/art/hs_xortoth.jpg', yrel: './assets/art/hs_yrel_beacon.jpg',
  titanNorg: './assets/art/titan_norgannon.jpg', titanAmitus: './assets/art/titan_amitus.jpg',
  titanEonar: './assets/art/titan_eonar.jpg', titanKhaz: './assets/art/titan_khazgoroth.jpg',
  titanSarg: './assets/art/titan_sargeras.jpg',
  raidHelios: './assets/art/raid_helios.jpg', raidLeviathan: './assets/art/raid_leviathan_empress.jpg',
  archon: './assets/art/boss_archon.jpg'
};

const CLASS_CAT_CONFIG = {
  mage:        { code: 'm',  tribe: 'elemental', arts: ['supernova', 'meteor', 'quasar', 'titanNorg'],        names: ['균열 비전 화염령', '대격변: 은하 빙결 강타', '성좌 붕괴 대마도사', '대격변 군주: 초신성 아스트라'] },
  paladin:     { code: 'p',  tribe: 'dragon',    arts: ['yrel', 'lumia', 'excalibur', 'titanAmitus'],         names: ['대격변 여명 수호병', '대격변: 천상 성광 대축성', '심판의 성검 기사', '대격변 군주: 태양왕 세라핌'] },
  hunter:      { code: 'h',  tribe: 'beast',     arts: ['akali', 'baitedArrow', 'starslicer', 'colBehemoth'], names: ['화산 송곳니 사냥개', '대격변: 유성 관통 화살비', '용암 야수 조련사', '대격변 군주: 원시 파괴수'] },
  warrior:     { code: 'w',  tribe: 'dragon',    arts: ['remornia', 'axe', 'titanKhaz', 'dragon'],            names: ['흑요석 방패 전사', '대격변: 강철 지진 대폭발', '용암 대장장이 군주', '대격변 군주: 흑요석 데스윙'] },
  rogue:       { code: 'r',  tribe: 'pirate',    arts: ['akama', 'lcVoid', 'cloakfield', 'grav'],             names: ['균열 그림자 자객', '대격변: 시공 절단 암습', '차원 강탈 선장', '대격변 군주: 공허 칼날 녹스'] },
  priest:      { code: 'pr', tribe: 'dragon',    arts: ['velen', 'pelagos', 'celestialAura', 'kure'],         names: ['성좌 치유 사제', '대격변: 여명 정화 대폭발', '빛과 어둠의 대주교', '대격변 군주: 창세 성녀 벨렌'] },
  warlock:     { code: 'wl', tribe: 'demon',     arts: ['kiljaeden', 'archimonde', 'blackHole', 'titanSarg'], names: ['지옥 균열 임프장', '대격변: 심연 지옥불 강림', '공허 악마 계약자', '대격변 군주: 차원 파괴자 킬제덴'] },
  druid:       { code: 'd',  tribe: 'beast',     arts: ['kara', 'starfall', 'biopod', 'titanEonar'],          names: ['세계수 균열 정령', '대격변: 대자연 마나 대폭발', '에메랄드 용군주 수호자', '대격변 군주: 세계수 화신 이오나'] },
  shaman:      { code: 's',  tribe: 'elemental', arts: ['nobundo', 'solarFlare', 'greatmace', 'raidLeviathan'], names: ['용암 폭풍 정령', '대격변: 원소 대지진 번개', '심해 해일 대주술사', '대격변 군주: 천둥 해일 노분도'] },
  deathknight: { code: 'dk', tribe: 'undead',    arts: ['maladaar', 'lcFrozen', 'soulSpire', 'citadel'],      names: ['서리 균열 구울기사', '대격변: 빙하 대붕괴 룬폭풍', '얼음왕관 룬 대군주', '대격변 군주: 서리용왕 신드라'] },
  demonhunter: { code: 'dh', tribe: 'demon',     arts: ['dirdra', 'glaive', 'felfire', 'blackTemple'],        names: ['지옥불 추방 선봉대', '대격변: 지옥 균열 쌍날참', '검은사원 악마 사냥꾼', '대격변 군주: 혼돈 화신 일리아나'] }
};

const ALL_CAT_CARDS = [];

// 11 Classes x 4 Cards = 44 Class Cataclysm Cards
for (const [clsId, cfg] of Object.entries(CLASS_CAT_CONFIG)) {
  const c = cfg.code;

  // #1: 2-cost Rare Cataclysm Tempo Minion
  ALL_CAT_CARDS.push({
    id: `cat_${c}01`, name: cfg.names[0], classId: clsId, type: 'minion', rarity: 'rare',
    cost: 2, atk: 3, hp: 3, tribe: cfg.tribe, art: A[cfg.arts[0]],
    keywords: ['rush'],
    cataclysm: { aoeEnemy: 1, armor: 3 },
    desc: '<b>속공</b>. 🌋 <b>대격변:</b> 모든 적 하수인에게 피해 1 & 방어도 +3!',
    isExpansion: true, set: 'cataclysm60'
  });

  // #2: 4-cost Epic Cataclysm Spell
  ALL_CAT_CARDS.push({
    id: `cat_${c}02`, name: cfg.names[1], classId: clsId, type: 'spell', rarity: 'epic',
    cost: 4, art: A[cfg.arts[1]],
    keywords: ['critical'],
    effect: { type: 'aoe_and_armor', amount: 4, armor: 5 },
    cataclysm: { enemyHeroDmg: 3, draw: 1 },
    desc: '<b class="kw-crit">치명</b>. 모든 적 하수인 피해 $4 & 방어도 +5! 🌋 <b>대격변:</b> 적 영웅 피해 3 & 1드로우!',
    isExpansion: true, set: 'cataclysm60'
  });

  // #3: 5-cost Epic Cataclysm Midrange Minion
  ALL_CAT_CARDS.push({
    id: `cat_${c}03`, name: cfg.names[2], classId: clsId, type: 'minion', rarity: 'epic',
    cost: 5, atk: 5, hp: 6, tribe: cfg.tribe, art: A[cfg.arts[2]],
    keywords: ['taunt', 'lifesteal'],
    cataclysm: { buffAlliesAtk: 1, buffAlliesHp: 2, draw: 1 },
    desc: '<b>도발</b>, <b>생명력 흡수</b>. 🌋 <b>대격변:</b> 모든 아군 하수인 +1/+2 & 카드 1장 드로우!',
    isExpansion: true, set: 'cataclysm60'
  });

  // #4: 7-cost Legendary Cataclysm Lord Minion
  ALL_CAT_CARDS.push({
    id: `cat_${c}04`, name: cfg.names[3], classId: clsId, type: 'minion', rarity: 'legendary',
    cost: 7, atk: 7, hp: 8, tribe: cfg.tribe, art: A[cfg.arts[3]],
    keywords: ['rush', 'divineShield', 'critical'],
    cataclysm: { aoeEnemy: 4, enemyHeroDmg: 4, armor: 6, draw: 1 },
    desc: '<b>속공</b>, <b>천상의 보호막</b>, <b class="kw-crit">치명</b>. 🌋 <b>대격변:</b> 모든 적에게 피해 4, 방어도 +6 & 1드로우!',
    isExpansion: true, set: 'cataclysm60'
  });
}

// 16 Neutral Cataclysm Cards (8 Rare/Epic/Legendary + 8 Brand-New MYTHIC Cataclysm Apex Cards!)
const NEUTRAL_CAT_CARDS = [
  {
    id: 'cat_n01', name: '화산 재 정찰병', classId: 'neutral', type: 'minion', rarity: 'rare',
    cost: 1, atk: 2, hp: 2, tribe: 'elemental', art: A.saruun,
    keywords: ['taunt'],
    cataclysm: { armor: 3 },
    desc: '정령. <b>도발</b>. 🌋 <b>대격변:</b> 방어도 +3!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_n02', name: '지각 균열 파쇄기', classId: 'neutral', type: 'weapon', rarity: 'rare',
    cost: 3, atk: 4, dur: 2, art: A.greatmace,
    keywords: ['critical'],
    cataclysm: { aoeEnemy: 1, armor: 3 },
    desc: '<b class="kw-crit">치명</b>. 🌋 <b>대격변:</b> 모든 적 하수인에게 피해 1 & 방어도 +3!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_n03', name: '대격변: 성좌 지진파', classId: 'neutral', type: 'spell', rarity: 'epic',
    cost: 3, art: A.meteor,
    effect: { type: 'damage_enemies_aoe', amount: 3, armor: 4 },
    cataclysm: { draw: 1 },
    desc: '모든 적 하수인에게 피해 $3 & 방어도 +4! 🌋 <b>대격변:</b> 카드 1장 드로우!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_n04', name: '흑요석 성좌 거인', classId: 'neutral', type: 'minion', rarity: 'epic',
    cost: 6, atk: 6, hp: 8, tribe: 'mech', art: A.voltron,
    keywords: ['taunt', 'reborn'],
    cataclysm: { armor: 6, enemyHeroDmg: 3 },
    desc: '기계. <b>도발</b>, <b>환생</b>. 🌋 <b>대격변:</b> 방어도 +6 & 적 영웅 피해 3!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_n05', name: '대격변: 분화구 대성소', classId: 'neutral', type: 'location', rarity: 'epic',
    cost: 3, dur: 4, art: A.sanctum,
    locEffect: { type: 'loc_forge_armor', amount: 4 },
    cataclysm: { armor: 4, draw: 1 },
    desc: '<b>🏛️ 장소 (내구도 4):</b> 방어도 +4 & 내 무기 공격력 +1! 🌋 <b>대격변:</b> 방어도 +4 & 1드로우!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_n06', name: '종말의 흑룡 오닉시아 Ω', classId: 'neutral', type: 'minion', rarity: 'legendary',
    cost: 8, atk: 8, hp: 8, tribe: 'dragon', art: A.dragon,
    keywords: ['rush', 'lifesteal'],
    colossalTokens: ['tok_col_wing', 'tok_col_wing'],
    cataclysm: { aoeEnemy: 3, armor: 8 },
    desc: '용족. <b>⚡ 거수 +2</b>. <b>속공</b>, <b>생명력 흡수</b>. 🌋 <b>대격변:</b> 모든 적 하수인 피해 3 & 방어도 +8!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_n07', name: '시공 붕괴의 모래시계', classId: 'neutral', type: 'spell', rarity: 'legendary',
    cost: 4, art: A.pocketDim,
    effect: { type: 'draw_discount', amount: 2, discount: 2 },
    cataclysm: { gainMana: 1, armor: 5 },
    desc: '카드 2장 드로우(비용 -2)! 🌋 <b>대격변:</b> 빈 마나 수정 +1 & 방어도 +5!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_n08', name: '대격변 수호신 알렉스트라자 Ω', classId: 'neutral', type: 'minion', rarity: 'legendary',
    cost: 8, atk: 8, hp: 10, tribe: 'dragon', art: A.titanEonar,
    keywords: ['taunt', 'divineShield', 'lifesteal'],
    cataclysm: { healHero: 10, armor: 6, draw: 2 },
    desc: '용족. <b>도발</b>, <b>천상의 보호막</b>, <b>생명력 흡수</b>. 🌋 <b>대격변:</b> 생명력 10 회복 · 방어도 +6 & 2드로우!',
    isExpansion: true, set: 'cataclysm60'
  },

  // === 8 ULTRA-RARE MYTHIC CATACLYSM APEX CARDS (rarity: 'mythic', 6400 Dust / Mythic Vault) ===
  {
    id: 'cat_myt01', name: '대격변 신화: 파괴룡 데스윙 PRIME ❖', classId: 'neutral', type: 'minion', rarity: 'mythic',
    cost: 8, atk: 12, hp: 12, tribe: 'dragon', art: A.dragon,
    keywords: ['charge', 'divineShield', 'lifesteal', 'critical'],
    cataclysm: { aoeEnemy: 10, enemyHeroDmg: 8, armor: 12, draw: 2 },
    desc: '용족. <b>돌진</b>, <b>천상의 보호막</b>, <b>생명력 흡수</b>, <b class="kw-crit">치명</b>. 🌋 <b>대격변:</b> 모든 적 하수인 피해 10 · 적 영웅 피해 8 · 방어도 +12 & 2드로우!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_myt02', name: '대격변 신화: 무한용 무르도즈노 PRIME ❖', classId: 'neutral', type: 'minion', rarity: 'mythic',
    cost: 6, atk: 7, hp: 9, tribe: 'dragon', art: A.titanNorg,
    keywords: ['taunt', 'divineShield', 'reborn', 'critical'],
    cataclysm: { gainMana: 2, draw: 3, armor: 10 },
    desc: '용족. <b>도발</b>, <b>천상의 보호막</b>, <b>환생</b>, <b class="kw-crit">치명</b>. 🌋 <b>대격변:</b> 빈 마나 수정 +2 · 카드 3장 드로우 & 방어도 +10!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_myt03', name: '대격변 신화: 부서진 성좌의 심판 ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 5, art: A.supernova,
    keywords: ['critical', 'bleed'], bleed: 5,
    effect: { type: 'piercing_and_armor', amount: 14, armor: 14 },
    cataclysm: { aoeEnemy: 6, draw: 2 },
    desc: '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 5</b>. 적 영웅 <b>방어관통 피해 $14</b> & 방어도 +14! 🌋 <b>대격변:</b> 적 하수인 전체 피해 6 & 2드로우!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_myt04', name: '대격변 신화: 용암 심장 대검 ❖', classId: 'neutral', type: 'weapon', rarity: 'mythic',
    cost: 5, atk: 9, dur: 3, art: A.excalibur,
    keywords: ['windfury', 'lifesteal', 'critical'],
    onAttackArmor: 5,
    cataclysm: { aoeEnemy: 5, armor: 10 },
    desc: '<b>질풍</b>, <b>생명력 흡수</b>, <b class="kw-crit">치명</b>. 공격 시 방어도 +5! 🌋 <b>대격변:</b> 적 하수인 전체 피해 5 & 방어도 +10!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_myt05', name: '대격변 신화: 태초 균열의 방주 ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 3, art: A.exodar,
    effect: { type: 'build_starship', name: '대격변 성좌 방주', atk: 8, hp: 8, keywords: ['taunt', 'divineShield', 'lifesteal', 'windfury'], draw: 2, armor: 10 },
    cataclysm: { gainMana: 1, healHero: 8 },
    desc: '🚀 내 <b>우주선</b>에 8/8 <b>도발</b>·<b>천보</b>·<b>생흡</b>·<b>질풍</b> 부품 추가 · 방어도 +10 & 2드로우! 🌋 <b>대격변:</b> 빈 마나 +1 & 생명력 8 회복!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_myt06', name: '대격변 신화: 성좌 붕괴 거수 ❖', classId: 'neutral', type: 'minion', rarity: 'mythic',
    cost: 7, atk: 9, hp: 11, tribe: 'elemental', art: A.bolide,
    keywords: ['taunt', 'lifesteal', 'reflect', 'critical'],
    colossalTokens: ['tok_col_turret', 'tok_col_shield'],
    cataclysm: { buffAlliesAtk: 3, buffAlliesHp: 3, armor: 12 },
    desc: '정령. <b>⚡ 거수 +2</b>. <b>도발</b>, <b>생흡</b>, <b class="kw-reflect">반사</b>, <b class="kw-crit">치명</b>. 🌋 <b>대격변:</b> 모든 아군 +3/+3 & 방어도 +12!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_myt07', name: '대격변 신화: 영겁의 마력 특이점 ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 2, art: A.blackHole,
    effect: { type: 'draw_discount', amount: 3, discount: 3 },
    cataclysm: { gainMana: 2, armor: 10 },
    desc: '카드 3장 드로우 (뽑은 카드 비용 -3)! 🌋 <b>대격변:</b> 빈 마나 수정 +2 & 방어도 +10!',
    isExpansion: true, set: 'cataclysm60'
  },
  {
    id: 'cat_myt08', name: '대격변 신화: 창세종말 아콘 ZERO-Ω ❖', classId: 'neutral', type: 'minion', rarity: 'mythic',
    cost: 9, atk: 14, hp: 14, art: A.archon,
    keywords: ['charge', 'windfury', 'divineShield', 'lifesteal', 'reborn', 'critical'],
    endOfTurnDmg: 14,
    cataclysm: { aoeEnemy: 12, enemyHeroDmg: 10, healHero: 15, armor: 15, draw: 2 },
    desc: '<b>돌진</b>, <b>질풍</b>, <b>천보</b>, <b>생흡</b>, <b>환생</b>, <b class="kw-crit">치명</b>. 🌋 <b>대격변:</b> 적 전체 피해 12 · 영웅 10 · 회복 15 · 방어 +15 · 2드로우! <b>턴 끝:</b> 무작위 적 14딜!',
    isExpansion: true, set: 'cataclysm60'
  }
];

for (const nc of NEUTRAL_CAT_CARDS) ALL_CAT_CARDS.push(nc);

export const CATACLYSM_60 = Object.fromEntries(ALL_CAT_CARDS.map(c => [c.id, c]));
