// ASTRAL HEARTH v13.0.0 — CATACLYSM: SHATTERED COSMOS
// 5 Integrated Endgame & Variety Systems:
//   1. 3x 4-Phase Cataclysm Superbosses (HP 160~220, Mythic-ready custom deck challenges!)
//   2. 12x Cosmic Anomalies (Toggleable global match mutators +25% Gold & Star Shards!)
//   3. 12-Node Constellation Talent Tree (3 branches x 4 nodes x 3 levels = 36 upgrades)
//   4. 10-Wave Survival Gauntlet (Persistent HP/Armor + Supply Boons between waves!)
//   5. Starlight Fortune Wheel & 6 Daily Bounty Contracts

import { CLASSES, CARDS, COLLECTIBLE_CARDS, DEFAULT_DECKS } from './cards.js';
import { DUNGEON_RELICS } from './dungeonSystem.js';
import { rollPackCards, getOwnedCount } from './collectionSystem.js';

// ==================== 1. 12 COSMIC ANOMALIES ====================
export const COSMIC_ANOMALIES = [
  { id: 'anom_double_draw',     icon: '📚', name: '쌍둥이 성운',     color: '#63d2ff', bonusGoldPct: 25, desc: '매 턴 시작 시 양측 영웅이 카드를 2장씩 뽑습니다!' },
  { id: 'anom_mana_overdrive',  icon: '⚡', name: '초신성 가속',     color: '#ffd24d', bonusGoldPct: 25, desc: '양측 시작 마나 +3, 최대 마나 수정 상한이 15로 확장됩니다!' },
  { id: 'anom_spell_echo',      icon: '🔮', name: '비전 메아리',     color: '#c87cff', bonusGoldPct: 25, desc: '매 턴 처음 시전하는 주문이 0코스트 메아리 복사본으로 손에 1장 추가됩니다!' },
  { id: 'anom_giant_blood',     icon: '🛡️', name: '거신의 혈통',     color: '#6ef09c', bonusGoldPct: 25, desc: '양측 영웅이 최대 체력 +25, 방어도 +15 상태로 대전 시작!' },
  { id: 'anom_crit_storm',      icon: '💥', name: '치명 폭풍',       color: '#ff6d6d', bonusGoldPct: 25, desc: '모든 카드에 [치명]이 부여되며, 치명 확률이 50%로 폭증합니다!' },
  { id: 'anom_blood_moon',      icon: '🩸', name: '핏빛 개기월식',   color: '#ff3d6e', bonusGoldPct: 25, desc: '매 턴 종료 시 양측 영웅 출혈 +1 & 전장 모든 하수인 공격력 +1!' },
  { id: 'anom_cost_chaos',      icon: '🎲', name: '시공 비용 왜곡',  color: '#ff9f43', bonusGoldPct: 25, desc: '매 턴 시작 시 손패 모든 카드의 비용이 1~5 무작위(원래 비용 이하)로 변합니다!' },
  { id: 'anom_titan_blessing',  icon: '⚜️', name: '티탄의 축복',     color: '#ffe078', bonusGoldPct: 25, desc: '전장에 소환되는 모든 하수인이 +2/+2와 [천상의 보호막]을 얻습니다!' },
  { id: 'anom_hero_power_zero', icon: '👑', name: '권능 해방',       color: '#7aa7ff', bonusGoldPct: 25, desc: '양측 영웅 능력 비용이 0 마나가 됩니다!' },
  { id: 'anom_void_pulse',      icon: '🌌', name: '공허 맥동',       color: '#b85cff', bonusGoldPct: 25, desc: '매 3턴마다 전장에 [공허(5턴 · 하수인 체력 흡수)]가 자동 개방됩니다!' },
  { id: 'anom_lifesteal_aura',  icon: '💚', name: '생명력 범람',     color: '#4de8a4', bonusGoldPct: 25, desc: '전장의 모든 하수인이 [생명력 흡수]를 가집니다!' },
  { id: 'anom_deathrattle_rush',icon: '💨', name: '질풍노도',       color: '#5ce1e6', bonusGoldPct: 25, desc: '소환되는 모든 하수인이 [속공]을 얻어 즉시 하수인 교전이 벌어집니다!' }
];

export function getAnomalyById(id) {
  return COSMIC_ANOMALIES.find(a => a.id === id) || null;
}

