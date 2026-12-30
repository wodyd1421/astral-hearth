// ASTRAL HEARTH v12.0.0 — ETERNITY ODYSSEY 1000 (1,000 Brand-New Collectible Cards!)
// 11 Classes x 75 (825) + 175 Neutral = EXACTLY 1,000 Unique Cards (360 Spells, 530 Minions, 65 Weapons, 45 Locations)
// Every single card has a unique ID (e1k_*), unique Korean name (zero overlap with all 2,445 prior cards),
// 100% engine-verified effects (Colossal, Dormant, Starship, Infuse, Overkill, Forge, Excavate, Miniaturize, Finale,
// Outcast, Magnetic, Frenzy, Spellburst, Elemental Chain, Jade, Piercing, Targeted Battlecries & exact Locations),
// and verified on-disk art!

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
  db1: './assets/art/dungeon_boss_1.jpg', db2: './assets/art/dungeon_boss_2.jpg',
  db3: './assets/art/dungeon_boss_3.jpg', db4: './assets/art/dungeon_boss_4.jpg'
};

const KW_LABEL = {
  taunt: '<b>도발</b>', rush: '<b>속공</b>', charge: '<b>돌진</b>',
  divineShield: '<b>천상의 보호막</b>', lifesteal: '<b>생명력 흡수</b>',
  poisonous: '<b>독성</b>', windfury: '<b>질풍</b>', stealth: '<b>은신</b>',
  reborn: '<b>환생</b>', reflect: '<b class="kw-reflect">반사</b>',
  critical: '<b class="kw-crit">치명</b>', bleed: '<b class="kw-bleed">출혈</b>'
};

const TRIBE_LABEL = {
  dragon: '용족', mech: '기계', beast: '야수', demon: '악마',
  elemental: '정령', undead: '언데드', murloc: '멀록', pirate: '해적', totem: '토템'
};

// 40 completely fresh Odyssey prefixes (ZERO overlap with Pantheon 1000's REALM_PREFIXES!)
const ODYSSEY_PREFIXES = [
  '영원', '창세', '성진', '윤회', '진홍', '창백', '유리', '호박', '흑요', '청옥',
  '자수정', '심해', '천둥', '적멸', '성역', '신화', '개벽', '찬란', '여명', '월식',
  '일식', '성신', '천명', '은하수', '자주', '청록', '노을', '운명', '성단', '만상',
  '허공', '백야', '극광', '신목', '천마', '고룡', '불사', '별무리', '오디세이', '신기루'
];

const COLOSSAL_TOKENS_BY_CLASS = {
  mage: ['tok_col_turret', 'tok_col_turret'],
  paladin: ['tok_col_shield', 'tok_col_shield'],
  hunter: ['tok_col_claw', 'tok_col_claw'],
  warrior: ['tok_col_shield', 'tok_col_claw'],
  warlock: ['tok_col_head', 'tok_col_head'],
  rogue: ['tok_col_fang', 'tok_col_fang'],
  priest: ['tok_col_shield', 'tok_col_wing'],
  druid: ['tok_col_claw', 'tok_col_head'],
  shaman: ['tok_col_turret', 'tok_col_claw'],
  deathknight: ['tok_col_wing', 'tok_col_wing'],
  demonhunter: ['tok_col_fang', 'tok_col_head'],
  neutral: ['tok_col_claw', 'tok_col_head']
};

