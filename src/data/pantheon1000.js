// ASTRAL HEARTH v11.0.0 — INFINITE PANTHEON 1000 (1,000 Brand-New Collectible Cards!)
// 11 Classes x 75 (825) + 175 Neutral = EXACTLY 1,000 Unique Cards (350 Spells, 553 Minions, 52 Weapons, 45 Locations)
// Every single card has a unique ID (p1k_*), unique Korean name, 100% engine-verified effects, and verified disk art!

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

const REALM_PREFIXES = [
  '성계', '별빛', '황혼', '천공', '은하', '심연', '태초', '성운', '초신성', '영겁',
  '아스트랄', '시공', '궤도', '성좌', '광휘', '칠흑', '창공', '혜성', '유성', '적색',
  '백은', '황금', '비취', '서리', '화염', '뇌전', '공허', '지옥', '신성', '고대',
  '망각', '불멸', '용광로', '성소', '왕관', '선봉', '수호', '파멸', '각성', '무한'
];

const CLASS_THEMES = {
  mage: {
    code: 'm', spells: 30, minions: 41, weapons: 0, locations: 4,
    locType: 'loc_freeze_draw', locDesc: '무작위 적에게 피해 2·<b>빙결</b> & 카드 1장 드로우!',
    tribes: ['elemental', 'mech', 'dragon', null],
    spellNouns: ['비전탄', '서리창', '화염파', '유성우', '빙결진', '시공문', '별폭풍', '마력쇄도', '초신성', '성좌술', '혜성탄', '한파', '비전서', '마력파동', '성운폭발', '서리결계', '화염고리', '별빛창', '비전폭우', '마법진', '빙하쇄도', '불꽃탄막', '시공왜곡', '은하포격', '성계결계', '마력증폭', '별빛쇄도', '서리폭풍', '비전격류', '대마법'],
    minionNouns: ['비전술사', '서리정령', '화염정령', '관측병', '별빛마도사', '시공학자', '유성수호자', '은하현자', '성좌사제', '마력골렘', '빙결거인', '불꽃마녀', '비전서기관', '성운마도사', '초신성정령', '혜성소환사', '마법감시자', '별빛용', '아스트랄현자', '비전기사', '서리용', '화염군주', '궤도술사', '시공감시자', '은하술사', '마력정령', '별빛사도', '성계현자', '비전파수꾼', '초신성용', '서리마녀', '불꽃현자', '성좌마도사', '혜성수호자', '마력수호자', '시공정령', '별빛거수', '은하대마도사', '비전대군주', '성계대현자', '태초마도사'],
    weaponNouns: [],
    locNouns: ['비전 첨탑', '서리 관측소', '성좌 도서관', '마력 성소'],
    arts: ['fireball', 'lcFrozen', 'meteor', 'supernova', 'nebula', 'quasar', 'oracle', 'saruun', 'redGiant', 'reactor', 'celestialAura', 'titanNorg', 'dkMage', 'sanctum', 'pocketDim']
  },
  paladin: {
    code: 'p', spells: 25, minions: 41, weapons: 6, locations: 3,
    locType: 'loc_buff_shield', locDesc: '아군 하수인 +2/+2 & <b>천상의 보호막</b> 부여!',
    tribes: ['mech', 'dragon', 'murloc', null],
    spellNouns: ['축복', '성광파', '서약', '심판', '성배', '방패진', '소집령', '정화', '성전', '광휘', '수호령', '축성', '빛의창', '성유', '결집', '구원파', '천벌', '황금령', '은빛서약', '여명파', '성소빛', '왕관축복', '정의파', '성광심판', '대축성'],
    minionNouns: ['성기사', '수호병', '신병대장', '성광기사', '은빛기사', '여명수호자', '정의집행관', '성전사', '빛의사도', '방패병', '성광용', '천사장', '성소지기', '여명기사', '황금수호자', '성좌기사', '빛의기사', '성광골렘', '은빛파수꾼', '축복사제', '성전대장', '태양기사', '수호용', '광휘기사', '여명사도', '성광수호병', '정의기사', '성계성기사', '빛의군주', '천상기사', '황금용', '은빛대장', '성광거인', '수호천사', '여명군주', '태양수호자', '성전군주', '빛의대장군', '천상수호자', '황금대제', '태초성기사'],
    weaponNouns: ['성광검', '정의망치', '여명대검', '은빛창', '태양철퇴', '황금성검'],
    locNouns: ['은빛 성당', '여명의 제단', '태양왕 성소'],
    arts: ['paladin', 'kure', 'yrel', 'lumia', 'celestialAura', 'raidHelios', 'titanAmitus', 'dkPaladin', 'excalibur', 'greatmace', 'sanctum', 'lcAstral', 'velen', 'pelagos']
  },
  hunter: {
    code: 'h', spells: 25, minions: 41, weapons: 6, locations: 3,
    locType: 'loc_beast_nest', locDesc: '무작위 야수/돌진 사냥개 소환 & 아군 강화!',
    tribes: ['beast', 'mech', 'dragon', null],
    spellNouns: ['독화살', '일제사격', '속사', '추적탄', '올가미', '사냥명령', '야생부름', '관통탄', '포격', '사냥개호출', '저격탄', '폭발탄', '가시화살', '별화살', '맹독탄', '유성사격', '야수결속', '궤도사격', '집중사격', '섬광탄', '추적령', '쇄도사격', '천공화살', '폭풍사격', '대사냥'],
    minionNouns: ['사냥개', '표범', '매사냥꾼', '늑대', '호랑이', '독수리', '곰전사', '하이에나', '코뿔소', '공룡', '추적자', '명사수', '조련사', '야수왕', '숲감시자', '별사냥꾼', '독거미', '맹금류', '서리늑대', '화염사자', '기계매', '은하표범', '폭풍독수리', '가시멧돼지', '암흑표범', '황금사자', '비취독사', '성계추적자', '거대공룡', '야생수호자', '궤도사수', '용매', '천공매', '사냥대장', '맹독전갈', '별빛늑대', '폭군공룡', '야생군주', '성계사냥왕', '태초야수', '최상위포식자'],
    weaponNouns: ['사냥활', '독장궁', '별빛석궁', '맹금장궁', '궤도저격궁', '성계신궁'],
    locNouns: ['야수의 둥지', '별빛 사냥터', '밀림 감시탑'],
    arts: ['baitedArrow', 'starslicer', 'biopod', 'specimen', 'dkHunter', 'starfall', 'lcAstral', 'shattershard', 'parallax', 'linecracker', 'akali', 'dragon', 'db2']
  },
  warrior: {
    code: 'w', spells: 25, minions: 41, weapons: 6, locations: 3,
    locType: 'loc_forge_armor', locDesc: '방어도 +4 & 무작위 적 하수인 피해 2!',
    tribes: ['pirate', 'mech', 'dragon', null],
    spellNouns: ['방패격돌', '회전베기', '처형', '난투', '방패막기', '전투함성', '검기', '기뢰매설', '지진파', '돌격령', '강철방벽', '용광로타격', '분쇄', '대지강타', '전술보급', '폭탄포격', '철벽수비', '파괴일격', '함대포격', '광란베기', '강철폭풍', '전쟁명령', '대격변', '철혈맹세', '종말난투'],
    minionNouns: ['방패병', '광전사', '대장장이', '해적선장', '갑옷수호자', '돌격병', '전쟁군주', '강철거인', '철벽기사', '용광로장인', '폭탄병', '투기장전사', '검투사', '선봉대장', '해적포수', '강철용', '기계투사', '방벽골렘', '화염전사', '서리전사', '중장보병', '전쟁기계', '파괴전차', '철혈기사', '용맹전사', '성계해적', '궤도투사', '방패거수', '강철대장', '폭풍전사', '대지전사', '황금검투사', '불굴전사', '용광로거수', '전쟁대장군', '강철군주', '철혈대제', '성계투신', '불멸전사', '파괴군주', '태초전신'],
    weaponNouns: ['전쟁도끼', '용광로검', '강철대검', '피의도끼', '폭탄철퇴', '패왕대검'],
    locNouns: ['강철 용광로', '투기장 성채', '철벽 요새'],
    arts: ['axe', 'remornia', 'sulthraze', 'titanKhaz', 'dkWarrior', 'airlock', 'citadel', 'excalibur', 'greatmace', 'colBehemoth', 'voltron', 'db1', 'bolide']
  },
  warlock: {
    code: 'wl', spells: 30, minions: 41, weapons: 0, locations: 4,
    locType: 'loc_void_portal', locDesc: '3/2 임프/악마 소환 & 카드 1장 드로우!',
    tribes: ['demon', 'undead', null],
    spellNouns: ['영혼착취', '지옥불길', '모독', '부패파동', '생명흡수', '임프소환', '어둠화살', '공허파열', '영혼흡수', '뒤틀린황천', '악마계약', '심연저주', '지옥포격', '혈맹의식', '공허소멸', '영혼파괴', '암흑폭풍', '악마폭주', '심연착취', '지옥화염', '어둠서약', '공허균열', '영혼수확', '타락파동', '심연강림', '지옥폭풍', '공허재앙', '암흑대재앙', '영혼종말', '지옥특이점'],
    minionNouns: ['임프', '공허방랑자', '지옥사냥개', '악마수호자', '심연마녀', '영혼포식자', '타락사제', '지옥군주', '어둠소환사', '공허거인', '혈맹악마', '심연감시자', '지옥임프대장', '영혼수확자', '암흑마도사', '공허사도', '악마전사', '지옥화염병', '타락기사', '심연거수', '영혼학자', '공허용', '어둠수호병', '지옥감시자', '혈맹군주', '악마대장', '심연악마', '공허파괴자', '지옥거인', '영혼군주', '타락대군주', '암흑거수', '공허지배자', '지옥대마왕', '심연의왕', '악마제왕', '영혼황제', '공허군주', '지옥대제', '타락신관', '태초악마'],
    weaponNouns: [],
    locNouns: ['공허 차원문', '지옥불 제단', '영혼 착취탑', '심연 대성당'],
    arts: ['anima', 'felfire', 'felBattery', 'soulSpire', 'sacrifice', 'voidEnt', 'blackHole', 'kiljaeden', 'archimonde', 'denathrius', 'titanSarg', 'dkWarlock', 'heartLegion', 'devourer', 'colHydra']
  },
  rogue: {
    code: 'r', spells: 25, minions: 41, weapons: 6, locations: 3,
    locType: 'loc_shadow_guild', locDesc: '아군에게 은신/+2공격 또는 카드 1장 드로우!',
    tribes: ['pirate', 'mech', null],
    spellNouns: ['그림자밟기', '절개', '기습', '칼날부채', '혼절', '소멸', '암시장절도', '맹독도포', '비취표창', '그림자단축', '연막탄', '암살지령', '독칼투척', '약탈령', '은신술', '차원회수', '추방단검', '암흑일섬', '비밀약탈', '연계폭풍', '그림자강탈', '독안개', '심야암살', '황혼일격', '종언암살'],
    minionNouns: ['암살자', '도둑', '해적단원', '그림자요원', '독살자', '첩보원', '밀수업자', '유령협객', '단검무희', '밤추적자', '비취닌자', '암시장상인', '그림자사도', '해적척후병', '은신검객', '약탈자', '심야암살자', '독침요원', '기계첩자', '유령해적', '황혼요원', '그림자대장', '단검달인', '암흑닌자', '별빛괴도', '궤도암살자', '은신대장', '비취암살자', '독안개요원', '심야검객', '황혼괴도', '그림자군주', '해적두목', '암살단장', '유령대장', '암흑괴도', '성계암살왕', '그림자제왕', '황혼군주', '무영검신', '태초괴도'],
    weaponNouns: ['맹독단검', '그림자검', '비취쌍검', '암살단도', '유령단검', '황혼쌍날'],
    locNouns: ['그림자 길드', '암시장 은신처', '황혼 공방'],
    arts: ['cloakfield', 'lcVoid', 'akama', 'xortoth', 'dkRogue', 'grav', 'pocketDim', 'starslicer', 'specimen', 'glaive', 'schematic', 'db3']
  },
  priest: {
    code: 'pr', spells: 30, minions: 41, weapons: 0, locations: 4,
    locType: 'loc_heal_sanctum', locDesc: '내 영웅 & 아군 생명력 +3 회복 + 카드 1장 드로우!',
    tribes: ['dragon', 'undead', 'elemental', null],
    spellNouns: ['성광치유', '신성폭발', '내면열정', '천상정신', '부활기도', '환영복제', '용숨결', '매장의식', '정신지배', '성소축복', '빛의성가', '어둠고통', '죽음선고', '치유파동', '영혼정화', '천사축복', '별빛성가', '심연기도', '광휘정화', '생명배가', '성광심판', '천상계시', '대부활', '환영성가', '용성화', '어둠폭발', '빛의구원', '성좌기도', '천상강림', '태초계시'],
    minionNouns: ['사제', '성직자', '치유사', '빛의수호자', '어둠사제', '예언자', '천사', '성소수호자', '용사제', '환영술사', '광휘사도', '영혼치유사', '별빛수녀', '성광천사', '심연사제', '계시자', '축복천사', '부활사제', '성좌사도', '빛의용', '어둠예언자', '성소현자', '천상사제', '영혼수호자', '치유천사', '광휘용', '환영천사', '별빛예언자', '성광대사제', '심연예언자', '천상수호자', '부활천사', '성좌천사', '빛의대주교', '어둠대사제', '천상대천사', '성광군주', '계시군주', '성좌대천사', '태초예언자', '빛의신관'],
    weaponNouns: [],
    locNouns: ['치유의 성소', '빛의 대성당', '계시의 제단', '천상 성좌관'],
    arts: ['velen', 'kure', 'yrel', 'lumia', 'pelagos', 'sanctum', 'dkPriest', 'celestialAura', 'dragon', 'twilight', 'pocketDim', 'oracle', 'kara', 'guiding']
  },
  druid: {
    code: 'd', spells: 30, minions: 41, weapons: 0, locations: 4,
    locType: 'loc_world_tree', locDesc: '빈 마나 수정 +1 (10 초과 가능), 방어도 +3 & 비취 골렘 소환!',
    tribes: ['beast', 'dragon', 'elemental', null],
    spellNouns: ['자연가속', '비취우상', '야생포효', '휘둘러치기', '비취개화', '이중성장', '숲축복', '궁극역병', '달빛섬광', '별빛낙하', '자연진노', '나무껍질', '에메랄드파', '마력폭증', '야생선물', '세계수축복', '성좌개화', '달빛폭풍', '별빛우박', '숲결집', '자연치유', '비취폭풍', '생명개화', '태양광선', '대지축복', '별빛가속', '에메랄드빛', '성계개화', '세계수각성', '태초역병'],
    minionNouns: ['숲수호자', '곰드루이드', '표범변신사', '나무정령', '고대정령', '비취골렘사', '달빛사슴', '에메랄드용', '자연현자', '별빛드루이드', '야생수호병', '세계수지기', '달빛올빼미', '숲거인', '비취수호자', '태양드루이드', '꽃정령', '대지거인', '성좌사슴', '야생용', '자연사도', '달빛정령', '숲대장', '고대나무', '에메랄드수호자', '별빛고대정령', '세계수용', '비취대현자', '태양거인', '자연군주', '달빛대드루이드', '숲대정령', '에메랄드대용', '세계수거수', '성좌드루이드', '야생대군주', '자연대현자', '별빛신수', '세계수군주', '에메랄드제왕', '태초수호신'],
    weaponNouns: [],
    locNouns: ['세계수 숲', '달빛 신전', '에메랄드 둥지', '별빛 정원'],
    arts: ['titanEonar', 'kara', 'dkDruid', 'lcStar', 'starfall', 'solarFlare', 'reactor', 'sanctum', 'celestialAura', 'dragon', 'biopod', 'nebula', 'db4']
  },
  shaman: {
    code: 's', spells: 25, minions: 41, weapons: 6, locations: 3,
    locType: 'loc_storm_altar', locDesc: '모든 적 하수인 피해 2 & 토템 1기 소환!',
    tribes: ['elemental', 'murloc', 'totem', null],
    spellNouns: ['번개화살', '원소진화', '비취번개', '사술', '토템결집', '피의욕망', '소용돌이', '번개폭풍', '용암폭발', '원소공명', '천둥격류', '해일파', '정령부름', '폭풍강타', '지진파동', '물결치유', '화산분출', '뇌전쇄도', '원소융합', '토템축복', '폭풍우', '대해일', '천둥폭풍', '원소대격변', '태초뇌전'],
    minionNouns: ['토템술사', '불정령', '물정령', '바람정령', '대지정령', '멀록주술사', '천둥정령', '용암거인', '폭풍사도', '원소현자', '비취주술사', '번개수호자', '해일정령', '화산정령', '토템수호병', '멀록대장', '바람군주', '대지군주', '폭풍거인', '원소골렘', '성운정령', '뇌전정령', '화염토템사', '파도술사', '용암군주', '멀록왕', '천둥용', '원소대사제', '폭풍수호자', '성계정령', '뇌전거수', '화산거수', '해일군주', '원소대군주', '폭풍제왕', '토템대현자', '천둥군주', '대정령왕', '성계주술왕', '원소황제', '태초정령'],
    weaponNouns: ['폭풍망치', '번개도끼', '용암철퇴', '해일창', '뇌전대검', '파멸망치'],
    locNouns: ['폭풍의 제단', '원소 화산', '뇌전 토템관'],
    arts: ['nobundo', 'saruun', 'redGiant', 'quasar', 'nebula', 'dkShaman', 'raidLeviathan', 'shattershard', 'solarFlare', 'meteor', 'greatmace', 'colHydra']
  },
  deathknight: {
    code: 'dk', spells: 25, minions: 41, weapons: 6, locations: 3,
    locType: 'loc_icecrown_spire', locDesc: '시체 +2 획득 & 적 하수인 빙결·피해 2!',
    tribes: ['undead', 'dragon', null],
    spellNouns: ['심장강타', '역병강타', '혈기갑옷', '시체폭발', '죽음일격', '룬말살', '서리고룡격노', '칠흑서약', '부정역병', '얼음사슬', '혈기착취', '룬폭발', '종말서리', '죽음고리', '망자소집', '시체수확', '서리파동', '역병폭풍', '혈기파동', '룬심판', '어둠강림', '빙하폭발', '망령소환', '스컬지파', '리치종말'],
    minionNouns: ['구울', '해골기사', '역병전사', '서리망령', '혈기기사', '시체수집가', '죽음기사', '언데드용', '부정사제', '룬수호자', '스컬지병', '얼음거인', '혈기흡혈귀', '망령사도', '역병학자', '서리고룡', '시체거인', '어둠기사', '부정군주', '룬골렘', '해골대장', '스컬지기수', '혈기군주', '서리군주', '망자대장', '역병군주', '죽음수확자', '얼음수호자', '시체거수', '어둠용', '스컬지대장', '혈기대제', '서리대제', '부정대제', '룬대군주', '망령황제', '서리고룡왕', '죽음대군주', '스컬지제왕', '칠흑군주', '태초리치'],
    weaponNouns: ['룬검', '서리도끼', '혈기대검', '역병낫', '어둠한창', '칠흑룬검'],
    locNouns: ['얼음왕관 첨탑', '역병 납골당', '혈기 성채'],
    arts: ['heroDk', 'maladaar', 'citadel', 'lcFrozen', 'anima', 'soulSpire', 'dragon', 'remornia', 'sulthraze', 'voidEnt', 'sacrifice', 'db1']
  },
  demonhunter: {
    code: 'dh', spells: 25, minions: 41, weapons: 6, locations: 3,
    locType: 'loc_black_temple', locDesc: '이번 턴 내 영웅 공격력 +2 & 1/1 속공 일리다리 소환!',
    tribes: ['demon', 'mech', null],
    spellNouns: ['쌍날베기', '지옥광선', '일리다리소집', '흡혈회전', '굴단해골', '지옥압살', '지옥폭풍', '탈태일식', '추방선고', '지옥멸망', '날개도약', '추방화살', '흡혈파동', '출격령', '공허일섬', '지옥돌진', '악마변신', '혼돈베기', '사원분노', '지옥불화살', '어둠절단', '악마파동', '추방폭풍', '지옥일식', '태초탈태'],
    minionNouns: ['일리다리', '악마사냥꾼', '지옥검귀', '추방정찰병', '지옥악마', '어둠암살자', '사원지휘관', '지옥군주', '혼돈전사', '날개전사', '지옥추적자', '악마감시자', '추방검사', '사원수호병', '지옥사냥개', '불꽃악마', '어둠일리다리', '혼돈악마', '추방사도', '지옥거인', '악마전차', '사원암살자', '날개군주', '지옥파괴자', '추방대장', '혼돈군주', '어둠악마', '사원대장', '지옥거수', '일리다리대장', '악마대군주', '추방검성', '지옥황제', '혼돈대제', '사원군주', '날개제왕', '지옥대마왕', '추방대군주', '악마신관', '지옥대제', '태초일리다리'],
    weaponNouns: ['전투검', '지옥쌍날', '추방단검', '일식대낫', '혼돈글레이브', '아지노스검'],
    locNouns: ['검은 사원', '지옥불 훈련장', '추방자의 탑'],
    arts: ['heroDh', 'dkDh', 'glaive', 'blackTemple', 'felfire', 'felBattery', 'dirdra', 'kiljaeden', 'archimonde', 'akama', 'remornia', 'titanSarg']
  },
  neutral: {
    code: 'n', spells: 55, minions: 102, weapons: 10, locations: 8,
    locType: 'loc_sanctum', locDesc: '무작위 유익 효과 발동!',
    tribes: ['dragon', 'mech', 'beast', 'demon', 'elemental', 'undead', 'murloc', 'pirate', null],
    spellNouns: ['마력충전', '발굴서', '보급서한', '설계주문', '비전화살', '만능마도서', '추진령', '빙결파동', '치유성가', '균열폭격', '비전서고', '대심판', '성계도약', '차원문', '별빛축복', '은하포격', '시공도약', '우주선출격', '성운보호', '궤도지원', '고대주문', '황혼파동', '유성낙하', '태양축복', '성좌계시', '마력폭발', '시공정지', '성계방벽', '차원폭격', '별빛정화', '은하도약', '무한보급', '우주선강화', '성좌폭풍', '초신성파', '혜성소환', '비전결계', '태초축복', '황혼폭격', '성계심판', '차원충전', '별빛강림', '은하성가', '궤도포격', '시공파동', '만능발굴', '성좌수호', '우주선명령', '비전폭풍', '고대축복', '무한마력', '성계노바', '태초마도서', '황혼심판', '판테온노바'],
    minionNouns: ['보초병', '방랑자', '탐험가', '비행사', '기술자', '수호자', '감시자', '학자', '상인', '선장', '용사', '기사', '마도사', '정령', '골렘', '기계병', '용족수호자', '해적', '멀록', '야수', '악마', '언데드', '거인', '거수', '예언자', '사도', '지휘관', '현자', '대장장이', '조종사', '포수', '척후병', '파수꾼', '집행관', '수집가', '전령', '수호용', '기계거인', '별빛용', '은하거인', '성계기사', '시공수호자', '궤도감시자', '우주선장', '성좌현자', '태초거인', '황혼수호자', '유성기사', '혜성정령', '초신성거수', '차원여행자', '비전수호병', '만능기계', '고대골렘', '성운용', '별빛거인', '은하선장', '시공학자', '궤도병', '성좌용', '태초기사', '황혼용', '공허감시자', '광휘수호자', '칠흑기사', '백은용', '황금골렘', '비취거인', '서리거인', '화염거인', '뇌전거인', '심연거인', '지옥거인', '신성거인', '고대용', '망각수호자', '불멸기사', '용광로거인', '성소수호자', '왕관기사', '선봉거인', '수호거수', '파멸거수', '각성용', '무한수호자', '판테온기사', '성계대장군', '은하군주', '시공군주', '궤도군주', '성좌대제', '태초군주', '황혼대제', '유성군주', '혜성대제', '초신성군주', '차원대제', '비전제왕', '고대제왕', '별빛신관', '무한대제', '태초판테온'],
    weaponNouns: ['성계검', '비전창', '궤도도끼', '황혼철퇴', '은하단검', '시공대검', '별빛활', '성좌낫', '무한창', '판테온성검'],
    locNouns: ['성계 정거장', '별빛 도서관', '은하 조선소', '시공 관측탑', '황혼 제단', '고대 유적지', '무한 성소', '판테온 전당'],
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
  if (ratio >= 0.88) return 'legendary';
  if (ratio >= 0.68) return 'epic';
  if (ratio >= 0.38) return 'rare';
  return 'common';
};

// Deterministic name builder guaranteeing 100% unique Korean names across all 1,000 cards!
const usedNames = new Set();
function makeUniqueName(prefixIdx, noun, isLeg, clsIdx) {
  let base = `${REALM_PREFIXES[(prefixIdx + clsIdx * 3) % REALM_PREFIXES.length]} ${noun}`;
  if (isLeg) base += ' Ω';
  if (!usedNames.has(base)) {
    usedNames.add(base);
    return base;
  }
  for (let k = 1; k < REALM_PREFIXES.length; k++) {
    let cand = `${REALM_PREFIXES[(prefixIdx + clsIdx * 3 + k * 7) % REALM_PREFIXES.length]} ${noun}${isLeg ? ' Ω' : ''}`;
    if (!usedNames.has(cand)) {
      usedNames.add(cand);
      return cand;
    }
  }
  const fallback = `${base} ${usedNames.size + 1}`;
  usedNames.add(fallback);
  return fallback;
}

// Build 100% engine-verified Spell definitions (v14.0.0 Hearthstone-Authentic Curve!)
function makeSpell(clsId, idx, theme, clsIdx) {
  const rarity = RARITY_BY_IDX(idx, theme.spells);
  const isLeg = rarity === 'legendary';
  const id = `p1k_${theme.code}s${String(idx + 1).padStart(2, '0')}`;
  const name = makeUniqueName(idx * 5 + 1, theme.spellNouns[idx % theme.spellNouns.length], isLeg, clsIdx);
  const art = A[theme.arts[idx % theme.arts.length]] || A.supernova;
  const variant = idx % 20;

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
    const atk = 1 + (cost >= 4 ? 1 : 0);
    const hp = 1 + Math.floor(cost / 2);
    effect = { type: 'buff_shield', atk, hp };
    extra.needsTarget = true; extra.targetFilter = 'friendly_minion';
    desc = `아군 하수인에게 +${atk}/+${hp} & <b>천상의 보호막</b> 부여!`;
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
    const pool = clsId === 'mage' ? 'mage_spell' : (idx % 2 === 0 ? 'any_spell' : 'own_spell');
    const disc = isLeg ? 1 : 0;
    effect = { type: 'discover', pool, costReduce: disc };
    desc = `${pool === 'mage_spell' ? '마법사 주문을' : pool === 'own_spell' ? '직업 주문을' : '주문 카드를'} <b>발견</b>합니다${disc ? ` (비용 -${disc})` : ''}!`;
  } else if (variant === 8) {
    cost = 2 + (idx % 2);
    const arm = 2 + powerBonus * 2;
    effect = { type: 'excavate', armor: arm };
    desc = `⛏️ <b>발굴</b> 1회 & 방어도 +${arm}!`;
  } else if (variant === 9) {
    cost = 3 + (idx % 2);
    const a = 2 + powerBonus, h = 2 + powerBonus;
    effect = { type: 'build_starship', name: `${name} 부품`, atk: a, hp: h, keywords: ['taunt'] };
    desc = `🚀 내 <b>우주선</b>에 ${a}/${h} <b>도발</b> 부품 추가!`;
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
    effect = { type: 'arcane_missiles', count: cnt, dmg: 1 };
    desc = `무작위 적에게 피해 $1을 ${cnt}회 줍니다!`;
  } else if (variant === 13) {
    cost = 3 + (idx % 3);
    const heal = 3 + cost + powerBonus;
    const draw = 1;
    effect = { type: 'heal_and_draw', heal, draw };
    desc = `내 영웅 생명력 ${heal} 회복 & 카드 ${draw}장 드로우!`;
  } else if (variant === 14) {
    cost = 3 + (idx % 3);
    const arm = 3 + cost + powerBonus;
    const draw = 1;
    effect = { type: 'armor_draw', armor: arm, draw };
    desc = `방어도 +${arm} & 카드 ${draw}장 드로우!`;
  } else if (variant === 15) {
    cost = 3 + (idx % 3);
    const a = cost >= 5 ? 2 : 1;
    const h = cost >= 4 ? 2 : 1;
    effect = { type: 'buff_all_allies', atk: a, hp: h, ...(isLeg && cost >= 5 ? { shield: true } : {}) };
    desc = `모든 아군 하수인에게 +${a}/+${h}${isLeg && cost >= 5 ? ' & <b>천상의 보호막</b>' : ''} 부여!`;
  } else if (variant === 16) {
    cost = 4 + (idx % 3);
    const dmg = Math.max(1, cost - 3 + powerBonus);
    effect = { type: 'aoe_lifesteal', amount: dmg };
    desc = `모든 적 하수인에게 <b>생명력 흡수</b> 피해 $${dmg}!`;
  } else if (variant === 17) {
    cost = 5;
    effect = { type: 'destroy' };
    extra.needsTarget = true; extra.targetFilter = 'enemy_minion';
    desc = '적 하수인 1기를 즉시 처치합니다!';
  } else if (variant === 18) {
    cost = clsId === 'druid' ? 3 : 3 + (idx % 2);
    if (clsId === 'druid') {
      const m = 1;
      const arm = 2 + powerBonus * 2;
      effect = { type: 'ramp_and_armor', mana: m, armor: arm };
      desc = `빈 마나 수정 +${m} (10 초과 가능!) & 방어도 +${arm}!`;
    } else if (clsId === 'deathknight') {
      cost = 4;
      const a = 2, ba = 4 + powerBonus;
      effect = { type: 'corpse_aoe', corpseCost: 3, amount: a, bonusAmount: ba };
      desc = `모든 적 하수인 피해 $${a} (시체 3 소모 시: 피해 $${ba}!).`;
    } else if (clsId === 'demonhunter') {
      const a = 2 + powerBonus, d = 1;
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
      cost = 4 + (isLeg ? 1 : 0);
      const c = 2 + powerBonus;
      effect = { type: 'resurrect', count: c };
      desc = `이번 대전에서 죽은 아군 하수인 ${c}기를 부활시킵니다!`;
    } else {
      const cnt = 2 + (cost >= 4 ? 1 : 0);
      const tok = clsId === 'warlock' ? 'tok_imp' : clsId === 'paladin' ? 'tok_recruit' : clsId === 'hunter' ? 'tok_hound' : 'tok_astral_wisp';
      const tokLabel = tok === 'tok_imp' ? '1/1 공허 임프' : tok === 'tok_recruit' ? '1/1 은빛 성기사단 신병' : tok === 'tok_hound' ? '1/1 돌진 사냥개' : '1/1 성계 유령';
      effect = { type: 'summon_multiple', tokenId: tok, count: cnt };
      desc = `${tokLabel} ${cnt}기를 필드에 소환합니다!`;
    }
  } else {
    cost = 5 + (idx % 4);
    const dmg = Math.max(2, cost - 2 + powerBonus);
    effect = { type: 'aoe_all_enemies', amount: dmg };
    desc = `모든 적에게 피해를 $${dmg} 줍니다!`;
  }

  // Layer authentic keyword & mechanic flavor conservatively!
  const kws = [];
  if (idx % 12 === 0) {
    kws.push('critical');
    desc = `<b class="kw-crit">치명</b>. ${desc}`;
  }
  if (['hunter', 'rogue', 'deathknight', 'demonhunter'].includes(clsId) && idx % 10 === 0 && ['damage', 'aoe_enemies', 'aoe_all_enemies', 'damage_and_face', 'damage_and_aoe'].includes(effect.type)) {
    extra.bleed = 1;
    kws.push('bleed');
    desc = `<b class="kw-bleed">출혈 1</b>. ${desc}`;
  }
  if (kws.length) extra.keywords = kws;

  if (idx % 10 === 1) {
    extra.finale = idx % 20 === 1 ? { gainArmor: 3 } : { dmgEnemyHero: 2 };
    desc += idx % 20 === 1 ? ' 🎵 <b>피날레:</b> 방어도 +3!' : ' 🎵 <b>피날레:</b> 적 영웅 피해 2!';
  } else if (idx % 10 === 2 && ['damage', 'aoe_enemies', 'aoe_all_enemies', 'damage_and_face', 'damage_and_aoe'].includes(effect.type)) {
    extra.overkill = { type: 'gain_armor', amount: 3 };
    desc += ' 💥 <b>압살:</b> 방어도 +3!';
  } else if (idx % 10 === 3 && (clsId === 'demonhunter' || clsId === 'rogue')) {
    extra.outcast = cost >= 2 ? { costReduce: 1 } : { dmgEnemyHero: 1 };
    desc += cost >= 2 ? ' 🟣 <b>추방자:</b> 비용 (1) 감소!' : ' 🟣 <b>추방자:</b> 적 영웅 피해 1!';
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
    extra.tradeable = true;
    desc += ' 🔁 <b>교환성</b>.';
  }

  return {
    id, name, classId: clsId, type: 'spell', rarity, cost, art, desc, effect,
    isExpansion: true, set: 'pantheon1000', ...extra
  };
}