// ==================== 2. 3x 4-PHASE CATACLYSM SUPERBOSSES ====================
export const CATACLYSM_BOSSES = [
  {
    id: 'cat_boss_deathwing',
    name: '🌋 대격변 파괴룡 데스윙 Ω',
    subtitle: 'CATACLYSM BOSS I · 4-PHASE DRAGON LORD',
    classId: 'warrior',
    aiDiff: 'celestial',
    hp: 160,
    armor: 25,
    bonusMana: 1,
    portrait: './assets/art/card_dragon.jpg',
    color: '#ff5233',
    banter: '대지를 가르고 성좌를 불태우리라!! 이것이 대격변이다!!',
    firstClearGold: 1500,
    firstClearDust: 1200,
    firstClearShards: 220,
    grantMythicVaultPack: true,
    heroPower: {
      id: 'hp_cat_dw_1', name: '대격변의 숨결', cost: 2, needsTarget: false,
      desc: '모든 플레이어 하수인 피해 2 & 적 영웅 피해 2!',
      effect: { type: 'cat_deathwing_p1' }
    },
    phases: [
      { phase: 1, hpText: '160 → 121', desc: '대격변의 숨결(광역 2딜 + 영웅 2딜)로 지속 압박' },
      { phase: 2, threshold: 120, hpText: '120 → 81', title: '🌋 PHASE 2: 대지 분열!!', desc: '전장 모든 하수인 파괴 + 6/6 용암 비룡 2기 강림!' },
      { phase: 3, threshold: 80,  hpText: '80 → 41',  title: '🔥 PHASE 3: 흑요석 갑각 각성!!', desc: '방어도 +25 · 7/3 파괴자의 용발톱 장착 · 영능 광역 3딜 강화!' },
      { phase: 4, threshold: 40,  hpText: '40 → 0',   title: '☄️ PHASE 4: 종말의 대격변!!', desc: '전장 [공허(공 14)] 강제 발동 · 방어도 +20 · 8/8 파괴룡 소환!' }
    ]
  },
  {
    id: 'cat_boss_murozond',
    name: '⏳ 시공 붕괴자 무르도즈노 Ω',
    subtitle: 'CATACLYSM BOSS II · 4-PHASE INFINITE ASPECT',
    classId: 'mage',
    aiDiff: 'celestial',
    hp: 180,
    armor: 30,
    bonusMana: 2,
    portrait: './assets/art/titan_norgannon.jpg',
    color: '#4ce8ff',
    banter: '무한한 시간선 어디에도 네 승리는 존재하지 않는다!',
    firstClearGold: 1800,
    firstClearDust: 1500,
    firstClearShards: 280,
    grantMythicVaultPack: true,
    heroPower: {
      id: 'hp_cat_mur_1', name: '시간 역행', cost: 2, needsTarget: false,
      desc: '방어도 +4, 카드 1장 드로우 & 적 영웅 피해 2!',
      effect: { type: 'cat_murozond_p1' }
    },
    phases: [
      { phase: 1, hpText: '180 → 136', desc: '시간 역행으로 방어·패 수급하며 주문 폭격' },
      { phase: 2, threshold: 135, hpText: '135 → 91', title: '❄️ PHASE 2: 시간 정지!!', desc: '플레이어 전장 전체 빙결 · 보스 마나 +2 · 5/5 시간 파수꾼 2기!' },
      { phase: 3, threshold: 90,  hpText: '90 → 46',  title: '⏳ PHASE 3: 시공 왜곡!!', desc: '방어도 +30 · 다음 턴 플레이어 주문 세금 +2 · 7/7 시공 용군주!' },
      { phase: 4, threshold: 45,  hpText: '45 → 0',   title: '🌌 PHASE 4: 무한의 종말!!', desc: '생명력 +20 회복 · 방어도 +25 · 영능 [종말의 시간폭풍] 각성!' }
    ]
  },
  {
    id: 'cat_boss_archon_cataclysm',
    name: '👁️🌌 절대신 아콘 CATACLYSM',
    subtitle: 'FINAL SUPERBOSS · 4-PHASE MYTHIC ENDGAME',
    classId: 'boss_lich',
    aiDiff: 'celestial',
    hp: 220,
    armor: 40,
    bonusMana: 3,
    portrait: './assets/art/boss_archon.jpg',
    color: '#ff42b8',
    banter: '신화의 권능마저 부숴주마. 부서진 성좌 앞에서 무릎 꿇어라!!',
    firstClearGold: 2500,
    firstClearDust: 3200,
    firstClearShards: 450,
    grantGuaranteedMythic: true,
    heroPower: {
      id: 'hp_cat_arc_1', name: '성좌 소멸', cost: 2, needsTarget: false,
      desc: '적 영웅에게 피해 3 & 3/3 공허 수호병 소환!',
      effect: { type: 'cat_archon_p1' }
    },
    phases: [
      { phase: 1, hpText: '220 → 166', desc: '시작 마나 +5 · 성좌 소멸과 최상위 아콘 덱 압박' },
      { phase: 2, threshold: 165, hpText: '165 → 111', title: '🌌 PHASE 2: 대격변 절대 공허!!', desc: '전장 [공허(초기 공 15)] 즉시 발동 + 방어도 +20!' },
      { phase: 3, threshold: 110, hpText: '110 → 56',  title: '👁️ PHASE 3: 창세의 낫 강림!!', desc: '플레이어 하수인 전체 피해 6 · 8/3 창세의 낫 장착 · 삼두 히드라 소환!' },
      { phase: 4, threshold: 55,  hpText: '55 → 0',    title: '💥 PHASE 4: 신격 초월 CATACLYSM!!', desc: '방어도 +35 · 영능 [종말 심판(방어관통 4딜+4/4 소환)] 초각성!' }
    ]
  },
  {
    id: 'cat_boss_sargeras',
    name: '🔥 천공 파괴신 사르게라스 Ω',
    subtitle: 'CATACLYSM BOSS IV · 4-PHASE BURNING LEGION TITAN',
    classId: 'warlock',
    aiDiff: 'celestial',
    hp: 200,
    armor: 35,
    bonusMana: 2,
    portrait: './assets/art/titan_sargeras.jpg',
    color: '#ff6a2b',
    banter: '불타는 군단의 업화가 온 우주를 잿더미로 만들리라!!',
    firstClearGold: 2000,
    firstClearDust: 2000,
    firstClearShards: 350,
    grantMythicVaultPack: true,
    heroPower: {
      id: 'hp_cat_sarg_1', name: '군단 소집', cost: 2, needsTarget: false,
      desc: '3/3 도발·생명력 흡수 지옥 수호악마 소환 & 적 영웅 피해 2!',
      effect: { type: 'cat_sargeras_p1' }
    },
    phases: [
      { phase: 1, hpText: '200 → 151', desc: '지옥 수호악마 소환과 화염 군단 덱으로 지속 압박' },
      { phase: 2, threshold: 150, hpText: '150 → 101', title: '🔥 PHASE 2: 불타는 군단 침공!!', desc: '플레이어 하수인 전체 피해 3 & 5/5 지옥불 정령 2기 강림!' },
      { phase: 3, threshold: 100, hpText: '100 → 51',  title: '⚔️ PHASE 3: 파괴자의 대검 고르샬라크!!', desc: '방어도 +30 · 8/3 고르샬라크(치명·출혈3) 장착 · 영능 광역 3딜 강화!' },
      { phase: 4, threshold: 50,  hpText: '50 → 0',    title: '☄️ PHASE 4: 성좌 소각 Ω!!', desc: '방어도 +30 · 전장 [공허(공 14)] 개방 · 9/9 지옥 거수 강림!' }
    ]
  }
];

