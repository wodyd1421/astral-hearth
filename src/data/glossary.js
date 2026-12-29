// ASTRAL HEARTH — Complete Keyword & Mechanic Dictionary, Auto-Decorator & Floating Card-Text Tooltips!

export const GLOSSARY_CATEGORIES = [
  { id: 'all', label: '전체' },
  { id: 'original', label: '🔥 오리지널 기믹' },
  { id: 'new_kw', label: '✨ 신규 확장 키워드' },
  { id: 'core_kw', label: '⚔ 기본 전투 키워드' },
  { id: 'types', label: '🏛️ 특수 카드·자원' },
  { id: 'archetype', label: '🌌 비밀·아키타입' }
];

export const GLOSSARY_ENTRIES = [
  // ==================== 오리지널 핵심 기믹 ====================
  {
    id: 'critical', category: 'original', icon: '💥', name: '치명', en: 'Critical',
    short: '20% 확률로 모든 수치 효과가 1.5배(반올림, 최소 +1)로 증폭됩니다!',
    detail: '하수인 공격·주문 피해·무기 공격·전투의 함성·턴 종료 효과 등 수치 효과가 20% 확률로 1.5배 증폭됩니다. (유물 [선혈의 맹세] 장착 시 40%, 난투 [크리티컬 카니발]에서는 전 카드 50%!) 출혈과 겹치면 대출혈이 발동합니다.',
    tokens: ['치명타', '치명']
  },
  {
    id: 'bleed', category: 'original', icon: '🩸', name: '출혈', en: 'Bleed N',
    short: '피해 시 3턴간 치유량 50% 감소 + 대상의 턴 종료마다 N 지속 피해!',
    detail: '피해를 입힌 대상에게 3턴간 출혈을 겁니다. 출혈 상태에서는 모든 회복량이 50%로 줄어들며, 대상의 턴이 끝날 때마다 천상의 보호막을 무시하고 N 피해를 입습니다(최대 15까지 중첩).',
    tokens: ['출혈']
  },
  {
    id: 'hemorrhage', category: 'original', icon: '🩸💥', name: '대출혈', en: 'Hemorrhage',
    short: '출혈 대상에게 치명이 터지면 발동! 10% 확률로 즉시 처치(즉사!!).',
    detail: '이미 출혈 상태인 대상에게 치명타가 터지거나, 치명+출혈을 동시에 가진 공격이 치명타로 적중하면 발동합니다! 10% 확률로 영웅·하수인을 즉시 처치(유물 [대출혈의 칼날] 시 25%, 얼음 방패로 영웅 방어 가능)하며, 미처치 시에도 출혈 스택이 +1 심화됩니다.',
    tokens: ['대출혈']
  },
  {
    id: 'void', category: 'original', icon: '🌌', name: '공허 (인신 공양)', en: 'Void Field',
    short: '5턴간 매 턴 끝 모든 하수인 체력 -1 흡수 → 종료 시 공허의 생물이 1/n 관통 일격!',
    detail: '[인신 공양] 시전 시 아군 1명을 제물로 체력을 흡수하고 5턴간 공허를 엽니다. 양측 턴이 끝날 때마다 전장 모든 하수인의 체력을 1씩 흡수(천보 무시)하며, 5턴 종료 시 중앙에서 공허의 생물이 현현해 필드의 모든 하수인+양쪽 영웅 중 1/n 무작위 대상에게 도발·방어·보호막 관통 피해를 꽂습니다!',
    tokens: ['공허의 생물', '공허']
  },

  // ==================== 신규 확장 키워드 ====================
  {
    id: 'spellburst', category: 'new_kw', icon: '✨', name: '마법폭주', en: 'Spellburst',
    short: '내가 다음 주문을 시전할 때 1회 한정 강력한 특수 효과를 발동합니다!',
    detail: '이 키워드를 가진 하수인이 전장에 있을 때 내가 주문을 시전하면, 단 1회 한정으로 적혀 있는 특수 효과(광역 피해, 카드 드로우, +N/+N 자가 버프, 방어도, 영웅 회복, 하수인 소환 등)가 발동하고 마법폭주 표식이 소모됩니다.',
    tokens: ['마법폭주']
  },
  {
    id: 'stealth', category: 'new_kw', icon: '👤', name: '은신', en: 'Stealth',
    short: '공격하거나 피해를 입힐 때까지 적 공격·단일 대상 주문 지정 불가!',
    detail: '은신 하수인은 직접 공격하거나 피해를 입히기 전까지 상대의 공격 대상이나 단일 대상 주문·영웅 능력으로 지정할 수 없습니다. 광역기나 무작위 효과에는 맞으며, 은신 중에는 도발이 적용되지 않습니다.',
    tokens: ['은신']
  },
  {
    id: 'reflect', category: 'new_kw', icon: '🪞', name: '반사', en: 'Reflect',
    short: '상대로부터 피해를 받을 때마다 받은 피해의 50%(올림)를 적 영웅에게 추가 반사!',
    detail: '이 하수인이 공격·무기·주문·광역기 등으로 직접 피해를 받으면, 기존 전투 피해는 그대로 진행되면서 추가로 받은 피해의 50%(Math.ceil)를 상대 영웅에게 되돌려 줍니다. 천상의 보호막으로 막은 0 피해는 반사되지 않습니다.',
    tokens: ['반사']
  },
  {
    id: 'reborn', category: 'new_kw', icon: '♻️', name: '환생', en: 'Reborn',
    short: '처음 파괴될 때 체력 1 상태로 즉시 1회 부활합니다!',
    detail: '환생 하수인이 처음 죽으면(침묵 당하지 않은 경우) 같은 하수인이 체력 1인 상태로 전장에 즉시 부활합니다. 부활한 뒤에는 환생이 사라집니다. 죽음의 기사 시체 자원도 1회 정상 누적됩니다.',
    tokens: ['환생']
  },
  {
    id: 'colossal', category: 'new_kw', icon: '⚡', name: '거수', en: 'Colossal +N',
    short: '본체를 소환하면 전용 부속 파츠 하수인 N기가 전장에 동시 소환됩니다!',
    detail: '거수 +2 전설 하수인을 소환하면 전장 빈칸에 전용 부속 파츠 2기(예: 집게발, 히드라 머리, 성계 포탑, 방패 등)가 즉시 함께 출현합니다.',
    tokens: ['거수 +2', '거수']
  },
  {
    id: 'tradeable', category: 'new_kw', icon: '🔄', name: '교환성', en: 'Tradeable',
    short: '손패 위 [🔄 1코 교환] 버튼으로 1마나를 쓰고 덱에 섞어 넣은 뒤 1장 드로우!',
    detail: '당장 쓸 상황이 아닌 교환성 카드는 내 턴에 1마나만 소모해 덱으로 돌려보내고 새 카드 1장을 뽑을 수 있습니다. 덱이 비어 있으면 교환할 수 없습니다.',
    tokens: ['교환성']
  },
  {
    id: 'outcast', category: 'new_kw', icon: '🟣', name: '추방자', en: 'Outcast',
    short: '손패의 맨 왼쪽 또는 맨 오른쪽 끝자리에서 내면 강력한 보너스 효과 발동!',
    detail: '악마사냥꾼의 핵심 기믹입니다. 내 손패의 첫 번째(맨 왼쪽) 또는 마지막(맨 오른쪽) 위치에 있을 때 카드가 초록빛으로 빛나며, 그 상태로 사용하면 비용 감소·추가 피해·추가 드로우·광역 피해 등의 추방자 보너스가 발동합니다!',
    tokens: ['추방자']
  },
  {
    id: 'cataclysm', category: 'new_kw', icon: '🌋', name: '대격변', en: 'Cataclysm',
    short: '카드를 사용할 때 지각변동급 추가 효과(광역 피해·방어도·마나 가속·아군 강화·드로우)가 동시 폭발합니다!',
    detail: 'v13.0.0 [대격변: 부서진 성좌] 신규 키워드입니다. 하수인·주문·무기·장소 구분 없이 카드를 낼 때 즉시 대격변 효과가 발동하여 전황을 한 번에 뒤집습니다!',
    tokens: ['대격변']
  },
  {
    id: 'anomaly', category: 'types', icon: '☄️', name: '성좌 이상 현상', en: 'Cosmic Anomaly',
    short: '대전 전체 규칙을 뒤바꾸는 12종의 선택형 글로벌 변칙 룰! 활성화 승리 시 골드·파편 +25%!',
    detail: '대격변 허브에서 12종 이상 현상(매 턴 2드로우, 최대 마나 15, 주문 메아리, 영능 0코, 치명 50%, 공허 맥동 등)을 켜고 PvE 모드(대격변 슈퍼보스·서바이벌·레이드)에 도전할 수 있습니다. (공정 랭크 대전에서는 미적용)',
    tokens: ['이상 현상']
  },
  {
    id: 'mythic', category: 'types', icon: '❖', name: '신화 (MYTHIC)', en: 'Mythic Rarity',
    short: '전설을 초월하는 최상위 희귀 등급(108종)! 극악의 확률·6,400가루로 획득하지만 강력한 고유 성능을 발휘합니다!',
    detail: '덱에 1장만 편성할 수 있는 초월 등급 카드입니다. 일반/확장팩(100G)에서는 슬롯당 0.2%(팩당 약 1%) 초극희귀 잭팟으로만 등장하며, 전용 [❖ 신화 성좌 팩(500G)]에서는 슬롯 1~4 1.5% · 마지막 슬롯 6.0%(15팩 천장 확정, 100% 미보유 우선)로 획득할 수 있습니다. 가루 제작 6,400✨ / 분해 1,600✨. 밸런스를 위해 AI와 아콘 보스 덱에는 절대 등장하지 않습니다.',
    tokens: ['신화']
  },
  {
    id: 'titan', category: 'types', icon: '⚜️', name: '티탄', en: 'TITAN',
    short: '공격 대신 클릭해 3가지 초강력 권능 중 매 턴 1개 발동! 3회 모두 쓰면 각성해 공격!',
    detail: '11직업 + 중립 14종의 신화급 전설입니다. 소환된 턴 즉시 클릭해 3가지 고유 권능 중 1개를 발동할 수 있으며, 매 턴 남은 권능을 1개씩 사용합니다. 3가지 권능을 모두 소진하면 각성 상태가 되어 본체 스탯으로 직접 공격할 수 있습니다!',
    tokens: ['티탄']
  },
  {
    id: 'magnetic', category: 'new_kw', icon: '🧲', name: '합체', en: 'Magnetic',
    short: '아군 기계 하수인을 지정해 내면 공·체·키워드를 영구 합체! 빈 필드면 단독 소환!',
    detail: '기계 종족의 핵심 키워드입니다. 전장에 아군 기계가 있을 때 합체 카드를 내고 아군 기계를 클릭하면 스탯과 모든 키워드(도발·천보·질풍·생흡·치명·출혈·반사 등)가 영구 합쳐집니다. 전장이 7칸 꽉 차도 아군 기계에 합체 가능!',
    tokens: ['합체']
  },
  {
    id: 'frenzy', category: 'new_kw', icon: '🔥', name: '광폭', en: 'Frenzy',
    short: '처음 피해를 입고 살아남으면 단 1회 강력한 특수 효과를 발동합니다!',
    detail: '광폭 하수인이 공격이나 주문 피해를 입은 뒤 체력이 1 이상 남아 생존하면 즉시 1회 한정 특수 효과(광역 피해, 드로우, 방어도, 보호막, 소환 등)가 발동합니다.',
    tokens: ['광폭']
  },
  {
    id: 'dormant', category: 'new_kw', icon: '🌑', name: '휴면', en: 'Dormant N',
    short: 'N턴간 무적·지정불가 상태로 잠들었다가 깨어날 때 강력한 각성 효과 발동!',
    detail: '휴면 중인 하수인은 공격·피해·광역기·공허의 대상이 되지 않습니다. 내 턴 시작마다 남은 휴면 턴이 1씩 줄어들고, 0이 되는 순간 강력한 각성 효과와 함께 전장에 깨어납니다!',
    tokens: ['휴면']
  },
  {
    id: 'forge', category: 'new_kw', icon: '⚒️', name: '제련', en: 'Forge',
    short: '손패 위 [⚒️ 2코 제련] 버튼으로 2마나를 써서 카드를 영구 강화 버전으로 업그레이드!',
    detail: '내 턴에 2마나로 제련 버튼을 누르면 손패에 있는 제련 카드가 스탯·피해·키워드가 대폭 강화된 ★제련 버전으로 영구 진화합니다.',
    tokens: ['제련']
  },
  {
    id: 'excavate', category: 'new_kw', icon: '⛏️', name: '발굴', en: 'Excavate',
    short: '1→2→3→4단계 아제라이트 보물을 순차 채굴해 손패로 획득합니다!',
    detail: '발굴을 발동할 때마다 발굴 단계가 1단계(1코 일반) → 2단계(2코 희귀) → 3단계(3코 특급) → 4단계(4코 전설 보물!) 순으로 오르며 해당 단계의 강력한 보물 카드를 손에 얻습니다. 4단계 보물을 캔 뒤에는 다시 1단계부터 순환합니다.',
    tokens: ['발굴']
  },
  {
    id: 'miniaturize', category: 'new_kw', icon: '🧩', name: '미니미', en: 'Miniaturize',
    short: '카드를 내면 내 손에 비용 (1)의 1/1(내구도 1) [미니] 복사본 1장을 추가합니다!',
    detail: '미니미 키워드를 가진 하수인이나 무기를 내면, 핵심 효과(주문 공격력·도발·생흡·합체·피날레 등)를 그대로 유지한 비용 1의 1/1 미니 카드가 내 손에 생성됩니다!',
    tokens: ['미니미']
  },
  {
    id: 'finale', category: 'new_kw', icon: '🎵', name: '피날레', en: 'Finale',
    short: '이 카드를 내고 남은 마나가 정확히 0이 되면 강력한 보너스 효과가 발동합니다!',
    detail: '카드의 비용을 지불한 직후 내 남은 마나가 0이면 피날레(드로우·방어도·회복·적 영웅 피해·광역기·아군 강화·소환·발굴 등)가 추가 발동합니다. 손패에서 마나 0이 되는 카드는 황금빛 🎵 피날레 활성 표시가 켜집니다!',
    tokens: ['피날레']
  },
  {
    id: 'elementalChain', category: 'archetype', icon: '🔥', name: '정령 연쇄', en: 'Elemental Chain',
    short: '직전 내 턴에 정령(Elemental) 카드를 냈다면 강력한 추가 보너스 발동!',
    detail: '정령 종족의 핵심 아키타입입니다. 이전 내 턴에 정령 하수인을 1장 이상 냈다면, 이번 턴에 내는 정령 연쇄 카드가 추가 드로우·광역 피해·빙결·비취 골렘·회복 등 보너스 효과를 자동 발동합니다!',
    tokens: ['정령 연쇄']
  },
  {
    id: 'starship', category: 'new_kw', icon: '🚀', name: '우주선', en: 'Starship',
    short: '우주선 부품이 파괴될 때마다 능력치·키워드가 합산! 5마나로 성계 전함을 발사하세요!',
    detail: '🚀 우주선 부품 하수인이 파괴되면(침묵되지 않은 경우) 공격력·체력·모든 키워드·발사 보너스 효과가 내 우주선 도크에 영구 축적됩니다. 내 턴에 5마나(트위스트/카드로 할인 가능)로 발사 버튼을 누르면 합체된 거대 성계 우주선이 전장에 소환되고 모든 발사 효과가 동시 발동합니다!',
    tokens: ['우주선 부품', '우주선']
  },
  {
    id: 'infuse', category: 'new_kw', icon: '🩸✨', name: '주입', en: 'Infuse N',
    short: '손패에 들고 있는 동안 아군 하수인이 N명 죽으면 강력한 진화 카드로 변신!',
    detail: '🩸 주입(N) 카드가 내 손패에 있을 때 내 아군 하수인이 파괴될 때마다 주입 게이지가 +1씩 차오릅니다. N회 달성 즉시 카드가 빛나는 주입 완료 버전으로 영구 진화해 스탯·키워드·전투의 함성·주문 위력이 대폭 상승합니다!',
    tokens: ['주입 완료', '주입']
  },
  {
    id: 'overkill', category: 'new_kw', icon: '💥⚔️', name: '압살', en: 'Overkill',
    short: '내 턴에 적 하수인의 남은 체력을 초과하는 피해를 입혀 처치하면 보너스 발동!',
    detail: '💥 압살 효과를 가진 하수인·무기·주문으로 내 턴에 하수인을 공격하거나 피해를 주어 남은 생명력보다 더 큰 피해를 입히면(초과 피해 1 이상) 드로우·방어도·적 영웅 피해·자가 버프·소환 등 강력한 압살 보너스가 발동합니다! (천상의 보호막에 막히면 미발동)',
    tokens: ['압살']
  },

  // ==================== 기본 전투 키워드 ====================
  {
    id: 'taunt', category: 'core_kw', icon: '🛡', name: '도발', en: 'Taunt',
    short: '적은 도발을 가진 하수인을 먼저 공격해야 합니다.',
    detail: '상대 하수인과 영웅 공격은 도발 하수인이 살아있는 동안 다른 대상(영웅·일반 하수인)을 공격할 수 없습니다. 주문·영웅 능력은 도발을 무시합니다.',
    tokens: ['도발']
  },
  {
    id: 'divineShield', category: 'core_kw', icon: '✨', name: '천상의 보호막', en: 'Divine Shield',
    short: '처음 받는 직접 피해를 1회 완전히 무효화합니다.',
    detail: '보호막이 있는 하수인이 공격이나 피해 주문을 받으면 체력이 닳지 않고 보호막만 깨집니다. (출혈 틱·공허 흡수·즉사 처치는 보호막을 관통합니다.)',
    tokens: ['천상의 보호막', '천보']
  },
  {
    id: 'charge', category: 'core_kw', icon: '⚡', name: '돌진', en: 'Charge',
    short: '소환된 턴에 즉시 적 하수인이나 영웅을 공격할 수 있습니다.',
    detail: '소환 후유증(Zzz) 없이 나온 바로 그 턴에 적 하수인은 물론 적 영웅까지 직접 공격할 수 있습니다.',
    tokens: ['돌진']
  },
  {
    id: 'rush', category: 'core_kw', icon: '💨', name: '속공', en: 'Rush',
    short: '소환된 턴에 즉시 적 하수인을 공격할 수 있습니다 (영웅은 다음 턴부터).',
    detail: '소환된 턴에는 적 하수인만 공격 가능하며, 다음 내 턴부터는 적 영웅도 공격할 수 있습니다.',
    tokens: ['속공']
  },
  {
    id: 'windfury', category: 'core_kw', icon: '🌪', name: '질풍', en: 'Windfury',
    short: '한 턴에 최대 2번 공격할 수 있습니다.',
    detail: '공격 가능 상태에서 한 턴에 2회 연속 공격할 수 있어 공격력 버프나 치명·출혈과 궁합이 뛰어납니다.',
    tokens: ['질풍']
  },
  {
    id: 'lifesteal', category: 'core_kw', icon: '💜', name: '생명력 흡수', en: 'Lifesteal',
    short: '입힌 피해만큼 내 영웅의 생명력을 회복합니다.',
    detail: '공격 또는 피해 효과로 실제로 입힌 피해량만큼 내 영웅의 생명력이 회복됩니다. (내 영웅이 출혈 상태면 회복량 50% 적용.)',
    tokens: ['생명력 흡수', '생흡']
  },
  {
    id: 'poisonous', category: 'core_kw', icon: '☠', name: '독성', en: 'Poisonous',
    short: '피해를 입힌 하수인을 체력과 무관하게 즉시 처치합니다.',
    detail: '천상의 보호막에 막히지 않고 1 이상 피해를 입힌 상대 하수인을 즉시 파괴합니다. (영웅에게는 일반 피해만 적용.)',
    tokens: ['독성']
  },
  {
    id: 'frozen', category: 'core_kw', icon: '❄', name: '빙결', en: 'Freeze',
    short: '다음 공격 기회를 1회 잃습니다.',
    detail: '빙결된 하수인 또는 영웅은 다음 공격 가능한 턴에 공격하지 못하고, 턴이 끝나면 빙결이 풀립니다.',
    tokens: ['빙결']
  },
  {
    id: 'battlecry', category: 'core_kw', icon: '📣', name: '전투의 함성', en: 'Battlecry',
    short: '손에서 카드를 직접 낼 때 즉시 발동하는 효과입니다.',
    detail: '손패에서 카드를 내어 소환/장착할 때 발동합니다. [브란 브론즈비어드]나 던전 유물 [함성의 메아리]가 있으면 2배로 발동합니다!',
    tokens: ['전투의 함성', '함성']
  },
  {
    id: 'deathrattle', category: 'core_kw', icon: '💀', name: '죽음의 메아리', en: 'Deathrattle',
    short: '이 하수인(또는 무기)이 파괴될 때 발동하는 효과입니다.',
    detail: '파괴 시 소환·드로우·피해·강탈 등 효과가 발동합니다. 침묵 당하면 사라지며, [느조스]로 죽메 하수인들을 대거 부활시킬 수 있습니다.',
    tokens: ['죽음의 메아리', '죽메']
  },
  {
    id: 'spellDamage', category: 'core_kw', icon: '✦', name: '주문 공격력', en: 'Spell Damage +N',
    short: '내가 시전하는 피해 주문의 위력이 +N만큼 증가합니다.',
    detail: '전장에 주문 공격력 +N 하수인이 있으면 피해 주문 카드의 피해 수치가 실시간으로 파랗게 증폭되어 표시됩니다.',
    tokens: ['주문 공격력']
  },
  {
    id: 'silence', category: 'core_kw', icon: '🔇', name: '침묵', en: 'Silence',
    short: '대상의 모든 키워드·효과·죽음의 메아리·출혈·마법폭주를 제거합니다.',
    detail: '도발, 천보, 반사, 환생, 은신, 마법폭주, 죽음의 메아리, 턴 종료 효과 등을 모두 지워 순수 스탯 하수인으로 만듭니다.',
    tokens: ['침묵']
  },

  // ==================== 특수 카드 & 자원 ====================
  {
    id: 'corpses', category: 'types', icon: '💀', name: '시체', en: 'Corpse',
    short: '아군 하수인이 죽을 때마다 +1 누적되는 죽음의 기사 전용 자원!',
    detail: '아군 하수인이 파괴될 때마다 💀 시체 +1을 얻습니다(죽기 영능 1/1 돌진 구울도 턴 끝 자폭 시 +1). [시체 폭발], [유령 신부], [흡혈의 피] 등이 시체를 소모해 강력한 강화 효과를 발동합니다.',
    tokens: ['시체']
  },
  {
    id: 'location', category: 'types', icon: '🏛️', name: '장소', en: 'Location',
    short: '전장에 배치되는 건물! 공격받지 않으며 내 턴에 클릭해 능동 발동 (2턴 쿨타임 · 격턴 발동).',
    detail: '장소 카드는 전장 슬롯을 1칸 차지하지만 적의 공격·광역기·공허의 대상이 되지 않습니다. 내 턴에 클릭하면 효과를 발동하고 내구도가 1 줄며 실제 하스스톤과 동일한 2턴 쿨타임(격턴 발동)에 들어갑니다.',
    tokens: ['장소']
  },
  {
    id: 'quest', category: 'types', icon: '📜', name: '퀘스트', en: 'Quest',
    short: '덱에 넣으면 시작 손패에 100% 확정! 조건 달성 시 초강력 5코 전설 보상 획득!',
    detail: '1코스트 전설 주문으로, 게임 시작 시 반드시 첫 손패에 잡힙니다. 시전 후 영웅 옆 구슬(X/Y)의 조건을 달성하면 즉시 5코스트 전설 보상 카드가 손패에 추가됩니다.',
    tokens: ['퀘스트']
  },
  {
    id: 'hero_card', category: 'types', icon: '👑', name: '영웅 교체', en: 'Hero Card',
    short: '영웅 변신 + 방어도 +5 + 강화 영웅 능력 교체 + 그 턴 영능·공격 즉시 초기화!',
    detail: '11개 직업별 전설 변신 카드입니다. 사용하면 초상화와 영웅 능력이 강화 형태로 바뀌고 방어도를 얻으며, 이미 쓴 영웅 능력과 영웅 공격 횟수가 그 턴 즉시 리셋됩니다!',
    tokens: ['영웅 교체']
  },

  // ==================== 비밀 & 아키타입 ====================
  {
    id: 'discover', category: 'archetype', icon: '🔍', name: '발견', en: 'Discover',
    short: '조건에 맞는 카드 3장 중 원하는 1장을 직접 골라 손패에 추가합니다.',
    detail: '화면 중앙에 3장의 후보 카드가 뜨며, 현재 전황에 가장 유리한 1장을 선택해 가져올 수 있습니다.',
    tokens: ['발견']
  },
  {
    id: 'combo', category: 'archetype', icon: '🔗', name: '연계', en: 'Combo',
    short: '이번 턴에 다른 카드를 먼저 1장 이상 냈다면 강화 효과가 발동합니다!',
    detail: '도적의 핵심 기믹입니다. 동전이나 0~1코 카드를 먼저 낸 뒤 연계 카드를 쓰면 추가 피해나 대폭 스탯 강화가 터집니다.',
    tokens: ['연계']
  },
  {
    id: 'secret', category: 'archetype', icon: '❓', name: '비밀', en: 'Secret',
    short: '시전 후 상대가 특정 행동을 할 때 자동으로 발동하는 함정 주문!',
    detail: '마법사·성기사·사냥꾼·도적 등 총 25종의 비밀 카드가 있습니다. 시전 시 영웅 옆 물음표 구슬(?)이 생기며 조건 충족 시 상대 턴에 자동 발동합니다.',
    tokens: ['비밀']
  },
  {
    id: 'jade', category: 'archetype', icon: '🟢', name: '비취 골렘', en: 'Jade Golem',
    short: '소환할 때마다 1/1 → 2/2 → 3/3 … 최대 30/30까지 영구 성장하는 골렘!',
    detail: '비취 골렘을 한 번 소환할 때마다 다음 비취 골렘의 공격력과 체력이 영구적으로 +1/+1씩 계속 커집니다.',
    tokens: ['비취 골렘']
  },
  {
    id: 'highlander', category: 'archetype', icon: '💎', name: '하이랜더', en: 'Highlander',
    short: '내 남은 덱에 중복 카드가 하나도 없으면 초강력 효과 발동!',
    detail: '[리노 잭슨](생명력 완전 회복), [위대한 제프리스](비용 -2 전설 발견), [용의 여왕 알렉스트라자](0코 전설 용 2장) 등이 하이랜더 조건을 사용합니다.',
    tokens: ['하이랜더']
  }
];