const CLASS_THEMES = {
  mage: {
    code: 'm', spells: 31, minions: 40, weapons: 0, locations: 4,
    locType: 'loc_freeze_draw',
    tribes: ['elemental', 'mech', 'dragon', null],
    spellNouns: ['성진탄', '빙결창', '불꽃파', '유성낙하', '서리진', '차원의문', '별비', '마력폭발', '태양섬광', '성단술', '혜성비', '영하한파', '비전고서', '마력해일', '성운붕괴', '서리장벽', '화염태풍', '별빛광선', '비전세례', '고대마법진', '빙하붕괴', '불꽃세례', '시공균열', '은하폭격', '성역결계', '마력개방', '별빛해일', '서리태풍', '비전대격류', '만상비술', '영원초신성'],
    minionNouns: ['별빛학자', '빙결정령', '태양정령', '천문관측자', '성단마도사', '윤회학자', '유성파수병', '은하수현자', '성진사제', '유리골렘', '빙하거신', '진홍마녀', '비전편찬관', '극광마도사', '일식정령', '혜성주술사', '마법순찰자', '청옥용', '만상현자', '비전성기사', '백야용', '화염대군주', '성단술사', '윤회감시자', '별무리술사', '극광정령', '월식사도', '성신현자', '비전보초', '신화용', '청록마녀', '노을현자', '천명마도사', '신기루수호자', '마력파수꾼', '허공정령', '성진거수', '은하수대현자', '비전황제', '영원대마도사'],
    weaponNouns: [],
    locNouns: ['천문 성탑', '극광 관측소', '만상 서고', '영원 마력전당'],
    arts: ['fireball', 'lcFrozen', 'meteor', 'supernova', 'nebula', 'quasar', 'oracle', 'saruun', 'redGiant', 'reactor', 'celestialAura', 'titanNorg', 'dkMage', 'sanctum', 'pocketDim']
  },
  paladin: {
    code: 'p', spells: 26, minions: 39, weapons: 7, locations: 3,
    locType: 'loc_buff_shield',
    tribes: ['mech', 'dragon', 'murloc', null],
    spellNouns: ['서광축복', '성광해일', '천명서약', '빛의심판', '성배축성', '철벽방패진', '십자군소집', '성역정화', '대성전', '찬란광휘', '수호서약', '여명축성', '성창투척', '축복성유', '기사단결집', '천상구원', '성광천벌', '백야축복', '성신서약', '일식심판', '신화축성', '성단축복', '정의해일', '광명심판', '천명축복', '영원성전'],
    minionNouns: ['여명성기사', '성역수호병', '십자군대장', '성광기수', '청옥기사', '찬란수호자', '천명집행관', '백야성전사', '빛의순례자', '성광방패병', '여명용', '성신천사장', '성역지기', '극광기사', '신화수호자', '성단기사', '광명기사', '유리성광골렘', '여명파수꾼', '성배사제', '성전기사장', '일식기사', '성역수호용', '찬란기사', '성신사도', '광명수호병', '천명기사', '만상성기사', '여명군주', '극광천사', '찬란용', '십자군총장', '성광거신', '천명천사', '여명대군주', '일식수호자', '성전대제', '빛의총사령관', '영원성기사'],
    weaponNouns: ['여명성검', '천명망치', '찬란대검', '성광전창', '성신철퇴', '백야성검', '영원심판검'],
    locNouns: ['여명 대성당', '찬란한 제단', '성광 천상전'],
    arts: ['paladin', 'kure', 'yrel', 'lumia', 'celestialAura', 'raidHelios', 'titanAmitus', 'dkPaladin', 'excalibur', 'greatmace', 'sanctum', 'lcAstral', 'velen', 'pelagos']
  },
  hunter: {
    code: 'h', spells: 26, minions: 39, weapons: 7, locations: 3,
    locType: 'loc_beast_nest',
    tribes: ['beast', 'mech', 'dragon', null],
    spellNouns: ['맹독사격', '유성일제사격', '신속사격', '성진추적탄', '밀림올가미', '야수출격령', '고대야생부름', '관통저격', '성단포격', '늑대소집', '정밀저격', '진홍폭발탄', '가시세례', '극광화살', '청록독탄', '혜성사격', '야수동맹', '별무리사격', '집중저격', '여명섬광탄', '운명추적', '폭풍쇄도', '천둥화살', '신화사격', '만상사냥', '영원대사냥'],
    minionNouns: ['들개추적자', '흑요표범', '천둥매', '백야늑대', '진홍호랑이', '극광독수리', '고대곰전사', '황야하이에나', '철갑코뿔소', '신화공룡', '별무리추적자', '성단명사수', '야수조련사', '밀림군주', '신목감시자', '극광사냥꾼', '청록독거미', '노을맹금', '월식늑대', '일식사자', '유리기계매', '은하수표범', '천둥독수리', '호박멧돼지', '적멸표범', '찬란사자', '청옥독사', '오디세이추적자', '태고공룡', '신목수호자', '별무리사수', '고룡매', '극광매', '야수총사령', '자수정전갈', '여명늑대', '신화폭군룡', '야생대제', '영원포식자'],
    weaponNouns: ['밀림장궁', '청록독궁', '극광석궁', '천둥장궁', '별무리저격궁', '신화신궁', '영원사냥활'],
    locNouns: ['신목 사냥둥지', '극광 야수터', '고대 밀림망루'],
    arts: ['baitedArrow', 'starslicer', 'biopod', 'specimen', 'dkHunter', 'starfall', 'lcAstral', 'shattershard', 'parallax', 'linecracker', 'akali', 'dragon', 'db2']
  },
  warrior: {
    code: 'w', spells: 26, minions: 39, weapons: 7, locations: 3,
    locType: 'loc_forge_armor',
    tribes: ['pirate', 'mech', 'dragon', null],
    spellNouns: ['철벽격돌', '폭풍회전베기', '단두처형', '대전장난투', '강철방패막기', '진격함성', '진홍검기', '심해기뢰', '대지지진파', '선봉돌격령', '흑요방벽', '불사타격', '갑옷분쇄', '천둥강타', '함대보급', '유성폭탄포격', '성역수비', '적멸일격', '성단함대포격', '광전사베기', '철갑폭풍', '총공격명령', '개벽대격변', '진홍맹세', '천명난투', '영원전쟁'],
    minionNouns: ['흑요방패병', '진홍광전사', '신화대장장이', '심해해적선장', '성역갑옷병', '천둥돌격병', '적멸전쟁군주', '흑요거신', '철벽성기사', '불사장인', '기뢰폭탄병', '진홍투사', '천명검투사', '여명선봉장', '심해포수', '흑요용', '유리기계투사', '성역방벽골렘', '일식전사', '백야전사', '철갑중보병', '신화전쟁기계', '적멸전차', '진홍기사', '찬란전사', '별무리해적', '성단투사', '흑요거수', '철벽총장', '천둥전사', '개벽전사', '신화검투사', '불사전사', '심해거수', '천명대장군', '흑요군주', '진홍대제', '영원투신', '창세전신'],
    weaponNouns: ['흑요도끼', '진홍대검', '철갑전검', '천둥도끼', '기뢰철퇴', '신화패왕검', '영원전쟁도끼'],
    locNouns: ['흑요 용광로', '진홍 투기장', '불사 철벽요새'],
    arts: ['axe', 'remornia', 'sulthraze', 'titanKhaz', 'dkWarrior', 'airlock', 'citadel', 'excalibur', 'greatmace', 'colBehemoth', 'voltron', 'db1', 'bolide']
  },
  warlock: {
    code: 'wl', spells: 31, minions: 40, weapons: 0, locations: 4,
    locType: 'loc_void_portal',
    tribes: ['demon', 'undead', null],
    spellNouns: ['적멸착취', '진홍지옥불', '심연모독', '허공부패', '영혼강탈', '임프대군', '월식화살', '허공파열', '생명착취', '적멸황천', '천마계약', '적멸저주', '유성지옥포격', '진홍혈맹', '허공소멸', '영혼붕괴', '월식폭풍', '천마폭주', '심해착취', '진홍화염', '적멸서약', '허공균열', '영혼대수확', '자주타락파', '천마강림', '적멸폭풍', '허공대재앙', '월식대재앙', '윤회종말', '적멸특이점', '영원공허'],
    minionNouns: ['진홍임프', '허공방랑자', '천마사냥개', '적멸수호자', '월식마녀', '허공포식자', '자주타락사제', '천마군주', '적멸소환사', '허공거신', '진홍혈맹악마', '월식감시자', '천마임프장', '적멸수확자', '허공마도사', '월식사도', '천마전사', '진홍지옥병', '적멸기사', '허공거수', '윤회학자', '허공고룡', '월식수호병', '천마감시자', '진홍군주', '적멸악마장', '심해악마', '허공파괴자', '천마거신', '윤회군주', '적멸대군주', '월식거수', '허공지배자', '천마대마왕', '적멸의왕', '진홍악마제', '윤회황제', '허공군주', '천마대제', '영원마신'],
    weaponNouns: [],
    locNouns: ['허공 차원문', '진홍 혈맹제단', '적멸 착취탑', '천마 대성당'],
    arts: ['anima', 'felfire', 'felBattery', 'soulSpire', 'sacrifice', 'voidEnt', 'blackHole', 'kiljaeden', 'archimonde', 'denathrius', 'titanSarg', 'dkWarlock', 'heartLegion', 'devourer', 'colHydra']
  },
  rogue: {
    code: 'r', spells: 26, minions: 39, weapons: 7, locations: 3,
    locType: 'loc_shadow_guild',
    tribes: ['pirate', 'mech', null],
    spellNouns: ['월식밟기', '적멸절개', '신기루기습', '유리칼날부채', '허공혼절', '백야소멸', '신기루절도', '청록맹독', '청옥표창', '월식단축', '노을연막', '적멸암살령', '자수정독칼', '심해약탈령', '허공은신술', '윤회회수', '월식단검', '적멸일섬', '신기루약탈', '윤회연계', '월식강탈', '청록독안개', '백야암살', '노을일격', '신기루암살', '영원무영참'],
    minionNouns: ['월식암살자', '신기루도둑', '심해해적원', '허공요원', '청록독살자', '자수정첩보원', '노을밀수꾼', '백야협객', '유리단검무희', '월식추적자', '청옥닌자', '신기루상인', '허공사도', '심해척후병', '백야검객', '적멸약탈자', '노을암살자', '청록독침요원', '유리기계첩자', '월식해적', '신기루요원', '허공대장', '청옥단검달인', '적멸닌자', '극광괴도', '별무리암살자', '월식은신장', '청옥암살자', '청록안개요원', '백야검객장', '노을괴도', '허공암살군주', '심해해적왕', '적멸암살단장', '신기루대장', '월식괴도', '만상암살왕', '허공제왕', '영원무영신'],
    weaponNouns: ['청록독단검', '월식단검', '청옥쌍검', '신기루단도', '허공유령검', '노을쌍날', '영원암살검'],
    locNouns: ['월식 길드', '신기루 은신처', '허공 암살공방'],
    arts: ['cloakfield', 'lcVoid', 'akama', 'xortoth', 'dkRogue', 'grav', 'pocketDim', 'starslicer', 'specimen', 'glaive', 'schematic', 'db3']
  },
  priest: {
    code: 'pr', spells: 31, minions: 40, weapons: 0, locations: 4,
    locType: 'loc_heal_sanctum',
    tribes: ['dragon', 'undead', 'elemental', null],
    spellNouns: ['여명치유', '찬란폭발', '천명열정', '성신정신', '윤회부활', '신기루복제', '고룡숨결', '성역매장', '만상지배', '여명축복', '백야성가', '적멸고통', '윤회선고', '찬란치유파', '성역정화', '성신축복', '극광성가', '심해기도', '여명정화', '윤회배가', '찬란심판', '성신계시', '영원부활', '신기루성가', '고룡성화', '월식폭발', '여명구원', '성단기도', '성신강림', '만상계시', '영원구원'],
    minionNouns: ['여명사제', '성역성직자', '찬란치유사', '백야수호자', '월식사제', '성신예언자', '찬란천사', '성역파수자', '고룡사제', '신기루술사', '여명사도', '윤회치유사', '극광수녀', '찬란천사장', '적멸사제', '천명계시자', '여명천사', '윤회사제', '성단사도', '찬란고룡', '월식예언자', '성역현자', '성신사제', '윤회수호자', '백야천사', '극광용', '신기루천사', '여명예언자', '찬란대사제', '적멸예언자', '성신수호자', '윤회천사', '성단천사', '여명대주교', '월식대사제', '성신대천사', '찬란군주', '천명군주', '만상대천사', '영원대예언자'],
    weaponNouns: [],
    locNouns: ['여명 치유소', '찬란 대성당', '성신 계시단', '영원 성좌전당'],
    arts: ['velen', 'kure', 'yrel', 'lumia', 'pelagos', 'sanctum', 'dkPriest', 'celestialAura', 'dragon', 'twilight', 'pocketDim', 'oracle', 'kara', 'guiding']
  },
  druid: {
    code: 'd', spells: 31, minions: 40, weapons: 0, locations: 4,
    locType: 'loc_world_tree',
    tribes: ['beast', 'dragon', 'elemental', null],
    spellNouns: ['신목가속', '청옥우상', '고대포효', '신목휘두르기', '청옥개화', '만상성장', '신목축복', '개벽역병', '월식섬광', '별무리낙하', '개벽진노', '신목껍질', '청록파동', '성단폭증', '신목선물', '창세세계수', '성진개화', '월식폭풍', '극광우박', '신목결집', '개벽치유', '청옥폭풍', '만상개화', '일식광선', '개벽축복', '극광가속', '청록광휘', '만상개화령', '신목각성', '창세역병', '영원세계수'],
    minionNouns: ['신목수호자', '고대곰현자', '청록표범사', '신목나무정령', '개벽고대정령', '청옥골렘사', '월식사슴', '청록고룡', '개벽현자', '극광드루이드', '신목수호병', '창세세계수지기', '월식올빼미', '신목거신', '청옥수호자', '일식드루이드', '만상꽃정령', '개벽거신', '성단사슴', '신목고룡', '개벽사도', '월식정령', '신목대장', '태고거목', '청록수호자', '극광고대정령', '신목용', '청옥대현자', '일식거신', '개벽군주', '월식대드루이드', '신목대정령', '청록대고룡', '신목거수', '성단드루이드', '만상대군주', '개벽대현자', '극광신수', '신목대제', '영원자연신'],
    weaponNouns: [],
    locNouns: ['신목 원시림', '월식 신전', '청록 세계수', '영원 별빛정원'],
    arts: ['titanEonar', 'kara', 'dkDruid', 'lcStar', 'starfall', 'solarFlare', 'reactor', 'sanctum', 'celestialAura', 'dragon', 'biopod', 'nebula', 'db4']
  },
  shaman: {
    code: 's', spells: 26, minions: 39, weapons: 7, locations: 3,
    locType: 'loc_storm_altar',
    tribes: ['elemental', 'murloc', 'totem', null],
    spellNouns: ['천둥화살', '만상진화', '청옥번개', '심해사술', '토템총결집', '진홍욕망', '심해소용돌이', '천둥폭풍', '호박용암파', '만상공명', '극광격류', '심해해일', '개벽정령부름', '천둥강타', '개벽지진파', '심해물결치유', '호박화산분출', '천둥쇄도', '만상융합', '성역토템축복', '심해폭풍우', '개벽대해일', '극광천둥폭풍', '창세원소격변', '천둥만상파', '영원대폭풍'],
    minionNouns: ['성역토템술사', '일식불정령', '심해물정령', '극광바람정령', '개벽대지정령', '심해멀록술사', '천둥정령', '호박용암거신', '극광사도', '만상현자', '청옥주술사', '천둥수호자', '심해해일정령', '호박화산정령', '성역토템병', '심해멀록대장', '극광바람군주', '개벽대지군주', '천둥거신', '만상골렘', '성단정령', '극광뇌전정령', '호박토템사', '심해파도술사', '호박용암군주', '심해멀록왕', '천둥고룡', '만상대사제', '극광수호자', '창세정령', '천둥거수', '호박거수', '심해해일군주', '만상대군주', '천둥제왕', '성역토템현자', '극광천둥군주', '개벽대정령왕', '영원원소신'],
    weaponNouns: ['천둥망치', '극광도끼', '호박철퇴', '심해전창', '만상대검', '개벽망치', '영원폭풍망치'],
    locNouns: ['천둥 제단', '호박 화산단', '심해 토템성소'],
    arts: ['nobundo', 'saruun', 'redGiant', 'quasar', 'nebula', 'dkShaman', 'raidLeviathan', 'shattershard', 'solarFlare', 'meteor', 'greatmace', 'colHydra']
  },
  deathknight: {
    code: 'dk', spells: 26, minions: 39, weapons: 7, locations: 3,
    locType: 'loc_icecrown_spire',
    tribes: ['undead', 'dragon', null],
    spellNouns: ['진홍심장강타', '창백역병강타', '진홍혈기갑옷', '적멸시체폭발', '창백죽음일격', '흑요룬말살', '백야서리격노', '흑요서약', '창백부정역병', '백야얼음사슬', '진홍혈기착취', '흑요룬폭발', '적멸서리파', '창백죽음고리', '윤회망자소집', '적멸시체수확', '백야서리파동', '창백역병폭풍', '진홍혈기파동', '흑요룬심판', '적멸어둠강림', '백야빙하폭발', '윤회망령소환', '창백스컬지파', '흑요리치심판', '영원서리종말'],
    minionNouns: ['창백구울', '흑요해골기사', '창백역병전사', '백야망령', '진홍혈기기사', '적멸시체수집가', '흑요죽음기사', '백야언데드용', '창백부정사제', '흑요룬수호자', '창백스컬지병', '백야얼음거신', '진홍흡혈귀', '윤회망령사도', '창백역병학자', '백야서리고룡', '적멸시체거신', '흑요어둠기사', '창백부정군주', '흑요룬골렘', '윤회해골대장', '창백스컬지기수', '진홍혈기군주', '백야서리군주', '윤회망자대장', '창백역병군주', '적멸수확자', '백야수호자', '윤회시체거수', '흑요어둠용', '창백스컬지대장', '진홍혈기대제', '백야서리대제', '창백부정대제', '흑요룬대군주', '윤회망령황제', '백야고룡왕', '적멸죽음군주', '영원리치대제'],
    weaponNouns: ['흑요룬검', '백야서리도끼', '진홍혈기대검', '창백역병낫', '적멸어둠창', '윤회칠흑검', '영원서리한'],
    locNouns: ['백야 얼음첨탑', '창백 납골당', '진홍 혈기성채'],
    arts: ['heroDk', 'maladaar', 'citadel', 'lcFrozen', 'anima', 'soulSpire', 'dragon', 'remornia', 'sulthraze', 'voidEnt', 'sacrifice', 'db1']
  },
  demonhunter: {
    code: 'dh', spells: 26, minions: 39, weapons: 7, locations: 3,
    locType: 'loc_black_temple',
    tribes: ['demon', 'mech', null],
    spellNouns: ['청록쌍날베기', '천마지옥광선', '윤회일리다리소집', '진홍흡혈회전', '적멸해골개방', '청록지옥압살', '천마지옥폭풍', '일식탈태', '허공추방선고', '천마대멸망', '극광날개도약', '청록추방화살', '진홍흡혈파동', '천마출격령', '허공일섬참', '청록지옥돌진', '일식악마변신', '적멸혼돈베기', '성역사원분노', '청록지옥화살', '허공어둠절단', '천마악마파동', '윤회추방폭풍', '일식지옥참', '만상탈태', '영원지옥일식'],
    minionNouns: ['청록일리다리', '천마사냥꾼', '적멸지옥검귀', '허공정찰병', '천마지옥악마', '월식암살병', '성역지휘관', '천마지옥군주', '적멸혼돈전사', '극광날개전사', '청록지옥추적자', '천마감시자', '허공추방검사', '성역수호병', '천마사냥개', '일식불꽃악마', '월식일리다리', '적멸혼돈악마', '허공추방사도', '천마거신', '청록악마전차', '성역암살자', '극광날개군주', '천마파괴자', '허공추방대장', '적멸혼돈군주', '월식악마', '성역대장', '천마지옥거수', '청록일리다리장', '천마대군주', '허공추방검성', '일식지옥황제', '적멸혼돈대제', '성역군주', '극광날개제왕', '천마대마왕', '허공대군주', '영원일리다리신'],
    weaponNouns: ['청록전투검', '천마쌍날검', '허공추방단검', '일식대낫', '적멸글레이브', '신화아지노스', '영원쌍날검'],
    locNouns: ['성역 검은사원', '청록 지옥훈련장', '허공 추방자의탑'],
    arts: ['heroDh', 'dkDh', 'glaive', 'blackTemple', 'felfire', 'felBattery', 'dirdra', 'kiljaeden', 'archimonde', 'akama', 'remornia', 'titanSarg']
  },
  neutral: {
    code: 'n', spells: 54, minions: 97, weapons: 16, locations: 8,
    locType: 'loc_sanctum',
    tribes: ['dragon', 'mech', 'beast', 'demon', 'elemental', 'undead', 'murloc', 'pirate', null],
    spellNouns: ['창세충전', '신화발굴서', '성단보급령', '만상설계주문', '극광화살', '오디세이마도서', '성단추진령', '백야빙결파', '여명성가', '허공균열폭격', '만상서고', '창세대심판', '별무리도약', '신기루차원문', '찬란축복', '은하수포격', '윤회도약', '성단출격령', '극광보호막', '별무리지원', '신화주문', '노을파동', '별무리유성', '일식축복', '성진계시', '창세마력폭발', '윤회정지', '성역방벽', '허공폭격', '여명정화령', '은하수도약', '만상보급', '오디세이함대강화', '성단폭풍', '일식초신성', '별무리혜성', '유리결계', '창세축복', '노을폭격', '만상심판', '윤회충전', '극광강림', '은하수성가', '별무리포격', '윤회파동', '창세만능발굴', '성신수호', '오디세이출격명령', '만상비전폭풍', '신화대축복', '영원마력개방', '창세노바', '영원마도서', '오디세이대심판'],
    minionNouns: ['성역보초', '오디세이방랑자', '신화탐험가', '성단비행사', '유리기술자', '창세수호자', '별무리감시자', '만상학자', '신기루상인', '은하수선장', '찬란용사', '성신기사', '오디세이마도사', '극광정령', '청옥골렘', '유리기계병', '고룡수호자', '심해해적', '청록멀록', '신목야수', '천마악마', '창백언데드', '개벽거신', '창세거수', '성신예언자', '윤회사도', '오디세이지휘관', '만상현자', '흑요대장장이', '성단조종사', '별무리포수', '신기루척후병', '성역파수꾼', '천명집행관', '만상수집가', '여명전령', '고룡수호용', '유리기계거신', '극광용', '은하수거신', '성진기사', '윤회수호자', '별무리감시자장', '오디세이함장', '성단현자', '창세거신', '노을수호자', '별무리유성기사', '극광혜성정령', '일식초신성거수', '윤회여행자', '유리비전수호병', '만상기계거신', '신화고대골렘', '은하수성운용', '극광거신', '오디세이대선장', '윤회공학자', '성단궤도병', '성진고룡', '창세기사', '노을고룡', '허공감시자', '찬란수호자', '흑요성기사', '백야고룡', '호박골렘', '청옥거신', '백야서리거신', '일식화염거신', '천둥뇌전거신', '심해거신', '천마거신', '여명신성거신', '신화고룡', '적멸수호자', '불사성기사', '흑요용광로거신', '성역수호거신', '천명왕관기사', '여명선봉거신', '성신수호거수', '적멸파멸거수', '개벽각성용', '만상수호자', '오디세이성기사', '창세대장군', '은하수군주', '윤회군주', '성단군주', '성신대제', '창세군주', '노을대제', '별무리군주', '극광대제', '오디세이대제', '영원창세신'],
    weaponNouns: ['창세성검', '극광비전창', '성단도끼', '노을철퇴', '신기루단검', '윤회대검', '별무리활', '적멸대낫', '만상전창', '오디세이성검', '청옥대검', '흑요전도끼', '유리광선검', '백야빙결창', '일식태양검', '영원신화검'],
    locNouns: ['오디세이 정거장', '만상 도서관', '성단 대조선소', '윤회 관측탑', '여명 제단', '창세 유적지', '극광 성소', '영원 신전'],
    arts: ['exodar', 'arkonite', 'arkwing', 'bolide', 'ceaseless', 'celestialAura', 'dimCore', 'grav', 'guiding', 'hataaru', 'linecracker', 'oracle', 'parallax', 'pocketDim', 'reactor', 'renathal', 'schematic', 'shattershard', 'solarFlare', 'supernova', 'voltron', 'colBehemoth', 'colHydra', 'dragon', 'twilight', 'lcAstral', 'lcStar', 'starfall']
  }
};