// ==================== CUSTOM CARD FORGE FAIR BALANCE CALCULATOR ====================
export function evaluateCustomCardBalance(spec = {}) {
  const type = spec.type || 'minion';
  const cost = Math.max(0, Math.min(10, Number(spec.cost) || 0));
  const atk = Math.max(0, Number(spec.atk) || 0);
  const hp = Math.max(1, Number(spec.hp) || 1);
  const spellDamage = Math.max(0, Number(spec.spellDamage) || 0);
  const bleed = Math.max(0, Number(spec.bleed) || 0);
  const kws = Array.isArray(spec.keywords) ? spec.keywords : [];
  const fx = spec.fx || 'none';
  const n = Math.max(1, Number(spec.fxVal) || 1);

  let pts = 0;
  if (type === 'minion') {
    pts += (atk + hp - 1) / 2.1;
    pts += spellDamage * 1.1;
  } else if (type === 'weapon') {
    pts += (atk * Math.max(2, Math.min(6, hp))) / 2.6;
  } else if (type === 'location') {
    pts += Math.max(2, Math.min(6, hp)) * 0.75 + n * 0.65;
  } else if (type === 'hero') {
    pts += 4.5 + Math.min(15, hp) * 0.15 + Math.min(4, n) * 0.8;
  }

  const KW_WEIGHT = {
    charge: 2.4, windfury: 2.2, divineShield: 1.2, reborn: 1.2, poisonous: 1.2,
    lifesteal: 1.0, reflect: 1.0, critical: 1.0, spellburst: 1.1, rush: 0.8,
    stealth: 0.8, taunt: 0.5
  };
  for (const k of kws) pts += KW_WEIGHT[k] || 0;
  if (spec.tradeable) pts += 0.3;
  if (spec.magnetic) pts += 1.0;
  if (spec.frenzy) pts += 1.4;
  if (spec.outcast) pts += 1.1;
  if (spec.dormant) pts -= 1.0;
  pts += bleed * 0.65;

  const FX_WEIGHT = {
    none: 0,
    bc_draw: n * 1.35,
    bc_heal: n * 0.35,
    bc_drain: n * 0.85,
    bc_armor: n * 0.35,
    bc_corpses: n * 0.45,
    bc_jade: 1.8,
    bc_buff_all: n * 1.6,
    eot_dmg: n * 0.85,
    sp_dmg: n * 0.68,
    sp_aoe: n * 1.15,
    sp_destroy: 4.0,
    sp_draw: n * 1.4,
    sp_armor: n * 0.38 + 1.3,
    sp_heal_draw: n * 0.35 + 2.6
  };
  pts += FX_WEIGHT[fx] || 0;

  const recommendedCost = Math.max(0, Math.min(10, Math.round(pts)));
  const overBudget = pts - (cost + 1.25);
  const verdict = overBudget <= 0 ? 'fair' : overBudget <= 2.2 ? 'strong' : 'op';
  const totalKwCount = kws.filter(k => k !== 'bleed').length + (spec.magnetic ? 1 : 0) + (spec.frenzy ? 1 : 0) + (spec.outcast ? 1 : 0);
  return { powerPts: Number(pts.toFixed(1)), recommendedCost, overBudget: Number(overBudget.toFixed(1)), verdict, totalKwCount };
}

export const BALANCE_PATCH_NOTES_V131 = [
  {
    group: '⬆️ 상향 (BUFF · 약세 직업 구제)',
    color: '#52e698',
    items: [
      '흑마법사 (승률 25~32% → 44~52%): [공허 방랑자] 1/3→2/3, [화염 임프] 3/2 자해3→3/3 자해1, [죽음의 고리] 1딜→2딜, [임프 두목] 2/4→3/5, [지옥불길] 4코→3코, [영혼 착취] 5코 회복3→4코 회복6, [자락서스] 9코 6/6→8코 7/7',
      '사냥꾼 (승률 37% → 50%): [회색 늑대] 1/1→2/1, [길고양이] 1/1→2/1, [속사] 3딜→4딜, [독수리뿔 장궁] 3/2→3/3, [사냥개 조련사] 4/3→4/4, [사바나 사자] 6/5→6/6, [왕 크루쉬] 9코→8코',
      '사제 (승률 37% → 50~54%): [북녘골 성직자] 1/3→2/3, [어둠의 권능: 죽음] 3코→2코, [어둠의 이교도] 3/4→3/5, [신성한 폭발] 2딜/2회복→3딜/3회복, [예언자 벨렌] 7코 7/7→6코 6/7',
      '마법사 & 드루이드: [서리 정령] 3/6→4/6, [눈보라] 6코→5코 / [발톱의 드루이드] 4/6→5/6, [지식의 고대정령] 7코 5/5→6코 5/6'
    ]
  },
  {
    group: '⬇️ 하향 & 조정 (NERF / TUNE · 과강세 완화)',
    color: '#ff6d6d',
    items: [
      '죽음의 기사 (승률 72.5% → 46~51%): [시체 운반꾼] 1/3→1/2, [심장 강타·뼈분쇄기·패치워크] 무료 출혈 제거, [역병의 일격] 3딜→2딜, [강령 장의사] 2/3→2/2, [네루비안 장로] 3/3→3/2, [서리몰락 남작] 2/3→2/2, [선혈 흡혈귀] 4/4(+2/+2)→3/4(+2/+1), [영혼 포식 구울] 4/5→4/4, [서리고룡의 격노] 7코→8코, [군주 매로우가르] 5/6→4/5',
      '악마사냥꾼 (승률 60% → 50%): [지옥불 탄막] 1코→2코, [어둠날개 수호자] 2/2→1/2',
      '신화 초고속 주문 미세조정: [신화: 창세의 별빛 원천] 0코→1코, [대격변 신화: 영겁의 마력 특이점] 1코→2코 (강력한 위상은 그대로 유지!)'
    ]
  },
  {
    group: '⚖️ 시스템 밸런스 & 신규 엔드게임 보스',
    color: '#63f0ff',
    items: [
      '🛠 커스텀 카드 제작기 [⚖️ 공정 밸런스 모드] 기본 탑재! 실시간 파워 버짓 & 권장 마나 계산 (원하면 [🔓 샌드박스 무제한 모드] 체크해 기존처럼 0코 30/30 신 카드 제작 가능)',
      '🔥 제4 대격변 초월 보스 [천공 파괴신 사르게라스 Ω] 추가! (HP 200+방35 · 4페이즈 군단 티탄 보스)',
      '🛡️ 상대 AI/보스 덱에서 플레이어 커스텀 카드 및 덱 복사 완전 차단 (이제 내가 만든 커스텀 카드는 오직 나만 사용!)',
      '📊 440판 대칭 시뮬레이션(플래티넘 AI) 기준 전 11직업 승률 RMSE 5.28% 달성 (이상적 균형 오차권 진입!)'
    ]
  }
];

