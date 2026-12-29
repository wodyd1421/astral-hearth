// ASTRAL HEARTH v12.1.0 — MYTHIC PANTHEON 100 (100 Ultra-Rare MYTHIC Tier Cards — Strictly Above Legendary!)
// 11 Classes x 8 (88) + 12 Neutral = EXACTLY 100 Unique Mythic Cards (rarity: 'mythic', deck cap: 1 copy)
// Ultra-hard to obtain (6,400 Dust craft, 500G Mythic Vault pack with rare odds & 15-pack pity, or 0.2%/slot jackpot in Classic/Expansion).
// NEVER generated in AI/Archon decks — unlocking even 1-2 Mythic cards dramatically accelerates Spire, Raid, and Boss clears!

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
  dkMage: './assets/art/dk_mage.jpg', dkPaladin: './assets/art/dk_paladin.jpg',
  dkHunter: './assets/art/dk_hunter.jpg', dkWarrior: './assets/art/dk_warrior.jpg',
  dkWarlock: './assets/art/dk_warlock.jpg', dkRogue: './assets/art/dk_rogue.jpg',
  dkPriest: './assets/art/dk_priest.jpg', dkDruid: './assets/art/dk_druid.jpg',
  dkShaman: './assets/art/dk_shaman.jpg', dkDh: './assets/art/dk_demonhunter.jpg',
  heroDk: './assets/art/hero_dk_class.jpg', heroDh: './assets/art/hero_dh_class.jpg',
  titanNorg: './assets/art/titan_norgannon.jpg', titanAmitus: './assets/art/titan_amitus.jpg',
  titanEonar: './assets/art/titan_eonar.jpg', titanKhaz: './assets/art/titan_khazgoroth.jpg',
  titanSarg: './assets/art/titan_sargeras.jpg',
  raidHelios: './assets/art/raid_helios.jpg', raidLeviathan: './assets/art/raid_leviathan_empress.jpg',
  archon: './assets/art/boss_archon.jpg'
};

function getExactLocationDesc(locType, amount = 4) {
  switch (locType) {
    case 'loc_freeze_draw': return `무작위 적에게 피해 ${amount}·<b>빙결</b> & 카드 1장 드로우!`;
    case 'loc_buff_shield': return '아군 1기 +2/+2 & <b>천상의 보호막</b> (아군 없으면 2/2 도발·환생 소환)!';
    case 'loc_forge_armor': return '방어도 +4 & 내 무기 공격력 +1 (무기 없으면 2/2 선혈 도끼 장착)!';
    case 'loc_shadow_guild': return '0코 [그림자 단검] 1장 획득 & 아군 1기 <b>은신</b>!';
    case 'loc_beast_nest': return '2/1 <b>돌진</b> 사냥개 소환 & 적 영웅에게 피해 2!';
    case 'loc_heal_sanctum': return '내 영웅 생명력 4 회복 & 아군 1기 +1/+3!';
    case 'loc_void_portal': return '3/2 임프 소환, 내 영웅 피해 1 & 카드 1장 드로우!';
    case 'loc_world_tree': return '빈 마나 수정 +1 (10 초과 가능), 방어도 +3 & <b>비취 골렘</b> 소환!';
    case 'loc_storm_altar': return '모든 적 하수인에게 피해 1 & 아군 1기 +2/+1!';
    case 'loc_icecrown_spire': return '💀 시체 +2 획득 & 2/2 <b>도발</b>·<b>환생</b> 해골 기사 소환!';
    case 'loc_black_temple': return '이번 턴 내 영웅 공격력 +2 & 1/1 <b>속공</b> 일리다리 2기 소환!';
    default: return '장소 특수 효과 발동!';
  }
}