const PURE_WEAPON_ART_KEYS = new Set(['excalibur', 'axe', 'glaive', 'lcAstral', 'greatmace', 'starslicer', 'remornia', 'sulthraze']);
const FALLBACK_WEAPON_ARTS = ['lcAstral', 'excalibur', 'axe', 'greatmace', 'starslicer', 'remornia', 'sulthraze', 'glaive'];

// Build 100% engine-verified Minion definitions (v14.0.0 Hearthstone-Authentic Curve!)
function makeMinion(clsId, idx, theme, clsIdx) {
  const rarity = RARITY_BY_IDX(idx, theme.minions);
  const isLeg = rarity === 'legendary';
  const id = `p1k_${theme.code}m${String(idx + 1).padStart(2, '0')}`;
  const name = makeUniqueName(idx * 3 + 7, theme.minionNouns[idx % theme.minionNouns.length], isLeg, clsIdx);
  const mPool = theme.arts.filter(k => !PURE_WEAPON_ART_KEYS.has(k));
  const art = A[(mPool.length ? mPool : theme.arts)[(idx + 3) % (mPool.length || theme.arts.length)]] || A.exodar;

  const cost = isLeg && idx % 2 === 0 ? 2 + (idx % 3) : 1 + (idx % 8);
  const bonus = isLeg ? 1 : 0;

  const tribe = theme.tribes[idx % theme.tribes.length] || null;
  const kws = [];
  const parts = [];
  const extra = {};

  if (tribe) {
    extra.tribe = tribe;
    parts.push(`${TRIBE_LABEL[tribe]}.`);
  }

  // Primary combat keyword (single crisp keyword per Hearthstone curve)
  const kwCombos = [
    ['taunt'], ['rush'], ['divineShield'], ['lifesteal'], ['stealth'],
    ['reborn'], ['windfury'], ['poisonous'], ['reflect'], ['critical'],
    ['taunt'], ['rush'], ['taunt'], ['lifesteal'], ['stealth']
  ];
  const pickedKw = kwCombos[idx % kwCombos.length];
  for (const k of pickedKw) kws.push(k);

  if (idx % 13 === 0 && ['hunter', 'rogue', 'deathknight', 'demonhunter', 'warrior'].includes(clsId)) {
    extra.bleed = 1;
    if (!kws.includes('bleed')) kws.push('bleed');
  }
  if (kws.length) {
    extra.keywords = kws;
    parts.push(kws.map(k => k === 'bleed' ? `<b class="kw-bleed">출혈 ${extra.bleed}</b>` : KW_LABEL[k]).join(', ') + '.');
  }

  // Hearthstone-authentic stat budget paying for keywords & triggered ability!
  const mech = idx % 16;
  const heavyKwTax = kws.some(k => ['windfury', 'divineShield', 'reborn', 'lifesteal', 'poisonous', 'reflect'].includes(k)) ? 1 : 0;
  const heavyMechTax = [0, 1, 6, 7, 8].includes(mech) ? 1 : 0;
  const budget = Math.max(2, 2 * cost - heavyKwTax - heavyMechTax + bonus);
  let atk = Math.max(1, Math.floor(budget / 2));
  let hp = Math.max(1, budget - atk);
  if (cost >= 7) { atk = Math.min(8, atk); hp = Math.min(9, hp); }

  // Mechanic / triggered ability (all verified hearthEngine.js handlers!)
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
    extra.starshipBonus = idx % 32 === 5 ? { type: 'gain_armor', amount: 3 } : { type: 'aoe_enemies', amount: 1 };
    parts.push(idx % 32 === 5 ? '🚀 <b>우주선 부품</b> (발사 시 방어도 +3).' : '🚀 <b>우주선 부품</b> (발사 시 적 전체 피해 1).');
  } else if (mech === 6) {
    extra.miniaturize = true;
    parts.push('🧩 <b>미니미</b>.');
  } else if (mech === 7) {
    extra.deathrattle = idx % 2 === 0 ? { type: 'draw', amount: 1 } : { type: 'gain_armor', amount: 3 };
    parts.push(idx % 2 === 0 ? '<b>죽음의 메아리:</b> 카드 1장 드로우!' : '<b>죽음의 메아리:</b> 방어도 +3!');
  } else if (mech === 8) {
    extra.battlecry = { type: 'buff_all_allies', atk: 1, hp: 1 };
    parts.push('<b>전투의 함성:</b> 다른 모든 아군 하수인 +1/+1!');
  } else if (mech === 9) {
    extra.frenzy = idx % 2 === 0 ? { type: 'aoe_enemies', amount: 1 } : { type: 'armor_and_shield', armor: 2 };
    parts.push(idx % 2 === 0 ? '<b>🔥 광폭:</b> 모든 적 하수인에게 피해 1!' : '<b>🔥 광폭:</b> 방어도 +2 & 천상의 보호막!');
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
    extra.overkill = { type: 'gain_armor', amount: 3 };
    parts.push('💥 <b>압살:</b> 방어도 +3!');
  } else if (mech === 13) {
    const hasLs = kws.includes('lifesteal');
    extra.infuse = {
      need: 3, name: `${name} (주입)`, atk: atk + 1, hp: hp + 2,
      keywords: Array.from(new Set([...kws.filter(k => k !== 'stealth'), 'lifesteal'])),
      battlecry: { type: 'gain_armor', amount: 3 },
      desc: hasLs
        ? '✨ <b>주입 완료!</b> +1/+2 · <b>함성:</b> 방어도 +3!'
        : '✨ <b>주입 완료!</b> +1/+2 · <b>생명력 흡수</b> · <b>함성:</b> 방어도 +3!'
    };
    parts.push(hasLs
      ? '🩸 <b>주입 (3):</b> +1/+2 & 함성 방어도 +3!'
      : '🩸 <b>주입 (3):</b> +1/+2, <b>생명력 흡수</b> & 함성 방어도 +3!');
  } else if (mech === 14) {
    extra.outcast = { bonusAtk: 1, bonusHp: 1 };
    parts.push('🟣 <b>추방자:</b> +1/+1!');
  } else {
    extra.spellburst = { type: 'armor', amount: 3 };
    parts.push('✨ <b>마법폭주:</b> 방어도 +3!');
  }

  return {
    id, name, classId: clsId, type: 'minion', rarity, cost, atk, hp, art,
    desc: parts.join(' '), isExpansion: true, set: 'pantheon1000', ...extra
  };
}