export function getCataclysmBossById(id) {
  return CATACLYSM_BOSSES.find(b => b.id === id) || CATACLYSM_BOSSES[0];
}

// ==================== 3. CONSTELLATION TALENT TREE (12 NODES x 3 LV = 36 UPGRADES) ====================
export const CONSTELLATION_TALENTS = [
  // Branch 1: Destruction (Offense)
  { id: 't_crit_mastery',   branch: 'offense', icon: '💥', name: '초신성 치명안', maxLv: 3, costs: [40, 80, 140], desc: (lv) => `내 모든 카드의 치명 확률 +${lv * 4}% (현재 +${lv * 4}%, 최대 +12%)` },
  { id: 't_spell_amp',      branch: 'offense', icon: '✨', name: '비전 성좌 증폭', maxLv: 3, costs: [50, 100, 180], desc: (lv) => lv >= 3 ? '영구 주문 공격력 +2 & 첫 주문 비용 (1) 감소!' : `영구 주문 공격력 +${Math.min(2, lv || 1)} (Lv.3 시 첫 주문 -1코)` },
  { id: 't_bleed_edge',     branch: 'offense', icon: '🩸', name: '심연의 절개술', maxLv: 3, costs: [40, 80, 140], desc: (lv) => `내가 부여하는 출혈 수치 +${lv} (최대 +3)` },
  { id: 't_opening_strike', branch: 'offense', icon: '☄️', name: '선제 유성 포격', maxLv: 3, costs: [60, 120, 200], desc: (lv) => `대전 시작 시 적 영웅에게 선제 피해 ${lv * 2} (최대 6)` },

  // Branch 2: Immortality (Defense)
  { id: 't_iron_will',      branch: 'defense', icon: '🛡️', name: '강철 성좌 갑주', maxLv: 3, costs: [40, 80, 140], desc: (lv) => `대전 시작 시 방어도 +${lv * 4} (최대 +12)` },
  { id: 't_vitality',       branch: 'defense', icon: '❤️', name: '불멸의 별빛 혈통', maxLv: 3, costs: [45, 90, 150], desc: (lv) => `대전 시작 최대 체력 +${lv * 3} (최대 +9)` },
  { id: 't_guardian_turn',  branch: 'defense', icon: '🔷', name: '성계 자동 보호막', maxLv: 3, costs: [55, 110, 180], desc: (lv) => `매 내 턴 종료 시 방어도 +${lv} 자동 획득 (최대 +3)` },
  { id: 't_sentinel_start', branch: 'defense', icon: '🗿', name: '태초의 수호병', maxLv: 3, costs: [65, 130, 210], desc: (lv) => `대전 시작 시 ${lv}/${lv + 2} 도발 수호병 1기 자동 소환! (최대 3/5 도발)` },

  // Branch 3: Cosmos & Fortune (Economy / Tempo)
  { id: 't_gold_rush',      branch: 'fortune', icon: '🪙', name: '황금 성좌의 축복', maxLv: 3, costs: [45, 90, 150], desc: (lv) => `모든 대전 승리 시 골드 보상 +${lv * 15}% (최대 +45%)` },
  { id: 't_dust_alchemy',   branch: 'fortune', icon: '🧪', name: '신비한 가루 연금', maxLv: 3, costs: [45, 90, 150], desc: (lv) => `모든 대전 승리 시 보너스 가루 +${lv * 15}✨ (최대 +45✨)` },
  { id: 't_mana_well',      branch: 'fortune', icon: '💎', name: '시공 마나 샘', maxLv: 3, costs: [80, 160, 260], desc: (lv) => lv === 0 ? 'Lv.1 시작 마나 +1 · Lv.2 첫 턴 1드로우 · Lv.3 시작 마나 +2!' : (lv === 1 ? '시작 마나 +1' : lv === 2 ? '시작 마나 +1 & 시작 추가 1드로우' : '시작 마나 +2 & 시작 추가 1드로우!') },
  { id: 't_mythic_fortune', branch: 'fortune', icon: '❖', name: '신화 성좌 공명', maxLv: 3, costs: [90, 180, 300], desc: (lv) => `❖ 신화 성좌 팩 확률 +${(lv * 0.5).toFixed(1)}%/슬롯 & 천장 ${15 - lv}팩으로 단축!` }
];

