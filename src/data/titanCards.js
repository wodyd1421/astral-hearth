// ASTRAL HEARTH v14.2.0 — TITAN System (⚜️ 티탄) + 14 Balanced Hearthstone-Authentic Titans!
// Titans click-to-cast 1 of 3 unique Abilities each turn instead of attacking; after all 3 are used, they Awaken to attack!

const ART = {
  sargeras: './assets/art/titan_sargeras.jpg',
  eonar: './assets/art/titan_eonar.jpg',
  norgannon: './assets/art/titan_norgannon.jpg',
  amitus: './assets/art/titan_amitus.jpg',
  khaz: './assets/art/titan_khazgoroth.jpg',
  voltron: './assets/art/mech_voltron.jpg',
  hun: './assets/art/dk_hunter.jpg',
  pri: './assets/art/dk_priest.jpg',
  sha: './assets/art/raid_leviathan_empress.jpg',
  dk: './assets/art/hero_dk_class.jpg',
  dh: './assets/art/hero_dh_class.jpg',
  star: './assets/art/card_twilight_god.jpg',
  helios: './assets/art/raid_helios.jpg',
  sanctum: './assets/art/loc_sanctum.jpg'
};

const T = (id, name, classId, cost, atk, hp, artKey, desc, titanAbilities, extra = {}) => ({
  id, name, classId, type: 'minion', rarity: 'legendary', cost, atk, hp,
  art: ART[artKey] || ART.star, desc, isTitan: true, titanAbilities,
  isExpansion: true, set: 'titan_war', ...extra
});