export const GLOSSARY_BY_ID = Object.fromEntries(GLOSSARY_ENTRIES.map(e => [e.id, e]));

// Build single longest-first keyword regex for safe text-node decoration inside card descriptions!
const TOKEN_TO_ID = {};
const ALL_TOKENS = [];
for (const entry of GLOSSARY_ENTRIES) {
  for (const tk of entry.tokens) {
    TOKEN_TO_ID[tk] = entry.id;
    ALL_TOKENS.push(tk);
  }
}
ALL_TOKENS.sort((a, b) => b.length - a.length);
const ESC = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const KW_REGEX = new RegExp(`(${ALL_TOKENS.map(ESC).join('|')})`, 'g');

export function decorateKeywordsHTML(html) {
  if (!html) return '';
  const parts = String(html).split(/(<[^>]+>)/g);
  for (let i = 0; i < parts.length; i += 2) {
    if (!parts[i]) continue;
    parts[i] = parts[i].replace(KW_REGEX, (m) => {
      const id = TOKEN_TO_ID[m];
      return id ? `<span class="kw-tip" data-kw-id="${id}">${m}</span>` : m;
    });
  }
  return parts.join('');
}

// ==================== GLOBAL FLOATING KEYWORD TOOLTIP (Works on EVERY card & badge!) ====================
let _tooltipInitialized = false;
let _tipEl = null;
let _activeTarget = null;