export function getTalentBonuses(profile) {
  const cat = ensureCataclysmProfile(profile);
  const lv = cat.talents || {};
  const active = cat.talentsEnabled !== false;
  const g = (id) => active ? (lv[id] || 0) : 0;
  const rawG = (id) => (lv[id] || 0); // economy / pack talents always active when unlocked
  return {
    enabled: active,
    critBonus: g('t_crit_mastery') * 0.04,
    spellDamage: Math.min(2, g('t_spell_amp')),
    firstSpellDiscount: g('t_spell_amp') >= 3 ? 1 : 0,
    bleedBonus: g('t_bleed_edge'),
    openingHeroDmg: g('t_opening_strike') * 2,
    startArmor: g('t_iron_will') * 4,
    startMaxHp: g('t_vitality') * 3,
    endTurnArmor: g('t_guardian_turn'),
    startSentinelLv: g('t_sentinel_start'),
    startManaBonus: g('t_mana_well') >= 3 ? 2 : (g('t_mana_well') >= 1 ? 1 : 0),
    startExtraDraw: g('t_mana_well') >= 2 ? 1 : 0,
    goldBonusPct: rawG('t_gold_rush') * 15,
    winBonusDust: rawG('t_dust_alchemy') * 15,
    mythicSlotBonus: rawG('t_mythic_fortune') * 0.005,
    mythicPityReduction: rawG('t_mythic_fortune')
  };
}

export function upgradeTalent(profile, talentId) {
  const cat = ensureCataclysmProfile(profile);
  const def = CONSTELLATION_TALENTS.find(t => t.id === talentId);
  if (!def) return { ok: false, msg: '존재하지 않는 재능입니다.' };
  const cur = cat.talents[talentId] || 0;
  if (cur >= def.maxLv) return { ok: false, msg: '이미 최대 레벨입니다!' };
  const cost = def.costs[cur];
  if ((cat.starShards || 0) < cost) return { ok: false, msg: `성좌 파편 부족 (${cost}⭐ 필요)` };
  cat.starShards -= cost;
  cat.talents[talentId] = cur + 1;
  return { ok: true, newLv: cur + 1, cost, msg: `⭐ [${def.name}] Lv.${cur + 1} 각성 완료!` };
}

export function resetTalents(profile) {
  const cat = ensureCataclysmProfile(profile);
  let refunded = 0;
  for (const def of CONSTELLATION_TALENTS) {
    const cur = cat.talents[def.id] || 0;
    for (let i = 0; i < cur; i++) refunded += def.costs[i] || 0;
    cat.talents[def.id] = 0;
  }
  cat.starShards = (cat.starShards || 0) + refunded;
  return { ok: true, refunded };
}

// ==================== 4. 10-WAVE CATACLYSM SURVIVAL GAUNTLET ====================
export const SURVIVAL_WAVES = [
  { wave: 1,  cls: 'hunter',      diff: 'gold',        hp: 26, armor: 0,  bonusMana: 0, name: 'W1 · 화염 정찰대',         gold: 60,  dust: 25,  shards: 15 },
  { wave: 2,  cls: 'rogue',       diff: 'platinum',    hp: 30, armor: 2,  bonusMana: 0, name: 'W2 · 균열 암살단',         gold: 75,  dust: 30,  shards: 18 },
  { wave: 3,  cls: 'mage',        diff: 'diamond',     hp: 34, armor: 4,  bonusMana: 0, name: 'W3 · 파편 비전술사',       gold: 90,  dust: 40,  shards: 22 },
  { wave: 4,  cls: 'paladin',     diff: 'diamond',     hp: 38, armor: 5,  bonusMana: 0, name: 'W4 · 타락한 성광기사',     gold: 110, dust: 45,  shards: 26 },
  { wave: 5,  cls: 'warlock',     diff: 'legend',      hp: 44, armor: 6,  bonusMana: 1, name: 'W5 · 심연의 소환군주',     gold: 140, dust: 60,  shards: 32 },
  { wave: 6,  cls: 'deathknight', diff: 'grandmaster', hp: 50, armor: 8,  bonusMana: 1, name: 'W6 · 아이스크라운 선봉장', gold: 165, dust: 70,  shards: 38 },
  { wave: 7,  cls: 'demonhunter', diff: 'challenger',  hp: 56, armor: 10, bonusMana: 1, name: 'W7 · 지옥불 추방군단장',   gold: 190, dust: 85,  shards: 45 },
  { wave: 8,  cls: 'shaman',      diff: 'mythic',      hp: 64, armor: 12, bonusMana: 2, name: 'W8 · 대격변 폭풍정령왕',   gold: 230, dust: 100, shards: 55 },
  { wave: 9,  cls: 'warrior',     diff: 'mythic',      hp: 74, armor: 14, bonusMana: 2, name: 'W9 · 흑요석 용군주 근위대', gold: 280, dust: 130, shards: 68 },
  { wave: 10, cls: 'boss_lich',   diff: 'celestial',   hp: 95, armor: 18, bonusMana: 2, name: 'W10 · 🌋 대격변 종말군주', gold: 500, dust: 300, shards: 150 }
];

export const SURVIVAL_BOONS = [
  { id: 'boon_full_heal',   icon: '💚', name: '성좌 샘물 치유',    desc: '영웅 체력 +18 회복 & 최대 체력 +5 영구 증가!' },
  { id: 'boon_fortress',    icon: '🛡️', name: '강철 보루 보강',    desc: '방어도 +16 계승 & 다음 전투 시작 시 자동 적용!' },
  { id: 'boon_relic_draft', icon: '🏆', name: '고대 유물 강탈',    desc: '무작위 미보유 전설 유물 1개 즉시 장착 + 체력 +6 회복!' },
  { id: 'boon_cat_supply',  icon: '🌋', name: '대격변 병기 보급',  desc: '강력한 대격변/전설 카드 2장을 내 생존 덱에 즉시 투입 + 체력 +8!' },
  { id: 'boon_mythic_aid',  icon: '❖', name: '신화 성좌 원군',     desc: '무작위 ❖ 신화 카드 1장을 이번 생존 런 덱에 임시 투입! (최대 2회)' }
];

