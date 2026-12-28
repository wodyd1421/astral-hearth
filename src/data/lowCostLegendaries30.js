// ASTRAL HEARTH — v6.9.5 Low-Cost Legendaries Collection (30 Brand-New 0~3 Cost Legendary Cards!)
// 2 per Class × 10 Classes (20) + 10 Neutrals (0~3 Cost) = 30 Distinct Low-Cost Legendaries!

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
  dkMage: './assets/art/dk_mage.jpg',
  dkPal: './assets/art/dk_paladin.jpg',
  dkWar: './assets/art/dk_warrior.jpg',
  dkRog: './assets/art/dk_rogue.jpg',
  dkHun: './assets/art/dk_hunter.jpg',
  dkPri: './assets/art/dk_priest.jpg',
  dkWlk: './assets/art/dk_warlock.jpg',
  dkDru: './assets/art/dk_druid.jpg',
  dkSha: './assets/art/dk_shaman.jpg',
  fire: './assets/art/card_fireball.jpg',
  dragon: './assets/art/card_dragon.jpg',
  paladin: './assets/art/card_paladin.jpg',
  axe: './assets/art/card_axe.jpg',
  excal: './assets/art/card_excalibur.jpg',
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

const LM = (id, name, classId, cost, atk, hp, artKey, desc, extra = {}) => ({
  id, name, classId, type: 'minion', rarity: 'legendary', cost, atk, hp,
  art: ART[artKey] || ART.star, desc, isExpansion: true, set: 'low_leg', ...extra
});
const LS = (id, name, classId, cost, artKey, desc, effect, extra = {}) => ({
  id, name, classId, type: 'spell', rarity: 'legendary', cost,
  art: ART[artKey] || ART.starfall, desc, effect, isExpansion: true, set: 'low_leg', ...extra
});
const LW = (id, name, classId, cost, atk, dur, artKey, desc, extra = {}) => ({
  id, name, classId, type: 'weapon', rarity: 'legendary', cost, atk, dur,
  art: ART[artKey] || ART.excal, desc, isExpansion: true, set: 'low_leg', ...extra
});

