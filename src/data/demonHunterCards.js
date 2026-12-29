// ASTRAL HEARTH — Update 1 (v7.0): 11th Playable Class — Demon Hunter (악마사냥꾼) + Outcast (추방자) + 35 Cards!
// Includes 1-mana Hero Power, Legendary Hero Card, Legendary Location, Legendary Quest + Reward, Low-Cost Legendaries & 30-Card Starter Deck.

const ART = {
  dhHero: './assets/art/hero_dh_class.jpg',
  dhDk: './assets/art/dk_demonhunter.jpg',
  dhLoc: './assets/art/loc_black_temple.jpg',
  glaive: './assets/art/card_outcast_glaive.jpg',
  void: './assets/art/lc_void_eclipse.jpg',
  sac: './assets/art/card_human_sacrifice.jpg',
  starfall: './assets/art/quest_starfall.jpg',
  kagura: './assets/art/char_kagura.jpg',
  ignis: './assets/art/char_ignis.jpg',
  colHyd: './assets/art/col_hydra.jpg',
  colBeh: './assets/art/col_behemoth.jpg',
  dkWlk: './assets/art/dk_warlock.jpg',
  dkHun: './assets/art/dk_hunter.jpg',
  axe: './assets/art/card_axe.jpg',
  fire: './assets/art/card_fireball.jpg',
  dragon: './assets/art/card_dragon.jpg',
  archZero: './assets/art/raid_archon_zero.jpg',
  twGod: './assets/art/card_twilight_god.jpg'
};

export const DEMONHUNTER_CLASS = {
  demonhunter: {
    id: 'demonhunter',
    name: '악마사냥꾼',
    heroName: '지옥불 사냥꾼 일리아나',
    title: '검은 사원의 추방자',
    color: '#00e896',
    portrait: ART.dhHero,
    heroPower: {
      id: 'hp_demon_claws',
      name: '악마의 발톱',
      cost: 1,
      needsTarget: false,
      desc: '이번 턴에 내 영웅에게 공격력 +1을 부여합니다. (1마나 고속 영웅 능력!)',
      effect: { type: 'dh_claws', atk: 1 }
    }
  }
};

export const DEMONHUNTER_TOKENS = {
  tok_illidari_rush: {
    id: 'tok_illidari_rush', name: '일리다리 신병', classId: 'demonhunter', type: 'minion', rarity: 'free', cost: 1, atk: 1, hp: 1,
    keywords: ['rush'], uncollectible: true,
    art: ART.dhHero, desc: '<b>속공</b>'
  },
  tok_fel_demon: {
    id: 'tok_fel_demon', name: '지옥불 수호악마', classId: 'demonhunter', type: 'minion', rarity: 'rare', cost: 4, atk: 4, hp: 4,
    tribe: 'demon', keywords: ['taunt', 'lifesteal'], uncollectible: true,
    art: ART.dkWlk, desc: '악마. <b>도발</b>, <b>생명력 흡수</b>'
  },
  qr_demonhunter: {
    id: 'qr_demonhunter', name: '최종 추방자 일리아나 Ω', classId: 'demonhunter', type: 'minion', rarity: 'legendary', cost: 5, atk: 7, hp: 6,
    keywords: ['rush', 'lifesteal', 'critical'], bleed: 2, uncollectible: true,
    art: ART.dhDk,
    desc: '<b>퀘스트 보상!</b> <b>속공</b>, <b>생명력 흡수</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. <b>함성:</b> 영웅 공격력 +4 & 카드 3장 드로우!',
    battlecry: { type: 'dh_quest_finish', heroAtk: 4, draw: 3 }
  }
};