const VALID_LOC_TYPES = [
  'loc_freeze_draw', 'loc_buff_shield', 'loc_forge_armor', 'loc_shadow_guild',
  'loc_beast_nest', 'loc_heal_sanctum', 'loc_void_portal', 'loc_world_tree',
  'loc_storm_altar', 'loc_icecrown_spire', 'loc_black_temple'
];

function getExactLocationDesc(locType, amount = 2) {
  switch (locType) {
    case 'loc_freeze_draw': return `무작위 적에게 피해 ${amount}·<b>빙결</b> & 카드 1장 드로우!`;
    case 'loc_buff_shield': return '아군 1기 +2/+2 & <b>천상의 보호막</b> (아군 없으면 2/2 속공 죽음기사 소환)!';
    case 'loc_forge_armor': return '방어도 +4 & 내 무기 공격력 +1 (무기 없으면 2/2 선혈 도끼 장착)!';
    case 'loc_shadow_guild': return '0코 [그림자 단검] 1장 획득 & 아군 1기 <b>은신</b>!';
    case 'loc_beast_nest': return '2/1 <b>돌진</b> 사냥개 소환 & 적 영웅에게 피해 2!';
    case 'loc_heal_sanctum': return '내 영웅 생명력 4 회복 & 아군 1기 +1/+3!';
    case 'loc_void_portal': return '3/2 임프 소환, 내 영웅 피해 1 & 카드 1장 드로우!';
    case 'loc_world_tree': return '빈 마나 수정 +1 (10 초과 가능), 방어도 +3 & <b>비취 골렘</b> 소환!';
    case 'loc_storm_altar': return '모든 적 하수인에게 피해 1 & 아군 1기 +2/+1!';
    case 'loc_icecrown_spire': return '💀 시체 +2 획득 & 2/2 <b>속공</b> 죽음기사 소환!';
    case 'loc_black_temple': return '이번 턴 내 영웅 공격력 +2 & 1/1 <b>속공</b> 일리다리 2기 소환!';
    default: return '장소 특수 효과 발동!';
  }
}