const LIST = [
  // ==================== MAGE (2) ====================
  LM('lc_m1', '별빛 수습생 스텔라', 'mage', 1, 1, 3, 'astra', '<b>주문 공격력 +1</b>. 내 주문의 비용이 (1) 감소합니다!', {
    spellDamage: 1, spellCostReduce: 1
  }),
  LM('lc_m2', '서리별술사 에반젤린', 'mage', 2, 2, 3, 'dkMage', '<b>주문 공격력 +1</b>. <b>함성:</b> 무작위 적 빙결. <b>✨ 마법폭주:</b> 카드 2장 드로우!', {
    spellDamage: 1, keywords: ['spellburst'], battlecry: { type: 'freeze_random_enemy' }, spellburst: { type: 'draw', amount: 2 }
  }),

  // ==================== PALADIN (2) ====================
  LM('lc_p1', '성광의 기수 리아드린', 'paladin', 1, 1, 2, 'sera', '<b>도발</b>, <b>천상의 보호막</b>, <b>환생</b>', {
    keywords: ['taunt', 'divineShield', 'reborn']
  }),
  LM('lc_p2', '여명의 기사단장 발레리', 'paladin', 2, 2, 3, 'paladin', '<b>천상의 보호막</b>, <b>반사</b>. <b>함성:</b> 내 손의 모든 하수인에게 +1/+1!', {
    keywords: ['divineShield', 'reflect'], battlecry: { type: 'buff_hand_all', atk: 1, hp: 1 }
  }),

  // ==================== WARRIOR (2) ====================
  LM('lc_w1', '강철 대장장이 개리슨', 'warrior', 1, 1, 3, 'kael', '<b>도발</b>, <b>반사</b>. 아군 하수인이 피해를 입을 때마다 방어도 +2!', {
    keywords: ['taunt', 'reflect'], onAllyDamagedArmor: 2
  }),
  LM('lc_w2', '선혈의 광전사 소년 카엘', 'warrior', 2, 3, 2, 'dkWar', '<b>돌진</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 방어도 +3!', {
    keywords: ['charge', 'critical'], bleed: 2, battlecry: { type: 'gain_armor', amount: 3 }
  }),

  // ==================== ROGUE (2) ====================
  LM('lc_r1', '그림자 단검수 카구라', 'rogue', 1, 2, 1, 'kagura', '<b>은신</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 0코 그림자 단검 1장 생성!', {
    keywords: ['stealth', 'critical'], bleed: 2, battlecry: { type: 'add_card', cardId: 'tok_dk_shadow_dagger' }
  }),
  LM('lc_r2', '밤안개 괴도 에드윈', 'rogue', 2, 2, 2, 'dkRog', '<b>은신</b>, <b>교환성</b>. <b>연계:</b> 이번 턴에 낸 카드당 +2/+2 & 2/1 그림자 소환!', {
    keywords: ['stealth'], tradeable: true, comboBattlecry: { type: 'vancleef_combo' }
  }),

  // ==================== HUNTER (2) ====================
  LM('lc_h1', '황금 송곳니 늑대왕', 'hunter', 1, 2, 1, 'dkHun', '야수. <b>돌진</b>, <b>환생</b>, <b class="kw-bleed">출혈 1</b>', {
    tribe: 'beast', keywords: ['charge', 'reborn'], bleed: 1
  }),
  LM('lc_h2', '폭풍매 명사수 아르테미스', 'hunter', 2, 3, 2, 'ignis', '야수. <b>은신</b>, <b class="kw-crit">치명</b>. <b>함성:</b> 적 영웅에게 피해 3!', {
    tribe: 'beast', keywords: ['stealth', 'critical'], battlecry: { type: 'damage_enemy_hero', amount: 3 }
  }),

  // ==================== PRIEST (2) ====================
  LM('lc_pr1', '별빛 성녀 미카엘', 'priest', 1, 1, 4, 'lunaria', '<b>생명력 흡수</b>, <b>반사</b>. 턴 종료 시 모든 아군 하수인 생명력 2 회복!', {
    keywords: ['lifesteal', 'reflect'], endOfTurnHealAllies: 2
  }),
  LM('lc_pr2', '공허의 예언자 라자', 'priest', 2, 2, 3, 'dkPri', '<b>함성:</b> 아군 무덤의 무작위 하수인 1기 부활! <b>✨ 마법폭주:</b> 영웅 6 회복!', {
    keywords: ['spellburst'], battlecry: { type: 'resurrect_random', count: 1 }, spellburst: { type: 'heal_hero', amount: 6 }
  }),

  // ==================== WARLOCK (2) ====================
  LM('lc_wl1', '심연의 서기 임프군주', 'warlock', 1, 2, 2, 'dkWlk', '악마. <b>생명력 흡수</b>, <b>환생</b>. <b>함성:</b> 카드 1장 드로우!', {
    tribe: 'demon', keywords: ['lifesteal', 'reborn'], battlecry: { type: 'draw', amount: 1 }
  }),
  LM('lc_wl2', '공허의 계약자 탈다람', 'warlock', 2, 3, 3, 'void', '악마. <b>도발</b>, <b>생명력 흡수</b>, <b class="kw-bleed">출혈 2</b>. <b>죽메:</b> 적 영웅 피해 3!', {
    tribe: 'demon', keywords: ['taunt', 'lifesteal'], bleed: 2, deathrattle: { type: 'dmg_enemy_hero', amount: 3 }
  }),

  // ==================== DRUID (2) ====================
  LM('lc_d1', '세계수 새싹 루나', 'druid', 1, 1, 3, 'dkDru', '<b>도발</b>, <b>✨ 마법폭주:</b> 방어도 +5! <b>죽메:</b> 비취 골렘 소환!', {
    keywords: ['taunt', 'spellburst'], spellburst: { type: 'armor', amount: 5 }, deathrattle: { type: 'summon_jade' }
  }),
  LM('lc_d2', '황혼의 숲 수호자 세나', 'druid', 2, 2, 3, 'sanctum', '<b>교환성</b>. <b>함성:</b> 비취 골렘 소환! 턴 종료 시 내 손의 모든 카드 비용 -1!', {
    tradeable: true, battlecry: { type: 'summon_jade' }, endOfTurnDiscountHand: 1
  }),

  // ==================== SHAMAN (2) ====================
  LM('lc_s1', '폭풍의 정령 넵튤', 'shaman', 1, 1, 3, 'dkSha', '<b>질풍</b>, <b>천상의 보호막</b>. 내가 주문을 시전할 때마다 공격력 +1!', {
    keywords: ['windfury', 'divineShield'], onSpellCastBuffAtk: 1
  }),
  LM('lc_s2', '번개 토템군주 볼진', 'shaman', 2, 2, 3, 'levEmp', '<b>주문 공격력 +1</b>, <b>환생</b>. <b>함성:</b> 모든 적 하수인에게 피해 1!', {
    spellDamage: 1, keywords: ['reborn'], battlecry: { type: 'damage_enemies_aoe', amount: 1 }
  }),

  // ==================== DEATH KNIGHT (2) ====================
  LM('lc_dk1', '서리 구울 지휘관', 'deathknight', 1, 2, 2, 'dkHero', '<b>속공</b>, <b>환생</b>. <b>함성:</b> 💀 <b>시체 +2</b> 획득!', {
    keywords: ['rush', 'reborn'], battlecry: { type: 'gain_corpses', amount: 2 }
  }),
  LM('lc_dk2', '선혈 룬 학자 발라', 'deathknight', 2, 2, 3, 'citadel', '<b>생명력 흡수</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 💀 시체 2 소모 시 +2/+2!', {
    keywords: ['lifesteal'], bleed: 2, battlecry: { type: 'corpse_buff_self', corpseCost: 2, atk: 2, hp: 2 }
  }),

  // ==================== NEUTRAL LOW-COST LEGENDARIES (10: 0~3 COST!) ====================
  LM('lc_n01', '별빛 요정 픽시', 'neutral', 0, 1, 1, 'star', '<b>교환성</b>, <b>천상의 보호막</b>, <b>환생</b>. <b>함성:</b> 카드 1장 드로우!', {
    keywords: ['divineShield', 'reborn'], tradeable: true, battlecry: { type: 'draw', amount: 1 }
  }),
  LS('lc_n02', '운명의 황금 주사위', 'neutral', 0, 'starfall', '<b>교환성</b>, <b class="kw-crit">치명</b>. 이번 턴에만 마나 수정을 2개 얻습니다!', {
    type: 'temp_mana', amount: 2
  }, { keywords: ['critical'], tradeable: true }),
  LM('lc_n03', '성계 곡예사 제로', 'neutral', 1, 1, 2, 'night', '<b>은신</b>, <b class="kw-crit">치명</b>. 아군 하수인을 소환할 때마다 무작위 적에게 피해 1!', {
    keywords: ['stealth', 'critical'], knifeJuggler: true
  }),
  LM('lc_n04', '불멸의 불사조 새끼', 'neutral', 1, 2, 1, 'helios', '야수. <b>돌진</b>, <b>환생</b>, <b class="kw-crit">치명</b>', {
    tribe: 'beast', keywords: ['charge', 'reborn', 'critical']
  }),
  LM('lc_n05', '거울 수정 수호정령', 'neutral', 1, 1, 3, 'sanctum', '<b>도발</b>, <b>반사</b>, <b>천상의 보호막</b>', {
    keywords: ['taunt', 'reflect', 'divineShield']
  }),
  LM('lc_n06', '시간의 서기관 크로미', 'neutral', 2, 2, 2, 'vesper', '<b>교환성</b>, <b>주문 공격력 +1</b>. <b>함성:</b> 내 직업 카드 1장을 비용 -1로 발견!', {
    spellDamage: 1, tradeable: true, battlecry: { type: 'discover_class', costReduce: 1 }
  }),
  LM('lc_n07', '혈월의 암살자 벨라', 'neutral', 2, 3, 2, 'kagura', '<b>속공</b>, <b>독성</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>', {
    keywords: ['rush', 'poisonous', 'critical'], bleed: 2
  }),
  LW('lc_n08', '별빛의 단검 아스트라', 'neutral', 2, 2, 3, 'edge', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 1</b>. 공격 시 내 영웅 생명력 +2 회복!', {
    keywords: ['critical'], bleed: 1, onAttackHeal: 2
  }),
  LM('lc_n09', '황혼의 마력 증폭가', 'neutral', 3, 3, 4, 'twGod', '<b>은신</b>, <b>주문 공격력 +2</b>, <b>✨ 마법폭주:</b> 모든 적 하수인에게 피해 2!', {
    spellDamage: 2, keywords: ['stealth', 'spellburst'], spellburst: { type: 'aoe_enemies', amount: 2 }
  }),
  LM('lc_n10', '성좌의 방패 발키르', 'neutral', 3, 2, 5, 'archZero', '<b>도발</b>, <b>반사</b>, <b>생명력 흡수</b>, <b>환생</b>. 턴 종료 시 방어도 +3!', {
    keywords: ['taunt', 'reflect', 'lifesteal', 'reborn'], endOfTurnArmor: 3
  })
];

export const LOW_COST_LEGENDARIES_30 = Object.fromEntries(LIST.map(c => [c.id, c]));
