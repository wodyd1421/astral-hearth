// ASTRAL HEARTH — Update 10 (v5.9): World Boss Raids (3 Multi-Phase Ancient Gods!)

export const WORLD_RAID_BOSSES = [
  {
    id: 'raid_helios',
    name: '☀️ 태양 포식자 헬리오스',
    subtitle: '제1 고대신 · 불멸의 태양신',
    classId: 'mage',
    aiDiff: 'legend',
    hp: 90,
    armor: 5,
    portrait: './assets/art/raid_helios.jpg',
    color: '#ffaa2b',
    banter: '태양의 불꽃 앞에서 재가 되어라, 필멸자여!!',
    firstClearGold: 600,
    firstClearDust: 400,
    unlockCardBack: 'excalibur',
    heroPower: {
      id: 'hp_raid_helios_1', name: '태양 섬광', cost: 2, needsTarget: false,
      desc: '적 영웅에게 피해 2를 주고 무작위 적 하수인에게 피해 1.',
      effect: { type: 'raid_helios_p1' }
    },
    phases: [
      { phase: 1, hpText: '90 → 61', desc: '태양 섬광(영웅 2딜 + 하수인 1딜)으로 압박' },
      { phase: 2, threshold: 60, hpText: '60 → 31', title: '☀️ PHASE 2: 태양 폭풍 개방!', desc: '모든 플레이어 하수인 피해 3 + 3/3 태양검 장착 + 영능 강화(3딜)!' },
      { phase: 3, threshold: 30, hpText: '30 → 0', title: '🔥 PHASE 3: 초신성 각성!!', desc: '방어도 +10 · 3/6 태양 수호자 2기 소환 · 0코 화염구 생성!' }
    ]
  },
  {
    id: 'raid_leviathan',
    name: '🌊 심연의 여제 리바이어던',
    subtitle: '제2 고대신 · 성계 심해의 지배자',
    classId: 'shaman',
    aiDiff: 'grandmaster',
    hp: 95,
    armor: 5,
    portrait: './assets/art/raid_leviathan_empress.jpg',
    color: '#34d8ff',
    banter: '깊은 심연의 파도가 네 모든 희망을 집어삼키리라…',
    firstClearGold: 600,
    firstClearDust: 400,
    unlockCardBack: 'aurora',
    heroPower: {
      id: 'hp_raid_lev_1', name: '심연의 파도', cost: 2, needsTarget: false,
      desc: '2/2 속공 심해 수호자를 소환하고 적 영웅에게 피해 1.',
      effect: { type: 'raid_lev_p1' }
    },
    phases: [
      { phase: 1, hpText: '95 → 64', desc: '심해 수호자 소환과 광역 빙결 압박' },
      { phase: 2, threshold: 63, hpText: '63 → 32', title: '🌊 PHASE 2: 심연의 대홍수!', desc: '모든 플레이어 하수인 빙결 + 거수 집게발(3/4 속공·천보) 소환!' },
      { phase: 3, threshold: 31, hpText: '31 → 0', title: '🐙 PHASE 3: 심해 거수 각성!!', desc: '방어도 +10 · 거수 집게발 2기 추가 소환 · 아군 전체 +2/+2!' }
    ]
  },
  {
    id: 'raid_archon_zero',
    name: '👁️ 창세신 아콘 ZERO',
    subtitle: '최종 고대신 · 우주와 공허의 시초',
    classId: 'boss_lich',
    aiDiff: 'mythic',
    hp: 100,
    armor: 10,
    portrait: './assets/art/raid_archon_zero.jpg',
    color: '#d473ff',
    banter: '나는 시작이자 끝이다. 창세의 심판을 견뎌낼 수 있겠느냐!',
    firstClearGold: 800,
    firstClearDust: 500,
    unlockCardBack: 'archon',
    heroPower: {
      id: 'hp_raid_archon_1', name: '창세의 섭리', cost: 2, needsTarget: false,
      desc: '적 영웅에게 피해 2를 주고 2/2 스켈레톤 소환.',
      effect: { type: 'boss_reap' }
    },
    phases: [
      { phase: 1, hpText: '100 → 67', desc: '창세의 섭리와 최상위 전설 덱 공세' },
      { phase: 2, threshold: 66, hpText: '66 → 34', title: '🌌 PHASE 2: 절대 공허 개방!', desc: '전장 전체에 [공허](초기 흡수 공격력 10 · 5턴) 즉시 발동!' },
      { phase: 3, threshold: 33, hpText: '33 → 0', title: '👁️ PHASE 3: 창세 심판 Ω!!', desc: '방어도 +15 · [공허의 삼두 히드라] 강림 · 영능 초강화!' }
    ]
  }
];

export function getRaidBossById(id) {
  return WORLD_RAID_BOSSES.find(r => r.id === id) || WORLD_RAID_BOSSES[0];
}

export function ensureRaidProfile(profile) {
  if (!profile.raids) profile.raids = { cleared: [], attempts: 0 };
  if (!Array.isArray(profile.raids.cleared)) profile.raids.cleared = [];
  return profile.raids;
}

export function recordRaidResult(profile, raidId, won) {
  const rp = ensureRaidProfile(profile);
  const boss = getRaidBossById(raidId);
  rp.attempts = (rp.attempts || 0) + 1;
  if (!won) {
    profile.gold += 50;
    return { won: false, firstClear: false, goldEarned: 50, dustEarned: 0 };
  }
  const firstClear = !rp.cleared.includes(raidId);
  let goldEarned = 200;
  let dustEarned = 100;
  if (firstClear) {
    rp.cleared.push(raidId);
    goldEarned = boss.firstClearGold || 600;
    dustEarned = boss.firstClearDust || 400;
    if (boss.unlockCardBack) {
      profile.cosmetics = profile.cosmetics || { cardBack: 'classic', ownedCardBacks: ['classic'], boardSkin: 'tavern', ownedBoardSkins: ['tavern'] };
      if (!profile.cosmetics.ownedCardBacks.includes(boss.unlockCardBack)) {
        profile.cosmetics.ownedCardBacks.push(boss.unlockCardBack);
      }
    }
  }
  profile.gold += goldEarned;
  profile.dust += dustEarned;
  return { won: true, firstClear, goldEarned, dustEarned, unlockedCardBack: firstClear ? boss.unlockCardBack : null };
}