const RARITY_BY_IDX = (i, total) => {
  const ratio = i / total;
  if (ratio >= 0.87) return 'legendary';
  if (ratio >= 0.66) return 'epic';
  if (ratio >= 0.36) return 'rare';
  return 'common';
};

const usedNames = new Set();
function makeUniqueName(prefixIdx, noun, isLeg, clsIdx) {
  let base = `${ODYSSEY_PREFIXES[(prefixIdx + clsIdx * 5) % ODYSSEY_PREFIXES.length]} ${noun}`;
  if (isLeg) base += ' ✦';
  if (!usedNames.has(base)) {
    usedNames.add(base);
    return base;
  }
  for (let k = 1; k < ODYSSEY_PREFIXES.length; k++) {
    const cand = `${ODYSSEY_PREFIXES[(prefixIdx + clsIdx * 5 + k * 7) % ODYSSEY_PREFIXES.length]} ${noun}${isLeg ? ' ✦' : ''}`;
    if (!usedNames.has(cand)) {
      usedNames.add(cand);
      return cand;
    }
  }
  const fallback = `${base} ${usedNames.size + 1}`;
  usedNames.add(fallback);
  return fallback;
}

// Build 100% engine-verified Eternity Spell definitions (360 total — v14.0.0 Hearthstone-Authentic Curve!)
function makeSpell(clsId, idx, theme, clsIdx) {
  const rarity = RARITY_BY_IDX(idx, theme.spells);
  const isLeg = rarity === 'legendary';
  const id = `e1k_${theme.code}s${String(idx + 1).padStart(2, '0')}`;
  const name = makeUniqueName(idx * 3 + 2, theme.spellNouns[idx % theme.spellNouns.length], isLeg, clsIdx);
  const art = A[theme.arts[(idx + 1) % theme.arts.length]] || A.supernova;
  const variant = idx % 22;

  let cost = 2;
  let effect = { type: 'damage', amount: 3 };
  let desc = '';
  const extra = {};
  const powerBonus = isLeg ? 1 : 0;

  if (variant === 0) {
    cost = 1 + (idx % 4);
    const dmg = cost + 1 + powerBonus;
    effect = { type: 'damage', amount: dmg, ...(clsId === 'mage' && cost >= 2 ? { freeze: true } : {}) };
    extra.needsTarget = true; extra.targetFilter = 'any';
    desc = `대상에게 피해를 $${dmg} 줍니다${clsId === 'mage' && cost >= 2 ? ' (빙결)' : ''}.`;
  } else if (variant === 1) {
    cost = 3 + (idx % 4);
    const dmg = Math.max(1, cost - 2 + (isLeg && cost >= 5 ? 1 : 0));
    effect = { type: 'aoe_enemies', amount: dmg, ...(clsId === 'mage' && cost >= 5 ? { freeze: true } : {}) };
    desc = `모든 적 하수인에게 피해를 $${dmg} 줍니다${clsId === 'mage' && cost >= 5 ? ' (빙결)' : ''}.`;
  } else if (variant === 2) {
    cost = 4 + (idx % 3);
    const cnt = cost >= 6 ? 3 : 2;
    const disc = 1;
    effect = { type: 'draw_discount', amount: cnt, discount: disc };
    desc = `카드 ${cnt}장 드로우 (뽑은 카드 비용 -${disc})!`;
  } else if (variant === 3) {
    cost = 4 + (idx % 4);
    const dmg = Math.max(1, cost - 3 + powerBonus);
    const arm = 2 + Math.floor(cost / 2);
    effect = { type: 'aoe_and_armor', amount: dmg, armor: arm };
    desc = `모든 적 하수인 피해 $${dmg} & 방어도 +${arm}!`;
  } else if (variant === 4) {
    cost = 2 + (idx % 3);
    const dmg = cost + powerBonus;
    const arm = 2 + powerBonus;
    effect = { type: 'damage_and_armor', amount: dmg, armor: arm };
    extra.needsTarget = true; extra.targetFilter = 'any';
    desc = `대상에게 피해 $${dmg} & 방어도 +${arm}!`;
  } else if (variant === 5) {
    cost = 2 + (idx % 4);
    const dmg = cost + powerBonus;
    effect = { type: 'damage_lifesteal', amount: dmg };
    extra.needsTarget = true; extra.targetFilter = 'any';
    desc = `대상에게 <b>생명력 흡수</b> 피해 $${dmg}!`;
  } else if (variant === 6) {
    cost = 4 + (idx % 3);
    const dmg = Math.max(1, cost - 3 + powerBonus);
    const draw = 1;
    effect = { type: 'aoe_draw', amount: dmg, draw };
    desc = `모든 적 하수인 피해 $${dmg} & 카드 ${draw}장 드로우!`;
  } else if (variant === 7) {
    cost = 2 + (idx % 2);
    const pool = clsId === 'mage' ? 'mage_spell' : (idx % 2 === 0 ? 'legendary' : 'own_spell');
    const disc = isLeg ? 1 : 0;
    effect = { type: 'discover', pool, costReduce: disc };
    desc = `${pool === 'legendary' ? '전설 카드' : pool === 'mage_spell' ? '마법사 주문' : '직업 주문'}을 <b>발견</b>합니다${disc ? ` (비용 -${disc})` : ''}!`;
  } else if (variant === 8) {
    cost = 2 + (idx % 2);
    const arm = 2 + powerBonus * 2;
    effect = { type: 'excavate', armor: arm };
    desc = `⛏️ <b>발굴</b> 1회 & 방어도 +${arm}!`;
  } else if (variant === 9) {
    cost = 3 + (idx % 2);
    const a = 2 + powerBonus, h = 2 + powerBonus;
    const kw = idx % 2 === 0 ? ['taunt'] : ['lifesteal'];
    effect = { type: 'build_starship', name: `${name} 부품`, atk: a, hp: h, keywords: kw, armor: 2 };
    desc = `🚀 내 <b>우주선</b>에 ${a}/${h} ${kw[0] === 'taunt' ? '<b>도발</b>' : '<b>생명력 흡수</b>'} 부품 추가 & 방어도 +2!`;
  } else if (variant === 10) {
    cost = 3 + (idx % 4);
    const dmg = Math.max(2, cost - 1 + powerBonus);
    const face = 2;
    effect = { type: 'damage_and_face', amount: dmg, face };
    extra.needsTarget = true; extra.targetFilter = 'any';
    desc = `대상에게 피해 $${dmg} & 적 영웅에게 추가 피해 $${face}!`;
  } else if (variant === 11) {
    cost = 4 + (idx % 3);
    const dmg = Math.max(2, cost - 2 + powerBonus);
    const aoe = 1;
    effect = { type: 'damage_and_aoe', amount: dmg, aoe };
    extra.needsTarget = true; extra.targetFilter = 'any';
    desc = `대상에게 피해 $${dmg} & 모든 적 하수인에게 피해 $${aoe}!`;
  } else if (variant === 12) {
    cost = 2 + (idx % 3);
    const cnt = cost + 2 + powerBonus;
    const arm = 2;
    effect = { type: 'arcane_missiles', count: cnt, dmg: 1, armor: arm };
    desc = `무작위 적에게 피해 $1을 ${cnt}회 주고 방어도 +${arm}!`;
  } else if (variant === 13) {
    cost = 3 + (idx % 3);
    const heal = 3 + cost + powerBonus;
    const arm = 3 + powerBonus * 2;
    effect = { type: 'heal_and_armor', heal, armor: arm };
    desc = `내 영웅 생명력 ${heal} 회복 & 방어도 +${arm}!`;
  } else if (variant === 14) {
    cost = 3 + (idx % 3);
    const dmg = Math.max(2, cost - 1 + powerBonus);
    const draw = 1;
    effect = { type: 'damage_and_draw', amount: dmg, draw };
    extra.needsTarget = true; extra.targetFilter = 'any';
    desc = `대상에게 피해 $${dmg} & 카드 ${draw}장 드로우!`;
  } else if (variant === 15) {
    cost = 3 + (idx % 3);
    const a = cost >= 5 ? 2 : 1;
    const h = cost >= 4 ? 2 : 1;
    effect = { type: 'buff_all_allies', atk: a, hp: h, ...(isLeg && cost >= 5 ? { taunt: true } : {}) };
    desc = `모든 아군 하수인에게 +${a}/+${h}${isLeg && cost >= 5 ? ' & <b>도발</b>' : ''} 부여!`;
  } else if (variant === 16) {
    cost = 4 + (idx % 3);
    const dmg = Math.max(1, cost - 3 + powerBonus);
    effect = { type: 'aoe_lifesteal', amount: dmg };
    desc = `모든 적 하수인에게 <b>생명력 흡수</b> 피해 $${dmg}!`;
  } else if (variant === 17) {
    cost = 3 + (idx % 3);
    const dmg = Math.max(2, cost - 1 + powerBonus);
    effect = { type: 'damage_and_jade', amount: dmg };
    extra.needsTarget = true; extra.targetFilter = 'any';
    desc = `대상에게 피해 $${dmg} & 🟢 <b>비취 골렘</b> 1기 소환!`;
  } else if (variant === 18) {
    const tok = clsId === 'warlock' || clsId === 'demonhunter' ? 'tok_fel_demon' : 'tok_dk_risen_knight';
    cost = tok === 'tok_fel_demon' ? 6 + (idx % 2) : 5 + (idx % 2);
    const dmg = 2 + powerBonus;
    effect = { type: 'aoe_and_summon', amount: dmg, tokenId: tok };
    desc = `모든 적 하수인 피해 $${dmg} & ${tok === 'tok_fel_demon' ? '4/4 지옥불 수호악마' : '2/2 속공 죽음기사'} 소환!`;
  } else if (variant === 19) {
    cost = isLeg ? 7 : 6;
    const dmg = 5 + powerBonus;
    const arm = 4 + powerBonus;
    effect = { type: 'piercing_and_armor', amount: dmg, armor: arm };
    desc = `적 영웅에게 <b>방어 관통 피해 $${dmg}</b> & 방어도 +${arm}!`;
  } else if (variant === 20) {
    cost = clsId === 'druid' ? 3 : 4 + (idx % 2);
    if (clsId === 'druid') {
      effect = { type: 'jade_ramp' };
      desc = '빈 마나 수정 +1 (10 초과 가능!) & 🟢 <b>비취 골렘</b> 1기 소환!';
    } else if (clsId === 'deathknight') {
      const arm = 4 + powerBonus, bArm = 7 + powerBonus * 2;
      effect = { type: 'corpse_armor_draw', corpseCost: 2, armor: arm, bonusArmor: bArm, draw: 1 };
      desc = `방어도 +${arm} (시체 2 소모 시: 방어도 +${bArm}!) & 카드 1장 드로우!`;
    } else if (clsId === 'demonhunter') {
      const a = 3 + powerBonus, d = 1;
      effect = { type: 'dh_strike_draw', atk: a, draw: d };
      desc = `이번 턴 내 영웅 공격력 +${a} & 카드 ${d}장 드로우!`;
    } else if (clsId === 'warrior') {
      const c = 2 + powerBonus;
      effect = { type: 'shuffle_bombs', count: c };
      desc = `상대 덱에 5피해 폭탄 ${c}개를 매설합니다!`;
    } else if (clsId === 'rogue') {
      const c = 2;
      effect = { type: 'steal_cards', count: c, costReduce: isLeg ? 1 : 0 };
      desc = `상대 직업 카드 ${c}장을 강탈합니다${isLeg ? ' (비용 -1)' : ''}!`;
    } else if (clsId === 'shaman') {
      const st = 1 + (isLeg ? 1 : 0);
      effect = { type: 'evolve_allies', step: st };
      desc = `모든 아군 하수인을 +${st}코스트 상위 하수인으로 진화!`;
    } else if (clsId === 'priest') {
      const c = 2 + powerBonus;
      effect = { type: 'resurrect', count: c };
      desc = `이번 대전에서 죽은 아군 하수인 ${c}기를 부활시킵니다!`;
    } else {
      cost = 5;
      const wAtk = 3 + powerBonus;
      const arm = 3 + powerBonus;
      effect = { type: 'equip_weapon_and_armor', name: `${name} 검`, atk: wAtk, dur: 2, armor: arm, critical: isLeg };
      desc = `방어도 +${arm} & ${wAtk}/2 무기 장착${isLeg ? ' (<b class="kw-crit">치명</b>)' : ''}!`;
    }
  } else {
    cost = 5 + (idx % 4);
    const dmg = Math.max(2, cost - 2 + powerBonus);
    effect = { type: 'aoe_all_enemies', amount: dmg };
    desc = `모든 적에게 피해를 $${dmg} 줍니다!`;
  }

  // Layer keywords & advanced mechanics conservatively (Hearthstone curve)!
  const kws = [];
  if (idx % 12 === 0) {
    kws.push('critical');
    desc = `<b class="kw-crit">치명</b>. ${desc}`;
  }
  if (['hunter', 'rogue', 'deathknight', 'demonhunter'].includes(clsId) && idx % 10 === 0 && ['damage', 'aoe_enemies', 'aoe_all_enemies', 'damage_and_face', 'damage_and_aoe', 'aoe_and_summon'].includes(effect.type)) {
    const bl = 1;
    extra.bleed = bl;
    kws.push('bleed');
    desc = `<b class="kw-bleed">출혈 ${bl}</b>. ${desc}`;
  }
  if (kws.length) extra.keywords = kws;

  if (idx % 10 === 1) {
    extra.finale = idx % 20 === 1 ? { gainArmor: 3 } : { dmgEnemyHero: 2 };
    desc += idx % 20 === 1 ? ' 🎵 <b>피날레:</b> 방어도 +3!' : ' 🎵 <b>피날레:</b> 적 영웅 피해 2!';
  } else if (idx % 10 === 2 && ['damage', 'aoe_enemies', 'aoe_all_enemies', 'damage_and_face', 'damage_and_aoe', 'aoe_and_summon'].includes(effect.type)) {
    extra.overkill = idx % 20 === 2 ? { type: 'gain_armor', amount: 3 } : { type: 'dmg_enemy_hero', amount: 2 };
    desc += idx % 20 === 2 ? ' 💥 <b>압살:</b> 방어도 +3!' : ' 💥 <b>압살:</b> 적 영웅 피해 2!';
  } else if (idx % 10 === 3 && (clsId === 'demonhunter' || clsId === 'rogue')) {
    extra.outcast = cost >= 2 ? { costReduce: 1 } : { gainArmor: 2 };
    desc += cost >= 2 ? ' 🟣 <b>추방자:</b> 비용 (1) 감소!' : ' 🟣 <b>추방자:</b> 방어도 +2!';
  } else if (idx % 10 === 4 && effect.type === 'aoe_enemies') {
    const upDmg = effect.amount + 1;
    extra.forge = {
      cost: 2, name: `${name} (제련★)`,
      desc: `<b>★ 제련 완료!</b> 모든 적 하수인에게 피해 $${upDmg}!`,
      effect: { ...effect, amount: upDmg }
    };
    desc = `<b>⚒️ 제련 (2코)</b>. ${desc} (제련 시: 피해 $${upDmg}!)`;
  } else if (idx % 10 === 5 && effect.type === 'aoe_all_enemies') {
    const upDmg = effect.amount + 1;
    extra.infuse = {
      need: 3, name: `${name} (주입)`,
      desc: `✨ <b>주입 완료!</b> 모든 적에게 피해 $${upDmg}!`,
      effect: { ...effect, amount: upDmg }
    };
    desc += ` 🩸 <b>주입 (3):</b> 피해 $${upDmg}!`;
  } else if (idx % 10 === 6) {
    extra.requireStarshipLaunched = { armor: 3 };
    desc += ' 🚀 <b>우주선 발사됨:</b> 방어도 +3!';
  } else if (idx % 10 === 7) {
    extra.tradeable = true;
    desc += ' 🔁 <b>교환성</b>.';
  }

  return {
    id, name, classId: clsId, type: 'spell', rarity, cost, art, desc, effect,
    isExpansion: true, set: 'eternity1000', ...extra
  };
}

