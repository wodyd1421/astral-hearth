// ASTRAL HEARTH — v6.9.7 Low-Cost Legendaries Wave 2 (60 Brand-New 0~3 Cost Legendary Cards!)
// 4 per Class × 10 Classes (40: Minions, Spells, Weapons & Locations!) + 20 Neutrals (0~3 Cost) = 60 Cards!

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
const LL = (id, name, classId, cost, dur, artKey, desc, locEffect, extra = {}) => ({
  id, name, classId, type: 'location', rarity: 'legendary', cost, dur,
  art: ART[artKey] || ART.sanctum, desc, locEffect, isExpansion: true, set: 'low_leg', ...extra
});

const LIST = [
  // ==================== MAGE (4: 0·1·2·3코) ====================
  LS('lw2_m0', '별빛의 영감', 'mage', 0, 'star', '<b>교환성</b>. 다음 주문의 비용을 (3) 감소시킵니다!', { type: 'next_spell_discount', amount: 3 }, { tradeable: true }),
  LS('lw2_m1', '성좌 유성탄', 'mage', 1, 'starfall', '<b class="kw-crit">치명</b>. 대상에게 피해 $3을 주고 카드를 1장 뽑습니다!', { type: 'damage_and_draw', amount: 3, draw: 1 }, { needsTarget: true, targetFilter: 'any', keywords: ['critical'] }),
  LL('lw2_m2', '미니 별빛 망원경', 'mage', 2, 3, 'sanctum', '<b>🏛️ 전설 장소 (내구도 3)</b>. 발동: 무작위 적 피해 2 & <b>빙결</b> + 1드로우!', { type: 'loc_freeze_draw', amount: 2 }),
  LM('lw2_m3', '불꽃꼬리 대현자 루미', 'mage', 3, 2, 4, 'astra', '<b>주문 공격력 +2</b>, <b>은신</b>. 주문을 시전할 때마다 [화염구] 1장을 손에 추가!', {
    spellDamage: 2, keywords: ['stealth'], onSpellCastAddCard: 'm_fireball'
  }),

  // ==================== PALADIN (4: 0·1·2·3코) ====================
  LS('lw2_p0', '성광의 첫 맹세', 'paladin', 0, 'paladin', '<b>교환성</b>. 모든 아군 하수인에게 +1/+1과 <b>천상의 보호막</b>!', { type: 'buff_all_allies', atk: 1, hp: 1, shield: true }, { tradeable: true }),
  LW('lw2_p1', '여명의 소검 라이트브링어', 'paladin', 1, 2, 2, 'excal', '<b class="kw-crit">치명</b>. 공격 시 영웅 생명력 +2 회복. <b>함성:</b> 아군 전체 보호막!', {
    keywords: ['critical'], onAttackHeal: 2, battlecry: { type: 'grant_shield_allies' }
  }),
  LM('lw2_p2', '성광 방패지기 아우로라', 'paladin', 2, 2, 4, 'sera', '<b>도발</b>, <b>천상의 보호막</b>, <b>반사</b>, <b>✨ 마법폭주:</b> 방어도 +4!', {
    keywords: ['taunt', 'divineShield', 'reflect', 'spellburst'], spellburst: { type: 'armor', amount: 4 }
  }),
  LM('lw2_p3', '황금 성좌 기병대장', 'paladin', 3, 3, 4, 'dkPal', '<b>속공</b>, <b>천상의 보호막</b>, <b>환생</b>. <b>함성:</b> 모든 아군 +1/+1!', {
    keywords: ['rush', 'divineShield', 'reborn'], battlecry: { type: 'buff_all_allies', atk: 1, hp: 1 }
  }),

  // ==================== WARRIOR (4: 0·1·2·3코) ====================
  LS('lw2_w0', '전투 함성: 철벽', 'warrior', 0, 'kael', '<b>교환성</b>, <b class="kw-crit">치명</b>. 방어도 +5 및 카드 1장 드로우!', { type: 'armor_draw', armor: 5, draw: 1 }, { keywords: ['critical'], tradeable: true }),
  LW('lw2_w1', '선혈의 손도끼 카엘', 'warrior', 1, 3, 2, 'axe', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 방어도 +2!', {
    keywords: ['critical'], bleed: 2, battlecry: { type: 'gain_armor', amount: 2 }
  }),
  LM('lw2_w2', '폭탄 공병 붐 주니어', 'warrior', 2, 2, 3, 'dkWar', '<b>도발</b>, <b>반사</b>. <b>함성 & 죽메:</b> 상대 덱에 폭발 폭탄(5딜) 1개 매설!', {
    keywords: ['taunt', 'reflect'], battlecry: { type: 'shuffle_bombs', count: 1 }, deathrattle: { type: 'shuffle_bombs', count: 1 }
  }),
  LM('lw2_w3', '불굴의 검투왕 막시무스', 'warrior', 3, 4, 4, 'helios', '<b>속공</b>, <b>환생</b>, <b class="kw-bleed">출혈 2</b>. 하수인이 피해를 입을 때마다 공격력 +1!', {
    keywords: ['rush', 'reborn'], bleed: 2, onAnyMinionDamagedAtk: 1
  }),

  // ==================== ROGUE (4: 0·1·2·3코) ====================
  LS('lw2_r0', '그림자 섬광 절단', 'rogue', 0, 'kagura', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 대상에게 피해 $2를 주고 카드를 1장 뽑습니다!', { type: 'damage_and_draw', amount: 2, draw: 1 }, { needsTarget: true, targetFilter: 'any', keywords: ['critical'], bleed: 2 }),
  LW('lw2_r1', '독니 비수 나이트셰이드', 'rogue', 1, 2, 3, 'night', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 카드 1장 드로우!', {
    keywords: ['critical'], bleed: 2, battlecry: { type: 'draw', amount: 1 }
  }),
  LL('lw2_r2', '암살단 비밀 은신처', 'rogue', 2, 3, 'dkRog', '<b>🏛️ 전설 장소 (내구도 3)</b>. 발동: 0코 그림자 단검 생성 & 아군 1체 <b>은신</b>!', { type: 'loc_shadow_guild' }),
  LM('lw2_r3', '유령 쌍검희 아카리', 'rogue', 3, 4, 3, 'kagura', '<b>은신</b>, <b>질풍</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>!', {
    keywords: ['stealth', 'windfury', 'critical'], bleed: 2
  }),

  // ==================== HUNTER (4: 0·1·2·3코) ====================
  LS('lw2_h0', '사냥꾼의 직감', 'hunter', 0, 'dkHun', '<b>교환성</b>, <b class="kw-crit">치명</b>. 적 영웅에게 피해 $3!', { type: 'enemy_hero_spell_dmg', amount: 3 }, { keywords: ['critical'], tradeable: true }),
  LM('lw2_h1', '별빛 매 스카이호크', 'hunter', 1, 2, 2, 'ignis', '야수. <b>돌진</b>, <b>은신</b>, <b class="kw-crit">치명</b>', {
    tribe: 'beast', keywords: ['charge', 'stealth', 'critical']
  }),
  LW('lw2_h2', '황혼의 사냥활 아폴로', 'hunter', 2, 3, 2, 'edge', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 1/1 돌진 사냥개 2마리 소환!', {
    keywords: ['critical'], bleed: 2, battlecry: { type: 'summon_multiple', tokenId: 'tok_hound', count: 2 }
  }),
  LM('lw2_h3', '원시 밀림왕 베이비 크루쉬', 'hunter', 3, 4, 3, 'colBeh', '야수. <b>돌진</b>, <b>환생</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>!', {
    tribe: 'beast', keywords: ['charge', 'reborn', 'critical'], bleed: 2
  }),

  // ==================== PRIEST (4: 0·1·2·3코) ====================
  LS('lw2_pr0', '천상의 속삭임', 'priest', 0, 'lunaria', '<b>교환성</b>. 영웅 생명력 4 회복 & 카드 1장 드로우!', { type: 'heal_and_draw', heal: 4, draw: 1 }, { tradeable: true }),
  LM('lw2_pr1', '빛의 수호요정 세라핌', 'priest', 1, 1, 3, 'sera', '<b>도발</b>, <b>생명력 흡수</b>, <b>환생</b>. <b>✨ 마법폭주:</b> 카드 1장 드로우!', {
    keywords: ['taunt', 'lifesteal', 'reborn', 'spellburst'], spellburst: { type: 'draw', amount: 1 }
  }),
  LS('lw2_pr2', '어둠의 성가', 'priest', 2, 'dkPri', '<b class="kw-crit">치명</b>. 모든 적 하수인에게 피해 $2 & 피해량만큼 내 영웅 회복!', { type: 'aoe_lifesteal', amount: 2 }, { keywords: ['critical'] }),
  LM('lw2_pr3', '황혼 대사제 아우렐리안', 'priest', 3, 3, 5, 'lunaria', '<b>생명력 흡수</b>, <b>반사</b>. <b>함성:</b> 적 직업 카드 2장 훔쳐오기!', {
    keywords: ['lifesteal', 'reflect'], battlecry: { type: 'copy_enemy_card', count: 2 }
  }),

  // ==================== WARLOCK (4: 0·1·2·3코) ====================
  LS('lw2_wl0', '금지된 피의 서약', 'warlock', 0, 'sac', '<b>교환성</b>. 카드 2장 드로우 & 방어도 +2!', { type: 'armor_draw', armor: 2, draw: 2 }, { tradeable: true }),
  LM('lw2_wl1', '심연의 화염 임프왕', 'warlock', 1, 3, 2, 'dkWlk', '악마. <b>속공</b>, <b>생명력 흡수</b>, <b class="kw-bleed">출혈 1</b>', {
    tribe: 'demon', keywords: ['rush', 'lifesteal'], bleed: 1
  }),
  LS('lw2_wl2', '공허의 파동포', 'warlock', 2, 'void', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 모든 적 하수인에게 피해 $2 & 피해량만큼 회복!', { type: 'aoe_lifesteal', amount: 2 }, { keywords: ['critical'], bleed: 2 }),
  LM('lw2_wl3', '혼돈의 악마군주 아즈모단', 'warlock', 3, 4, 4, 'colHyd', '악마. <b>도발</b>, <b>생명력 흡수</b>, <b>환생</b>. <b>함성:</b> 적 영웅 3피해 & 3회복!', {
    tribe: 'demon', keywords: ['taunt', 'lifesteal', 'reborn'], battlecry: { type: 'drain_hero', amount: 3 }
  }),

  // ==================== DRUID (4: 0·1·2·3코) ====================
  LS('lw2_d0', '세계수의 축복씨앗', 'druid', 0, 'dkDru', '<b>교환성</b>. 빈 마나 수정 +1 획득!', { type: 'ramp_mana', amount: 1 }, { tradeable: true }),
  LM('lw2_d1', '비취 정령 코다', 'druid', 1, 1, 2, 'sanctum', '<b>천상의 보호막</b>, <b>환생</b>. <b>함성:</b> 비취 골렘 소환!', {
    keywords: ['divineShield', 'reborn'], battlecry: { type: 'summon_jade' }
  }),
  LL('lw2_d2', '별빛 세계수 묘목', 'druid', 2, 2, 'dkDru', '<b>🏛️ 전설 장소 (내구도 2)</b>. 발동: 빈 마나 수정 +1, 방어도 +3 & <b>비취 골렘</b> 소환!', { type: 'loc_world_tree' }),
  LM('lw2_d3', '황혼의 드루이드 말퓨리온 Jr.', 'druid', 3, 3, 5, 'twGod', '<b>도발</b>, <b>반사</b>, <b>✨ 마법폭주:</b> 카드 2장 드로우! <b>함성:</b> 방어도 +5!', {
    keywords: ['taunt', 'reflect', 'spellburst'], spellburst: { type: 'draw', amount: 2 }, battlecry: { type: 'gain_armor', amount: 5 }
  }),

  // ==================== SHAMAN (4: 0·1·2·3코) ====================
  LS('lw2_s0', '번개 진화의 섬광', 'shaman', 0, 'levEmp', '<b>교환성</b>. 모든 아군 하수인을 비용 +1 상위 하수인으로 진화!', { type: 'evolve_allies', step: 1 }, { tradeable: true }),
  LM('lw2_s1', '폭풍우 토템령 자라', 'shaman', 1, 1, 3, 'dkSha', '<b>주문 공격력 +1</b>, <b>천상의 보호막</b>. <b>죽메:</b> 비취 골렘 소환!', {
    spellDamage: 1, keywords: ['divineShield'], deathrattle: { type: 'summon_jade' }
  }),
  LW('lw2_s2', '천둥망치 둠해머 미니', 'shaman', 2, 2, 4, 'levEmp', '<b class="kw-crit">치명</b>. <b>함성:</b> 비취 골렘 소환!', {
    keywords: ['critical'], battlecry: { type: 'summon_jade' }
  }),
  LM('lw2_s3', '해일의 여제 나즈자르', 'shaman', 3, 3, 4, 'levEmp', '<b>질풍</b>, <b>반사</b>, <b>✨ 마법폭주:</b> 모든 적 하수인에게 피해 2!', {
    keywords: ['windfury', 'reflect', 'spellburst'], spellburst: { type: 'aoe_enemies', amount: 2 }
  }),

  // ==================== DEATH KNIGHT (4: 0·1·2·3코) ====================
  LS('lw2_dk0', '서리 룬의 부름', 'deathknight', 0, 'citadel', '<b>교환성</b>. 방어도 +3 & 카드 1장 드로우!', { type: 'armor_draw', armor: 3, draw: 1 }, { tradeable: true }),
  LW('lw2_dk1', '서리한의 파편', 'deathknight', 1, 2, 3, 'dkHero', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 1</b>. <b>함성:</b> 💀 <b>시체 +2</b>!', {
    keywords: ['critical'], bleed: 1, battlecry: { type: 'gain_corpses', amount: 2 }
  }),
  LL('lw2_dk2', '미니 얼음왕관 제단', 'deathknight', 2, 3, 'citadel', '<b>🏛️ 전설 장소 (내구도 3)</b>. 발동: 💀 <b>시체 +2</b> & 2/2 속공 죽음기사 소환!', { type: 'loc_icecrown_spire' }),
  LM('lw2_dk3', '칠흑 기사단장 다리온', 'deathknight', 3, 3, 4, 'dkHero', '<b>속공</b>, <b>생명력 흡수</b>, <b>환생</b>. <b>함성:</b> 💀 시체 2 소모 시 2/2 속공 기사 2기 소환!', {
    keywords: ['rush', 'lifesteal', 'reborn'], battlecry: { type: 'corpse_summon_swarm', maxCorpses: 2, tokenId: 'tok_dk_risen_knight' }
  }),

  // ==================== NEUTRAL LOW-COST LEGENDARIES (20: 0코 4 · 1코 6 · 2코 5 · 3코 5!) ====================
  LM('lw2_n01', '성좌의 반딧불이 루미스', 'neutral', 0, 1, 1, 'star', '<b>은신</b>, <b>주문 공격력 +1</b>, <b>교환성</b>', {
    spellDamage: 1, keywords: ['stealth'], tradeable: true
  }),
  LM('lw2_n02', '꼬마 거울 방패병', 'neutral', 0, 0, 3, 'paladin', '<b>도발</b>, <b>반사</b>, <b>천상의 보호막</b>', {
    keywords: ['taunt', 'reflect', 'divineShield']
  }),
  LS('lw2_n03', '시간의 모래시계', 'neutral', 0, 'vesper', '<b>교환성</b>. 카드를 1장 뽑고 방어도 +2를 얻습니다.', { type: 'armor_draw', armor: 2, draw: 1 }, { tradeable: true }),
  LM('lw2_n04', '공허의 새끼 촉수', 'neutral', 0, 1, 1, 'void', '<b>돌진</b>, <b>환생</b>, <b class="kw-bleed">출혈 1</b>', {
    keywords: ['charge', 'reborn'], bleed: 1
  }),

  LM('lw2_n05', '황금 검객 미니 무사시', 'neutral', 1, 2, 1, 'edge', '<b>돌진</b>, <b>천상의 보호막</b>, <b class="kw-crit">치명</b>', {
    keywords: ['charge', 'divineShield', 'critical']
  }),
  LM('lw2_n06', '별빛 도서관 사서 알파', 'neutral', 1, 1, 2, 'sanctum', '<b>교환성</b>, <b>✨ 마법폭주:</b> 카드를 2장 뽑습니다!', {
    keywords: ['spellburst'], tradeable: true, spellburst: { type: 'draw', amount: 2 }
  }),
  LM('lw2_n07', '독침 암살요정 팅커', 'neutral', 1, 1, 1, 'night', '<b>속공</b>, <b>독성</b>, <b>천상의 보호막</b>', {
    keywords: ['rush', 'poisonous', 'divineShield']
  }),
  LM('lw2_n08', '선혈의 박쥐 군주', 'neutral', 1, 2, 2, 'dkWlk', '야수. <b>생명력 흡수</b>, <b class="kw-bleed">출혈 2</b>', {
    tribe: 'beast', keywords: ['lifesteal'], bleed: 2
  }),
  LM('lw2_n09', '새끼 별빛 용 오닉시아', 'neutral', 1, 2, 2, 'dragon', '용족. <b>환생</b>. <b>함성:</b> 무작위 적에게 피해 1!', {
    tribe: 'dragon', keywords: ['reborn'], battlecry: { type: 'random_enemy_dmg', amount: 1 }
  }),
  LW('lw2_n10', '성계의 첫 검 프라임', 'neutral', 1, 2, 2, 'excal', '<b class="kw-crit">치명</b>. 공격 시 영웅 생명력 +2 회복!', {
    keywords: ['critical'], onAttackHeal: 2
  }),

  LM('lw2_n11', '침묵의 마법 올빼미 대왕', 'neutral', 2, 2, 3, 'vesper', '야수. <b>교환성</b>, <b>은신</b>. <b>함성:</b> 무작위 적 하수인을 <b>침묵</b>시킵니다!', {
    tribe: 'beast', keywords: ['stealth'], tradeable: true, battlecry: { type: 'silence_random' }
  }),
  LM('lw2_n12', '강철 산성 수액왕', 'neutral', 2, 3, 2, 'axe', '<b>교환성</b>, <b>환생</b>. <b>함성:</b> 상대 무기 파괴!', {
    keywords: ['reborn'], tradeable: true, battlecry: { type: 'destroy_enemy_weapon' }
  }),
  LM('lw2_n13', '별빛 쌍둥이 수호자', 'neutral', 2, 2, 2, 'sera', '<b>도발</b>, <b>반사</b>. <b>함성:</b> 내 복사본을 1기 소환합니다!', {
    keywords: ['taunt', 'reflect'], battlecry: { type: 'summon_self_copy' }
  }),
  LM('lw2_n14', '황혼의 치명 사수 레인', 'neutral', 2, 3, 2, 'ignis', '<b>은신</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 턴 종료 시 무작위 적 피해 2!', {
    keywords: ['stealth', 'critical'], bleed: 2, endOfTurnDmg: 2
  }),
  LM('lw2_n15', '성좌의 경매인 미니 가젯잔', 'neutral', 2, 2, 3, 'astra', '<b>은신</b>. 내가 주문을 시전할 때마다 카드를 1장 뽑습니다!', {
    keywords: ['stealth'], onSpellCastDraw: 1
  }),

  LM('lw2_n16', '꼬마 거수: 아기 리바이어던', 'neutral', 3, 2, 3, 'colBeh', '<b>⚡ 미니 거수 +1</b>, <b>도발</b>. 소환 시 3/4 속공·천보 집게발 1기 동시 소환!', {
    keywords: ['taunt'], colossalTokens: ['tok_col_claw']
  }),
  LM('lw2_n17', '꼬마 거수: 아기 공허 히드라', 'neutral', 3, 2, 3, 'colHyd', '<b>⚡ 미니 거수 +1</b>, <b class="kw-crit">치명</b>. 소환 시 4/3 치명·출혈 히드라 머리 1기 동시 소환!', {
    keywords: ['critical'], colossalTokens: ['tok_col_head']
  }),
  LM('lw2_n18', '태양의 대장장이 솔라리스', 'neutral', 3, 3, 4, 'helios', '<b>천상의 보호막</b>, <b>반사</b>. 턴 종료 시 다른 모든 아군 +1/+1!', {
    keywords: ['divineShield', 'reflect'], endOfTurnBuffAllies: { atk: 1, hp: 1 }
  }),
  LM('lw2_n19', '황혼의 현자 타우릿산 Jr.', 'neutral', 3, 3, 4, 'twGod', '<b>교환성</b>. 턴 종료 시 내 손의 모든 카드 비용 -1!', {
    tradeable: true, endOfTurnDiscountHand: 1
  }),
  LM('lw2_n20', '성계 리치 프린스 미니', 'neutral', 3, 3, 5, 'archZero', '<b>도발</b>, <b>환생</b>. 턴 종료 시 강력한 죽음의 기사 카드 1장 생성!', {
    keywords: ['taunt', 'reborn'], endOfTurnDkCard: true
  })
];

export const LOW_COST_LEGENDARIES_WAVE2 = Object.fromEntries(LIST.map(c => [c.id, c]));
