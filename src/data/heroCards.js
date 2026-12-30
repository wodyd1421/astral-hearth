// ASTRAL HEARTH — Update 2 (v4.1): 9-Class Legendary Hero Cards (Death Knight / Astral Awakening!)
// Playing a Hero Card grants +5 Armor, triggers a massive Battlecry, transforms Hero Portrait & Hero Power,
// AND resets Hero Power & Hero Attack for the turn (authentic Hearthstone rules!).

export const HERO_CARD_TOKENS = {
  tok_dk_horseman: {
    id: 'tok_dk_horseman', name: '종말의 기수', classId: 'paladin', type: 'minion', rarity: 'free', cost: 2, atk: 2, hp: 2,
    keywords: ['divineShield'], uncollectible: true,
    art: './assets/art/dk_paladin.jpg',
    desc: '<b>천상의 보호막</b>'
  },
  tok_dk_shadow_dagger: {
    id: 'tok_dk_shadow_dagger', name: '그림자 단검', classId: 'rogue', type: 'spell', rarity: 'free', cost: 0,
    needsTarget: true, targetFilter: 'any', keywords: ['critical'], bleed: 1, uncollectible: true,
    art: './assets/art/dk_rogue.jpg',
    desc: '<b class="kw-crit">치명</b>, <b class="kw-bleed">출혈 1</b>. 대상에게 피해를 $2 줍니다.',
    effect: { type: 'damage', amount: 2 }
  },
  tok_dk_scarab: {
    id: 'tok_dk_scarab', name: '역병 풍뎅이', classId: 'druid', type: 'minion', rarity: 'free', cost: 2, atk: 1, hp: 4,
    keywords: ['taunt'], uncollectible: true,
    art: './assets/art/dk_druid.jpg',
    desc: '<b>도발</b>'
  },
  tok_dk_totem_guard: {
    id: 'tok_dk_totem_guard', name: '변환의 수호 토템', classId: 'shaman', type: 'minion', rarity: 'free', cost: 2, atk: 2, hp: 2,
    keywords: ['taunt'], uncollectible: true,
    art: './assets/art/dk_shaman.jpg',
    desc: '<b>도발</b>'
  }
};

