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
    group: '❓ v15.0.2 비밀 로그/스플래시 비공개 보안 & 교환성 1코 조작/코스트 버그 수정!',
    color: '#eb96ff',
    items: [
      '🔒 상대 비밀 로그·스플래시 노출 버그 완전 수정: 상대가 비밀을 시전할 때 전투 피드·리플레이에 비밀 카드 이름이 그대로 노출되던 문제와 화면 좌측 카드 앞면 스플래시·전설 컷인이 비밀 정체를 스포일러하던 문제를 전면 차단하고, 비공개 `? 비밀` 카드로만 표시(발동 시 정체·주체 영웅 공개)!',
      '🔄 교환성(`🔄 1코 교환`) 코스트·조작 버그 수정: 교환 버튼 클릭 직후 손패가 밀리며 옆/새 카드가 풀 코스트로 오발동되던 포인터 릴리즈 버그 차단, 대상 지정 교환성 카드를 1마나에 덱으로 드래그할 때 주문 타겟팅에 갇히던 문제 수정, 덱 드롭 영역 ±36px 확장(근처에 놓아도 풀코 발동 방지) 및 `🔄 1코 교환! (-1 마나)` 피드백 추가!',
      '🤖 상대 AI 교환성 사용 시에도 숨겨진 손패 카드명이 전투 피드에 새지 않도록 마스킹(`카드 1장 교체 (1마나)`)!'
    ]
  },
  {
    group: '🛡 v15.0.1 무기 방어도·회복 전투 피드 & 플로팅 텍스트 스태거링 개선!',
    color: '#8ec2ff',
    items: [
      '📜 무기 공격 전투 피드 정밀화: 무기 공격 시 획득한 방어도(`🛡+N`)·회복(`💚+N`)·압살/피날레/대격변 방어도 및 적 하수인 반격 피해의 방어도 흡수 내역(`반격 🛡-N 방어` / `반격 🛡-N · HP -M`)을 빠짐없이 기록!',
      '✨ 영웅/하수인 동시 플로팅 텍스트 자동 줄분리 + 시차 표시: 방어도 획득(`🛡 방어도 +N`), 생명력 흡수(`💚 +N`), 반격 피해(`🛡-N · -M`)가 같은 좌표에 겹치지 않고 세로 레인·150ms 간격으로 또렷하게 순차 출력!',
      '⚔️ 장착 중인 무기 메달 툴팁에 공격 시 방어도(`🛡 공격 시 방어도 +N`) · 공격 시 회복(`💚 +N`) · 생명력 흡수 · 압살 정보 함께 표시!'
    ]
  },
  {
    group: '🧠 v15.0.0 공정 50:50 선후공 동전 던지기 · 그랜드마스터 AI 3.0 · 46,460판 순수 ELO 재보정!',
    color: '#ffe066',
    items: [
      '🪙 랭크전·PvP 50:50 공정 선후공 동전 던지기 도입: 선공(시작 3장) vs 후공(시작 4장 + 멀리건 후 동전 한 닢 획득)을 매판 공정하게 결정하고 멀리건 화면에 명확히 표기!',
      '🧠 그랜드마스터 AI 3.0 두뇌 전면 개편 (30 HP · 치트 0% 유지): 스마트 멀리건(초반 템포·마나 가속 유지 / 반응형 주문 교체), 턴별 마나 가속(초반 마나 수정 확보)·드로우·비용 감소 가치 상향, 도발 돌파 킬각 선탐색(최대 38 HP·7수), 교환성(Tradeable) 빔서치 통합, 신화/티탄/영웅/광역기 발견 지능 강화, 성계의 신 20폭·10깊이 딥서치!',
      '👑 상위 150개 신화·성계의 신 메타 덱 정예화 (저급 필러 카드 제거, 평균 신화 14장 + 전설 13장, 3,605장 100% 커버리지 유지)!',
      '📊 46,460판 100% 공정 30 HP 대칭 몬테카를로 재보정 완료 (Out-of-Sample 교차검증 RMSE = 3.67%): 1위 2,411 ELO ~ 1000위 665 ELO, 2,000+ ELO 구간 100개 이상 정예 덱 확보! (신화 2,000+ / 성계의 신 2,200+ 티어 정밀 정렬)'
    ]
  },
  {
    group: '🏆 v14.9.5 랭킹표 내 등수 실시간 표시 & 내 위치 바로가기!',
    color: '#ffe066',
    items: [
      '📊 1,000덱 몬테카를로 ELO 순위표 상단에 `⭐ 내 랭킹 (N위 / 1,001위 · 상위 X%)` 고정 배너 & `🎯 내 등수 위치로` 바로가기 버튼 추가!',
      '✨ 순위표 리스트 안에 내 현재 등수 행(`⭐ N위 · 내 순위 · 내 덱`)을 실제 ELO 순서대로 하이라이트 표시(200위 밖이어도 내 주변 ±5위 구간에 자동 표시)!',
      '🧭 로비 상단 ELO 배지(`N위`), 로비 매칭 근방 덱 미리보기(내 등수 행 포함), `내 ELO 랭크 & 전적` 화면의 `📊 전체 랭킹표에서 내 등수 보기` 버튼까지 통합 연동!'
    ]
  },
  {
    group: '⚔️ v14.9.4 영웅 무기 사용 횟수(N회) · 타입 명확화 & 하수인 무기 일러스트 136종 전면 교체!',
    color: '#a8d5ff',
    items: [
      '🗡️ 검·도끼·철퇴 일러스트를 쓰던 하수인 136종 전면 교체: [기갑 거미전차]·[돌격대장 리로이]·[사냥개]·[거품 무는 광전사]·[심판의 성검 기사] 및 판테온·이터니티 110종 등 모든 하수인에서 순수 무기 일러스트를 제거하고 캐릭터·야수·기계 일러스트로 교체(무기 카드는 무기 일러스트만 사용)!',
      '🔢 영웅 무기 사용 횟수(`N회`) 명확 표기: 무기 카드 하단에 강철 프레임 + `⚔️ 영웅 무기` 배지 + 우측 하단 `N회` 내구도 배지 추가, 영웅 옆 장착 무기 메달에도 남은 사용 횟수 `N회` 직접 표기!',
      '🔍 손패 무기 & 장착 무기 호버 툴팁에 `⚔️ 영웅 무기 · 공격력 X / (남은) 사용 횟수 Y회 (공격 시 1회 소모)` 안내 문구 추가!',
      '⚡ 전투 피드(`.hs-history-rail`) 깨짐/안 보임 버그 완전 수정: Flex 항목 세로 찌그러짐(`flex-shrink: 0` 누락) 및 확장 모드 줄바꿈 덮어쓰기 CSS 충돌 해결, 짧은 가로 화면(`max-height: 540px`)에서도 `📜 로그` 버튼으로 즉시 열기/닫기 정상 작동!',
      '❤️ 영웅 이름표·체력(피)·공격력 뱃지 간격 분리: 데스크톱·모바일 모두에서 영웅 체력(`hero-hp-drop`)이 영웅 이름(`hero-nameplate`)을 절대 가리지 않도록 재배치!'
    ]
  },
  {
    group: '👁️ v14.9.3 상대 영웅 시야 완전 확보 (상단 HUD · 배너 · 토스트 전면 재배치)!',
    color: '#63e6ff',
    items: [
      '🧭 상단 컨트롤 바(`.hs-top-controls`)를 절대 위치 오버레이에서 독립 상단 헤더 행으로 전환: 이제 상단 버튼·매치 정보가 상대 손패와 상대 영웅 초상화를 절대 가리지 않으며, 중간 화면(≤1280px)에서도 자동 1줄 정리(`⚙️ 도구`)!',
      '📊 실시간 AI 승률 게이지(`.hs-winmeter-bar`)를 화면 상단 중앙(상대 영웅 얼굴 위)에서 상단 HUD 바 좌측 인라인으로 이동!',
      '📌 레이드 페이즈·우주 이상현상·난투·트위스트·퍼즐·성물·승천 배너를 좌측 전용 도크(`.hs-status-dock`)로, 영웅 능력/AI 코치 토스트를 우측 상단 빈 여백으로 분리해 PC·모바일 가로·세로 모든 화면에서 상대 영웅 0px 가림 보장!'
    ]
  },
  {
    group: '📖 v14.9.2 전 11직업 + 중립 3,671장 스킬 설명 전수 정밀 교정!',
    color: '#ffe885',
    items: [
      '👑 전 11직업 영웅 능력 & 전설 영웅 교체 카드 교정: 주술사 [토템 소환](0/3 도발·주공+1·치유 · 1/2 불타는 토템), 마법사 [서리 리치 아스트라]/[얼음 손길](4/7 서리 정령), 성기사 [칠흑의 기사 세라피나](5/3 칠흑의 룬검·공격 시 생명력 +5 회복), 죽음의 기사 [절대 영주 리치 아서](4/3 서리한·공격 시 생명력 +4 회복 & 망자의 군대 시체 +1), 악마사냥꾼 [악마의 발톱]/[악마변신 일리아나](4/4 도발·생흡 지옥불 수호악마) 전면 교정!',
      '⚜️ 티탄 14종 전수 검수: [아르거스·에메랄드 별] `별의 추방`의 `discount: 0`이 `|| 1` 버그로 손패 비용을 1 줄이던 엔진 버그 수정(`?? 1`), [카즈고로스] 출혈 1 · [골가네스] 하수인 부재 시 영웅 4딜 & 이 티탄 주공 +1 · [프리머스] 최대 +3/+3 흡수 명시!',
      '🔍 전 11직업 + 중립 확장팩 오표기 70여 종 일괄 교정: [신드라고사]·[성녀 리아드린]·[폭발 전문가의 명령]·[지하도시 상인]·[공허의 발리라]·[안개의 여왕 테스]·[암살자의 비약]·[측면 강타]·[야생의 부름]·[영원한 예배]·[코볼트 사서]·[하급 자수정 주문석]·[어둠의 여군주]·[도플갱스터]·[두억시니]·[칼리모스]·[비취 족장]·[반딧불 정령]·[해리슨 존스]·[여명의 대원수 세라피나]·[태양검 수호자]·[화염 갈기 사자]·[아만툴의 축복 사제]·[성계 야수왕 레오니다스]·[공허 촉매 대현자]·[죽음의 대군주 볼바르] 및 판테온·이터니티·신화 100종 내 `2/2 도발·환생` 오표기 → `2/2 속공 죽음기사` 전면 통일!'
    ]
  },
  {
    group: '🌿 v14.9.1 드루이드 영웅 능력 & 전 262종 카드 스킬 설명 전수 정밀 교정!',
    color: '#88e878',
    items: [
      '🐻 드루이드 영웅 능력 [변신] & [역병 군주] 설명을 실제 엔진 동작과 100% 일치하게 명확화: `내 영웅이 이번 턴 공격력 +1(+3)을 얻고, 방어도 +1(+3)을 얻습니다.` (임시 공격력과 누적 방어도 구분 명확화!)',
      '🔍 실제 엔진 효과와 어긋나던 드루이드 카드 오표기 11종 완전 교정: [급속 성장](10마나 드로우 제거 → 빈 마나 수정 +1 · 10 초과 가능!), [천벌](주거나 → 피해 $3, 처치 시 1드로우), [잊힌 왕 쿤](방어도 +10만 표기), [역병군주 말퓨리온](방어도 +5만 표기), [비취 숲의 새싹](비취 골렘 1기 소환 + 비취 우상 1장 덱 섞기), [성계 할퀴기 폭풍](대상 필터 `enemy_any` 및 적 하나 지정 문구 교정), [별빛 휘둘러치기](적 하나 지정 문구 교정), [숲의 정령 거수]·[별빛 세계수 화신 Ω]·[생명의 어머니 이오나 Ω](다른 모든 아군 하수인 버프 명시), [자연화]·[황혼의 세계수 이세라](꿈의 카드 3종 명시) · [지옥 숲거인](생흡 중복 제거) · 조사 오타(`카드을` → `직업 주문을`) 수정!',
      '💎 구 확장팩 드루이드 마나 램프 카드·장소 14종 전체에 `(10 초과 가능)` 표기 통일 완료!'
    ]
  },
  {
    group: '🛠️ v14.9.0 전수 디버깅 & 안정성 픽스 (엔진·UI·입력·VFX 7건 일괄 해결!)',
    color: '#63d2ff',
    items: [
      '🛡️ 대전 중 `여관으로` 퇴장 시 보드 단축키(`Space`·`E`·`H`·`0~9`·`Esc`)와 포인터 이벤트가 로비/덱 빌더에서도 좀비처럼 살아 남아 보드를 덮어쓰던 치명 버그 수정 (`BoardUI.leaveBoard()` + `isActiveBoard()` 가드)!',
      '🤖 상대 AI 턴 루프(`runEnemyAiLoop`)에 `try/catch/finally` 안전 복구 + `trade_card` 핸들러 추가: AI 턴 중 예외가 발생해도 조작 영구 프리즈(`aiRunning=true` 고착) 불가!',
      '⚡ 전투의 함성(Battlecry) 하수인의 대상 지정 투사체·광역 빔 출발점이 손패 카드 UID 불일치로 실제 소환 하수인 좌표를 놓치던 버그 수정 — 이제 실제 전장에 소환된 하수인 위치에서 정확히 발사!',
      '⌨️ 1,000덱 ELO 순위표 검색창(`#inp-dim-query`) 한글 IME 조합 깨짐 수정 (`성기사` → `ㅅㅓㅇㄱㅣㅅㅏ` 해결) & 리플레이 스텝 슬라이더(`#rng-rep-step`) 드래그 중 DOM 파괴 버그 수정 — 부분 DOM 갱신으로 즉각·부드러운 반응!',
      '🎆 `VfxEngine.stop()` RAF/파티클 정리 & 대전 재시작 시 인스턴스 재사용, 지연 타이머(개전 대사·감정표현·시네마틱 종료 모달) `matchToken` 가드 적용!'
    ]
  },
  {
    group: '🌌 v14.8.0 전 수집 가능 카드 3,605종(신화 108종 포함) 100% 랭크 1,000덱 투입!',
    color: '#7dffb2',
    items: [
      '🃏 랭크 1,000덱에 신화 108종을 포함한 **전체 3,605 / 3,605종(100.0%)** 수집 가능 카드 전원 해금 및 투입! 모든 확장팩·신화·티탄·거수·장소·우주선·비밀·원기옥 5구슬 덱까지 1,000개 고유 덱(동직업 평균 중복률 4.5%)에 빠짐없이 포함되었습니다!',
      '⚖️ 100% 공정 30 HP 규칙(AI 체력 30 · 방어 0 · 마나 0 · 드로우 0 · 보스 영능 0) 기준 14코어 **45,740판** 몬테카를로 전면 재실측 완료: 실측 ELO **510 ~ 2,102 ELO** · 독립 2,500판 덱대덱 교차검증 오차 **RMSE = 2.94%**! 👑 1위 `폭풍 올스타 메타 성기사 (2,102 ELO)` · 🥈 2위 `천공 미드레인지 주술사 (2,102 ELO)` · 🥉 3위 `영원의 비취·장소 드루이드 (2,081 ELO)`!'
    ]
  },
  {
    group: '⚖️ v14.7.0 랭크 대전 100% 공정 30 HP (AI 치트 전면 폐지!) & 45,740판 재실측',
    color: '#7dffb2',
    items: [
      '🚫 랭크 대전 AI 체력 36~56 · 초기 방어도 4~10 · 시작 마나 +1~2 · 추가 드로우 · 하수인 +1/+1 · 아콘 보스 영능 치트 전면 폐지! 이제 랭크 대전 1위~1,000위 모든 상대는 플레이어와 100% 동일한 **체력 30 · 방어도 0 · 시작 마나 0 · 정식 11직업 영웅 능력** 규칙으로만 승부하며, 오직 **덱 구성력 + AI 탐색 지능(Beam Search)** 차이로만 실력이 갈립니다!',
      '📊 100% 공정 30 HP 규칙 기준 14코어 45,740판 몬테카를로 전면 재실측 완료: 11개 정식 직업 1,000개 고유 덱(3,105종 카드 · 신화/커스텀/보스 0장) 실측 ELO **595 ~ 2,112 ELO** · 독립 덱대덱 2,500판 교차검증 오차 **RMSE = 2.40%** 달성! 👑 1위 `불멸의 올스타 메타 악마사냥꾼 (2,112 ELO)` · 🥈 2위 `천공 어그로 러시 성기사 (2,110 ELO)` · 🥉 3위 `성좌 우주선·발굴 사냥꾼 (2,069 ELO)`!',
      '🏅 10단계 ELO 티어 구간을 공정 30 HP 실측 분포(595 ~ 2,112 ELO)에 맞춰 재정렬(브론즈 0 · 실버 950 · 골드 1100 · 플래 1250 · 다이아 1400 · 전설 1550 · 그마 1700 · 챌린저 1825 · 신화 1950 · 성계의 신 2050+)! (PvE 보스전·원정·레이드·대격변 보스 밸런스는 그대로 유지!)'
    ]
  },
  {
    group: '👑 v14.6.0 랭크 순위 1위=최고 ELO 개편 & 장소 방어도 최종 교정',
    color: '#ffe885',
    items: [
      '🏆 1,000덱 랭크 순위 내림차순 전면 개편: 이제 **1위(`👑 1위`)가 가장 강한 최고 ELO 덱(3,080 ELO · 종말의 신 아콘 Ω · 절대 제압)**, 1,000위가 327 ELO 덱으로 정렬됩니다! 로비 매칭 미리보기 · 1,000덱 순위표 모달 · 대전 상단 HUD · 전적 기록 모두 `1위~1000위` 기준으로 통일되었으며, 로비와 ELO 대시보드에서 **내 현재 순위(예: 742위 / 1,001 · 상위 X%)**도 실시간으로 확인할 수 있습니다!',
      '🏛️ [대격변: 분화구 대성소](`cat_n05`) 방어도 수치 교정: 카드 텍스트(`방어도 +3`)와 일치하도록 `locEffect.armor: 3` 반영 — 전 122종 장소 카드 수치 불일치 0건 달성!'
    ]
  },
  {
    group: '🔍 v14.5.0 3,671장 전수조사 엔진 · 기믹 · 툴팁 8대 버그 전면 픽스',
    color: '#7dffb2',
    items: [
      '💥 주문 효과 미작동·NaN 치명 버그 2종 해결: [대격변: 성좌 지진파](`cat_n03`)의 `damage_enemies_aoe` 핸들러 누락으로 0피해만 들어가던 버그 및 [성계 할퀴기 폭풍](`g100_d04`)의 `mainDmg`/`splashDmg` 속성 불일치로 적 영웅·하수인 체력이 `NaN`으로 깨지던 치명 버그 완전 수정!',
      '⚔️ 압살(Overkill) 주문 9종 & 피날레(Finale) 마나 획득 타이밍 수정: `aoe_lifesteal`·`mortal_coil`·`dk_heart_strike`·`corpse_aoe` 등 12개 주문 케이스에 압살(`spellOverkill`)·치명타·출혈·주문공격력 전달을 일괄 복구! [별빛 마력 충전](`g100_n01`)처럼 마나를 회복하는 피날레 카드가 마나 0 달성 시 정상 발동하도록 카드 비용 차감 직후 피날레 조건을 판정하도록 수정!',
      '🗡️ 전투의 함성 무기 장착(`equip_weapon`) 중복 섀도잉 제거: `resolveBattlecry` 내부의 중복 `case`로 인해 함성 무기의 치명·출혈·전용 일러스트 및 영웅 1회 공격 제한이 무시되던 버그 통합 수정!',
      '🚀 우주선 발사 보너스 툴팁 & 🏛️ 장소 쿨타임 표기 직관화: 우주선 부품 인스펙터의 `starshipBonus` 스키마 불일치로 발사 보너스가 아예 표시되지 않던 버그 및 도크 툴팁의 영문 키워드(`taunt, lifesteal`) 노출을 한글 용어 사전 + 발사 효과 요약으로 완전 교체! 장소 격턴 쿨타임 배지를 `⏳ 쿨타임(2T)`(3턴 오해 유발) → `⏳ 1턴 휴식` / `⏳ 다음턴 열림`으로 직관화, 전수조사 결과 우주선 4부품 상한 없음(1~10+ 무제한 누적) 및 퍼즐 21/21종 전원 클리어 가능 검증 완료!'
    ]
  },
  {
    group: '🛠️ v14.4.0 전투 로그 · 툴팁 · 659+ 카드 설명 전면 버그 픽스',
    color: '#7dffb2',
    items: [
      '📜 전투 피드(로그) 전면 수정: 모든 로그에 정식 진영(`player`/`enemy`/`system`)을 저장해 미러전·30여 종 기믹 이벤트(장소·티탄·비밀·피날레·추방자·압살·우주선·주입 등)의 피아 색상이 뒤바뀌던 버그 완전 해결! 이모지 2중 중복 출력 제거, 주문·영능 대상 및 하수인 교전 피해량(`-4딜 ↔ -3딜`) 표기 추가, 로그 보관 40 → 120건 확장, 모바일/작은 창 전용 [📜 로그] 토글 버튼 추가!',
      '💬 툴팁 3중 겹침·화면 굳음·잘림 완전 해결: 전장 카드 위에서 호버 인스펙터 + 키워드 팝업 + 브라우저 기본 `title`이 3중으로 겹치던 버그 제거! 턴 전환·리렌더 시 툴팁이 화면에 얼어붙던 현상 수정, 실제 렌더링 크기 측정 기반 뷰포트 자동 클램핑으로 하단·우측 잘림 박멸! 인스펙터를 47종 전체 용어 사전(`GLOSSARY_BY_ID`)과 통합하고 손패 전 카드 확대 호버 + 티탄 3권능·거수 파츠·제련/주입 강화 미리보기·우주선 보너스·장소 격턴 쿨타임(2T) 자동 표시 추가!',
      '📖 카드 설명 오기·깨짐 일괄 교정: 덱 편집·도감·카드팩·인스펙터에서 659개 주문 카드에 리터럴 `$6`, `$3` 달러 기호가 노출되던 버그 수정! 실제 엔진 효과와 텍스트가 달랐던 20+ 카드(신비한 화살·어둠의 계약·역병 퍼뜨리기·하드로녹스·폭풍의 눈·네루비안 알·스니드·메디브·오닉시아·혼돈의 소용돌이·지옥불 수호악마 4/4 표기 8종·판테온 소환 토큰 6종·굴단의 해골·태양왕의 성전 심판) 및 용어 사전 수치 전면 교정!'
    ]
  },
  {
    group: '🎯 v14.3.0 1,000개 몬테카를로 실측 덱 ELO 인덱스 & 랭크 고정 상대 폐지',
    color: '#63f0ff',
    items: [
      '🃏 1,000종 고유 랭크 덱 생성 (11직업 × 90덱 + 아콘 변형 10덱 · 신화/커스텀 0장 · 100% 합법 30장): 전체 카드 풀 중 3,126종 카드 활용, 동직업 평균 덱 중복률 85% → 3.8%! 8대 아키타입(어그로·미드레인지·주문폭격·컨트롤티탄·비취장소·우주선발굴·비밀전술·올스타메타)이 전 티어에 균등 분포(각 123~127덱)!',
      '📊 14코어 병렬 42,500판 실측 몬테카를로 Elo 검증 완료: 1,000덱 각각에 40판(선·후공 대칭 2단계 적응형 브래키팅) 브래들리-테리 MAP 실측 Elo(327 ~ 3,080 ELO)를 인덱스로 부여! 독립 덱대덱 교차검증 2,500판(250페어) 구간 적합도 RMSE = 2.74% (ΔElo 240~360 예측 84.5% vs 실측 84.4%)!',
      '⚔️ 랭크 로비 고정 상대 폐지 → 실시간 ELO 유사 덱 자동 매칭: 매 판 내 ELO 근방(±75~130) 실측 덱 중 최근 15판에 안 만난 덱을 가우시안 확률로 자동 배정! 대전 상단 HUD와 전적 기록에 매칭된 덱 번호(#1~#1000)와 덱 이름이 실시간 표시되며, 로비의 [📊 1,000덱 ELO 인덱스 도감]에서 전 구간 1,000덱을 조회할 수 있습니다!'
    ]
  },
  {
    group: '👑 v14.2.0 최종 아콘 Ω 현대화 · 기믹 공정화 & 실력=ELO 정직 보정 (OPTION C)',
    color: '#ffe885',
    items: [
      '🏛️ 장소(Location) 정통 하스스톤 2턴 쿨타임(격턴 발동) 복원: 매 턴 연속 발동하던 장소 카드의 무한 스노우볼링(비취·마나 램프 등)을 실제 하스스톤 규칙(사용 후 1턴 휴식, 격턴 발동)으로 정상화!',
      '⚡ 티탄(Titan) 14종 & 죽음의 기사 영웅카드 정밀 밸런싱: 티르(5코 3/5)·알갈론(6코 4/5)·악사 티탄(7코 5/7)·크로노스(9코 5/8) 및 드루이드(+5마나/10힐/3드로우)·흑마(광역4딜/3/3악마×2)·사제(1체 소멸)·마법사(화염구1장) 권능 조정, 죽기 풍뎅이 독성 제거(1/4 도발) · 서리 리치 제이나 영능 2→1딜 · 핏빛 약탈자 굴단 부활 4→3체 조정!',
      '👁️ ★ 종말의 신 아콘 Ω & 상위 AI 전면 현대화: 구시대 2014 바닐라 덱을 전면 교체! 아콘 Ω에 사술·변이·어둠의 권능: 죽음×2·난투·눈보라·불기둥·뒤틀린 황천·거수·리치왕 티탄·크로노스·영웅카드를 탑재하고 HP 56+방10 · 전하수인 +1/+1 · 14폭 딥서치(탐색 깊이 8)로 진화! AI 위협도 평가에 티탄·주문할인·턴종료 버프·우주선 우선 제거 로직을 추가(최적화 비취·램프·장소 드루이드 상대 승률 20.0% → 0.0%)!',
      '📊 5,676판 브래들리-테리 몬테카를로 "실력 = ELO" 정직 실측(46페어 · 16개 고정보 브릿지 · 글로벌 RMSE 3.30% · 유저풀 가중평균 1200.0): 동일 덱 순수 실력 대결(실버→골드 61.4% · 골드→플래 88.6% · 플래→다이아 81.8% · 다이아→프로14 56.8%) 검증 완료! 12개 AI 완전 단조 증가 실측 ELO: 브론즈 760 · 실버 885 · 골드 900 · 플래티넘 975 · 다이아 1190 · 전설 1285 · ★ 리치 아콘 1465 · 그마 1480 · 챌린저 1755 · 신화 2015 · 성계의 신 2400 · 👁️ ★ 종말의 신 아콘 Ω 2910!'
    ]
  },
  {
    group: '🎯 v14.1.0 공정 랭크(성좌 재능 PvE 분리) & 카드 타겟 빔 VFX 수정',
    color: '#63f0ff',
    items: [
      '⚔️ 랭크 대전(종말의 신 아콘 Ω 포함) 공정성 복원: PvE용 성좌 재능 전투 버프(시작 마나 +2 · 0턴 3/5 도발 · HP+9/방어+12 · 매턴 방어+3 · 주공+2)가 랭크 대전에도 적용되어 종말의 신 아콘 Ω 상대 승률이 2.3% → 100.0%로 폭주하던 문제를 수정! 이제 랭크 대전은 순수 실력·덱 승부(재능·이상현상 미적용)로 진행되며, 전투 재능은 대격변 슈퍼보스 4종·서바이벌·월드 레이드에서 빛납니다(골드·가루·신화팩 재능은 전 모드 상시 적용!).',
      '⚡ 공격/주문 빔 카드 타겟팅 완전 수정: 공격·주문으로 하수인이 처치될 때 DOM이 먼저 갱신되어 빔과 데미지 숫자가 영웅 초상화로 튀던 버그를 해결! 행동 직전 전장 모든 하수인·손패 좌표를 스냅샷해 죽은 카드 위치에도 빔·피격 반동·데미지 숫자가 정확히 꽂히도록 개편하고, 광역·함성·턴종료 피해에도 각 피격 카드로 빔이 날아가도록 개선!'
    ]
  },
  {
    group: '⚖️ v14.0.0 실제 하스스톤급 전 카드 성능 대개편 (GRAND POWER OVERHAUL)',
    color: '#ffe885',
    items: [
      '🔥 전 3,605장 마나 밸류 감사 기반 대대적 성능 정규화! +5마나 초과 밸붕 카드 274장 → 4장(조건부 원기옥 + 클래식 대표 전설 3장)으로 전면 축소!',
      '❖ 신화(MYTHIC) 108종 리워크: 대격변 신화 8종 평균 마나 초과치 +23.67m → +2.70m (최대 +51.1m 아콘 ZERO-Ω → +3.1m), 신화 100종 +9.47m → +1.24m! 1장 즉사 OTK(돌진+질풍·방관 20딜·5키워드 도배)를 전면 제거하고 실제 하스스톤 S티어 대표 전설급(+1.5~2.7m 우위)으로 재설계!',
      '🌋 대격변 60종 일반/전설 52종: 평균 마나 초과치 +7.15m → +1.27m (51장이 +3m 초과 → 0장!), 모든 카드의 대격변 키워드 맛은 살리되 2~3장짜리 스탯·광역·드로우 겹치기 전면 제거!',
      '🌌 영원 1,000종 & 판테온 1,000종: 평균 마나 초과치 +1.96m / +1.71m → +0.11m / +0.11m (+5m 초과 132장 → 0장)! 키워드·함성·거수·휴면·무기·주문 모두 실제 하스스톤 표준 마나 커브(화염구·신성화·신비한 지능·이글도끼 기준)로 정규화!',
      '✨ 저코 전설 125종 (+2.49m → +1.07m) 및 황혼60·티탄전쟁·코스모스300·그림자60·마도서100의 최상위 밸붕 아웃라이어 전면 하향!',
      '🎯 개편 후 6,204판 브릿지 몬테카를로 순수 Elo 재보정 완료(유저풀 평균 1200.1 · 브론즈 935 ~ 전설 1625): 음수 Elo 완전 해소! 브론즈 785 · 실버 890 · 골드 925 · 플래티넘 995 · 다이아 1245 · 전설 1305 · 리치 아콘 1430 · 그마 1515 · 챌린저 1740 · 신화 1940 · 성계의 신 2230 · ★ 종말의 신 아콘 Ω 2425!'
    ]
  },
  {
    group: '🎯 v13.6.0 부서진 성좌 팩(cataclysm60) 최적 경제 기준 순수 Elo 재보정',
    color: '#ffe885',
    items: [
      '🌋 팩 효율 실측 검증(14,500G 기준): [🌋 부서진 성좌 팩 (100G×145팩)] = cataclysm60 52종 풀보유 + 직접 신화 2.15장 + 중복 가루 178,879(제작 27.95장) = 총 신화 30.1장 vs [❖ 신화 성좌 팩 (500G×29팩)] = 총 3.64장 (부서진 성좌 팩이 8.3배 압도적 최고 효율!)',
      '👥 실제 하스스톤 랭크 피라미드(브론즈 20%·실버 22%·골드 22%·플래티넘 16%·다이아 12%·전설 8%)가 부서진 성좌 팩을 개봉하는 6단계 가상 유저 풀(브론즈 710 · 실버 950 · 골드 1210 · 플래티넘 1470 · 다이아 1730 · 전설 1745 · 가중평균 1200.0)과 12개 AI 풀을 통합 5,676게임 연쇄 브래들리-테리(41페어 적합도 RMSE 2.11%)로 실측!',
      '🤖 부서진 성좌 유저풀(평균 1200) 기준 12개 AI 정직 Elo: 브론즈 -365 · 실버 -225 · 골드 -160 · 플래티넘 -75 · 다이아 170 · 전설 235 · 리치 아콘 305 · 그마 500 · 챌린저 700(브론즈 동급) · 신화 890(실버 동급) · 성계의 신 1115 · ★ 종말의 신 아콘 Ω 1245(골드 평균 유저 동급!)',
      '📐 순수 Arpad Elo 공식 유지: ΔR = round(K × (S − E)) · 연승 보너스 0 · 양학 +1 강제 보장 폐지!'
    ]
  },
  {
    group: '📊 v13.3.0 엄밀 몬테카를로 11직업 밸런스 검증 결과 (Diamond 1.5-Ply AI)',
    color: '#63f0ff',
    items: [
      '🔬 완전 대칭 라운드로빈(11직업 55매치업 × 선·후공 균등 배분, 총 6,600판 · 다이아몬드 1.5-Ply 빔 서치 + Expectimax AI) 실측 보정 완료!',
      '📉 순수 11직업 코어 덱(4,400판, 직업당 800판): 승률 RMSE 16.96% → 2.02% (이론 이항 표준오차 1.77%, 실제 내재 편차 σ_true = 0.97%!) · 최대-최소 격차 52.5% → 7.9% (46.6%~54.5%) · Bradley-Terry Elo ±29 (1479~1529)',
      '🌌 확장팩 티어 덱(티탄·영웅카드 포함 2,200판): 승률 RMSE 13.17% → 4.75% · 선공 53.3% / 후공(+동전) 46.7%',
      '🧠 AI 엔진 버그 수정: 플래티넘 이하 AI가 무기 없이 임시 영웅 공격력(악마의 발톱·이중 베기·변신)으로 공격하지 못하던 버그 & 다이아몬드 AI 덱 업그레이드 직업별 비대칭(최대 2장 캡) 전면 수정!'
    ]
  },
  {
    group: '⬇️ 과강세 직업 정밀 하향 (악마사냥꾼 · 사냥꾼 · 도적 · 흑마법사 · 전사)',
    color: '#ff6d6d',
    items: [
      '악마사냥꾼 (다이아 82.5% → 50.1%): [이중 베기] 추방자 드로우 제거, [전투마귀] 2/2→1/2, [진홍빛 추적자] 1코 2/1→2코 2/2, [마력 태우기] 치명 제거·추방자 회복 2→1, [혼돈의 일격] 추방자 공+2→+1, [제물의 오라] 2코→3코, [지옥불 단검] 추방자 치명 제거, [안광] 추방자 감코 2→1, [알드라치 전투검] 2/3 회복2→2/2 회복1, [혼돈의 회오리] 4코→5코, [전투검 숙련자] 6/4 치명 4딜→5/4 3딜 / 티탄 [아르거스] 7코 5/9→6코 5/8',
      '사냥꾼 (다이아 76.3% → 46.6%): [속사·독수리뿔 장궁] 무료 출혈 제거(과도한 대출혈 즉사 완화), [살상 명령] 출혈 3→2 (퍼즐 5딜 유지), [사냥개 조련사] 4/4→4/5, [사바나 사자] 6/6→7/6',
      '도적 (다이아 65.6% → 48.3%): [맹독] 무무기 장착 3/2→2/2, [절개] 3/5딜 출혈2→2/4딜 출혈1, [차원 암살] 3코→4코, [기습·차원 요원 베스퍼] 출혈 제거, [카구라] 4/4 출혈3→4/5 출혈2 / 티탄 [V-07-TR-0N] 6코→7코',
      '전사 & 흑마법사: [방패 밀쳐내기] 방어도+3→방어도+2, [이글거리는 전쟁 도끼] 출혈 2→1, [광전사 카엘] 6/9→5/8, [스컬지 군주 카엘] 8코→7코 / [공허 방랑자] 2/3→1/4, [화염 임프] 3/3→3/2, [임프 두목] 3/5→2/4, [지옥불길] 자해 3→2'
    ]
  },
  {
    group: '⬆️ 약세 직업 상향 & 확장팩 티탄/영웅카드 균형 (주술사 · 죽음의 기사 · 성기사 · 마법사 · 드루이드 · 사제)',
    color: '#52e698',
    items: [
      '주술사 (다이아 31.3% → 50.1%): 기본 토템 전원 체력 +1([돌발톱·천벌·치유] 0/3, [불타는 토템] 1/2), [번개 화살] 3딜→4딜, [토템 골렘] 3/4 도발 부여, [번개 폭풍] 3딜→4딜, [불의 정령] 6코 6/5 무작위 3딜→5코 5/5 대상 지정 4딜! / 티탄 [골가네스] 6코→7코, [스랄] 5코→6코',
      '죽음의 기사 (다이아 30.0% → 50.0%): [시체 운반꾼] 1/2→1/3, [역병의 일격] 2딜→3딜, [서리몰락 남작] 2/2→2/3, [선혈 흡혈귀] 3/4→3/5, [죽음의 일격] 4딜→5딜, [유령 신부] 3/4→3/5, [영혼 포식 구울] 4/4→4/6, [서리고룡의 격노] 8코→7코, [패치워크] 4/5→5/6, [군주 매로우가르] 4/5→5/6',
      '성기사 (다이아 36.3% → 51.2%): [보호막 꼬마로봇] 2/1→2/2, [평화감시단] 3/3→3/4, [신성화] 4코 2딜→3코 3딜, [왕의 축복] +3/+3→+4/+4, [진은검] 3/2→4/3, [루나리아] 4/5 회복3→5/6 회복4, [티리온] 6/6(4/2)→7/7(5/3), 티탄 [아미투스] 1/8→3/8, [칠흑 세라피나] 9코→8코',
      '마법사 · 드루이드 · 사제: [신비한 지능] 방어도 4→6, [서리 정령] 4/6→4/7, [불기둥] 5딜→6딜, [이그니스] 5/7→6/7, 티탄 [노르간논] 6코→8코, [서리 리치 아스트라] 8코→9코 / [발톱의 드루이드] 5/6→5/7, [지식의 고대정령] 5/6 회복4→6/6 회복5 / [신의 권능: 보호막] +2→+3, [신성한 폭발] 3딜→2딜, 티탄 [아만툴] 7코 3/10→8코 3/8'
    ]
  },
  {
    group: '🔥 순수 밸런스 환경 & 제4 대격변 초월 보스 유지',
    color: '#f7c959',
    items: [
      '🚫 커스텀 카드 제작 기능(🛠 제작 V3) 완전 영구 제거 유지 · 3,605종 정규/신화 카드로만 공정 대결',
      '🔥 4대 대격변 초월 보스 (데스윙 Ω · 무르도즈노 Ω · 아콘 CATACLYSM · 천공 파괴신 사르게라스 Ω) 정상 가동'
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