// Build 100% engine-verified Weapon definitions (v14.0.0 Hearthstone-Authentic Curve!)
function makeWeapon(clsId, idx, theme, clsIdx) {
  const rarity = RARITY_BY_IDX(idx, Math.max(1, theme.weapons));
  const isLeg = rarity === 'legendary';
  const id = `p1k_${theme.code}w${String(idx + 1).padStart(2, '0')}`;
  const name = makeUniqueName(idx * 11 + 2, theme.weaponNouns[idx % theme.weaponNouns.length], isLeg, clsIdx);
  const wPool = theme.arts.filter(k => PURE_WEAPON_ART_KEYS.has(k));
  const artPool = wPool.length ? wPool : FALLBACK_WEAPON_ARTS;
  const art = A[artPool[(idx + 5) % artPool.length]] || A.starslicer;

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

  if (idx % 2 === 0) {
    extra.battlecry = { type: 'gain_armor', amount: 2 + (isLeg ? 1 : 0) };
    parts.push(`<b>함성:</b> 방어도 +${2 + (isLeg ? 1 : 0)}!`);
  } else {
    extra.overkill = { type: 'gain_armor', amount: 2 };
    parts.push('💥 <b>압살:</b> 방어도 +2!');
  }
  if (clsId === 'demonhunter') {
    extra.outcast = { bonusAtk: 1 };
    parts.push('🟣 <b>추방자:</b> 공격력 +1!');
  }

  return {
    id, name, classId: clsId, type: 'weapon', rarity, cost, atk, dur, art,
    desc: parts.join(' '), isExpansion: true, set: 'pantheon1000', ...extra
  };
}