const CLASS_MYTHIC_CONFIG = {
  mage: {
    code: 'm', isWeaponClass: false, locType: 'loc_freeze_draw', tribe: 'elemental',
    colossal: ['tok_col_turret', 'tok_col_turret'],
    arts: ['titanNorg', 'supernova', 'saruun', 'sanctum', 'meteor', 'quasar', 'reactor', 'redGiant'],
    names: [
      '아스트라: 태초의 비전 정령 ❖',
      '신화: 은하 빙결 대유성 ❖',
      '노르간논의 시공 지배자 ❖',
      '신화: 영겁의 성좌 천문대 ❖',
      '초신성 거수 솔라리스 ❖',
      '신화: 절대영도 종말폭발 ❖',
      '비전 우주선 코어 프라임 ❖',
      '창세 대마도사 아스트라 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '<b class="kw-crit">치명</b>. 모든 적 하수인에게 피해 $5 & 방어도 +8! 🎵 <b>피날레:</b> 카드 2장 드로우!', effect: { type: 'aoe_and_armor', amount: 5, armor: 8 }, keywords: ['critical'], finale: { draw: 2 } },
    finisherSpell: { cost: 7, desc: '<b class="kw-crit">치명</b>. 적 영웅에게 <b>방어 관통 피해 $14</b> & 방어도 +14! 🎵 <b>피날레:</b> 카드 2장 드로우!', effect: { type: 'piercing_and_armor', amount: 14, armor: 14 }, keywords: ['critical'], finale: { draw: 2 } }
  },
  paladin: {
    code: 'p', isWeaponClass: true, locType: 'loc_buff_shield', tribe: 'dragon',
    colossal: ['tok_col_shield', 'tok_col_shield'],
    arts: ['titanAmitus', 'yrel', 'lumia', 'excalibur', 'kure', 'raidHelios', 'celestialAura', 'dkPaladin'],
    names: [
      '아미투스: 여명의 성광 기수 ❖',
      '신화: 태양왕의 대축복 ❖',
      '불멸의 천사장 세라피나 ❖',
      '신화 성검: 성좌의 심판자 ❖',
      '성광 거수 아우렐리온 ❖',
      '신화: 천상 십자군 대심판 ❖',
      '성광 함대 기함 설계도 ❖',
      '창세 성기사단장 아미투스 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '모든 아군 하수인 +3/+4, <b>도발</b> & <b>천상의 보호막</b>! 🎵 <b>피날레:</b> 방어도 +8 & 1드로우!', effect: { type: 'buff_all_allies', atk: 3, hp: 4, taunt: true, shield: true }, finale: { gainArmor: 8, draw: 1 } },
    finisherSpell: { cost: 6, desc: '<b class="kw-crit">치명</b>. 방어도 +16 & 7/3 전설 성검 장착 (공격 시 생명력 +5 회복 · 치명)!', effect: { type: 'equip_weapon_and_armor', name: '태양신 성검 ❖', atk: 7, dur: 3, armor: 16, onAttackHeal: 5, critical: true }, keywords: ['critical'] }
  },
  hunter: {
    code: 'h', isWeaponClass: true, locType: 'loc_beast_nest', tribe: 'beast',
    colossal: ['tok_col_claw', 'tok_col_claw'],
    arts: ['akali', 'baitedArrow', 'starslicer', 'shattershard', 'biopod', 'parallax', 'specimen', 'dkHunter'],
    names: [
      '신화: 백은 질풍 늑대왕 ❖',
      '신화: 은하 관통 필살 일제사격 ❖',
      '태초의 최상위 포식자 렉스 ❖',
      '신화 신궁: 별사냥꾼의 대궁 ❖',
      '원시 거수 베히모스 프라임 ❖',
      '신화: 창세의 대사냥 포격 ❖',
      '야수 우주선 추적 코어 ❖',
      '창세 야수신 킹 크러쉬 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 4</b>. 대상에게 피해 $6 & 적 영웅 추가 피해 $4! 💥 <b>압살:</b> 카드 2장 드로우!', effect: { type: 'damage_and_face', amount: 6, face: 4 }, needsTarget: true, targetFilter: 'any', keywords: ['critical', 'bleed'], bleed: 4, overkill: { type: 'draw', amount: 2 } },
    finisherSpell: { cost: 6, desc: '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 4</b>. 적 영웅에게 <b>방어 관통 피해 $14</b> & 방어도 +12!', effect: { type: 'piercing_and_armor', amount: 14, armor: 12 }, keywords: ['critical', 'bleed'], bleed: 4 }
  },
  warrior: {
    code: 'w', isWeaponClass: true, locType: 'loc_forge_armor', tribe: 'mech',
    colossal: ['tok_col_shield', 'tok_col_claw'],
    arts: ['titanKhaz', 'airlock', 'bolide', 'sulthraze', 'colBehemoth', 'remornia', 'voltron', 'dkWarrior'],
    names: [
      '카즈고로스: 강철 선봉대장 ❖',
      '신화: 불멸의 강철 요새진 ❖',
      '불굴의 전쟁군주 크로노스 ❖',
      '신화 대검: 창세의 피의 울음소리 ❖',
      '강철 거수 볼트론 프라임 ❖',
      '신화: 성계 파멸 폭탄 융단폭격 ❖',
      '요새 우주선 장갑 모듈 ❖',
      '창세 투신 카즈고로스 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '방어도 +16 & 카드 3장 드로우! 🎵 <b>피날레:</b> 모든 적 하수인 피해 4!', effect: { type: 'armor_draw', armor: 16, draw: 3 }, finale: { aoe: 4 } },
    finisherSpell: { cost: 6, desc: '상대 덱에 5피해 폭탄 6개 매설! 🎵 <b>피날레:</b> 방어도 +15 & 카드 2장 드로우!', effect: { type: 'shuffle_bombs', count: 6 }, finale: { gainArmor: 15, draw: 2 } }
  },
  warlock: {
    code: 'wl', isWeaponClass: false, locType: 'loc_void_portal', tribe: 'demon',
    colossal: ['tok_col_head', 'tok_col_head'],
    arts: ['titanSarg', 'kiljaeden', 'archimonde', 'blackHole', 'colHydra', 'denathrius', 'soulSpire', 'dkWarlock'],
    names: [
      '살게라스: 심연의 불멸 임프왕 ❖',
      '신화: 킬제덴의 영혼 대흡수 ❖',
      '타락 대군주 아키몬드 프라임 ❖',
      '신화: 영겁의 공허 차원문 ❖',
      '공허 거수 삼두 히드라 PRIME ❖',
      '신화: 지옥불 종말 대재앙 ❖',
      '심연 우주선 영혼 추출기 ❖',
      '창세 마신 살게라스 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '카드 4장 드로우 (비용 -2)! 🎵 <b>피날레:</b> 내 영웅 생명력 8 회복 & 방어도 +6!', effect: { type: 'draw_discount', amount: 4, discount: 2 }, finale: { healHero: 8, gainArmor: 6 } },
    finisherSpell: { cost: 7, desc: '<b class="kw-crit">치명</b>. 모든 적 하수인에게 <b>생명력 흡수</b> 피해 $9! 💥 <b>압살:</b> 6/6 지옥 악마 소환!', effect: { type: 'aoe_lifesteal', amount: 9 }, keywords: ['critical'], overkill: { type: 'summon', tokenId: 'tok_fel_demon' } }
  },
  rogue: {
    code: 'r', isWeaponClass: true, locType: 'loc_shadow_guild', tribe: 'pirate',
    colossal: ['tok_col_fang', 'tok_col_fang'],
    arts: ['akama', 'cloakfield', 'xortoth', 'lcVoid', 'grav', 'pocketDim', 'schematic', 'dkRogue'],
    names: [
      '녹스: 무영의 그림자 암살신 ❖',
      '신화: 암시장 대강탈 지령 ❖',
      '황혼의 대도 카구라 프라임 ❖',
      '신화 쌍검: 차원의 영원 단검 ❖',
      '심연 거수 섀도우 리퍼 ❖',
      '신화: 월식 관통 암살 일섬 ❖',
      '은신 우주선 차원 추진기 ❖',
      '창세 암살신 녹스 PRIME ❖'
    ],
    tempoSpell: { cost: 2, desc: '상대 직업 카드 4장 강탈(비용 -3)! 🎵 <b>피날레:</b> 카드 2장 드로우 & 방어도 +6!', effect: { type: 'steal_cards', count: 4, costReduce: 3 }, finale: { draw: 2, gainArmor: 6 } },
    finisherSpell: { cost: 5, desc: '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 5</b>. 적 영웅에게 <b>방어 관통 피해 $13</b> & 방어도 +10!', effect: { type: 'piercing_and_armor', amount: 13, armor: 10 }, keywords: ['critical', 'bleed'], bleed: 5 }
  },
  priest: {
    code: 'pr', isWeaponClass: false, locType: 'loc_heal_sanctum', tribe: 'dragon',
    colossal: ['tok_col_shield', 'tok_col_wing'],
    arts: ['velen', 'pelagos', 'kure', 'sanctum', 'guiding', 'twilight', 'celestialAura', 'dkPriest'],
    names: [
      '벨렌: 찬란한 계시의 천사 ❖',
      '신화: 천상 대치유의 성가 ❖',
      '불멸의 대천사장 펠라고스 ❖',
      '신화: 영겁의 빛의 대성당 ❖',
      '성좌 거수 세라핌 프라임 ❖',
      '신화: 영원 불멸의 대부활 ❖',
      '성광 우주선 구원 코어 ❖',
      '창세 대예언자 벨렌 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '내 영웅 생명력 12 회복 & 방어도 +12! 🎵 <b>피날레:</b> 카드 2장 드로우!', effect: { type: 'heal_and_armor', heal: 12, armor: 12 }, finale: { draw: 2 } },
    finisherSpell: { cost: 6, desc: '이번 대전에서 죽은 아군 하수인 5기 부활! 🎵 <b>피날레:</b> 모든 아군 +3/+3!', effect: { type: 'resurrect', count: 5 }, finale: { buffAll: { atk: 3, hp: 3 } } }
  },
  druid: {
    code: 'd', isWeaponClass: false, locType: 'loc_world_tree', tribe: 'beast',
    colossal: ['tok_col_claw', 'tok_col_head'],
    arts: ['titanEonar', 'kara', 'starfall', 'solarFlare', 'lcStar', 'biopod', 'nebula', 'dkDruid'],
    names: [
      '이오나: 태초의 비취 수호령 ❖',
      '신화: 세계수의 영원한 가속 ❖',
      '에메랄드 용군주 이세라 프라임 ❖',
      '신화: 창세의 세계수 대성소 ❖',
      '자연 거수 에메랄드 타이탄 ❖',
      '신화: 성좌 숲의 궁극 개화 ❖',
      '생명 우주선 세계수 씨앗 ❖',
      '창세 생명의 여신 이오나 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '빈 마나 수정 +3 (10 초과 가능!) & 방어도 +10! 🎵 <b>피날레:</b> 카드 2장 드로우!', effect: { type: 'ramp_and_armor', mana: 3, armor: 10 }, finale: { draw: 2 } },
    finisherSpell: { cost: 7, desc: '<b class="kw-crit">치명</b>. 대상에게 피해 $8 · 방어도 +12 · 5/5 구울 소환 & 카드 5장 드로우!', effect: { type: 'ultimate_infestation', amount: 8, armor: 12, draw: 5 }, needsTarget: true, targetFilter: 'any', keywords: ['critical'] }
  },
  shaman: {
    code: 's', isWeaponClass: true, locType: 'loc_storm_altar', tribe: 'elemental',
    colossal: ['tok_col_turret', 'tok_col_claw'],
    arts: ['nobundo', 'raidLeviathan', 'saruun', 'greatmace', 'quasar', 'meteor', 'redGiant', 'dkShaman'],
    names: [
      '노분도: 폭풍의 태초 정령 ❖',
      '신화: 원소 대진화 공명 ❖',
      '천둥 군주 알라키르 PRIME ❖',
      '신화 망치: 창세의 파멸망치 ❖',
      '심해 거수 리바이어던 PRIME ❖',
      '신화: 은하 뇌전 대격류 ❖',
      '원소 우주선 폭풍 반응로 ❖',
      '창세 원소신 노분도 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '모든 아군 하수인을 +3코스트 상위 하수인으로 진화! 🎵 <b>피날레:</b> 방어도 +8 & 2드로우!', effect: { type: 'evolve_allies', step: 3 }, finale: { gainArmor: 8, draw: 2 } },
    finisherSpell: { cost: 6, desc: '<b class="kw-crit">치명</b>. 대상에게 피해 $10 및 모든 적 하수인 피해 $5! 💥 <b>압살:</b> 적 영웅 피해 8!', effect: { type: 'damage_and_aoe', amount: 10, aoe: 5 }, needsTarget: true, targetFilter: 'any', keywords: ['critical'], overkill: { type: 'dmg_enemy_hero', amount: 8 } }
  },
  deathknight: {
    code: 'dk', isWeaponClass: true, locType: 'loc_icecrown_spire', tribe: 'undead',
    colossal: ['tok_col_wing', 'tok_col_wing'],
    arts: ['heroDk', 'maladaar', 'citadel', 'lcFrozen', 'soulSpire', 'anima', 'dragon', 'voidEnt'],
    names: [
      '아서스: 얼음왕관의 불멸 기사 ❖',
      '신화: 혈기 룬의 대폭발 ❖',
      '칠흑의 리치 대군주 말라다르 ❖',
      '신화 룬검: 진·서리한 오메가 ❖',
      '서리고룡 거수 신드라고사 PRIME ❖',
      '신화: 아이스크라운 종말 서리폭풍 ❖',
      '스컬지 우주선 룬 추진핵 ❖',
      '창세 리치왕 아서스 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '모든 적 하수인 피해 $4 (시체 3 소모 시: 피해 $9)! 💥 <b>압살:</b> 방어도 +10!', effect: { type: 'corpse_aoe', corpseCost: 3, amount: 4, bonusAmount: 9 }, overkill: { type: 'gain_armor', amount: 10 } },
    finisherSpell: { cost: 7, desc: '<b class="kw-crit">치명</b>. 적 영웅 피해 $12, 모든 적 하수인 <b>빙결</b> & 5/5 서리고룡 소환! 🎵 <b>피날레:</b> 방어도 +12!', effect: { type: 'dk_frostwyrm_fury', amount: 12 }, keywords: ['critical'], finale: { gainArmor: 12 } }
  },
  demonhunter: {
    code: 'dh', isWeaponClass: true, locType: 'loc_black_temple', tribe: 'demon',
    colossal: ['tok_col_fang', 'tok_col_head'],
    arts: ['heroDh', 'dirdra', 'dkDh', 'glaive', 'blackTemple', 'felfire', 'felBattery', 'heartLegion'],
    names: [
      '일리아나: 지옥불 추방 검성 ❖',
      '신화: 굴단의 영원 해골 개방 ❖',
      '혼돈의 군주 일리단 PRIME ❖',
      '신화 쌍날검: 진·아지노스 오메가 ❖',
      '지옥 거수 마그테리돈 PRIME ❖',
      '신화: 검은 사원 지옥 대멸망 ❖',
      '지옥불 우주선 추방 추진체 ❖',
      '창세 배신자 일리아나 PRIME ❖'
    ],
    tempoSpell: { cost: 3, desc: '카드 4장 드로우! 🟣 <b>추방자:</b> 뽑은 카드 비용 (3) 감소 & 방어도 +8!', effect: { type: 'dh_skull_draw', count: 4 }, outcast: { discountDrawn: 3, gainArmor: 8 } },
    finisherSpell: { cost: 6, desc: '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 4</b>. 모든 적 하수인 피해 $9 & 6/6 지옥 악마 소환! 🟣 <b>추방자:</b> 비용 (2) 감소 & 생명력 10 회복!', effect: { type: 'aoe_and_summon', amount: 9, tokenId: 'tok_fel_demon' }, keywords: ['critical', 'bleed'], bleed: 4, outcast: { costReduce: 2, healHero: 10 } }
  }
};

const ALL_MYTHICS = [];

// Generate 8 Mythic Cards per Class (11 x 8 = 88)
for (const [clsId, cfg] of Object.entries(CLASS_MYTHIC_CONFIG)) {
  const c = cfg.code;

  // #1: 2-cost Ultra-Tempo Mythic Minion
  ALL_MYTHICS.push({
    id: `myt_${c}01`, name: cfg.names[0], classId: clsId, type: 'minion', rarity: 'mythic',
    cost: 2, atk: 4, hp: 5, tribe: cfg.tribe, art: A[cfg.arts[0]],
    keywords: ['rush', 'divineShield', 'lifesteal'],
    battlecry: { type: 'draw', amount: 2, armor: 5 },
    desc: '<b>속공</b>, <b>천상의 보호막</b>, <b>생명력 흡수</b>. <b>전투의 함성:</b> 카드 2장 드로우 & 방어도 +5!',
    isExpansion: true, set: 'mythic100'
  });

  // #2: 3-cost Mythic Class Tempo/Value Spell
  ALL_MYTHICS.push({
    id: `myt_${c}02`, name: cfg.names[1], classId: clsId, type: 'spell', rarity: 'mythic',
    art: A[cfg.arts[1]], ...cfg.tempoSpell,
    isExpansion: true, set: 'mythic100'
  });

  // #3: 5-cost Mythic Apex Brawler Minion
  ALL_MYTHICS.push({
    id: `myt_${c}03`, name: cfg.names[2], classId: clsId, type: 'minion', rarity: 'mythic',
    cost: 5, atk: 7, hp: 8, tribe: cfg.tribe, art: A[cfg.arts[2]],
    keywords: ['taunt', 'lifesteal', 'reborn', 'critical'],
    endOfTurnArmor: 6,
    battlecry: { type: 'damage_enemies_aoe', amount: 4 },
    desc: '<b>도발</b>, <b>생명력 흡수</b>, <b>환생</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 모든 적 하수인 피해 4! <b>턴 종료 시:</b> 방어도 +6!',
    isExpansion: true, set: 'mythic100'
  });

  // #4: 5-cost Mythic Weapon (weapon classes) OR 2-cost 5-durability Mythic Location (caster classes)
  if (cfg.isWeaponClass) {
    ALL_MYTHICS.push({
      id: `myt_${c}04`, name: cfg.names[3], classId: clsId, type: 'weapon', rarity: 'mythic',
      cost: 5, atk: 7, dur: 3, art: A[cfg.arts[3]],
      keywords: ['windfury', 'lifesteal', 'critical', 'bleed'], bleed: 3,
      onAttackArmor: 5,
      overkill: { type: 'draw', amount: 1 },
      desc: '<b>질풍</b>, <b>생명력 흡수</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>. 공격할 때마다 방어도 +5! 💥 <b>압살:</b> 카드 1장 드로우!',
      isExpansion: true, set: 'mythic100'
    });
  } else {
    ALL_MYTHICS.push({
      id: `myt_${c}04`, name: cfg.names[3], classId: clsId, type: 'location', rarity: 'mythic',
      cost: 2, dur: 5, art: A[cfg.arts[3]],
      locEffect: { type: cfg.locType, amount: 4 },
      desc: `<b>🏛️ 장소 (내구도 5):</b> ${getExactLocationDesc(cfg.locType, 4)}`,
      isExpansion: true, set: 'mythic100'
    });
  }

  // #5: 7-cost Mythic Colossal +2 Behemoth
  ALL_MYTHICS.push({
    id: `myt_${c}05`, name: cfg.names[4], classId: clsId, type: 'minion', rarity: 'mythic',
    cost: 7, atk: 9, hp: 10, tribe: cfg.tribe, art: A[cfg.arts[4]],
    keywords: ['taunt', 'divineShield', 'lifesteal', 'reflect'],
    colossalTokens: [...cfg.colossal],
    battlecry: { type: 'buff_all_allies', atk: 2, hp: 2, armor: 8 },
    desc: '<b>⚡ 거수 +2</b>. <b>도발</b>, <b>천상의 보호막</b>, <b>생명력 흡수</b>, <b class="kw-reflect">반사</b>. <b>함성:</b> 다른 모든 아군 +2/+2 & 방어도 +8!',
    isExpansion: true, set: 'mythic100'
  });

  // #6: 6-7 cost Mythic Finisher Spell
  ALL_MYTHICS.push({
    id: `myt_${c}06`, name: cfg.names[5], classId: clsId, type: 'spell', rarity: 'mythic',
    art: A[cfg.arts[5]], ...cfg.finisherSpell,
    isExpansion: true, set: 'mythic100'
  });

  // #7: 4-cost Mythic Starship & Excavate Core Engine
  ALL_MYTHICS.push({
    id: `myt_${c}07`, name: cfg.names[6], classId: clsId, type: 'minion', rarity: 'mythic',
    cost: 4, atk: 6, hp: 6, tribe: 'mech', art: A[cfg.arts[6]],
    keywords: ['rush', 'taunt', 'divineShield'],
    starshipPiece: true,
    starshipBonus: { type: 'aoe_enemies', amount: 5 },
    battlecry: { type: 'build_starship', name: `${cfg.names[6]} 추진체`, atk: 5, hp: 5, keywords: ['lifesteal', 'windfury'], draw: 2, armor: 6 },
    desc: '기계. <b>속공</b>, <b>도발</b>, <b>천상의 보호막</b>. 🚀 <b>우주선 부품</b>(발사 시 적 전체 피해 5). <b>함성:</b> 5/5 생흡·질풍 부품 적재 · 방어도 +6 & 2드로우!',
    isExpansion: true, set: 'mythic100'
  });

  // #8: 8-cost Mythic Prime God Minion
  ALL_MYTHICS.push({
    id: `myt_${c}08`, name: cfg.names[7], classId: clsId, type: 'minion', rarity: 'mythic',
    cost: 8, atk: 11, hp: 11, tribe: cfg.tribe, art: A[cfg.arts[7]],
    keywords: ['charge', 'windfury', 'lifesteal', 'divineShield', 'critical'],
    endOfTurnDmg: 10,
    battlecry: { type: 'aoe_and_draw', dmg: 5, draw: 2 },
    desc: '<b>돌진</b>, <b>질풍</b>, <b>생명력 흡수</b>, <b>천상의 보호막</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 적 전체 피해 5 & 2드로우! <b>턴 종료 시:</b> 무작위 적 피해 10!',
    isExpansion: true, set: 'mythic100'
  });
}

// 12 Universal Neutral Mythic Cards (usable by ANY class!)
const NEUTRAL_MYTHICS = [
  {
    id: 'myt_n01', name: '신화: 창세의 별빛 원천 ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 1, art: A.celestialAura,
    effect: { type: 'draw_discount', amount: 3, discount: 2 },
    finale: { gainArmor: 8 },
    desc: '카드 3장 드로우 (뽑은 카드 비용 -2)! 🎵 <b>피날레:</b> 방어도 +8!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n02', name: '신화: 천상의 성계 수호자 ❖', classId: 'neutral', type: 'minion', rarity: 'mythic',
    cost: 1, atk: 4, hp: 5, art: A.paladin,
    keywords: ['taunt', 'divineShield', 'reborn', 'reflect'],
    battlecry: { type: 'gain_armor', amount: 6 },
    desc: '<b>도발</b>, <b>천상의 보호막</b>, <b>환생</b>, <b class="kw-reflect">반사</b>. <b>전투의 함성:</b> 방어도 +6!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n03', name: '신화: 영원의 아제라이트 심장 ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 2, art: A.arkonite,
    effect: { type: 'excavate', armor: 10 },
    finale: { draw: 2 },
    desc: '⛏️ <b>발굴</b> 1회 & 방어도 +10! 🎵 <b>피날레:</b> 카드 2장 드로우!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n04', name: '신화: 오메가 엑소다르 설계도 ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 3, art: A.exodar,
    effect: { type: 'build_starship', name: '오메가 엑소다르 함체', atk: 7, hp: 7, keywords: ['taunt', 'lifesteal', 'windfury'], draw: 2, armor: 8 },
    desc: '🚀 내 <b>우주선</b>에 7/7 <b>도발</b>·<b>생명력 흡수</b>·<b>질풍</b> 부품 추가 · 방어도 +8 & 카드 2장 드로우!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n05', name: '신화: 시공 파괴자 크로노스 ❖', classId: 'neutral', type: 'minion', rarity: 'mythic',
    cost: 4, atk: 6, hp: 6, tribe: 'dragon', art: A.dragon,
    keywords: ['charge', 'windfury', 'divineShield', 'lifesteal', 'critical'],
    battlecry: { type: 'draw', amount: 2 },
    desc: '용족. <b>돌진</b>, <b>질풍</b>, <b>천상의 보호막</b>, <b>생명력 흡수</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 카드 2장 드로우!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n06', name: '신화: 비취 황제의 세계수 성소 ❖', classId: 'neutral', type: 'location', rarity: 'mythic',
    cost: 3, dur: 6, art: A.titanEonar,
    locEffect: { type: 'loc_world_tree', amount: 3 },
    desc: `<b>🏛️ 장소 (내구도 6):</b> ${getExactLocationDesc('loc_world_tree', 3)}`,
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n07', name: '신화: 진·엑스칼리버 오메가 ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 5, art: A.excalibur,
    keywords: ['critical'],
    effect: { type: 'equip_weapon_and_armor', name: '진·엑스칼리버 ❖', atk: 10, dur: 3, armor: 16, onAttackHeal: 6, critical: true },
    desc: '<b class="kw-crit">치명</b>. 방어도 +16 & 10/3 <b>진·엑스칼리버</b> 장착 (공격 시 생명력 +6 회복 · 치명)!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n08', name: '신화: 창세 거수 레비아탄 프라임 ❖', classId: 'neutral', type: 'minion', rarity: 'mythic',
    cost: 6, atk: 8, hp: 10, tribe: 'beast', art: A.raidLeviathan,
    keywords: ['taunt', 'lifesteal', 'reflect'],
    colossalTokens: ['tok_col_claw', 'tok_col_head'],
    battlecry: { type: 'damage_enemies_aoe', amount: 5, armor: 10 },
    desc: '야수. <b>⚡ 거수 +2</b>. <b>도발</b>, <b>생명력 흡수</b>, <b class="kw-reflect">반사</b>. <b>함성:</b> 모든 적 하수인 피해 5 & 방어도 +10!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n09', name: '신화: 종말의 성검 아스트랄 블레이드 ❖', classId: 'neutral', type: 'weapon', rarity: 'mythic',
    cost: 6, atk: 8, dur: 3, art: A.lcAstral,
    keywords: ['windfury', 'lifesteal', 'critical', 'bleed'], bleed: 4,
    onAttackArmor: 6,
    desc: '<b>질풍</b>, <b>생명력 흡수</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 4</b>. 공격할 때마다 방어도 +6!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n10', name: '신화: 은하 붕괴 초신성 ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 7, art: A.supernova,
    keywords: ['critical', 'bleed'], bleed: 4,
    effect: { type: 'aoe_all_enemies', amount: 10 },
    finale: { gainArmor: 12, draw: 2 },
    desc: '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 4</b>. 모든 적에게 피해 $10! 🎵 <b>피날레:</b> 방어도 +12 & 카드 2장 드로우!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n11', name: '신화: 불멸의 태양신 헬리오스 ❖', classId: 'neutral', type: 'minion', rarity: 'mythic',
    cost: 8, atk: 10, hp: 10, tribe: 'elemental', art: A.raidHelios,
    keywords: ['taunt', 'divineShield', 'lifesteal', 'reborn', 'critical'],
    endOfTurnDmg: 12,
    desc: '정령. <b>도발</b>, <b>천상의 보호막</b>, <b>생명력 흡수</b>, <b>환생</b>, <b class="kw-crit">치명</b>. <b>턴 종료 시:</b> 무작위 적에게 피해 12!',
    isExpansion: true, set: 'mythic100'
  },
  {
    id: 'myt_n12', name: '신화: 창세 너머의 절대자 아콘 PRIME ❖', classId: 'neutral', type: 'spell', rarity: 'mythic',
    cost: 9, art: A.archon,
    keywords: ['critical'],
    effect: { type: 'piercing_and_armor', amount: 20, armor: 20 },
    finale: { aoe: 8 },
    desc: '<b class="kw-crit">치명</b>. 적 영웅에게 <b>방어 관통 피해 $20</b> & 방어도 +20! 🎵 <b>피날레:</b> 모든 적 하수인 피해 8!',
    isExpansion: true, set: 'mythic100'
  }
];

for (const nm of NEUTRAL_MYTHICS) ALL_MYTHICS.push(nm);

export const MYTHIC_100 = Object.fromEntries(ALL_MYTHICS.map(c => [c.id, c]));