const LIST = [
  // 1. Mage
  T('titan_mage', '노르간논·성좌의 직조자', 'mage', 8, 3, 7, 'norgannon',
    '<b>⚜️ 티탄</b> (클릭해 3가지 권능 중 매 턴 1개 발동! 3회 모두 사용 시 각성 공격)',
    [
      { id: 'tm_1', icon: '🔥', name: '고대의 지식', desc: '0코 화염구 1장 손에 추가 & 카드 1장 드로우!', effect: { type: 'titan_mage_fireballs', count: 1 } },
      { id: 'tm_2', icon: '❄️', name: '비전 대폭발', desc: '모든 적 하수인에게 피해 2 & 빙결!', effect: { type: 'titan_aoe_freeze', amount: 2 } },
      { id: 'tm_3', icon: '✦', name: '성좌의 축복', desc: '이 티탄에 주문 공격력 +1 영구 부여 & 방어도 +5!', effect: { type: 'titan_spell_armor', spellDmg: 1, armor: 5 } }
    ]),

  // 2. Paladin
  T('titan_paladin', '아미투스·평화의 수호자', 'paladin', 7, 3, 7, 'amitus',
    '<b>⚜️ 티탄</b>, <b>도발</b>. 3가지 성광 권능으로 아군을 강화하고 적을 무력화합니다!',
    [
      { id: 'tp_1', icon: '⚖️', name: '성광의 계율', desc: '모든 적 하수인의 공격력/체력을 2/2로 약화!', effect: { type: 'titan_pacify_enemies', atk: 2, hp: 2 } },
      { id: 'tp_2', icon: '🛡️', name: '여명의 가호', desc: '모든 아군 하수인 +1/+2 & 천상의 보호막!', effect: { type: 'titan_buff_all_shield', atk: 1, hp: 2 } },
      { id: 'tp_3', icon: '💛', name: '평화의 소집', desc: '카드 2장 드로우 & 내 영웅 생명력 +4 회복!', effect: { type: 'titan_draw_heal', draw: 2, heal: 4 } }
    ], { keywords: ['taunt'] }),

  // 3. Warrior
  T('titan_warrior', '카즈고로스·대장장이 신', 'warrior', 6, 4, 4, 'khaz',
    '<b>⚜️ 티탄</b>. 강철 방어도·티탄 무기·거신 강화를 자유자재로 발동합니다!',
    [
      { id: 'tw_1', icon: '🛡️', name: '티탄 강철 주조', desc: '방어도 +6 획득 & 카드 1장 드로우!', effect: { type: 'titan_armor_draw', armor: 6, draw: 1 } },
      { id: 'tw_2', icon: '🔨', name: '화염의 모루', desc: '4/2 출혈 1 티탄 대망치 무기 장착!', effect: { type: 'titan_equip_weapon', name: '티탄 대망치', atk: 4, dur: 2, bleed: 1 } },
      { id: 'tw_3', icon: '🪞', name: '거신의 단련', desc: '이 티탄에게 +3/+3, 도발 부여!', effect: { type: 'titan_buff_self', atk: 3, hp: 3, taunt: true } }
    ]),

  // 4. Rogue
  T('titan_rogue', 'V-07-TR-0N 프라임', 'rogue', 7, 3, 6, 'voltron',
    '기계. <b>⚜️ 티탄</b>. 정밀 포격·초전도 가속·은신 질풍 모듈을 탑재했습니다!',
    [
      { id: 'tr_1', icon: '🚀', name: '최대 화력 포격', desc: '무작위 적 2명에게 피해 3 & 출혈 1!', effect: { type: 'titan_multi_snipe', count: 2, dmg: 3, bleed: 1 } },
      { id: 'tr_2', icon: '⚡', name: '초전도 가속', desc: '카드 1장 드로우 & 모든 아군 +1/+1!', effect: { type: 'titan_draw_buff_all', draw: 1, atk: 1, hp: 1 } },
      { id: 'tr_3', icon: '👤', name: '은신 전투 모듈', desc: '이 티탄에게 은신·질풍 & 공격력 +2!', effect: { type: 'titan_buff_self', atk: 2, hp: 0, stealth: true, windfury: true } }
    ], { tribe: 'mech' }),

  // 5. Hunter
  T('titan_hunter', '아그라마르·복수자', 'hunter', 6, 3, 6, 'hun',
    '<b>⚜️ 티탄</b>. 전설 대검 태샤라크·야수 군단·복수의 일격을 선사합니다!',
    [
      { id: 'th_1', icon: '🗡️', name: '태샤라크 장착', desc: '3/3 출혈 1 대검 장착!', effect: { type: 'titan_equip_weapon', name: '태샤라크', atk: 3, dur: 3, bleed: 1 } },
      { id: 'th_2', icon: '🐺', name: '야수 군단 소집', desc: '1/1 돌진 사냥개 2마리 소환 (+1/+1 강화)!', effect: { type: 'titan_summon_buffed', tokenId: 'tok_hound', count: 2, atk: 1, hp: 1 } },
      { id: 'th_3', icon: '🏹', name: '복수의 화살', desc: '적 영웅에게 피해 4 & 카드 1장 드로우!', effect: { type: 'titan_face_draw', dmg: 4, draw: 1 } }
    ]),

  // 6. Priest
  T('titan_priest', '아만툴·성광의 시간군주', 'priest', 8, 3, 7, 'pri',
    '<b>⚜️ 티탄</b>. 적 에이스 1기 존재 말소·전설 창조·아군 전체 생흡 강화!',
    [
      { id: 'tpr_1', icon: '🌌', name: '존재 말소', desc: '가장 강한 적 하수인 1기를 즉시 소멸!', effect: { type: 'titan_erase_strongest', count: 1 } },
      { id: 'tpr_2', icon: '🌟', name: '성좌의 창조', desc: '무작위 전설 카드 1장 손에 생성(비용 -1) & 4 회복!', effect: { type: 'titan_create_leg_heal', discount: 1, heal: 4 } },
      { id: 'tpr_3', icon: '💜', name: '영원의 성가', desc: '모든 아군 하수인 +1/+2 & 생명력 흡수 부여!', effect: { type: 'titan_buff_all_lifesteal', atk: 1, hp: 2 } }
    ]),

  // 7. Warlock
  T('titan_warlock', '살게라스·공허의 파괴자', 'warlock', 9, 6, 10, 'sargeras',
    '악마. <b>⚜️ 티탄</b>. 공허의 화염·불타는 군단·영혼 침식으로 전장을 압도합니다!',
    [
      { id: 'twl_1', icon: '🌀', name: '뒤틀린 황천으로!', desc: '모든 적 하수인에게 피해 4 & 방어도 +3!', effect: { type: 'titan_destroy_all_enemies', dmg: 4, armor: 3 } },
      { id: 'twl_2', icon: '😈', name: '불타는 군단', desc: '3/3 도발·생흡 지옥불 악마 2기 소환!', effect: { type: 'titan_summon_buffed', tokenId: 'tok_fel_demon', count: 2, atk: -1, hp: -1 } },
      { id: 'twl_3', icon: '🩸', name: '공허의 침식', desc: '적 영웅 피해 3 + 출혈 2 & 내 영웅 3 회복!', effect: { type: 'titan_drain_bleed', dmg: 3, bleed: 2 } }
    ], { tribe: 'demon' }),

  // 8. Druid
  T('titan_druid', '이오나·생명의 어머니', 'druid', 9, 5, 7, 'eonar',
    '<b>⚜️ 티탄</b>. 대자연 치유·마나 5 충전·카드 3장 드로우!',
    [
      { id: 'td_1', icon: '🌿', name: '풍요의 축복', desc: '내 영웅 생명력 10 회복!', effect: { type: 'titan_full_heal', heal: 10 } },
      { id: 'td_2', icon: '💎', name: '자연의 성장', desc: '이번 턴 마나 +5 즉시 충전!', effect: { type: 'titan_refill_mana', amount: 5 } },
      { id: 'td_3', icon: '📚', name: '생명의 도서관', desc: '카드 3장 드로우!', effect: { type: 'titan_draw_until', draw: 3 } }
    ]),

  // 9. Shaman
  T('titan_shaman', '골가네스·천둥의 군주', 'shaman', 7, 4, 7, 'sha',
    '정령. <b>⚜️ 티탄</b>. 폭풍의 심판·8피해 우레·천둥 토템 군단을 소환합니다!',
    [
      { id: 'ts_1', icon: '⛈️', name: '폭풍의 심판', desc: '모든 적 하수인에게 피해 2 & 내 영웅 3 회복!', effect: { type: 'titan_aoe_heal', dmg: 2, heal: 3 } },
      { id: 'ts_2', icon: '⚡', name: '우레의 일격', desc: '가장 강한 적 하수인 피해 8(하수인 없으면 적 영웅 피해 4) & 카드 1장 드로우!', effect: { type: 'titan_smite_strongest', dmg: 8, draw: 1 } },
      { id: 'ts_3', icon: '🗿', name: '천둥 토템 군단', desc: '2/2 도발 토템 2기 소환 & 이 티탄에 주문 공격력 +1!', effect: { type: 'titan_summon_totems', count: 2, hp: 2 } }
    ], { tribe: 'elemental' }),

  // 10. Death Knight
  T('titan_deathknight', '시초자 프리머스 Ω', 'deathknight', 8, 6, 8, 'dk',
    '언데드. <b>⚜️ 티탄</b>. 혈기·부정·냉기 3대 룬 권능을 지배합니다!',
    [
      { id: 'tdk_1', icon: '🩸', name: '혈기의 룬', desc: '가장 강한 적 하수인 처치 후 그 공/체(최대 +3/+3) 흡수!', effect: { type: 'titan_absorb_strongest', cap: 3 } },
      { id: 'tdk_2', icon: '💀', name: '부정의 룬', desc: '💀 시체 +3 & 2/2 속공 죽음기사 2기 소환!', effect: { type: 'titan_dk_unholy', corpses: 3, count: 2 } },
      { id: 'tdk_3', icon: '❄️', name: '냉기의 룬', desc: '모든 적 빙결 + 적 영웅 피해 3 + 카드 1장 드로우!', effect: { type: 'titan_dk_frost', dmg: 3, draw: 1 } }
    ], { tribe: 'undead' }),

  // 11. Demon Hunter
  T('titan_demonhunter', '아르거스·에메랄드 별', 'demonhunter', 7, 5, 7, 'dh',
    '<b>⚜️ 티탄</b>. 에메랄드 결계·지옥불 폭풍·별의 추방을 지휘합니다!',
    [
      { id: 'tdh_1', icon: '💚', name: '에메랄드 결계', desc: '모든 아군에게 도발 & 생명력 흡수 부여 + 3 회복!', effect: { type: 'titan_dh_ward', heal: 3 } },
      { id: 'tdh_2', icon: '⚔️', name: '지옥불 폭풍', desc: '이번 턴 내 영웅 공격력 +3 & 1/1 속공 일리다리 2기 소환!', effect: { type: 'titan_dh_storm', heroAtk: 3, count: 2 } },
      { id: 'tdh_3', icon: '✨', name: '별의 추방', desc: '카드 2장 드로우!', effect: { type: 'titan_draw_discount', draw: 2, discount: 0 } }
    ]),

  // 12. Neutral (5-cost Mid-Cost Titan!)
  T('titan_neutral_tyr', '수호자 티르·질서의 방패', 'neutral', 5, 3, 5, 'sanctum',
    '<b>⚜️ 중립 티탄</b>! 5마나부터 3가지 질서 권능으로 전장을 지휘합니다!',
    [
      { id: 'tnt_1', icon: '🛡️', name: '질서의 손길', desc: '모든 아군 하수인 +1/+1 & 카드 1장 드로우!', effect: { type: 'titan_draw_buff_all', draw: 1, atk: 1, hp: 1 } },
      { id: 'tnt_2', icon: '🔨', name: '정의의 망치', desc: '무작위 적 피해 3 & 내 영웅 2 회복!', effect: { type: 'titan_snipe_heal', dmg: 3, heal: 2 } },
      { id: 'tnt_3', icon: '♻️', name: '은빛 축복', desc: '이 티탄에게 +1/+2, 천상의 보호막 부여!', effect: { type: 'titan_buff_self', atk: 1, hp: 2, divineShield: true } }
    ]),

  // 13. Neutral (6-cost Mid-Cost Titan!)
  T('titan_neutral_algalon', '관찰자 알갈론·별의 심판자', 'neutral', 6, 4, 5, 'star',
    '<b>⚜️ 중립 티탄</b>. 행성 재구축·별빛 관측·성좌의 보호를 집행합니다!',
    [
      { id: 'tna_1', icon: '☄️', name: '행성 재구축', desc: '모든 적 하수인 피해 2 & 방어도 +2!', effect: { type: 'titan_aoe_armor', dmg: 2, armor: 2 } },
      { id: 'tna_2', icon: '🔭', name: '별빛 관측', desc: '카드 1장 드로우 & 무작위 적 피해 2!', effect: { type: 'titan_snipe_draw', dmg: 2, draw: 1 } },
      { id: 'tna_3', icon: '🪞', name: '성좌의 보호', desc: '이 티탄에게 천상의 보호막·도발 부여 (+0/+2)!', effect: { type: 'titan_buff_self', atk: 0, hp: 2, divineShield: true, taunt: true } }
    ]),

  // 14. Neutral (9-cost Endgame Neutral Titan!)
  T('titan_neutral_chronos', '창세 티탄 크로노스·시간의 아버지', 'neutral', 9, 5, 8, 'helios',
    '<b>⚜️ 최상위 중립 티탄</b>. 시간 역행·종말의 톱니·영원의 마나 가속을 다룹니다!',
    [
      { id: 'tnc_1', icon: '⏳', name: '시간 역행', desc: '내 영웅 생명력 +5 회복 & 방어도 +5!', effect: { type: 'titan_heal_armor', heal: 5, armor: 5 } },
      { id: 'tnc_2', icon: '💥', name: '종말의 톱니', desc: '적 영웅 피해 3 + 출혈 1 & 적 하수인 전체 피해 2!', effect: { type: 'titan_chronos_doom', faceDmg: 3, aoeDmg: 2, bleed: 1 } },
      { id: 'tnc_3', icon: '💎', name: '영원의 가속', desc: '이번 턴 마나 +2 즉시 충전 & 카드 1장 드로우!', effect: { type: 'titan_mana_draw', mana: 2, draw: 1 } }
    ])
];

export const TITAN_CARDS = Object.fromEntries(LIST.map(c => [c.id, c]));