export function hideKeywordTooltip() {
  if (_tipEl) _tipEl.classList.add('hidden');
  _activeTarget = null;
}

function ensureTooltipEl() {
  if (_tipEl && document.body.contains(_tipEl)) return _tipEl;
  _tipEl = document.createElement('div');
  _tipEl.id = 'hs-kw-tooltip';
  _tipEl.className = 'hs-kw-tooltip hidden';
  document.body.appendChild(_tipEl);
  return _tipEl;
}

function positionTooltip(clientX, clientY) {
  const el = ensureTooltipEl();
  const pad = 12;
  const w = el.offsetWidth || 280;
  const h = el.offsetHeight || 110;
  let x = clientX + 16;
  let y = clientY - h - 14;
  if (x + w + pad > window.innerWidth) x = Math.max(pad, clientX - w - 16);
  if (y < pad) y = Math.min(window.innerHeight - h - pad, clientY + 20);
  if (y + h + pad > window.innerHeight) y = Math.max(pad, window.innerHeight - h - pad);
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
}

export function initKeywordTooltips() {
  if (_tooltipInitialized || typeof document === 'undefined') return;
  _tooltipInitialized = true;

  document.addEventListener('pointerover', (e) => {
    const target = e.target?.closest?.('[data-kw-id]');
    if (!target) return;
    // Suppress duplicate floating tooltip inside battle hand/board cards where BoardUI's unified hover inspector already explains every keyword cleanly!
    if (target.closest('.hs-tabletop #hs-player-hand .hs-card, .hs-tabletop .hs-minion, .hs-hover-inspector')) {
      hideKeywordTooltip();
      return;
    }
    const entry = GLOSSARY_BY_ID[target.dataset.kwId];
    if (!entry) return;
    _activeTarget = target;
    const tip = ensureTooltipEl();
    tip.innerHTML = `
      <div class="kwt-head">
        <span class="kwt-ic">${entry.icon}</span>
        <strong>${entry.name}</strong>
        <small>${entry.en}</small>
      </div>
      <div class="kwt-body">${entry.short}</div>
      <div class="kwt-detail">${entry.detail}</div>
    `;
    tip.classList.remove('hidden');
    positionTooltip(e.clientX, e.clientY);
  });

  document.addEventListener('pointermove', (e) => {
    if (!_activeTarget || !_tipEl || _tipEl.classList.contains('hidden')) return;
    if (!document.body.contains(_activeTarget) || !e.target?.closest?.('[data-kw-id]')) {
      hideKeywordTooltip();
      return;
    }
    positionTooltip(e.clientX, e.clientY);
  });

  document.addEventListener('pointerout', (e) => {
    if (!_activeTarget) return;
    const related = e.relatedTarget?.closest?.('[data-kw-id]');
    if (related !== _activeTarget) {
      hideKeywordTooltip();
    }
  });

  document.addEventListener('pointerdown', hideKeywordTooltip);
  window.addEventListener('blur', hideKeywordTooltip);
  window.addEventListener('resize', hideKeywordTooltip);
  window.addEventListener('scroll', hideKeywordTooltip, true);
}