export function startSurvivalRun(profile, classId, customDeckIds = null, deckLabel = null) {
  const cat = ensureCataclysmProfile(profile);
  const baseDeck = (Array.isArray(customDeckIds) && customDeckIds.length > 0)
    ? [...customDeckIds]
    : [...(DEFAULT_DECKS[classId] || DEFAULT_DECKS.mage)];
  const tBonus = getTalentBonuses(profile);
  const startMaxHp = 35 + (tBonus.startMaxHp || 0);
  cat.survivalRun = {
    classId,
    deckLabel: deckLabel || '기본 덱',
    wave: 1,
    hp: startMaxHp,
    maxHp: startMaxHp,
    armor: 5 + (tBonus.startArmor || 0),
    deck: baseDeck,
    relics: [],
    mythicAidsTaken: 0,
    status: 'fighting', // 'fighting' | 'pick_boon' | 'victory' | 'lost'
    boonChoices: [],
    totalGold: 0,
    totalDust: 0,
    totalShards: 0
  };
  return cat.survivalRun;
}

export function createSurvivalMatchOptions(profile) {
  const cat = ensureCataclysmProfile(profile);
  const run = cat.survivalRun;
  if (!run || run.status !== 'fighting') return null;
  const w = SURVIVAL_WAVES[Math.min(SURVIVAL_WAVES.length - 1, Math.max(0, run.wave - 1))];
  const cls = CLASSES[w.cls] || CLASSES.mage;
  return {
    matchMode: 'survival',
    survivalWave: run.wave,
    playerClass: run.classId,
    playerDeckIds: [...run.deck],
    playerRelics: [...run.relics],
    survivalCarry: { hp: run.hp, maxHp: run.maxHp, armor: run.armor },
    enemyClass: w.cls,
    aiDifficulty: w.diff,
    bossOverride: {
      heroName: w.name,
      portrait: cls.portrait,
      hp: w.hp,
      armor: w.armor,
      bonusMana: w.bonusMana,
      banter: `생존 건틀렛 제${w.wave}웨이브! 살아남을 수 있겠느냐!`
    },
    playerElo: profile.elo,
    enemyElo: 1300 + w.wave * 170
  };
}

export function recordSurvivalWaveResult(profile, didWin, endHp = null, endArmor = null) {
  const cat = ensureCataclysmProfile(profile);
  const run = cat.survivalRun;
  if (!run || run.status !== 'fighting') return null;
  const w = SURVIVAL_WAVES[Math.min(SURVIVAL_WAVES.length - 1, Math.max(0, run.wave - 1))];
  if (!didWin) {
    const cleared = run.wave - 1;
    if (cleared > (cat.survivalBestWave || 0)) cat.survivalBestWave = cleared;
    const consolation = 50 + cleared * 25;
    profile.gold += consolation;
    run.status = 'lost';
    return { won: false, waveReached: cleared, goldEarned: consolation, dustEarned: 0, shardsEarned: cleared * 5 };
  }

  profile.gold += w.gold;
  profile.dust += w.dust;
  cat.starShards = (cat.starShards || 0) + w.shards;
  run.totalGold += w.gold;
  run.totalDust += w.dust;
  run.totalShards += w.shards;
  if (run.wave > (cat.survivalBestWave || 0)) cat.survivalBestWave = run.wave;

  if (typeof endHp === 'number' && endHp > 0) run.hp = Math.min(run.maxHp, endHp);
  if (typeof endArmor === 'number' && endArmor >= 0) run.armor = Math.min(40, endArmor);

  if (run.wave >= SURVIVAL_WAVES.length) {
    run.status = 'victory';
    cat.survivalClears = (cat.survivalClears || 0) + 1;
    const bonusVaultPack = rollPackCards(profile, 'mythic_vault');
    return {
      won: true, completedAll: true, waveCleared: run.wave,
      goldEarned: w.gold, dustEarned: w.dust, shardsEarned: w.shards,
      bonusVaultPack
    };
  }

  const eligibleBoons = SURVIVAL_BOONS.filter(b => !(b.id === 'boon_mythic_aid' && (run.mythicAidsTaken || 0) >= 2));
  run.boonChoices = [...eligibleBoons].sort(() => Math.random() - 0.5).slice(0, 3).map(b => b.id);
  run.status = 'pick_boon';
  return { won: true, completedAll: false, waveCleared: run.wave, goldEarned: w.gold, dustEarned: w.dust, shardsEarned: w.shards };
}

export function pickSurvivalBoon(profile, boonId) {
  const cat = ensureCataclysmProfile(profile);
  const run = cat.survivalRun;
  if (!run || run.status !== 'pick_boon') return null;
  let notice = '';
  if (boonId === 'boon_full_heal') {
    run.maxHp += 5;
    run.hp = Math.min(run.maxHp, run.hp + 18);
    notice = `💚 체력 회복 (${run.hp}/${run.maxHp})`;
  } else if (boonId === 'boon_fortress') {
    run.armor += 16;
    notice = `🛡️ 방어도 +16 (계승 방어도 ${run.armor})`;
  } else if (boonId === 'boon_relic_draft') {
    const avail = DUNGEON_RELICS.filter(r => !run.relics.includes(r.id));
    if (avail.length > 0) {
      const picked = avail[Math.floor(Math.random() * avail.length)];
      run.relics.push(picked.id);
      notice = `🏆 유물 [${picked.name}] 장착!`;
    }
    run.hp = Math.min(run.maxHp, run.hp + 6);
  } else if (boonId === 'boon_cat_supply') {
    const pool = COLLECTIBLE_CARDS.filter(c => (c.classId === run.classId || c.classId === 'neutral') && (c.set === 'cataclysm60' || c.rarity === 'legendary') && c.rarity !== 'mythic');
    for (let i = 0; i < 2 && pool.length > 0; i++) {
      const c = pool[Math.floor(Math.random() * pool.length)];
      run.deck.push(c.id);
    }
    run.hp = Math.min(run.maxHp, run.hp + 8);
    notice = '🌋 대격변·전설 카드 2장 보급 + 체력 +8!';
  } else if (boonId === 'boon_mythic_aid') {
    const mPool = COLLECTIBLE_CARDS.filter(c => c.rarity === 'mythic' && (c.classId === run.classId || c.classId === 'neutral'));
    if (mPool.length > 0) {
      const m = mPool[Math.floor(Math.random() * mPool.length)];
      run.deck.push(m.id);
      run.mythicAidsTaken = (run.mythicAidsTaken || 0) + 1;
      notice = `❖ 신화 원군 [${m.name}] 합류!`;
    }
  }
  run.boonChoices = [];
  run.wave += 1;
  run.status = 'fighting';
  return { run, notice };
}

