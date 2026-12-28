// ASTRAL HEARTH — Update 7 (v5.6 -> v9.0.0): Tactical Puzzle Lab (21 Curated 1-Turn Puzzles!)
// 7 Lethal + 7 Survival + 7 Synergy — every puzzle has a verified 100% deterministic solution!

export const PUZZLES = [
  // ==================== CATEGORY 1: LETHAL (킬각 5종) ====================
  {
    id: 'puz_l1', category: 'lethal', name: '01. 별빛 주문력 킬각',
    classId: 'mage', enemyClass: 'warrior',
    goal: '이번 턴 안에 적 영웅(HP 13)을 처치하세요!',
    hint: '혈법사 탈노스(+주문 공격력 1, 2코)를 먼저 소환하면 화염구 2장(7+7=14)으로 정확히 처치됩니다!',
    setup: {
      mana: 10, playerHp: 15, enemyHp: 13, enemyArmor: 0,
      playerHand: ['n_thalnos', 'm_fireball', 'm_fireball'],
      playerBoard: [], enemyBoard: []
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_l2', category: 'lethal', name: '02. 도발 벽 돌파',
    classId: 'mage', enemyClass: 'paladin',
    goal: '도발 하수인을 무력화하고 적 영웅(HP 10)을 처치하세요!',
    hint: '무쇠부리 올빼미로 적 도발을 침묵시키거나 변이로 치운 뒤, 전장의 하수인과 돌진 리로이(6딜)로 적 영웅을 마무리하세요!',
    setup: {
      mana: 8, playerHp: 12, enemyHp: 10, enemyArmor: 0,
      playerHand: ['n_owl', 'n_leeroy'],
      playerBoard: [{ id: 'n_chillwind', ready: true }],
      enemyBoard: [{ id: 'n_senjin' }]
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_l3', category: 'lethal', name: '03. 그림자 연계 암살',
    classId: 'rogue', enemyClass: 'priest',
    goal: '연계(Combo)와 그림자 밟기로 적 영웅(HP 16)을 처치하세요!',
    hint: '리로이(6딜) 공격 → 그림자 밟기로 되돌린 뒤(3코) 다시 소환(6딜) → 절개(연계 4딜) = 정확히 16피해!',
    setup: {
      mana: 10, playerHp: 10, enemyHp: 16, enemyArmor: 0,
      playerHand: ['n_leeroy', 'r_shadowstep', 'r_eviscerate'],
      playerBoard: [], enemyBoard: []
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_l4', category: 'lethal', name: '04. 야수의 둥지 피니시',
    classId: 'hunter', enemyClass: 'druid',
    goal: '장소 [야수의 둥지]와 살상 명령을 연계해 적 영웅(HP 11)을 처치하세요!',
    hint: '먼저 전장의 [야수의 둥지]를 클릭해 2/1 돌진 야수 소환 + 적 2딜! 야수가 필드에 생겼으니 살상 명령(5딜) + 사냥개 공격(2딜) + 영웅 능력(2딜) = 11딜!',
    setup: {
      mana: 5, playerHp: 14, enemyHp: 11, enemyArmor: 0,
      playerHand: ['h_kill_command'],
      playerBoard: [{ id: 'loc_hunter', isLocation: true }],
      enemyBoard: []
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_l5', category: 'lethal', name: '05. 공허 형상 무한 사격',
    classId: 'priest', enemyClass: 'warlock',
    goal: '카드를 낼 때마다 초기화되는 영웅 능력을 모두 활용해 적(HP 11)을 처치하세요!',
    hint: '영능(2) → 동전(0코, 영능 리셋) → 영능(2) → 정신 분열(5딜, 영능 리셋) → 영능(2) = 정확히 11피해!',
    setup: {
      mana: 7, playerHp: 15, enemyHp: 11, enemyArmor: 0,
      heroTransformId: 'dk_priest',
      playerHand: ['the_coin', 'pr_mind_blast'],
      playerBoard: [], enemyBoard: []
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_v8_1', category: 'lethal', name: '16. 피날레 0마나 대폭발',
    classId: 'mage', enemyClass: 'warrior',
    goal: '🎵 피날레 효과를 정확히 발동시켜 이번 턴 안에 적 영웅(HP 11)을 처치하세요!',
    hint: '먼저 [별무리 협주곡](4코)으로 적 영웅에게 피해 4를 주고, 남은 2마나로 [황혼의 마에스트로 카야](2코)를 내어 마나 0 피날레(적 영웅 피해 3)를 터뜨린 뒤 4/5 설인으로 마무리하세요!',
    setup: {
      mana: 6, playerHp: 15, enemyHp: 11, enemyArmor: 0,
      playerHand: ['exp_m4', 'exp_nl04'],
      playerDeck: ['m_frostbolt', 'n_squire'],
      playerBoard: [{ id: 'n_chillwind', ready: true }], enemyBoard: []
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_v9_1', category: 'lethal', name: '19. 성계 우주선 궤도 폭격',
    classId: 'paladin', enemyClass: 'warrior',
    goal: '🚀 성계 우주선을 발사하고 도발 벽을 돌파해 적 영웅(HP 14)을 이번 턴 안에 처치하세요!',
    hint: '먼저 전장의 4/5 [서리바람 설인]으로 적 3/4 [센진 방패대가](도발)를 정리하세요! 그다음 5마나로 🚀 [성계 우주선]을 발사하면 발사 보너스 4피해 + 10/10 돌진 전함으로 정확히 14피해 킬각이 완성됩니다!',
    setup: {
      mana: 5, playerHp: 15, enemyHp: 14, enemyArmor: 0,
      playerStarship: {
        pieces: [
          { name: '아르코나이트 방어 수정', atk: 5, hp: 6, keywords: ['taunt'] },
          { name: '차원의 추진체 Z-1', atk: 5, hp: 4, keywords: ['charge'] }
        ],
        atk: 10, hp: 10,
        keywords: ['taunt', 'charge'],
        launchEffects: [{ type: 'dmg_enemy_hero', amount: 4 }]
      },
      playerHand: [],
      playerBoard: [{ id: 'n_chillwind', ready: true }],
      enemyBoard: [{ id: 'n_senjin', hp: 4 }]
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },

  // ==================== CATEGORY 2: SURVIVAL (생존 5종) ====================
  {
    id: 'puz_s1', category: 'survival', name: '06. 절대 영도의 방벽',
    classId: 'mage', enemyClass: 'warrior',
    goal: '적의 18딜 전장을 전부 빙결시켜 이번 턴을 안전하게 생존하세요!',
    hint: '[얼음 회오리]로 모든 적 하수인을 빙결시키세요! (모든 적 하수인이 빙결되면 즉시 클리어)',
    setup: {
      mana: 4, playerHp: 5, enemyHp: 30, enemyArmor: 0,
      playerHand: ['m_frost_nova', 'm_arcane_intellect'],
      playerBoard: [],
      enemyBoard: [{ id: 'n_dr_boom' }, { id: 'n_dr_boom' }, { id: 'n_dr_boom' }]
    },
    checkWin: (e) => e.players.enemy.board.every(m => m.isLocation || m.frozen || m.hp <= 0)
  },
  {
    id: 'puz_s2', category: 'survival', name: '07. 평등과 신성화의 정화',
    classId: 'paladin', enemyClass: 'druid',
    goal: '거대한 적 하수인 3마리를 한 턴에 전부 전멸시키세요!',
    hint: '[평등]으로 모든 하수인의 체력을 1로 만든 뒤 [신성화]로 2 피해를 주어 전장을 완전히 비우세요!',
    setup: {
      mana: 6, playerHp: 6, enemyHp: 30, enemyArmor: 0,
      playerHand: ['p_equality', 'p_consecration'],
      playerBoard: [],
      enemyBoard: [{ id: 'n_dr_boom' }, { id: 'n_dr_boom' }, { id: 'n_ragnaros' }]
    },
    checkWin: (e) => e.players.enemy.board.filter(m => !m.isLocation).length === 0
  },
  {
    id: 'puz_s3', category: 'survival', name: '08. 철벽 방어도 요새',
    classId: 'warrior', enemyClass: 'hunter',
    goal: '내 총 유효 체력(생명력+방어도)을 20 이상으로 올리고 도발을 세우세요!',
    hint: '[방패 올리기](+5) + [거울 방패 수호자](도발·반사) + [영웅 능력](+2)으로 총 유효 체력 20 이상과 도발을 동시에 확보하세요!',
    setup: {
      mana: 9, playerHp: 13, enemyHp: 25, enemyArmor: 0,
      playerHand: ['w_shield_block', 's1_mirror_guardian'],
      playerDeck: ['w_brawl', 'n_senjin'],
      playerBoard: [],
      enemyBoard: [{ id: 'n_dr_boom' }, { id: 'n_dr_boom' }]
    },
    checkWin: (e) => (e.players.player.hp + e.players.player.armor) >= 20 && e.players.player.board.some(m => m.taunt)
  },
  {
    id: 'puz_s4', category: 'survival', name: '09. 영혼 약탈자의 대역전',
    classId: 'deathknight', enemyClass: 'paladin',
    goal: '적 하수인들을 모두 파괴하고 방어도를 7 이상 얻으세요!',
    hint: '[영혼 약탈자](8코)로 적 하수인을 싹쓸이해 💀 시체를 모은 뒤, [흡혈의 피](2코, 시체 2 소모 → 방어도 +7)를 사용하세요!',
    setup: {
      mana: 10, playerHp: 4, enemyHp: 25, enemyArmor: 0,
      playerHand: ['dkc_soulstealer', 'dkc_vampiric_blood'],
      playerDeck: ['dkc_icy_touch', 'dkc_bone_breaker'],
      playerBoard: [],
      enemyBoard: [{ id: 'n_dr_boom' }, { id: 'n_dr_boom' }, { id: 'n_senjin' }]
    },
    checkWin: (e) => e.players.enemy.board.filter(m => !m.isLocation).length === 0 && e.players.player.armor >= 7
  },
  {
    id: 'puz_s5', category: 'survival', name: '10. 리노 잭슨의 기적',
    classId: 'warlock', enemyClass: 'mage',
    goal: '하이랜더 효과를 발동해 생명력을 28 이상으로 회복하고 도발을 세우세요!',
    hint: '덱에 중복 카드가 없습니다! [리노 잭슨]으로 생명력을 30까지 완전 회복한 뒤 [센진 방패대가]를 소환하세요!',
    setup: {
      mana: 10, playerHp: 2, enemyHp: 25, enemyArmor: 0,
      playerHand: ['n_reno', 'n_senjin'],
      playerDeck: ['m_fireball', 'm_frostbolt', 'n_chillwind'],
      playerBoard: [],
      enemyBoard: [{ id: 'n_dr_boom' }, { id: 'n_chillwind' }]
    },
    checkWin: (e) => e.players.player.hp >= 28 && e.players.player.board.some(m => m.taunt)
  },
  {
    id: 'puz_v8_2', category: 'survival', name: '17. 성광의 피날레 철벽 수비',
    classId: 'warrior', enemyClass: 'hunter',
    goal: '내 총 유효 체력(생명력+방어도)을 16 이상으로 올리고 도발 하수인을 세우세요!',
    hint: '순서가 핵심입니다! 먼저 1코 [아제라이트 요정 피피]를 내어 남은 마나를 3으로 맞춘 뒤, 3코 [황금 트롬본 수호병]을 내면 마나 0 피날레(방어도 +6)가 발동해 유효 체력 16 + 도발을 달성합니다!',
    setup: {
      mana: 4, playerHp: 10, enemyHp: 25, enemyArmor: 0,
      playerHand: ['exp_nl02', 'exp_w2'],
      playerDeck: ['w_shield_slam', 'n_senjin'],
      playerBoard: [],
      enemyBoard: [{ id: 'n_dr_boom' }, { id: 'n_dr_boom' }]
    },
    checkWin: (e) => (e.players.player.hp + e.players.player.armor) >= 16 && e.players.player.board.some(m => m.taunt && !m.isLocation)
  },
  {
    id: 'puz_v9_2', category: 'survival', name: '20. 나스리아 영혼 주입 역전',
    classId: 'priest', enemyClass: 'warlock',
    goal: '🩸 손패의 [아스카라 성채 방패병]을 3/3 주입 완료시킨 뒤 소환해 유효 체력(생명력+방어도) 18 이상과 도발을 세우세요!',
    hint: '먼저 전장의 1/1 속공 [성계 유령] 3마리를 모두 적 7/7 [박사 성핵 붐]에 부딪쳐 희생하세요! 아군 3명이 죽으면 손패의 카드가 🩸✨ 주입(3/3) 완료됩니다. 그다음 5마나로 소환하면 영웅 생명력 14 회복(5→19)과 5/7 도발이 동시에 완성됩니다!',
    setup: {
      mana: 6, playerHp: 5, enemyHp: 25, enemyArmor: 0,
      playerHand: ['gd_pr3'],
      playerBoard: [
        { id: 'tok_astral_wisp', ready: true },
        { id: 'tok_astral_wisp', ready: true },
        { id: 'tok_astral_wisp', ready: true }
      ],
      enemyBoard: [{ id: 'n_dr_boom', atk: 7, hp: 7 }]
    },
    checkWin: (e) => (e.players.player.hp + e.players.player.armor) >= 18 && e.players.player.board.some(m => m.taunt && !m.isLocation)
  },

  // ==================== CATEGORY 3: SYNERGY (특수 시너지 5종) ====================
  {
    id: 'puz_y1', category: 'synergy', name: '11. 5색 구슬 원기옥!',
    classId: 'mage', enemyClass: 'boss_lich',
    goal: '5번째 구슬을 뽑아 [원기옥]으로 아콘(HP 80 + 방어 20)을 일격사시키세요!',
    hint: '덱 맨 위에 5번째 구슬이 있습니다! [풋내기 기술자](2코)로 마지막 구슬을 뽑고 동전 2개(+2마나)로 10마나를 맞춰 [원기옥]을 발사하세요!',
    setup: {
      mana: 10, playerHp: 20, enemyHp: 80, enemyArmor: 20,
      playerHand: ['sp_spirit_bomb', 'orb_flame', 'orb_frost', 'orb_astral', 'orb_void', 'mx_n15', 'the_coin', 'the_coin'],
      playerDeck: ['orb_life'],
      playerBoard: [], enemyBoard: []
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_y2', category: 'synergy', name: '12. 시체 폭발 연쇄 킬각',
    classId: 'deathknight', enemyClass: 'warrior',
    goal: '💀 시체 3개를 모아 강화 [시체 폭발]로 적 도발 3기를 정리하고 킬각(적 HP 6)을 내세요!',
    hint: '[시체 운반꾼](시체+1, 1코) → 전장의 1/1 구울로 적에게 자폭(시체+1) + 이미 있는 시체 1개 = 총 3시체! [시체 폭발](4코, 적 전체 4딜)로 도발 3기 정리 후 6/6 하수인으로 영웅 마무리!',
    setup: {
      mana: 5, playerHp: 15, enemyHp: 6, enemyArmor: 0,
      playerCorpses: 1,
      playerHand: ['dkc_body_bagger', 'dkc_corpse_explosion'],
      playerBoard: [
        { id: 'tok_dk_ghoul_charge', ready: true },
        { id: 'n_dr_boom', ready: true }
      ],
      enemyBoard: [{ id: 'n_senjin', hp: 4 }, { id: 'n_senjin', hp: 4 }, { id: 'n_senjin', hp: 4 }]
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_y3', category: 'synergy', name: '13. 인신 공양 — 공허 개방',
    classId: 'warlock', enemyClass: 'boss_lich',
    goal: '아군 고체력 하수인을 제물로 바쳐 흡수 공격력 10 이상의 [공허]를 개방하세요!',
    hint: '전장의 7/7 하수인에게 [천상의 정신](체력 2배 → 14)을 건 뒤 [인신 공양](0코)으로 제물을 바쳐 흡수 공격력 14의 공허를 여세요!',
    setup: {
      mana: 10, playerHp: 20, enemyHp: 40, enemyArmor: 0,
      playerHand: ['sp_human_sacrifice', 'mx_pr02'],
      playerBoard: [{ id: 'n_dr_boom', ready: false }],
      enemyBoard: [{ id: 'n_senjin' }]
    },
    checkWin: (e) => !!(e.voidField && e.voidField.absorbedHp >= 14)
  },
  {
    id: 'puz_y4', category: 'synergy', name: '14. 거수 리바이어던 돌파!',
    classId: 'paladin', enemyClass: 'warrior',
    goal: '[성계 리바이어던 거수]의 속공 집게발로 도발 2기를 뚫고 적 영웅(HP 7)을 처치하세요!',
    hint: '[성계 리바이어던 거수](8코) 소환 시 3/4 속공 집게발 2기가 함께 나옵니다! 집게발 2기로 적 3/3 도발 2기를 정리한 뒤 대기 중이던 7/7 하수인으로 영웅 마무리!',
    setup: {
      mana: 8, playerHp: 18, enemyHp: 7, enemyArmor: 0,
      playerHand: ['col_leviathan'],
      playerBoard: [{ id: 'n_dr_boom', ready: true }],
      enemyBoard: [{ id: 'n_senjin', hp: 3 }, { id: 'n_senjin', hp: 3 }]
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_y5', category: 'synergy', name: '15. 교환성 톱덱 피니시',
    classId: 'mage', enemyClass: 'rogue',
    goal: '[교환성]으로 덱 맨 위의 [화염구]를 뽑아 적 영웅(HP 6)을 처치하세요!',
    hint: '[왕실 교환 사서] 위의 [🔄 1코 교환] 버튼을 클릭하면 1마나로 덱에 있는 화염구를 뽑습니다! 남은 4마나로 화염구(6딜) 발사!',
    setup: {
      mana: 5, playerHp: 12, enemyHp: 6, enemyArmor: 0,
      playerHand: ['s1_royal_librarian'],
      playerDeck: ['m_fireball'],
      playerBoard: [], enemyBoard: []
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_v8_3', category: 'synergy', name: '18. 4단계 아제라이트 대발굴!',
    classId: 'mage', enemyClass: 'warrior',
    goal: '⛏️ 4단계 전설 보물을 발굴해 이번 턴에 적 영웅(HP 6)을 처치하세요!',
    hint: '이미 발굴 3단계입니다! [코볼트 탐사꾼](2코)을 내면 4단계 전설 보물을 얻습니다. 3종의 4단계 보물 중 무엇이 나와도 남은 4마나로 적 도발(3/3)을 돌파해 킬각을 낼 수 있습니다!',
    setup: {
      mana: 6, playerHp: 15, enemyHp: 6, enemyArmor: 0,
      playerExcavateTier: 3, playerExcavateCount: 3,
      playerHand: ['exp_n01'],
      playerDeck: ['n_squire', 'n_leper', 'n_loot_hoarder'],
      playerBoard: [{ id: 'n_chillwind', ready: true }, { id: 'n_spider_tank', ready: true }],
      enemyBoard: [{ id: 'n_senjin', hp: 3 }]
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  },
  {
    id: 'puz_v9_3', category: 'synergy', name: '21. 처형 도약 압살 돌파!',
    classId: 'warrior', enemyClass: 'mage',
    goal: '💥⚔️ 압살(Overkill) 효과를 발동시켜 적 도발 하수인을 넘기고 적 영웅(HP 9)을 처치하세요!',
    hint: '[센진 방패대가](3/2 도발)를 그냥 공격하면 적 영웅을 마무리할 수 없습니다! 먼저 3마나 주문 [처형 도약](피해 5)을 3/2 도발에 시전하면 초과 피해 3으로 💥 압살(적 영웅 피해 5)이 발동해 적 HP가 4로 떨어집니다. 이후 4/5 설인으로 마무리하세요!',
    setup: {
      mana: 5, playerHp: 15, enemyHp: 9, enemyArmor: 0,
      playerHand: ['gd_w3'],
      playerBoard: [{ id: 'n_chillwind', ready: true }],
      enemyBoard: [{ id: 'n_senjin', hp: 2 }]
    },
    checkWin: (e) => e.players.enemy.hp <= 0
  }
];

export function getPuzzleById(id) {
  return PUZZLES.find(p => p.id === id) || PUZZLES[0];
}

export function ensurePuzzleProfile(profile) {
  if (!profile.puzzles) profile.puzzles = { cleared: [] };
  if (!Array.isArray(profile.puzzles.cleared)) profile.puzzles.cleared = [];
  return profile.puzzles;
}

export function recordPuzzleClear(profile, puzzleId) {
  const pp = ensurePuzzleProfile(profile);
  const firstClear = !pp.cleared.includes(puzzleId);
  let goldEarned = 0, dustEarned = 0;
  if (firstClear) {
    pp.cleared.push(puzzleId);
    goldEarned = 80;
    dustEarned = 50;
    profile.gold += goldEarned;
    profile.dust += dustEarned;
  }
  return { firstClear, goldEarned, dustEarned, totalCleared: pp.cleared.length };
}