// Build 100% engine-verified Location definitions!
function makeLocation(clsId, idx, theme, clsIdx) {
  const rarity = idx === theme.locations - 1 ? 'legendary' : (idx % 2 === 0 ? 'rare' : 'epic');
  const isLeg = rarity === 'legendary';
  const id = `p1k_${theme.code}l${String(idx + 1).padStart(2, '0')}`;
  const name = makeUniqueName(idx * 13 + 9, theme.locNouns[idx % theme.locNouns.length], isLeg, clsIdx);
  const art = A[theme.arts[(idx + 7) % theme.arts.length]] || A.sanctum;

  const cost = 2 + (idx % 3);
  const dur = 2 + (cost >= 4 || isLeg ? 1 : 0);
  const amt = 2;
  const locType = clsId === 'neutral' ? VALID_LOC_TYPES[idx % VALID_LOC_TYPES.length] : theme.locType;
  const locDesc = `<b>🏛️ 장소:</b> ${getExactLocationDesc(locType, amt)}`;

  return {
    id, name, classId: clsId, type: 'location', rarity, cost, dur, art,
    desc: locDesc, locEffect: { type: locType, amount: amt },
    isExpansion: true, set: 'pantheon1000'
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

export const PANTHEON_1000 = Object.fromEntries(ALL_LIST.map(c => [c.id, c]));