const M = (id, name, rarity, cost, atk, hp, artKey, desc, extra = {}) => ({
  id, name, classId: 'demonhunter', type: 'minion', rarity, cost, atk, hp,
  art: ART[artKey] || ART.dhHero, desc, isExpansion: false, set: 'dh_core', ...extra
});
const S = (id, name, rarity, cost, artKey, desc, effect, extra = {}) => ({
  id, name, classId: 'demonhunter', type: 'spell', rarity, cost,
  art: ART[artKey] || ART.void, desc, effect, isExpansion: false, set: 'dh_core', ...extra
});
const W = (id, name, rarity, cost, atk, dur, artKey, desc, extra = {}) => ({
  id, name, classId: 'demonhunter', type: 'weapon', rarity, cost, atk, dur,
  art: ART[artKey] || ART.glaive, desc, isExpansion: false, set: 'dh_core', ...extra
});

const LIST = [
  // ---- 0~1 Cost (8 cards, incl. 2 Low-Cost Legendaries + Quest!) ----
  S('dh_twin_slice', '이중 베기', 'common', 0, 'glaive', '이번 턴에 내 영웅에게 공격력 +1을 부여합니다. <b>추방자:</b> 공격력 +1 & 카드 1장 드로우!', { type: 'temp_hero_atk', amount: 1 }, { outcast: { heroAtk: 1, draw: 1 } }),
  S('dh_crimson_sigil', '진홍빛 인장', 'common', 1, 'void', '카드를 1장 뽑습니다. <b>추방자:</b> 비용 (0)으로 사용!', { type: 'draw', amount: 1 }, { outcast: { costReduce: 1 } }),
  M('dh_battlefiend', '전투마귀', 'common', 1, 2, 2, 'dkWlk', '악마. <b>함성:</b> 이번 턴 영웅 공격력 +1. <b>추방자:</b> +1/+1 획득!', { tribe: 'demon', battlecry: { type: 'temp_hero_atk', amount: 1 }, outcast: { bonusAtk: 1, bonusHp: 1 } }),
  S('dh_fel_barrage', '지옥불 탄막', 'common', 2, 'fire', '<b>교환성</b>. 무작위 적에게 피해 $2를 2회 줍니다.', { type: 'arcane_missiles', count: 2, dmg: 2 }, { tradeable: true }),
  M('dh_crimson_runner', '진홍빛 추적자', 'common', 1, 2, 1, 'kagura', '<b>속공</b>. <b>추방자:</b> <b>천상의 보호막</b> 획득 & 카드 1장 드로우!', { keywords: ['rush'], outcast: { draw: 1, bonusHp: 1 } }),
  S('dh_mana_burn', '마력 태우기', 'rare', 1, 'void', '<b class="kw-crit">치명</b>. 대상에게 피해 $2. <b>추방자:</b> 피해 +1 & 영웅 생명력 2 회복!', { type: 'damage', amount: 2 }, { needsTarget: true, targetFilter: 'any', keywords: ['critical'], outcast: { bonusDmg: 1, healHero: 2 } }),
  S('dh_quest_outcast', '📜 지옥불의 서약', 'legendary', 1, 'starfall', '<b>전설 퀘스트 (시작 손패!)</b> <b>추방자</b> 또는 공격 카드를 5회 사용 → 보상: 5코 7/6 [최종 추방자 일리아나 Ω]!', { type: 'start_quest', trigger: 'outcast', goal: 5, rewardId: 'qr_demonhunter', label: '추방자/공격 5회' }, { isQuest: true, isExpansion: true }),
  M('dh_leg_kurtrus_mini', '복수의 소년 커트루스', 'legendary', 1, 2, 2, 'dhHero', '<b>돌진</b>, <b class="kw-crit">치명</b>. <b>추방자:</b> <b>은신</b> + 공격력 +2!', { keywords: ['charge', 'critical'], isExpansion: true, set: 'low_leg', outcast: { bonusAtk: 2, grantStealth: true } }),

  // ---- 2 Cost (8 cards, incl. 2 Low-Cost Legendaries + Location!) ----
  S('dh_chaos_strike', '혼돈의 일격', 'common', 2, 'glaive', '이번 턴 내 영웅 공격력 +2 & 카드 1장 드로우. <b>추방자:</b> 공격력 +2 추가!', { type: 'dh_strike_draw', atk: 2, draw: 1 }, { outcast: { heroAtk: 2 } }),
  S('dh_spectral_sight', '영혼의 시야', 'common', 2, 'void', '카드를 1장 뽑습니다. <b>추방자:</b> 1장 더 뽑습니다!', { type: 'draw', amount: 1 }, { outcast: { draw: 1 } }),
  S('dh_immolation_aura', '제물의 오라', 'rare', 2, 'fire', '모든 적 하수인에게 피해 $2를 줍니다. <b>추방자:</b> 1 피해 추가!', { type: 'aoe_enemies', amount: 2 }, { outcast: { aoe: 1 } }),
  M('dh_umbral_wing', '어둠날개 수호자', 'common', 2, 1, 2, 'ignis', '악마. <b>함성:</b> 1/1 <b>속공</b> 일리다리 신병 2마리 소환!', { tribe: 'demon', battlecry: { type: 'summon_multiple', tokenId: 'tok_illidari_rush', count: 2 } }),
  W('dh_felblade_mini', '지옥불 단검', 'rare', 2, 2, 2, 'glaive', '<b class="kw-bleed">출혈 1</b>. <b>추방자:</b> 공격력 +1 & <b class="kw-crit">치명</b> 부여!', { bleed: 1, outcast: { bonusAtk: 1, grantCrit: true } }),
  M('dh_soul_shear', '영혼 수확자 시아', 'rare', 2, 2, 3, 'kagura', '<b>생명력 흡수</b>, <b>✨ 마법폭주:</b> 영웅 공격력 +2!', { keywords: ['lifesteal', 'spellburst'], spellburst: { type: 'hero_atk', amount: 2 } }),
  {
    id: 'dh_loc_black_temple', name: '검은 사원 첨탑', classId: 'demonhunter', type: 'location', rarity: 'legendary', cost: 2, dur: 3,
    art: ART.dhLoc, isExpansion: true, set: 'low_leg',
    desc: '<b>🏛️ 전설 장소 (내구도 3)</b>. 발동: 내 영웅 공격력 +2 & 1/1 <b>속공</b> 일리다리 2기 소환!',
    locEffect: { type: 'loc_black_temple' }
  },
  M('dh_leg_kayn_mini', '선봉대장 케인 선퓨리', 'legendary', 2, 3, 3, 'dhHero', '<b>돌진</b>, <b>반사</b>, <b class="kw-crit">치명</b>. <b>추방자:</b> 카드 1장 드로우!', { keywords: ['charge', 'reflect', 'critical'], isExpansion: true, set: 'low_leg', outcast: { draw: 1 } }),

  // ---- 3 Cost (7 cards, incl. 2 Low-Cost Legendaries!) ----
  S('dh_eye_beam', '안광', 'rare', 3, 'fire', '<b>생명력 흡수</b>. 대상에게 피해 $3. <b>추방자:</b> 비용 (1)로 감소!', { type: 'damage_lifesteal', amount: 3 }, { needsTarget: true, targetFilter: 'any', outcast: { costReduce: 2 } }),
  W('dh_aldrachi_warblades', '알드라치 전투검', 'rare', 3, 2, 3, 'glaive', '공격 시 내 영웅 생명력 +2 회복. <b class="kw-bleed">출혈 1</b>.', { onAttackHeal: 2, bleed: 1 }),
  M('dh_satyr_overseer', '사티로스 감독관', 'rare', 3, 4, 2, 'dkWlk', '악마. <b>속공</b>. <b>함성:</b> 1/1 <b>속공</b> 일리다리 2마리 소환!', { tribe: 'demon', keywords: ['rush'], battlecry: { type: 'summon_multiple', tokenId: 'tok_illidari_rush', count: 2 } }),
  S('dh_coordinated_strike', '협공 타격', 'common', 3, 'dhHero', '1/1 <b>속공</b> 일리다리 신병 2마리를 소환합니다. <b>추방자:</b> 1마리 추가!', { type: 'summon_multiple', tokenId: 'tok_illidari_rush', count: 2 }, { outcast: { summonToken: 'tok_illidari_rush', summonCount: 1 } }),
  M('dh_felguard_sentry', '지옥수호병 파수꾼', 'common', 3, 3, 5, 'dkWlk', '악마. <b>도발</b>, <b>환생</b>.', { tribe: 'demon', keywords: ['taunt', 'reborn'] }),
  M('dh_leg_altruis', '추방자 알트루이스', 'legendary', 3, 3, 4, 'kagura', '<b>속공</b>, <b>은신</b>, <b class="kw-bleed">출혈 2</b>. <b>추방자:</b> 모든 적 하수인 피해 2!', { keywords: ['rush', 'stealth'], bleed: 2, isExpansion: true, set: 'low_leg', outcast: { aoe: 2 } }),
  W('dh_leg_azzinoth', '쌍날검 아지노스', 'legendary', 3, 3, 3, 'glaive', '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 2</b>. 공격 시 생명력 +2 회복! <b>추방자:</b> 영웅 공격력 +2!', { keywords: ['critical'], bleed: 2, onAttackHeal: 2, isExpansion: true, set: 'low_leg', outcast: { heroAtk: 2 } }),

  // ---- 4~5 Cost (6 cards) ----
  M('dh_kayn_sunfury', '분노의 케인', 'epic', 4, 4, 5, 'dhHero', '<b>돌진</b>, <b>생명력 흡수</b>. <b>추방자:</b> 적 영웅에게 피해 3!', { keywords: ['charge', 'lifesteal'], isExpansion: true, outcast: { dmgEnemyHero: 3 } }),
  S('dh_chaos_nova', '혼돈의 회오리', 'rare', 4, 'fire', '모든 적 하수인에게 피해 $4를 줍니다. <b>추방자:</b> 비용 (1) 감소!', { type: 'aoe_enemies', amount: 4 }, { outcast: { costReduce: 1 } }),
  M('dh_raging_felscreamer', '분노한 지옥비명자', 'common', 4, 4, 4, 'ignis', '<b>도발</b>, <b>✨ 마법폭주:</b> 4/4 도발·생흡 지옥불 수호악마 소환!', { keywords: ['taunt', 'spellburst'], spellburst: { type: 'summon', tokenId: 'tok_fel_demon' } }),
  S('dh_skull_of_guldan', '굴단의 해골', 'epic', 5, 'sac', '카드를 3장 뽑습니다. <b>추방자:</b> 방어도 +4 & 뽑은 카드 비용 감소!', { type: 'dh_skull_draw', count: 3 }, { isExpansion: true, outcast: { gainArmor: 4, discountDrawn: 2 } }),
  M('dh_glaivebound_adept', '전투검 숙련자', 'rare', 5, 6, 4, 'kagura', '<b>함성:</b> 무작위 적에게 피해 4! <b>추방자:</b> <b class="kw-crit">치명</b> + 피해 2 추가!', { keywords: ['critical'], battlecry: { type: 'random_enemy_dmg', amount: 4 }, outcast: { dmgEnemyHero: 2 } }),
  M('dh_metamorph_fiend', '지옥불 군주 발라즈', 'epic', 5, 5, 5, 'dkWlk', '악마. <b>속공</b>, <b>생명력 흡수</b>, <b>반사</b>, <b class="kw-bleed">출혈 2</b>.', { tribe: 'demon', keywords: ['rush', 'lifesteal', 'reflect'], bleed: 2, isExpansion: true }),

  // ---- 6~9 Cost + Hero Card + Colossal (6 cards) ----
  M('dh_priestess_fury', '분노의 여사제', 'epic', 6, 6, 6, 'ignis', '악마. 턴 종료 시 무작위 적에게 총 5 피해!', { tribe: 'demon', endOfTurnDmg: 5, isExpansion: true }),
  M('dh_leg_xilag', '거수: 심연의 자일라그', 'legendary', 7, 5, 7, 'colHyd', '악마. <b>⚡ 거수 +2</b>, <b>생명력 흡수</b>. 소환 시 치명·출혈 히드라 머리 2기 동시 소환!', { tribe: 'demon', keywords: ['lifesteal'], colossalTokens: ['tok_col_head', 'tok_col_head'], isExpansion: true }),
  M('dh_hulking_overfiend', '거대한 대마귀', 'rare', 7, 7, 8, 'colBeh', '악마. <b>속공</b>, <b>질풍</b>, <b>환생</b>.', { tribe: 'demon', keywords: ['rush', 'windfury', 'reborn'], isExpansion: true }),
  {
    id: 'dk_demonhunter', name: '악마변신 일리아나', classId: 'demonhunter', type: 'hero', rarity: 'legendary', cost: 7,
    art: ART.dhDk, armorGain: 6, isExpansion: true, set: 'hero_dk',
    desc: '<b>👑 전설 영웅 교체 (+방어도 6)</b>. <b>함성:</b> 모든 적 하수인에게 피해 4 & 4/4 지옥불 악마 소환! 영웅 능력이 <b>[지옥불 탈태]</b>로 강화!',
    battlecry: { type: 'dh_hero_awake' },
    heroPower: {
      id: 'hp_dk_demonhunter', name: '지옥불 탈태', cost: 1, needsTarget: false,
      desc: '이번 턴 내 영웅 공격력 +3 & <b>생명력 2 회복</b>! (1마나!)',
      effect: { type: 'dk_dh_meta', atk: 3, heal: 2 }
    }
  },
  M('dh_pit_commander', '지옥군주 사령관', 'epic', 8, 7, 9, 'archZero', '악마. <b>도발</b>. 턴 종료 시 4/4 도발·생흡 악마 1기 소환!', { tribe: 'demon', keywords: ['taunt'], endOfTurnSummon: 'tok_fel_demon', isExpansion: true }),
  M('dh_leg_illidan_prime', '성계 배신자 일리단 프라임', 'legendary', 9, 8, 8, 'twGod', '악마. <b>돌진</b>, <b>생명력 흡수</b>, <b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 3</b>. <b>추방자:</b> 비용 (2) 감소!', { tribe: 'demon', keywords: ['charge', 'lifesteal', 'critical'], bleed: 3, isExpansion: true, outcast: { costReduce: 2 } })
];

export const DEMONHUNTER_CARDS = Object.fromEntries(LIST.map(c => [c.id, c]));

export const DEMONHUNTER_DEFAULT_DECK = [
  'dh_twin_slice', 'dh_twin_slice',
  'dh_crimson_sigil', 'dh_crimson_sigil',
  'dh_battlefiend', 'dh_battlefiend',
  'dh_crimson_runner', 'dh_crimson_runner',
  'dh_mana_burn', 'dh_mana_burn',
  'dh_chaos_strike', 'dh_chaos_strike',
  'dh_spectral_sight', 'dh_spectral_sight',
  'dh_immolation_aura', 'dh_immolation_aura',
  'dh_umbral_wing', 'dh_umbral_wing',
  'dh_felblade_mini', 'dh_felblade_mini',
  'dh_eye_beam', 'dh_eye_beam',
  'dh_aldrachi_warblades', 'dh_aldrachi_warblades',
  'dh_coordinated_strike', 'dh_coordinated_strike',
  'dh_felguard_sentry', 'dh_felguard_sentry',
  'dh_chaos_nova',
  'dh_glaivebound_adept'
];
