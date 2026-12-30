// Complete Deterministic Hearthstone Rules Engine & Elo-Calibrated Tactical AI
import { CARDS, CLASSES, DEFAULT_DECKS, COLLECTIBLE_CARDS, buildAiDeckForTier } from '../data/cards.js';
import { EXPEDITION_TREASURES } from '../data/expeditionExpansion70.js';

const SECRET_NAMES = {
  ice_block: '얼음 방패',
  counterspell: '마법 차단',
  mirror_entity: '거울상',
  noble_sacrifice: '고귀한 희생',
  explosive_trap: '폭발의 덫',
  freezing_trap: '빙결의 덫',
  ambush: '그림자 매복',
  cheat_death: '구사일생',
  explosive_runes: '폭발 룬',
  reckoning_humility: '심판의 성서',
  // v10.2.0: 15 brand-new secrets!
  vaporize: '증발의 화염진',
  ice_barrier: '만년설 얼음 보호막',
  spellbender_ward: '주문 복사 결계',
  potion_of_polymorph: '양 변이 물약',
  avenge: '성전의 복수',
  oh_my_yogg: '이럴 수가!',
  redemption: '천상의 구원',
  snipe: '정밀 저격 사격',
  cat_trick: '그림자 표범 마술',
  venomstrike_trap: '맹독 뱀 함정',
  plagiarize: '암시장 표절술',
  bamboozle: '환영 기만술',
  evasion_veil: '회피의 그림자 장막',
  fel_sigil_trap: '지옥 인장 함정',
  astral_mirror_ward: '성계 반사 결계'
};

// Calibrated 10-Tier AI Skill, Beam Search & Ascension Boss Profiles (930 -> 3000 ELO)
// Every tier's Elo is empirically calibrated via Chained Bradley-Terry MLE Monte Carlo!
export const AI_PROFILES = {
  bronze: {
    id: 'bronze', deckTier: 'bronze', hp: 26, bossHp: 28, armor: 0, bossArmor: 0,
    mulliganMaxCost: 99, smartTactics: false, beamSearch: false,
    missLethalRate: 0.65, playNoise: 0.55, tradeSkipRate: 0.65, skipHeroPowerRate: 0.55,
    perks: { bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 }
  },
  silver: {
    id: 'silver', deckTier: 'silver', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 4, smartTactics: false, beamSearch: false,
    missLethalRate: 0.12, playNoise: 0.10, tradeSkipRate: 0.14, skipHeroPowerRate: 0.10,
    perks: { bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 }
  },
  gold: {
    id: 'gold', deckTier: 'gold', hp: 30, bossHp: 32, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: false, beamSearch: false,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 }
  },
  platinum: {
    id: 'platinum', deckTier: 'gold', hp: 30, bossHp: 34, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: false,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 }
  },
  diamond: {
    id: 'diamond', deckTier: 'diamond', hp: 30, bossHp: 34, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 10,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 }
  },
  legend: {
    id: 'legend', deckTier: 'legend', hp: 36, bossHp: 35, armor: 4, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 10,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 }
  },
  grandmaster: {
    id: 'grandmaster', deckTier: 'legend', hp: 36, bossHp: 38, armor: 4, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 10,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { bonusStartMana: 1, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 }
  },
  challenger: {
    id: 'challenger', deckTier: 'challenger', hp: 40, bossHp: 42, armor: 5, bossArmor: 4,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 12,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { bonusStartMana: 1, extraDrawEvery: 3, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 2 }
  },
  mythic: {
    id: 'mythic', deckTier: 'mythic', hp: 44, bossHp: 46, armor: 6, bossArmor: 5,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 12,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { bonusStartMana: 2, extraDrawEvery: 3, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 2 }
  },
  celestial: {
    id: 'celestial', deckTier: 'celestial', hp: 48, bossHp: 56, armor: 8, bossArmor: 10,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 14,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { bonusStartMana: 2, extraDrawEvery: 2, minionBuffAtk: 1, minionBuffHp: 1, heroPowerPower: 2 }
  }
};

// v14.7.0 — 100% FAIR 30-HP RANKED AI PROFILES (ZERO HP/Armor/Mana/Draw/Stat/HeroPower cheats!)
// ONLY AI decision intelligence & deck quality scale across tiers — both sides start at exact 30 HP, 0 Armor, 0 Bonus Mana!
const FAIR_ZERO_PERKS = Object.freeze({ bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 });
export const FAIR_RANKED_PROFILES = {
  bronze: {
    id: 'bronze', deckTier: 'bronze', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 99, smartTactics: false, beamSearch: false,
    missLethalRate: 0.85, playNoise: 0.80, tradeSkipRate: 0.82, skipHeroPowerRate: 0.78,
    perks: { ...FAIR_ZERO_PERKS }
  },
  silver: {
    id: 'silver', deckTier: 'silver', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 5, smartTactics: false, beamSearch: false,
    missLethalRate: 0.50, playNoise: 0.45, tradeSkipRate: 0.48, skipHeroPowerRate: 0.40,
    perks: { ...FAIR_ZERO_PERKS }
  },
  gold: {
    id: 'gold', deckTier: 'gold', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 4, smartTactics: false, beamSearch: false,
    missLethalRate: 0.22, playNoise: 0.20, tradeSkipRate: 0.22, skipHeroPowerRate: 0.15,
    perks: { ...FAIR_ZERO_PERKS }
  },
  platinum: {
    id: 'platinum', deckTier: 'gold', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: false, beamSearch: false,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { ...FAIR_ZERO_PERKS }
  },
  diamond: {
    id: 'diamond', deckTier: 'diamond', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: false,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { ...FAIR_ZERO_PERKS }
  },
  legend: {
    id: 'legend', deckTier: 'legend', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 3,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { ...FAIR_ZERO_PERKS }
  },
  grandmaster: {
    id: 'grandmaster', deckTier: 'legend', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 7,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { ...FAIR_ZERO_PERKS }
  },
  challenger: {
    id: 'challenger', deckTier: 'challenger', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 10,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { ...FAIR_ZERO_PERKS }
  },
  mythic: {
    id: 'mythic', deckTier: 'mythic', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 14,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { ...FAIR_ZERO_PERKS }
  },
  celestial: {
    id: 'celestial', deckTier: 'celestial', hp: 30, bossHp: 30, armor: 0, bossArmor: 0,
    mulliganMaxCost: 3, smartTactics: true, beamSearch: true, beamWidth: 20,
    missLethalRate: 0, playNoise: 0, tradeSkipRate: 0, skipHeroPowerRate: 0,
    perks: { ...FAIR_ZERO_PERKS }
  }
};

export function getFairRankedProfile(diff = 'silver') {
  const key = normalizeAiTier(diff);
  const p = FAIR_RANKED_PROFILES[key] || FAIR_RANKED_PROFILES.silver;
  return { ...p, perks: { ...FAIR_ZERO_PERKS } };
}

export function normalizeAiTier(diff = 'silver') {
  const map = { easy: 'bronze', normal: 'silver', hard: 'platinum', boss: 'legend' };
  const key = map[diff] || diff;
  return AI_PROFILES[key] ? key : 'silver';
}

let uidCounter = 1;
function nextUid(prefix = 'c') { return `${prefix}_${uidCounter++}`; }

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const STARSHIP_LAUNCH_COST = 5;
const STARSHIP_KEYWORDS = ['taunt', 'divineShield', 'lifesteal', 'windfury', 'poisonous', 'stealth', 'reflect', 'reborn', 'critical', 'charge', 'rush'];

export class HearthEngine {
  constructor() {
    this.events = [];
    this.reset();
  }

  reset() {
    this.phase = 'idle'; // 'idle' | 'mulligan' | 'playing' | 'discover' | 'ended'
    this.turnNumber = 0;
    this.firstSide = 'player'; // 'player' | 'enemy' (50:50 coin flip in Fair Ranked / PvP)
    this.activeSide = 'player'; // 'player' | 'enemy'
    this.winner = null;
    this.players = { player: null, enemy: null };
    this.mulliganMarked = new Set();
    this.discoverState = null; // { side, options, costReduce }
    this.voidField = null; // { turnsLeft, totalTurns, absorbedHp, casterSide }
    this.brawlRule = null;
    this.twistRule = null;
    this.anomalyId = null;
    this.playerTalents = null;
    this.raidConfig = null;
    this.raidPhase = 1;
    this.puzzleConfig = null;
    this.local2P = false;
    this._inOverkill = false;
    this.matchStats = { crits: 0, bleeds: 0, hemoKills: 0, voidSummons: 0, heroTransforms: 0, spellsCast: 0, excaliburUsed: 0, heroDamageDealt: 0, excavates: 0, minisPlayed: 0, finales: 0, secretsTriggered: 0, starshipsLaunched: 0, infusedTriggered: 0, overkillsTriggered: 0, cataclysmsPlayed: 0, mythicsPlayed: 0 };
    this.history = [];
    this.replayFrames = [];
    this._activeDmgContext = null;
    this._turnHeroDmgLog = [];
    this.aiDifficulty = 'silver';
    this.aiProfile = AI_PROFILES.silver;
    this.isSearchSim = false;
    this._searchSide = null;
    this._searchStochastic = false;
    this._use15Ply = true;
    this._forceCrit = null; // null = random 20%, true = forced crit branch, false = forced non-crit branch
    this._forceHemoExec = null; // null = random 10%, true = forced instant kill, false = forced survive
    this._planCache = null;
  }

  getLiveWinProbPct(side = 'player') {
    if (!this.players.player || !this.players.enemy) return 50;
    if (this.phase === 'ended') return this.winner === side ? 100 : 0;
    const sc = this.evalBoardState(side, 0);
    return Math.max(1, Math.min(99, Math.round(this.scoreToWinProb(sc) * 100)));
  }

  recordReplayFrame(actionLabel) {
    if (this.isSearchSim || !this.players.player || !this.players.enemy) return;
    if (this.replayFrames.length >= 120) return;
    const snapBoard = (b) => b.map(m => m.isLocation
      ? `🏛${m.name}(${m.dur})`
      : `${m.isTitan ? '⚜️' : ''}${m.name}(${m.atk}/${m.hp}${m.taunt ? '🛡' : ''}${m.divineShield ? '✨' : ''}${m.dormantTurns ? `🌑${m.dormantTurns}` : ''})`);
    const pl = this.players.player;
    const en = this.players.enemy;
    this.replayFrames.push({
      turn: this.turnNumber,
      side: this.activeSide,
      action: actionLabel,
      winProbPct: this.getLiveWinProbPct('player'),
      plHp: pl.hp, plArm: pl.armor, plMana: pl.mana, plHand: pl.hand.length, plBoard: snapBoard(pl.board),
      enHp: en.hp, enArm: en.armor, enMana: en.mana, enHand: en.hand.length, enBoard: snapBoard(en.board)
    });
  }

  makeCardInstance(cardId, costOverride = null) {
    const def = CARDS[cardId];
    if (!def) return null;
    const isMini = this.brawlRule === 'mini_board' && def.type === 'minion';
    const isCritCarnival = this.brawlRule === 'crit_carnival' || this.anomalyId === 'anom_crit_storm';
    const kws = [...(def.keywords || [])];
    if (isCritCarnival && !kws.includes('critical')) kws.push('critical');
    return {
      uid: nextUid('card'),
      id: def.id,
      name: def.name,
      classId: def.classId,
      type: def.type,
      rarity: def.rarity,
      cost: costOverride !== null ? Math.max(0, costOverride) : (isMini ? 1 : def.cost),
      baseCost: isMini ? 1 : def.cost,
      atk: isMini ? 1 : (def.atk || 0),
      hp: isMini ? 1 : (def.hp || 0),
      dur: def.dur || 0,
      art: def.art,
      desc: def.desc || '',
      keywords: kws,
      isMini: false,
      infuseProgress: 0,
      infused: false,
      def
    };
  }

  makeBouncedCardInstance(m, costOverride = null) {
    const baseDef = CARDS[m.id];
    if (!baseDef) return null;
    if (m.isMini) {
      const miniDef = {
        ...baseDef,
        name: `${baseDef.name} (미니)`,
        miniaturize: false,
        cost: 1,
        atk: 1,
        hp: 1,
        dur: baseDef.type === 'weapon' ? 1 : (baseDef.dur || 0)
      };
      const c = this.makeCardInstance(m.id, costOverride !== null ? costOverride : 1);
      if (!c) return null;
      c.name = miniDef.name;
      c.baseCost = 1;
      c.atk = 1;
      c.hp = 1;
      c.dur = miniDef.dur;
      c.isMini = true;
      c.def = miniDef;
      return c;
    }
    return this.makeCardInstance(m.id, costOverride);
  }

  makeMinionInstance(cardInst, side = null) {
    const def = cardInst.def || CARDS[cardInst.id];
    const kw = new Set(cardInst.keywords || def.keywords || []);
    if (this.anomalyId === 'anom_titan_blessing') kw.add('divineShield');
    if (this.anomalyId === 'anom_lifesteal_aura') kw.add('lifesteal');
    if (this.anomalyId === 'anom_deathrattle_rush') kw.add('rush');
    if (this.anomalyId === 'anom_crit_storm') kw.add('critical');
    const perks = side && this.players[side]?.perks ? this.players[side].perks : null;
    const anomStat = this.anomalyId === 'anom_titan_blessing' ? 2 : 0;
    const bonusAtk = (perks?.minionBuffAtk || 0) + (side && this.hasRelic(side, 'rel_warbanner') ? 1 : 0) + anomStat;
    const bonusHp = (perks?.minionBuffHp || 0) + (side && this.hasRelic(side, 'rel_warbanner') ? 1 : 0) + anomStat;
    const isMini = this.brawlRule === 'mini_board';
    const atk = isMini ? 1 : ((cardInst.atk ?? def.atk ?? 1) + bonusAtk);
    const hp = isMini ? 1 : ((cardInst.hp ?? def.hp ?? 1) + bonusHp);
    return {
      uid: nextUid('m'),
      id: def.id,
      name: def.name,
      art: def.art,
      rarity: def.rarity,
      cost: def.cost,
      isLocation: false,
      isMini: !!cardInst.isMini,
      isTitan: !!def.isTitan,
      titanAbilities: def.titanAbilities ? def.titanAbilities.map(a => ({ ...a })) : null,
      titanUsed: [],
      titanUsedThisTurn: false,
      frenzy: def.frenzy ? { ...def.frenzy } : null,
      frenzyUsed: false,
      dormantTurns: def.dormantTurns || 0,
      dormantAwaken: def.dormantAwaken ? { ...def.dormantAwaken } : null,
      atk,
      baseAtk: def.atk ?? 1,
      hp,
      maxHp: hp,
      taunt: kw.has('taunt'),
      divineShield: kw.has('divineShield'),
      charge: kw.has('charge'),
      rush: kw.has('rush'),
      windfury: kw.has('windfury'),
      lifesteal: kw.has('lifesteal') || !!(side && this.players[side]?.allMinionsLifesteal),
      poisonous: kw.has('poisonous'),
      critical: kw.has('critical'),
      stealth: kw.has('stealth'),
      reflect: kw.has('reflect'),
      reborn: kw.has('reborn'),
      spellburst: def.spellburst ? { ...def.spellburst } : null,
      dieEndOfTurn: !!def.dieEndOfTurn,
      bleed: cardInst.def?.bleed || def.bleed || 0,
      bleedDmg: 0,
      bleedTurns: 0,
      tribe: def.tribe || null,
      spellDamage: def.spellDamage || 0,
      spellCostReduce: def.spellCostReduce || 0,
      freezeOnDamage: !!def.freezeOnDamage,
      onSpellCastBuffAtk: def.onSpellCastBuffAtk || 0,
      onSpellCastAddCard: def.onSpellCastAddCard || null,
      onSpellCastDraw: def.onSpellCastDraw || 0,
      onAllyDamagedArmor: def.onAllyDamagedArmor || 0,
      onAnyMinionDamagedAtk: def.onAnyMinionDamagedAtk || 0,
      onMurlocSummonAtk: def.onMurlocSummonAtk || 0,
      startOfTurnDoom: !!def.startOfTurnDoom,
      knifeJuggler: !!def.knifeJuggler,
      doubleBattlecry: !!def.doubleBattlecry,
      endOfTurnDmg: def.endOfTurnDmg || 0,
      endOfTurnHealAllies: def.endOfTurnHealAllies || 0,
      endOfTurnArmor: def.endOfTurnArmor || 0,
      endOfTurnBuffAllies: def.endOfTurnBuffAllies ? { ...def.endOfTurnBuffAllies } : null,
      endOfTurnSummon: def.endOfTurnSummon || null,
      endOfTurnDiscountHand: def.endOfTurnDiscountHand || 0,
      endOfTurnDkCard: !!def.endOfTurnDkCard,
      endOfTurnDream: !!def.endOfTurnDream,
      tempAtkBuff: 0,
      deathrattle: def.deathrattle ? { ...def.deathrattle } : null,
      overkill: def.overkill ? { ...def.overkill } : null,
      isStarship: !!def.isStarship,
      frozen: false,
      silenced: false,
      summoningSick: !kw.has('charge') || (def.dormantTurns || 0) > 0,
      rushTurnOnly: kw.has('rush') && !kw.has('charge'),
      attacksLeft: ((def.dormantTurns || 0) > 0 || def.isTitan) ? 0 : (kw.has('charge') || kw.has('rush') ? (kw.has('windfury') ? 2 : 1) : 0),
      def
    };
  }

  makeLocationInstance(cardInst) {
    const def = cardInst.def || CARDS[cardInst.id];
    const dur = cardInst.dur || def.dur || 3;
    return {
      uid: nextUid('loc'),
      id: def.id,
      name: def.name,
      art: def.art,
      rarity: def.rarity,
      cost: def.cost,
      isLocation: true,
      dur,
      maxDur: dur,
      cooldown: 0,
      locEffect: def.locEffect ? { ...def.locEffect } : null,
      atk: 0,
      baseAtk: 0,
      hp: 99,
      maxHp: 99,
      attacksLeft: 0,
      taunt: false,
      divineShield: false,
      stealth: false,
      reflect: false,
      reborn: false,
      frozen: false,
      def
    };
  }

  isRampCard(card) {
    const def = card?.def || card;
    if (!def) return false;
    const ef = def.effect?.type;
    const bc = def.battlecry?.type;
    return ef === 'ramp_mana' || ef === 'jade_ramp' || ef === 'ramp_and_armor'
      || bc === 'ramp_mana' || !!def.cataclysm?.gainMana
      || def.locEffect?.type === 'ramp_mana';
  }

  runAiMulligan(side, prof = null) {
    const p = this.players[side];
    if (!p || !Array.isArray(p.hand) || p.hand.length === 0) return;
    const profile = prof || this.aiProfile || AI_PROFILES.silver;
    const maxKeep = profile.mulliganMaxCost ?? 99;
    if (maxKeep >= 10) return;

    const isSecond = side !== this.firstSide;
    let toss = [];
    if (!profile.smartTactics) {
      toss = p.hand.filter(c => !c.def?.isQuest && c.cost > maxKeep);
    } else {
      const hasCheap = p.hand.some(c => c.cost <= 2 && (c.type === 'minion' || c.type === 'weapon' || c.type === 'location' || this.isRampCard(c)));
      let keptFour = false;
      const keepIds = new Set();
      for (const c of p.hand) {
        if (c.def?.isQuest) { keepIds.add(c.uid); continue; }
        if (this.isRampCard(c) && c.cost <= 4) { keepIds.add(c.uid); continue; }
        const ef = c.def?.effect?.type;
        const isReactiveSpell = c.type === 'spell' && (
          ['destroy', 'brawl', 'aoe_all_minions', 'polymorph', 'silence', 'human_sacrifice', 'heal_hero', 'gain_armor'].includes(ef)
          || (ef?.startsWith('aoe') && c.cost >= 4)
        );
        if (isReactiveSpell) continue;
        if (c.cost <= 2) { keepIds.add(c.uid); continue; }
        if (c.cost === 3 && (c.type === 'minion' || c.type === 'weapon' || c.type === 'location' || ['draw', 'discover', 'draw_discount', 'excavate', 'secret', 'summon_jade'].includes(ef))) {
          keepIds.add(c.uid); continue;
        }
        if (c.cost === 4 && isSecond && hasCheap && !keptFour && (c.type === 'minion' || c.type === 'location' || c.rarity === 'mythic' || c.rarity === 'legendary')) {
          keptFour = true;
          keepIds.add(c.uid);
        }
      }
      toss = p.hand.filter(c => !keepIds.has(c.uid));
    }

    if (toss.length > 0) {
      const tossSet = new Set(toss.map(c => c.uid));
      p.hand = p.hand.filter(c => !tossSet.has(c.uid));
      for (const c of toss) p.deck.push(c);
      p.deck = shuffle(p.deck);
      for (let i = 0; i < toss.length; i++) this.drawCard(side, true);
    }
  }

  startMatch({ playerClass = 'mage', enemyClass = 'paladin', playerDeckIds = null, enemyDeckIds = null, aiDifficulty = 'silver', aiProfileOverride = null, playerProfileOverride = null, playerRelics = [], bossOverride = null, brawlRule = null, twistRule = null, raidConfig = null, local2P = false, anomalyId = null, playerTalents = null, survivalCarry = null, fairRanked = false, isRankedAuto = false, matchMode = null, firstSide = null, fairCoinFlip = false }) {
    this.reset();
    const isFairRanked = !!(fairRanked || isRankedAuto || (matchMode === 'ranked' && !bossOverride && !raidConfig && !brawlRule && !twistRule));
    this.fairRanked = isFairRanked;
    const resolvedFirst = (firstSide === 'player' || firstSide === 'enemy')
      ? firstSide
      : ((isFairRanked || fairCoinFlip || local2P) ? (Math.random() < 0.5 ? 'player' : 'enemy') : 'player');
    this.firstSide = resolvedFirst;
    const secondSide = this.otherSide(resolvedFirst);
    this.brawlRule = brawlRule || null;
    this.twistRule = twistRule || null;
    this.anomalyId = isFairRanked ? null : (anomalyId || null);
    this.playerTalents = (!isFairRanked && playerTalents && playerTalents.enabled !== false) ? { ...playerTalents } : null;
    this.raidConfig = raidConfig || null;
    this.raidPhase = 1;
    this.local2P = !!local2P;
    this.aiDifficulty = normalizeAiTier(aiDifficulty);
    if (isFairRanked) {
      const baseFair = aiProfileOverride ? { ...aiProfileOverride, hp: 30, bossHp: 30, armor: 0, bossArmor: 0, perks: { ...FAIR_ZERO_PERKS } } : getFairRankedProfile(this.aiDifficulty);
      this.aiProfile = baseFair;
    } else {
      this.aiProfile = aiProfileOverride || AI_PROFILES[this.aiDifficulty] || AI_PROFILES.silver;
    }
    const effPlayerProf = isFairRanked && playerProfileOverride
      ? { ...playerProfileOverride, hp: 30, bossHp: 30, armor: 0, bossArmor: 0, perks: { ...FAIR_ZERO_PERKS } }
      : playerProfileOverride;

    const buildPlayer = (side, classId, customDeck, prof, relicsList = [], bossOv = null) => {
      const cls = CLASSES[classId] || CLASSES.mage;
      const defaultIds = prof
        ? buildAiDeckForTier(classId, prof.deckTier || 'gold')
        : (DEFAULT_DECKS[classId] || DEFAULT_DECKS.mage);
      const deckIds = shuffle(customDeck && customDeck.length >= 1 ? customDeck : defaultIds);
      const isBoss = cls.id === 'boss_lich' || !!bossOv;
      const perks = prof?.perks ? { ...prof.perks } : { bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 };
      const relSet = new Set(relicsList || []);
      const pt = side === 'player' ? this.playerTalents : null;
      const startManaBonus = (perks.bonusStartMana || 0) + (relSet.has('rel_mana_crystal') ? 1 : 0) + (bossOv?.bonusMana || 0) + (this.brawlRule === 'mana_surge' ? 3 : 0) + (this.anomalyId === 'anom_mana_overdrive' ? 3 : 0) + (pt?.startManaBonus || 0);
      const anomHpBonus = this.anomalyId === 'anom_giant_blood' ? 25 : 0;
      const anomArmBonus = this.anomalyId === 'anom_giant_blood' ? 15 : 0;
      let rawHp = bossOv ? bossOv.hp : (prof ? (isBoss ? (prof.bossHp ?? prof.hp) : prof.hp) : 30);
      if (side === 'player' && pt?.startMaxHp && !survivalCarry) rawHp += pt.startMaxHp;
      rawHp += anomHpBonus;
      let hp = this.twistRule === 'wonders_mini' ? Math.min(25, rawHp) : rawHp;
      let maxHp = hp;
      let armor = (bossOv ? (bossOv.armor || 0) : (prof ? (isBoss ? (prof.bossArmor ?? 0) : (prof.armor ?? 0)) : 0)) + (relSet.has('rel_aegis') ? 12 : 0) + anomArmBonus + (side === 'player' && !survivalCarry ? (pt?.startArmor || 0) : 0);
      if (side === 'player' && survivalCarry) {
        maxHp = (survivalCarry.maxHp || 35) + anomHpBonus;
        hp = Math.min(maxHp, (survivalCarry.hp || maxHp) + anomHpBonus);
        armor = (survivalCarry.armor || 0) + (relSet.has('rel_aegis') ? 12 : 0) + anomArmBonus;
      }
      const maxManaCap = this.anomalyId === 'anom_mana_overdrive' ? 14 : 9;
      return {
        side,
        classId: cls.id,
        classDef: cls,
        heroName: bossOv ? bossOv.heroName : cls.heroName,
        portrait: bossOv ? bossOv.portrait : cls.portrait,
        heroCardId: null,
        transformedHeroPower: bossOv?.heroPower ? { ...bossOv.heroPower } : null,
        allMinionsLifesteal: false,
        relics: [...relSet],
        hp,
        maxHp,
        armor,
        mana: 0,
        maxMana: Math.min(maxManaCap, startManaBonus),
        turnsTaken: 0,
        fatigue: 0,
        perks,
        weapon: null, // { id, name, atk, dur, art, onAttackHeal, gorehowl, deathrattle, overkill }
        tempHeroAtk: 0,
        nextTurnHeroAtk: 0,
        heroAttacksLeft: 0,
        heroAttackedThisTurn: false,
        heroFrozen: false,
        bleedDmg: 0,
        bleedTurns: 0,
        immuneThisTurn: false,
        heroPowerUsed: false,
        cardsPlayedThisTurn: 0,
        spellsCastTotal: 0,
        nextSpellDiscount: 0,
        enemySpellTax: 0,
        jadeCounter: 0,
        cthunBonus: 0,
        secrets: [],
        graveyard: [],
        corpses: 0,
        excavateTier: 0,
        excavateCount: 0,
        starship: { pieces: [], atk: 0, hp: 0, keywords: [], bleed: 0, spellDamage: 0, launchEffects: [] },
        starshipDiscount: 0,
        starshipLaunchedCount: 0,
        finaleManiaUsedThisTurn: false,
        activeQuest: null,
        deck: deckIds.map(id => this.makeCardInstance(id)).filter(Boolean),
        hand: [],
        board: [],
        _deckLeft: 0,
        _virtualDraws: 0
      };
    };

    this.players.player = buildPlayer('player', playerClass, playerDeckIds, effPlayerProf, isFairRanked ? [] : playerRelics, null);
    this.players.enemy = buildPlayer('enemy', enemyClass, enemyDeckIds, this.aiProfile, [], isFairRanked ? null : bossOverride);

    // Guarantee any 1-cost Legendary Quest card in deck is drawn in the opening hand!
    for (const s of ['player', 'enemy']) {
      const dk = this.players[s].deck;
      const qIdx = dk.findIndex(c => c.def?.isQuest);
      if (qIdx >= 0) {
        const [qCard] = dk.splice(qIdx, 1);
        dk.push(qCard); // deck.pop() draws from the end!
      }
    }

    // 50:50 Fair Coin Flip: Going 1st draws 3 cards; Going 2nd draws 4 cards + receives The Coin after Mulligan!
    const playerStartDraws = resolvedFirst === 'player' ? 3 : 4;
    const enemyStartDraws = resolvedFirst === 'enemy' ? 3 : 4;
    for (let i = 0; i < playerStartDraws; i++) this.drawCard('player', true);
    if (this.playerTalents?.startExtraDraw > 0) {
      for (let i = 0; i < this.playerTalents.startExtraDraw; i++) this.drawCard('player', true);
    }
    for (let i = 0; i < enemyStartDraws; i++) this.drawCard('enemy', true);

    // Constellation Talent Start-of-Match Bonuses (Opening Strike & Sentinel Guard)!
    if (this.playerTalents?.openingHeroDmg > 0) {
      this.damageHero('enemy', this.playerTalents.openingHeroDmg, 'player', '☄️ 선제 유성');
    }
    if (this.playerTalents?.startSentinelLv > 0 && this.players.player.board.length < 7) {
      const lv = this.playerTalents.startSentinelLv;
      const sGuard = this.summonToken('player', 'tok_dk_totem_guard');
      if (sGuard) {
        sGuard.name = `태초의 수호병 Lv.${lv}`;
        sGuard.atk = lv;
        sGuard.hp = lv + 2;
        sGuard.maxHp = lv + 2;
        sGuard.taunt = true;
      }
    }

    // Dungeon Relic start-of-match gifts (5-cost Excalibur / Void Ritual)!
    if (this.hasRelic('player', 'rel_excalibur') && this.players.player.hand.length < 10) {
      this.players.player.hand.push(this.makeCardInstance('sp_excalibur', 5));
    }
    if (this.hasRelic('player', 'rel_void_ritual')) {
      if (this.players.player.hand.length < 10) this.players.player.hand.push(this.makeCardInstance('sp_human_sacrifice', 0));
      const guard = this.summonToken('player', 'tok_dk_totem_guard');
      if (guard) { guard.atk = 1; guard.hp = 3; guard.maxHp = 3; }
    }

    // Smart AI Mulligan scaled by tier (keeps Quests, 1-3c tempo, <=4c mana ramp; tosses reactive bricks!)
    this.runAiMulligan('enemy', this.aiProfile);

    if (secondSide === 'enemy') {
      this.players.enemy.hand.push(this.makeCardInstance('the_coin'));
    }

    // Special Brawl Start-of-Match Rules!
    if (this.brawlRule === 'eternal_void') {
      this.voidField = { turnsLeft: 5, totalTurns: 5, absorbedHp: 3, casterSide: 'player' };
    }
    if (this.brawlRule === 'dk_war') {
      for (const s of ['player', 'enemy']) {
        const plObj = this.players[s];
        const dkDef = CARDS[`dk_${plObj.classId}`] || CARDS.dk_mage;
        if (dkDef) {
          plObj.heroName = dkDef.name;
          plObj.portrait = dkDef.art;
          plObj.heroCardId = dkDef.id;
          plObj.armor += dkDef.armorGain || 5;
          if (dkDef.heroPower) plObj.transformedHeroPower = { ...dkDef.heroPower };
          if (dkDef.id === 'dk_mage') plObj.allMinionsLifesteal = true;
        }
      }
    }

    // Special Twist Start-of-Match Rules!
    if (this.twistRule === 'starship_orbit') {
      const orbitArt = CARDS.tok_starship_hull?.art || './assets/art/hs_exodar.jpg';
      for (const s of ['player', 'enemy']) {
        const orbitDef = {
          id: 'tok_orbit_starship_piece',
          name: '궤도 우주선 부품',
          classId: 'neutral',
          type: 'minion',
          rarity: 'common',
          cost: 2,
          atk: 2,
          hp: 3,
          tribe: 'mech',
          keywords: ['taunt'],
          starshipPiece: true,
          uncollectible: true,
          art: orbitArt,
          desc: '도발 · 우주선 부품'
        };
        const orbitCard = {
          uid: nextUid('card'),
          id: orbitDef.id,
          name: orbitDef.name,
          classId: 'neutral',
          type: 'minion',
          rarity: 'common',
          cost: 2,
          baseCost: 2,
          atk: 2,
          hp: 3,
          dur: 0,
          art: orbitArt,
          desc: orbitDef.desc,
          keywords: ['taunt'],
          isMini: false,
          infuseProgress: 0,
          infused: false,
          def: orbitDef
        };
        const m = this.makeMinionInstance(orbitCard, s);
        m.atk = 2;
        m.hp = 3;
        m.maxHp = 3;
        this.players[s].board.push(m);
        this.emit({ type: 'summon', side: s, minion: m });
        this.onMinionSummoned(s, m);
      }
    }

    this.phase = 'mulligan';
    this.mulliganMarked.clear();
    return this.flushEvents();
  }

  startPuzzle(puzzle) {
    this.reset();
    this.puzzleConfig = puzzle;
    const st = puzzle.setup || {};
    const makeEmptyPlayer = (side, classId, hp, armor = 0) => {
      const cls = CLASSES[classId] || CLASSES.mage;
      return {
        side, classId: cls.id, classDef: cls,
        heroName: cls.heroName, portrait: cls.portrait,
        heroCardId: null, transformedHeroPower: null, allMinionsLifesteal: false,
        relics: [], hp, maxHp: Math.max(30, hp), armor,
        mana: st.mana ?? 10, maxMana: st.mana ?? 10,
        turnsTaken: 1, fatigue: 0,
        perks: { bonusStartMana: 0, extraDrawEvery: 0, minionBuffAtk: 0, minionBuffHp: 0, heroPowerPower: 1 },
        weapon: null, tempHeroAtk: 0, nextTurnHeroAtk: 0, heroAttacksLeft: 0, heroAttackedThisTurn: false,
        heroFrozen: false, bleedDmg: 0, bleedTurns: 0, immuneThisTurn: false,
        heroPowerUsed: false, cardsPlayedThisTurn: 0, spellsCastTotal: 0,
        nextSpellDiscount: 0, enemySpellTax: 0, jadeCounter: 0, cthunBonus: 0,
        secrets: [], graveyard: [], corpses: side === 'player' ? (st.playerCorpses || 0) : 0,
        excavateTier: side === 'player' ? (st.playerExcavateTier || 0) : 0,
        excavateCount: side === 'player' ? (st.playerExcavateCount || 0) : 0,
        starship: { pieces: [], atk: 0, hp: 0, keywords: [], bleed: 0, spellDamage: 0, launchEffects: [] },
        starshipDiscount: side === 'player' ? (st.playerStarshipDiscount || 0) : 0,
        starshipLaunchedCount: 0,
        finaleManiaUsedThisTurn: false,
        activeQuest: null, deck: [], hand: [], board: [], _deckLeft: 0, _virtualDraws: 0
      };
    };

    this.players.player = makeEmptyPlayer('player', puzzle.classId || 'mage', st.playerHp ?? 15, st.playerArmor || 0);
    this.players.enemy = makeEmptyPlayer('enemy', puzzle.enemyClass || 'warrior', st.enemyHp ?? 15, st.enemyArmor || 0);

    if (st.playerStarship) {
      const ps = st.playerStarship;
      const pieces = Array.isArray(ps.pieces) ? ps.pieces.map(pc => ({ ...pc, keywords: [...(pc.keywords || [])] })) : [];
      if (pieces.length === 0 && ((ps.atk || 0) > 0 || (ps.hp || 0) > 0)) {
        pieces.push({ name: '우주선 부품', atk: ps.atk || 1, hp: ps.hp || 1, keywords: [...(ps.keywords || [])], art: CARDS.tok_starship_hull?.art || './assets/art/hs_exodar.jpg' });
      }
      this.players.player.starship = {
        pieces,
        atk: ps.atk ?? pieces.reduce((s, x) => s + (x.atk || 0), 0),
        hp: ps.hp ?? pieces.reduce((s, x) => s + (x.hp || 0), 0),
        keywords: [...(ps.keywords || [])],
        bleed: ps.bleed || 0,
        spellDamage: ps.spellDamage || 0,
        launchEffects: Array.isArray(ps.launchEffects) ? ps.launchEffects.map(e => ({ ...e })) : []
      };
    }

    if (st.heroTransformId && CARDS[st.heroTransformId]) {
      const hDef = CARDS[st.heroTransformId];
      const pl = this.players.player;
      pl.heroName = hDef.name;
      pl.portrait = hDef.art;
      pl.heroCardId = hDef.id;
      if (hDef.heroPower) pl.transformedHeroPower = { ...hDef.heroPower };
    }

    // Exact deterministic deck (last element = drawn first!)
    if (Array.isArray(st.playerDeck)) {
      this.players.player.deck = [...st.playerDeck].reverse().map(id => this.makeCardInstance(id)).filter(Boolean);
    }
    if (Array.isArray(st.playerHand)) {
      this.players.player.hand = st.playerHand.map(id => this.makeCardInstance(id)).filter(Boolean);
    }

    const populateBoard = (side, list) => {
      for (const spec of (list || [])) {
        const ci = this.makeCardInstance(spec.id);
        if (!ci) continue;
        if (spec.isLocation || ci.type === 'location') {
          const loc = this.makeLocationInstance(ci);
          loc.cooldown = 0;
          this.players[side].board.push(loc);
        } else {
          const m = this.makeMinionInstance(ci, side);
          if (spec.atk !== undefined) m.atk = spec.atk;
          if (spec.hp !== undefined) { m.hp = spec.hp; m.maxHp = Math.max(m.maxHp, spec.hp); }
          if (spec.ready) { m.summoningSick = false; m.rushTurnOnly = false; m.attacksLeft = m.windfury ? 2 : 1; }
          else { m.summoningSick = true; m.attacksLeft = 0; }
          this.players[side].board.push(m);
        }
      }
    };
    populateBoard('player', st.playerBoard);
    populateBoard('enemy', st.enemyBoard);

    this.turnNumber = 1;
    this.phase = 'playing';
    this.activeSide = 'player';
    return this.flushEvents();
  }

  checkPuzzleVictory() {
    if (!this.puzzleConfig || this.isSearchSim || this.phase === 'ended') return false;
    try {
      if (this.puzzleConfig.checkWin(this)) {
        this.phase = 'ended';
        this.winner = 'player';
        this.emit({ type: 'banner', text: '🧩 퍼즐 클리어!!', subtext: `${this.puzzleConfig.name} 완벽 해법 성공!` });
        this.emit({ type: 'game_over', winner: 'player' });
        return true;
      }
    } catch (_) {}
    return false;
  }

  checkRaidPhaseTransition() {
    if (!this.raidConfig || this.isSearchSim || this.phase === 'ended') return;
    const boss = this.players.enemy;
    const pl = this.players.player;
    const phases = this.raidConfig.phases || [];
    for (const ph of phases) {
      if (ph.phase > this.raidPhase && ph.threshold && boss.hp <= ph.threshold) {
        this.raidPhase = ph.phase;
        this.emit({ type: 'banner', text: ph.title, subtext: ph.desc });
        this.addHistory(`🐉 레이드 페이즈 전환! ${ph.title}`, 'enemy');
        if (this.raidConfig.id === 'raid_helios') {
          if (ph.phase === 2) {
            for (const m of [...pl.board]) { if (!m.isLocation) this.damageMinion('player', m, 3, 'enemy', false); }
            boss.weapon = { id: 'raid_helios', name: '태양의 대검', atk: 3, dur: 3, art: './assets/art/raid_helios.jpg', onAttackHeal: 0 };
            boss.transformedHeroPower = { id: 'hp_raid_helios_2', name: '초열 광선', cost: 2, needsTarget: false, desc: '적 영웅 피해 3', effect: { type: 'enemy_hero_dmg', amount: 3 } };
          } else if (ph.phase === 3) {
            this.gainArmor('enemy', 10);
            this.summonToken('enemy', 'm_water_elem');
            this.summonToken('enemy', 'm_water_elem');
            if (boss.hand.length < 10) boss.hand.push(this.makeCardInstance('m_fireball', 0));
          }
        } else if (this.raidConfig.id === 'raid_leviathan') {
          if (ph.phase === 2) {
            for (const m of pl.board) { if (!m.isLocation) { m.frozen = true; m.attacksLeft = 0; } }
            this.summonToken('enemy', 'tok_col_claw');
          } else if (ph.phase === 3) {
            this.gainArmor('enemy', 10);
            this.summonToken('enemy', 'tok_col_claw');
            this.summonToken('enemy', 'tok_col_claw');
            for (const em of boss.board) { if (!em.isLocation) { em.atk += 2; em.hp += 2; em.maxHp += 2; } }
          }
        } else if (this.raidConfig.id === 'raid_archon_zero') {
          if (ph.phase === 2) {
            this.voidField = { turnsLeft: 5, totalTurns: 5, absorbedHp: (this.voidField?.absorbedHp || 0) + 10, casterSide: 'enemy' };
          } else if (ph.phase === 3) {
            this.gainArmor('enemy', 15);
            this.summonToken('enemy', 'col_void_hydra');
            boss.perks = { ...(boss.perks || {}), heroPowerPower: 3 };
          }
        } else if (this.raidConfig.id === 'cat_boss_deathwing') {
          if (ph.phase === 2) {
            for (const s of ['player', 'enemy']) {
              for (const m of this.players[s].board) { if (!m.isLocation) m.hp = 0; }
            }
            this.resolveDeaths();
            for (let k = 0; k < 2; k++) {
              const dr = this.summonToken('enemy', 'tok_dk_frost_wyrm');
              if (dr) { dr.name = '용암 비룡'; dr.atk = 6; dr.hp = 6; dr.maxHp = 6; dr.taunt = true; }
            }
          } else if (ph.phase === 3) {
            this.gainArmor('enemy', 25);
            boss.weapon = { id: 'cat_boss_deathwing', name: '파괴자의 용발톱', atk: 7, dur: 3, art: './assets/art/card_dragon.jpg', onAttackHeal: 0, critical: true };
            boss.transformedHeroPower = { id: 'hp_cat_dw_2', name: '대격변 용암폭풍', cost: 2, needsTarget: false, desc: '모든 플레이어 하수인 피해 3 & 적 영웅 피해 3!', effect: { type: 'cat_deathwing_p2' } };
          } else if (ph.phase === 4) {
            this.voidField = { turnsLeft: 5, totalTurns: 5, absorbedHp: (this.voidField?.absorbedHp || 0) + 14, casterSide: 'enemy' };
            this.gainArmor('enemy', 20);
            const ob = this.summonToken('enemy', 'tok_dk_frost_wyrm');
            if (ob) { ob.name = '흑요석 파괴자'; ob.atk = 8; ob.hp = 8; ob.maxHp = 8; ob.taunt = true; ob.divineShield = true; }
          }
        } else if (this.raidConfig.id === 'cat_boss_murozond') {
          if (ph.phase === 2) {
            for (const m of pl.board) { if (!m.isLocation) { m.frozen = true; m.attacksLeft = 0; } }
            boss.maxMana = Math.min(15, boss.maxMana + 2);
            boss.mana = Math.min(boss.maxMana, boss.mana + 2);
            for (let k = 0; k < 2; k++) {
              const tg = this.summonToken('enemy', 'tok_dk_frost_wyrm');
              if (tg) { tg.name = '시간 파수꾼'; tg.atk = 5; tg.hp = 5; tg.maxHp = 5; tg.divineShield = true; }
            }
          } else if (ph.phase === 3) {
            this.gainArmor('enemy', 30);
            pl.enemySpellTax = (pl.enemySpellTax || 0) + 2;
            const td = this.summonToken('enemy', 'tok_dk_frost_wyrm');
            if (td) { td.name = '시공 용군주'; td.atk = 7; td.hp = 7; td.maxHp = 7; td.taunt = true; }
          } else if (ph.phase === 4) {
            this.healHero('enemy', 20);
            this.gainArmor('enemy', 25);
            boss.transformedHeroPower = { id: 'hp_cat_mur_2', name: '종말의 시간폭풍', cost: 2, needsTarget: false, desc: '모든 적에게 피해 3 & 카드 1장 드로우!', effect: { type: 'cat_murozond_p2' } };
          }
        } else if (this.raidConfig.id === 'cat_boss_archon_cataclysm') {
          if (ph.phase === 2) {
            this.voidField = { turnsLeft: 5, totalTurns: 5, absorbedHp: (this.voidField?.absorbedHp || 0) + 15, casterSide: 'enemy' };
            this.gainArmor('enemy', 20);
          } else if (ph.phase === 3) {
            for (const m of [...pl.board]) { if (!m.isLocation) this.damageMinion('player', m, 6, 'enemy', false); }
            boss.weapon = { id: 'cat_boss_archon', name: '창세의 낫 Ω', atk: 8, dur: 3, art: './assets/art/boss_archon.jpg', onAttackHeal: 4, critical: true };
            this.summonToken('enemy', 'col_void_hydra');
          } else if (ph.phase === 4) {
            this.gainArmor('enemy', 35);
            boss.transformedHeroPower = { id: 'hp_cat_arc_2', name: '종말 심판 CATACLYSM', cost: 2, needsTarget: false, desc: '적 영웅 방어관통 피해 4 & 4/4 공허 기사 소환!', effect: { type: 'cat_archon_p2' } };
          }
        } else if (this.raidConfig.id === 'cat_boss_sargeras') {
          if (ph.phase === 2) {
            for (const m of [...pl.board]) { if (!m.isLocation) this.damageMinion('player', m, 3, 'enemy', false); }
            for (let k = 0; k < 2; k++) {
              const inf = this.summonToken('enemy', 'tok_fel_demon');
              if (inf) { inf.name = '지옥불 정령'; inf.atk = 5; inf.hp = 5; inf.maxHp = 5; inf.taunt = true; }
            }
          } else if (ph.phase === 3) {
            this.gainArmor('enemy', 30);
            boss.weapon = { id: 'cat_boss_sargeras', name: '고르샬라크 Ω', atk: 8, dur: 3, art: './assets/art/titan_sargeras.jpg', onAttackHeal: 0, critical: true, bleed: 3 };
            boss.transformedHeroPower = { id: 'hp_cat_sarg_2', name: '종말의 지옥불 폭풍', cost: 2, needsTarget: false, desc: '모든 적에게 피해 3 & 4/4 도발·생흡 지옥 악마 소환!', effect: { type: 'cat_sargeras_p2' } };
          } else if (ph.phase === 4) {
            this.gainArmor('enemy', 30);
            this.voidField = { turnsLeft: 5, totalTurns: 5, absorbedHp: (this.voidField?.absorbedHp || 0) + 14, casterSide: 'enemy' };
            const col = this.summonToken('enemy', 'tok_fel_demon');
            if (col) { col.name = '지옥 군단 거수'; col.atk = 9; col.hp = 9; col.maxHp = 9; col.taunt = true; col.lifesteal = true; col.divineShield = true; }
          }
        }
      }
    }
  }

  toggleMulliganCard(cardUid) {
    if (this.phase !== 'mulligan') return;
    if (this.mulliganMarked.has(cardUid)) this.mulliganMarked.delete(cardUid);
    else this.mulliganMarked.add(cardUid);
  }

  confirmMulligan() {
    if (this.phase !== 'mulligan') return [];
    const p = this.players.player;
    const toReplace = p.hand.filter(c => this.mulliganMarked.has(c.uid));
    p.hand = p.hand.filter(c => !this.mulliganMarked.has(c.uid));
    for (const c of toReplace) {
      p.deck.push(c);
    }
    p.deck = shuffle(p.deck);
    for (let i = 0; i < toReplace.length; i++) {
      this.drawCard('player', true);
    }
    if (this.firstSide === 'enemy' && p.hand.length < 10) {
      p.hand.push(this.makeCardInstance('the_coin'));
    }
    this.mulliganMarked.clear();
    this.phase = 'playing';
    const first = this.firstSide || 'player';
    this.addHistory(
      first === 'player'
        ? `🪙 동전 던지기: ${p.heroName} 선공! (시작 3장)`
        : `🪙 동전 던지기: ${this.players.enemy.heroName} 선공! (${p.heroName} 후공 4장 + 동전 한 닢)`,
      'system'
    );
    this.activeSide = first;
    this.startTurn(first);
    return this.flushEvents();
  }

  emit(ev) { if (!this.isSearchSim) this.events.push(ev); }
  flushEvents() {
    if (this.isSearchSim) return [];
    const out = this.events;
    this.events = [];
    return out;
  }

  otherSide(side) { return side === 'player' ? 'enemy' : 'player'; }

  getHeroPower(side) {
    const p = this.players[side];
    if (!p) return null;
    const hp = p.transformedHeroPower || p.classDef.heroPower;
    if (hp && this.anomalyId === 'anom_hero_power_zero') return { ...hp, cost: 0 };
    return hp;
  }

  hasRelic(side, relicId) {
    return !!this.players[side]?.relics?.includes(relicId);
  }

  gainCorpses(side, amount = 1) {
    if (!amount || amount <= 0) return;
    const p = this.players[side];
    if (!p) return;
    p.corpses = (p.corpses || 0) + amount;
    this.emit({ type: 'corpse_gain', side, amount, total: p.corpses });
    this.advanceQuest(side, 'corpse', amount);
  }

  spendCorpses(side, amount = 1) {
    const p = this.players[side];
    if (!p || (p.corpses || 0) < amount) return false;
    p.corpses -= amount;
    return true;
  }

  gainArmor(side, amount) {
    if (!amount || amount <= 0) return;
    const p = this.players[side];
    if (!p) return;
    p.armor += amount;
    this.emit({ type: 'armor', side, amount });
    this.advanceQuest(side, 'armor', amount);
  }

  advanceQuest(side, trigger, delta = 1) {
    if (!delta || delta <= 0) return;
    const p = this.players[side];
    if (!p || !p.activeQuest || p.activeQuest.trigger !== trigger) return;
    p.activeQuest.progress = Math.min(p.activeQuest.goal, (p.activeQuest.progress || 0) + delta);
    if (p.activeQuest.progress >= p.activeQuest.goal) {
      const q = p.activeQuest;
      p.activeQuest = null;
      const rew = this.makeCardInstance(q.rewardId);
      if (rew && p.hand.length < 10) p.hand.push(rew);
      this.emit({ type: 'banner', text: `📜 퀘스트 완료: ${q.name}!`, subtext: `전설 보상 [${rew?.name || '보상'}]이(가) 손에 추가되었습니다!` });
      this.addHistory(`📜 퀘스트 완료! [${q.name}] → [${rew?.name}] 획득!`, side);
    }
  }

  canTradeCard(side, card) {
    if (this.phase !== 'playing' || this.activeSide !== side || !card?.def?.tradeable) return false;
    const p = this.players[side];
    if (!p || p.mana < 1) return false;
    return this.isSearchSim ? p._deckLeft > 0 : p.deck.length > 0;
  }

  canForgeCard(side, card) {
    if (this.phase !== 'playing' || this.activeSide !== side || !card?.def?.forge || card.forged) return false;
    const p = this.players[side];
    return !!p && p.mana >= (card.def.forge.cost || 2);
  }

  forgeCard(side, cardUid) {
    const p = this.players[side];
    if (!p) return [];
    const card = p.hand.find(c => c.uid === cardUid);
    if (!this.canForgeCard(side, card)) return [];
    const f = card.def.forge;
    const fCost = f.cost || 2;
    p.mana -= fCost;
    card.forged = true;
    card.name = f.name || `${card.name} (제련★)`;
    if (typeof f.atk === 'number') card.atk = f.atk;
    if (typeof f.hp === 'number') card.hp = f.hp;
    if (f.desc) card.desc = f.desc;
    if (f.keywords) card.keywords = [...f.keywords];
    card.def = {
      ...card.def,
      name: card.name,
      atk: card.atk,
      hp: card.hp,
      desc: card.desc,
      keywords: card.keywords,
      ...(f.bleed ? { bleed: f.bleed } : {}),
      ...(f.battlecry ? { battlecry: f.battlecry } : {}),
      ...(f.effect ? { effect: f.effect } : {})
    };
    this.emit({ type: 'forge_card', side, card });
    this.addHistory(`⚒️ 제련 완료! [${card.name}] (${fCost}마나)`, side);
    this.recordReplayFrame(`⚒️ 제련: [${card.name}]`);
    return this.flushEvents();
  }

  tradeCard(side, cardUid) {
    const p = this.players[side];
    if (!p) return [];
    const idx = p.hand.findIndex(c => c.uid === cardUid);
    if (idx < 0) return [];
    const card = p.hand[idx];
    if (!this.canTradeCard(side, card)) return [];
    p.mana -= 1;
    p.hand.splice(idx, 1);
    const drawn = this.drawCard(side, false);
    if (!this.isSearchSim) {
      p.deck.push(card);
      p.deck = shuffle(p.deck);
    } else {
      p._deckLeft += 1;
    }
    this.emit({ type: 'trade_card', side, card, drawn });
    const hideTradeName = (side === 'enemy' || this.local2P);
    this.addHistory(
      hideTradeName
        ? `🔄 ${p.heroName}: 교환성 — 카드 1장 교체 (1마나)`
        : `🔄 ${p.heroName}: 교환성 [${card.name}] 덱에 섞고 1장 드로우 (1마나)`,
      side
    );
    this.checkGameOver();
    return this.flushEvents();
  }

  canActivateLocation(side, loc) {
    return this.phase === 'playing' && this.activeSide === side && !!loc?.isLocation && loc.dur > 0 && (loc.cooldown || 0) <= 0;
  }

  canUseTitanAbility(side, minion) {
    if (this.phase !== 'playing' || this.activeSide !== side) return false;
    if (!minion || !minion.isTitan || minion.silenced || minion.frozen || minion.hp <= 0) return false;
    if (minion.titanUsedThisTurn) return false;
    const total = minion.titanAbilities?.length || 0;
    return (minion.titanUsed?.length || 0) < total;
  }

  getRemainingTitanAbilities(minion) {
    if (!minion?.isTitan || !minion.titanAbilities) return [];
    const used = new Set(minion.titanUsed || []);
    return minion.titanAbilities.filter(a => !used.has(a.id));
  }

  useTitanAbility(side, minionUid, abilityId) {
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    if (!p) return [];
    const m = p.board.find(x => x.uid === minionUid);
    if (!this.canUseTitanAbility(side, m)) return [];
    const ab = (m.titanAbilities || []).find(a => a.id === abilityId && !(m.titanUsed || []).includes(a.id));
    if (!ab) return [];

    m.titanUsed = [...(m.titanUsed || []), ab.id];
    m.titanUsedThisTurn = true;
    m.attacksLeft = 0;
    m.stealth = false;

    this.emit({ type: 'titan_ability', side, uid: m.uid, titanName: m.name, abilityName: ab.name, icon: ab.icon });
    this.emit({ type: 'banner', text: `⚜️ 티탄 권능: ${ab.name}!`, subtext: `[${m.name}] ${ab.desc}` });
    this.addHistory(`⚜️ 티탄 [${m.name}] 권능 발동 → [${ab.name}] (${m.titanUsed.length}/3)`, side);

    const prevDmgCtx = this._activeDmgContext;
    this._activeDmgContext = { source: `${m.name}: ${ab.name}`, kind: 'titan' };
    try {
    const ef = ab.effect || {};
    const oppMins = () => opp.board.filter(x => !x.isLocation && !x.dormantTurns && x.hp > 0);
    const ownMins = () => p.board.filter(x => !x.isLocation && !x.dormantTurns && x.hp > 0);

    switch (ef.type) {
      case 'titan_mage_fireballs': {
        const fbCnt = ef.count || 1;
        for (let i = 0; i < fbCnt && p.hand.length < 10; i++) p.hand.push(this.makeCardInstance('m_fireball', 0));
        this.drawCard(side, false);
        break;
      }
      case 'titan_aoe_freeze':
        for (const em of [...oppMins()]) { this.damageMinion(opp.side, em, ef.amount || 3, side, false); em.frozen = true; em.attacksLeft = 0; }
        break;
      case 'titan_spell_armor':
        m.spellDamage = (m.spellDamage || 0) + (ef.spellDmg || 2);
        this.gainArmor(side, ef.armor || 6);
        break;
      case 'titan_pacify_enemies':
        for (const em of oppMins()) { em.atk = Math.min(em.atk, ef.atk || 2); em.hp = Math.min(em.hp, ef.hp || 2); em.maxHp = Math.min(em.maxHp, ef.hp || 2); }
        break;
      case 'titan_buff_all_shield':
        for (const am of ownMins()) { am.atk += ef.atk || 2; am.hp += ef.hp || 2; am.maxHp += ef.hp || 2; am.divineShield = true; }
        break;
      case 'titan_draw_heal':
        for (let i = 0; i < (ef.draw || 2); i++) this.drawCard(side, false);
        this.healHero(side, ef.heal || 6);
        break;
      case 'titan_armor_draw':
        this.gainArmor(side, ef.armor || 8);
        for (let i = 0; i < (ef.draw || 1); i++) this.drawCard(side, false);
        break;
      case 'titan_equip_weapon':
        p.weapon = { id: m.id, name: ef.name || '티탄 무기', atk: ef.atk || 4, dur: ef.dur || 3, art: m.art, onAttackHeal: 0, critical: !!ef.critical, bleed: ef.bleed || 0 };
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      case 'titan_buff_self':
        m.atk += ef.atk || 0; m.hp += ef.hp || 0; m.maxHp += ef.hp || 0;
        if (ef.taunt) m.taunt = true;
        if (ef.reflect) m.reflect = true;
        if (ef.stealth) m.stealth = true;
        if (ef.windfury) m.windfury = true;
        if (ef.critical) m.critical = true;
        if (ef.divineShield) m.divineShield = true;
        if (ef.reborn) m.reborn = true;
        break;
      case 'titan_multi_snipe':
        for (let i = 0; i < (ef.count || 2); i++) {
          const pool = [{ kind: 'hero' }, ...oppMins().map(x => ({ kind: 'minion', m: x }))];
          const pick = this.isSearchSim ? pool[pool.length - 1] : pool[Math.floor(Math.random() * pool.length)];
          if (pick.kind === 'hero') this.damageHero(opp.side, ef.dmg || 4, side, null, false, ef.bleed || 0);
          else this.damageMinion(opp.side, pick.m, ef.dmg || 4, side, false, null, ef.bleed || 0, false);
        }
        break;
      case 'titan_draw_buff_all':
        for (let i = 0; i < (ef.draw || 1); i++) this.drawCard(side, false);
        for (const am of ownMins()) { am.atk += ef.atk || 1; am.hp += ef.hp || 1; am.maxHp += ef.hp || 1; }
        break;
      case 'titan_summon_buffed':
        for (let i = 0; i < (ef.count || 2) && p.board.length < 7; i++) {
          const tok = this.summonToken(side, ef.tokenId || 'tok_hound');
          if (tok && (ef.atk || ef.hp)) {
            tok.atk = Math.max(1, tok.atk + (ef.atk || 0));
            tok.hp = Math.max(1, tok.hp + (ef.hp || 0));
            tok.maxHp = Math.max(1, tok.maxHp + (ef.hp || 0));
          }
        }
        break;
      case 'titan_face_draw':
        this.damageHero(opp.side, ef.dmg || 5, side);
        for (let i = 0; i < (ef.draw || 1); i++) this.drawCard(side, false);
        break;
      case 'titan_erase_strongest': {
        const sorted = [...oppMins()].sort((a, b) => (b.atk + b.hp) - (a.atk + a.hp)).slice(0, ef.count || 2);
        for (const em of sorted) {
          const idx = opp.board.findIndex(x => x.uid === em.uid);
          if (idx >= 0) opp.board.splice(idx, 1); // True erasure: bypasses deathrattle & reborn!
        }
        break;
      }
      case 'titan_create_leg_heal': {
        const legs = COLLECTIBLE_CARDS.filter(c => c.rarity === 'legendary' && !c.isTitan);
        if (legs.length > 0 && p.hand.length < 10) {
          const pick = this.isSearchSim ? legs[0] : legs[Math.floor(Math.random() * legs.length)];
          p.hand.push(this.makeCardInstance(pick.id, Math.max(0, pick.cost - (ef.discount || 2))));
        }
        this.healHero(side, ef.heal || 6);
        break;
      }
      case 'titan_buff_all_lifesteal':
        for (const am of ownMins()) { am.atk += ef.atk || 2; am.hp += ef.hp || 3; am.maxHp += ef.hp || 3; am.lifesteal = true; }
        break;
      case 'titan_destroy_all_enemies':
        if (ef.dmg) {
          for (const em of [...oppMins()]) this.damageMinion(opp.side, em, ef.dmg, side, false);
        } else {
          for (const em of [...oppMins()]) em.hp = 0;
        }
        this.gainArmor(side, ef.armor || 3);
        break;
      case 'titan_drain_bleed':
        this.damageHero(opp.side, ef.dmg || 3, side, null, false, ef.bleed || 2);
        this.healHero(side, ef.dmg || 3);
        break;
      case 'titan_full_heal':
        this.healHero(side, ef.heal ? ef.heal : Math.max(1, p.maxHp - p.hp));
        break;
      case 'titan_refill_mana': {
        const gain = ef.amount || 5;
        p.mana = Math.min(Math.max(10, p.maxMana), p.mana + gain);
        this.emit({ type: 'mana_gain', side, amount: gain });
        break;
      }
      case 'titan_draw_until':
        if (ef.draw) {
          for (let i = 0; i < ef.draw; i++) this.drawCard(side, false);
        } else {
          while (p.hand.length < (ef.targetHand || 7) && (this.isSearchSim ? p._deckLeft > 0 : p.deck.length > 0)) {
            this.drawCard(side, false);
          }
        }
        break;
      case 'titan_aoe_heal':
        for (const em of [...oppMins()]) this.damageMinion(opp.side, em, ef.dmg || 3, side, false);
        this.healHero(side, ef.heal || 4);
        break;
      case 'titan_smite_strongest': {
        const top = [...oppMins()].sort((a, b) => (b.atk + b.hp) - (a.atk + a.hp))[0];
        if (top) this.damageMinion(opp.side, top, ef.dmg || 10, side, false);
        else this.damageHero(opp.side, Math.ceil((ef.dmg || 10) / 2), side);
        for (let i = 0; i < (ef.draw || 1); i++) this.drawCard(side, false);
        break;
      }
      case 'titan_summon_totems':
        for (let i = 0; i < (ef.count || 2) && p.board.length < 7; i++) {
          const t = this.summonToken(side, 'tok_totem_taunt');
          if (t) { const thp = ef.hp || 2; t.atk = 2; t.hp = thp; t.maxHp = thp; }
        }
        m.spellDamage = (m.spellDamage || 0) + 1;
        break;
      case 'titan_absorb_strongest': {
        const top = [...oppMins()].sort((a, b) => (b.atk + b.hp) - (a.atk + a.hp))[0];
        if (top) {
          const cap = ef.cap || 3;
          m.atk += Math.min(cap, Math.max(1, top.atk));
          const addHp = Math.min(cap, Math.max(1, top.hp));
          m.hp += addHp; m.maxHp += addHp;
          top.hp = 0;
        }
        break;
      }
      case 'titan_dk_unholy':
        this.gainCorpses(side, ef.corpses || 4);
        for (let i = 0; i < (ef.count || 2) && p.board.length < 7; i++) this.summonToken(side, 'tok_dk_risen_knight');
        break;
      case 'titan_dk_frost':
        for (const em of oppMins()) { em.frozen = true; em.attacksLeft = 0; }
        opp.heroFrozen = true;
        this.damageHero(opp.side, ef.dmg || 4, side);
        for (let i = 0; i < (ef.draw || 2); i++) this.drawCard(side, false);
        break;
      case 'titan_dh_ward':
        for (const am of ownMins()) { am.taunt = true; am.lifesteal = true; }
        this.healHero(side, ef.heal || 4);
        break;
      case 'titan_dh_storm':
        p.tempHeroAtk = (p.tempHeroAtk || 0) + (ef.heroAtk || 4);
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        for (let i = 0; i < (ef.count || 3) && p.board.length < 7; i++) this.summonToken(side, 'tok_illidari_rush');
        break;
      case 'titan_draw_discount':
        for (let i = 0; i < (ef.draw || 2); i++) this.drawCard(side, false);
        for (const hc of p.hand) hc.cost = Math.max(0, hc.cost - (ef.discount ?? 1));
        break;
      case 'titan_snipe_heal': {
        const pool = [{ kind: 'hero' }, ...oppMins().map(x => ({ kind: 'minion', m: x }))];
        const pick = this.isSearchSim ? pool[pool.length - 1] : pool[Math.floor(Math.random() * pool.length)];
        if (pick.kind === 'hero') this.damageHero(opp.side, ef.dmg || 4, side);
        else this.damageMinion(opp.side, pick.m, ef.dmg || 4, side, false);
        this.healHero(side, ef.heal || 3);
        break;
      }
      case 'titan_aoe_armor':
        for (const em of [...oppMins()]) this.damageMinion(opp.side, em, ef.dmg || 2, side, false);
        this.gainArmor(side, ef.armor || 4);
        break;
      case 'titan_snipe_draw': {
        for (let i = 0; i < (ef.draw || 2); i++) this.drawCard(side, false);
        const pool = [{ kind: 'hero' }, ...oppMins().map(x => ({ kind: 'minion', m: x }))];
        const pick = this.isSearchSim ? pool[pool.length - 1] : pool[Math.floor(Math.random() * pool.length)];
        if (pick.kind === 'hero') this.damageHero(opp.side, ef.dmg || 2, side);
        else this.damageMinion(opp.side, pick.m, ef.dmg || 2, side, false);
        break;
      }
      case 'titan_heal_armor':
        this.healHero(side, ef.heal || 8);
        this.gainArmor(side, ef.armor || 6);
        break;
      case 'titan_chronos_doom':
        this.damageHero(opp.side, ef.faceDmg || 5, side, null, false, ef.bleed || 2);
        for (const em of [...oppMins()]) this.damageMinion(opp.side, em, ef.aoeDmg || 3, side, false);
        break;
      case 'titan_mana_draw':
        p.mana = Math.min(Math.max(10, p.maxMana), p.mana + (ef.mana || 4));
        this.emit({ type: 'mana_gain', side, amount: ef.mana || 4 });
        for (let i = 0; i < (ef.draw || 2); i++) this.drawCard(side, false);
        break;
    }

    if (m.titanUsed.length >= (m.titanAbilities?.length || 3)) {
      this.addHistory(`⚜️ [${m.name}] 모든 권능 개방 완료 — 각성! 다음 턴부터 직접 공격 가능!`, side);
    }
    this.resolveDeaths();
    this.recordReplayFrame(`⚜️ 티탄 [${m.name}]: ${ab.name}`);
    this.checkGameOver();
    return this.flushEvents();
    } finally {
      this._activeDmgContext = prevDmgCtx;
    }
  }

  activateLocation(side, locUid) {
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    if (!p) return [];
    const idx = p.board.findIndex(m => m.uid === locUid);
    if (idx < 0) return [];
    const loc = p.board[idx];
    if (!this.canActivateLocation(side, loc)) return [];

    loc.dur -= 1;
    loc.cooldown = 2; // Authentic Hearthstone Location rule: alternate-turn (2-turn) cooldown!
    this.emit({ type: 'buff', side, uid: loc.uid, text: `🏛️ 발동 (${loc.dur}/${loc.maxDur})` });
    this.addHistory(`🏛️ 장소 발동: [${loc.name}] (남은 내구도 ${loc.dur})`, side);

    const prevDmgCtx = this._activeDmgContext;
    this._activeDmgContext = { source: loc.name, kind: 'location' };
    try {
    const ef = loc.locEffect || {};
    const liveOppMinions = () => opp.board.filter(m => !m.isLocation && m.hp > 0);
    const liveOwnMinions = () => p.board.filter(m => !m.isLocation && m.hp > 0);

    switch (ef.type) {
      case 'loc_freeze_draw': {
        const pool = [{ kind: 'hero' }, ...liveOppMinions().map(m => ({ kind: 'minion', m }))];
        const pick = this.isSearchSim ? pool[pool.length - 1] : pool[Math.floor(Math.random() * pool.length)];
        if (pick.kind === 'hero') { this.damageHero(opp.side, ef.amount || 2, side); opp.heroFrozen = true; }
        else { this.damageMinion(opp.side, pick.m, ef.amount || 2, side, false); pick.m.frozen = true; pick.m.attacksLeft = 0; }
        this.drawCard(side, false);
        break;
      }
      case 'loc_buff_shield': {
        const allies = liveOwnMinions();
        if (allies.length > 0) {
          const t = allies[0];
          t.atk += ef.atk || 2; t.hp += ef.hp || 2; t.maxHp += ef.hp || 2; t.divineShield = true;
          this.emit({ type: 'buff', side, uid: t.uid, text: `+${ef.atk || 2}/+${ef.hp || 2} 천보` });
        } else {
          this.summonToken(side, 'tok_dk_risen_knight');
        }
        break;
      }
      case 'loc_forge_armor': {
        this.gainArmor(side, ef.armor || 4);
        if (p.weapon) p.weapon.atk += 1;
        else {
          p.weapon = { id: 'loc_warrior', name: '선혈 도끼', atk: 2, dur: 2, art: './assets/art/card_axe.jpg', onAttackHeal: 0 };
          if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        }
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      }
      case 'loc_shadow_guild': {
        if (p.hand.length < 10) p.hand.push(this.makeCardInstance('tok_dk_shadow_dagger'));
        const allies = liveOwnMinions();
        if (allies.length > 0) {
          allies[0].stealth = true;
          this.emit({ type: 'buff', side, uid: allies[0].uid, text: '👤 은신!' });
        }
        break;
      }
      case 'loc_beast_nest': {
        const hound = this.summonToken(side, 'tok_hound');
        if (hound) { hound.atk = 2; hound.hp = 1; hound.maxHp = 1; }
        this.damageHero(opp.side, 2, side);
        break;
      }
      case 'loc_heal_sanctum': {
        this.healHero(side, ef.heal || 4);
        const allies = liveOwnMinions();
        if (allies.length > 0) {
          allies[0].atk += 1; allies[0].hp += 3; allies[0].maxHp += 3;
          this.emit({ type: 'buff', side, uid: allies[0].uid, text: '+1/+3' });
        }
        break;
      }
      case 'loc_void_portal': {
        const imp = this.summonToken(side, 'tok_imp');
        if (imp) { imp.atk = 3; imp.hp = 2; imp.maxHp = 2; }
        this.damageHero(side, 1, side);
        this.drawCard(side, false);
        break;
      }
      case 'loc_world_tree': {
        p.maxMana += 1;
        this.emit({ type: 'mana_gain', side, amount: 1 });
        this.gainArmor(side, ef.armor || 3);
        this.summonJadeGolem(side);
        break;
      }
      case 'loc_storm_altar': {
        for (const em of [...liveOppMinions()]) this.damageMinion(opp.side, em, 1, side, false);
        const allies = liveOwnMinions();
        if (allies.length > 0) {
          allies[0].atk += 2; allies[0].hp += 1; allies[0].maxHp += 1;
          this.emit({ type: 'buff', side, uid: allies[0].uid, text: '+2/+1' });
        }
        break;
      }
      case 'loc_icecrown_spire': {
        this.gainCorpses(side, 2);
        this.summonToken(side, 'tok_dk_risen_knight');
        break;
      }
      case 'loc_black_temple': {
        p.tempHeroAtk = (p.tempHeroAtk || 0) + 2;
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        this.summonToken(side, 'tok_illidari_rush');
        this.summonToken(side, 'tok_illidari_rush');
        break;
      }
    }

    if (loc.dur <= 0) {
      const remIdx = p.board.findIndex(m => m.uid === loc.uid);
      if (remIdx >= 0) p.board.splice(remIdx, 1);
      this.addHistory(`🏛️ [${loc.name}] 내구도 소진으로 붕괴!`, side);
    }

    this.resolveDeaths();
    this.checkGameOver();
    return this.flushEvents();
    } finally {
      this._activeDmgContext = prevDmgCtx;
    }
  }

  critScale(val, isCrit) {
    if (!isCrit || !val || val <= 0) return val;
    return Math.max(val + 1, Math.round(val * 1.5));
  }

  rollCritical(hasCrit, side = null) {
    const effCrit = hasCrit || this.brawlRule === 'crit_carnival' || this.anomalyId === 'anom_crit_storm';
    if (!effCrit) return false;
    if (this.isSearchSim) return this._forceCrit === true;
    const baseChance = (this.brawlRule === 'crit_carnival' || this.anomalyId === 'anom_crit_storm') ? 0.50 : ((side && this.hasRelic(side, 'rel_blood_oath')) ? 0.40 : 0.20);
    const tCrit = (side === 'player' && this.playerTalents?.critBonus) ? this.playerTalents.critBonus : 0;
    const chance = Math.min(0.85, baseChance + tCrit);
    const hit = Math.random() < chance;
    if (hit && side === 'player') this.matchStats.crits += 1;
    return hit;
  }

  getSpellDamage(side) {
    const base = this.players[side].board.reduce((sum, m) => sum + ((!m.isLocation && !m.dormantTurns && m.spellDamage) ? m.spellDamage : 0), 0);
    const tSp = (side === 'player' && this.playerTalents?.spellDamage) ? this.playerTalents.spellDamage : 0;
    return base + (this.hasRelic(side, 'rel_spell_nexus') ? 2 : 0) + tSp;
  }

  getDynamicCardDesc(card, side) {
    const sp = this.getSpellDamage(side);
    let html = (card.desc || '').replace(/\$(\d+)/g, (_, num) => {
      const val = Number(num) + sp;
      return sp > 0 ? `<span class="sp-boost">*${val}*</span>` : `${val}`;
    });
    if (card.def?.requireAllHandCardIds && this.players[side]) {
      const reqIds = card.def.requireAllHandCardIds;
      const handIds = new Set(this.players[side].hand.map(c => c.id));
      const got = reqIds.filter(id => handIds.has(id)).length;
      html += got >= reqIds.length
        ? ` <span class="sp-boost">[✦ ${got}/${reqIds.length} 준비 완료!]</span>`
        : ` <b>[${got}/${reqIds.length}]</b>`;
    }
    if (card.def?.infuse) {
      if (card.infused) {
        html += ` <span class="sp-boost">✨ 주입 완료!</span>`;
      } else {
        const prog = card.infuseProgress || 0;
        const need = card.def.infuse.need || 1;
        html += ` <b>(주입 ${prog}/${need})</b>`;
      }
    }
    if (this.players[side] && (
      card.def?.starshipPiece ||
      ['build_starship', 'discount_starship', 'launch_starship_now'].includes(card.def?.effect?.type) ||
      ['build_starship', 'discount_starship', 'launch_starship_now'].includes(card.def?.battlecry?.type)
    )) {
      const ss = this.players[side].starship;
      const launchCost = this.getStarshipLaunchCost(side);
      if (ss && ss.pieces.length > 0) {
        html += ` <b>[🚀 우주선 ${ss.atk}/${ss.hp} · 발사 ${launchCost}코]</b>`;
      } else {
        html += ` <b>[🚀 발사 ${launchCost}코]</b>`;
      }
    }
    if (card.def?.requireStarshipLaunched && this.players[side]) {
      if ((this.players[side].starshipLaunchedCount || 0) > 0) {
        html += ` <span class="sp-boost">[🚀 발사 완료!]</span>`;
      } else {
        html += ` <b>[🚀 우주선 발사 필요]</b>`;
      }
    }
    return html;
  }

  isOutcastPosition(side, cardUid) {
    const p = this.players[side];
    if (!p || !p.hand.length) return false;
    const idx = p.hand.findIndex(c => c.uid === cardUid);
    return idx === 0 || idx === p.hand.length - 1;
  }

  getEffectiveCardCost(side, card) {
    if (!card) return 0;
    const p = this.players[side];
    if (!p) return card.cost;
    let cost = card.cost;
    if (card.type === 'spell') {
      const auraRed = p.board.reduce((s, m) => s + (m.spellCostReduce || 0), 0) + (this.hasRelic(side, 'rel_mana_crystal') ? 1 : 0) + (side === 'player' && (p.spellsCastTotal || 0) === 0 && this.playerTalents?.firstSpellDiscount ? this.playerTalents.firstSpellDiscount : 0);
      cost -= auraRed + (p.nextSpellDiscount || 0);
      cost += (p.enemySpellTax || 0);
    }
    if (card.def?.outcast?.costReduce && this.isOutcastPosition(side, card.uid)) {
      cost -= card.def.outcast.costReduce;
    }
    if (card.def?.costReducePerHand) {
      cost -= Math.max(0, p.hand.length - 1) * card.def.costReducePerHand;
    }
    if (card.def?.costReducePerMissingHp) {
      cost -= Math.max(0, p.maxHp - p.hp) * card.def.costReducePerMissingHp;
    }
    if (this.brawlRule === 'finale_mania') {
      cost -= 1;
    }
    return Math.max(0, cost);
  }

  canTriggerFinale(side, card) {
    if (!card?.def?.finale) return false;
    const p = this.players[side];
    if (!p) return false;
    return p.mana - this.getEffectiveCardCost(side, card) === 0;
  }

  excavate(side) {
    const p = this.players[side];
    if (!p) return null;
    const nextTier = ((p.excavateTier || 0) % 4) + 1;
    const pool = Object.values(EXPEDITION_TREASURES).filter(t => t.excavateTier === nextTier);
    if (pool.length === 0) return null;
    const pick = this.isSearchSim ? pool[0] : pool[Math.floor(Math.random() * pool.length)];
    const card = this.makeCardInstance(pick.id);
    if (!card) return null;
    p.excavateCount = (p.excavateCount || 0) + 1;
    p.excavateTier = nextTier >= 4 ? 0 : nextTier;
    if (p.hand.length < 10) {
      p.hand.push(card);
    } else {
      this.emit({ type: 'burn_card', side, card });
      this.addHistory(`🔥 ${p.heroName}: 손패 초과로 발굴 보물 [${card.name}] 소실!`, side);
    }
    if (!this.isSearchSim && side === 'player') {
      this.matchStats.excavates += 1;
    }
    this.emit({ type: 'excavate', side, tier: nextTier, card });
    this.addHistory(`⛏️ 발굴 ${nextTier}단계! ${p.heroName} → [${card.name}] 획득!`, side);
    if (nextTier === 4) {
      this.emit({ type: 'banner', text: '⛏️ 4단계 전설 보물 발굴!', subtext: `[${card.name}]을(를) 손에 얻었습니다!` });
    }
    return card;
  }

  createMiniCopy(side, card) {
    if (!card?.def?.miniaturize || card.isMini) return null;
    const p = this.players[side];
    if (!p) return null;
    const miniDef = {
      ...card.def,
      miniaturize: false,
      cost: 1,
      atk: (card.type === 'minion' || card.type === 'weapon') ? 1 : (card.def.atk || 0),
      hp: card.type === 'minion' ? 1 : (card.def.hp || 0),
      dur: card.type === 'weapon' ? 1 : (card.def.dur || 0)
    };
    const isCritCarnival = this.brawlRule === 'crit_carnival';
    const kws = [...(miniDef.keywords || [])];
    if (isCritCarnival && !kws.includes('critical')) kws.push('critical');
    const miniCard = {
      uid: nextUid('card'),
      id: card.id,
      name: `${card.def.name} (미니)`,
      classId: card.classId,
      type: card.type,
      rarity: card.rarity,
      cost: 1,
      baseCost: 1,
      atk: (card.type === 'minion' || card.type === 'weapon') ? 1 : 0,
      hp: card.type === 'minion' ? 1 : 0,
      dur: card.type === 'weapon' ? 1 : 0,
      art: card.art,
      desc: card.desc || '',
      keywords: kws,
      isMini: true,
      def: miniDef
    };
    miniDef.name = miniCard.name;
    if (p.hand.length < 10) {
      p.hand.push(miniCard);
      this.emit({ type: 'miniaturize', side, card: miniCard });
      this.addHistory(`🧩 미니미! ${p.heroName} → [${miniCard.name}] (1코 1/1) 획득!`, side);
      return miniCard;
    }
    this.emit({ type: 'burn_card', side, card: miniCard });
    return null;
  }

  resolveFinale(side, card, minion, finaleSpec, target = null) {
    if (!finaleSpec) return;
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    if (!p || !opp) return;
    if (finaleSpec.draw) {
      for (let i = 0; i < finaleSpec.draw; i++) this.drawCard(side, false);
    }
    if (finaleSpec.gainArmor) {
      this.gainArmor(side, finaleSpec.gainArmor);
      this.addHistory(`🎵 피날레 [${card?.name || ''}]: 🛡 방어도 +${finaleSpec.gainArmor}`, side);
    }
    if (finaleSpec.healHero) {
      this.healHero(side, finaleSpec.healHero);
    }
    if (finaleSpec.dmgEnemyHero) {
      this.damageHero(opp.side, finaleSpec.dmgEnemyHero, side);
    }
    if (finaleSpec.aoe) {
      for (const em of [...opp.board]) {
        if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, finaleSpec.aoe, side, false);
      }
    }
    if (finaleSpec.buffSelf && minion && minion.hp > 0) {
      const ba = finaleSpec.buffSelf.atk || 0;
      const bh = finaleSpec.buffSelf.hp || 0;
      minion.atk += ba;
      minion.hp += bh;
      minion.maxHp += bh;
      this.emit({ type: 'buff', side, uid: minion.uid, text: `🎵 +${ba}/+${bh}` });
    }
    if (finaleSpec.buffAll) {
      const ba = finaleSpec.buffAll.atk || 0;
      const bh = finaleSpec.buffAll.hp || 0;
      for (const am of p.board) {
        if (!am.isLocation && !am.dormantTurns && (!minion || am.uid !== minion.uid)) {
          am.atk += ba;
          am.hp += bh;
          am.maxHp += bh;
          this.emit({ type: 'buff', side, uid: am.uid, text: `🎵 +${ba}/+${bh}` });
        }
      }
    }
    if (finaleSpec.summonToken) {
      this.summonToken(side, finaleSpec.summonToken);
    }
    if (finaleSpec.excavate) {
      this.excavate(side);
    }
    if (!this.isSearchSim && side === 'player') {
      this.matchStats.finales += 1;
    }
    this.emit({ type: 'finale_trigger', side, cardName: card.name });
    this.addHistory(`🎵 피날레 발동! [${card.name}]`, side);
  }

  // ==================== 🚀 STARSHIP (우주선) ====================
  addPieceToStarship(side, piece) {
    const p = this.players[side];
    if (!p || !piece) return;
    if (!p.starship) {
      p.starship = { pieces: [], atk: 0, hp: 0, keywords: [], bleed: 0, spellDamage: 0, launchEffects: [] };
    }
    const ss = p.starship;
    const isMinionObj = typeof piece.uid === 'string' || typeof piece.maxHp === 'number';
    const kwList = Array.isArray(piece.keywords)
      ? piece.keywords.filter(k => STARSHIP_KEYWORDS.includes(k))
      : STARSHIP_KEYWORDS.filter(k => !!piece[k]);
    const atk = Math.max(0, piece.atk || 0);
    const hp = Math.max(1, isMinionObj ? (piece.maxHp || piece.hp || 1) : (piece.hp || 1));
    const bleed = piece.bleed || 0;
    const spellDamage = piece.spellDamage || 0;
    const bonus = piece.starshipBonus || piece.def?.starshipBonus || null;
    const art = piece.art || piece.def?.art || CARDS.tok_starship_hull?.art || './assets/art/hs_exodar.jpg';
    const name = piece.name || piece.def?.name || '우주선 부품';

    ss.pieces.push({ name, atk, hp, keywords: [...kwList], art, bonus: bonus ? { ...bonus } : null });
    ss.atk += atk;
    ss.hp += hp;
    ss.bleed = (ss.bleed || 0) + bleed;
    ss.spellDamage = (ss.spellDamage || 0) + spellDamage;
    for (const k of kwList) {
      if (!ss.keywords.includes(k)) ss.keywords.push(k);
    }
    if (bonus) {
      ss.launchEffects.push({ ...bonus });
    }
    this.emit({
      type: 'starship_add',
      side,
      pieceName: name,
      totalAtk: ss.atk,
      totalHp: ss.hp,
      pieceCount: ss.pieces.length
    });
    this.addHistory(`🚀 우주선 부품 적재: [${name}] (+${atk}/+${hp}) → 누적 ${ss.atk}/${ss.hp}`, side);
  }

  getStarshipLaunchCost(side) {
    const p = this.players[side];
    if (!p) return STARSHIP_LAUNCH_COST;
    let cost = STARSHIP_LAUNCH_COST - (p.starshipDiscount || 0);
    if (this.twistRule === 'starship_orbit') cost -= 2;
    if (this.brawlRule === 'starship_armada') cost = Math.min(3, cost);
    return Math.max(0, cost);
  }

  canLaunchStarship(side) {
    if (this.phase !== 'playing' || this.activeSide !== side) return false;
    const p = this.players[side];
    if (!p || !p.starship?.pieces?.length) return false;
    if (p.board.length >= 7) return false;
    return p.mana >= this.getStarshipLaunchCost(side);
  }

  launchStarship(side, free = false) {
    const ok = this._launchStarship(side, free, false);
    return ok ? this.flushEvents() : [];
  }

  _launchStarship(side, free = false, isNested = false) {
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    if (!p || this.phase !== 'playing' || this.activeSide !== side) return false;
    if (!p.starship?.pieces?.length || p.board.length >= 7) return false;
    const cost = free ? 0 : this.getStarshipLaunchCost(side);
    if (!free && p.mana < cost) return false;

    p.mana -= cost;
    const ss = p.starship;
    const pieceCount = ss.pieces.length;
    const strongest = [...ss.pieces].sort((a, b) => ((b.atk || 0) + (b.hp || 0)) - ((a.atk || 0) + (a.hp || 0)))[0];
    const shipArt = strongest?.art || CARDS.tok_starship_hull?.art || './assets/art/hs_exodar.jpg';
    const baseDef = CARDS.tok_starship_hull || {
      id: 'tok_starship_hull',
      name: '성계 우주선',
      classId: 'neutral',
      type: 'minion',
      rarity: 'legendary',
      cost: 5,
      atk: 1,
      hp: 1,
      tribe: 'mech',
      uncollectible: true,
      isStarship: true,
      art: shipArt,
      desc: '우주선 부품들이 합체되어 출격한 성계 전함!'
    };

    const shipCard = {
      uid: nextUid('card'),
      id: baseDef.id,
      name: baseDef.name,
      classId: baseDef.classId || 'neutral',
      type: 'minion',
      rarity: baseDef.rarity || 'legendary',
      cost,
      baseCost: 5,
      atk: Math.max(1, ss.atk),
      hp: Math.max(1, ss.hp),
      dur: 0,
      art: shipArt,
      desc: baseDef.desc || '',
      keywords: [...ss.keywords],
      isMini: false,
      infuseProgress: 0,
      infused: false,
      def: {
        ...baseDef,
        art: shipArt,
        keywords: [...ss.keywords],
        bleed: ss.bleed || 0,
        spellDamage: ss.spellDamage || 0
      }
    };

    const m = this.makeMinionInstance(shipCard, side);
    m.atk = Math.max(1, ss.atk);
    m.hp = Math.max(1, ss.hp);
    m.maxHp = Math.max(1, ss.hp);
    m.art = shipArt;
    m.isStarship = true;
    m.tribe = 'mech';
    m.bleed = ss.bleed || 0;
    m.spellDamage = ss.spellDamage || 0;
    for (const k of STARSHIP_KEYWORDS) {
      m[k] = ss.keywords.includes(k) || (k === 'lifesteal' && !!p.allMinionsLifesteal);
    }
    m.summoningSick = !m.charge;
    m.rushTurnOnly = m.rush && !m.charge;
    m.attacksLeft = (m.charge || m.rush) ? (m.windfury ? 2 : 1) : 0;

    p.board.push(m);
    this.emit({ type: 'summon', side, minion: m });
    this.onMinionSummoned(side, m);

    const launchEffects = [...(ss.launchEffects || [])];
    for (const le of launchEffects) {
      if (!le || !le.type) continue;
      switch (le.type) {
        case 'aoe_enemies':
          for (const em of [...opp.board]) {
            if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, le.amount || 2, side, false);
          }
          break;
        case 'dmg_enemy_hero':
          this.damageHero(opp.side, le.amount || 3, side);
          break;
        case 'draw':
          for (let i = 0; i < (le.amount || 1); i++) this.drawCard(side, false);
          break;
        case 'gain_armor':
          this.gainArmor(side, le.amount || 4);
          break;
        case 'heal_hero':
          this.healHero(side, le.amount || 4);
          break;
        case 'buff_all_allies':
          for (const am of p.board) {
            if (!am.isLocation && !am.dormantTurns) {
              am.atk += le.atk || 1;
              am.hp += le.hp || 1;
              am.maxHp += le.hp || 1;
            }
          }
          break;
        case 'buff_self':
          m.atk += le.atk || 0;
          m.hp += le.hp || 0;
          m.maxHp += le.hp || 0;
          break;
        case 'summon':
          this.summonToken(side, le.tokenId || 'tok_void_drone');
          break;
        case 'gain_corpses':
          this.gainCorpses(side, le.amount || 2);
          break;
      }
    }

    p.starship = { pieces: [], atk: 0, hp: 0, keywords: [], bleed: 0, spellDamage: 0, launchEffects: [] };
    p.starshipDiscount = 0;
    p.starshipLaunchedCount = (p.starshipLaunchedCount || 0) + 1;
    if (!this.isSearchSim && side === 'player') {
      this.matchStats.starshipsLaunched += 1;
    }

    this.emit({ type: 'starship_launch', side, minion: m, pieceCount });
    this.addHistory(`🚀 성계 우주선 발사! [${m.name}] (${m.atk}/${m.hp}, 부품 ${pieceCount}개)`, side);
    if (!isNested) {
      this.resolveDeaths();
      this.recordReplayFrame(`🚀 우주선 발사: [${m.name}] (${m.atk}/${m.hp})`);
      this.checkGameOver();
    }
    return true;
  }

  // ==================== 🩸✨ INFUSE (주입) ====================
  completeInfuse(side, card) {
    if (!card || !card.def?.infuse || card.infused) return;
    const inf = card.def.infuse;
    card.infused = true;
    card.name = inf.name || `${card.name} (주입★)`;
    if (typeof inf.atk === 'number') card.atk = inf.atk;
    if (typeof inf.hp === 'number') card.hp = inf.hp;
    if (typeof inf.dur === 'number') card.dur = inf.dur;
    if (typeof inf.cost === 'number') card.cost = inf.cost;
    if (inf.desc) card.desc = inf.desc;
    if (Array.isArray(inf.keywords)) {
      card.keywords = [...inf.keywords];
    } else {
      card.keywords = [...(card.keywords || [])];
    }
    card.def = {
      ...card.def,
      name: card.name,
      atk: card.atk,
      hp: card.hp,
      dur: card.dur,
      desc: card.desc,
      keywords: [...card.keywords],
      ...(typeof inf.bleed === 'number' ? { bleed: inf.bleed } : {}),
      ...(inf.battlecry ? { battlecry: { ...inf.battlecry } } : {}),
      ...(inf.effect ? { effect: { ...inf.effect } } : {}),
      ...(inf.overkill ? { overkill: { ...inf.overkill } } : {}),
      ...(typeof inf.needsTarget === 'boolean' ? { needsTarget: inf.needsTarget } : {}),
      ...(inf.targetFilter ? { targetFilter: inf.targetFilter } : {})
    };
    if (!this.isSearchSim && side === 'player') {
      this.matchStats.infusedTriggered += 1;
    }
    this.emit({ type: 'infuse_complete', side, card });
    this.addHistory(`🩸✨ 주입 완료! [${card.name}]`, side);
  }

  // ==================== 💥⚔️ OVERKILL (압살) ====================
  resolveOverkill(sourceSide, sourceObj, minion, spec) {
    if (!spec || !spec.type) return;
    const p = this.players[sourceSide];
    const opp = this.players[this.otherSide(sourceSide)];
    if (!p || !opp) return;
    const prevOverkill = this._inOverkill;
    this._inOverkill = true;
    try {
      const excess = Math.max(1, -(minion?.hp || 0));
      const sourceName = sourceObj?.name || '압살';
      switch (spec.type) {
        case 'draw':
          for (let i = 0; i < (spec.amount || 1); i++) this.drawCard(sourceSide, false);
          break;
        case 'gain_armor':
          this.gainArmor(sourceSide, spec.amount || 4);
          this.addHistory(`💥 압살 [${sourceName}]: 🛡 방어도 +${spec.amount || 4}`, sourceSide);
          break;
        case 'buff_self':
          if (sourceObj && typeof sourceObj.dur === 'number') {
            sourceObj.atk += spec.atk || spec.amount || 1;
            if (spec.dur) sourceObj.dur += spec.dur;
          } else if (sourceObj && sourceObj.hp > 0) {
            const ba = spec.atk ?? spec.amount ?? 2;
            const bh = spec.hp ?? spec.amount ?? 2;
            sourceObj.atk += ba;
            sourceObj.hp += bh;
            sourceObj.maxHp += bh;
            this.emit({ type: 'buff', side: sourceSide, uid: sourceObj.uid, text: `💥 +${ba}/+${bh}` });
          }
          break;
        case 'dmg_enemy_hero':
          this.damageHero(opp.side, spec.amount || 3, sourceSide, '💥 압살');
          break;
        case 'summon':
          for (let i = 0; i < (spec.count || 1); i++) this.summonToken(sourceSide, spec.tokenId || 'tok_blood_thrall');
          break;
        case 'aoe_enemies':
          for (const em of [...opp.board]) {
            if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, spec.amount || 2, sourceSide, false);
          }
          break;
        case 'heal_hero':
          this.healHero(sourceSide, spec.amount || 4);
          break;
        case 'build_starship':
          this.addPieceToStarship(sourceSide, {
            name: spec.name || sourceName,
            atk: spec.atk ?? 2,
            hp: spec.hp ?? 2,
            keywords: spec.keywords || [],
            art: sourceObj?.art || './assets/art/hs_exodar.jpg'
          });
          if (spec.buffAtk || spec.buffHp) {
            const ba = spec.buffAtk || 0;
            const bh = spec.buffHp || 0;
            for (const am of p.board) {
              if (!am.isLocation && !am.dormantTurns && am.hp > 0) {
                am.atk += ba;
                am.hp += bh;
                am.maxHp += bh;
                this.emit({ type: 'buff', side: sourceSide, uid: am.uid, target: am.uid, atk: ba, hp: bh, text: `🚀 +${ba}/+${bh}` });
              }
            }
          }
          break;
        case 'gain_mana':
          p.mana = Math.min(Math.max(10, p.maxMana), p.mana + (spec.amount || 1));
          this.emit({ type: 'mana_gain', side: sourceSide, amount: spec.amount || 1 });
          break;
        case 'buff_all_allies':
          for (const am of p.board) {
            if (!am.isLocation && !am.dormantTurns) {
              am.atk += spec.atk || 1;
              am.hp += spec.hp || 1;
              am.maxHp += spec.hp || 1;
            }
          }
          break;
      }
      if (!this.isSearchSim && sourceSide === 'player') {
        this.matchStats.overkillsTriggered += 1;
      }
      this.emit({ type: 'overkill', side: sourceSide, sourceName, targetName: minion?.name || '', excess });
      this.addHistory(`💥⚔️ 압살 발동! [${sourceName}] → [${minion?.name || '적'}] (초과 피해 ${excess})`, sourceSide);
    } finally {
      this._inOverkill = prevOverkill;
    }
  }

  triggerSecret(ownerSide, secretId, bannerSubtext = null) {
    const p = this.players[ownerSide];
    if (!p) return false;
    const idx = p.secrets.indexOf(secretId);
    if (idx < 0) return false;
    p.secrets.splice(idx, 1);
    this._planCache = null;
    const secretName = SECRET_NAMES[secretId] || secretId;
    if (!this.isSearchSim) {
      this.matchStats.secretsTriggered += 1;
      this.addHistory(`❓ ${p.heroName}의 비밀 발동! [${secretName}]${bannerSubtext ? ` — ${bannerSubtext}` : ''}`, ownerSide);
    }
    this.emit({ type: 'secret_trigger', side: ownerSide, secretId, secretName });
    if (bannerSubtext !== null) {
      this.emit({ type: 'banner', text: `비밀 발동: ${secretName}!`, subtext: bannerSubtext });
    }
    return true;
  }

  silenceMinion(side, t) {
    if (!t || t.isLocation) return;
    t.taunt = false; t.divineShield = false; t.windfury = false; t.lifesteal = false; t.poisonous = false; t.critical = false;
    t.stealth = false; t.reflect = false; t.reborn = false; t.spellburst = null;
    t.bleed = 0; t.bleedDmg = 0; t.bleedTurns = 0;
    t.spellDamage = 0; t.deathrattle = null; t.overkill = null; t.endOfTurnDmg = 0; t.silenced = true;
    this.emit({ type: 'buff', side, uid: t.uid, text: '침묵!' });
  }

  isHighlanderActive(side) {
    const p = this.players[side];
    if (this.isSearchSim) return p._deckLeft <= 15;
    const seen = new Set();
    for (const c of p.deck) {
      if (seen.has(c.id)) return false;
      seen.add(c.id);
    }
    return true;
  }

  startTurn(side) {
    if (this.phase === 'ended') return;
    this.activeSide = side;
    this._planCache = null;
    if (!this.isSearchSim) this._turnHeroDmgLog = [];
    if (side === (this.firstSide || 'player')) this.turnNumber += 1;
    const p = this.players[side];
    p.turnsTaken = (p.turnsTaken || 0) + 1;
    const manaGain = this.brawlRule === 'mana_surge' ? 2 : 1;
    const naturalCap = this.anomalyId === 'anom_mana_overdrive' ? 15 : 10;
    // Natural per-turn growth caps at 10 (15 in Supernova Overdrive), while skill-ramped maxMana > cap is preserved!
    if (p.maxMana < naturalCap) p.maxMana = Math.min(naturalCap, p.maxMana + manaGain);
    p.mana = p.maxMana;
    p.heroPowerUsed = false;
    p.cardsPlayedThisTurn = 0;
    p.finaleManiaUsedThisTurn = false;
    p.spellEchoUsedThisTurn = false;
    p.tempHeroAtk = p.nextTurnHeroAtk || 0;
    p.nextTurnHeroAtk = 0;
    p.nextSpellDiscount = 0;
    p.immuneThisTurn = false;
    p.heroAttackedThisTurn = false;
    const startHeroAtk = (p.weapon ? p.weapon.atk : 0) + p.tempHeroAtk;
    p.heroAttacksLeft = (startHeroAtk > 0 && !p.heroFrozen) ? (p.weapon?.windfury ? 2 : 1) : 0;
    p.playedElementalLastTurn = !!p.playedElementalThisTurn;
    p.playedElementalThisTurn = false;

    // Start-of-turn triggers (e.g. Doomsayer!)
    if (p.board.some(m => !m.isLocation && m.startOfTurnDoom)) {
      this.emit({ type: 'banner', text: '파멸의 예언자 발동!', subtext: '종말이 다가왔다! 모든 하수인이 파괴됩니다!' });
      for (const s of ['player', 'enemy']) {
        for (const m of this.players[s].board) { if (!m.isLocation) m.hp = 0; }
      }
      this.resolveDeaths();
    }

    // Wake up minions on board, tick Location cooldowns & Dormant countdowns!
    for (const m of [...p.board]) {
      if (m.isLocation) {
        m.cooldown = Math.max(0, (m.cooldown || 0) - 1);
        continue;
      }
      if ((m.dormantTurns || 0) > 0) {
        m.dormantTurns -= 1;
        if (m.dormantTurns === 0) {
          this.resolveDormantAwaken(side, m);
          m.summoningSick = !m.charge;
          m.rushTurnOnly = m.rush && !m.charge;
          m.attacksLeft = (m.charge || m.rush) ? (m.windfury ? 2 : 1) : 0;
        } else {
          m.attacksLeft = 0;
        }
        continue;
      }
      m.summoningSick = false;
      m.rushTurnOnly = false;
      m.titanUsedThisTurn = false;
      const titanLocked = m.isTitan && (m.titanUsed?.length || 0) < (m.titanAbilities?.length || 3);
      m.attacksLeft = (m.frozen || titanLocked) ? 0 : (m.windfury ? 2 : 1);
    }

    this.emit({ type: 'turn_start', side, turnNumber: this.turnNumber });
    this.drawCard(side, false);
    if (this.hasRelic(side, 'rel_twin_soul') && (this.isSearchSim ? p._deckLeft > 0 : p.deck.length > 0)) {
      this.drawCard(side, false);
    }
    const every = p.perks?.extraDrawEvery || 0;
    if (every > 0 && p.turnsTaken % every === 0 && (this.isSearchSim ? p._deckLeft > 0 : p.deck.length > 0)) {
      this.drawCard(side, false);
    }
    if (this.brawlRule === 'excavate_rush') {
      this.excavate(side);
    }
    if (this.twistRule === 'infuse_citadel' && p.board.length < 7) {
      this.summonToken(side, 'tok_astral_wisp');
    }
    if (this.twistRule === 'wonders_mini') {
      this.drawCard(side, false);
    }
    if (this.anomalyId === 'anom_double_draw' && (this.isSearchSim ? p._deckLeft > 0 : p.deck.length > 0)) {
      this.drawCard(side, false);
    }
    if (this.anomalyId === 'anom_cost_chaos' && !this.isSearchSim) {
      for (const hc of p.hand) {
        const capC = Math.max(1, Math.min(5, hc.baseCost ?? hc.cost ?? 1));
        hc.cost = 1 + Math.floor(Math.random() * capC);
      }
    }
    if (this.anomalyId === 'anom_void_pulse' && side === 'player' && this.turnNumber > 0 && this.turnNumber % 3 === 0 && !this.voidField) {
      this.voidField = { turnsLeft: 5, totalTurns: 5, absorbedHp: 4, casterSide: 'player' };
      this.emit({ type: 'banner', text: '🌌 이상 현상: 공허 맥동!', subtext: '5턴간 전장 전체에 공허가 개방되었습니다!' });
    }
    this.recordReplayFrame(`턴 ${this.turnNumber} 시작 (${p.heroName}, 마나 ${p.mana})`);
    this.checkGameOver();
  }

  endTurn(side) {
    if (this.phase !== 'playing' || this.activeSide !== side) return [];
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];

    // End-of-turn minion triggers (Ragnaros, Healing Totem, Thaurissan, Lich King, Ysera & Temp Ghouls!)
    let hadTempDie = false;
    for (const m of [...p.board]) {
      if (m.isLocation) continue;
      if (m.dieEndOfTurn) {
        m.hp = 0;
        hadTempDie = true;
        continue;
      }
      const hasNumericEot = m.endOfTurnDmg > 0 || m.endOfTurnHealAllies > 0 || m.endOfTurnArmor > 0 || !!m.endOfTurnBuffAllies;
      const eotCrit = hasNumericEot && this.rollCritical(m.critical, side);
      const eotMul = (n) => this.critScale(n, eotCrit);
      if (eotCrit) {
        this.emit({ type: 'crit_cast', side, cardName: m.name });
        this.addHistory(`💥 치명타 발동! [${m.name}] 턴 종료 효과 1.5배!`, side);
      }
      if (m.endOfTurnDmg > 0) {
        m.stealth = false;
        const eotDmg = eotMul(m.endOfTurnDmg);
        const eotBleed = eotMul(m.bleed || 0);
        const pool = [{ kind: 'hero', side: opp.side }, ...opp.board.filter(em => !em.isLocation && em.hp > 0).map(em => ({ kind: 'minion', side: opp.side, uid: em.uid }))];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        this.emit({ type: 'banner', text: eotCrit ? `💥 ${m.name} 치명타 발동!` : `${m.name} 발동!`, subtext: `무작위 적에게 화염 피해 ${eotDmg}!` });
        if (pick.kind === 'hero') this.damageHero(opp.side, eotDmg, side, eotCrit ? '💥 치명타' : null, false, eotBleed, { source: `${m.name} (턴 종료)` });
        else {
          const t = opp.board.find(x => x.uid === pick.uid);
          if (t) this.damageMinion(opp.side, t, eotDmg, side, false, eotCrit ? '💥 치명타' : null, eotBleed);
        }
        this.resolveDeaths();
      }
      if (m.endOfTurnHealAllies > 0) {
        const hAmt = eotMul(m.endOfTurnHealAllies);
        for (const ally of p.board) {
          if (!ally.isLocation) this.healMinion(side, ally, hAmt);
        }
      }
      if (m.endOfTurnArmor > 0) {
        const aAmt = eotMul(m.endOfTurnArmor);
        this.gainArmor(side, aAmt);
      }
      if (m.endOfTurnBuffAllies) {
        const ba = eotMul(m.endOfTurnBuffAllies.atk || 0);
        const bh = eotMul(m.endOfTurnBuffAllies.hp || 0);
        for (const ally of p.board) {
          if (ally.uid === m.uid || ally.isLocation) continue;
          ally.atk += ba;
          ally.hp += bh;
          ally.maxHp += bh;
        }
      }
      if (m.endOfTurnSummon && p.board.length < 7) {
        this.summonToken(side, m.endOfTurnSummon);
      }
      if (m.endOfTurnDiscountHand > 0) {
        for (const c of p.hand) c.cost = Math.max(0, c.cost - m.endOfTurnDiscountHand);
        this.emit({ type: 'buff', side, uid: m.uid, text: '손패 비용 -1!' });
      }
      if (m.endOfTurnDkCard && p.hand.length < 10) {
        const dkPool = ['tok_dk_obliterate', 'tok_dk_deathcoil', 'tok_dk_army'];
        const dkId = dkPool[Math.floor(Math.random() * dkPool.length)];
        p.hand.push(this.makeCardInstance(dkId));
        this.emit({ type: 'buff', side, uid: m.uid, text: '죽음의 기사 카드!' });
      }
      if (m.endOfTurnDream && p.hand.length < 10) {
        const dreamPool = ['m_fireball', 'm_frostbolt', 'n_azure_drake'];
        const dId = dreamPool[Math.floor(Math.random() * dreamPool.length)];
        p.hand.push(this.makeCardInstance(dId, 0));
        this.emit({ type: 'buff', side, uid: m.uid, text: '0코 꿈의 카드!' });
      }
    }
    if (hadTempDie) this.resolveDeaths();

    // Dungeon Relic & Constellation Talent & Cosmic Anomaly end-of-turn triggers!
    if (this.phase === 'playing') {
      if (this.hasRelic(side, 'rel_aegis')) {
        this.gainArmor(side, 2);
      }
      if (side === 'player' && this.playerTalents?.endTurnArmor > 0) {
        this.gainArmor('player', this.playerTalents.endTurnArmor);
      }
      if (this.hasRelic(side, 'rel_void_reaper') && opp.board.some(em => !em.isLocation)) {
        for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, 1, side, false); }
        this.resolveDeaths();
      }
      if (this.anomalyId === 'anom_blood_moon') {
        this.applyBleedHero(side, 1);
        this.applyBleedHero(opp.side, 1);
        for (const s of ['player', 'enemy']) {
          for (const m of this.players[s].board) {
            if (!m.isLocation && !m.dormantTurns) m.atk += 1;
          }
        }
      }
    }

    // Bleed DoT Ticks (출혈: heals -50% & deals bleedDmg at end of afflicted side's turn for 3 turns!)
    if (this.phase === 'playing') {
      let anyBleedTick = false;
      if (p.bleedTurns > 0 && p.bleedDmg > 0) {
        const bd = p.bleedDmg;
        p.bleedTurns -= 1;
        if (p.bleedTurns <= 0) p.bleedDmg = 0;
        this.damageHero(side, bd, opp.side, '🩸 출혈', false, 0, { source: '출혈', skipHistory: true });
        this.addHistory(`🩸 ${p.heroName} 출혈 피해 -${bd} (${p.bleedTurns > 0 ? `남은 ${p.bleedTurns}턴` : '종료'})`, opp.side);
        anyBleedTick = true;
      }
      for (const m of [...p.board]) {
        if (m.bleedTurns > 0 && m.bleedDmg > 0 && m.hp > 0) {
          const bd = m.bleedDmg;
          m.bleedTurns -= 1;
          if (m.bleedTurns <= 0) m.bleedDmg = 0;
          m.hp -= bd; // Internal bleeding bypasses Divine Shield
          this.emit({ type: 'damage', targetKind: 'minion', side, uid: m.uid, amount: bd, label: '🩸 출혈' });
          anyBleedTick = true;
        }
      }
      if (anyBleedTick) {
        this.resolveDeaths();
        this.checkGameOver();
      }
    }

    // Global Void Battlefield State (인신 공양 -> 공허):
    // Ticks at the end of EVERY turn (both player & enemy = 5 total turns),
    // draining 1 HP directly from every live minion on both boards (ignoring Divine Shield!).
    // When turnsLeft reaches 0, Void Entity manifests at board center and fires 1 random (1/n)
    // armor- & taunt-piercing strike equal to total absorbedHp!
    if (this.voidField && this.phase === 'playing') {
      let tickDrained = 0;
      for (const s of ['player', 'enemy']) {
        for (const m of [...this.players[s].board]) {
          if (!m.isLocation && m.hp > 0) {
            m.hp -= 1;
            tickDrained += 1;
            this.voidField.absorbedHp += 1;
            this.emit({ type: 'damage', targetKind: 'minion', side: s, uid: m.uid, amount: 1, label: '공허 흡수' });
          }
        }
      }
      if (tickDrained > 0) {
        this.resolveDeaths();
      }
      this.voidField.turnsLeft -= 1;
      this.emit({
        type: 'void_tick',
        turnsLeft: this.voidField.turnsLeft,
        absorbedHp: this.voidField.absorbedHp,
        tickDrained
      });
      if (tickDrained > 0) {
        this.addHistory(`🌌 공허 흡수: 하수인 ${tickDrained}체 HP -1 (누적 공허 공격력 ${this.voidField.absorbedHp}, 남은 ${this.voidField.turnsLeft}턴)`, 'system');
      }

      this.checkGameOver();
      if (this.phase !== 'ended' && this.voidField && this.voidField.turnsLeft <= 0) {
        const voidDmg = this.voidField.absorbedHp;
        const casterSide = this.voidField.casterSide;
        this.voidField = null;

        const pool = [
          { kind: 'hero', side: 'player', name: this.players.player.heroName },
          { kind: 'hero', side: 'enemy', name: this.players.enemy.heroName },
          ...this.players.player.board.filter(m => !m.isLocation && m.hp > 0).map(m => ({ kind: 'minion', side: 'player', uid: m.uid, name: m.name })),
          ...this.players.enemy.board.filter(m => !m.isLocation && m.hp > 0).map(m => ({ kind: 'minion', side: 'enemy', uid: m.uid, name: m.name }))
        ];
        const pick = pool[Math.floor(Math.random() * pool.length)];

        if (voidDmg > 0 && pick) {
          if (pick.kind === 'hero') {
            this.damageHero(pick.side, voidDmg, casterSide, '공허 관통', true, 0, { source: '공허의 생물', skipHistory: true });
          } else {
            const tgtM = this.players[pick.side].board.find(x => x.uid === pick.uid);
            if (tgtM) {
              tgtM.hp -= voidDmg;
              this.emit({ type: 'damage', targetKind: 'minion', side: pick.side, uid: tgtM.uid, amount: voidDmg, label: '공허 관통' });
            }
          }
          this.emit({
            type: 'void_entity_strike',
            dmg: voidDmg,
            target: { kind: pick.kind, side: pick.side, uid: pick.uid || null },
            targetName: pick.name,
            poolSize: pool.length
          });
          if (!this.isSearchSim && casterSide === 'player') this.matchStats.voidSummons += 1;
          this.addHistory(`🌌 공허의 생물 현현! (1/${pool.length}) → [${pick.name}]에게 방어관통 -${voidDmg}!`, 'system');
          this.resolveDeaths();
        }
        if (this.brawlRule === 'eternal_void' && this.phase !== 'ended') {
          this.voidField = { turnsLeft: 5, totalTurns: 5, absorbedHp: 3, casterSide: side };
        }
      }
    }

    // Clear temporary turn-only attack buffs & spell tax / immunity
    for (const m of p.board) {
      if (m.tempAtkBuff) {
        m.atk = Math.max(0, m.atk - m.tempAtkBuff);
        m.tempAtkBuff = 0;
      }
      if (m.frozen && m.attacksLeft === 0) m.frozen = false;
    }
    p.tempHeroAtk = 0;
    p.nextSpellDiscount = 0;
    p.enemySpellTax = 0;
    opp.immuneThisTurn = false;
    if (p.heroFrozen) p.heroFrozen = false;

    if (!this.isSearchSim && Array.isArray(this._turnHeroDmgLog) && this._turnHeroDmgLog.length > 0) {
      const oppHits = this._turnHeroDmgLog.filter(h => h.side === opp.side);
      const totDmg = oppHits.reduce((s, h) => s + h.amount, 0);
      if ((oppHits.length >= 2 && totDmg >= 6) || totDmg >= 10) {
        const totAbs = oppHits.reduce((s, h) => s + h.absorbed, 0);
        const totHp = oppHits.reduce((s, h) => s + h.hpDmg, 0);
        const parts = oppHits.map(h => `${h.source} -${h.amount}`).join(' + ');
        const splitTxt = totAbs > 0 ? ` (🛡-${totAbs} · HP -${totHp})` : '';
        this.addHistory(`📊 ${p.heroName} 턴 피해 합계 → ${opp.heroName} 총 -${totDmg}${splitTxt} [${parts}]`, side);
      }
      this._turnHeroDmgLog = [];
    }

    this.checkGameOver();
    if (this.phase !== 'ended') {
      this.startTurn(this.otherSide(side));
    }
    return this.flushEvents();
  }

  drawCard(side, silent = false) {
    const p = this.players[side];
    if (this.isSearchSim) {
      // Fair Beam Search: NEVER peek at deck cards! Track virtual draw value & fatigue cleanly.
      if (p._deckLeft <= 0) {
        p.fatigue += 1;
        this.damageHero(side, p.fatigue, this.otherSide(side), '탈진');
        return null;
      }
      p._deckLeft -= 1;
      if (p.hand.length + p._virtualDraws < 10) p._virtualDraws += 1;
      return null;
    }
    if (p.deck.length === 0) {
      p.fatigue += 1;
      this.damageHero(side, p.fatigue, this.otherSide(side), '탈진', false, 0, { source: '탈진', skipHistory: true });
      this.emit({ type: 'fatigue', side, amount: p.fatigue });
      this.addHistory(`💀 ${p.heroName}: 탈진 피해 -${p.fatigue}!`, 'system');
      return null;
    }
    const card = p.deck.pop();
    if (card?.def?.castOnDrawBomb) {
      this.emit({ type: 'banner', text: '폭탄 폭발!!', subtext: `${p.heroName}이(가) 폭탄을 뽑아 피해 5를 입었습니다!` });
      this.damageHero(side, card.def.bombDmg || 5, this.otherSide(side), '폭탄', false, 0, { source: '폭탄', skipHistory: true });
      this.addHistory(`💣 ${p.heroName}: 폭탄 폭발 -${card.def.bombDmg || 5}!`, this.otherSide(side));
      if (p.deck.length > 0 && p.hp > 0) return this.drawCard(side, silent);
      return null;
    }
    if (p.hand.length >= 10) {
      this.emit({ type: 'burn_card', side, card });
      this.addHistory(`🔥 ${p.heroName}: 손패 초과로 [${card.name}] 소실!`, side);
      return null;
    }
    p.hand.push(card);
    if (!silent) {
      this.emit({ type: 'draw', side, card });
      this.advanceQuest(side, 'draw', 1);
    }
    return card;
  }

  canPlayCard(side, card) {
    if (this.phase !== 'playing' || this.activeSide !== side) return false;
    const p = this.players[side];
    if (!card || this.getEffectiveCardCost(side, card) > p.mana) return false;
    if ((card.type === 'minion' || card.type === 'location') && p.board.length >= 7) {
      const canMagFuse = card.type === 'minion' && card.def?.magnetic && p.board.some(m => !m.isLocation && !m.dormantTurns && m.tribe === 'mech');
      if (!canMagFuse) return false;
    }
    if (card.def?.isQuest && p.activeQuest) return false;
    if (card.def?.requireHandCards) {
      const req = card.def.requireHandCards;
      const have = p.hand.filter(c => c.id === req.id && c.uid !== card.uid).length;
      if (have < req.count) return false;
    }
    if (card.def?.requireAllHandCardIds) {
      const handIds = new Set(p.hand.map(c => c.id));
      for (const reqId of card.def.requireAllHandCardIds) {
        if (!handIds.has(reqId)) return false;
      }
    }
    if (card.def?.effect?.type === 'secret' && p.secrets.includes(card.def.effect.secretId)) return false;
    if (card.def?.needsTarget && card.type !== 'minion' && this.getValidSpellTargets(side, card.def.targetFilter).length === 0) return false;
    return true;
  }

  getValidSpellTargets(side, filter) {
    const own = this.players[side];
    const opp = this.players[this.otherSide(side)];
    const oppMinions = opp.board.filter(m => !m.isLocation && !m.dormantTurns && !m.stealth);
    const ownMinions = own.board.filter(m => !m.isLocation && !m.dormantTurns);
    const out = [];
    if (filter === 'any') {
      out.push({ kind: 'hero', side: opp.side }, { kind: 'hero', side: own.side });
      oppMinions.forEach(m => out.push({ kind: 'minion', side: opp.side, uid: m.uid }));
      ownMinions.forEach(m => out.push({ kind: 'minion', side: own.side, uid: m.uid }));
    } else if (filter === 'enemy_any') {
      out.push({ kind: 'hero', side: opp.side });
      oppMinions.forEach(m => out.push({ kind: 'minion', side: opp.side, uid: m.uid }));
    } else if (filter === 'enemy_minion') {
      oppMinions.forEach(m => out.push({ kind: 'minion', side: opp.side, uid: m.uid }));
    } else if (filter === 'enemy_minion_atk_le3') {
      oppMinions.filter(m => m.atk <= 3).forEach(m => out.push({ kind: 'minion', side: opp.side, uid: m.uid }));
    } else if (filter === 'enemy_minion_atk_ge5') {
      oppMinions.filter(m => m.atk >= 5).forEach(m => out.push({ kind: 'minion', side: opp.side, uid: m.uid }));
    } else if (filter === 'damaged_enemy_minion') {
      oppMinions.filter(m => m.hp < m.maxHp).forEach(m => out.push({ kind: 'minion', side: opp.side, uid: m.uid }));
    } else if (filter === 'friendly_minion') {
      ownMinions.forEach(m => out.push({ kind: 'minion', side: own.side, uid: m.uid }));
    }
    return out;
  }

  getValidAttackTargets(attackerSide, isRushOnly = false) {
    const opp = this.players[this.otherSide(attackerSide)];
    const visible = opp.board.filter(m => !m.isLocation && !m.dormantTurns && !m.stealth);
    const taunts = visible.filter(m => m.taunt);
    if (taunts.length > 0) {
      return taunts.map(m => ({ kind: 'minion', side: opp.side, uid: m.uid }));
    }
    const targets = visible.map(m => ({ kind: 'minion', side: opp.side, uid: m.uid }));
    if (!isRushOnly) targets.push({ kind: 'hero', side: opp.side });
    return targets;
  }

  onMinionSummoned(side, summoned) {
    if (summoned?.isLocation) return;
    this.advanceQuest(side, 'summon', 1);
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    for (const m of [...p.board]) {
      if (m.uid === summoned.uid || m.isLocation) continue;
      if (m.knifeJuggler && !this.isSearchSim) {
        m.stealth = false;
        const pool = [{ kind: 'hero' }, ...opp.board.filter(x => !x.isLocation && x.hp > 0).map(x => ({ kind: 'minion', m: x }))];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        if (pick.kind === 'hero') this.damageHero(opp.side, 1, side);
        else this.damageMinion(opp.side, pick.m, 1, side, false);
      } else if (m.knifeJuggler && this.isSearchSim) {
        m.stealth = false;
        this.damageHero(opp.side, 1, side);
      }
      if (m.onMurlocSummonAtk && summoned.tribe === 'murloc') {
        m.atk += m.onMurlocSummonAtk;
        this.emit({ type: 'buff', side, uid: m.uid, text: `+${m.onMurlocSummonAtk} 공격력` });
      }
    }
  }

  summonJadeGolem(side) {
    const p = this.players[side];
    if (p.board.length >= 7) {
      if (!this.isSearchSim) {
        this.emit({ type: 'board_full_summon', side, name: '비취 골렘' });
        this.addHistory(`⚠️ 전장이 가득 차서 [비취 골렘] 소환 실패! (7/7)`, side);
      }
      return null;
    }
    p.jadeCounter = Math.min(30, (p.jadeCounter || 0) + 1);
    const sz = p.jadeCounter;
    const ci = this.makeCardInstance('tok_jade');
    ci.cost = Math.min(10, sz);
    ci.atk = sz;
    ci.hp = sz;
    ci.name = `비취 골렘 (${sz}/${sz})`;
    const m = this.makeMinionInstance(ci, side);
    p.board.push(m);
    this.emit({ type: 'summon', side, minion: m });
    this.onMinionSummoned(side, m);
    return m;
  }

  playCard(side, cardUid, target = null) {
    const p = this.players[side];
    const oppSide = this.otherSide(side);
    const opp = this.players[oppSide];
    const idx = p.hand.findIndex(c => c.uid === cardUid);
    if (idx < 0) return [];
    const card = p.hand[idx];
    if (!this.canPlayCard(side, card)) return [];

    const effCost = this.getEffectiveCardCost(side, card);
    const magHost = (card.type === 'minion' && card.def?.magnetic && target?.kind === 'minion' && target.side === side)
      ? p.board.find(x => x.uid === target.uid && !x.isLocation && !x.dormantTurns && x.tribe === 'mech')
      : null;
    if (card.type === 'minion' && p.board.length >= 7 && !magHost) return false;
    const isCombo = p.cardsPlayedThisTurn > 0;
    const isOutcast = !!(card.def?.outcast && (idx === 0 || idx === p.hand.length - 1));
    p.mana -= effCost;
    const finaleQualified = p.mana === 0;
    p.hand.splice(idx, 1);
    p.cardsPlayedThisTurn += 1;
    if (isOutcast) {
      this.advanceQuest(side, 'outcast', 1);
      this.emit({ type: 'outcast_trigger', side, cardName: card.name });
      this.addHistory(`🟣 추방자 발동! [${card.name}]`, side);
    }
    if (card.type === 'spell') {
      p.nextSpellDiscount = 0;
      p.spellsCastTotal = (p.spellsCastTotal || 0) + 1;
      if (!this.isSearchSim && side === 'player') {
        this.matchStats.spellsCast += 1;
        if (card.id === 'sp_excalibur') this.matchStats.excaliburUsed += 1;
      }
    }
    if (!this.isSearchSim && side === 'player' && card.isMini) {
      this.matchStats.minisPlayed += 1;
    }
    if (!this.isSearchSim && side === 'player' && card.rarity === 'mythic') {
      this.matchStats.mythicsPlayed = (this.matchStats.mythicsPlayed || 0) + 1;
    }
    if (!this.isSearchSim && side === 'player' && card.def?.cataclysm) {
      this.matchStats.cataclysmsPlayed = (this.matchStats.cataclysmsPlayed || 0) + 1;
    }

    const isSecretCard = card.def?.effect?.type === 'secret' || !!card.def?.isSecret;
    const hideSecretInfo = isSecretCard && (side === 'enemy' || this.local2P);
    this.emit({ type: 'play_card', side, card, target, isSecret: isSecretCard, hideSecret: hideSecretInfo });
    const playTgtTxt = (() => {
      if (!target) return '';
      if (target.kind === 'hero') return ` → ${this.players[target.side]?.heroName || '영웅'}`;
      const tm = this.players[target.side]?.board.find(x => x.uid === target.uid);
      return tm ? ` → [${tm.name}]` : '';
    })();
    if (isSecretCard) {
      this.addHistory(
        hideSecretInfo
          ? `❓ ${p.heroName}: [비밀] 시전 (${effCost}코)`
          : `❓ ${p.heroName}: 비밀 [${card.name}] 시전 (${effCost}코)`,
        side
      );
    } else {
      this.addHistory(`🃏 ${p.heroName}: [${card.name}] (${effCost}코)${playTgtTxt}`, side);
    }
    const prevDmgCtx = this._activeDmgContext;
    this._activeDmgContext = { source: card.name, kind: card.type };
    try {

    if (card.type === 'minion') {
      const m = this.makeMinionInstance(card, side);
      // 🧲 Magnetic Fusion onto friendly Mech!
      if (card.def?.magnetic && target?.kind === 'minion' && target.side === side) {
        const host = p.board.find(x => x.uid === target.uid && !x.isLocation && !x.dormantTurns && x.tribe === 'mech');
        if (host) {
          host.atk += m.atk;
          host.hp += m.hp;
          host.maxHp += m.hp;
          host.spellDamage = (host.spellDamage || 0) + (m.spellDamage || 0);
          host.bleed = Math.max(host.bleed || 0, m.bleed || 0);
          if (m.taunt) host.taunt = true;
          if (m.divineShield) host.divineShield = true;
          if (m.windfury) { host.windfury = true; if (!host.summoningSick && !host.frozen) host.attacksLeft = Math.max(host.attacksLeft, 2); }
          if (m.lifesteal) host.lifesteal = true;
          if (m.poisonous) host.poisonous = true;
          if (m.critical) host.critical = true;
          if (m.stealth) host.stealth = true;
          if (m.reflect) host.reflect = true;
          if (m.reborn) host.reborn = true;
          if (m.rush && host.summoningSick) { host.summoningSick = false; host.rushTurnOnly = true; host.attacksLeft = Math.max(host.attacksLeft, 1); }
          this.emit({ type: 'magnetic_fuse', side, uid: host.uid, sourceName: m.name, hostName: host.name });
          this.emit({ type: 'buff', side, uid: host.uid, text: `🧲 +${m.atk}/+${m.hp} 합체!` });
          this.addHistory(`🧲 합체! [${m.name}] → [${host.name}] (${host.atk}/${host.hp})`, side);
          if (card.def?.miniaturize) this.createMiniCopy(side, card);
          if (card.def?.finale && finaleQualified) this.resolveFinale(side, card, host, card.def.finale, target);
          if (this.brawlRule === 'finale_mania' && finaleQualified && !p.finaleManiaUsedThisTurn) {
            p.finaleManiaUsedThisTurn = true;
            this.gainArmor(side, 2);
            this.drawCard(side, false);
            this.emit({ type: 'banner', text: '🎵 피날레 광시곡!', subtext: '마나 0 달성 보너스: 방어도 +2 & 1드로우!' });
          }
          const curHpDefMag = this.getHeroPower(side);
          if (curHpDefMag?.resetOnCardPlay) p.heroPowerUsed = false;
          this.resolveDeaths();
          this.recordReplayFrame(`🧲 합체: [${m.name}] → [${host.name}]`);
          this.checkGameOver();
          return this.flushEvents();
        }
      }
      if (card.def?.isCthun && p.cthunBonus > 0) {
        m.atk += p.cthunBonus;
        m.hp += p.cthunBonus;
        m.maxHp += p.cthunBonus;
      }
      p.board.push(m);
      if (isOutcast && card.def?.outcast) {
        const oc = card.def.outcast;
        if (oc.bonusAtk) m.atk += oc.bonusAtk;
        if (oc.bonusHp) { m.hp += oc.bonusHp; m.maxHp += oc.bonusHp; }
        if (oc.grantStealth) m.stealth = true;
        if (oc.grantCrit) m.critical = true;
      }
      this.emit({ type: 'summon', side, minion: m });
      this.onMinionSummoned(side, m);

      // Colossal +N appendages summoned simultaneously!
      if (card.def?.colossalTokens?.length) {
        const totalParts = card.def.colossalTokens.length;
        let spawnedParts = 0;
        let skippedParts = 0;
        for (const tokId of card.def.colossalTokens) {
          if (p.board.length < 7) {
            const summonedTok = this.summonToken(side, tokId);
            if (summonedTok) spawnedParts += 1;
            else skippedParts += 1;
          } else {
            skippedParts += 1;
          }
        }
        if (skippedParts > 0 && !this.isSearchSim) {
          this.emit({ type: 'board_full_summon', side, name: `거수 파츠 ${skippedParts}기` });
          this.addHistory(`⚠️ 전장 빈칸 부족으로 [${card.name}]의 거수 파츠 ${skippedParts}/${totalParts}기 소환 스킵!`, side);
        }
        const sub = spawnedParts === 0
          ? `⚠️ 전장이 가득 차서 거수 부속 파츠 ${skippedParts}기가 모두 스킵되었습니다!`
          : skippedParts > 0
            ? `거수 부속 파츠 ${spawnedParts}기 출현 (⚠️ 빈칸 부족으로 ${skippedParts}기 스킵됨!)`
            : `거수 부속 파츠 ${spawnedParts}기가 동시에 전장에 출현했습니다!`;
        this.emit({ type: 'banner', text: `⚡ 거수 강림: ${card.name}!`, subtext: sub });
      }

      const repeat = (p.board.some(x => x.doubleBattlecry) || this.hasRelic(side, 'rel_double_bc')) ? 2 : 1;
      for (let r = 0; r < repeat; r++) {
        if (card.def.battlecry) this.resolveBattlecry(side, m, card.def.battlecry, false, card.name, target);
        if (isCombo && card.def.comboBattlecry) this.resolveBattlecry(side, m, card.def.comboBattlecry, false, card.name, target);
      }

      // 🚀 Starship Launched Condition Bonus on Minion!
      if (card.def?.requireStarshipLaunched && (p.starshipLaunchedCount || 0) > 0) {
        const rsl = card.def.requireStarshipLaunched;
        if (typeof rsl === 'object') {
          if (rsl.bonusAtk || rsl.bonusHp) {
            m.atk += rsl.bonusAtk || 0;
            m.hp += rsl.bonusHp || 0;
            m.maxHp += rsl.bonusHp || 0;
            this.emit({ type: 'buff', side, uid: m.uid, text: `🚀 +${rsl.bonusAtk || 0}/+${rsl.bonusHp || 0}` });
          }
          if (Array.isArray(rsl.keywords)) {
            for (const k of rsl.keywords) {
              m[k] = true;
              if (k === 'charge') { m.summoningSick = false; m.rushTurnOnly = false; m.attacksLeft = Math.max(m.attacksLeft, m.windfury ? 2 : 1); }
              else if (k === 'rush' && m.summoningSick) { m.summoningSick = false; m.rushTurnOnly = true; m.attacksLeft = Math.max(m.attacksLeft, m.windfury ? 2 : 1); }
            }
          }
          if (rsl.draw) { for (let d = 0; d < rsl.draw; d++) this.drawCard(side, false); }
          if (rsl.armor) this.gainArmor(side, rsl.armor);
          if (rsl.faceDmg) this.damageHero(opp.side, rsl.faceDmg, side);
          if (rsl.battlecry) this.resolveBattlecry(side, m, rsl.battlecry, false, card.name, target);
        }
      }

      // 🔥 Elemental Chain Synergy (played an Elemental last turn!)
      if (card.def?.elementalChain && p.playedElementalLastTurn) {
        const ec = card.def.elementalChain;
        this.emit({ type: 'buff', side, uid: m.uid, text: '🔥 정령 연쇄!' });
        this.addHistory(`🔥 정령 연쇄 발동! [${m.name}]`, side);
        if (ec.bonusAtk || ec.bonusHp) { m.atk += ec.bonusAtk || 0; m.hp += ec.bonusHp || 0; m.maxHp += ec.bonusHp || 0; }
        if (ec.draw) { for (let d = 0; d < ec.draw; d++) this.drawCard(side, false); }
        if (ec.armor) this.gainArmor(side, ec.armor);
        if (ec.healHero) this.healHero(side, ec.healHero);
        if (ec.faceDmg) this.damageHero(opp.side, ec.faceDmg, side);
        if (ec.summonJade) this.summonJadeGolem(side);
        if (ec.aoe) {
          for (const em of [...opp.board]) {
            if (!em.isLocation && !em.dormantTurns) {
              this.damageMinion(opp.side, em, ec.aoe, side, false);
              if (ec.freezeAll) { em.frozen = true; em.attacksLeft = 0; }
            }
          }
        }
        if (ec.snipe) {
          const pool = [{ kind: 'hero' }, ...opp.board.filter(x => !x.isLocation && !x.dormantTurns && x.hp > 0).map(x => ({ kind: 'minion', m: x }))];
          const pick = this.isSearchSim ? pool[pool.length - 1] : pool[Math.floor(Math.random() * pool.length)];
          if (pick.kind === 'hero') this.damageHero(opp.side, ec.snipe, side);
          else this.damageMinion(opp.side, pick.m, ec.snipe, side, false);
        }
        if (ec.buffAllAtk || ec.buffAllHp) {
          for (const am of p.board) { if (!am.isLocation && !am.dormantTurns) { am.atk += ec.buffAllAtk || 0; am.hp += ec.buffAllHp || 0; am.maxHp += ec.buffAllHp || 0; } }
        }
      }
      if (m.tribe === 'elemental') p.playedElementalThisTurn = true;

      if (card.def?.miniaturize) this.createMiniCopy(side, card);
      if (card.def?.finale && finaleQualified) this.resolveFinale(side, card, m, card.def.finale, target);
      if (this.brawlRule === 'finale_mania' && finaleQualified && !p.finaleManiaUsedThisTurn) {
        p.finaleManiaUsedThisTurn = true;
        this.gainArmor(side, 2);
        this.drawCard(side, false);
        this.emit({ type: 'banner', text: '🎵 피날레 광시곡!', subtext: '마나 0 달성 보너스: 방어도 +2 & 1드로우!' });
      }

      // Enemy Secret: Explosive Runes! (after Battlecry & Elemental Chain, BEFORE Mirror Entity!)
      if (opp.secrets.includes('explosive_runes') && m.hp > 0) {
        const excess = Math.max(0, 5 - Math.max(0, m.hp));
        this.triggerSecret(oppSide, 'explosive_runes', `[${m.name}]에게 피해 5${excess > 0 ? ` (초과 피해 ${excess} → 적 영웅!)` : '!'}`);
        this.damageMinion(side, m, 5, oppSide, false);
        if (excess > 0) this.damageHero(side, excess, oppSide);
        if (m.hp <= 0) this.resolveDeaths();
      }

      // Enemy Secret: Snipe! (Hunter)
      if (opp.secrets.includes('snipe') && m.hp > 0) {
        this.triggerSecret(oppSide, 'snipe', `[${m.name}]에게 정밀 저격 피해 4!`);
        this.damageMinion(side, m, 4, oppSide, false);
        if (m.hp <= 0) this.resolveDeaths();
      }

      // Enemy Secret: Potion of Polymorph! (Mage)
      let activeM = m;
      if (opp.secrets.includes('potion_of_polymorph') && activeM.hp > 0) {
        const pIdx = p.board.findIndex(x => x.uid === activeM.uid);
        if (pIdx >= 0) {
          const sheepCi = this.makeCardInstance('tok_sheep');
          if (sheepCi) {
            const sheep = this.makeMinionInstance(sheepCi, side);
            p.board[pIdx] = sheep;
            activeM = sheep;
            this.triggerSecret(oppSide, 'potion_of_polymorph', `[${card.name}]이(가) 1/1 양으로 변이되었습니다!`);
          }
        }
      }

      // Enemy Secret: Fel Sigil Trap! (Demon Hunter)
      if (opp.secrets.includes('fel_sigil_trap')) {
        this.triggerSecret(oppSide, 'fel_sigil_trap', '모든 적 하수인 피해 2 & 다음 내 턴 영웅 공격력 +2!');
        for (const pm of [...p.board]) { if (!pm.isLocation && !pm.dormantTurns) this.damageMinion(side, pm, 2, oppSide, false); }
        opp.nextTurnHeroAtk = (opp.nextTurnHeroAtk || 0) + 2;
        this.resolveDeaths();
      }

      // Enemy Secret: Ambush!
      if (opp.secrets.includes('ambush') && opp.board.length < 7) {
        this.triggerSecret(oppSide, 'ambush', '2/3 독성 그림자 매복자가 습격합니다!');
        this.summonToken(oppSide, 'tok_ambush_assassin');
      }

      // Enemy Secret: Mirror Entity!
      if (opp.secrets.includes('mirror_entity') && opp.board.length < 7 && activeM.hp > 0) {
        this.triggerSecret(oppSide, 'mirror_entity', `[${activeM.name}]의 복사본을 소환했습니다!`);
        const copy = { ...activeM, uid: nextUid('m'), summoningSick: true, attacksLeft: 0 };
        opp.board.push(copy);
        this.onMinionSummoned(oppSide, copy);
      }
    } else if (card.type === 'location') {
      const loc = this.makeLocationInstance(card);
      p.board.push(loc);
      this.emit({ type: 'summon', side, minion: loc });
      this.addHistory(`🏛️ 장소 배치: [${loc.name}] (내구도 ${loc.dur})`, side);
      if (card.def?.finale && finaleQualified) this.resolveFinale(side, card, null, card.def.finale, target);
      if (this.brawlRule === 'finale_mania' && finaleQualified && !p.finaleManiaUsedThisTurn) {
        p.finaleManiaUsedThisTurn = true;
        this.gainArmor(side, 2);
        this.drawCard(side, false);
        this.emit({ type: 'banner', text: '🎵 피날레 광시곡!', subtext: '마나 0 달성 보너스: 방어도 +2 & 1드로우!' });
      }
    } else if (card.type === 'weapon') {
      const wKw = card.keywords || card.def?.keywords || [];
      p.weapon = {
        id: card.id,
        name: card.name,
        atk: card.atk + (isOutcast && card.def?.outcast?.bonusAtk ? card.def.outcast.bonusAtk : 0),
        dur: card.dur,
        art: card.art,
        onAttackHeal: card.def.onAttackHeal || 0,
        onAttackArmor: card.def.onAttackArmor || 0,
        gorehowl: !!card.def.gorehowl,
        lifesteal: wKw.includes('lifesteal'),
        windfury: wKw.includes('windfury'),
        critical: wKw.includes('critical') || !!(isOutcast && card.def?.outcast?.grantCrit),
        bleed: card.def.bleed || 0,
        overkill: card.def.overkill ? { ...card.def.overkill } : null,
        deathrattle: card.def.deathrattle ? { ...card.def.deathrattle } : null
      };
      if (!p.heroFrozen && !p.heroAttackedThisTurn) {
        p.heroAttacksLeft = Math.max(p.heroAttacksLeft, p.weapon.windfury ? 2 : 1);
      }
      this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
      const preWeaponArm = p.armor;
      if (card.def.battlecry) this.resolveBattlecry(side, null, card.def.battlecry, p.weapon.critical, card.name, target);
      if (p.armor > preWeaponArm) {
        this.addHistory(`⚔️ ${p.heroName}: [${card.name}] 장착 (${p.weapon.atk}/${p.weapon.dur}) · 🛡 방어도 +${p.armor - preWeaponArm}`, side);
      }
      if (card.def?.miniaturize) this.createMiniCopy(side, card);
      if (card.def?.finale && finaleQualified) this.resolveFinale(side, card, null, card.def.finale, target);
      if (this.brawlRule === 'finale_mania' && finaleQualified && !p.finaleManiaUsedThisTurn) {
        p.finaleManiaUsedThisTurn = true;
        this.gainArmor(side, 2);
        this.drawCard(side, false);
        this.emit({ type: 'banner', text: '🎵 피날레 광시곡!', subtext: '마나 0 달성 보너스: 방어도 +2 & 1드로우!' });
      }
    } else if (card.type === 'hero') {
      // Legendary Hero Card Transformation (Death Knight / Astral Awakening!)
      const armGain = card.def.armorGain || 5;
      this.gainArmor(side, armGain);
      p.heroName = card.name;
      p.portrait = card.art;
      p.heroCardId = card.id;
      if (card.def.heroPower) {
        p.transformedHeroPower = { ...card.def.heroPower };
      }
      // Authentic Hearthstone Rule: Hero replacement refreshes Hero Power AND Hero Attack for the turn!
      p.heroPowerUsed = false;
      p.heroAttackedThisTurn = false;
      if (((p.weapon ? p.weapon.atk : 0) + (p.tempHeroAtk || 0)) > 0 && !p.heroFrozen) {
        p.heroAttacksLeft = p.weapon?.windfury ? 2 : 1;
      }
      this.emit({ type: 'hero_transform', side, card, armorGain: armGain });
      if (!this.isSearchSim && side === 'player') this.matchStats.heroTransforms += 1;
      this.addHistory(`👑 영웅 각성 변신! [${card.name}] (+방어도 ${armGain})`, side);
      if (card.def.battlecry) this.resolveBattlecry(side, null, card.def.battlecry, false, card.name, target);
      if (card.def?.finale && finaleQualified) this.resolveFinale(side, card, null, card.def.finale, target);
      if (this.brawlRule === 'finale_mania' && finaleQualified && !p.finaleManiaUsedThisTurn) {
        p.finaleManiaUsedThisTurn = true;
        this.gainArmor(side, 2);
        this.drawCard(side, false);
        this.emit({ type: 'banner', text: '🎵 피날레 광시곡!', subtext: '마나 0 달성 보너스: 방어도 +2 & 1드로우!' });
      }
    } else if (card.type === 'spell') {
      // Enemy Secret: Counterspell!
      if (opp.secrets.includes('counterspell')) {
        this.triggerSecret(oppSide, 'counterspell', `[${card.name}] 주문이 무효화되었습니다!`);
        return this.flushEvents();
      }

      // Enemy Secret: Spellbender Ward (Mage) — copies cast spell (cost -2) + armor +3
      if (opp.secrets.includes('spellbender_ward')) {
        this.triggerSecret(oppSide, 'spellbender_ward', `[${card.name}] 복사본 획득(비용 -2) & 방어도 +3!`);
        this.gainArmor(oppSide, 3);
        if (opp.hand.length < 10 && CARDS[card.id]) {
          opp.hand.push(this.makeCardInstance(card.id, Math.max(0, (CARDS[card.id].cost || 0) - 2)));
        }
      }

      // Enemy Secret: Oh My Yogg (Paladin) — 3 dmg to enemy hero + all friendly minions +1/+1
      if (opp.secrets.includes('oh_my_yogg')) {
        this.triggerSecret(oppSide, 'oh_my_yogg', '적 영웅 피해 3 & 모든 아군 하수인 +1/+1!');
        this.damageHero(side, 3, oppSide);
        for (const om of opp.board) {
          if (!om.isLocation && !om.dormantTurns) { om.atk += 1; om.hp += 1; om.maxHp += 1; }
        }
      }

      // Enemy Secret: Cat Trick (Hunter) — summon 4/2 Stealth panther
      if (opp.secrets.includes('cat_trick') && opp.board.length < 7) {
        this.triggerSecret(oppSide, 'cat_trick', '4/2 은신 표범을 소환합니다!');
        const cat = this.summonToken(oppSide, 'tok_hyena');
        if (cat) { cat.name = '그림자 표범'; cat.atk = 4; cat.hp = 2; cat.maxHp = 2; cat.stealth = true; }
      }

      // Enemy Secret: Plagiarize (Rogue) — steal 2 caster-class cards (cost -1)
      if (opp.secrets.includes('plagiarize')) {
        this.triggerSecret(oppSide, 'plagiarize', '상대 직업 카드 2장을 강탈합니다 (비용 -1)!');
        const cPool = COLLECTIBLE_CARDS.filter(c => c.classId === p.classId);
        const src = cPool.length > 0 ? cPool : COLLECTIBLE_CARDS;
        for (let k = 0; k < 2 && opp.hand.length < 10; k++) {
          const pick = this.isSearchSim ? src[k % src.length] : src[Math.floor(Math.random() * src.length)];
          if (pick) opp.hand.push(this.makeCardInstance(pick.id, Math.max(0, pick.cost - 1)));
        }
      }

      if (!card.def?.isQuest) this.advanceQuest(side, 'spell', 1);

      // On-spell-cast triggers (Mana Wyrm, Antonidas, Gadgetzan Auctioneer & ✨ Spellburst!)
      for (const m of [...p.board]) {
        if (m.isLocation) continue;
        if (m.onSpellCastBuffAtk) {
          m.atk += m.onSpellCastBuffAtk;
          this.emit({ type: 'buff', side, uid: m.uid, text: `+${m.onSpellCastBuffAtk} 공격력` });
        }
        if (m.onSpellCastAddCard && p.hand.length < 10) {
          p.hand.push(this.makeCardInstance(m.onSpellCastAddCard));
          this.emit({ type: 'buff', side, uid: m.uid, text: '+화염구!' });
        }
        if (m.onSpellCastDraw) {
          for (let d = 0; d < m.onSpellCastDraw; d++) this.drawCard(side, false);
        }
        if (m.spellburst) {
          const sb = m.spellburst;
          m.spellburst = null;
          this.emit({ type: 'buff', side, uid: m.uid, text: '✨ 마법폭주!' });
          if (sb.type === 'aoe_enemies') {
            for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, sb.amount || 2, side, false); }
          } else if (sb.type === 'draw') {
            for (let d = 0; d < (sb.amount || 1); d++) this.drawCard(side, false);
          } else if (sb.type === 'buff_self') {
            m.atk += sb.atk || 2; m.hp += sb.hp || 2; m.maxHp += sb.hp || 2;
          } else if (sb.type === 'armor') {
            this.gainArmor(side, sb.amount || 4);
          } else if (sb.type === 'heal_hero') {
            this.healHero(side, sb.amount || 4);
          } else if (sb.type === 'summon') {
            this.summonToken(side, sb.tokenId);
          } else if (sb.type === 'hero_atk') {
            p.tempHeroAtk = (p.tempHeroAtk || 0) + (sb.amount || 2);
            if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
          } else if (sb.type === 'add_fireball' && p.hand.length < 10) {
            p.hand.push(this.makeCardInstance('m_fireball', 0));
          }
          if (sb.armor && sb.type !== 'armor') {
            this.gainArmor(side, sb.armor);
          }
        }
      }
      this.resolveSpellEffect(side, card, card.def.effect, target, isCombo, isOutcast);
      if (card.def?.requireStarshipLaunched && (p.starshipLaunchedCount || 0) > 0) {
        const rsl = card.def.requireStarshipLaunched;
        if (typeof rsl === 'object') {
          if (rsl.draw) { for (let d = 0; d < rsl.draw; d++) this.drawCard(side, false); }
          if (rsl.armor) this.gainArmor(side, rsl.armor);
          if (rsl.faceDmg) this.damageHero(opp.side, rsl.faceDmg, side);
          if (rsl.aoe) {
            for (const em of [...opp.board]) { if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, rsl.aoe, side, false); }
          }
          if (rsl.healHero) this.healHero(side, rsl.healHero);
          if (rsl.effect) this.resolveSpellEffect(side, card, rsl.effect, target, isCombo, isOutcast);
        }
      }
      if (card.def?.miniaturize) this.createMiniCopy(side, card);
      if (card.def?.finale && finaleQualified) this.resolveFinale(side, card, null, card.def.finale, target);
      if (this.brawlRule === 'finale_mania' && finaleQualified && !p.finaleManiaUsedThisTurn) {
        p.finaleManiaUsedThisTurn = true;
        this.gainArmor(side, 2);
        this.drawCard(side, false);
        this.emit({ type: 'banner', text: '🎵 피날레 광시곡!', subtext: '마나 0 달성 보너스: 방어도 +2 & 1드로우!' });
      }
    }

    // Universal Outcast post-bonuses (draw, aoe, heroAtk, healHero, dmgEnemyHero, gainArmor, summonToken)
    if (isOutcast && card.def?.outcast) {
      const oc = card.def.outcast;
      if (oc.draw) { for (let d = 0; d < oc.draw; d++) this.drawCard(side, false); }
      if (oc.aoe) {
        for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, oc.aoe, side, false); }
      }
      if (oc.heroAtk) {
        p.tempHeroAtk = (p.tempHeroAtk || 0) + oc.heroAtk;
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
      }
      if (oc.healHero) this.healHero(side, oc.healHero);
      if (oc.dmgEnemyHero) this.damageHero(opp.side, oc.dmgEnemyHero, side);
      if (oc.gainArmor) this.gainArmor(side, oc.gainArmor);
      if (oc.summonToken) {
        for (let k = 0; k < (oc.summonCount || 1); k++) this.summonToken(side, oc.summonToken);
      }
    }

    // 🌋 Cataclysm Keyword Seismic Effect (triggers on ANY card type with card.def.cataclysm!)
    if (card.def?.cataclysm) {
      const cat = card.def.cataclysm;
      this.emit({ type: 'banner', text: `🌋 대격변 발동: ${card.name}!`, subtext: '부서진 성좌의 충격파가 전장을 뒤흔듭니다!' });
      this.addHistory(`🌋 대격변 발동! [${card.name}]${cat.armor ? ` (🛡 방어도 +${cat.armor})` : ''}`, side);
      if (cat.aoeEnemy) {
        for (const em of [...opp.board]) {
          if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, cat.aoeEnemy, side, false);
        }
      }
      if (cat.enemyHeroDmg) this.damageHero(opp.side, cat.enemyHeroDmg, side);
      if (cat.armor) this.gainArmor(side, cat.armor);
      if (cat.healHero) this.healHero(side, cat.healHero);
      if (cat.gainMana) {
        const capM = this.anomalyId === 'anom_mana_overdrive' ? 15 : 12;
        p.maxMana = Math.min(capM, p.maxMana + cat.gainMana);
      }
      if (cat.buffAlliesAtk || cat.buffAlliesHp) {
        for (const am of p.board) {
          if (!am.isLocation && !am.dormantTurns) {
            am.atk += cat.buffAlliesAtk || 0;
            am.hp += cat.buffAlliesHp || 0;
            am.maxHp += cat.buffAlliesHp || 0;
          }
        }
      }
      if (cat.draw) {
        for (let d = 0; d < cat.draw; d++) this.drawCard(side, false);
      }
    }

    // 🔮 Cosmic Anomaly: Spell Echo (first spell each turn adds a 0-cost Echo copy to hand!)
    if (this.anomalyId === 'anom_spell_echo' && card.type === 'spell' && !card.isEchoCopy && !p.spellEchoUsedThisTurn && !card.def?.isQuest && !isSecretCard && CARDS[card.id]) {
      p.spellEchoUsedThisTurn = true;
      if (p.hand.length < 10) {
        const echoC = this.makeCardInstance(card.id, 0);
        if (echoC) {
          echoC.isEchoCopy = true;
          echoC.name = `${echoC.name} (메아리)`;
          p.hand.push(echoC);
          this.addHistory(`🔮 이상 현상 [비전 메아리]: 0코 [${card.name}] 복사본 획득!`, side);
        }
      }
    }

    // Shadowreaper Anduin ('공허 형상'): refreshes Hero Power every time a card is played!
    const curHpDef = this.getHeroPower(side);
    if (curHpDef?.resetOnCardPlay) {
      p.heroPowerUsed = false;
    }

    this.resolveDeaths();
    this.recordReplayFrame(`${p.heroName}: [${hideSecretInfo ? '비밀' : card.name}] (${effCost}코)`);
    this.checkGameOver();
    return this.flushEvents();
    } finally {
      this._activeDmgContext = prevDmgCtx;
    }
  }

  useHeroPower(side, target = null) {
    if (this.phase !== 'playing' || this.activeSide !== side) return [];
    const p = this.players[side];
    const hp = this.getHeroPower(side);
    if (!hp || p.heroPowerUsed || p.mana < hp.cost) return [];
    if ((hp.id === 'hp_reinforce' || hp.id === 'hp_totemic_call' || hp.id === 'hp_dk_paladin' || hp.id === 'hp_ghoul_charge' || hp.id === 'hp_dk_deathknight') && p.board.length >= 7) return [];

    p.mana -= hp.cost;
    p.heroPowerUsed = true;
    this.emit({ type: 'hero_power', side, hp, target });
    const hpTgtTxt = (() => {
      if (!target) return '';
      if (target.kind === 'hero') return ` → ${this.players[target.side]?.heroName || '영웅'}`;
      const tm = this.players[target.side]?.board.find(x => x.uid === target.uid);
      return tm ? ` → [${tm.name}]` : '';
    })();
    this.addHistory(`⚡ ${p.heroName} → 영웅 능력 [${hp.name}]${hpTgtTxt}`, side);

    const prevDmgCtx = this._activeDmgContext;
    this._activeDmgContext = { source: hp.name, kind: 'hero_power' };
    try {
    const ef = hp.effect;
    const pwr = p.perks?.heroPowerPower || 1;
    if (ef.type === 'damage' && target) {
      const amt = ef.amount * pwr;
      if (target.kind === 'hero') this.damageHero(target.side, amt, side);
      else {
        const m = this.players[target.side].board.find(x => x.uid === target.uid);
        if (m) this.damageMinion(target.side, m, amt, side, false);
      }
    } else if (ef.type === 'enemy_hero_dmg') {
      this.damageHero(this.otherSide(side), ef.amount * pwr, side);
      if (ef.armor) this.gainArmor(side, ef.armor * pwr);
    } else if (ef.type === 'heal_target' && target) {
      const amt = ef.amount * pwr;
      if (target.kind === 'hero') this.healHero(target.side, amt);
      else {
        const m = this.players[target.side].board.find(x => x.uid === target.uid);
        if (m) this.healMinion(target.side, m, amt);
      }
    } else if (ef.type === 'life_tap') {
      this.damageHero(side, ef.dmg, side);
      for (let i = 0; i < (ef.draw || 1); i++) this.drawCard(side, false);
    } else if (ef.type === 'shapeshift') {
      p.tempHeroAtk = (p.tempHeroAtk || 0) + ef.atk * pwr;
      this.gainArmor(side, ef.armor * pwr);
      if (!p.heroFrozen && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
    } else if (ef.type === 'dh_claws') {
      p.tempHeroAtk = (p.tempHeroAtk || 0) + (ef.atk || 1) * pwr;
      if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
    } else if (ef.type === 'dk_dh_meta') {
      p.tempHeroAtk = (p.tempHeroAtk || 0) + (ef.atk || 3) * pwr;
      this.healHero(side, (ef.heal || 2) * pwr);
      if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
    } else if (ef.type === 'summon_temp_ghoul') {
      this.summonToken(side, 'tok_dk_ghoul_charge');
      if (pwr >= 2 && p.board.length < 7) this.summonToken(side, 'tok_dk_ghoul_charge');
    } else if (ef.type === 'dk_raise_knight') {
      this.summonToken(side, 'tok_dk_risen_knight');
      this.gainCorpses(side, 1);
      if (pwr >= 2 && p.board.length < 7) this.summonToken(side, 'tok_dk_risen_knight');
    } else if (ef.type === 'summon_totem') {
      const totems = ['tok_totem_taunt', 'tok_totem_spell', 'tok_totem_heal', 'tok_totem_searing'];
      const avail = totems.filter(id => !p.board.some(m => m.id === id));
      const pool = avail.length > 0 ? avail : totems;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      this.summonToken(side, pick);
      if (pwr >= 2 && p.board.length < 7) {
        this.summonToken(side, totems[Math.floor(Math.random() * totems.length)]);
      }
    } else if (ef.type === 'summon') {
      this.summonToken(side, ef.tokenId);
      if (pwr >= 2 && p.board.length < 7) this.summonToken(side, ef.tokenId);
    } else if (ef.type === 'armor') {
      this.gainArmor(side, ef.amount * pwr);
    } else if (ef.type === 'weapon') {
      p.weapon = { name: ef.name, atk: ef.atk + (pwr - 1), dur: ef.dur, art: ef.art, onAttackHeal: 0 };
      if (!p.heroFrozen) p.heroAttacksLeft = Math.max(p.heroAttacksLeft, 1);
      this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
    } else if (ef.type === 'boss_reap') {
      const dmg = 1 + pwr; // pwr 1 -> 2 dmg, pwr 2 -> 3 dmg, pwr 3 -> 4 dmg
      this.damageHero(this.otherSide(side), dmg, side);
      const skel = this.summonToken(side, 'tok_skeleton');
      if (skel && pwr >= 2) {
        skel.atk += (pwr - 1);
        skel.hp += (pwr - 1);
        skel.maxHp += (pwr - 1);
      }
    } else if (ef.type === 'dk_icy_touch' && target) {
      const amt = (ef.amount || 2) * pwr;
      if (target.kind === 'hero') this.damageHero(target.side, amt, side);
      else {
        const m = this.players[target.side].board.find(x => x.uid === target.uid);
        if (m) {
          this.damageMinion(target.side, m, amt, side, false);
          if (m.hp <= 0 && p.board.length < 7) {
            this.summonToken(side, 'm_water_elem');
          }
        }
      }
    } else if (ef.type === 'dk_bladestorm') {
      const opp = this.players[this.otherSide(side)];
      const amt = (ef.amount || 1) * pwr;
      for (const m of [...opp.board]) this.damageMinion(opp.side, m, amt, side, false);
      this.gainArmor(side, (ef.armor || 2) * pwr);
    } else if (ef.type === 'dk_shadow_dagger') {
      if (p.hand.length < 10) {
        p.hand.push(this.makeCardInstance('tok_dk_shadow_dagger'));
      }
    } else if (ef.type === 'dk_build_beast') {
      const beasts = COLLECTIBLE_CARDS.filter(c => c.type === 'minion' && c.tribe === 'beast');
      const src = beasts.length > 0 ? beasts : COLLECTIBLE_CARDS.filter(c => c.type === 'minion' && c.cost <= 6);
      if (p.hand.length < 10 && src.length > 0) {
        const pick = this.isSearchSim ? src[0] : src[Math.floor(Math.random() * src.length)];
        const inst = this.makeCardInstance(pick.id);
        inst.name = `누더기 ${inst.name}`;
        inst.atk += 2;
        inst.hp += 2;
        p.hand.push(inst);
      }
    } else if (ef.type === 'dk_siphon_life' && target) {
      const amt = (ef.amount || 3) * pwr;
      if (target.kind === 'hero') this.damageHero(target.side, amt, side);
      else {
        const m = this.players[target.side].board.find(x => x.uid === target.uid);
        if (m) this.damageMinion(target.side, m, amt, side, false);
      }
      this.healHero(side, amt);
    } else if (ef.type === 'dk_evolve_totem') {
      if (p.board.length > 0) {
        const t = this.isSearchSim ? p.board[0] : p.board[Math.floor(Math.random() * p.board.length)];
        t.atk += 2; t.hp += 2; t.maxHp += 2;
        this.emit({ type: 'buff', side, uid: t.uid, text: '+2/+2 변환!' });
      } else {
        this.summonToken(side, 'tok_dk_totem_guard');
      }
    } else if (ef.type === 'db_kraken') {
      const opp = this.players[this.otherSide(side)];
      const pool = [{ kind: 'hero' }, ...opp.board.map(m => ({ kind: 'minion', m }))];
      const pick = this.isSearchSim ? pool[0] : pool[Math.floor(Math.random() * pool.length)];
      if (pick.kind === 'hero') this.damageHero(opp.side, 1, side);
      else this.damageMinion(opp.side, pick.m, 1, side, false);
      this.summonToken(side, 'tok_recruit');
    } else if (ef.type === 'db_valkyr') {
      this.damageHero(this.otherSide(side), 1, side, null, false, 1);
    } else if (ef.type === 'db_chronos') {
      this.gainArmor(side, 2);
      this.drawCard(side, false);
    } else if (ef.type === 'db_nebula') {
      const opp = this.players[this.otherSide(side)];
      this.damageHero(opp.side, 2, side);
      for (const em of [...opp.board]) this.damageMinion(opp.side, em, 1, side, false);
    } else if (ef.type === 'raid_helios_p1') {
      const opp = this.players[this.otherSide(side)];
      this.damageHero(opp.side, 2, side);
      const mins = opp.board.filter(m => !m.isLocation);
      if (mins.length > 0) this.damageMinion(opp.side, mins[Math.floor(Math.random() * mins.length)], 1, side, false);
    } else if (ef.type === 'raid_lev_p1') {
      this.summonToken(side, 'tok_dk_risen_knight');
      this.damageHero(this.otherSide(side), 1, side);
    } else if (ef.type === 'cat_deathwing_p1') {
      const opp = this.players[this.otherSide(side)];
      this.damageHero(opp.side, 2, side);
      for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, 2, side, false); }
    } else if (ef.type === 'cat_deathwing_p2') {
      const opp = this.players[this.otherSide(side)];
      this.damageHero(opp.side, 3, side);
      for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, 3, side, false); }
    } else if (ef.type === 'cat_murozond_p1') {
      this.gainArmor(side, 4);
      this.drawCard(side, false);
      this.damageHero(this.otherSide(side), 2, side);
    } else if (ef.type === 'cat_murozond_p2') {
      const opp = this.players[this.otherSide(side)];
      this.damageHero(opp.side, 3, side);
      for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, 3, side, false); }
      this.drawCard(side, false);
    } else if (ef.type === 'cat_archon_p1') {
      this.damageHero(this.otherSide(side), 3, side);
      const vg = this.summonToken(side, 'tok_skeleton');
      if (vg) { vg.name = '공허 수호병'; vg.atk = 3; vg.hp = 3; vg.maxHp = 3; }
    } else if (ef.type === 'cat_archon_p2') {
      this.damageHero(this.otherSide(side), 4, side, '종말 관통', true);
      const vk = this.summonToken(side, 'tok_skeleton');
      if (vk) { vk.name = '공허 기사'; vk.atk = 4; vk.hp = 4; vk.maxHp = 4; vk.taunt = true; }
    } else if (ef.type === 'cat_sargeras_p1') {
      this.damageHero(this.otherSide(side), 2, side);
      const fd = this.summonToken(side, 'tok_fel_demon');
      if (fd) { fd.name = '지옥 수호악마'; fd.atk = 3; fd.hp = 3; fd.maxHp = 3; fd.taunt = true; fd.lifesteal = true; }
    } else if (ef.type === 'cat_sargeras_p2') {
      const opp = this.players[this.otherSide(side)];
      this.damageHero(opp.side, 3, side);
      for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, 3, side, false); }
      const fd = this.summonToken(side, 'tok_fel_demon');
      if (fd) { fd.name = '군단 지옥악마'; fd.atk = 4; fd.hp = 4; fd.maxHp = 4; fd.taunt = true; fd.lifesteal = true; }
    }

    this.resolveDeaths();
    this.recordReplayFrame(`${p.heroName}: 영웅 능력 [${hp.name}]`);
    this.checkGameOver();
    return this.flushEvents();
    } finally {
      this._activeDmgContext = prevDmgCtx;
    }
  }

  resolveSpellEffect(side, card, ef, target, isCombo, isOutcast = false) {
    if (!ef) return;
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    const sp = this.getSpellDamage(side);
    const hasCrit = (card?.keywords || card?.def?.keywords || []).includes('critical');
    const isCrit = this.rollCritical(hasCrit, side);
    const mul = (n) => this.critScale(n, isCrit);
    const critLbl = isCrit ? '💥 치명타' : null;
    const rawBleed = card?.def?.bleed || 0;
    const tBleedSp = (side === 'player' && this.playerTalents?.bleedBonus) ? this.playerTalents.bleedBonus : 0;
    const spBleed = rawBleed > 0 ? mul(rawBleed + (this.hasRelic(side, 'rel_hemorrhage') ? 2 : 0) + tBleedSp) : 0;
    const spellOverkill = card?.def?.overkill ? { ...card.def.overkill } : null;
    if (isCrit) {
      this.emit({ type: 'crit_cast', side, cardName: card.name });
      this.addHistory(`💥 치명타 발동! [${card.name}] 효과 1.5배!`, side);
    }

    switch (ef.type) {
      case 'temp_mana':
        p.mana = Math.min(Math.max(10, p.maxMana), p.mana + mul(ef.amount));
        this.emit({ type: 'mana_gain', side, amount: mul(ef.amount) });
        break;
      case 'draw':
        for (let i = 0; i < mul(ef.amount); i++) this.drawCard(side, false);
        break;
      case 'damage': {
        const ocDmg = (isOutcast && card?.def?.outcast?.bonusDmg) ? card.def.outcast.bonusDmg : 0;
        const base = ((isCombo && ef.comboAmount) ? ef.comboAmount : ef.amount) + ocDmg;
        const amt = mul(base + sp);
        if (!target) break;
        if (target.kind === 'hero') {
          this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          if (ef.freeze) this.players[target.side].heroFrozen = true;
        } else {
          const m = this.players[target.side].board.find(x => x.uid === target.uid);
          if (m) {
            this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
            if (ef.freeze) { m.frozen = true; m.attacksLeft = 0; }
          }
        }
        break;
      }
      case 'damage_lifesteal': {
        const ocDmg = (isOutcast && card?.def?.outcast?.bonusDmg) ? card.def.outcast.bonusDmg : 0;
        const amt = mul((ef.amount || 3) + ocDmg + sp);
        if (!target) break;
        if (target.kind === 'hero') {
          this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          this.healHero(side, amt);
        } else {
          const m = this.players[target.side].board.find(x => x.uid === target.uid);
          if (m) {
            const dealt = this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
            if (dealt > 0) this.healHero(side, dealt);
          }
        }
        break;
      }
      case 'temp_hero_atk': {
        p.tempHeroAtk = (p.tempHeroAtk || 0) + mul(ef.amount || 2);
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        break;
      }
      case 'dh_strike_draw': {
        p.tempHeroAtk = (p.tempHeroAtk || 0) + mul(ef.atk || 2);
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        for (let i = 0; i < mul(ef.draw || 1); i++) this.drawCard(side, false);
        break;
      }
      case 'dh_skull_draw': {
        const disc = (isOutcast && card?.def?.outcast?.discountDrawn) ? card.def.outcast.discountDrawn : 0;
        for (let i = 0; i < mul(ef.count || 3); i++) {
          const drawn = this.drawCard(side, false);
          if (drawn && disc > 0) drawn.cost = Math.max(0, drawn.cost - disc);
        }
        break;
      }
      case 'arcane_missiles': {
        const hits = mul(ef.count || 3);
        const dmg = (ef.dmg || 1) + (ef.dmg ? sp : 0);
        for (let i = 0; i < hits; i++) {
          const pool = [{ kind: 'hero' }, ...opp.board.filter(m => !m.isLocation && m.hp > 0).map(m => ({ kind: 'minion', m }))];
          const pick = this.isSearchSim ? pool[pool.length - 1] : pool[Math.floor(Math.random() * pool.length)];
          if (pick.kind === 'hero') this.damageHero(opp.side, dmg, side, critLbl, false, spBleed);
          else this.damageMinion(opp.side, pick.m, dmg, side, false, critLbl, spBleed, false, spellOverkill, card);
        }
        if (ef.armor) this.gainArmor(side, mul(ef.armor));
        break;
      }
      case 'damage_enemies_aoe':
      case 'aoe_enemies': {
        const amt = mul(ef.amount + sp);
        for (const m of [...opp.board]) {
          this.damageMinion(opp.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          if (ef.freeze) { m.frozen = true; m.attacksLeft = 0; }
        }
        break;
      }
      case 'aoe_all_enemies': {
        const amt = mul(ef.amount + sp);
        this.damageHero(opp.side, amt, side, critLbl, false, spBleed);
        for (const m of [...opp.board]) this.damageMinion(opp.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        break;
      }
      case 'aoe_draw': {
        const amt = mul(ef.amount + sp);
        for (const m of [...opp.board]) this.damageMinion(opp.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        for (let i = 0; i < mul(ef.draw); i++) this.drawCard(side, false);
        break;
      }
      case 'aoe_and_armor': {
        const amt = mul(ef.amount + sp);
        const arm = mul(ef.armor);
        for (const m of [...opp.board]) this.damageMinion(opp.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        this.gainArmor(side, arm);
        break;
      }
      case 'armor_draw': {
        const arm = mul(ef.armor);
        this.gainArmor(side, arm);
        for (let i = 0; i < mul(ef.draw); i++) this.drawCard(side, false);
        break;
      }
      case 'buff': {
        const m = p.board.find(x => x.uid === target?.uid);
        if (m) {
          const ba = mul(ef.atk);
          const bh = mul(ef.hp);
          m.atk += ba;
          m.hp += bh;
          m.maxHp += bh;
          this.emit({ type: 'buff', side, uid: m.uid, text: `${isCrit ? '💥' : ''}+${ba}/+${bh}` });
        }
        break;
      }
      case 'shield_slam': {
        const m = opp.board.find(x => x.uid === target?.uid);
        if (m) this.damageMinion(opp.side, m, mul(p.armor + 2 + sp), side, false, critLbl, 0, false, spellOverkill, card);
        break;
      }
      case 'destroy': {
        const m = opp.board.find(x => x.uid === target?.uid);
        if (m) { m.hp = 0; this.emit({ type: 'damage', targetKind: 'minion', side: opp.side, uid: m.uid, amount: 99, label: '처치!' }); }
        break;
      }
      case 'brawl': {
        const all = [
          ...p.board.filter(m => !m.isLocation).map(m => ({ side: p.side, m })),
          ...opp.board.filter(m => !m.isLocation).map(m => ({ side: opp.side, m }))
        ];
        if (all.length > 1) {
          // In search sim, conservatively assume an enemy median minion survives so AI only Brawls when truly favorable!
          let survivor;
          const oppLive = opp.board.filter(m => !m.isLocation);
          if (this.isSearchSim && oppLive.length > 0) {
            const oppSorted = [...oppLive].sort((a, b) => a.atk + a.hp - (b.atk + b.hp));
            survivor = { side: opp.side, m: oppSorted[Math.floor(oppSorted.length / 2)] };
          } else {
            survivor = all[Math.floor(Math.random() * all.length)];
          }
          for (const entry of all) {
            if (entry.m.uid !== survivor.m.uid) entry.m.hp = 0;
          }
          this.emit({ type: 'banner', text: '성계 대난투!', subtext: `${survivor.m.name} 혼자 살아남았습니다!` });
        }
        break;
      }
      case 'buff_weapon': {
        if (!p.weapon) {
          p.weapon = { name: '맹독 단검', atk: 2, dur: 2, art: './assets/art/lc_void_eclipse.jpg', onAttackHeal: 0 };
          if (!p.heroFrozen) p.heroAttacksLeft = Math.max(p.heroAttacksLeft, 1);
        } else {
          p.weapon.atk += ef.atk;
        }
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      }
      case 'discover': {
        this.startDiscover(side, ef.pool, ef.costReduce || 0);
        break;
      }
      case 'secret': {
        if (!p.secrets.includes(ef.secretId)) {
          p.secrets.push(ef.secretId);
          this.emit({ type: 'secret_cast', side });
        }
        break;
      }
      case 'transform': {
        const idx = opp.board.findIndex(x => x.uid === target?.uid);
        if (idx >= 0) {
          const ci = this.makeCardInstance(ef.tokenId);
          if (ci) {
            const tm = this.makeMinionInstance(ci, opp.side);
            opp.board[idx] = tm;
            this.emit({ type: 'buff', side: opp.side, uid: tm.uid, text: `변이 → ${tm.name}!` });
          }
        }
        break;
      }
      case 'freeze_all_enemies': {
        for (const m of opp.board) { m.frozen = true; m.attacksLeft = 0; }
        this.emit({ type: 'banner', text: '얼음 회오리!', subtext: '모든 적 하수인이 빙결되었습니다!' });
        break;
      }
      case 'set_all_hp': {
        for (const s of ['player', 'enemy']) {
          for (const m of this.players[s].board) { m.hp = ef.hp; m.maxHp = ef.hp; }
        }
        this.emit({ type: 'banner', text: '평등!', subtext: `모든 하수인의 생명력이 ${ef.hp}이 되었습니다!` });
        break;
      }
      case 'muster': {
        for (let i = 0; i < 3; i++) this.summonToken(side, 'tok_recruit');
        p.weapon = { id: 'p_muster', name: '정의의 망치', atk: 1, dur: 4, art: './assets/art/lc_astral_edge.jpg', onAttackHeal: 0 };
        if (!p.heroFrozen && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      }
      case 'heal_and_draw': {
        this.healHero(side, mul(ef.heal || 0));
        for (let i = 0; i < mul(ef.draw || 0); i++) this.drawCard(side, false);
        break;
      }
      case 'bounce_friendly': {
        const idx = p.board.findIndex(x => x.uid === target?.uid);
        if (idx >= 0) {
          const m = p.board.splice(idx, 1)[0];
          if (p.hand.length < 10 && CARDS[m.id]) {
            const origCost = m.isMini ? 1 : CARDS[m.id].cost;
            const bounced = this.makeBouncedCardInstance(m, Math.max(0, origCost - (ef.costReduce || 0)));
            if (bounced) p.hand.push(bounced);
          }
        }
        break;
      }
      case 'next_spell_discount': {
        p.nextSpellDiscount = (p.nextSpellDiscount || 0) + ef.amount;
        break;
      }
      case 'bounce_enemy': {
        const idx = opp.board.findIndex(x => x.uid === target?.uid);
        if (idx >= 0) {
          const m = opp.board.splice(idx, 1)[0];
          if (opp.hand.length < 10 && CARDS[m.id]) {
            const origCost = m.isMini ? 1 : CARDS[m.id].cost;
            const bounced = this.makeBouncedCardInstance(m, Math.min(10, origCost + (ef.costIncrease || 0)));
            if (bounced) opp.hand.push(bounced);
          }
        }
        break;
      }
      case 'damage_and_combo_jade': {
        const amt = mul(ef.amount + sp);
        if (target) {
          if (target.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          else {
            const m = this.players[target.side].board.find(x => x.uid === target.uid);
            if (m) this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        if (isCombo) this.summonJadeGolem(side);
        break;
      }
      case 'vanish_all': {
        for (const s of ['player', 'enemy']) {
          const spObj = this.players[s];
          const units = spObj.board.splice(0);
          for (const m of units) {
            if (spObj.hand.length < 10 && CARDS[m.id]) {
              const bounced = this.makeBouncedCardInstance(m);
              if (bounced) spObj.hand.push(bounced);
            }
          }
        }
        this.emit({ type: 'banner', text: '소멸!', subtext: '모든 하수인이 손으로 되돌아갔습니다!' });
        break;
      }
      case 'quick_shot': {
        const amt = mul(ef.amount + sp);
        if (target) {
          if (target.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          else {
            const m = this.players[target.side].board.find(x => x.uid === target.uid);
            if (m) this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        if (p.hand.length === 0) this.drawCard(side, false);
        break;
      }
      case 'animal_companion': {
        const roll = this.isSearchSim ? 0 : Math.floor(Math.random() * 2);
        const ci = this.makeCardInstance(roll === 0 ? 'w_kor_kron' : 'n_senjin');
        if (ci && p.board.length < 7) {
          ci.name = roll === 0 ? '야생의 동료: 호퍼 (4/2 돌진)' : '야생의 동료: 미샤 (4/4 도발)';
          ci.atk = 4; ci.hp = roll === 0 ? 2 : 4;
          ci.keywords = roll === 0 ? ['charge'] : ['taunt'];
          const m = this.makeMinionInstance(ci, side);
          m.tribe = 'beast';
          p.board.push(m);
          this.emit({ type: 'summon', side, minion: m });
          this.onMinionSummoned(side, m);
        }
        break;
      }
      case 'kill_command': {
        const hasBeast = p.board.some(m => m.tribe === 'beast');
        const amt = mul((hasBeast ? ef.beastAmount : ef.amount) + sp);
        if (target) {
          if (target.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          else {
            const m = this.players[target.side].board.find(x => x.uid === target.uid);
            if (m) this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        break;
      }
      case 'unleash_hounds': {
        const cnt = opp.board.length;
        for (let i = 0; i < cnt; i++) this.summonToken(side, 'tok_hound');
        break;
      }
      case 'buff_and_draw': {
        const m = p.board.find(x => x.uid === target?.uid);
        if (m) {
          m.atk += ef.atk; m.hp += ef.hp; m.maxHp += ef.hp;
          this.emit({ type: 'buff', side, uid: m.uid, text: `+${ef.atk}/+${ef.hp}` });
        }
        for (let i = 0; i < (ef.draw || 0); i++) this.drawCard(side, false);
        break;
      }
      case 'enemy_hero_spell_dmg': {
        this.damageHero(opp.side, mul(ef.amount + sp), side, critLbl, false, spBleed);
        break;
      }
      case 'holy_nova': {
        const amt = mul(ef.dmg + sp);
        const hAmt = mul(ef.heal);
        for (const m of [...opp.board]) this.damageMinion(opp.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        this.healHero(side, hAmt);
        for (const m of p.board) this.healMinion(side, m, hAmt);
        break;
      }
      case 'dragonfire': {
        const amt = mul(ef.amount + sp);
        for (const s of ['player', 'enemy']) {
          for (const m of [...this.players[s].board]) {
            if (m.tribe !== 'dragon') this.damageMinion(s, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        break;
      }
      case 'entomb': {
        const idx = opp.board.findIndex(x => x.uid === target?.uid);
        if (idx >= 0) {
          const m = opp.board.splice(idx, 1)[0];
          if (p.hand.length < 10 && CARDS[m.id]) p.hand.push(this.makeCardInstance(m.id));
        }
        break;
      }
      case 'mind_control': {
        const idx = opp.board.findIndex(x => x.uid === target?.uid);
        if (idx >= 0 && p.board.length < 7) {
          const m = opp.board.splice(idx, 1)[0];
          m.summoningSick = true; m.attacksLeft = 0;
          p.board.push(m);
          this.emit({ type: 'banner', text: '정신 지배!', subtext: `[${m.name}]을(를) 아군으로 빼앗았습니다!` });
        }
        break;
      }
      case 'mortal_coil': {
        const amt = mul(ef.amount + sp);
        const m = opp.board.find(x => x.uid === target?.uid);
        if (m) {
          this.damageMinion(opp.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          if (m.hp <= 0) this.drawCard(side, false);
        }
        break;
      }
      case 'defile': {
        const amt = mul(ef.amount + sp);
        for (let loop = 0; loop < 10; loop++) {
          let died = false;
          for (const s of ['player', 'enemy']) {
            for (const m of [...this.players[s].board]) {
              this.damageMinion(s, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
              if (m.hp <= 0) died = true;
            }
          }
          this.resolveDeaths();
          if (!died) break;
        }
        break;
      }
      case 'hellfire': {
        const amt = mul(ef.amount + sp);
        const selfAmt = typeof ef.selfDmg === 'number' ? ef.selfDmg : amt;
        this.damageHero(side, selfAmt, side, selfAmt === amt ? critLbl : null);
        this.damageHero(opp.side, amt, side, critLbl, false, spBleed);
        for (const s of ['player', 'enemy']) {
          for (const m of [...this.players[s].board]) this.damageMinion(s, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        }
        break;
      }
      case 'destroy_and_heal': {
        const m = opp.board.find(x => x.uid === target?.uid);
        if (m) { m.hp = 0; this.emit({ type: 'damage', targetKind: 'minion', side: opp.side, uid: m.uid, amount: 99, label: '처치!' }); }
        this.healHero(side, ef.heal || 3);
        break;
      }
      case 'destroy_all_minions': {
        for (const s of ['player', 'enemy']) {
          for (const m of this.players[s].board) { if (!m.isLocation) m.hp = 0; }
        }
        this.emit({ type: 'banner', text: '뒤틀린 황천!', subtext: '전장의 모든 하수인이 공허로 빨려 들어갑니다!' });
        break;
      }
      case 'jade_idol': {
        this.summonJadeGolem(side);
        if (!this.isSearchSim) {
          p.deck.push(this.makeCardInstance('d_jade_idol'));
          p.deck = shuffle(p.deck);
        } else {
          p._deckLeft += 1;
        }
        break;
      }
      case 'ramp_mana': {
        const gain = ef.amount || 1;
        p.maxMana += gain;
        this.emit({ type: 'mana_gain', side, amount: gain });
        break;
      }
      case 'jade_ramp': {
        this.summonJadeGolem(side);
        p.maxMana += 1;
        this.emit({ type: 'mana_gain', side, amount: 1 });
        break;
      }
      case 'savage_roar': {
        const ba = mul(ef.atk);
        p.tempHeroAtk = (p.tempHeroAtk || 0) + ba;
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        for (const m of p.board) {
          m.atk += ba;
          m.tempAtkBuff = (m.tempAtkBuff || 0) + ba;
          this.emit({ type: 'buff', side, uid: m.uid, text: `${isCrit ? '💥' : ''}+${ba} 공` });
        }
        break;
      }
      case 'bloodlust': {
        const ba = mul(ef.atk);
        for (const m of p.board) {
          m.atk += ba;
          m.tempAtkBuff = (m.tempAtkBuff || 0) + ba;
          this.emit({ type: 'buff', side, uid: m.uid, text: `${isCrit ? '💥' : ''}+${ba} 공` });
        }
        break;
      }
      case 'swipe': {
        const mainAmt = mul((ef.main ?? ef.mainDmg ?? 4) + sp);
        const splashAmt = mul((ef.splash ?? ef.splashDmg ?? 1) + sp);
        if (target?.kind === 'hero') {
          this.damageHero(opp.side, mainAmt, side, critLbl, false, spBleed);
          for (const m of [...opp.board]) this.damageMinion(opp.side, m, splashAmt, side, false, critLbl, spBleed, false, spellOverkill, card);
        } else {
          this.damageHero(opp.side, splashAmt, side, critLbl, false, spBleed);
          for (const m of [...opp.board]) {
            this.damageMinion(opp.side, m, m.uid === target?.uid ? mainAmt : splashAmt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        break;
      }
      case 'ultimate_infestation': {
        const amt = mul((ef.amount || 5) + sp);
        const arm = mul(ef.armor || 5);
        const drw = mul(ef.draw || 5);
        if (target) {
          if (target.kind === 'hero') this.damageHero(target.side, amt, side, critLbl);
          else {
            const m = this.players[target.side].board.find(x => x.uid === target.uid);
            if (m) this.damageMinion(target.side, m, amt, side, false, critLbl);
          }
        }
        this.gainArmor(side, arm);
        this.summonToken(side, 'tok_ghoul_5');
        for (let i = 0; i < drw; i++) this.drawCard(side, false);
        break;
      }
      case 'damage_and_jade': {
        const amt = mul(ef.amount + sp);
        if (target) {
          if (target.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          else {
            const m = this.players[target.side].board.find(x => x.uid === target.uid);
            if (m) this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        this.summonJadeGolem(side);
        break;
      }
      case 'obliterate': {
        const m = opp.board.find(x => x.uid === target?.uid);
        if (m) {
          const dmgSelf = Math.max(0, m.hp);
          m.hp = 0;
          this.damageHero(side, dmgSelf, opp.side);
        }
        break;
      }
      case 'dmg_or_heal': {
        if (!target) break;
        if (target.side === side) {
          if (target.kind === 'hero') this.healHero(side, ef.amount);
          else {
            const m = p.board.find(x => x.uid === target.uid);
            if (m) this.healMinion(side, m, ef.amount);
          }
        } else {
          const amt = mul(ef.amount + sp);
          if (target.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          else {
            const m = opp.board.find(x => x.uid === target.uid);
            if (m) this.damageMinion(opp.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        break;
      }
      case 'summon_multiple': {
        for (let i = 0; i < (ef.count || 1); i++) this.summonToken(side, ef.tokenId);
        break;
      }
      case 'buff_hand_all': {
        for (const c of p.hand) {
          if (c.type === 'minion') {
            c.atk = (c.atk || 1) + (ef.atk || 0);
            c.hp = (c.hp || 1) + (ef.hp || 0);
          }
        }
        this.emit({ type: 'banner', text: '손패 강화!', subtext: `손의 모든 하수인 +${ef.atk}/+${ef.hp}!` });
        break;
      }
      case 'resurrect': {
        const gy = p.graveyard || [];
        const cnt = ef.count || 1;
        for (let i = 0; i < cnt && gy.length > 0 && p.board.length < 7; i++) {
          const rid = this.isSearchSim ? gy[gy.length - 1] : gy[Math.floor(Math.random() * gy.length)];
          if (CARDS[rid]) this.summonToken(side, rid);
        }
        break;
      }
      case 'steal_cards': {
        const oppPool = COLLECTIBLE_CARDS.filter(c => c.classId === opp.classId);
        const src = oppPool.length > 0 ? oppPool : COLLECTIBLE_CARDS;
        for (let i = 0; i < (ef.count || 1); i++) {
          if (this.isSearchSim) { p._virtualDraws += 1; continue; }
          if (p.hand.length < 10) {
            const pick = src[Math.floor(Math.random() * src.length)];
            p.hand.push(this.makeCardInstance(pick.id, Math.max(0, pick.cost - (ef.costReduce || 0))));
          }
        }
        break;
      }
      case 'destroy_random_enemy': {
        if (opp.board.length > 0) {
          const t = this.isSearchSim
            ? [...opp.board].sort((a, b) => this.scoreMinionThreat(b) - this.scoreMinionThreat(a))[Math.floor(opp.board.length / 2)]
            : opp.board[Math.floor(Math.random() * opp.board.length)];
          t.hp = 0;
          this.emit({ type: 'damage', targetKind: 'minion', side: opp.side, uid: t.uid, amount: 99, label: '처치!' });
        }
        if (ef.armor) this.gainArmor(side, mul(ef.armor));
        break;
      }
      case 'buff_all_allies': {
        for (const m of p.board) {
          m.atk += ef.atk || 0;
          m.hp += ef.hp || 0;
          m.maxHp += ef.hp || 0;
          if (ef.shield) m.divineShield = true;
          if (ef.taunt) m.taunt = true;
          this.emit({ type: 'buff', side, uid: m.uid, text: `+${ef.atk || 0}/+${ef.hp || 0}` });
        }
        break;
      }
      case 'freeze_and_draw': {
        for (const m of opp.board) { m.frozen = true; m.attacksLeft = 0; }
        for (let i = 0; i < (ef.draw || 1); i++) this.drawCard(side, false);
        break;
      }
      case 'shuffle_bombs': {
        const cnt = ef.count || 1;
        if (this.isSearchSim) {
          this.damageHero(opp.side, cnt * 3, side);
        } else {
          for (let i = 0; i < cnt; i++) {
            const b = this.makeCardInstance('tok_bomb');
            if (b) opp.deck.push(b);
          }
          opp.deck = shuffle(opp.deck);
          this.emit({ type: 'banner', text: `폭탄 ${cnt}개 매설!`, subtext: '상대가 뽑으면 폭발해 5 피해를 입힙니다!' });
        }
        break;
      }
      case 'evolve_allies': {
        for (let i = 0; i < p.board.length; i++) {
          const old = p.board[i];
          const nextCost = Math.min(10, (old.cost || 1) + (ef.step || 1));
          const cand = COLLECTIBLE_CARDS.filter(c => c.type === 'minion' && c.cost === nextCost);
          if (cand.length > 0) {
            const pick = this.isSearchSim ? cand[0] : cand[Math.floor(Math.random() * cand.length)];
            const ci = this.makeCardInstance(pick.id);
            p.board[i] = this.makeMinionInstance(ci, side);
          }
        }
        this.emit({ type: 'banner', text: '진화!', subtext: '모든 아군 하수인이 +1코스트 상위 하수인으로 진화했습니다!' });
        break;
      }
      case 'heal_and_armor': {
        if (ef.heal) this.healHero(side, mul(ef.heal));
        if (ef.armor) this.gainArmor(side, mul(ef.armor));
        break;
      }
      case 'damage_all_minions': {
        const amt = mul(ef.amount + sp);
        for (const s of ['player', 'enemy']) {
          for (const m of [...this.players[s].board]) this.damageMinion(s, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        }
        break;
      }
      case 'aoe_lifesteal': {
        const amt = mul(ef.amount + sp);
        let healed = 0;
        for (const m of [...opp.board]) healed += this.damageMinion(opp.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        if (healed > 0) this.healHero(side, healed);
        break;
      }
      case 'copy_friendly_minion': {
        const m = p.board.find(x => x.uid === target?.uid);
        if (m && p.board.length < 7) {
          const copy = { ...m, uid: nextUid('m'), summoningSick: !m.charge, attacksLeft: m.charge ? 1 : 0 };
          p.board.push(copy);
          this.emit({ type: 'summon', side, minion: copy });
        }
        break;
      }
      case 'double_minion_hp': {
        const m = p.board.find(x => x.uid === target?.uid);
        if (m) {
          m.maxHp += m.hp;
          m.hp *= 2;
          this.emit({ type: 'buff', side, uid: m.uid, text: `체력 2배 (${m.hp})!` });
        }
        break;
      }
      case 'inner_fire': {
        const m = p.board.find(x => x.uid === target?.uid);
        if (m) {
          m.atk = m.hp;
          this.emit({ type: 'buff', side, uid: m.uid, text: `공격력 = ${m.atk}!` });
        }
        break;
      }
      case 'damage_and_armor': {
        const amt = mul(ef.amount + sp);
        const arm = mul(ef.armor || 0);
        if (target) {
          if (target.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          else {
            const m = this.players[target.side].board.find(x => x.uid === target.uid);
            if (m) this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        this.gainArmor(side, arm);
        break;
      }
      case 'damage_and_draw': {
        const amt = mul(ef.amount + sp);
        if (target) {
          if (target.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
          else {
            const m = this.players[target.side].board.find(x => x.uid === target.uid);
            if (m) this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
          }
        }
        for (let i = 0; i < mul(ef.draw || 1); i++) this.drawCard(side, false);
        break;
      }
      case 'piercing_enemy_hero': {
        const amt = mul(ef.amount);
        this.emit({ type: 'banner', text: `⚡ ${card.name} 발동!!`, subtext: `적 영웅에게 방어 관통 피해 ${amt}!!` });
        this.damageHero(opp.side, amt, side, isCrit ? '💥 치명타' : '방어관통', true);
        break;
      }
      case 'equip_weapon_and_armor': {
        const armorAmt = mul(ef.armor || 0);
        const wAtk = mul(ef.atk || 10);
        if (armorAmt > 0) {
          this.gainArmor(side, armorAmt);
        }
        p.weapon = {
          id: card.id,
          name: ef.name || card.name,
          atk: wAtk,
          dur: ef.dur || 2,
          art: card.art,
          onAttackHeal: ef.onAttackHeal || 0,
          critical: !!ef.critical || hasCrit
        };
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        this.emit({
          type: 'banner',
          text: `${isCrit ? '💥 ' : '⚔ '}${p.weapon.name} 현현!`,
          subtext: `${p.heroName}에게 공격력 ${p.weapon.atk} (${p.weapon.dur}회) & 방어도 +${armorAmt}!`
        });
        this.addHistory(`⚔️ ${p.heroName}: [${p.weapon.name}] 장착 (${p.weapon.atk}/${p.weapon.dur}) + 방어도 +${armorAmt}!`, side);
        break;
      }
      case 'human_sacrifice': {
        const m = p.board.find(x => x.uid === target?.uid);
        if (!m) break;
        const sacHp = Math.max(0, m.hp);
        const sacName = m.name;
        m.hp = 0;
        this.emit({ type: 'damage', targetKind: 'minion', side, uid: m.uid, amount: sacHp, label: '제물 바침' });
        this.resolveDeaths();

        const turns = ef.turns || 5;
        if (this.voidField) {
          this.voidField.absorbedHp += sacHp;
          this.voidField.turnsLeft = Math.max(this.voidField.turnsLeft, turns);
          this.emit({
            type: 'banner',
            text: '🌌 공허 증폭!!',
            subtext: `제물 [${sacName}](+${sacHp} HP) 추가 흡수 · 누적 공격력 ${this.voidField.absorbedHp} · 남은 ${this.voidField.turnsLeft}턴`
          });
        } else {
          this.voidField = {
            turnsLeft: turns,
            totalTurns: turns,
            absorbedHp: sacHp,
            casterSide: side
          };
          this.emit({
            type: 'banner',
            text: '🌌 인신 공양 — 공허 개방!',
            subtext: `제물 [${sacName}](HP ${sacHp}) 흡수 · ${turns}턴간 모든 하수인의 체력을 1씩 흡수합니다!`
          });
        }
        this.addHistory(`🌌 ${p.heroName}: [${sacName}](HP ${sacHp}) 제물 → 공허 개방 (누적 ${this.voidField.absorbedHp}, ${this.voidField.turnsLeft}턴)`, side);
        break;
      }
      case 'summon_random_cost': {
        const cand = COLLECTIBLE_CARDS.filter(c => c.type === 'minion' && c.cost === (ef.cost || 3));
        for (let i = 0; i < (ef.count || 1) && cand.length > 0 && p.board.length < 7; i++) {
          const pick = this.isSearchSim ? cand[0] : cand[Math.floor(Math.random() * cand.length)];
          this.summonToken(side, pick.id);
        }
        break;
      }
      case 'start_quest': {
        p.activeQuest = {
          id: card.id,
          name: card.name,
          trigger: ef.trigger,
          progress: 0,
          goal: ef.goal || 4,
          rewardId: ef.rewardId,
          label: ef.label || '달성'
        };
        this.emit({ type: 'banner', text: `📜 퀘스트 개시: ${card.name}`, subtext: `${ef.label} 0 / ${ef.goal}` });
        break;
      }
      case 'dk_heart_strike': {
        const m = opp.board.find(x => x.uid === target?.uid);
        if (m) {
          this.damageMinion(opp.side, m, mul(ef.amount + sp), side, false, critLbl, spBleed, false, spellOverkill, card);
          if (m.hp <= 0) this.gainCorpses(side, 1);
        }
        break;
      }
      case 'dk_plague_strike': {
        const m = opp.board.find(x => x.uid === target?.uid);
        if (m) this.damageMinion(opp.side, m, mul(ef.amount + sp), side, false, critLbl, spBleed, false, spellOverkill, card);
        this.summonToken(side, 'tok_dk_risen_knight');
        break;
      }
      case 'corpse_aoe': {
        const boosted = this.spendCorpses(side, ef.corpseCost || 3);
        const amt = mul((boosted ? (ef.bonusAmount || 4) : (ef.amount || 2)) + sp);
        for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, amt, side, false, critLbl, spBleed, false, spellOverkill, card); }
        break;
      }
      case 'dk_death_strike': {
        const m = opp.board.find(x => x.uid === target?.uid);
        if (m) this.damageMinion(opp.side, m, mul(ef.amount + sp), side, false, critLbl, spBleed, false, spellOverkill, card);
        this.healHero(side, mul(ef.heal || 4));
        break;
      }
      case 'dk_frostwyrm_fury': {
        this.damageHero(opp.side, mul(ef.amount + sp), side, critLbl, false, spBleed);
        for (const em of opp.board) { if (!em.isLocation) { em.frozen = true; em.attacksLeft = 0; } }
        this.summonToken(side, 'tok_ghoul_5');
        break;
      }
      case 'corpse_armor_draw': {
        const boosted = this.spendCorpses(side, ef.corpseCost || 2);
        this.gainArmor(side, mul(boosted ? (ef.bonusArmor || 10) : (ef.armor || 6)));
        for (let i = 0; i < mul(ef.draw || 1); i++) this.drawCard(side, false);
        break;
      }
      case 'buff_shield': {
        const m = p.board.find(x => x.uid === target?.uid);
        if (m) { m.atk += mul(ef.atk || 2); m.hp += mul(ef.hp || 2); m.maxHp += mul(ef.hp || 2); m.divineShield = true; this.emit({ type: 'buff', side, uid: m.uid, text: `+${ef.atk}/+${ef.hp} ✨` }); }
        break;
      }
      case 'damage_and_face': {
        const amt = mul((ef.amount || 3) + sp);
        if (target?.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
        else if (target) {
          const m = this.players[target.side]?.board.find(x => x.uid === target.uid);
          if (m) this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        }
        this.damageHero(opp.side, mul((ef.face || 2) + sp), side, critLbl, false, spBleed);
        break;
      }
      case 'aoe_and_summon': {
        const amt = mul((ef.amount || 4) + sp);
        for (const em of [...opp.board]) { if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, amt, side, false, critLbl, spBleed, false, spellOverkill, card); }
        this.summonToken(side, ef.tokenId || 'tok_fel_demon');
        break;
      }
      case 'ramp_and_armor': {
        const gain = ef.mana || 1;
        p.maxMana += gain;
        this.emit({ type: 'mana_gain', side, amount: gain });
        this.gainArmor(side, mul(ef.armor || 3));
        break;
      }
      case 'damage_and_aoe': {
        const amt = mul((ef.amount || 3) + sp);
        if (target?.kind === 'hero') this.damageHero(target.side, amt, side, critLbl, false, spBleed);
        else if (target) {
          const m = this.players[target.side]?.board.find(x => x.uid === target.uid);
          if (m) this.damageMinion(target.side, m, amt, side, false, critLbl, spBleed, false, spellOverkill, card);
        }
        const aoe = mul((ef.aoe || 1) + sp);
        for (const em of [...opp.board]) { if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, aoe, side, false, critLbl, spBleed, false, spellOverkill, card); }
        break;
      }
      case 'excavate': {
        if (ef.armor) this.gainArmor(side, mul(ef.armor));
        this.excavate(side);
        break;
      }
      case 'draw_discount': {
        const amt = mul(ef.amount || 2);
        const disc = ef.discount || 1;
        for (let i = 0; i < amt; i++) {
          const drawn = this.drawCard(side, false);
          if (drawn) drawn.cost = Math.max(0, drawn.cost - disc);
        }
        break;
      }
      case 'piercing_and_armor': {
        const amt = mul((ef.amount || 8) + sp);
        const arm = mul(ef.armor || 8);
        this.damageHero(opp.side, amt, side, isCrit ? '💥 치명타' : '방어관통', true, spBleed);
        this.gainArmor(side, arm);
        break;
      }
      case 'build_starship': {
        this.addPieceToStarship(side, {
          name: ef.name || card?.name || '우주선 부품',
          atk: mul(ef.atk ?? 2),
          hp: mul(ef.hp ?? 2),
          keywords: ef.keywords || [],
          bleed: ef.bleed || 0,
          spellDamage: ef.spellDamage || 0,
          starshipBonus: ef.starshipBonus || null,
          art: ef.art || card?.art || './assets/art/hs_exodar.jpg'
        });
        if (ef.draw) { for (let i = 0; i < mul(ef.draw); i++) this.drawCard(side, false); }
        if (ef.armor) this.gainArmor(side, mul(ef.armor));
        if (ef.heal > 0) this.healHero(side, mul(ef.heal));
        break;
      }
      case 'discount_starship': {
        const disc = ef.amount || 2;
        p.starshipDiscount = (p.starshipDiscount || 0) + disc;
        this.emit({ type: 'buff', side, uid: null, text: `🚀 우주선 비용 -${disc}!` });
        if (ef.draw) { for (let i = 0; i < mul(ef.draw); i++) this.drawCard(side, false); }
        if (ef.armor) this.gainArmor(side, mul(ef.armor));
        break;
      }
      case 'launch_starship_now': {
        if (p.starship?.pieces?.length > 0 && p.board.length < 7) {
          this._launchStarship(side, true, true);
        }
        break;
      }
    }
  }

  resolveBattlecry(side, minion, bc, sourceCrit = false, sourceName = null, target = null) {
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    const hasCrit = !!(minion?.critical || sourceCrit);
    const critEligible = ['draw', 'heal_hero', 'drain_hero', 'random_enemy_dmg_draw', 'vancleef_combo', 'gain_armor', 'armor_and_summon', 'buff_tribe', 'buff_random_beast', 'heal_and_draw', 'buff_all_allies', 'random_enemy_dmg', 'damage_enemy_hero', 'damage_all_minions', 'damage_enemies_aoe', 'buff_hand_all', 'heal_all_allies', 'buff_all_and_heal', 'aoe_and_draw', 'target_dmg', 'target_buff', 'target_heal', 'target_freeze'].includes(bc.type);
    const isCrit = critEligible && this.rollCritical(hasCrit, side);
    const mul = (n) => this.critScale(n, isCrit);
    const critLbl = isCrit ? '💥 치명타' : null;
    const rawBcBleed = minion?.bleed || 0;
    const tBleedBc = (side === 'player' && this.playerTalents?.bleedBonus) ? this.playerTalents.bleedBonus : 0;
    const bcBleed = rawBcBleed > 0 ? mul(rawBcBleed + (this.hasRelic(side, 'rel_hemorrhage') ? 2 : 0) + tBleedBc) : 0;
    const resolveLiveTarget = (tgt) => {
      if (!tgt) return null;
      if (tgt.kind === 'hero') {
        const hpObj = this.players[tgt.side];
        return (hpObj && hpObj.hp > 0) ? { kind: 'hero', side: tgt.side, player: hpObj } : null;
      }
      if (tgt.kind === 'minion') {
        const tm = this.players[tgt.side]?.board.find(x => x.uid === tgt.uid && !x.isLocation && x.hp > 0);
        return tm ? { kind: 'minion', side: tgt.side, minion: tm } : null;
      }
      return null;
    };
    if (isCrit) {
      const nm = minion?.name || sourceName || '전투의 함성';
      this.emit({ type: 'crit_cast', side, cardName: nm });
      this.addHistory(`💥 치명타 발동! [${nm}] 함성 효과 1.5배!`, side);
    }
    switch (bc.type) {
      case 'draw':
        for (let i = 0; i < mul(bc.amount); i++) this.drawCard(side, false);
        if (bc.armor) this.gainArmor(side, mul(bc.armor));
        break;
      case 'add_card':
        if (p.hand.length < 10) p.hand.push(this.makeCardInstance(bc.cardId));
        break;
      case 'heal_hero':
        this.healHero(side, mul(bc.amount));
        break;
      case 'drain_hero': {
        const amt = mul(bc.amount);
        this.damageHero(opp.side, amt, side, critLbl);
        this.healHero(side, amt);
        break;
      }
      case 'humility_random':
        if (opp.board.length > 0) {
          const t = this.isSearchSim
            ? [...opp.board].sort((a, b) => b.atk - a.atk)[Math.floor(opp.board.length / 2)]
            : opp.board[Math.floor(Math.random() * opp.board.length)];
          t.atk = 1;
          this.emit({ type: 'buff', side: opp.side, uid: t.uid, text: '공격력 → 1' });
        }
        break;
      case 'destroy_enemy_weapon':
        if (opp.weapon) {
          opp.weapon = null;
          opp.heroAttacksLeft = 0;
          this.emit({ type: 'banner', text: '무기 파괴!', subtext: '상대방의 무기가 산성액에 녹아내렸습니다!' });
        }
        if (bc.armor) this.gainArmor(side, mul(bc.armor));
        break;
      case 'silence_random':
        if (opp.board.some(x => !x.isLocation)) {
          const oppMins = opp.board.filter(x => !x.isLocation);
          const t = oppMins.find(x => x.taunt || x.divineShield || x.deathrattle || x.reflect || x.reborn || x.spellburst) || oppMins[0];
          this.silenceMinion(opp.side, t);
        }
        break;
      case 'summon_multiple':
        for (let i = 0; i < bc.count; i++) this.summonToken(side, bc.tokenId);
        break;
      case 'summon_for_enemy':
        for (let i = 0; i < bc.count; i++) this.summonToken(opp.side, bc.tokenId);
        break;
      case 'random_enemy_dmg_draw': {
        const amt = mul(bc.amount);
        if (this.isSearchSim) {
          this.damageHero(opp.side, amt, side, null, false, bcBleed);
          for (let i = 0; i < mul(bc.draw); i++) this.drawCard(side, false);
          break;
        }
        const pool = [{ kind: 'hero' }, ...opp.board.map(m => ({ kind: 'minion', m }))];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        if (pick.kind === 'hero') this.damageHero(opp.side, amt, side, critLbl, false, bcBleed);
        else this.damageMinion(opp.side, pick.m, amt, side, false, critLbl, bcBleed);
        for (let i = 0; i < mul(bc.draw); i++) this.drawCard(side, false);
        break;
      }
      case 'vancleef_combo': {
        const bonus = mul(Math.max(1, p.cardsPlayedThisTurn - 1) * 2);
        minion.atk += bonus;
        minion.hp += bonus;
        minion.maxHp += bonus;
        this.summonToken(side, 'tok_shadow');
        this.emit({ type: 'buff', side, uid: minion.uid, text: `${isCrit ? '💥' : ''}연계 +${bonus}/+${bonus}` });
        break;
      }
      case 'discover':
        this.startDiscover(side, bc.pool, bc.costReduce || 0);
        break;
      case 'tarim_33':
        for (const s of ['player', 'enemy']) {
          for (const m of this.players[s].board) {
            if (minion && m.uid === minion.uid) continue;
            m.atk = 3; m.hp = 3; m.maxHp = 3;
          }
        }
        this.emit({ type: 'banner', text: '태양지기 타림!', subtext: '다른 모든 하수인이 3/3이 되었습니다!' });
        break;
      case 'gain_armor': {
        this.gainArmor(side, mul(bc.amount));
        break;
      }
      case 'armor_and_summon':
        this.gainArmor(side, mul(bc.armor || 0));
        for (let i = 0; i < bc.count; i++) this.summonToken(side, bc.tokenId);
        break;
      case 'buff_tribe':
        for (const m of p.board) {
          if (minion && m.uid === minion.uid) continue;
          if (m.tribe === bc.tribe) {
            m.atk += bc.atk; m.hp += bc.hp; m.maxHp += bc.hp;
            this.emit({ type: 'buff', side, uid: m.uid, text: `+${bc.atk}/+${bc.hp}` });
          }
        }
        if (bc.armor) this.gainArmor(side, mul(bc.armor));
        break;
      case 'buff_random_beast': {
        const beasts = p.board.filter(m => m.tribe === 'beast' && (!minion || m.uid !== minion.uid));
        if (beasts.length > 0) {
          const t = beasts[0];
          t.atk += bc.atk; t.hp += bc.hp; t.maxHp += bc.hp;
          if (bc.taunt) t.taunt = true;
          this.emit({ type: 'buff', side, uid: t.uid, text: `+${bc.atk}/+${bc.hp} 도발` });
        }
        break;
      }
      case 'heal_and_draw':
        this.healHero(side, bc.heal || 0);
        for (let i = 0; i < (bc.draw || 0); i++) this.drawCard(side, false);
        break;
      case 'dmg_own_hero':
        this.damageHero(side, bc.amount, side);
        break;
      case 'discard_random':
        for (let i = 0; i < (bc.count || 1) && p.hand.length > 0; i++) {
          const ri = this.isSearchSim ? 0 : Math.floor(Math.random() * p.hand.length);
          p.hand.splice(ri, 1);
        }
        break;
      case 'jaraxxus_pack':
        p.armor += 5;
        p.weapon = { id: 'wl_jaraxxus', name: '피의 격노', atk: 3, dur: 5, art: './assets/art/card_axe.jpg', onAttackHeal: 0 };
        if (!p.heroFrozen && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      case 'summon_jade':
        this.summonJadeGolem(side);
        break;
      case 'buff_all_allies': {
        const ba = mul(bc.atk);
        const bh = mul(bc.hp);
        for (const m of p.board) {
          if (minion && m.uid === minion.uid) continue;
          m.atk += ba; m.hp += bh; m.maxHp += bh;
          this.emit({ type: 'buff', side, uid: m.uid, text: `${isCrit ? '💥' : ''}+${ba}/+${bh}` });
        }
        if (bc.armor) this.gainArmor(side, mul(bc.armor));
        break;
      }
      case 'random_enemy_dmg': {
        const amt = mul(bc.amount);
        if (this.isSearchSim) {
          this.damageHero(opp.side, amt, side);
        } else {
          const pool = [{ kind: 'hero' }, ...opp.board.map(m => ({ kind: 'minion', m }))];
          const pick = pool[Math.floor(Math.random() * pool.length)];
          if (pick.kind === 'hero') this.damageHero(opp.side, amt, side, critLbl);
          else this.damageMinion(opp.side, pick.m, amt, side, false, critLbl);
        }
        break;
      }
      case 'summon_murloc_scout': {
        if (p.board.length < 7) {
          const ci = this.makeCardInstance('n_murloc_tidecaller');
          if (ci) {
            ci.name = '멀록 정찰병'; ci.atk = 1; ci.hp = 1; ci.onMurlocSummonAtk = 0;
            const sm = this.makeMinionInstance(ci, side);
            sm.onMurlocSummonAtk = 0; sm.tribe = 'murloc';
            p.board.push(sm);
            this.emit({ type: 'summon', side, minion: sm });
            this.onMinionSummoned(side, sm);
          }
        }
        break;
      }
      case 'murk_eye_buff': {
        const others = [...p.board, ...opp.board].filter(m => m.tribe === 'murloc' && (!minion || m.uid !== minion.uid)).length;
        if (minion && others > 0) {
          minion.atk += others;
          this.emit({ type: 'buff', side, uid: minion.uid, text: `+${others} 공격력!` });
        }
        break;
      }
      case 'buff_cthun':
        p.cthunBonus = (p.cthunBonus || 0) + bc.amount;
        this.emit({ type: 'buff', side, uid: minion?.uid, text: `크툰 +${bc.amount}/+${bc.amount}` });
        break;
      case 'cthun_disciple': {
        p.cthunBonus = (p.cthunBonus || 0) + bc.buff;
        const pool = [{ kind: 'hero' }, ...opp.board.map(m => ({ kind: 'minion', m }))];
        const pick = this.isSearchSim ? pool[0] : pool[Math.floor(Math.random() * pool.length)];
        if (pick.kind === 'hero') this.damageHero(opp.side, bc.dmg, side);
        else this.damageMinion(opp.side, pick.m, bc.dmg, side, false);
        break;
      }
      case 'highlander_wish':
        if (this.isHighlanderActive(side)) {
          this.startDiscover(side, 'legendary', 2);
        }
        break;
      case 'loatheb_lock':
        opp.enemySpellTax = (opp.enemySpellTax || 0) + 5;
        this.emit({ type: 'banner', text: '로데브 발동!', subtext: '다음 턴 상대 주문 비용 +5!' });
        break;
      case 'highlander_full_heal':
        if (this.isHighlanderActive(side)) {
          this.healHero(side, p.maxHp);
          this.emit({ type: 'banner', text: '리노 잭슨!', subtext: '부자가 될 거야! 생명력 완전 회복!' });
        }
        break;
      case 'highlander_dragons':
        if (this.isHighlanderActive(side)) {
          const drags = COLLECTIBLE_CARDS.filter(c => c.tribe === 'dragon' && c.rarity === 'legendary');
          for (let i = 0; i < 2 && p.hand.length < 10 && drags.length > 0; i++) {
            const pick = drags[Math.floor(Math.random() * drags.length)];
            p.hand.push(this.makeCardInstance(pick.id, 0));
          }
          this.emit({ type: 'banner', text: '용의 여왕 알렉스트라자!', subtext: '0코스트 전설 용 2장 추가!' });
        }
        break;
      case 'deathwing':
        for (const s of ['player', 'enemy']) {
          for (const m of this.players[s].board) {
            if (!minion || m.uid !== minion.uid) m.hp = 0;
          }
        }
        p.hand = [];
        this.emit({ type: 'banner', text: '데스윙 강림!', subtext: '내가 곧 힘의 화신이다!' });
        break;
      case 'cthun_blast': {
        const shots = minion ? minion.atk : 6;
        if (this.isSearchSim) {
          this.damageHero(opp.side, Math.ceil(shots * 0.6), side);
        } else {
          for (let i = 0; i < shots; i++) {
            const alive = opp.board.filter(m => m.hp > 0);
            const pool = [{ kind: 'hero' }, ...alive.map(m => ({ kind: 'minion', m }))];
            const pick = pool[Math.floor(Math.random() * pool.length)];
            if (pick.kind === 'hero') this.damageHero(opp.side, 1, side);
            else this.damageMinion(opp.side, pick.m, 1, side, false);
          }
        }
        this.emit({ type: 'banner', text: `크툰 (${shots}회 포격)!`, subtext: '내 꿈이 끝나고 너의 악몽이 시작된다!' });
        break;
      }
      case 'yogg_storm': {
        const casts = Math.min(12, p.spellsCastTotal || 0);
        if (this.isSearchSim) {
          p._virtualDraws += casts * 0.4;
          break;
        }
        for (let i = 0; i < casts; i++) {
          const r = Math.random();
          if (r < 0.35) {
            const pool = [{ kind: 'hero', side: opp.side }, ...opp.board.filter(m => m.hp > 0).map(m => ({ kind: 'minion', side: opp.side, m }))];
            const pick = pool[Math.floor(Math.random() * pool.length)];
            if (pick.kind === 'hero') this.damageHero(opp.side, 3, side);
            else this.damageMinion(opp.side, pick.m, 3, side, false);
          } else if (r < 0.6) {
            this.drawCard(side, false);
          } else if (r < 0.8) {
            this.healHero(side, 4);
            p.armor += 2;
          } else {
            this.summonToken(side, 'tok_whelp');
          }
        }
        this.emit({ type: 'banner', text: `요그사론 (${casts}주문 혼돈)!`, subtext: '희망의 끝에 굴복하라!' });
        break;
      }
      case 'damage_enemy_hero':
        this.damageHero(opp.side, bc.amount, side);
        break;
      case 'damage_all_minions':
        for (const s of ['player', 'enemy']) {
          for (const m of [...this.players[s].board]) {
            if (!minion || m.uid !== minion.uid) this.damageMinion(s, m, bc.amount, side, false);
          }
        }
        break;
      case 'damage_enemies_aoe':
        for (const m of [...opp.board]) this.damageMinion(opp.side, m, bc.amount, side, false);
        if (bc.armor) this.gainArmor(side, mul(bc.armor));
        break;
      case 'freeze_random_enemy':
        if (opp.board.length > 0) {
          const t = opp.board[0];
          t.frozen = true; t.attacksLeft = 0;
          this.emit({ type: 'buff', side: opp.side, uid: t.uid, text: '빙결!' });
        }
        break;
      case 'destroy_random_enemy':
        if (opp.board.length > 0) {
          const t = this.isSearchSim
            ? [...opp.board].sort((a, b) => this.scoreMinionThreat(b) - this.scoreMinionThreat(a))[Math.floor(opp.board.length / 2)]
            : opp.board[Math.floor(Math.random() * opp.board.length)];
          t.hp = 0;
          this.emit({ type: 'damage', targetKind: 'minion', side: opp.side, uid: t.uid, amount: 99, label: '처치!' });
        }
        break;
      case 'steal_random_enemy':
        if (opp.board.length > 0 && p.board.length < 7 && (!bc.minOpp || opp.board.length >= bc.minOpp)) {
          const ri = this.isSearchSim ? 0 : Math.floor(Math.random() * opp.board.length);
          const stolen = opp.board.splice(ri, 1)[0];
          stolen.summoningSick = true; stolen.attacksLeft = 0;
          p.board.push(stolen);
          this.emit({ type: 'banner', text: '하수인 강탈!', subtext: `[${stolen.name}]을(를) 아군으로 빼앗았습니다!` });
        }
        break;
      case 'buff_hand_all':
        for (const c of p.hand) {
          if (c.type === 'minion') {
            c.atk = (c.atk || 1) + (bc.atk || 0);
            c.hp = (c.hp || 1) + (bc.hp || 0);
          }
        }
        this.emit({ type: 'buff', side, uid: minion?.uid, text: `손패 +${bc.atk}/+${bc.hp}` });
        break;
      case 'copy_enemy_card': {
        const oppPool = COLLECTIBLE_CARDS.filter(c => c.classId === opp.classId);
        const src = oppPool.length > 0 ? oppPool : COLLECTIBLE_CARDS;
        for (let i = 0; i < (bc.count || 1); i++) {
          if (this.isSearchSim) { p._virtualDraws += 1; continue; }
          if (p.hand.length < 10) p.hand.push(this.makeCardInstance(src[Math.floor(Math.random() * src.length)].id));
        }
        break;
      }
      case 'summon_self_copy':
        if (minion && p.board.length < 7) {
          const copy = { ...minion, uid: nextUid('m'), summoningSick: !minion.charge, attacksLeft: minion.charge ? 1 : 0 };
          p.board.push(copy);
          this.emit({ type: 'summon', side, minion: copy });
        }
        break;
      case 'heal_all_allies':
        this.healHero(side, mul(bc.amount));
        for (const ally of p.board) this.healMinion(side, ally, mul(bc.amount));
        break;
      case 'resurrect_random': {
        const gy = p.graveyard || [];
        for (let i = 0; i < (bc.count || 1) && gy.length > 0 && p.board.length < 7; i++) {
          const rid = this.isSearchSim ? gy[gy.length - 1] : gy[Math.floor(Math.random() * gy.length)];
          if (CARDS[rid]) this.summonToken(side, rid);
        }
        break;
      }
      case 'nzoth_resurrect': {
        const drGy = (p.graveyard || []).filter(id => CARDS[id]?.deathrattle);
        for (let i = 0; i < Math.min(4, drGy.length) && p.board.length < 7; i++) {
          this.summonToken(side, drGy[drGy.length - 1 - i]);
        }
        if (drGy.length > 0) this.emit({ type: 'banner', text: '느조스 강림!', subtext: '죽음의 메아리 하수인들이 모두 부활합니다!' });
        break;
      }
      case 'equip_weapon':
        p.weapon = {
          id: minion?.id || 'bc_weapon',
          name: bc.name || '강철 검',
          atk: bc.atk || 2,
          dur: bc.dur || 2,
          art: bc.art || minion?.art || './assets/art/card_axe.jpg',
          onAttackHeal: bc.onAttackHeal || 0,
          critical: !!bc.critical,
          bleed: bc.bleed || 0
        };
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      case 'gain_mana_temp':
        p.mana = Math.min(Math.max(10, p.maxMana), p.mana + (bc.amount || 1));
        break;
      case 'grant_shield_allies':
        for (const m of p.board) m.divineShield = true;
        break;
      case 'set_enemy_hp_15':
        if (opp.hp > 15 && !opp.immuneThisTurn) {
          const prevHp = opp.hp;
          opp.hp = 15;
          this.emit({ type: 'banner', text: '생명의 어머니!', subtext: '적 영웅의 생명력을 15로 설정했습니다!' });
          this.addHistory(`🐉 [생명의 어머니 알렉스트라자] → ${opp.heroName} 생명력 ${prevHp} → 15 설정!`, side);
        } else if (opp.hp > 15 && opp.immuneThisTurn) {
          this.emit({ type: 'shield_pop', side: opp.side, uid: null });
          this.addHistory(`✨ ${opp.heroName} 면역 상태로 [생명의 어머니 알렉스트라자] 효과 무효!`, side);
        } else if (p.hp < 15) {
          p.hp = 15;
          this.emit({ type: 'banner', text: '생명의 어머니!', subtext: '내 영웅의 생명력을 15로 회복했습니다!' });
          this.addHistory(`🐉 [생명의 어머니 알렉스트라자] → ${p.heroName} 생명력 15 회복!`, side);
        }
        break;
      case 'shuffle_bombs':
        if (this.isSearchSim) this.damageHero(opp.side, (bc.count || 1) * 3, side);
        else {
          for (let i = 0; i < (bc.count || 1); i++) {
            const b = this.makeCardInstance('tok_bomb');
            if (b) opp.deck.push(b);
          }
          opp.deck = shuffle(opp.deck);
        }
        break;
      case 'discover_class':
        this.startDiscover(side, 'own_class', bc.costReduce || 0);
        break;
      case 'dk_mage_lich':
        p.allMinionsLifesteal = true;
        for (const m of p.board) m.lifesteal = true;
        this.summonToken(side, 'm_water_elem');
        break;
      case 'dk_paladin_blade':
        p.weapon = { id: 'dk_paladin', name: '칠흑의 룬검', atk: 5, dur: 3, art: './assets/art/dk_paladin.jpg', onAttackHeal: 5 };
        if (!p.heroFrozen && !p.heroAttackedThisTurn) p.heroAttacksLeft = 1;
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      case 'dk_warrior_axe':
        p.weapon = { id: 'dk_warrior', name: '어둠한 도끼', atk: 4, dur: 3, art: './assets/art/dk_warrior.jpg', onAttackHeal: 0, bleed: 2 };
        if (!p.heroFrozen && !p.heroAttackedThisTurn) p.heroAttacksLeft = 1;
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      case 'dk_rogue_veil':
        p.immuneThisTurn = true;
        for (const em of [...opp.board]) this.applyBleedMinion(opp.side, em, 2);
        break;
      case 'dk_priest_reap':
        for (const em of [...opp.board]) {
          if (em.atk >= 5) {
            em.hp = 0;
            this.emit({ type: 'damage', targetKind: 'minion', side: opp.side, uid: em.uid, amount: 99, label: '공허 숙청!' });
          }
        }
        break;
      case 'dk_shaman_evolve':
        for (let i = 0; i < p.board.length; i++) {
          const old = p.board[i];
          if (old.isLocation) continue;
          const nextCost = Math.min(10, (old.cost || 1) + 2);
          const cand = COLLECTIBLE_CARDS.filter(c => c.type === 'minion' && c.cost === nextCost);
          if (cand.length > 0) {
            const pick = this.isSearchSim ? cand[0] : cand[Math.floor(Math.random() * cand.length)];
            p.board[i] = this.makeMinionInstance(this.makeCardInstance(pick.id), side);
          }
        }
        break;
      case 'gain_corpses':
        this.gainCorpses(side, bc.amount || 1);
        break;
      case 'corpse_buff_self':
        if (minion && this.spendCorpses(side, bc.corpseCost || 2)) {
          minion.atk += bc.atk || 2; minion.hp += bc.hp || 2; minion.maxHp += bc.hp || 2;
          this.emit({ type: 'buff', side, uid: minion.uid, text: `💀 +${bc.atk || 2}/+${bc.hp || 2}` });
        }
        break;
      case 'corpse_summon_swarm': {
        const availSpace = Math.max(0, 7 - p.board.length);
        const spent = Math.min(bc.maxCorpses || 4, p.corpses || 0, availSpace);
        if (spent > 0) {
          p.corpses -= spent;
          for (let i = 0; i < spent; i++) this.summonToken(side, bc.tokenId || 'tok_dk_risen_knight');
        }
        break;
      }
      case 'corpse_marrowgar':
        if (this.spendCorpses(side, 3)) {
          for (let i = 0; i < 3 && p.board.length < 7; i++) this.summonToken(side, 'tok_dk_risen_knight');
          if (minion) { minion.atk += 2; minion.hp += 2; minion.maxHp += 2; }
        }
        break;
      case 'dk_soulstealer': {
        let destroyed = 0;
        for (const s of ['player', 'enemy']) {
          for (const m of this.players[s].board) {
            if (m.isLocation || (minion && m.uid === minion.uid)) continue;
            m.hp = 0;
            destroyed += 1;
          }
        }
        if (destroyed > 0) this.gainCorpses(side, destroyed);
        this.emit({ type: 'banner', text: '영혼 약탈자!', subtext: `모든 하수인을 파괴하고 💀 시체 +${destroyed} 획득!` });
        break;
      }
      case 'dk_arthas_awake':
        this.gainCorpses(side, 4);
        p.weapon = { id: 'dk_deathknight', name: '서리한', atk: 4, dur: 3, art: './assets/art/hero_dk_class.jpg', onAttackHeal: 4 };
        if (!p.heroFrozen && !p.heroAttackedThisTurn) p.heroAttacksLeft = 1;
        this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
        break;
      case 'add_cards_zero':
        for (let i = 0; i < (bc.count || 1) && p.hand.length < 10; i++) {
          const ci = this.makeCardInstance(bc.cardId, 0);
          if (ci) p.hand.push(ci);
        }
        break;
      case 'temp_hero_atk':
        p.tempHeroAtk = (p.tempHeroAtk || 0) + (bc.amount || 1);
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        break;
      case 'dh_quest_finish':
        p.tempHeroAtk = (p.tempHeroAtk || 0) + (bc.heroAtk || 4);
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        for (let i = 0; i < (bc.draw || 3); i++) this.drawCard(side, false);
        break;
      case 'dh_hero_awake':
        for (const em of [...opp.board]) { if (!em.isLocation) this.damageMinion(opp.side, em, 4, side, false); }
        this.summonToken(side, 'tok_fel_demon');
        break;
      case 'armor_and_aoe':
        this.gainArmor(side, mul(bc.armor || 10));
        for (const em of [...opp.board]) { if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, mul(bc.dmg || 3), side, false, critLbl, bcBleed, false); }
        break;
      case 'ramp_mana': {
        const gain = bc.amount || 1;
        p.maxMana += gain;
        this.emit({ type: 'mana_gain', side, amount: gain });
        break;
      }
      case 'dk_freeze_corpses':
        for (const em of opp.board) { if (!em.isLocation && !em.dormantTurns) { em.frozen = true; em.attacksLeft = 0; } }
        opp.heroFrozen = true;
        this.gainCorpses(side, bc.corpses || 4);
        break;
      case 'excavate':
        this.excavate(side);
        break;
      case 'buff_all_and_heal': {
        const ba = mul(bc.atk || 0);
        const bh = mul(bc.hp || 0);
        for (const m of p.board) {
          if (m.isLocation || (minion && m.uid === minion.uid)) continue;
          m.atk += ba; m.hp += bh; m.maxHp += bh;
          this.emit({ type: 'buff', side, uid: m.uid, text: `${isCrit ? '💥' : ''}+${ba}/+${bh}` });
        }
        if (bc.heal) this.healHero(side, mul(bc.heal));
        break;
      }
      case 'aoe_and_draw': {
        const dmg = mul(bc.dmg || 4);
        for (const em of [...opp.board]) {
          if (!em.isLocation && !em.dormantTurns) this.damageMinion(opp.side, em, dmg, side, false, critLbl, bcBleed, false);
        }
        for (let i = 0; i < mul(bc.draw || 2); i++) this.drawCard(side, false);
        break;
      }
      case 'target_dmg': {
        const lt = resolveLiveTarget(target);
        if (!lt) break;
        const amt = mul(bc.amount || 2);
        if (lt.kind === 'hero') this.damageHero(lt.side, amt, side, critLbl, false, bcBleed);
        else this.damageMinion(lt.side, lt.minion, amt, side, false, critLbl, bcBleed, false);
        break;
      }
      case 'target_buff': {
        const lt = resolveLiveTarget(target);
        if (!lt || lt.kind !== 'minion') break;
        const ba = mul(bc.atk || 0);
        const bh = mul(bc.hp || 0);
        const tm = lt.minion;
        tm.atk += ba; tm.hp += bh; tm.maxHp += bh;
        if (bc.shield) tm.divineShield = true;
        if (bc.taunt) tm.taunt = true;
        this.emit({ type: 'buff', side: lt.side, uid: tm.uid, text: `${isCrit ? '💥' : ''}+${ba}/+${bh}${bc.shield ? ' ✨' : ''}` });
        break;
      }
      case 'target_heal': {
        const lt = resolveLiveTarget(target);
        if (!lt) break;
        const amt = mul(bc.amount || 3);
        if (lt.kind === 'hero') this.healHero(lt.side, amt);
        else this.healMinion(lt.side, lt.minion, amt);
        break;
      }
      case 'target_silence': {
        const lt = resolveLiveTarget(target);
        if (!lt || lt.kind !== 'minion') break;
        this.silenceMinion(lt.side, lt.minion);
        break;
      }
      case 'target_freeze': {
        const lt = resolveLiveTarget(target);
        if (!lt) break;
        const amt = mul(bc.amount || 1);
        if (lt.kind === 'hero') {
          if (amt > 0) this.damageHero(lt.side, amt, side, critLbl, false, bcBleed);
          this.players[lt.side].heroFrozen = true;
        } else {
          if (amt > 0) this.damageMinion(lt.side, lt.minion, amt, side, false, critLbl, bcBleed, false);
          lt.minion.frozen = true;
          lt.minion.attacksLeft = 0;
        }
        break;
      }
      case 'build_starship':
        this.addPieceToStarship(side, {
          name: bc.name || minion?.name || sourceName || '우주선 부품',
          atk: mul(bc.atk ?? 2),
          hp: mul(bc.hp ?? 2),
          keywords: bc.keywords || [],
          bleed: bc.bleed || 0,
          spellDamage: bc.spellDamage || 0,
          starshipBonus: bc.starshipBonus || null,
          art: bc.art || minion?.art || './assets/art/hs_exodar.jpg'
        });
        if (bc.draw) { for (let i = 0; i < mul(bc.draw); i++) this.drawCard(side, false); }
        if (bc.armor) this.gainArmor(side, mul(bc.armor));
        if (bc.heal > 0) this.healHero(side, mul(bc.heal));
        break;
      case 'discount_starship': {
        const disc = bc.amount || 2;
        p.starshipDiscount = (p.starshipDiscount || 0) + disc;
        this.emit({ type: 'buff', side, uid: minion?.uid || null, text: `🚀 우주선 비용 -${disc}!` });
        if (bc.draw) { for (let i = 0; i < mul(bc.draw); i++) this.drawCard(side, false); }
        if (bc.armor) this.gainArmor(side, mul(bc.armor));
        break;
      }
      case 'launch_starship_now':
        if (p.starship?.pieces?.length > 0 && p.board.length < 7) {
          this._launchStarship(side, true, true);
        }
        break;
    }
  }

  resolveFrenzy(side, minion, frz) {
    if (!frz) return;
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    const oppMins = () => opp.board.filter(x => !x.isLocation && !x.dormantTurns && x.hp > 0);
    this.emit({ type: 'buff', side, uid: minion.uid, text: '🔥 광폭 발동!' });
    this.addHistory(`🔥 광폭 발동! [${minion.name}]`, side);
    switch (frz.type) {
      case 'armor_and_buff':
        this.gainArmor(side, frz.armor || 5);
        minion.atk += frz.atk || 2; minion.hp += frz.hp || 1; minion.maxHp += frz.hp || 1;
        break;
      case 'aoe_enemies':
        for (const em of [...oppMins()]) this.damageMinion(opp.side, em, frz.amount || 1, side, false);
        break;
      case 'draw_and_shield':
        for (let i = 0; i < (frz.draw || 2); i++) this.drawCard(side, false);
        if (frz.armor) this.gainArmor(side, frz.armor);
        minion.divineShield = true;
        break;
      case 'armor_and_shield':
        this.gainArmor(side, frz.armor || 4);
        minion.divineShield = true;
        break;
      case 'snipe_and_stealth': {
        const pool = [{ kind: 'hero' }, ...oppMins().map(x => ({ kind: 'minion', m: x }))];
        const pick = this.isSearchSim ? pool[pool.length - 1] : pool[Math.floor(Math.random() * pool.length)];
        if (pick.kind === 'hero') this.damageHero(opp.side, frz.dmg || 4, side);
        else this.damageMinion(opp.side, pick.m, frz.dmg || 4, side, false);
        minion.stealth = true;
        break;
      }
      case 'buff_allies_heal':
        for (const am of p.board) { if (!am.isLocation && !am.dormantTurns) { am.atk += frz.atk || 1; am.hp += frz.hp || 2; am.maxHp += frz.hp || 2; } }
        this.healHero(side, frz.heal || 3);
        break;
      case 'dk_corpse_summon':
        this.gainCorpses(side, frz.corpses || 3);
        this.summonToken(side, 'tok_dk_risen_knight');
        break;
      case 'aoe_freeze':
        for (const em of [...oppMins()]) { this.damageMinion(opp.side, em, frz.amount || 2, side, false); em.frozen = true; em.attacksLeft = 0; }
        break;
      case 'dh_atk_draw':
        p.tempHeroAtk = (p.tempHeroAtk || 0) + (frz.heroAtk || 3);
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        for (let i = 0; i < (frz.draw || 1); i++) this.drawCard(side, false);
        break;
      case 'heal_hero':
        this.healHero(side, frz.amount || 6);
        break;
      case 'aoe_and_armor':
        for (const em of [...oppMins()]) this.damageMinion(opp.side, em, frz.amount || 2, side, false);
        this.gainArmor(side, frz.armor || 6);
        break;
    }
  }

  resolveDormantAwaken(side, minion) {
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    const oppMins = () => opp.board.filter(x => !x.isLocation && !x.dormantTurns && x.hp > 0);
    this.emit({ type: 'banner', text: `🌑 휴면 각성: ${minion.name}!`, subtext: '잠에서 깨어나 각성 효과를 발동했습니다!' });
    this.addHistory(`🌑 휴면 각성! [${minion.name}] 전장 진입!`, side);
    const aw = minion.dormantAwaken;
    if (!aw) return;
    switch (aw.type) {
      case 'snipe': {
        const pool = [{ kind: 'hero' }, ...oppMins().map(x => ({ kind: 'minion', m: x }))];
        const pick = this.isSearchSim ? pool[pool.length - 1] : pool[Math.floor(Math.random() * pool.length)];
        if (pick.kind === 'hero') this.damageHero(opp.side, aw.dmg || 3, side);
        else this.damageMinion(opp.side, pick.m, aw.dmg || 3, side, false);
        break;
      }
      case 'hero_atk':
        p.tempHeroAtk = (p.tempHeroAtk || 0) + (aw.amount || 2);
        if (!p.heroFrozen && !p.heroAttackedThisTurn && p.heroAttacksLeft === 0) p.heroAttacksLeft = 1;
        break;
      case 'draw_shield':
        for (let i = 0; i < (aw.draw || 2); i++) this.drawCard(side, false);
        minion.divineShield = true;
        break;
      case 'aoe_enemies':
        for (const em of [...oppMins()]) this.damageMinion(opp.side, em, aw.amount || 2, side, false);
        break;
      case 'ramp_buff_all':
        p.maxMana += 1;
        this.emit({ type: 'mana_gain', side, amount: 1 });
        for (const am of p.board) { if (!am.isLocation && !am.dormantTurns) { am.atk += aw.atk || 2; am.hp += aw.hp || 2; am.maxHp += aw.hp || 2; } }
        break;
      case 'face_dmg':
        this.damageHero(opp.side, aw.dmg || 4, side);
        break;
      case 'freeze_corpses':
        for (const em of oppMins()) { em.frozen = true; em.attacksLeft = 0; }
        this.gainCorpses(side, aw.corpses || 3);
        break;
      case 'heal_hero':
        this.healHero(side, aw.amount || 6);
        break;
      case 'shield_allies':
        for (const am of p.board) { if (!am.isLocation && !am.dormantTurns) am.divineShield = true; }
        break;
    }
    this.resolveDeaths();
  }

  startDiscover(side, poolName, costReduce = 0) {
    if (this.isSearchSim) {
      this.players[side]._virtualDraws += 1.35;
      return;
    }
    let pool = COLLECTIBLE_CARDS;
    if (poolName === 'mage_spell') pool = COLLECTIBLE_CARDS.filter(c => c.classId === 'mage' && c.type === 'spell');
    else if (poolName === 'any_spell') pool = COLLECTIBLE_CARDS.filter(c => c.type === 'spell');
    else if (poolName === 'own_spell') {
      const clsId = this.players[side]?.classId;
      const sp = COLLECTIBLE_CARDS.filter(c => c.type === 'spell' && (c.classId === clsId || c.classId === 'neutral'));
      if (sp.length >= 3) pool = sp;
    }
    else if (poolName === 'legendary') pool = COLLECTIBLE_CARDS.filter(c => c.rarity === 'legendary');
    else if (poolName === 'own_class') {
      const clsId = this.players[side]?.classId;
      const cp = COLLECTIBLE_CARDS.filter(c => c.classId === clsId);
      if (cp.length >= 3) pool = cp;
    }

    const choices = shuffle(pool).slice(0, 3).map(def => this.makeCardInstance(def.id, Math.max(0, def.cost - costReduce)));
    if (side === 'enemy') {
      const pick = this.pickSmartDiscoverOption('enemy', choices, this.aiProfile);
      if (pick && this.players.enemy.hand.length < 10) this.players.enemy.hand.push(pick);
      return;
    }
    this.phase = 'discover';
    this.discoverState = { side, options: choices };
    this.emit({ type: 'discover_open', options: choices });
  }

  pickSmartDiscoverOption(side, choices, profile = null) {
    if (!choices || choices.length === 0) return null;
    const prof = profile || this.aiProfile;
    if (!prof?.smartTactics || choices.length === 1) return choices[0];
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    const meEffHp = p.hp + p.armor;
    const oppBoardCnt = opp.board.filter(m => !m.isLocation && !m.dormantTurns).length;
    return [...choices].sort((a, b) => {
      const score = (c) => {
        let s = c.cost <= p.mana ? 16 : (c.cost <= p.maxMana + 1 ? 8 : 2);
        if (c.rarity === 'mythic') s += 28;
        else if (c.def?.isTitan) s += 30;
        else if (c.type === 'hero') s += 26;
        else if (c.def?.colossalTokens) s += 22;
        else if (c.rarity === 'legendary') s += 16;
        else if (c.rarity === 'epic') s += 8;

        const ef = c.def?.effect;
        const bc = c.def?.battlecry;
        const kw = c.keywords || c.def?.keywords || [];
        if (oppBoardCnt >= 3 && (ef?.type?.startsWith('aoe') || ef?.type === 'brawl' || ef?.type === 'destroy_all' || bc?.type === 'aoe_enemies')) s += 24;
        if (meEffHp <= 16 && (kw.includes('taunt') || kw.includes('lifesteal') || ef?.type === 'heal_hero' || ef?.type === 'gain_armor' || ef?.type === 'armor_draw')) s += 18;
        if (p.maxMana <= 6 && this.isRampCard(c)) s += 20;
        if (ef?.type === 'draw' || ef?.type === 'draw_discount' || bc?.type === 'draw') s += 10;
        if (c.id === 'm_fireball' || c.id === 'm_flamestrike' || c.id === 'n_zilliax' || c.id === 'n_dr_boom' || c.id === 'n_ragnaros') s += 14;
        return s + (c.atk || 0) * 1.1 + (c.hp || 0) * 0.9;
      };
      return score(b) - score(a);
    })[0];
  }

  pickDiscoverCard(cardUid) {
    if (this.phase !== 'discover' || !this.discoverState) return [];
    const pick = this.discoverState.options.find(c => c.uid === cardUid) || this.discoverState.options[0];
    const p = this.players[this.discoverState.side];
    if (pick && p.hand.length < 10) {
      p.hand.push(pick);
      this.addHistory(`🔍 ${p.heroName}: [${pick.name}] 발견!`, p.side);
    }
    this.discoverState = null;
    this.phase = 'playing';
    return this.flushEvents();
  }

  summonToken(side, tokenId) {
    const p = this.players[side];
    if (p.board.length >= 7) {
      if (!this.isSearchSim) {
        const tokName = CARDS[tokenId]?.name || '하수인';
        this.emit({ type: 'board_full_summon', side, name: tokName });
      }
      return null;
    }
    const ci = this.makeCardInstance(tokenId);
    if (!ci) return null;
    const m = this.makeMinionInstance(ci, side);
    p.board.push(m);
    this.emit({ type: 'summon', side, minion: m });
    this.onMinionSummoned(side, m);
    return m;
  }

  // Minion or Weapon/TempAtk Hero Attack (with Secrets: Explosive Trap, Freezing Trap, Noble Sacrifice!)
  performAttack(attackerSide, attackerRef, target) {
    if (this.phase !== 'playing' || this.activeSide !== attackerSide) return [];
    const p = this.players[attackerSide];
    const opp = this.players[this.otherSide(attackerSide)];

    let attackerMinion = null;
    let isHeroAtk = attackerRef.kind === 'hero';
    const heroAtkTotal = (p.weapon ? p.weapon.atk : 0) + (p.tempHeroAtk || 0);

    if (isHeroAtk) {
      if (heroAtkTotal <= 0 || p.heroAttacksLeft <= 0 || p.heroFrozen) return [];
    } else {
      attackerMinion = p.board.find(m => m.uid === attackerRef.uid);
      if (!attackerMinion || attackerMinion.attacksLeft <= 0 || attackerMinion.frozen || attackerMinion.atk <= 0) return [];
    }

    const valid = this.getValidAttackTargets(attackerSide, !isHeroAtk && attackerMinion.rushTurnOnly);
    const isOk = valid.some(v => v.kind === target.kind && v.uid === target.uid);
    if (!isOk) return [];

    // Check Opponent Secrets on Attack!
    let effTarget = target;
    if (effTarget.kind === 'hero' && opp.secrets.includes('ice_barrier')) {
      this.triggerSecret(opp.side, 'ice_barrier', '만년설 얼음 보호막! 방어도 +8!');
      this.gainArmor(opp.side, 8);
    }
    if (effTarget.kind === 'hero' && opp.secrets.includes('astral_mirror_ward')) {
      this.triggerSecret(opp.side, 'astral_mirror_ward', '방어도 +6 & 공격자에게 반사 피해 4!');
      this.gainArmor(opp.side, 6);
      if (isHeroAtk) this.damageHero(attackerSide, 4, opp.side, '🪞 결계 반사', false, 0, { source: '성계 반사 결계 Ω' });
      else if (attackerMinion && attackerMinion.hp > 0) this.damageMinion(attackerSide, attackerMinion, 4, opp.side, false, '🪞 결계 반사');
      this.resolveDeaths();
      if ((isHeroAtk && p.hp <= 0) || (!isHeroAtk && (!attackerMinion || attackerMinion.hp <= 0))) {
        this.checkGameOver();
        return this.flushEvents();
      }
    }
    if (!isHeroAtk && effTarget.kind === 'hero' && opp.secrets.includes('vaporize') && attackerMinion && attackerMinion.hp > 0) {
      this.triggerSecret(opp.side, 'vaporize', `[${attackerMinion.name}]이(가) 화염진에 증발했습니다!`);
      attackerMinion.hp = 0;
      this.resolveDeaths();
      this.checkGameOver();
      return this.flushEvents();
    }
    if (effTarget.kind === 'minion' && opp.secrets.includes('venomstrike_trap') && opp.board.length < 7) {
      this.triggerSecret(opp.side, 'venomstrike_trap', '2/3 독성 맹독 뱀이 소환되었습니다!');
      const snk = this.summonToken(opp.side, 'tok_ambush_assassin');
      if (snk) snk.name = '맹독 뱀';
    }
    if (effTarget.kind === 'minion' && opp.secrets.includes('bamboozle')) {
      const defTarget = opp.board.find(m => m.uid === effTarget.uid);
      if (defTarget && !defTarget.isLocation) {
        this.triggerSecret(opp.side, 'bamboozle', `[${defTarget.name}]이(가) +3/+3 & 천상의 보호막을 얻었습니다!`);
        defTarget.atk += 3; defTarget.hp += 3; defTarget.maxHp += 3; defTarget.divineShield = true;
      }
    }
    if (effTarget.kind === 'hero' && opp.secrets.includes('explosive_trap')) {
      this.triggerSecret(opp.side, 'explosive_trap', '모든 적에게 화염 피해 2!');
      this.damageHero(attackerSide, 2, opp.side, null, false, 0, { source: '폭발의 덫' });
      for (const m of [...p.board]) this.damageMinion(attackerSide, m, 2, opp.side, false);
      this.resolveDeaths();
      if ((isHeroAtk && p.hp <= 0) || (!isHeroAtk && (!attackerMinion || attackerMinion.hp <= 0))) {
        this.checkGameOver();
        return this.flushEvents();
      }
    }
    if (!isHeroAtk && opp.secrets.includes('freezing_trap')) {
      this.triggerSecret(opp.side, 'freezing_trap', `[${attackerMinion.name}]이(가) 비용 +2로 손으로 되돌아갔습니다!`);
      const bIdx = p.board.findIndex(x => x.uid === attackerMinion.uid);
      if (bIdx >= 0) p.board.splice(bIdx, 1);
      if (p.hand.length < 10 && CARDS[attackerMinion.id]) {
        const origCost = attackerMinion.isMini ? 1 : CARDS[attackerMinion.id].cost;
        const bounced = this.makeBouncedCardInstance(attackerMinion, Math.min(10, origCost + 2));
        if (bounced) p.hand.push(bounced);
      }
      return this.flushEvents();
    }
    if (!isHeroAtk && attackerMinion && attackerMinion.hp > 0 && attackerMinion.atk > 1 && opp.secrets.includes('reckoning_humility')) {
      this.triggerSecret(opp.side, 'reckoning_humility', `[${attackerMinion.name}]의 공격력이 1로 변경되었습니다!`);
      attackerMinion.atk = 1;
      this.emit({ type: 'buff', side: attackerSide, uid: attackerMinion.uid, text: '공격력 → 1' });
    }
    if (opp.secrets.includes('noble_sacrifice') && opp.board.length < 7) {
      const def = this.summonToken(opp.side, 'tok_defender');
      if (def) {
        effTarget = { kind: 'minion', side: opp.side, uid: def.uid };
        this.triggerSecret(opp.side, 'noble_sacrifice', '2/1 수호병이 공격을 대신 막아냅니다!');
      }
    }

    this.emit({ type: 'attack', attackerSide, attackerRef, target: effTarget });

    if (isHeroAtk) {
      p.heroAttacksLeft -= 1;
      p.heroAttackedThisTurn = true;
      const w = p.weapon;
      const wCrit = this.rollCritical(!!w?.critical, attackerSide);
      const strikeDmg = this.critScale(heroAtkTotal, wCrit);
      const rawWBleed = w?.bleed || 0;
      const tBleedW = (attackerSide === 'player' && this.playerTalents?.bleedBonus) ? this.playerTalents.bleedBonus : 0;
      const wBleed = rawWBleed > 0 ? this.critScale(rawWBleed + (this.hasRelic(attackerSide, 'rel_hemorrhage') ? 2 : 0) + tBleedW, wCrit) : 0;
      const wLbl = wCrit ? '💥 치명타' : null;
      if (wCrit) {
        this.emit({ type: 'crit_cast', side: attackerSide, cardName: w.name });
      }
      let gainedArm = 0;
      let gainedHeal = 0;
      if (w?.onAttackHeal) {
        gainedHeal += this.healHero(attackerSide, this.critScale(w.onAttackHeal, wCrit));
      }
      if (w?.onAttackArmor) {
        const amt = this.critScale(w.onAttackArmor, wCrit);
        this.gainArmor(attackerSide, amt);
        gainedArm += amt;
      }

      if (effTarget.kind === 'hero') {
        const preHp = opp.hp;
        const preArm = opp.armor;
        this.damageHero(opp.side, strikeDmg, attackerSide, wLbl, false, wBleed, { source: w ? w.name : '영웅 공격', isAttack: true, skipHistory: true });
        if (w?.lifesteal && !opp.immuneThisTurn) gainedHeal += this.healHero(attackerSide, strikeDmg);
        const abs = Math.max(0, preArm - opp.armor);
        const hpLost = Math.max(0, preHp - opp.hp);
        const dmgStr = (abs === 0 && hpLost === 0) ? '✨면역 무효' : abs > 0 ? (hpLost > 0 ? `🛡-${abs} · HP -${hpLost}` : `🛡-${abs} 방어`) : `-${hpLost}`;
        const bonusParts = [];
        if (gainedArm > 0) bonusParts.push(`🛡+${gainedArm}`);
        if (gainedHeal > 0) bonusParts.push(`💚+${gainedHeal}`);
        const bonusStr = bonusParts.length ? ` · ${bonusParts.join(' · ')}` : '';
        this.addHistory(`⚔️ ${p.heroName} (${w ? w.name : '변신'}) → ${opp.heroName} (${wCrit ? '💥치명 ' : ''}${dmgStr}${bonusStr})`, attackerSide);
      } else {
        const defM = opp.board.find(m => m.uid === effTarget.uid);
        if (defM) {
          const armBeforeHit = p.armor;
          const wDealt = this.damageMinion(opp.side, defM, strikeDmg, attackerSide, false, wLbl, wBleed, false, w?.overkill || null, w || null);
          if (p.armor > armBeforeHit) gainedArm += (p.armor - armBeforeHit);
          if (w?.lifesteal && wDealt > 0) gainedHeal += this.healHero(attackerSide, wDealt);
          let retStr = '';
          if (defM.atk > 0) {
            const preRetHp = p.hp;
            const preRetArm = p.armor;
            const defCrit = this.rollCritical(defM.critical);
            const defDmg = this.critScale(defM.atk, defCrit);
            const defBleed = this.critScale(defM.bleed || 0, defCrit);
            if (defCrit) this.emit({ type: 'crit_cast', side: opp.side, cardName: defM.name });
            this.damageHero(attackerSide, defDmg, opp.side, defCrit ? '💥 치명타' : null, false, defBleed, { source: defM.name, isAttack: true, skipHistory: true });
            const retAbs = Math.max(0, preRetArm - p.armor);
            const retHpLost = Math.max(0, preRetHp - p.hp);
            const retDetail = (retAbs === 0 && retHpLost === 0)
              ? '✨면역'
              : retAbs > 0
                ? (retHpLost > 0 ? `🛡-${retAbs} · HP -${retHpLost}` : `🛡-${retAbs} 방어`)
                : `-${retHpLost}`;
            retStr = ` / 반격 ${defCrit ? '💥치명 ' : ''}${retDetail}`;
          }
          const bonusParts = [];
          if (gainedArm > 0) bonusParts.push(`🛡+${gainedArm}`);
          if (gainedHeal > 0) bonusParts.push(`💚+${gainedHeal}`);
          const bonusStr = bonusParts.length ? ` · ${bonusParts.join(' · ')}` : '';
          this.addHistory(`⚔️ ${p.heroName} (${w ? w.name : '변신'}) ⚔ ${defM.name} (-${wDealt}딜${bonusStr}${retStr}${wCrit ? ' · 💥치명' : ''})`, attackerSide);
        }
      }
      this.advanceQuest(attackerSide, 'outcast', 1);
      if (w) {
        if (w.gorehowl && effTarget.kind === 'minion') {
          w.atk -= 1;
          if (w.atk <= 0) { p.weapon = null; if (w.deathrattle) this.resolveDeathrattle(attackerSide, w.deathrattle); }
        } else {
          w.dur -= 1;
          if (w.dur <= 0) { p.weapon = null; if (w.deathrattle) this.resolveDeathrattle(attackerSide, w.deathrattle); }
        }
      }
    } else {
      attackerMinion.attacksLeft -= 1;
      attackerMinion.stealth = false;
      const atkCrit = this.rollCritical(attackerMinion.critical, attackerSide);
      const atkDmg = this.critScale(attackerMinion.atk, atkCrit);
      const rawABleed = attackerMinion.bleed || 0;
      const tBleedA = (attackerSide === 'player' && this.playerTalents?.bleedBonus) ? this.playerTalents.bleedBonus : 0;
      const atkBleed = rawABleed > 0 ? this.critScale(rawABleed + (this.hasRelic(attackerSide, 'rel_hemorrhage') ? 2 : 0) + tBleedA, atkCrit) : 0;
      const atkLbl = atkCrit ? '💥 치명타' : null;
      if (atkCrit) {
        this.emit({ type: 'crit_cast', side: attackerSide, cardName: attackerMinion.name });
      }
      if (effTarget.kind === 'hero') {
        const preHp = opp.hp;
        const preArm = opp.armor;
        this.damageHero(opp.side, atkDmg, attackerSide, atkLbl, false, atkBleed, { source: attackerMinion.name, isAttack: true, skipHistory: true });
        if (attackerMinion.lifesteal) this.healHero(attackerSide, atkDmg);
        if (attackerMinion.freezeOnDamage) opp.heroFrozen = true;
        const abs = Math.max(0, preArm - opp.armor);
        const hpLost = Math.max(0, preHp - opp.hp);
        const dmgStr = (abs === 0 && hpLost === 0) ? '✨면역 무효' : abs > 0 ? (hpLost > 0 ? `🛡-${abs} · HP -${hpLost}` : `🛡-${abs} 방어`) : `-${hpLost}`;
        this.addHistory(`⚔️ ${attackerMinion.name} → ${opp.heroName} (${atkCrit ? '💥치명 ' : ''}${dmgStr})`, attackerSide);
      } else {
        const defM = opp.board.find(m => m.uid === effTarget.uid);
        if (defM) {
          const dealt = this.damageMinion(opp.side, defM, atkDmg, attackerSide, attackerMinion.poisonous, atkLbl, atkBleed, false, attackerMinion.overkill || attackerMinion.def?.overkill || null, attackerMinion);
          if (attackerMinion.lifesteal && dealt > 0) this.healHero(attackerSide, dealt);
          if (attackerMinion.freezeOnDamage && dealt > 0) { defM.frozen = true; defM.attacksLeft = 0; }

          const defCrit = this.rollCritical(defM.critical);
          const defDmg = this.critScale(defM.atk, defCrit);
          const defBleed = this.critScale(defM.bleed || 0, defCrit);
          if (defCrit) this.emit({ type: 'crit_cast', side: opp.side, cardName: defM.name });
          const rec = this.damageMinion(attackerSide, attackerMinion, defDmg, opp.side, defM.poisonous, defCrit ? '💥 치명타' : null, defBleed, false);
          if (defM.lifesteal && rec > 0) this.healHero(opp.side, rec);
          if (defM.freezeOnDamage && rec > 0) { attackerMinion.frozen = true; attackerMinion.attacksLeft = 0; }
          this.addHistory(`⚔️ ${attackerMinion.name} ⚔ ${defM.name} (-${dealt}딜 ↔ -${rec}딜${atkCrit || defCrit ? ' · 💥치명' : ''})`, attackerSide);
        }
      }
    }

    this.resolveDeaths();
    this.recordReplayFrame(`${p.heroName} 공격 (${isHeroAtk ? '영웅' : attackerMinion?.name} → ${effTarget.kind === 'hero' ? opp.heroName : '하수인'})`);
    this.checkGameOver();
    return this.flushEvents();
  }

  applyBleedHero(side, bleedAmt, turns = 3) {
    if (!bleedAmt || bleedAmt <= 0) return;
    const p = this.players[side];
    if (!p || p.immuneThisTurn) return;
    p.bleedDmg = Math.min(15, (p.bleedDmg || 0) + bleedAmt);
    p.bleedTurns = Math.max(p.bleedTurns || 0, turns);
    if (!this.isSearchSim && side === 'enemy') this.matchStats.bleeds += 1;
    this.advanceQuest(this.otherSide(side), 'bleed', 1);
    this.emit({ type: 'bleed_apply', targetKind: 'hero', side, bleedDmg: p.bleedDmg, turns: p.bleedTurns, added: bleedAmt });
    this.addHistory(`🩸 ${p.heroName} 출혈! (턴당 -${p.bleedDmg} · ${p.bleedTurns}턴 · 치유 -50%)`, this.otherSide(side));
  }

  applyBleedMinion(side, minion, bleedAmt, turns = 3) {
    if (!bleedAmt || bleedAmt <= 0 || !minion || minion.isLocation || minion.hp <= 0) return;
    minion.bleedDmg = Math.min(15, (minion.bleedDmg || 0) + bleedAmt);
    minion.bleedTurns = Math.max(minion.bleedTurns || 0, turns);
    if (!this.isSearchSim && side === 'enemy') this.matchStats.bleeds += 1;
    this.advanceQuest(this.otherSide(side), 'bleed', 1);
    this.emit({ type: 'bleed_apply', targetKind: 'minion', side, uid: minion.uid, bleedDmg: minion.bleedDmg, turns: minion.bleedTurns, added: bleedAmt });
  }

  triggerHemorrhage(targetKind, side, minion, wasAliveAfterHit) {
    if (this.isSearchSim && this._forceHemoExec === null) return;
    const isHero = targetKind === 'hero';
    const targetObj = isHero ? this.players[side] : minion;
    if (!targetObj) return;
    const targetName = isHero ? targetObj.heroName : targetObj.name;

    // 10% instant-kill roll (25% with Dungeon Relic 'rel_hemorrhage'!) if target survived the critted strike!
    let executed = false;
    const killerSide = this.otherSide(side);
    const execChance = this.hasRelic(killerSide, 'rel_hemorrhage') ? 0.25 : 0.10;
    const execRoll = this.isSearchSim ? (this._forceHemoExec === true) : (Math.random() < execChance);
    if (wasAliveAfterHit && targetObj.hp > 0 && execRoll) {
      if (isHero && targetObj.secrets?.includes('ice_block')) {
        this.triggerSecret(side, 'ice_block', '대출혈 즉사를 막고 이번 턴 면역이 되었습니다!');
        targetObj.immuneThisTurn = true;
      } else {
        targetObj.hp = 0;
        executed = true;
        if (!this.isSearchSim && killerSide === 'player') this.matchStats.hemoKills += 1;
      }
    }

    // Even if target survives the 10% execution roll, Hemorrhage intensifies Bleed by +1 stack!
    if (!executed && targetObj.hp > 0) {
      targetObj.bleedDmg = Math.min(15, (targetObj.bleedDmg || 0) + 1);
      targetObj.bleedTurns = Math.max(targetObj.bleedTurns || 0, 3);
    }

    this.emit({
      type: 'hemorrhage',
      targetKind,
      side,
      uid: isHero ? null : minion.uid,
      targetName,
      executed,
      bleedDmg: targetObj.bleedDmg || 0
    });

    if (executed) {
      this.addHistory(`🩸☠ 대출혈 즉사!! [${targetName}] 과다출혈로 즉시 처치!`, this.otherSide(side));
    } else {
      this.addHistory(`🩸💥 대출혈 발동! [${targetName}] (출혈 -${targetObj.bleedDmg || 0}/T)`, this.otherSide(side));
    }
  }

  damageMinion(side, minion, amount, sourceSide, isPoisonous = false, label = null, bleedAmt = 0, isReflected = false, overkillSpec = null, sourceObj = null) {
    if (!minion || minion.isLocation || minion.dormantTurns > 0 || amount <= 0) return 0;
    if (minion.divineShield) {
      minion.divineShield = false;
      this.emit({ type: 'shield_pop', side, uid: minion.uid });
      return 0;
    }
    const isCrit = label === '💥 치명타';
    const wasBleeding = (minion.bleedTurns || 0) > 0 && (minion.bleedDmg || 0) > 0;
    const preHp = minion.hp;
    minion.hp -= amount;
    if (isPoisonous && amount > 0) minion.hp = 0;
    this.emit({ type: 'damage', targetKind: 'minion', side, uid: minion.uid, amount, poisonous: isPoisonous, label, crit: isCrit });
    // Reflect keyword: reflects 50% (rounded up) of damage taken back to enemy hero!
    if (minion.reflect && amount > 0 && !isReflected && sourceSide && sourceSide !== side) {
      const refDmg = Math.ceil(amount * 0.5);
      this.damageHero(sourceSide, refDmg, side, '🪞 반사', false, 0, { source: `${minion.name} 반사` });
    }
    if (bleedAmt > 0 && minion.hp > 0) {
      this.applyBleedMinion(side, minion, bleedAmt);
    }
    if (isCrit && (bleedAmt > 0 || wasBleeding)) {
      this.triggerHemorrhage('minion', side, minion, minion.hp > 0);
    }

    // 💥⚔️ Overkill trigger (active turn only, non-Location, non-Dormant, excess damage over preHp, non-reflected, non-reentrant!)
    const isOverkillHit = sourceSide === this.activeSide
      && !minion.isLocation
      && !minion.dormantTurns
      && amount > 0
      && preHp > 0
      && amount > preHp
      && !isReflected
      && !this._inOverkill;
    if (isOverkillHit && (overkillSpec || (this.brawlRule === 'overkill_arena' && side !== sourceSide))) {
      const prevOverkill = this._inOverkill;
      this._inOverkill = true;
      try {
        if (overkillSpec) {
          this.resolveOverkill(sourceSide, sourceObj, minion, overkillSpec);
        }
        if (this.brawlRule === 'overkill_arena' && side !== sourceSide) {
          this.drawCard(sourceSide, false);
        }
      } finally {
        this._inOverkill = prevOverkill;
      }
    }

    // 🔥 Frenzy trigger: first time this minion survives damage!
    if (amount > 0 && minion.hp > 0 && minion.frenzy && !minion.frenzyUsed && !minion.silenced) {
      minion.frenzyUsed = true;
      this.resolveFrenzy(side, minion, minion.frenzy);
    }

    // On-minion-damaged triggers (Armorsmith & Frothing Berserker!)
    for (const m of this.players[side].board) {
      if (m.onAllyDamagedArmor) {
        this.gainArmor(side, m.onAllyDamagedArmor);
      }
    }
    for (const s of ['player', 'enemy']) {
      for (const m of this.players[s].board) {
        if (m.onAnyMinionDamagedAtk) {
          m.atk += m.onAnyMinionDamagedAtk;
          this.emit({ type: 'buff', side: s, uid: m.uid, text: `+${m.onAnyMinionDamagedAtk} 공` });
        }
      }
    }
    return amount;
  }

  damageHero(side, amount, sourceSide, label = null, ignoreArmor = false, bleedAmt = 0, meta = null) {
    if (amount <= 0) return;
    const p = this.players[side];
    if (p.immuneThisTurn) {
      this.emit({ type: 'shield_pop', side, uid: null });
      return;
    }
    let rem = amount;
    const effAfter = ignoreArmor ? (p.hp - rem) : (p.hp - Math.max(0, rem - p.armor));
    if (effAfter <= 0 && p.secrets.includes('ice_block')) {
      this.triggerSecret(side, 'ice_block', '치명 피해를 막고 이번 턴 면역이 되었습니다!');
      p.immuneThisTurn = true;
      return;
    }
    if (side !== this.activeSide && p.secrets.includes('evasion_veil')) {
      this.triggerSecret(side, 'evasion_veil', '피해 직후 이번 턴 면역 & 카드 1장 드로우!');
      p.immuneThisTurn = true;
      this.drawCard(side, false);
    }
    let absorbed = 0;
    if (!ignoreArmor && p.armor > 0) {
      absorbed = Math.min(p.armor, rem);
      p.armor -= absorbed;
      rem -= absorbed;
    }
    const isCrit = label === '💥 치명타';
    const wasBleeding = (p.bleedTurns || 0) > 0 && (p.bleedDmg || 0) > 0;
    p.hp -= rem;
    if (sourceSide && sourceSide !== side) {
      if (!this.isSearchSim && side === 'enemy' && sourceSide === 'player') this.matchStats.heroDamageDealt += amount;
      this.advanceQuest(sourceSide, 'hero_dmg', amount);
    }
    if (!this.isSearchSim) {
      const m = (meta && typeof meta === 'object') ? meta : null;
      const srcName = m?.source || this._activeDmgContext?.source || label || '직접 피해';
      if (!Array.isArray(this._turnHeroDmgLog)) this._turnHeroDmgLog = [];
      this._turnHeroDmgLog.push({ side, source: srcName, amount, absorbed, hpDmg: rem, ignoreArmor, isAttack: !!m?.isAttack });
      if (!m?.skipHistory) {
        const dmgPart = absorbed > 0
          ? (rem > 0 ? `-${amount} (🛡-${absorbed} · HP -${rem})` : `🛡-${absorbed} 방어`)
          : `-${amount}`;
        const critTag = isCrit ? '💥치명 ' : '';
        const modeTag = ignoreArmor ? ' · 방어관통' : (!m?.isAttack && sourceSide && sourceSide !== side ? ' · 도발무시' : '');
        this.addHistory(`💢 [${srcName}] → ${p.heroName} ${critTag}${dmgPart}${modeTag}`, sourceSide || this.otherSide(side));
      }
    }
    this.emit({ type: 'damage', targetKind: 'hero', side, amount, absorbed, hpDmg: rem, label, crit: isCrit });
    if (bleedAmt > 0 && p.hp > 0) {
      this.applyBleedHero(side, bleedAmt);
    }
    if (isCrit && (bleedAmt > 0 || wasBleeding)) {
      this.triggerHemorrhage('hero', side, null, p.hp > 0);
    }
    if (side === 'enemy' && this.raidConfig && p.hp > 0) {
      this.checkRaidPhaseTransition();
    }
  }

  healMinion(side, minion, amount) {
    if (!minion || minion.isLocation || amount <= 0 || minion.hp >= minion.maxHp) return 0;
    const bleeding = (minion.bleedTurns || 0) > 0 && (minion.bleedDmg || 0) > 0;
    const eff = bleeding ? Math.floor(amount * 0.5) : amount;
    const actual = Math.min(minion.maxHp - minion.hp, eff);
    if (actual > 0) {
      minion.hp += actual;
      this.emit({ type: 'heal', targetKind: 'minion', side, uid: minion.uid, amount: actual, reducedByBleed: bleeding });
      this.advanceQuest(side, 'heal', actual);
    } else if (bleeding) {
      this.emit({ type: 'heal', targetKind: 'minion', side, uid: minion.uid, amount: 0, reducedByBleed: true });
    }
    return actual;
  }

  healHero(side, amount) {
    const p = this.players[side];
    if (!p || amount <= 0 || p.hp >= p.maxHp) return 0;
    const bleeding = (p.bleedTurns || 0) > 0 && (p.bleedDmg || 0) > 0;
    const eff = bleeding ? Math.floor(amount * 0.5) : amount;
    const actual = Math.min(p.maxHp - p.hp, eff);
    if (actual > 0) {
      p.hp += actual;
      this.emit({ type: 'heal', targetKind: 'hero', side, amount: actual, reducedByBleed: bleeding });
      this.advanceQuest(side, 'heal', actual);
    } else if (bleeding) {
      this.emit({ type: 'heal', targetKind: 'hero', side, amount: 0, reducedByBleed: true });
    }
    return actual;
  }

  resolveDeaths() {
    let anyDead = true;
    let safety = 0;
    while (anyDead && safety++ < 10) {
      anyDead = false;
      for (const side of ['player', 'enemy']) {
        const p = this.players[side];
        const dead = p.board.filter(m => !m.isLocation && m.hp <= 0);
        if (dead.length > 0) {
          anyDead = true;
          p.board = p.board.filter(m => m.isLocation || m.hp > 0);
          for (const m of dead) {
            this.gainCorpses(side, 1);
            if (!m.uncollectible && CARDS[m.id] && !CARDS[m.id].uncollectible) {
              p.graveyard = p.graveyard || [];
              p.graveyard.push(m.id);
              if (p.graveyard.length > 30) p.graveyard.shift();
            }
            this.emit({ type: 'minion_death', side, minion: m });
            // 🚀 Starship Piece accumulation on friendly Starship Piece death!
            if (m.def?.starshipPiece && !m.silenced) {
              this.addPieceToStarship(side, m);
            }
            // 🩸✨ Infuse tick on friendly hand cards!
            for (const hc of p.hand) {
              if (hc.def?.infuse && !hc.infused) {
                hc.infuseProgress = (hc.infuseProgress || 0) + 1;
                this.emit({ type: 'infuse_tick', side, uid: hc.uid, progress: hc.infuseProgress, need: hc.def.infuse.need });
                if (hc.infuseProgress >= hc.def.infuse.need) {
                  this.completeInfuse(side, hc);
                }
              }
            }
            const killer = this.otherSide(side);
            if (this.hasRelic(killer, 'rel_soul_siphon')) this.healHero(killer, 2);
            if (m.deathrattle) this.resolveDeathrattle(side, m.deathrattle, m);
            // Secret: Cheat Death! (opponent's turn only, before Reborn revival!)
            if (side !== this.activeSide && p.secrets.includes('cheat_death') && p.hand.length < 10 && CARDS[m.id]) {
              const origCost = m.isMini ? 1 : CARDS[m.id].cost;
              const bounced = this.makeBouncedCardInstance(m, Math.max(0, origCost - 2));
              if (bounced) {
                p.hand.push(bounced);
                this.triggerSecret(side, 'cheat_death', `[${bounced.name}]이(가) 비용 (${bounced.cost})으로 손에 돌아왔습니다!`);
              }
            }
            // Secret: Redemption! (Paladin — revive with 1 HP & Divine Shield)
            if (side !== this.activeSide && p.secrets.includes('redemption') && p.board.length < 7 && CARDS[m.id]) {
              const rci = this.makeBouncedCardInstance(m);
              if (rci) {
                const rev = this.makeMinionInstance(rci, side);
                rev.hp = 1;
                rev.divineShield = true;
                p.board.push(rev);
                this.triggerSecret(side, 'redemption', `[${rev.name}]이(가) 생명력 1·천상의 보호막으로 부활했습니다!`);
              }
            }
            // Secret: Avenge! (Paladin — buff another living ally +3/+2 & Divine Shield)
            if (side !== this.activeSide && p.secrets.includes('avenge')) {
              const survivors = p.board.filter(am => !am.isLocation && !am.dormantTurns && am.hp > 0);
              if (survivors.length > 0) {
                const chosen = this.isSearchSim ? survivors[0] : survivors[Math.floor(Math.random() * survivors.length)];
                chosen.atk += 3; chosen.hp += 2; chosen.maxHp += 2; chosen.divineShield = true;
                this.triggerSecret(side, 'avenge', `[${chosen.name}]에게 +3/+2 & 천상의 보호막 부여!`);
              }
            }
            // Reborn keyword: revives once with 1 HP!
            if (m.reborn && !m.silenced && p.board.length < 7 && CARDS[m.id]) {
              const ci = this.makeBouncedCardInstance(m);
              if (ci) {
                const rm = this.makeMinionInstance(ci, side);
                rm.hp = 1;
                rm.reborn = false;
                p.board.push(rm);
                this.emit({ type: 'summon', side, minion: rm });
                this.emit({ type: 'buff', side, uid: rm.uid, text: '♻️ 환생!' });
                this.onMinionSummoned(side, rm);
              }
            }
          }
        }
      }
    }
  }

  resolveDeathrattle(side, dr, deadMinion = null) {
    const p = this.players[side];
    const opp = this.players[this.otherSide(side)];
    if (dr.type === 'summon') this.summonToken(side, dr.tokenId);
    else if (dr.type === 'summon_multiple') {
      for (let i = 0; i < (dr.count || 1); i++) this.summonToken(side, dr.tokenId);
    } else if (dr.type === 'summon_jade') this.summonJadeGolem(side);
    else if (dr.type === 'draw') this.drawCard(side, false);
    else if (dr.type === 'dmg_enemy_hero') this.damageHero(this.otherSide(side), dr.amount, side);
    else if (dr.type === 'heal_hero') this.healHero(side, dr.amount || 4);
    else if (dr.type === 'gain_armor') this.gainArmor(side, dr.amount || 4);
    else if (dr.type === 'random_enemy_dmg') {
      const pool = [{ kind: 'hero' }, ...opp.board.map(m => ({ kind: 'minion', m }))];
      const pick = this.isSearchSim ? pool[0] : pool[Math.floor(Math.random() * pool.length)];
      if (pick.kind === 'hero') this.damageHero(opp.side, dr.amount || 2, side);
      else this.damageMinion(opp.side, pick.m, dr.amount || 2, side, false);
    } else if (dr.type === 'steal_random_enemy') {
      if (opp.board.length > 0 && p.board.length < 7) {
        const ri = this.isSearchSim ? 0 : Math.floor(Math.random() * opp.board.length);
        const st = opp.board.splice(ri, 1)[0];
        st.summoningSick = true; st.attacksLeft = 0;
        p.board.push(st);
        this.emit({ type: 'banner', text: '죽음의 메아리: 강탈!', subtext: `[${st.name}]을(를) 빼앗았습니다!` });
      }
    } else if (dr.type === 'resurrect_self_1hp' && deadMinion && p.board.length < 7 && CARDS[deadMinion.id]) {
      const ci = this.makeCardInstance(deadMinion.id);
      const rm = this.makeMinionInstance(ci, side);
      rm.hp = 1; rm.deathrattle = null;
      p.board.push(rm);
      this.emit({ type: 'summon', side, minion: rm });
    } else if (dr.type === 'shuffle_bombs') {
      if (this.isSearchSim) this.damageHero(opp.side, (dr.count || 1) * 3, side);
      else {
        for (let i = 0; i < (dr.count || 1); i++) {
          const b = this.makeCardInstance('tok_bomb');
          if (b) opp.deck.push(b);
        }
        opp.deck = shuffle(opp.deck);
      }
    } else if (dr.type === 'buff_all_allies') {
      for (const m of p.board) { m.atk += dr.atk || 0; m.hp += dr.hp || 0; m.maxHp += dr.hp || 0; }
    } else if (dr.type === 'buff_random_ally') {
      if (p.board.length > 0) {
        const t = p.board[0];
        t.atk += dr.atk; t.hp += dr.hp; t.maxHp += dr.hp;
        this.emit({ type: 'buff', side, uid: t.uid, text: `+${dr.atk}/+${dr.hp}` });
      }
    } else if (dr.type === 'aoe_all_minions') {
      for (const s of ['player', 'enemy']) {
        for (const m of [...this.players[s].board]) this.damageMinion(s, m, dr.amount, side, false);
      }
    } else if (dr.type === 'equip_weapon') {
      p.weapon = { name: dr.name, atk: dr.atk, dur: dr.dur, art: dr.art, onAttackHeal: 0 };
      this.emit({ type: 'weapon_equip', side, weapon: p.weapon });
    }
  }

  checkGameOver() {
    if (this.checkPuzzleVictory()) return;
    if (this.players.enemy.hp <= 0) {
      this.phase = 'ended';
      this.winner = 'player';
      this.emit({ type: 'game_over', winner: 'player' });
    } else if (this.players.player.hp <= 0) {
      this.phase = 'ended';
      this.winner = 'enemy';
      this.emit({ type: 'game_over', winner: 'enemy' });
    }
  }

  concede(side = 'player') {
    if (this.phase === 'ended') return [];
    const winner = this.otherSide(side);
    this.players[side].hp = 0;
    this.phase = 'ended';
    this.winner = winner;
    this.addHistory(`🏳 ${this.players[side].heroName} 항복!`, side);
    this.emit({ type: 'game_over', winner });
    return this.flushEvents();
  }

  // ==================== ELO-CALIBRATED HEARTHSTONE AI ====================
  // Returns a single next atomic AI action so the UI can animate each card play & slam smoothly!
  getNextAiAction() {
    return this.getNextActionForSide('enemy', this.aiProfile || AI_PROFILES.silver);
  }

  scoreMinionThreat(m) {
    if (m.isLocation) return m.dur * 2.5;
    let s = m.atk * 2.4 + m.hp * 1.1;
    if (m.isTitan) {
      const rem = (m.titanAbilities?.length || 3) - (m.titanUsed?.length || 0);
      s += 10 + rem * 9.0;
    }
    if (m.taunt) s += 3.5;
    if (m.divineShield) s += 3.5;
    if (m.windfury) s += m.atk * 2.2;
    if (m.lifesteal) s += 4.5;
    if (m.poisonous) s += 4.0;
    if (m.stealth) s += m.atk * 0.8 + 2.0;
    if (m.reflect) s += 3.2;
    if (m.reborn) s += m.atk * 1.2 + 2.5;
    if (m.spellburst) s += 3.5;
    if (m.critical) s += m.atk * 0.3;
    if (m.bleed > 0) s += m.bleed * 1.6;
    if (m.spellDamage > 0) s += 4.5 * m.spellDamage;
    if (m.spellCostReduce > 0) s += 9.5;
    if (m.endOfTurnDmg > 0) s += 14;
    if (m.endOfTurnBuffAllies) s += 8.0;
    if (m.endOfTurnDiscountHand > 0) s += 10.0;
    if (m.onSpellCastAddCard || m.onSpellCastDraw) s += 9.0;
    if (m.onSpellCastBuffAtk > 0) s += 4.0;
    if (m.isStarship) s += 6.0;
    return s;
  }

  getDirectBurnFromCard(card, sp, cardsPlayed) {
    if (!card) return 0;
    if (card.type === 'spell') {
      const ef = card.def.effect;
      if (!ef) return 0;
      if (ef.type === 'damage' && card.def.targetFilter === 'any') {
        return ((cardsPlayed > 0 && ef.comboAmount) ? ef.comboAmount : ef.amount) + sp;
      }
      if (ef.type === 'aoe_all_enemies') return ef.amount + sp;
      if (ef.type === 'piercing_and_armor') return (ef.amount || 8) + sp;
      if (ef.type === 'equip_weapon_and_armor') return ef.atk || 0;
    } else if (card.type === 'minion') {
      if (card.def.battlecry?.type === 'drain_hero') return card.def.battlecry.amount;
      if (card.def.battlecry?.type === 'target_dmg' && card.def.targetFilter !== 'enemy_minion') return card.def.battlecry.amount || 0;
      const kw = card.keywords || [];
      if (kw.includes('charge')) return card.atk * (kw.includes('windfury') ? 2 : 1);
    }
    return 0;
  }

  getNextActionForSide(side, profile = AI_PROFILES.gold) {
    if (this.phase !== 'playing' || this.activeSide !== side) return null;
    if (profile.beamSearch) {
      const mode = profile.stochasticMode !== undefined ? profile.stochasticMode : (profile.stochasticEV === false ? false : 'expectimax');
      this._use15Ply = profile.ply15 !== false;
      return this.getBeamSearchAction(side, profile.beamWidth || 10, mode);
    }
    const ai = this.players[side];
    const oppSide = this.otherSide(side);
    const pl = this.players[oppSide];
    const smart = !!profile.smartTactics;
    const oppTaunts = pl.board.filter(m => !m.isLocation && !m.dormantTurns && !m.stealth && m.taunt);
    const oppEffHp = pl.hp + pl.armor;
    const sp = this.getSpellDamage(side);

    // 0. Always trigger ready Titans (evaluate all remaining abilities and pick highest board score!)
    for (const tm of ai.board) {
      if (this.canUseTitanAbility(side, tm)) {
        const rem = this.getRemainingTitanAbilities(tm);
        let bestAb = rem[0];
        let bestSc = -Infinity;
        for (const ab of rem) {
          const sim = this.cloneForSearch(side, false);
          sim.useTitanAbility(side, tm.uid, ab.id);
          const sc = sim.evalBoardState(side, 1);
          if (sc > bestSc) { bestSc = sc; bestAb = ab; }
        }
        if (bestAb) return { kind: 'use_titan', minionUid: tm.uid, abilityId: bestAb.id };
      }
    }

    // 1. Check Immediate Lethal (Board-only for basic tiers; Board + Hand Burn + Charge + Hero Power for Smart Tiers!)
    if (Math.random() >= (profile.missLethalRate || 0)) {
      const heroAtkNow = (ai.weapon ? ai.weapon.atk : 0) + (ai.tempHeroAtk || 0);
      const readyBoardDmg = oppTaunts.length === 0
        ? ai.board.filter(m => m.attacksLeft > 0 && !m.frozen && !m.rushTurnOnly).reduce((s, m) => s + m.atk * m.attacksLeft, 0)
          + (heroAtkNow > 0 && ai.heroAttacksLeft > 0 && !ai.heroFrozen ? heroAtkNow : 0)
        : 0;

      if (readyBoardDmg >= oppEffHp && oppTaunts.length === 0) {
        const attacker = ai.board.find(m => m.attacksLeft > 0 && !m.frozen && !m.rushTurnOnly && m.atk > 0);
        if (attacker) return { kind: 'attack', attackerRef: { kind: 'minion', uid: attacker.uid }, target: { kind: 'hero', side: oppSide } };
        if (heroAtkNow > 0 && ai.heroAttacksLeft > 0 && !ai.heroFrozen) return { kind: 'attack', attackerRef: { kind: 'hero' }, target: { kind: 'hero', side: oppSide } };
      }

      if (smart) {
        // Compute available face burn from hand + hero power (with Coin mana bonus if present)
        const hasCoin = ai.hand.some(c => c.id === 'the_coin');
        const availMana = Math.min(10, ai.mana + (hasCoin ? 1 : 0));
        const hp = ai.classDef.heroPower;
        const hpFaceDmg = (!ai.heroPowerUsed && (hp.id === 'hp_fireblast' || hp.id === 'hp_soul_reap' || hp.id === 'hp_steady_shot')) ? (hp.id === 'hp_fireblast' ? 1 : 2) : 0;

        // Greedy burn subset within available mana (ignoring charge/weapon if taunt exists)
        const burnCards = ai.hand.filter(c => {
          if (c.id === 'the_coin') return false;
          if (c.type === 'minion' && (c.keywords || []).includes('charge') && (oppTaunts.length > 0 || ai.board.length >= 7)) return false;
          if (c.def.effect?.type === 'equip_weapon_and_armor' && (oppTaunts.length > 0 || ai.heroFrozen || ai.heroAttackedThisTurn)) return false;
          return this.getDirectBurnFromCard(c, sp, ai.cardsPlayedThisTurn) > 0;
        }).sort((a, b) => (this.getDirectBurnFromCard(b, sp, 1) / Math.max(1, b.cost)) - (this.getDirectBurnFromCard(a, sp, 1) / Math.max(1, a.cost)));

        let remMana = availMana;
        let handBurn = 0;
        let firstBurnCard = null;
        for (const bc of burnCards) {
          if (bc.cost <= remMana) {
            remMana -= bc.cost;
            handBurn += this.getDirectBurnFromCard(bc, sp, ai.cardsPlayedThisTurn);
            if (!firstBurnCard) firstBurnCard = bc;
          }
        }
        const useHpForLethal = hpFaceDmg > 0 && remMana >= hp.cost;
        const totalLethal = readyBoardDmg + handBurn + (useHpForLethal ? hpFaceDmg : 0);

        if (totalLethal >= oppEffHp) {
          if (hasCoin && firstBurnCard && firstBurnCard.cost > ai.mana) {
            const coin = ai.hand.find(c => c.id === 'the_coin');
            return { kind: 'play_card', cardUid: coin.uid, target: null };
          }
          if (firstBurnCard && this.canPlayCard(side, firstBurnCard)) {
            const tgt = firstBurnCard.def.needsTarget ? { kind: 'hero', side: oppSide } : null;
            return { kind: 'play_card', cardUid: firstBurnCard.uid, target: tgt };
          }
          if (useHpForLethal && ai.mana >= hp.cost) {
            return { kind: 'hero_power', target: hp.needsTarget ? { kind: 'hero', side: oppSide } : null };
          }
          if (oppTaunts.length === 0) {
            const attacker = ai.board.find(m => m.attacksLeft > 0 && !m.frozen && !m.rushTurnOnly && m.atk > 0);
            if (attacker) return { kind: 'attack', attackerRef: { kind: 'minion', uid: attacker.uid }, target: { kind: 'hero', side: oppSide } };
            if (heroAtkNow > 0 && ai.heroAttacksLeft > 0 && !ai.heroFrozen) return { kind: 'attack', attackerRef: { kind: 'hero' }, target: { kind: 'hero', side: oppSide } };
          }
        }
      }
    }

    // 2. Smart Sequencing: Pop Divine Shield with Mage Hero Power BEFORE trading big minions!
    if (smart && !ai.heroPowerUsed && ai.classDef.heroPower.id === 'hp_fireblast' && ai.mana >= 2) {
      const shieldThreat = pl.board.find(m => m.divineShield && (m.atk >= 2 || m.taunt));
      const hasBigFriendly = ai.board.some(m => m.attacksLeft > 0 && !m.frozen && m.atk >= 2);
      if (shieldThreat && hasBigFriendly) {
        return { kind: 'hero_power', target: { kind: 'minion', side: oppSide, uid: shieldThreat.uid } };
      }
    }

    // 2.5 Activate any ready Location on board!
    const readyLoc = ai.board.find(m => this.canActivateLocation(side, m));
    if (readyLoc) {
      return { kind: 'activate_location', locUid: readyLoc.uid };
    }

    // 3. Play Coin if it unlocks a higher-cost playable card on curve
    const coin = ai.hand.find(c => c.id === 'the_coin');
    if (coin && ai.mana < 10 && ai.hand.some(c => c.cost === ai.mana + 1 && (c.type !== 'minion' || ai.board.length < 7))) {
      if (!profile.playNoise || Math.random() > profile.playNoise * 0.5) {
        return { kind: 'play_card', cardUid: coin.uid, target: null };
      }
    }

    // 4. Play highest-value playable card!
    const playable = ai.hand.filter(c => c.id !== 'the_coin' && this.canPlayCard(side, c));
    if (playable.length > 0) {
      // Smart AI avoids wasting AoE on empty/single-minion board or wasting Brawl when ahead on board
      const filtered = smart ? playable.filter(c => {
        const ef = c.def.effect;
        if (ef?.type === 'brawl') return pl.board.length >= ai.board.length + 2 && pl.board.length >= 2;
        if (ef?.type === 'aoe_enemies' || ef?.type === 'aoe_all_enemies' || ef?.type === 'aoe_and_armor') {
          if (pl.board.length === 0) return false;
          if (pl.board.length === 1 && (pl.board[0].hp > (ef.amount + sp) || pl.board[0].divineShield) && ai.mana >= 4) {
            return playable.every(other => other.def.effect?.type?.startsWith('aoe'));
          }
        }
        if (c.id === 'm_fireball' && pl.board.length === 0 && pl.hp > 18 && playable.some(o => o.type === 'minion')) return false;
        if (c.id === 'r_assassinate' && pl.board.every(m => m.atk + m.hp <= 4) && playable.some(o => o.type === 'minion')) return false;
        return true;
      }) : playable.filter(c => !(c.def.effect?.type === 'brawl' && pl.board.length <= ai.board.length));

      const cand = filtered.length > 0 ? filtered : (smart ? [] : playable);
      if (cand.length > 0) {
        let pick;
        if (profile.playNoise && Math.random() < profile.playNoise) {
          pick = cand[Math.floor(Math.random() * cand.length)];
        } else {
          cand.sort((a, b) => {
            const score = (c) => {
              let s = c.cost * 10;
              const ef = c.def.effect;
              const bc = c.def.battlecry;
              if (ef?.type?.startsWith('aoe')) {
                const kills = pl.board.filter(m => !m.divineShield && m.hp <= (ef.amount + sp)).length;
                s += smart ? (kills * 18 + pl.board.length * 10 - 12) : (pl.board.length >= 2 ? 35 : -25);
              }
              if (ef?.type === 'draw' || ef?.type === 'discover' || ef?.type === 'draw_discount') s += smart ? (ai.hand.length <= 4 ? 14 : 4) : 4;
              if (ef?.type === 'secret') s += 16;
              if (ef?.type === 'excavate' || bc?.type === 'excavate') s += 14 + (ai.excavateTier || 0) * 5;
              if (c.def?.miniaturize) s += 12;
              if (this.canTriggerFinale(side, c)) s += 18;
              if (c.def?.isTreasure) s += (c.def.excavateTier || 1) * 8;
              if (c.def?.starshipPiece) s += 8;
              if (c.infused) s += 16;
              if (c.def?.overkill) s += 7;
              if (c.def?.requireStarshipLaunched && (ai.starshipLaunchedCount || 0) > 0) s += 14;
              if (ef?.type === 'build_starship' || bc?.type === 'build_starship') s += 10;
              if (ef?.type === 'discount_starship' || bc?.type === 'discount_starship') s += ai.starship?.pieces?.length > 0 ? 12 : 4;
              if (ef?.type === 'launch_starship_now' || bc?.type === 'launch_starship_now') s += ai.starship?.pieces?.length > 0 ? 28 : -15;
              if (c.type === 'minion') s += 12 + (c.keywords?.includes('taunt') && ai.hp <= 15 ? 14 : 0) + (c.keywords?.includes('lifesteal') && ai.hp <= 20 ? 14 : 0);
              if (c.type === 'weapon') s += !ai.weapon ? 20 : -30;
              if (ef?.type === 'equip_weapon_and_armor') s += (!ai.weapon || ai.weapon.atk < ef.atk) ? 34 : 8;
              if (smart && c.id === 'n_acidic_ooze' && pl.weapon) s += 38;
              if (smart && (bc?.type === 'silence_random' || bc?.type === 'target_silence') && pl.board.some(m => m.taunt || m.divineShield || m.deathrattle || m.endOfTurnDmg > 0)) s += 24;
              if (smart && c.id === 'r_backstab' && pl.board.some(m => !m.divineShield && m.hp <= 2 + sp)) s += 26;
              return s;
            };
            return score(b) - score(a);
          });
          pick = cand[0];
        }

        let target = null;
        if (pick.type === 'minion' && pick.def?.magnetic) {
          const mechs = ai.board.filter(m => !m.isLocation && !m.dormantTurns && m.tribe === 'mech');
          if (mechs.length > 0 && (ai.board.length >= 7 || mechs.some(m => m.attacksLeft > 0))) {
            const bestMech = [...mechs].sort((a, b) => ((b.attacksLeft > 0 ? 10 : 0) + b.atk + b.hp) - ((a.attacksLeft > 0 ? 10 : 0) + a.atk + a.hp))[0];
            target = { kind: 'minion', side, uid: bestMech.uid };
          }
        } else if (pick.def.needsTarget) {
          const valid = this.getValidSpellTargets(side, pick.def.targetFilter);
          if (valid.length === 0) {
            target = null;
          } else if (pick.def.battlecry?.type === 'target_heal') {
            const hurtAlly = [...ai.board].filter(m => !m.isLocation && m.hp < m.maxHp).sort((a, b) => this.scoreMinionThreat(b) - this.scoreMinionThreat(a))[0];
            if (hurtAlly) target = { kind: 'minion', side, uid: hurtAlly.uid };
            else target = { kind: 'hero', side };
          } else if (pick.def.targetFilter === 'friendly_minion') {
            const ownValidMinions = ai.board.filter(m => valid.some(v => v.kind === 'minion' && v.uid === m.uid));
            const bestAlly = pick.def.effect?.type === 'human_sacrifice'
              ? [...ownValidMinions].sort((a, b) => (a.atk - b.atk) || (b.hp - a.hp))[0]
              : [...ownValidMinions].sort((a, b) => (b.divineShield ? 6 : 0) + (b.attacksLeft > 0 ? 5 : 0) + b.atk - ((a.divineShield ? 6 : 0) + (a.attacksLeft > 0 ? 5 : 0) + a.atk))[0];
            target = bestAlly ? { kind: 'minion', side, uid: bestAlly.uid } : (valid[0] || null);
          } else {
            const ef = pick.def.effect;
            const bc = pick.def.battlecry;
            const dmgAmt = ef?.type === 'damage'
              ? ((ai.cardsPlayedThisTurn > 0 && ef.comboAmount) ? ef.comboAmount : ef.amount) + sp
              : ef?.type === 'shield_slam' ? ai.armor + 2 + sp
              : (bc?.type === 'target_dmg' || bc?.type === 'target_freeze') ? (bc.amount || 2) : 99;
            const oppMinions = pl.board.filter(m => valid.some(v => v.kind === 'minion' && v.uid === m.uid));

            if (smart && oppMinions.length > 0) {
              // Score each minion target: prefer clean kills on highest-threat minions, penalize massive overkill on 1/1s
              const scored = oppMinions.map(m => {
                let sc = this.scoreMinionThreat(m);
                const canKill = ef?.type === 'destroy' || (!m.divineShield && m.hp <= dmgAmt);
                if (canKill && bc?.type !== 'target_silence') sc += 14;
                if (m.divineShield && dmgAmt >= 3 && ef?.type !== 'destroy' && bc?.type !== 'target_silence') sc -= 12;
                if (bc?.type === 'target_silence' && (m.taunt || m.divineShield || m.deathrattle || m.reborn || m.reflect || m.endOfTurnDmg > 0)) sc += 20;
                if (dmgAmt >= 5 && m.hp <= 2 && m.atk <= 2) sc -= 14;
                return { m, sc };
              }).sort((a, b) => b.sc - a.sc);
              if (pick.id === 'm_fireball' && oppEffHp <= 12 && valid.some(v => v.kind === 'hero' && v.side === oppSide)) {
                target = { kind: 'hero', side: oppSide };
              } else {
                target = { kind: 'minion', side: oppSide, uid: scored[0].m.uid };
              }
            } else {
              const plMinions = [...oppMinions].sort((a, b) => ((b.taunt ? 20 : 0) + b.atk) - ((a.taunt ? 20 : 0) + a.atk));
              if (pick.id === 'm_fireball' && pl.hp <= 12) target = { kind: 'hero', side: oppSide };
              else if (plMinions.length > 0) target = { kind: 'minion', side: oppSide, uid: plMinions[0].uid };
              else target = valid.find(v => v.side === oppSide) || valid[0];
            }
          }
        }
        return { kind: 'play_card', cardUid: pick.uid, target };
      }
    }

    // 5. Execute Minion Attacks (Smart Threat/Value Trading vs Beginner Face-Smorcing!)
    const readyMinions = ai.board.filter(m => m.attacksLeft > 0 && !m.frozen && m.atk > 0);
    // Smart AI orders smallest attackers first when enemy has Divine Shield so weak units pop shields!
    if (smart && pl.board.some(m => m.divineShield)) {
      readyMinions.sort((a, b) => a.atk - b.atk);
    }

    for (const m of readyMinions) {
      const valid = this.getValidAttackTargets(side, m.rushTurnOnly);
      if (valid.length === 0) continue;

      const minionTargets = valid.filter(v => v.kind === 'minion').map(v => pl.board.find(x => x.uid === v.uid)).filter(Boolean);
      let chosen = null;

      if (oppTaunts.length > 0) {
        if (smart) {
          // Pick taunt that dies cleanly or maximizes threat damage
          const bestT = [...minionTargets].sort((a, b) => {
            const sa = (a.hp <= m.atk && !a.divineShield ? 20 : 0) + (a.divineShield && m.atk <= 2 ? 15 : 0) + this.scoreMinionThreat(a);
            const sb = (b.hp <= m.atk && !b.divineShield ? 20 : 0) + (b.divineShield && m.atk <= 2 ? 15 : 0) + this.scoreMinionThreat(b);
            return sb - sa;
          })[0];
          chosen = { kind: 'minion', side: oppSide, uid: bestT.uid };
        } else {
          chosen = { kind: 'minion', side: oppSide, uid: oppTaunts[0].uid };
        }
      } else if (profile.tradeSkipRate && Math.random() < profile.tradeSkipRate && !m.rushTurnOnly) {
        // Beginner/casual mistake: blindly go face instead of taking a good board trade
        chosen = { kind: 'hero', side: oppSide };
      } else if (smart) {
        // Evaluate every minion trade vs going face
        const faceScore = (oppEffHp <= 12 ? 16 : 7) + m.atk * 1.1;
        let bestScore = m.rushTurnOnly ? -999 : faceScore;
        let bestTarget = m.rushTurnOnly ? null : { kind: 'hero', side: oppSide };

        for (const t of minionTargets) {
          const killsTarget = !t.divineShield && (t.hp <= m.atk || m.poisonous);
          const mDies = !m.divineShield && (t.atk >= m.hp || (t.poisonous && t.atk > 0));
          let sc = 0;
          if (killsTarget) sc += this.scoreMinionThreat(t) + 6;
          else if (t.divineShield) sc += m.atk <= 2 ? 10 : 1;
          else sc += Math.min(t.hp, m.atk) * 1.2;

          if (mDies) sc -= this.scoreMinionThreat(m) * 0.85;
          else if (!m.divineShield) sc -= t.atk * 0.9;
          if (m.lifesteal && ai.hp <= 22) sc += m.atk * 0.8;

          if (sc > bestScore) {
            bestScore = sc;
            bestTarget = { kind: 'minion', side: oppSide, uid: t.uid };
          }
        }
        chosen = bestTarget || (minionTargets[0] ? { kind: 'minion', side: oppSide, uid: minionTargets[0].uid } : null);
      } else {
        const cleanKill = minionTargets.find(t => !t.divineShield && t.hp <= m.atk && (m.divineShield || t.atk < m.hp));
        const bigThreat = minionTargets.find(t => t.atk >= 4 || t.spellDamage > 0 || t.endOfTurnDmg > 0);
        if (cleanKill) chosen = { kind: 'minion', side: oppSide, uid: cleanKill.uid };
        else if (bigThreat) chosen = { kind: 'minion', side: oppSide, uid: bigThreat.uid };
        else if (!m.rushTurnOnly) chosen = { kind: 'hero', side: oppSide };
        else if (minionTargets[0]) chosen = { kind: 'minion', side: oppSide, uid: minionTargets[0].uid };
      }

      if (chosen) return { kind: 'attack', attackerRef: { kind: 'minion', uid: m.uid }, target: chosen };
    }

    // 6. Weapon / Temp-Attack Hero Attack (DH Demon Claws, Twin Slice, Chaos Strike, Druid Shapeshift, Weapons)
    const heroAtkTotal = (ai.weapon ? ai.weapon.atk : 0) + (ai.tempHeroAtk || 0);
    if (heroAtkTotal > 0 && ai.heroAttacksLeft > 0 && !ai.heroFrozen) {
      const valid = this.getValidAttackTargets(side, false);
      const maxSelfDmg = ai.hp <= 12 ? 2 : 5;
      const killable = valid
        .filter(v => v.kind === 'minion')
        .map(v => pl.board.find(x => x.uid === v.uid))
        .filter(t => t && !t.divineShield && t.hp <= heroAtkTotal && t.atk <= maxSelfDmg)
        .sort((a, b) => this.scoreMinionThreat(b) - this.scoreMinionThreat(a))[0];

      const target = oppTaunts.length > 0 ? { kind: 'minion', side: oppSide, uid: oppTaunts[0].uid }
        : killable ? { kind: 'minion', side: oppSide, uid: killable.uid }
        : { kind: 'hero', side: oppSide };
      return { kind: 'attack', attackerRef: { kind: 'hero' }, target };
    }

    // 6.5 Launch Starship when beneficial!
    if (this.canLaunchStarship(side) && (!profile.playNoise || Math.random() > profile.playNoise * 0.5)) {
      const baseSc = this.evalBoardState(side, 0);
      const sim = this.cloneForSearch(side, false);
      sim.launchStarship(side);
      const launchSc = sim.evalBoardState(side, 1);
      if ((sim.phase === 'ended' && sim.winner === side) || launchSc > baseSc + 1.0) {
        return { kind: 'launch_starship' };
      }
    }

    // 7. Use Hero Power with leftover Mana!
    const hp = this.getHeroPower(side);
    if (hp && !ai.heroPowerUsed && ai.mana >= hp.cost && !((hp.id === 'hp_reinforce' || hp.id === 'hp_totemic_call' || hp.id === 'hp_dk_paladin' || hp.id === 'hp_ghoul_charge' || hp.id === 'hp_dk_deathknight') && ai.board.length >= 7)) {
      if (!profile.skipHeroPowerRate || Math.random() >= profile.skipHeroPowerRate) {
        // Smart Rogue doesn't overwrite a buffed/strong weapon with 1/2 dagger
        if (smart && hp.id === 'hp_dagger' && ai.weapon && (ai.weapon.atk >= 2 || ai.weapon.dur >= 2)) {
          return { kind: 'end_turn' };
        }
        // Don't life-tap to death!
        if (hp.id === 'hp_life_tap' && ai.hp <= 6) {
          return { kind: 'end_turn' };
        }
        let target = null;
        if (hp.needsTarget) {
          if (hp.effect.type === 'heal_target') {
            const hurtAlly = ai.board.find(m => m.hp < m.maxHp);
            if (hurtAlly) target = { kind: 'minion', side, uid: hurtAlly.uid };
            else if (ai.hp < ai.maxHp) target = { kind: 'hero', side };
            else return { kind: 'end_turn' };
          } else {
            const pingKill = pl.board.find(m => (!m.divineShield && m.hp === 1) || m.divineShield);
            target = pingKill ? { kind: 'minion', side: oppSide, uid: pingKill.uid } : { kind: 'hero', side: oppSide };
          }
        }
        return { kind: 'hero_power', target };
      }
    }

    return { kind: 'end_turn' };
  }

  // ==================== FULL-TURN BEAM SEARCH LOOKAHEAD AI ====================
  // Simulates complete multi-action turn sequences (attacks <-> spells <-> buffs <-> lethal)
  // on lightweight zero-peek clones, choosing the exact optimal turn order!
  cloneForSearch(searchSide = null, stochasticEV = true) {
    const c = Object.create(HearthEngine.prototype);
    c.phase = this.phase;
    c.turnNumber = this.turnNumber;
    c.firstSide = this.firstSide || 'player';
    c.activeSide = this.activeSide;
    c.winner = this.winner;
    c.aiDifficulty = this.aiDifficulty;
    c.aiProfile = this.aiProfile;
    c.isSearchSim = true;
    c._searchSide = searchSide || this._searchSide || this.activeSide;
    c._searchStochastic = this.isSearchSim ? this._searchStochastic : stochasticEV;
    c._use15Ply = this._use15Ply !== false;
    c._forceCrit = null;
    c._forceHemoExec = null;
    c.events = [];
    c.history = [];
    c.replayFrames = [];
    c.mulliganMarked = new Set();
    c.discoverState = null;
    c.voidField = this.voidField ? { ...this.voidField } : null;
    c.brawlRule = this.brawlRule;
    c.twistRule = this.twistRule;
    c.anomalyId = this.anomalyId;
    c.playerTalents = this.playerTalents;
    c.raidConfig = null;
    c.raidPhase = this.raidPhase;
    c.puzzleConfig = null;
    c.local2P = false;
    c._inOverkill = false;
    c._planCache = null;

    const cloneSide = (p) => ({
      side: p.side,
      classId: p.classId,
      classDef: p.classDef,
      heroName: p.heroName,
      portrait: p.portrait,
      heroCardId: p.heroCardId || null,
      transformedHeroPower: p.transformedHeroPower ? { ...p.transformedHeroPower } : null,
      allMinionsLifesteal: !!p.allMinionsLifesteal,
      relics: [...(p.relics || [])],
      hp: p.hp,
      maxHp: p.maxHp,
      armor: p.armor,
      mana: p.mana,
      maxMana: p.maxMana,
      turnsTaken: p.turnsTaken || 0,
      fatigue: p.fatigue,
      perks: p.perks,
      weapon: p.weapon ? { ...p.weapon, overkill: p.weapon.overkill ? { ...p.weapon.overkill } : null } : null,
      tempHeroAtk: p.tempHeroAtk || 0,
      nextTurnHeroAtk: p.nextTurnHeroAtk || 0,
      heroAttacksLeft: p.heroAttacksLeft,
      heroAttackedThisTurn: !!p.heroAttackedThisTurn,
      heroFrozen: p.heroFrozen,
      bleedDmg: p.bleedDmg || 0,
      bleedTurns: p.bleedTurns || 0,
      immuneThisTurn: !!p.immuneThisTurn,
      heroPowerUsed: p.heroPowerUsed,
      cardsPlayedThisTurn: p.cardsPlayedThisTurn,
      playedElementalLastTurn: !!p.playedElementalLastTurn,
      playedElementalThisTurn: !!p.playedElementalThisTurn,
      spellsCastTotal: p.spellsCastTotal || 0,
      nextSpellDiscount: p.nextSpellDiscount || 0,
      enemySpellTax: p.enemySpellTax || 0,
      jadeCounter: p.jadeCounter || 0,
      cthunBonus: p.cthunBonus || 0,
      secrets: p.side === c._searchSide ? [...(p.secrets || [])] : [], // Zero-peek: NEVER cheat by reading opponent's hidden secrets!
      graveyard: [...(p.graveyard || [])],
      corpses: p.corpses || 0,
      excavateTier: p.excavateTier || 0,
      excavateCount: p.excavateCount || 0,
      starship: p.starship ? {
        pieces: (p.starship.pieces || []).map(pc => ({
          ...pc,
          keywords: [...(pc.keywords || [])],
          bonus: pc.bonus ? { ...pc.bonus } : null
        })),
        atk: p.starship.atk || 0,
        hp: p.starship.hp || 0,
        keywords: [...(p.starship.keywords || [])],
        bleed: p.starship.bleed || 0,
        spellDamage: p.starship.spellDamage || 0,
        launchEffects: (p.starship.launchEffects || []).map(le => ({ ...le }))
      } : { pieces: [], atk: 0, hp: 0, keywords: [], bleed: 0, spellDamage: 0, launchEffects: [] },
      starshipDiscount: p.starshipDiscount || 0,
      starshipLaunchedCount: p.starshipLaunchedCount || 0,
      finaleManiaUsedThisTurn: !!p.finaleManiaUsedThisTurn,
      activeQuest: p.activeQuest ? { ...p.activeQuest } : null,
      deck: [], // never peeked in search!
      hand: p.hand.map(card => ({
        ...card,
        keywords: [...(card.keywords || [])],
        infuseProgress: card.infuseProgress || 0,
        infused: !!card.infused,
        def: card.def
      })),
      board: p.board.map(m => ({
        ...m,
        spellburst: m.spellburst ? { ...m.spellburst } : null,
        frenzy: m.frenzy ? { ...m.frenzy } : null,
        overkill: m.overkill ? { ...m.overkill } : null,
        titanUsed: m.titanUsed ? [...m.titanUsed] : [],
        titanAbilities: m.titanAbilities
      })),
      _deckLeft: this.isSearchSim ? p._deckLeft : p.deck.length,
      _virtualDraws: p._virtualDraws || 0
    });

    c.players = {
      player: cloneSide(this.players.player),
      enemy: cloneSide(this.players.enemy)
    };
    return c;
  }

  evalMinionForSearch(m, ownerEffHp, isMine) {
    if (m.isLocation) return m.dur * 4.2 + (m.cooldown === 0 ? 1.5 : 0);
    if ((m.dormantTurns || 0) > 0) return (m.atk + m.hp) * 0.95 + (m.dormantTurns === 1 ? 3.5 : 1.5);
    let v = m.atk * 2.25 + m.hp * 1.8;
    if (m.isTitan) {
      const rem = (m.titanAbilities?.length || 3) - (m.titanUsed?.length || 0);
      v += rem * (isMine ? 9.5 : 11.5) + (m.titanUsedThisTurn ? 0 : (rem > 0 ? 4.0 : 0));
    }
    if (m.frenzy && !m.frenzyUsed) v += 3.6;
    if (m.divineShield) v += m.atk * 1.05 + 3.2;
    if (m.taunt && !m.stealth) v += 2.6 + (ownerEffHp <= 16 ? 3.5 : 0);
    if (m.windfury) v += m.atk * 2.2;
    if (m.lifesteal) v += m.atk * 1.3 + (ownerEffHp <= 22 ? 4.2 : 2.0);
    if (m.poisonous) v += 4.6;
    if (m.stealth) v += m.atk * 0.75 + 2.2;
    if (m.reflect) v += 3.4;
    if (m.reborn) v += m.atk * 1.3 + 2.5;
    if (m.spellburst) v += 3.8;
    if (m.critical) v += m.atk * 0.28;
    if (m.bleed > 0) v += m.bleed * 1.45;
    if (m.bleedTurns > 0 && m.bleedDmg > 0) v -= Math.min(m.hp, m.bleedDmg * m.bleedTurns) * 1.1;
    if (m.spellDamage > 0) v += 3.4 * m.spellDamage;
    if (m.spellCostReduce > 0) v += isMine ? 8.0 : 11.0;
    if (m.endOfTurnDmg > 0) v += m.endOfTurnDmg * (isMine ? 1.7 : 2.1);
    if (m.endOfTurnBuffAllies) v += isMine ? 6.5 : 8.5;
    if (m.endOfTurnDiscountHand > 0) v += isMine ? 7.5 : 10.0;
    if (m.onSpellCastAddCard || m.onSpellCastDraw) v += isMine ? 7.0 : 9.5;
    if (m.onSpellCastBuffAtk > 0) v += 3.0;
    if (m.def?.starshipPiece && !m.silenced) v += 2.2 + (m.atk + m.hp) * 0.25;
    if (m.isStarship) v += 2.0;
    if (m.overkill && !m.silenced) v += 2.5 + (m.overkill.amount || 1) * 0.5;
    if (m.frozen) v -= m.atk * 0.85;
    if (m.deathrattle) {
      if (m.deathrattle.type === 'equip_weapon') v += 9.0;
      else if (m.deathrattle.type === 'summon') v += 3.2;
      else if (m.deathrattle.type === 'draw') v += 2.8;
      else if (m.deathrattle.type === 'dmg_enemy_hero') v += 2.0;
    }
    return v;
  }

  evalBoardState(side, depth = 0) {
    const oppSide = this.otherSide(side);
    const me = this.players[side];
    const opp = this.players[oppSide];

    if (opp.hp <= 0) return 100000 - depth * 12;
    if (me.hp <= 0) return -100000 + depth * 12;

    const meEffHp = me.hp + me.armor;
    const oppEffHp = opp.hp + opp.armor;

    let score = 0;

    // 1. Hero Health & Pressure (non-linear near lethal!)
    score += meEffHp * 1.15;
    if (meEffHp <= 14) score -= (15 - meEffHp) * 3.4;

    score -= oppEffHp * 1.38;
    if (oppEffHp <= 12) score += (13 - oppEffHp) * 2.2;

    // 2. Board presence & keyword valuation
    let myBoardVal = 0;
    let myHasTaunt = false;
    for (const m of me.board) {
      myBoardVal += this.evalMinionForSearch(m, meEffHp, true);
      if (m.taunt) myHasTaunt = true;
    }
    let oppBoardVal = 0;
    let oppNextTurnAtk = 0;
    for (const m of opp.board) {
      oppBoardVal += this.evalMinionForSearch(m, oppEffHp, false);
      if (!m.frozen) oppNextTurnAtk += m.atk * (m.windfury ? 2 : 1);
    }
    if (opp.weapon && !opp.heroFrozen) oppNextTurnAtk += opp.weapon.atk;

    score += myBoardVal - oppBoardVal * 1.22;

    // 3. Next-Gen 1.5-Ply Opponent Counterplay Simulation (v6.4) OR Legacy Lethal Check
    if (this._use15Ply) {
      score += this.evalOpponentCounterplay(side, meEffHp, oppEffHp);
    } else {
      if (!myHasTaunt && oppNextTurnAtk >= meEffHp) {
        score -= 48;
      } else if (!myHasTaunt && oppNextTurnAtk >= meEffHp - 5) {
        score -= 16;
      }
    }

    // 4. Weapon & Hero Bleed valuation
    if (me.weapon) score += me.weapon.atk * (me.weapon.dur * 1.45 + 0.4) + (me.weapon.onAttackHeal ? me.weapon.dur * 1.3 : 0) + (me.weapon.onAttackArmor ? me.weapon.dur * 1.15 : 0) + (me.weapon.lifesteal ? me.weapon.atk * me.weapon.dur * 0.55 : 0) + (me.weapon.windfury ? me.weapon.atk * me.weapon.dur * 0.85 : 0) + (me.weapon.critical ? me.weapon.atk * me.weapon.dur * 0.16 : 0) + ((me.weapon.bleed || 0) * me.weapon.dur * 1.35) + (me.weapon.overkill ? me.weapon.dur * 1.4 : 0);
    if (opp.weapon) score -= opp.weapon.atk * (opp.weapon.dur * 1.4 + 0.4) + (opp.weapon.lifesteal ? opp.weapon.atk * opp.weapon.dur * 0.5 : 0) + (opp.weapon.windfury ? opp.weapon.atk * opp.weapon.dur * 0.8 : 0) + (opp.weapon.critical ? opp.weapon.atk * opp.weapon.dur * 0.16 : 0) + ((opp.weapon.bleed || 0) * opp.weapon.dur * 1.35) + (opp.weapon.overkill ? opp.weapon.dur * 1.4 : 0);
    if (opp.bleedTurns > 0 && opp.bleedDmg > 0) score += opp.bleedDmg * opp.bleedTurns * 1.15;
    if (me.bleedTurns > 0 && me.bleedDmg > 0) score -= me.bleedDmg * me.bleedTurns * 1.15;

    // 4.5 Starship Dock valuation
    if (me.starship?.pieces?.length > 0) {
      score += (me.starship.atk * 1.1 + me.starship.hp * 0.9 + (me.starship.keywords?.length || 0) * 1.5 + (me.starship.launchEffects?.length || 0) * 2.0) * 0.55 + (me.starshipDiscount || 0) * 0.9;
    }
    if (opp.starship?.pieces?.length > 0) {
      score -= (opp.starship.atk * 1.1 + opp.starship.hp * 0.9 + (opp.starship.keywords?.length || 0) * 1.5) * 0.45;
    }
    score += (me.starshipLaunchedCount || 0) * 1.2;

    // 5. Card & Hand Advantage, Cost Discounts, Excavate, Infuse, Secrets, Turn-Scaled Ramp & Spell-Tax valuation
    const myEffHand = me.hand.length + (me._virtualDraws || 0);
    const oppEffHand = opp.hand.length + (opp._virtualDraws || 0);
    score += myEffHand * 3.55;
    score -= oppEffHand * 2.85;
    if (myEffHand >= 10) score -= 2.2;
    for (const hc of me.hand) {
      if (hc.baseCost > hc.cost) score += Math.min(4, hc.baseCost - hc.cost) * 1.35;
      if (hc.def?.isTreasure) score += (hc.def.excavateTier || 1) * 2.1;
      if (hc.isMini) score += 0.9;
      if (hc.infused) score += 3.2;
      else if (hc.def?.infuse) score += ((hc.infuseProgress || 0) / Math.max(1, hc.def.infuse.need || 1)) * 2.0;
    }
    score += (me.excavateTier || 0) * 2.6 - (opp.excavateTier || 0) * 2.0;
    // Conservation of Option Value during Expectimax: unspent Critical/Bleed cards in hand retain
    // their expected Crit/Hemorrhage bonus so AI doesn't dump burn spells prematurely!
    if (this._searchStochastic === 'expectimax' || this._searchStochastic === true) {
      for (const hc of me.hand) {
        const kw = hc.keywords || hc.def?.keywords || [];
        if (kw.includes('critical')) score += (hc.def?.bleed > 0 ? 2.4 : 1.2);
      }
    }
    score += (me.secrets?.length || 0) * 5.2;
    score += (me.corpses || 0) * 0.55 - (opp.corpses || 0) * 0.45;
    if (me.activeQuest) score += 3.5 + (me.activeQuest.progress / Math.max(1, me.activeQuest.goal)) * 8.0;
    // Turn-scaled Mana Acceleration (Ramp): huge value in turns 1-5, moderate mid-game, small late-game
    const minManaBase = Math.min(me.maxMana, opp.maxMana);
    const rampWeight = minManaBase <= 5 ? 11.5 : minManaBase <= 8 ? 6.8 : 3.2;
    score += (me.maxMana - opp.maxMana) * rampWeight;
    if (opp.enemySpellTax > 0) score += 5.0;

    // 6. Small bonus for spending Coin/Mana efficiently when board is equal
    score += (me.maxMana - me.mana) * 0.18;

    return score;
  }

  // Next-Gen 1.5-Ply Opponent Counterplay & Unstoppable Reach Evaluator (Update 15 · v6.4):
  // Zero horizon passivity: focuses strictly on (1) exact Taunt/Bleed/HeroPower opponent lethal defense,
  // (2) opponent high-tempo unchecked threats, and (3) unstoppable next-turn reach (Weapon/Stealth/Bleed/HP)!
  evalOpponentCounterplay(side, meEffHp, oppEffHp) {
    const oppSide = this.otherSide(side);
    const me = this.players[side];
    const opp = this.players[oppSide];
    let adj = 0;

    const meBleedNext = (me.bleedTurns > 0 && me.bleedDmg > 0) ? me.bleedDmg : 0;
    const oppBleedNext = (opp.bleedTurns > 0 && opp.bleedDmg > 0) ? opp.bleedDmg : 0;
    const meRealHp = meEffHp - meBleedNext;
    const oppRealHp = oppEffHp - oppBleedNext;

    const myTaunts = me.board.filter(m => !m.isLocation && !m.stealth && m.taunt && m.hp > 0);
    const oppHasTaunt = opp.board.some(m => !m.isLocation && !m.stealth && m.taunt && m.hp > 0);

    // 1. Exact Opponent Next-Turn Lethal Check (Board + Windfury + Weapon + Face Hero Power + Bleed DoT)
    let oppAtkSum = 0;
    for (const em of opp.board) {
      if (em.isLocation || em.frozen || em.atk <= 0 || em.hp <= 0) continue;
      oppAtkSum += em.atk * (em.windfury ? 2 : 1);
    }
    if (opp.weapon && !opp.heroFrozen && opp.weapon.atk > 0) oppAtkSum += opp.weapon.atk;
    const oppHpDef = this.getHeroPower(oppSide);
    const oppNextMana = opp.maxMana < 10 ? Math.min(10, (opp.maxMana || 1) + 1) : opp.maxMana;
    let oppHpFace = 0;
    if (oppHpDef && oppNextMana >= oppHpDef.cost) {
      const et = oppHpDef.effect?.type;
      const pwr = opp.perks?.heroPowerPower || 1;
      if (et === 'enemy_hero_dmg' || et === 'boss_reap') oppHpFace = (oppHpDef.effect.amount || 2) * pwr;
      else if (et === 'damage' || et === 'dk_icy_touch' || et === 'dk_siphon_life') oppHpFace = (oppHpDef.effect.amount || 1) * pwr;
    }
    const oppTotalBurst = oppAtkSum + oppHpFace;

    if (myTaunts.length === 0) {
      if (oppTotalBurst >= meRealHp) adj -= 54;
      else if (oppTotalBurst >= meRealHp - 5) adj -= 18;
    } else {
      const tauntAbsorb = myTaunts.reduce((s, m) => s + m.hp + (m.divineShield ? 4 : 0) + (m.reborn ? 2 : 0), 0);
      if (oppTotalBurst - tauntAbsorb >= meRealHp) adj -= 30;
    }

    // 2. Unstoppable Next-Turn Reach (Stealth + Weapon + Bleed + Direct Hero Power!)
    let unstoppableReach = oppBleedNext;
    for (const m of me.board) {
      if (m.stealth && !m.frozen && m.atk > 0) unstoppableReach += m.atk * (m.windfury ? 2 : 1);
    }
    if (!oppHasTaunt && me.weapon && !me.heroFrozen && me.weapon.atk > 0) unstoppableReach += me.weapon.atk;
    const myHpDef = this.getHeroPower(side);
    if (myHpDef && (me.maxMana < 10 ? Math.min(10, (me.maxMana || 1) + 1) : me.maxMana) >= myHpDef.cost) {
      const et = myHpDef.effect?.type;
      if (et === 'enemy_hero_dmg' || et === 'boss_reap') unstoppableReach += (myHpDef.effect.amount || 2);
      else if (et === 'damage' || et === 'dk_icy_touch' || et === 'dk_siphon_life') unstoppableReach += (myHpDef.effect.amount || 1);
    }
    if (unstoppableReach >= oppEffHp) adj += 20;
    else if (unstoppableReach >= oppEffHp - 4) adj += 6;

    // 3. Tempo-Positive Clearing Bonus: Extra urgency to remove opponent's surviving unchecked high-attack minions
    // (Never penalizes playing our own minions; purely encourages removing dangerous enemy attackers!)
    for (const em of opp.board) {
      if (em.isLocation || em.frozen || em.hp <= 0) continue;
      if (em.atk >= 4 && em.hp <= 2 && !em.divineShield) adj -= 1.8; // Don't leave wounded glass-cannon enemy threats alive!
      if (em.windfury && em.atk >= 3) adj -= 2.2;
    }

    return adj;
  }

  // Convert deterministic board score into smooth estimated Win Probability in [0, 1]
  // Used by True Branching Expectimax (von Neumann-Morgenstern Expected Utility!)
  scoreToWinProb(score) {
    if (score >= 50000) return 1.0;
    if (score <= -50000) return 0.0;
    return 1 / (1 + Math.exp(-score / 22));
  }

  // Check if an action has stochastic Critical (20%) or Bleed+Crit Hemorrhage (2% instant kill) branches!
  classifyStochasticAction(side, act) {
    if (!act) return { hasCrit: false, hasHemo: false };
    const me = this.players[side];
    const opp = this.players[this.otherSide(side)];
    if (act.kind === 'play_card') {
      const c = me.hand.find(x => x.uid === act.cardUid);
      if (!c) return { hasCrit: false, hasHemo: false };
      const hasCrit = (c.keywords || c.def?.keywords || []).includes('critical');
      if (!hasCrit) return { hasCrit: false, hasHemo: false };
      const hasBleed = (c.def?.bleed || 0) > 0;
      let targetBleeding = false;
      if (act.target?.kind === 'hero') targetBleeding = (this.players[act.target.side]?.bleedTurns || 0) > 0;
      else if (act.target?.kind === 'minion') {
        const m = this.players[act.target.side]?.board.find(x => x.uid === act.target.uid);
        targetBleeding = (m?.bleedTurns || 0) > 0;
      } else {
        // AoE / hero spell
        targetBleeding = (opp.bleedTurns || 0) > 0 || opp.board.some(m => (m.bleedTurns || 0) > 0);
      }
      return { hasCrit: true, hasHemo: hasBleed || targetBleeding };
    }
    if (act.kind === 'attack') {
      let hasCrit = false, hasBleed = false;
      if (act.attackerRef.kind === 'hero') {
        hasCrit = !!me.weapon?.critical;
        hasBleed = (me.weapon?.bleed || 0) > 0;
      } else {
        const m = me.board.find(x => x.uid === act.attackerRef.uid);
        hasCrit = !!m?.critical;
        hasBleed = (m?.bleed || 0) > 0;
      }
      if (!hasCrit) return { hasCrit: false, hasHemo: false };
      let targetBleeding = false;
      if (act.target?.kind === 'hero') targetBleeding = (opp.bleedTurns || 0) > 0;
      else if (act.target?.kind === 'minion') {
        const tm = opp.board.find(x => x.uid === act.target.uid);
        targetBleeding = (tm?.bleedTurns || 0) > 0;
      }
      return { hasCrit: true, hasHemo: hasBleed || targetBleeding };
    }
    return { hasCrit: false, hasHemo: false };
  }

  // Evaluate exact deterministic best-turn continuation value from a given post-action state
  evalBestContinuationWinProb(side, beamWidth = 7, maxDepth = 6) {
    if (this.phase === 'ended') {
      return this.winner === side ? 1.0 : 0.0;
    }
    const seq = this.planBestTurnSequence(side, beamWidth, 'expectimax', maxDepth);
    const endState = this.cloneForSearch(side, 'expectimax');
    for (const act of seq) {
      if (endState.phase === 'ended') break;
      endState.applySearchAction(side, act);
    }
    return this.scoreToWinProb(endState.evalBoardState(side, seq.length));
  }

  // True Root Expectimax Re-ranking:
  // Evaluates exact E[WinProb] = 0.80*P(noCrit) + 0.18*P(crit) + 0.02*P(hemoKill)
  // over candidate first actions (including Crit-first & Bleed-first orderings!),
  // with full continuation search inside EACH realized branch!
  pickBestExpectimaxFirstAction(side, beamWidth = 10) {
    // 1. First run full-depth deterministic beam search to get guaranteed lethal or full-depth baseline!
    const detDepth = beamWidth >= 18 ? 10 : beamWidth >= 13 ? 9 : beamWidth >= 9 ? 8 : 7;
    const detSeq = this.planBestTurnSequence(side, beamWidth, 'expectimax', detDepth);
    let detBaselineWinProb = this.scoreToWinProb(this.cloneForSearch(side, 'expectimax').evalBoardState(side, 0));
    if (detSeq.length > 0) {
      const checkLethal = this.cloneForSearch(side, 'expectimax');
      for (const a of detSeq) {
        if (checkLethal.phase === 'ended') break;
        checkLethal.applySearchAction(side, a);
      }
      if (checkLethal.phase === 'ended' && checkLethal.winner === side) {
        // 100% guaranteed deterministic lethal — take immediately!
        return { first: detSeq[0], queue: detSeq.slice(1) };
      }
      detBaselineWinProb = this.scoreToWinProb(checkLethal.evalBoardState(side, detSeq.length));
    }

    // 2. Check if any legal candidate action on this turn actually involves Critical/Hemorrhage
    const cands = this.generateBeamCandidates(side);
    const hasAnyStochastic = cands.some(a => this.classifyStochasticAction(side, a).hasCrit);
    if (!hasAnyStochastic) {
      return { first: detSeq[0] || null, queue: detSeq.slice(1) };
    }

    // 3. Build focused shortlist of root actions: deterministic winner + all stochastic (Crit/Hemo) actions
    const detFirst = detSeq[0] || null;
    const actKey = (a) => a ? `${a.kind}:${a.cardUid || a.attackerRef?.uid || a.attackerRef?.kind || ''}:${a.target?.kind || ''}:${a.target?.side || ''}:${a.target?.uid || ''}` : 'end';
    const detFirstKey = actKey(detFirst);
    const shortlist = [];
    const seen = new Set();
    const addAct = (a) => {
      const k = actKey(a);
      if (seen.has(k)) return;
      seen.add(k);
      shortlist.push(a);
    };
    if (detFirst) addAct(detFirst);
    for (const a of cands) {
      const cls = this.classifyStochasticAction(side, a);
      if (cls.hasCrit) addAct(a);
    }

    const baseEndWinProb = this.scoreToWinProb(this.cloneForSearch(side, 'expectimax').evalBoardState(side, 0));
    let bestAct = detFirst;
    let bestEv = Math.max(baseEndWinProb, detBaselineWinProb);

    for (const act of shortlist) {
      const { hasCrit, hasHemo } = this.classifyStochasticAction(side, act);
      const isDetFirst = actKey(act) === detFirstKey;
      let ev = 0;

      if (!hasCrit) {
        // Non-crit deterministic winner already evaluated at full depth=7 / width=10!
        ev = isDetFirst ? detBaselineWinProb : (() => {
          const s0 = this.cloneForSearch(side, 'expectimax');
          s0.applySearchAction(side, act);
          return s0.evalBestContinuationWinProb(side, 7, 6);
        })();
      } else {
        ev = this.evalSingleStochasticBranch(side, act, hasHemo, 7, 6, isDetFirst ? detBaselineWinProb : null);
      }

      if (ev > bestEv + 1e-6) {
        bestEv = ev;
        bestAct = act;
      }
    }

    if (!bestAct) return { first: null, queue: [] };
    if (detFirst && actKey(bestAct) === detFirstKey && !this.classifyStochasticAction(side, bestAct).hasCrit) {
      return { first: bestAct, queue: detSeq.slice(1) };
    }
    return { first: bestAct, queue: [] };
  }

  evalSingleStochasticBranch(side, act, hasHemo, contWidth = 7, contDepth = 6, noCritFloor = null) {
    // Branch 1 (80%): Non-Crit realized state -> optimal continuation!
    let pNo = noCritFloor;
    if (pNo === null) {
      const sNo = this.cloneForSearch(side, 'expectimax');
      sNo._forceCrit = false;
      sNo._forceHemoExec = false;
      sNo.applySearchAction(side, act);
      pNo = sNo.evalBestContinuationWinProb(side, contWidth, contDepth);
    }

    if (!hasHemo) {
      // Branch 2 (20%): Crit realized state -> optimal continuation!
      const sCr = this.cloneForSearch(side, 'expectimax');
      sCr._forceCrit = true;
      sCr._forceHemoExec = false;
      sCr.applySearchAction(side, act);
      const pCr = sCr.evalBestContinuationWinProb(side, contWidth, contDepth);
      return 0.80 * pNo + 0.20 * pCr;
    }

    // Branch 2 (18%): Crit + Hemorrhage bleed (+1 stack, survive) -> optimal continuation!
    const sHemo = this.cloneForSearch(side, 'expectimax');
    sHemo._forceCrit = true;
    sHemo._forceHemoExec = false;
    sHemo.applySearchAction(side, act);
    const pHemo = sHemo.evalBestContinuationWinProb(side, contWidth, contDepth);

    // Branch 3 (2%): Crit + Hemorrhage 10% INSTANT EXECUTION! -> optimal continuation!
    const sExec = this.cloneForSearch(side, 'expectimax');
    sExec._forceCrit = true;
    sExec._forceHemoExec = true;
    sExec.applySearchAction(side, act);
    const pExec = sExec.evalBestContinuationWinProb(side, contWidth, contDepth);

    return 0.80 * pNo + 0.18 * pHemo + 0.02 * pExec;
  }

  generateBeamCandidates(side) {
    const me = this.players[side];
    const oppSide = this.otherSide(side);
    const opp = this.players[oppSide];
    const out = [];

    // Deduplicate identical card IDs in hand at same cost so we don't branch twice on 2 Fireballs
    const seenCardKey = new Set();
    for (const card of me.hand) {
      if (!this.canPlayCard(side, card)) continue;
      const ck = `${card.id}:${card.cost}:${card.isMini ? 1 : 0}:${card.forged ? 1 : 0}:${card.infused ? 1 : 0}`;
      if (seenCardKey.has(ck)) continue;
      seenCardKey.add(ck);

      if (!card.def.needsTarget) {
        if (card.type === 'minion' && card.def?.magnetic) {
          const mechs = me.board.filter(m => !m.isLocation && !m.dormantTurns && m.tribe === 'mech').slice(0, 2);
          for (const mk of mechs) out.push({ kind: 'play_card', cardUid: card.uid, target: { kind: 'minion', side, uid: mk.uid }, cardId: card.id });
          if (me.board.length < 7) out.push({ kind: 'play_card', cardUid: card.uid, target: null, cardId: card.id });
        } else {
          out.push({ kind: 'play_card', cardUid: card.uid, target: null, cardId: card.id });
        }
      } else {
        const valid = this.getValidSpellTargets(side, card.def.targetFilter);
        if (card.type === 'minion' && valid.length === 0) {
          out.push({ kind: 'play_card', cardUid: card.uid, target: null, cardId: card.id });
        } else if (card.def.battlecry?.type === 'target_heal') {
          const hurtAllies = [...me.board]
            .filter(m => !m.isLocation && !m.dormantTurns && m.hp < m.maxHp)
            .sort((a, b) => this.scoreMinionThreat(b) - this.scoreMinionThreat(a))
            .slice(0, 2);
          for (const ally of hurtAllies) {
            out.push({ kind: 'play_card', cardUid: card.uid, target: { kind: 'minion', side, uid: ally.uid }, cardId: card.id });
          }
          if (me.hp < me.maxHp || hurtAllies.length === 0) {
            out.push({ kind: 'play_card', cardUid: card.uid, target: { kind: 'hero', side }, cardId: card.id });
          }
        } else if (card.def.targetFilter === 'friendly_minion') {
          const ownValid = me.board.filter(m => valid.some(v => v.kind === 'minion' && v.uid === m.uid));
          if (card.def.effect?.type === 'human_sacrifice') {
            if (this.voidField) continue;
            const sacCand = [...ownValid].sort((a, b) => (a.atk - b.atk) || (b.hp - a.hp)).slice(0, 1);
            for (const ally of sacCand) {
              out.push({ kind: 'play_card', cardUid: card.uid, target: { kind: 'minion', side, uid: ally.uid }, cardId: card.id });
            }
            continue;
          }
          const topAllies = [...ownValid]
            .sort((a, b) => ((b.attacksLeft > 0 ? 8 : 0) + (b.divineShield ? 6 : 0) + b.atk) - ((a.attacksLeft > 0 ? 8 : 0) + (a.divineShield ? 6 : 0) + a.atk))
            .slice(0, 2);
          for (const ally of topAllies) {
            out.push({ kind: 'play_card', cardUid: card.uid, target: { kind: 'minion', side, uid: ally.uid }, cardId: card.id });
          }
        } else {
          // Enemy hero (if legal) + up to top 3 enemy minions by threat/killability
          if (valid.some(v => v.kind === 'hero' && v.side === oppSide)) {
            out.push({ kind: 'play_card', cardUid: card.uid, target: { kind: 'hero', side: oppSide }, cardId: card.id });
          }
          const oppMinions = opp.board
            .filter(m => valid.some(v => v.kind === 'minion' && v.uid === m.uid))
            .sort((a, b) => this.scoreMinionThreat(b) - this.scoreMinionThreat(a))
            .slice(0, 3);
          for (const em of oppMinions) {
            out.push({ kind: 'play_card', cardUid: card.uid, target: { kind: 'minion', side: oppSide, uid: em.uid }, cardId: card.id });
          }
        }
      }
    }

    // Minion attacks: for each ready minion (deduping identical stats/keywords), try face + up to 3 best minion targets
    const seenAttacker = new Set();
    for (const m of me.board) {
      if (m.attacksLeft <= 0 || m.frozen || m.atk <= 0) continue;
      const ak = `${m.id}:${m.atk}:${m.hp}:${m.divineShield ? 1 : 0}:${m.rushTurnOnly ? 1 : 0}`;
      if (seenAttacker.has(ak)) continue;
      seenAttacker.add(ak);

      const valid = this.getValidAttackTargets(side, m.rushTurnOnly);
      if (valid.some(v => v.kind === 'hero' && v.side === oppSide)) {
        out.push({ kind: 'attack', attackerRef: { kind: 'minion', uid: m.uid }, target: { kind: 'hero', side: oppSide } });
      }
      const mTargets = valid
        .filter(v => v.kind === 'minion')
        .map(v => opp.board.find(x => x.uid === v.uid))
        .filter(Boolean)
        .sort((a, b) => {
          const sa = (!a.divineShield && a.hp <= m.atk ? 18 : 0) + (a.divineShield && m.atk <= 2 ? 12 : 0) + this.scoreMinionThreat(a);
          const sb = (!b.divineShield && b.hp <= m.atk ? 18 : 0) + (b.divineShield && m.atk <= 2 ? 12 : 0) + this.scoreMinionThreat(b);
          return sb - sa;
        })
        .slice(0, 3);
      for (const t of mTargets) {
        out.push({ kind: 'attack', attackerRef: { kind: 'minion', uid: m.uid }, target: { kind: 'minion', side: oppSide, uid: t.uid } });
      }
    }

    // Hero weapon / shapeshift attack
    if (((me.weapon ? me.weapon.atk : 0) + (me.tempHeroAtk || 0)) > 0 && me.heroAttacksLeft > 0 && !me.heroFrozen) {
      const valid = this.getValidAttackTargets(side, false);
      if (valid.some(v => v.kind === 'hero' && v.side === oppSide)) {
        out.push({ kind: 'attack', attackerRef: { kind: 'hero' }, target: { kind: 'hero', side: oppSide } });
      }
      const wTargets = valid
        .filter(v => v.kind === 'minion')
        .map(v => opp.board.find(x => x.uid === v.uid))
        .filter(Boolean)
        .sort((a, b) => this.scoreMinionThreat(b) - this.scoreMinionThreat(a))
        .slice(0, 2);
      for (const t of wTargets) {
        out.push({ kind: 'attack', attackerRef: { kind: 'hero' }, target: { kind: 'minion', side: oppSide, uid: t.uid } });
      }
    }

    // Forge & Trade cards in hand
    let tradeAdded = 0;
    for (const card of me.hand) {
      if (this.canForgeCard(side, card)) {
        out.push({ kind: 'forge_card', cardUid: card.uid, cardId: card.id });
      }
      const effC = this.getEffectiveCardCost(side, card);
      if (tradeAdded < 2 && this.canTradeCard(side, card) && (effC > me.mana || effC >= 5)) {
        out.push({ kind: 'trade_card', cardUid: card.uid, cardId: card.id });
        tradeAdded++;
      }
    }

    // Ready Locations & Titans on board
    for (const loc of me.board) {
      if (this.canActivateLocation(side, loc)) {
        out.push({ kind: 'activate_location', locUid: loc.uid });
      }
      if (this.canUseTitanAbility(side, loc)) {
        for (const ab of this.getRemainingTitanAbilities(loc)) {
          out.push({ kind: 'use_titan', minionUid: loc.uid, abilityId: ab.id });
        }
      }
    }

    // Launch Starship when docked & affordable
    if (this.canLaunchStarship(side)) {
      out.push({ kind: 'launch_starship' });
    }

    // Hero power
    const hp = this.getHeroPower(side);
    if (hp && !me.heroPowerUsed && me.mana >= hp.cost && !((hp.id === 'hp_reinforce' || hp.id === 'hp_totemic_call' || hp.id === 'hp_dk_paladin' || hp.id === 'hp_ghoul_charge' || hp.id === 'hp_dk_deathknight') && me.board.length >= 7)) {
      if (!hp.needsTarget) {
        out.push({ kind: 'hero_power', target: null });
      } else if (hp.effect.type === 'heal_target') {
        if (me.hp < me.maxHp) out.push({ kind: 'hero_power', target: { kind: 'hero', side } });
        const hurt = me.board.filter(m => m.hp < m.maxHp).sort((a, b) => this.scoreMinionThreat(b) - this.scoreMinionThreat(a)).slice(0, 2);
        for (const t of hurt) out.push({ kind: 'hero_power', target: { kind: 'minion', side, uid: t.uid } });
      } else {
        out.push({ kind: 'hero_power', target: { kind: 'hero', side: oppSide } });
        const hpTargets = [...opp.board]
          .sort((a, b) => {
            const pwr = me.perks?.heroPowerPower || 1;
            const sa = (a.divineShield ? 20 : 0) + (!a.divineShield && a.hp <= pwr ? 25 : 0) + this.scoreMinionThreat(a);
            const sb = (b.divineShield ? 20 : 0) + (!b.divineShield && b.hp <= pwr ? 25 : 0) + this.scoreMinionThreat(b);
            return sb - sa;
          })
          .slice(0, 2);
        for (const t of hpTargets) {
          out.push({ kind: 'hero_power', target: { kind: 'minion', side: oppSide, uid: t.uid } });
        }
      }
    }

    return out;
  }

  applySearchAction(side, act) {
    if (act.kind === 'play_card') this.playCard(side, act.cardUid, act.target);
    else if (act.kind === 'attack') this.performAttack(side, act.attackerRef, act.target);
    else if (act.kind === 'hero_power') this.useHeroPower(side, act.target);
    else if (act.kind === 'activate_location') this.activateLocation(side, act.locUid);
    else if (act.kind === 'use_titan') this.useTitanAbility(side, act.minionUid, act.abilityId);
    else if (act.kind === 'forge_card') this.forgeCard(side, act.cardUid);
    else if (act.kind === 'trade_card') this.tradeCard(side, act.cardUid);
    else if (act.kind === 'launch_starship') this.launchStarship(side);
  }

  stateFingerprint(side) {
    const me = this.players[side];
    const opp = this.players[this.otherSide(side)];
    const mb = me.board.map(m => m.isLocation ? `L:${m.id}:${m.dur}/${m.cooldown}` : `${m.id}:${m.atk}/${m.hp}/${m.attacksLeft}/${m.divineShield ? 1 : 0}/${m.reborn ? 1 : 0}`).join(',');
    const ob = opp.board.map(m => m.isLocation ? `L:${m.id}:${m.dur}` : `${m.id}:${m.atk}/${m.hp}/${m.divineShield ? 1 : 0}/${m.reborn ? 1 : 0}`).join(',');
    const infCnt = me.hand.filter(c => c.infused).length;
    const ssKey = `${me.starship?.pieces?.length || 0}:${me.starship?.atk || 0}/${me.starship?.hp || 0}:${me.starshipDiscount || 0}:${me.starshipLaunchedCount || 0}`;
    return `${me.mana}|${me.hp}+${me.armor}|${opp.hp}+${opp.armor}|${me.hand.length}:${infCnt}|${me.corpses || 0}|${me.heroPowerUsed ? 1 : 0}|${me.weapon ? me.weapon.atk + '/' + me.weapon.dur : ''}|${ssKey}|${mb}|${ob}`;
  }

  isActionLegalNow(side, act) {
    if (!act || act.kind === 'end_turn') return true;
    const me = this.players[side];
    const opp = this.players[this.otherSide(side)];
    if (act.kind === 'trade_card') return true;
    if (act.kind === 'launch_starship') {
      return this.canLaunchStarship(side);
    }
    if (act.kind === 'activate_location') {
      const loc = me.board.find(m => m.uid === act.locUid);
      return this.canActivateLocation(side, loc);
    }
    if (act.kind === 'use_titan') {
      const tm = me.board.find(m => m.uid === act.minionUid);
      return this.canUseTitanAbility(side, tm) && !(tm.titanUsed || []).includes(act.abilityId);
    }
    if (act.kind === 'forge_card') {
      const fc = me.hand.find(c => c.uid === act.cardUid);
      return this.canForgeCard(side, fc);
    }
    if (act.kind === 'trade_card') {
      const tc = me.hand.find(c => c.uid === act.cardUid);
      return this.canTradeCard(side, tc);
    }
    if (act.kind === 'play_card') {
      const c = me.hand.find(x => x.uid === act.cardUid);
      if (!c || !this.canPlayCard(side, c)) return false;
      if (c.type === 'minion' && me.board.length >= 7) {
        const hasMagHost = !!(c.def?.magnetic && act.target?.kind === 'minion' && act.target.side === side
          && me.board.some(m => m.uid === act.target.uid && !m.isLocation && !m.dormantTurns && m.tribe === 'mech'));
        if (!hasMagHost) return false;
      }
      if (c.def.needsTarget && act.target?.kind === 'minion') {
        const tgtSide = this.players[act.target.side];
        if (!tgtSide?.board.some(m => m.uid === act.target.uid && !m.isLocation)) return false;
      }
      return true;
    }
    if (act.kind === 'attack') {
      if (act.attackerRef.kind === 'hero') {
        const atk = (me.weapon ? me.weapon.atk : 0) + (me.tempHeroAtk || 0);
        if (atk <= 0 || me.heroAttacksLeft <= 0 || me.heroFrozen) return false;
        const valid = this.getValidAttackTargets(side, false);
        return valid.some(v => v.kind === act.target.kind && v.uid === act.target.uid);
      }
      const m = me.board.find(x => x.uid === act.attackerRef.uid);
      if (!m || m.isLocation || m.attacksLeft <= 0 || m.frozen || m.atk <= 0) return false;
      const valid = this.getValidAttackTargets(side, m.rushTurnOnly);
      return valid.some(v => v.kind === act.target.kind && v.uid === act.target.uid);
    }
    if (act.kind === 'hero_power') {
      const hp = this.getHeroPower(side);
      if (!hp || me.heroPowerUsed || me.mana < hp.cost) return false;
      if ((hp.id === 'hp_reinforce' || hp.id === 'hp_totemic_call' || hp.id === 'hp_dk_paladin' || hp.id === 'hp_ghoul_charge' || hp.id === 'hp_dk_deathknight') && me.board.length >= 7) return false;
      if (hp.needsTarget && act.target?.kind === 'minion') {
        const tgtSide = this.players[act.target.side];
        if (!tgtSide?.board.some(m => m.uid === act.target.uid && !m.isLocation)) return false;
      }
      return true;
    }
    return false;
  }

  actionTriggersRngOrDraw(side, act, stochasticEV = true) {
    if (!act) return false;
    if (act.kind === 'trade_card') return true;
    if (act.kind === 'launch_starship') {
      const ss = this.players[side]?.starship;
      if (!ss) return false;
      if ((ss.launchEffects || []).some(le => le.type === 'draw')) return true;
      if (stochasticEV && (ss.keywords || []).includes('critical')) return true;
      return false;
    }
    if (act.kind === 'hero_power') {
      const id = this.getHeroPower(side)?.id;
      return id === 'hp_life_tap' || id === 'hp_totemic_call' || id === 'hp_dk_hunter' || id === 'hp_dk_shaman';
    }
    if (stochasticEV && act.kind === 'attack') {
      const me = this.players[side];
      const opp = this.players[this.otherSide(side)];
      if (act.attackerRef.kind === 'hero' && me.weapon?.critical) return true;
      if (act.attackerRef.kind === 'minion') {
        const m = me.board.find(x => x.uid === act.attackerRef.uid);
        if (m?.critical) return true;
      }
      if (act.target?.kind === 'minion') {
        const defM = opp.board.find(x => x.uid === act.target.uid);
        if (defM?.critical) return true;
      }
      return false;
    }
    if (act.kind !== 'play_card') return false;
    const c = this.players[side].hand.find(x => x.uid === act.cardUid);
    if (!c) return true;
    if (stochasticEV && (c.keywords || c.def?.keywords || []).includes('critical')) return true;
    const ef = c.def.effect?.type;
    const bc = c.def.battlecry?.type;
    const cbc = c.def.comboBattlecry?.type;
    const finDrawOrEx = !!(c.def?.finale && (c.def.finale.draw || c.def.finale.excavate) && this.canTriggerFinale(side, c));
    return finDrawOrEx
      || ['draw', 'armor_draw', 'aoe_draw', 'discover', 'brawl', 'heal_and_draw', 'buff_and_draw', 'mortal_coil', 'quick_shot', 'ultimate_infestation', 'animal_companion', 'human_sacrifice', 'draw_discount', 'excavate'].includes(ef)
      || ['draw', 'discover', 'humility_random', 'silence_random', 'add_card', 'heal_and_draw', 'highlander_wish', 'highlander_dragons', 'yogg_storm', 'cthun_blast', 'excavate', 'aoe_and_draw'].includes(bc)
      || ['random_enemy_dmg_draw'].includes(cbc)
      || !!(c.def?.effect?.draw && ['build_starship', 'discount_starship'].includes(ef))
      || !!(c.def?.battlecry?.draw && ['build_starship', 'discount_starship'].includes(bc));
  }

  planBestTurnSequence(side, beamWidth = 10, stochasticEV = true, maxDepth = 7) {
    const root = this.cloneForSearch(side, stochasticEV);
    let bestScore = root.evalBoardState(side, 0);
    let bestSeq = [];

    let beam = [{ state: root, seq: [], score: bestScore }];

    for (let depth = 0; depth < maxDepth; depth++) {
      const nextMap = new Map();

      for (const node of beam) {
        if (node.state.phase === 'ended') continue;
        const cands = node.state.generateBeamCandidates(side);
        for (const act of cands) {
          const ns = node.state.cloneForSearch(side, stochasticEV);
          ns.applySearchAction(side, act);
          const sc = ns.evalBoardState(side, depth + 1);
          const seq = [...node.seq, act];

          if (sc > bestScore) {
            bestScore = sc;
            bestSeq = seq;
          }
          if (ns.phase === 'ended' && ns.winner === side) {
            // Immediate lethal sequence found!
            return seq;
          }
          const fp = ns.stateFingerprint(side);
          const prev = nextMap.get(fp);
          if (!prev || sc > prev.score) {
            nextMap.set(fp, { state: ns, seq, score: sc });
          }
        }
      }

      if (nextMap.size === 0) break;
      beam = [...nextMap.values()].sort((a, b) => b.score - a.score).slice(0, beamWidth);
    }

    return bestSeq;
  }

  // AI 3.0 Guaranteed Lethal Pre-Solver: handles Taunt-breaking, buffs, Locations, Titans & burst up to 38 HP!
  findGuaranteedLethalSequence(side, maxDepth = 7) {
    const me = this.players[side];
    const opp = this.players[this.otherSide(side)];
    const oppEffHp = opp ? (opp.hp + opp.armor) : 99;
    if (!opp || oppEffHp > 38) return null;

    // Fast O(1) upper-bound burst pre-check so non-lethal turns cost < 0.01ms!
    let boardBurst = 0;
    let readyTitan = false;
    for (const m of me.board) {
      if (m.isLocation) { if (this.canActivateLocation(side, m)) boardBurst += 5; continue; }
      if (m.isTitan && this.canUseTitanAbility(side, m)) readyTitan = true;
      if (m.attacksLeft > 0 && !m.frozen && !m.rushTurnOnly && m.atk > 0) boardBurst += m.atk * m.attacksLeft;
    }
    const heroAtk = (me.weapon ? me.weapon.atk : 0) + (me.tempHeroAtk || 0);
    if (heroAtk > 0 && me.heroAttacksLeft > 0 && !me.heroFrozen) boardBurst += heroAtk * me.heroAttacksLeft;
    const availMana = me.mana + (me.hand.some(c => c.id === 'the_coin') ? 1 : 0);
    let playableCards = 0;
    for (const c of me.hand) { if (c.cost <= availMana) playableCards++; }
    const upperBound = boardBurst + (readyTitan ? 14 : 0) + (this.canLaunchStarship(side) ? 14 : 0) + (!me.heroPowerUsed ? 4 : 0) + Math.min(28, playableCards * 9);
    if (upperBound < oppEffHp) return null;

    const root = this.cloneForSearch(side, false);
    const seen = new Set();
    let frontier = [{ state: root, seq: [] }];
    for (let d = 0; d < maxDepth; d++) {
      const next = [];
      for (const node of frontier) {
        const oppSt = node.state.players[node.state.otherSide(side)];
        const tauntUids = new Set(
          oppSt.board
            .filter(m => !m.isLocation && !m.dormantTurns && !m.stealth && m.taunt && m.hp > 0)
            .map(m => m.uid)
        );
        const hasTaunt = tauntUids.size > 0;
        const cands = node.state.generateBeamCandidates(side).filter(act =>
          act.kind === 'launch_starship' ||
          act.kind === 'use_titan' ||
          act.kind === 'activate_location' ||
          act.kind === 'hero_power' ||
          (act.kind === 'attack' && (act.target?.kind === 'hero' || (hasTaunt && act.target?.kind === 'minion' && tauntUids.has(act.target.uid)))) ||
          (act.kind === 'play_card' && (
            !act.target ||
            act.target.kind === 'hero' ||
            (act.target.kind === 'minion' && act.target.side === side) ||
            (hasTaunt && act.target.kind === 'minion' && tauntUids.has(act.target.uid))
          ))
        );
        for (const act of cands) {
          const ns = node.state.cloneForSearch(side, false);
          ns.applySearchAction(side, act);
          const seq = [...node.seq, act];
          if (ns.phase === 'ended' && ns.winner === side) return seq;
          const fp = ns.stateFingerprint(side);
          if (!seen.has(fp)) {
            seen.add(fp);
            const oppNs = ns.players[ns.otherSide(side)];
            const remTaunts = oppNs.board.filter(m => !m.isLocation && !m.dormantTurns && !m.stealth && m.taunt && m.hp > 0).length;
            const lethalPrio = -(oppNs.hp + oppNs.armor) - remTaunts * 8;
            next.push({ state: ns, seq, prio: lethalPrio });
          }
        }
      }
      if (!next.length) break;
      next.sort((a, b) => b.prio - a.prio);
      frontier = next.slice(0, 24);
    }
    return null;
  }

  getBeamSearchAction(side, beamWidth = 10, stochasticMode = 'expectimax') {
    const useStoch = stochasticMode !== false;
    if (this._planCache && this._planCache.side === side && this._planCache.turn === this.turnNumber && this._planCache.queue.length > 0) {
      const next = this._planCache.queue.shift();
      if (this.isActionLegalNow(side, next)) {
        if (this.actionTriggersRngOrDraw(side, next, useStoch)) this._planCache = null;
        return next;
      }
      this._planCache = null;
    }

    // AI 3.0 Taunt-Breaking Guaranteed Lethal Pre-Check!
    const lethalSeq = this.findGuaranteedLethalSequence(side, 7);
    if (lethalSeq && lethalSeq.length > 0 && this.isActionLegalNow(side, lethalSeq[0])) {
      if (lethalSeq.length > 1) this._planCache = { side, turn: this.turnNumber, queue: lethalSeq.slice(1) };
      return lethalSeq[0];
    }

    let first = null;
    let queue = [];
    if (stochasticMode === 'expectimax' || stochasticMode === 'calibrated' || stochasticMode === true) {
      const res = this.pickBestExpectimaxFirstAction(side, beamWidth);
      first = res.first;
      queue = res.queue || [];
    } else {
      const seq = this.planBestTurnSequence(side, beamWidth, false, 7);
      first = seq[0] || null;
      queue = seq.slice(1);
    }

    if (!first || !this.isActionLegalNow(side, first)) return { kind: 'end_turn' };
    if (queue.length > 0 && !this.actionTriggersRngOrDraw(side, first, useStoch)) {
      this._planCache = { side, turn: this.turnNumber, queue };
    } else {
      this._planCache = null;
    }
    return first;
  }

  addHistory(msg, side = null) {
    if (this.isSearchSim) return;
    const resolvedSide = side || this.activeSide || 'system';
    this.history.unshift({ turn: this.turnNumber, side: resolvedSide, msg });
    if (this.history.length > 120) this.history.pop();
  }
}