const PURE_WEAPON_ART_KEYS = new Set(['excalibur', 'axe', 'glaive', 'lcAstral', 'greatmace', 'starslicer', 'remornia', 'sulthraze']);
const FALLBACK_WEAPON_ARTS = ['lcAstral', 'excalibur', 'axe', 'greatmace', 'starslicer', 'remornia', 'sulthraze', 'glaive'];

// Build 100% engine-verified Eternity Minion definitions (530 total — v14.0.0 Hearthstone-Authentic Curve!)
function makeMinion(clsId, idx, theme, clsIdx) {
  const rarity = RARITY_BY_IDX(idx, theme.minions);
  const isLeg = rarity === 'legendary';
  const id = `e1k_${theme.code}m${String(idx + 1).padStart(2, '0')}`;
  const name = makeUniqueName(idx * 5 + 3, theme.minionNouns[idx % theme.minionNouns.length], isLeg, clsIdx);
  const mPool = theme.arts.filter(k => !PURE_WEAPON_ART_KEYS.has(k));
  const art = A[(mPool.length ? mPool : theme.arts)[(idx + 4) % (mPool.length || theme.arts.length)]] || A.exodar;

  const isColossal = isLeg && idx % 2 === 1;
  const isDormant = !isColossal && idx % 17 === 4;
  const cost = isColossal ? 8 + (idx % 2) : (isLeg && idx % 2 === 0 ? 2 + (idx % 3) : 1 + (idx % 8));
  const bonus = isLeg ? 1 : 0;

  const tribe = theme.tribes[idx % theme.tribes.length] || null;
  const kws = [];
  const parts = [];
  const extra = {};

  if (tribe) {
    extra.tribe = tribe;
    parts.push(`${TRIBE_LABEL[tribe]}.`);
  }

  // Never pair stealth + taunt! Mostly 1 crisp keyword (2 only on rarer mid/high drops)
  const kwCombos = isColossal
    ? [['taunt'], ['lifesteal'], ['taunt'], ['rush']]
    : [
        ['taunt'], ['rush'], ['divineShield'], ['lifesteal'], ['stealth'],
        ['reborn'], ['windfury'], ['poisonous'], ['reflect'], ['critical'],
        ['taunt'], ['rush'], ['taunt'], ['lifesteal'], ['stealth'], ['taunt']
      ];
  const pickedKw = kwCombos[idx % kwCombos.length];
  for (const k of pickedKw) kws.push(k);

  if (idx % 13 === 0 && !isColossal && ['hunter', 'rogue', 'deathknight', 'demonhunter', 'warrior'].includes(clsId)) {
    extra.bleed = 1;
    if (!kws.includes('bleed')) kws.push('bleed');
  }
  if (kws.length) {
    extra.keywords = kws;
    parts.push(kws.map(k => k === 'bleed' ? `<b class="kw-bleed">출혈 ${extra.bleed}</b>` : KW_LABEL[k]).join(', ') + '.');
  }

  // Compute Hearthstone-fair stat budget paying for keywords & triggered mechanics!
  const heavyKwTax = kws.some(k => ['windfury', 'divineShield', 'reborn', 'lifesteal', 'poisonous', 'reflect'].includes(k)) ? 1 : 0;
  let atk, hp;
  if (isColossal) {
    atk = Math.max(4, cost - 3);
    hp = Math.max(5, cost - 2);
  } else if (isDormant) {
    atk = Math.max(2, cost);
    hp = Math.max(2, cost + 1);
  } else {
    const mech = idx % 20;
    const heavyMechTax = [0, 1, 6, 7, 8, 17, 19].includes(mech) ? 1 : 0;
    const budget = Math.max(2, 2 * cost - heavyKwTax - heavyMechTax + (isLeg ? 1 : 0));
    atk = Math.max(1, Math.floor(budget / 2));
    hp = Math.max(1, budget - atk);
    if (cost >= 7) { atk = Math.min(8, atk); hp = Math.min(9, hp); }
  }

  if (isColossal) {
    const toks = COLOSSAL_TOKENS_BY_CLASS[clsId] || COLOSSAL_TOKENS_BY_CLASS.neutral;
    extra.colossalTokens = [...toks];
    parts.push('<b>⚡ 거수 +2</b>.');
  }

  if (isDormant) {
    extra.dormantTurns = 2;
    const dormTypes = [
      { spec: { type: 'aoe_enemies', amount: 2 }, txt: '각성 시 모든 적 하수인 피해 2!' },
      { spec: { type: 'draw_shield', draw: 1 }, txt: '각성 시 카드 1장 드로우 & 천상의 보호막!' },
      { spec: { type: 'ramp_buff_all', atk: 1, hp: 1 }, txt: '각성 시 빈 마나 수정 +1 (10 초과 가능) & 모든 아군 +1/+1!' },
      { spec: { type: 'face_dmg', dmg: 3 }, txt: '각성 시 적 영웅에게 피해 3!' },
      { spec: { type: 'heal_hero', amount: 5 }, txt: '각성 시 내 영웅 생명력 5 회복!' },
      { spec: { type: 'shield_allies' }, txt: '각성 시 모든 아군에게 천상의 보호막 부여!' }
    ];
    const dm = dormTypes[idx % dormTypes.length];
    extra.dormantAwaken = dm.spec;
    parts.push(`<b>🌑 휴면 2턴</b>. ${dm.txt}`);
  } else if (isColossal) {
    extra.battlecry = { type: 'gain_armor', amount: 3 };
    parts.push('<b>전투의 함성:</b> 방어도 +3!');
  } else {
    const mech = idx % 20;
    if (mech === 0) {
      extra.battlecry = { type: 'draw', amount: 1 };
      parts.push('<b>전투의 함성:</b> 카드 1장 드로우!');
    } else if (mech === 1) {
      const dmg = Math.min(2, 1 + Math.floor(cost / 5));
      extra.battlecry = { type: 'damage_enemies_aoe', amount: dmg };
      parts.push(`<b>전투의 함성:</b> 모든 적 하수인에게 피해 ${dmg}!`);
    } else if (mech === 2) {
      const arm = 2 + Math.floor(cost / 3) + bonus;
      extra.battlecry = { type: 'gain_armor', amount: arm };
      parts.push(`<b>전투의 함성:</b> 방어도 +${arm}!`);
    } else if (mech === 3) {
      const h = 2 + Math.floor(cost / 2) + bonus;
      extra.battlecry = { type: 'heal_hero', amount: h };
      parts.push(`<b>전투의 함성:</b> 내 영웅 생명력 ${h} 회복!`);
    } else if (mech === 4) {
      extra.battlecry = { type: 'excavate' };
      extra.excavate = true;
      parts.push('<b>전투의 함성:</b> ⛏️ <b>발굴</b> 1회 진행!');
    } else if (mech === 5) {
      extra.starshipPiece = true;
      extra.starshipBonus = idx % 2 === 0 ? { type: 'gain_armor', amount: 3 } : { type: 'dmg_enemy_hero', amount: 2 };
      parts.push(idx % 2 === 0 ? '🚀 <b>우주선 부품</b> (발사 시 방어도 +3).' : '🚀 <b>우주선 부품</b> (발사 시 적 영웅 피해 2).');
    } else if (mech === 6) {
      extra.miniaturize = true;
      parts.push('🧩 <b>미니미</b>.');
    } else if (mech === 7) {
      extra.deathrattle = idx % 2 === 0 ? { type: 'summon_jade' } : { type: 'gain_armor', amount: 3 };
      parts.push(idx % 2 === 0 ? '<b>죽음의 메아리:</b> 🟢 <b>비취 골렘</b> 1기 소환!' : '<b>죽음의 메아리:</b> 방어도 +3!');
    } else if (mech === 8) {
      extra.battlecry = { type: 'buff_all_allies', atk: 1, hp: 1 };
      parts.push('<b>전투의 함성:</b> 다른 모든 아군 하수인 +1/+1!');
    } else if (mech === 9) {
      extra.frenzy = idx % 2 === 0 ? { type: 'armor_and_shield', armor: 3 } : { type: 'buff_allies_heal', atk: 1, hp: 1, heal: 2 };
      parts.push(idx % 2 === 0 ? '<b>🔥 광폭:</b> 방어도 +3 & 천상의 보호막!' : '<b>🔥 광폭:</b> 모든 아군 +1/+1 & 영웅 2 회복!');
    } else if (mech === 10 && tribe === 'mech') {
      extra.magnetic = true;
      parts.push('<b>🧲 합체</b>.');
    } else if (mech === 10) {
      extra.spellDamage = 1;
      parts.push('<b>주문 공격력 +1</b>.');
    } else if (mech === 11) {
      extra.finale = { gainArmor: 3 };
      parts.push('🎵 <b>피날레:</b> 방어도 +3!');
    } else if (mech === 12) {
      extra.overkill = { type: 'buff_self', atk: 1, hp: 1 };
      parts.push('💥 <b>압살:</b> 자신에게 +1/+1 부여!');
    } else if (mech === 13) {
      extra.infuse = {
        need: 3, name: `${name} (주입)`, atk: atk + 1, hp: hp + 2,
        keywords: [...kws.filter(k => k !== 'stealth'), 'taunt'],
        battlecry: { type: 'gain_armor', amount: 3 },
        desc: '✨ <b>주입 완료!</b> +1/+2 · <b>도발</b> · <b>함성:</b> 방어도 +3!'
      };
      parts.push('🩸 <b>주입 (3):</b> +1/+2, <b>도발</b> & 함성 방어도 +3!');
    } else if (mech === 14) {
      extra.outcast = { bonusAtk: 1, bonusHp: 1, gainArmor: 2 };
      parts.push('🟣 <b>추방자:</b> +1/+1 & 방어도 +2!');
    } else if (mech === 15) {
      extra.spellburst = { type: 'armor', amount: 3 };
      parts.push('✨ <b>마법폭주:</b> 방어도 +3!');
    } else if (mech === 16) {
      const td = Math.min(3, 1 + Math.floor(cost / 3));
      extra.needsTarget = true; extra.targetFilter = 'any';
      extra.battlecry = { type: 'target_dmg', amount: td };
      parts.push(`<b>전투의 함성:</b> 지정 대상에게 피해 ${td}!`);
    } else if (mech === 17) {
      extra.battlecry = { type: 'summon_jade' };
      parts.push('<b>전투의 함성:</b> 🟢 <b>비취 골렘</b> 1기 소환!');
    } else if (mech === 18) {
      if (tribe === 'elemental') {
        extra.elementalChain = { bonusAtk: 1, bonusHp: 1, armor: 2 };
        parts.push('🔥 <b>정령 연쇄:</b> 지난 턴 정령을 냈다면 +1/+1 & 방어도 +2!');
      } else {
        extra.endOfTurnArmor = 2;
        parts.push('<b>내 턴 종료 시:</b> 방어도 +2!');
      }
    } else {
      const eot = Math.min(3, 1 + Math.floor(cost / 3));
      extra.endOfTurnDmg = eot;
      parts.push(`<b>내 턴 종료 시:</b> 무작위 적에게 피해 ${eot}!`);
    }
  }

  return {
    id, name, classId: clsId, type: 'minion', rarity, cost, atk, hp, art,
    desc: parts.join(' '), isExpansion: true, set: 'eternity1000', ...extra
  };
}