export const HERO_CARDS = {
  dk_mage: {
    id: 'dk_mage', name: '서리 리치 아스트라', classId: 'mage', type: 'hero', rarity: 'legendary', cost: 9,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_mage.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 4/7 <b>서리 정령</b> 소환 & 이번 게임 내내 아군 하수인에게 <b>생명력 흡수</b> 부여! 영능: <b>얼음 손길</b>(피해 1, 처치 시 4/7 서리 정령 소환).',
    battlecry: { type: 'dk_mage_lich' },
    heroPower: {
      id: 'hp_dk_mage', name: '얼음 손길', cost: 2, needsTarget: true, targetFilter: 'any',
      desc: '대상에게 피해 1을 줍니다. 처치 시 4/7 서리 정령을 소환합니다!',
      effect: { type: 'dk_icy_touch', amount: 1 }
    }
  },
  dk_paladin: {
    id: 'dk_paladin', name: '칠흑의 기사 세라피나', classId: 'paladin', type: 'hero', rarity: 'legendary', cost: 8,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_paladin.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 5/3 <b>칠흑의 룬검</b>(공격 시 생명력 +5 회복) 장착! 영능: <b>종말의 기수</b>(2/2 천보 소환).',
    battlecry: { type: 'dk_paladin_blade' },
    heroPower: {
      id: 'hp_dk_paladin', name: '종말의 기수', cost: 2, needsTarget: false,
      desc: '2/2 천상의 보호막 종말의 기수를 소환합니다.',
      effect: { type: 'summon', tokenId: 'tok_dk_horseman' }
    }
  },
  dk_warrior: {
    id: 'dk_warrior', name: '스컬지 군주 카엘', classId: 'warrior', type: 'hero', rarity: 'legendary', cost: 7,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_warrior.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 4/3 <b class="kw-bleed">출혈 2</b> 어둠한 도끼 장착! 영능: <b>칼날 소용돌이</b>(적 하수인 전체 1딜 + 방어도 +2).',
    battlecry: { type: 'dk_warrior_axe' },
    heroPower: {
      id: 'hp_dk_warrior', name: '칼날 소용돌이', cost: 2, needsTarget: false,
      desc: '모든 적 하수인에게 피해 1을 주고 방어도 +2를 얻습니다.',
      effect: { type: 'dk_bladestorm', amount: 1, armor: 2 }
    }
  },
  dk_rogue: {
    id: 'dk_rogue', name: '공허의 암살자 카구라', classId: 'rogue', type: 'hero', rarity: 'legendary', cost: 8,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_rogue.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 이번 턴 <b>면역</b> + 모든 적 하수인에게 <b class="kw-bleed">출혈 2</b>! 영능: <b>그림자 환영</b>(0코 치명·출혈 단검 생성).',
    battlecry: { type: 'dk_rogue_veil' },
    heroPower: {
      id: 'hp_dk_rogue', name: '그림자 환영', cost: 2, needsTarget: false,
      desc: '내 손에 0코 치명·출혈1 2피해 [그림자 단검]을 1장 추가합니다.',
      effect: { type: 'dk_shadow_dagger' }
    }
  },
  dk_hunter: {
    id: 'dk_hunter', name: '죽음추적자 레인', classId: 'hunter', type: 'hero', rarity: 'legendary', cost: 6,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_hunter.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 모든 적 하수인에게 피해 2! 영능: <b>야수 조합</b>(강화 +2/+2 야수 1장 손에 생성).',
    battlecry: { type: 'damage_enemies_aoe', amount: 2 },
    heroPower: {
      id: 'hp_dk_hunter', name: '야수 조합', cost: 2, needsTarget: false,
      desc: '강화된(+2/+2) 무작위 야수 카드를 손에 추가합니다!',
      effect: { type: 'dk_build_beast' }
    }
  },
  dk_priest: {
    id: 'dk_priest', name: '암흑사신 안두인', classId: 'priest', type: 'hero', rarity: 'legendary', cost: 8,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_priest.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 공격력 5 이상 모든 적 하수인 처치! 영능: <b>공허 형상</b>(피해 2 · <b>카드 낼 때마다 초기화!</b>).',
    battlecry: { type: 'dk_priest_reap' },
    heroPower: {
      id: 'hp_dk_priest', name: '공허 형상', cost: 2, needsTarget: true, targetFilter: 'any',
      desc: '대상에게 피해 2를 줍니다. 카드를 낼 때마다 이 능력이 초기화됩니다!',
      effect: { type: 'damage', amount: 2 },
      resetOnCardPlay: true
    }
  },
  dk_warlock: {
    id: 'dk_warlock', name: '피의 약탈자 굴단', classId: 'warlock', type: 'hero', rarity: 'legendary', cost: 9,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_warlock.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 내 묘지의 아군 하수인 최대 3마리 즉시 부활! 영능: <b>생명력 착취</b>(피해 3 & 회복 3).',
    battlecry: { type: 'resurrect_random', count: 3 },
    heroPower: {
      id: 'hp_dk_warlock', name: '생명력 착취', cost: 2, needsTarget: true, targetFilter: 'any',
      desc: '대상에게 피해 3을 주고 내 영웅 생명력을 3 회복합니다.',
      effect: { type: 'dk_siphon_life', amount: 3 }
    }
  },
  dk_druid: {
    id: 'dk_druid', name: '역병의 말퓨리온', classId: 'druid', type: 'hero', rarity: 'legendary', cost: 7,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_druid.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 1/4 도발 역병 풍뎅이 2마리 소환! 영능: <b>역병 군주</b>(이번 턴 내 영웅 공격력 +3, 방어도 +3).',
    battlecry: { type: 'summon_multiple', tokenId: 'tok_dk_scarab', count: 2 },
    heroPower: {
      id: 'hp_dk_druid', name: '역병 군주', cost: 2, needsTarget: false,
      desc: '내 영웅이 이번 턴 공격력 +3을 얻고, 방어도 +3을 얻습니다.',
      effect: { type: 'shapeshift', atk: 3, armor: 3 }
    }
  },
  dk_shaman: {
    id: 'dk_shaman', name: '죽음의 예언자 스랄', classId: 'shaman', type: 'hero', rarity: 'legendary', cost: 6,
    armorGain: 5, isExpansion: true, set: 'hero_dk',
    art: './assets/art/dk_shaman.jpg',
    desc: '<b>영웅 교체 (+방어도 5).</b> <b>전투의 함성:</b> 모든 아군 하수인을 +2코스트 상위 하수인으로 진화! 영능: <b>변환의 토템</b>(아군 +2/+2 또는 2/2 도발).',
    battlecry: { type: 'dk_shaman_evolve' },
    heroPower: {
      id: 'hp_dk_shaman', name: '변환의 토템', cost: 2, needsTarget: false,
      desc: '무작위 아군 하수인에게 +2/+2 부여 (아군이 없으면 2/2 도발 소환).',
      effect: { type: 'dk_evolve_totem' }
    }
  }
};