// ==================== NON-DESTRUCTIVE IN-GAME GLOSSARY MODAL (Lobby / Deck / Battle!) ====================
export function openGlossaryModal(initialQuery = '') {
  document.querySelector('#hs-glossary-modal')?.remove();

  let activeCat = 'all';
  let query = initialQuery || '';

  const backdrop = document.createElement('div');
  backdrop.id = 'hs-glossary-modal';
  backdrop.className = 'hs-modal-backdrop glossary-backdrop';
  backdrop.innerHTML = `
    <div class="glossary-modal-box">
      <div class="gm-header">
        <div>
          <span class="th-kicker">ASTRAL HEARTH ENCYCLOPEDIA · ${GLOSSARY_ENTRIES.length} KEYWORDS & MECHANICS</span>
          <h2>📖 용어 · 기믹 사전</h2>
        </div>
        <button class="tavern-gold-btn sm" id="btn-gm-close">✕ 닫기</button>
      </div>
      <div class="gm-controls">
        <input type="text" class="tavern-search-input" id="inp-gm-search" value="${query}" placeholder="🔍 궁금한 용어 검색 (예: 마법폭주, 반사, 환생, 대출혈, 거수, 공허, 시체...)">
        <div class="gm-cats">
          ${GLOSSARY_CATEGORIES.map(c => `<button class="tavern-chip sm ${c.id === activeCat ? 'gold' : ''}" data-gm-cat="${c.id}">${c.label}</button>`).join('')}
        </div>
      </div>
      <div class="gm-list" id="gm-list"></div>
    </div>
  `;

  const renderList = () => {
    const q = query.trim().toLowerCase();
    const listEl = backdrop.querySelector('#gm-list');
    if (!listEl) return;
    const items = GLOSSARY_ENTRIES.filter(e => {
      if (activeCat !== 'all' && e.category !== activeCat) return false;
      if (q && !(e.name.toLowerCase().includes(q) || e.en.toLowerCase().includes(q) || e.short.toLowerCase().includes(q) || e.detail.toLowerCase().includes(q))) return false;
      return true;
    });
    listEl.innerHTML = items.length === 0
      ? '<div class="elo-empty">검색 조건에 맞는 용어가 없습니다.</div>'
      : items.map(e => `
          <div class="gm-card">
            <div class="gmc-head">
              <span class="gmc-ic">${e.icon}</span>
              <strong>${e.name}</strong>
              <small>${e.en}</small>
            </div>
            <div class="gmc-short">${e.short}</div>
            <div class="gmc-detail">${e.detail}</div>
          </div>
        `).join('');
  };

  document.body.appendChild(backdrop);
  renderList();

  const close = () => {
    window.removeEventListener('keydown', onEsc);
    backdrop.remove();
  };
  const onEsc = (ev) => { if (ev.code === 'Escape') close(); };
  window.addEventListener('keydown', onEsc);

  backdrop.addEventListener('click', (ev) => { if (ev.target === backdrop) close(); });
  backdrop.querySelector('#btn-gm-close')?.addEventListener('click', close);
  backdrop.querySelectorAll('[data-gm-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.gmCat;
      backdrop.querySelectorAll('[data-gm-cat]').forEach(b => b.classList.toggle('gold', b.dataset.gmCat === activeCat));
      renderList();
    });
  });
  // Korean IME-safe live filtering: NEVER destroys the <input>!
  const inp = backdrop.querySelector('#inp-gm-search');
  inp?.addEventListener('input', (ev) => {
    query = ev.target.value;
    renderList();
  });
  inp?.focus();
}