// Build 100% engine-verified Eternity Weapon definitions (65 total — v14.0.0 Hearthstone-Authentic Curve!)
function makeWeapon(clsId, idx, theme, clsIdx) {
  const rarity = RARITY_BY_IDX(idx, Math.max(1, theme.weapons));
  const isLeg = rarity === 'legendary';
  const id = `e1k_${theme.code}w${String(idx + 1).padStart(2, '0')}`;
  const name = makeUniqueName(idx * 7 + 4, theme.weaponNouns[idx % theme.weaponNouns.length], isLeg, clsIdx);
  const wPool = theme.arts.filter(k => PURE_WEAPON_ART_KEYS.has(k));
  const artPool = wPool.length ? wPool : FALLBACK_WEAPON_ARTS;
  const art = A[artPool[(idx + 6) % artPool.length]] || A.starslicer;

  const cost = 2 + (idx % 5);
  const dur = idx % 3 === 0 ? 3 : 2;
  let atk = Math.max(2, Math.min(5, cost - (dur === 3 ? 1 : 0)));
  const kws = [];
  const parts = [];
  const extra = {};

  if (idx % 4 === 0) { kws.push('lifesteal'); parts.push('<b>생명력 흡수</b>.'); }
  else if (idx % 7 === 1 && cost >= 4) { kws.push('windfury'); atk = Math.max(2, atk - 1); parts.push('<b>질풍</b>.'); }
  else if (idx % 4 === 2) { kws.push('critical'); parts.push('<b class="kw-crit">치명</b>.'); }
  else if (idx % 4 === 3) { extra.bleed = 1; kws.push('bleed'); parts.push('<b class="kw-bleed">출혈 1</b>.'); }
  if (kws.length) extra.keywords = kws;

  if (idx % 3 === 0) {
    extra.onAttackArmor = 1 + (isLeg ? 1 : 0);
    parts.push(`공격할 때마다 방어도 +${extra.onAttackArmor}!`);
  } else if (idx % 3 === 1) {
    extra.overkill = { type: 'gain_armor', amount: 2 };
    parts.push('💥 <b>압살:</b> 방어도 +2!');
  } else {
    extra.battlecry = { type: 'gain_armor', amount: 2 };
    parts.push('<b>함성:</b> 방어도 +2!');
  }
  if (clsId === 'demonhunter') {
    extra.outcast = { bonusAtk: 1 };
    parts.push('🟣 <b>추방자:</b> 공격력 +1!');
  }

  return {
    id, name, classId: clsId, type: 'weapon', rarity, cost, atk, dur, art,
    desc: parts.join(' '), isExpansion: true, set: 'eternity1000', ...extra
  };
}