export function abandonSurvivalRun(profile) {
  const cat = ensureCataclysmProfile(profile);
  cat.survivalRun = null;
}

// ==================== 5. STARLIGHT FORTUNE WHEEL & DAILY BOUNTIES ====================
export const WHEEL_PRIZES = [
  { id: 'gold_250',    weight: 26, icon: '🪙', label: '250 골드',             color: '#ffd24d', apply: (p) => { p.gold += 250; return '🪙 +250G 획득!'; } },
  { id: 'dust_220',    weight: 24, icon: '✨', label: '220 가루',             color: '#88d4ff', apply: (p) => { p.dust += 220; return '✨ +220 가루 획득!'; } },
  { id: 'shards_90',   weight: 20, icon: '⭐', label: '90 성좌 파편',         color: '#c98cff', apply: (p, cat) => { cat.starShards += 90; return '⭐ +90 성좌 파편 획득!'; } },
  { id: 'cat_pack',    weight: 14, icon: '🌋', label: '대격변 팩 1개 즉시 개봉', color: '#ff7043', apply: (p) => { const cards = rollPackCards(p, 'cataclysm60'); return `🌋 대격변 팩 개봉 완료! (${cards.map(x => x.card.name).slice(0, 2).join(', ')} 등 5장)`; } },
  { id: 'gold_750',    weight: 8,  icon: '💰', label: '750G 잭팟!',           color: '#ffe875', apply: (p) => { p.gold += 750; return '💰 대박! +750G 획득!'; } },
  { id: 'dust_650',    weight: 5,  icon: '💎', label: '650 가루 잭팟!',       color: '#6cf0ff', apply: (p) => { p.dust += 650; return '💎 대박! +650 가루 획득!'; } },
  { id: 'mythic_pack', weight: 3,  icon: '❖', label: '❖ 신화 성좌 팩 (500G급!)', color: '#ff49b6', apply: (p) => { const cards = rollPackCards(p, 'mythic_vault'); const gotM = cards.find(x => x.card.rarity === 'mythic'); return gotM ? `❖ 초특급 대박!! 신화 카드 [${gotM.card.name}] 강림!!` : `❖ 신화 성좌 팩 무료 개봉 완료! (${cards.length}장 해금/환원)`; } }
];

export const BOUNTY_POOL = [
  { id: 'bnt_win_anom',     icon: '☄️', name: '변칙 지배자',     desc: '아무 [이상 현상]을 켠 상태로 대전 1승',        target: 1, gold: 220, dust: 120, shards: 60 },
  { id: 'bnt_crit_5',       icon: '💥', name: '초신성 연쇄치명', desc: '누적 치명타 5회 발동',                         target: 5, gold: 200, dust: 100, shards: 50 },
  { id: 'bnt_cat_card',     icon: '🌋', name: '대격변 소환사',   desc: '[대격변] 카드 또는 신화 카드 2회 사용',         target: 2, gold: 250, dust: 140, shards: 70 },
  { id: 'bnt_fast_win',     icon: '⚡', name: '광속 결착',       desc: '6턴 이하로 대전 승리 1회',                      target: 1, gold: 260, dust: 150, shards: 75 },
  { id: 'bnt_survive_wave', icon: '🛡️', name: '불굴의 생존자',   desc: '생존 건틀렛 웨이브 2회 돌파',                   target: 2, gold: 240, dust: 130, shards: 65 },
  { id: 'bnt_boss_slayer',  icon: '🐉', name: '신격 토벌자',     desc: '레이드 또는 대격변 보스 1회 격파',              target: 1, gold: 350, dust: 220, shards: 110 }
];

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function ensureCataclysmProfile(profile) {
  if (!profile.cataclysm || typeof profile.cataclysm !== 'object') {
    profile.cataclysm = {};
  }
  const c = profile.cataclysm;
  if (typeof c.starShards !== 'number' || Number.isNaN(c.starShards)) c.starShards = 0;
  if (!c.talents || typeof c.talents !== 'object') c.talents = {};
  if (typeof c.talentsEnabled !== 'boolean') c.talentsEnabled = true;
  if (typeof c.activeAnomaly !== 'string') c.activeAnomaly = null;
  if (!Array.isArray(c.clearedBosses)) c.clearedBosses = [];
  if (typeof c.survivalBestWave !== 'number') c.survivalBestWave = 0;
  if (typeof c.survivalClears !== 'number') c.survivalClears = 0;
  if (typeof c.wheelSpins !== 'number') c.wheelSpins = 0;
  if (!Array.isArray(c.bounties) || c.bounties.length === 0) {
    c.bounties = BOUNTY_POOL.slice(0, 3).map(b => ({ id: b.id, progress: 0, claimed: false }));
  }

  // One-time v13.0.0 Cataclysm Celebration Grant (+1,500G, +1,000 Dust, +150 Star Shards!)
  if (!profile.v130CataclysmGrant) {
    profile.v130CataclysmGrant = true;
    profile.gold = (profile.gold || 0) + 1500;
    profile.dust = (profile.dust || 0) + 1000;
    c.starShards += 150;
  }
  return c;
}