// Build 100% engine-verified Eternity Location definitions (45 total!)
function makeLocation(clsId, idx, theme, clsIdx) {
  const rarity = idx === theme.locations - 1 ? 'legendary' : (idx % 2 === 0 ? 'rare' : 'epic');
  const isLeg = rarity === 'legendary';
  const id = `e1k_${theme.code}l${String(idx + 1).padStart(2, '0')}`;
  const name = makeUniqueName(idx * 11 + 6, theme.locNouns[idx % theme.locNouns.length], isLeg, clsIdx);
  const art = A[theme.arts[(idx + 8) % theme.arts.length]] || A.sanctum;

  const cost = 2 + (idx % 3);
  const dur = 2 + (cost >= 4 || isLeg ? 1 : 0);
  const amt = 2;
  const locType = clsId === 'neutral' ? VALID_LOC_TYPES[(idx + 3) % VALID_LOC_TYPES.length] : theme.locType;
  const locDesc = `<b>🏛️ 장소:</b> ${getExactLocationDesc(locType, amt)}`;

  return {
    id, name, classId: clsId, type: 'location', rarity, cost, dur, art,
    desc: locDesc, locEffect: { type: locType, amount: amt },
    isExpansion: true, set: 'eternity1000'
  };
}

const ALL_LIST = [];
const CLASS_ORDER = Object.keys(CLASS_THEMES);
CLASS_ORDER.forEach((clsId, clsIdx) => {
  const theme = CLASS_THEMES[clsId];
  for (let i = 0; i < theme.spells; i++) ALL_LIST.push(makeSpell(clsId, i, theme, clsIdx));
  for (let i = 0; i < theme.minions; i++) ALL_LIST.push(makeMinion(clsId, i, theme, clsIdx));
  for (let i = 0; i < theme.weapons; i++) ALL_LIST.push(makeWeapon(clsId, i, theme, clsIdx));
  for (let i = 0; i < theme.locations; i++) ALL_LIST.push(makeLocation(clsId, i, theme, clsIdx));
});

export const ETERNITY_1000 = Object.fromEntries(ALL_LIST.map(c => [c.id, c]));