export function canFreeSpinWheel(profile) {
  const cat = ensureCataclysmProfile(profile);
  return cat.lastFreeSpinDay !== todayKey();
}

export function spinStarlightWheel(profile) {
  const cat = ensureCataclysmProfile(profile);
  const free = canFreeSpinWheel(profile);
  if (free) {
    cat.lastFreeSpinDay = todayKey();
  } else {
    if ((profile.gold || 0) < 150) return { ok: false, msg: '골드가 부족합니다! (추가 스핀 150G)' };
    profile.gold -= 150;
  }
  const totalW = WHEEL_PRIZES.reduce((s, p) => s + p.weight, 0);
  let r = Math.random() * totalW;
  let picked = WHEEL_PRIZES[0];
  for (const pr of WHEEL_PRIZES) {
    r -= pr.weight;
    if (r <= 0) { picked = pr; break; }
  }
  const msg = picked.apply(profile, cat);
  cat.wheelSpins = (cat.wheelSpins || 0) + 1;
  cat.lastWheelResult = { id: picked.id, icon: picked.icon, label: picked.label, msg, wasFree: free };
  return { ok: true, prize: picked, msg, wasFree: free };
}

export function recordCataclysmBossResult(profile, bossId, didWin) {
  const cat = ensureCataclysmProfile(profile);
  const boss = getCataclysmBossById(bossId);
  if (!didWin) {
    profile.gold += 80;
    cat.starShards += 15;
    return { won: false, firstClear: false, goldEarned: 80, dustEarned: 0, shardsEarned: 15 };
  }
  const firstClear = !cat.clearedBosses.includes(bossId);
  let goldEarned = 350;
  let dustEarned = 200;
  let shardsEarned = 75;
  let guaranteedMythicCard = null;
  let bonusPack = null;

  if (firstClear) {
    cat.clearedBosses.push(bossId);
    goldEarned = boss.firstClearGold || 1500;
    dustEarned = boss.firstClearDust || 1200;
    shardsEarned = boss.firstClearShards || 220;
    if (boss.grantMythicVaultPack) {
      bonusPack = rollPackCards(profile, 'mythic_vault');
    }
    if (boss.grantGuaranteedMythic) {
      const mythics = COLLECTIBLE_CARDS.filter(c => c.rarity === 'mythic');
      const unowned = mythics.filter(c => getOwnedCount(profile, c.id) === 0);
      const pool = unowned.length > 0 ? unowned : mythics;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      if (chosen) {
        profile.collection[chosen.id] = 1;
        guaranteedMythicCard = chosen;
      }
    }
  }
  profile.gold += goldEarned;
  profile.dust += dustEarned;
  cat.starShards += shardsEarned;
  return { won: true, firstClear, goldEarned, dustEarned, shardsEarned, guaranteedMythicCard, bonusPack };
}

export function applyMatchToCataclysm(profile, didWin, meta = {}) {
  const cat = ensureCataclysmProfile(profile);
  const tBonus = getTalentBonuses(profile);
  const mode = meta.matchMode || 'ranked';
  const stats = meta.matchStats || {};
  const hasAnom = !!meta.anomalyId;

  // Earn Star Shards from every match (+25% with Anomaly!)
  let shardsEarned = didWin ? (mode === 'cataclysm_boss' ? 40 : 25) : 8;
  if (hasAnom && didWin) shardsEarned = Math.round(shardsEarned * 1.25);
  cat.starShards += shardsEarned;

  // Apply Talent Economy Bonuses & Anomaly +25% Gold Bonus!
  let bonusGold = 0;
  let bonusDust = 0;
  if (didWin) {
    const pct = (tBonus.goldBonusPct || 0) + (hasAnom ? 25 : 0);
    if (pct > 0) bonusGold = Math.round(120 * (pct / 100));
    bonusDust = tBonus.winBonusDust || 0;
    if (bonusGold > 0) profile.gold += bonusGold;
    if (bonusDust > 0) profile.dust += bonusDust;
  }

  // Update Bounty progress
  for (const b of cat.bounties || []) {
    if (b.claimed) continue;
    const def = BOUNTY_POOL.find(x => x.id === b.id);
    if (!def) continue;
    if (b.id === 'bnt_win_anom' && didWin && hasAnom) b.progress += 1;
    else if (b.id === 'bnt_crit_5' && (stats.crits || 0) > 0) b.progress += stats.crits;
    else if (b.id === 'bnt_cat_card') b.progress += (stats.cataclysmsPlayed || 0) + (stats.mythicsPlayed || 0);
    else if (b.id === 'bnt_fast_win' && didWin && (meta.turns || 99) <= 6) b.progress += 1;
    else if (b.id === 'bnt_survive_wave' && didWin && mode === 'survival') b.progress += 1;
    else if (b.id === 'bnt_boss_slayer' && didWin && (mode === 'raid' || mode === 'cataclysm_boss')) b.progress += 1;
    b.progress = Math.min(def.target, b.progress);
  }

  return { shardsEarned, bonusGold, bonusDust };
}

export function claimBountyReward(profile, bountyId) {
  const cat = ensureCataclysmProfile(profile);
  const entry = (cat.bounties || []).find(b => b.id === bountyId);
  const def = BOUNTY_POOL.find(x => x.id === bountyId);
  if (!entry || !def || entry.claimed || entry.progress < def.target) return { ok: false };
  entry.claimed = true;
  profile.gold += def.gold;
  profile.dust += def.dust;
  cat.starShards += def.shards;
  return { ok: true, gold: def.gold, dust: def.dust, shards: def.shards };
}

export function rerollBounties(profile) {
  const cat = ensureCataclysmProfile(profile);
  const picked = [...BOUNTY_POOL].sort(() => Math.random() - 0.5).slice(0, 3);
  cat.bounties = picked.map(b => ({ id: b.id, progress: 0, claimed: false }));
  return cat.bounties;
}
