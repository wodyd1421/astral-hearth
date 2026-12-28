// ASTRAL HEARTH — Update 5 (v7.4): 8-Player Knockout Conquest Grand Prix Tournament!
// 3 Leagues (Open Cup, Astral Masters, World Championship), 3-Deck Lineup + 1-Ban + Bo3 Conquest Rules!
import { CLASSES, COLLECTIBLE_CARDS, DEFAULT_DECKS } from './cards.js';
import { getOwnedCount } from './collectionSystem.js';

export const TOURNAMENT_LEAGUES = [
  {
    id: 'open_cup',
    name: '🥉 여관 오픈 컵',
    badge: 'LEAGUE I · GOLD~PLAT',
    color: '#e5a94c',
    entryFee: 100,
    diffs: ['gold', 'platinum', 'platinum'],
    elos: [1250, 1380, 1480],
    rewardGold: 420,
    rewardDust: 250,
    grantLegendary: false,
    desc: '8강→4강→결승 Bo3 정복전! 입문자부터 중급자까지 즐길 수 있는 여관 공식 컵대회!'
  },
  {
    id: 'masters',
    name: '💎 아스트랄 마스터즈',
    badge: 'LEAGUE II · DIA~LEGEND',
    color: '#6ec6ff',
    entryFee: 200,
    diffs: ['diamond', 'diamond', 'legend'],
    elos: [1625, 1720, 1860],
    rewardGold: 850,
    rewardDust: 520,
    grantLegendary: true,
    desc: '딥서치 AI 강자들이 모이는 마스터즈 리그! 우승 시 🪙 850G + ✨ 520가루 + 🌟 미보유 전설 1장!'
  },
  {
    id: 'worlds',
    name: '👁️ 성계 월드 챔피언십',
    badge: 'LEAGUE III · GM~CELESTIAL',
    color: '#ff70c8',
    entryFee: 300,
    diffs: ['grandmaster', 'challenger', 'mythic'],
    elos: [2020, 2415, 2700],
    rewardGold: 1600,
    rewardDust: 1000,
    grantLegendary: true,
    titleUnlock: '🏆 월드 챔피언',
    desc: '최정상 그랜드마스터~신화급 AI와 겨루는 최종 무대! 우승 시 1,600G + 1,000가루 + 전설 + 한정 칭호!'
  }
];

const AI_PRO_NAMES = [
  '그랜드마스터 시온', '별빛 천재 유나', '선혈의 제왕 카인', '공허 학자 제라드',
  '서리 군주 발렌틴', '성광 기수 에리카', '추방자 마스터 레이븐'
];

function pick3RandomClasses() {
  const all = Object.keys(CLASSES).filter(k => !CLASSES[k].isBossOnly);
  return [...all].sort(() => Math.random() - 0.5).slice(0, 3);
}

export function ensureTournamentProfile(profile) {
  if (!profile.tournament || typeof profile.tournament !== 'object') {
    profile.tournament = { trophies: { open_cup: 0, masters: 0, worlds: 0 }, totalWins: 0, activeRun: null };
  }
  if (!profile.tournament.trophies) profile.tournament.trophies = { open_cup: 0, masters: 0, worlds: 0 };
  return profile.tournament;
}

export function startTournamentDraft(profile, leagueId) {
  const tp = ensureTournamentProfile(profile);
  const lg = TOURNAMENT_LEAGUES.find(l => l.id === leagueId) || TOURNAMENT_LEAGUES[0];
  if ((profile.gold || 0) < lg.entryFee) return { ok: false, msg: `골드가 부족합니다 (${lg.entryFee}G 필요)` };
  profile.gold -= lg.entryFee;
  tp.activeRun = {
    leagueId: lg.id,
    status: 'pick_lineup', // 'pick_lineup' | 'ban_phase' | 'pick_deck' | 'champion' | 'eliminated'
    myLineup: ['mage', 'paladin', 'demonhunter'],
    myDeckSlots: {},
    round: 0, // 0=8강, 1=4강, 2=결승
    bracket: null,
    currentMatch: null
  };
  return { ok: true, run: tp.activeRun };
}

export function confirmTournamentLineup(profile, lineup3, deckSlotsMap = null) {
  const tp = ensureTournamentProfile(profile);
  const run = tp.activeRun;
  if (!run || !Array.isArray(lineup3) || lineup3.length !== 3) return { ok: false, msg: '서로 다른 3개 직업을 선택하세요!' };
  const uniq = [...new Set(lineup3)];
  if (uniq.length !== 3) return { ok: false, msg: '중복 없이 3개 직업을 골라주세요!' };
  run.myLineup = uniq;
  const resolvedSlots = {};
  for (const cid of uniq) {
    const picked = deckSlotsMap && typeof deckSlotsMap[cid] === 'number'
      ? deckSlotsMap[cid]
      : (typeof run.myDeckSlots?.[cid] === 'number' ? run.myDeckSlots[cid] : (profile.activeDeckSlot?.[cid] || 0));
    resolvedSlots[cid] = Math.max(0, Math.min(4, picked));
  }
  run.myDeckSlots = resolvedSlots;

  const bots = [...AI_PRO_NAMES].sort(() => Math.random() - 0.5).map((name, i) => ({
    id: `tbot_${i}`, name, lineup: pick3RandomClasses()
  }));

  run.bracket = {
    qf: [
      { p1: { id: 'player', name: '🔵 나 (PLAYER)', lineup: uniq }, p2: bots[0], winner: null },
      { p1: bots[1], p2: bots[2], winner: bots[1] },
      { p1: bots[3], p2: bots[4], winner: bots[3] },
      { p1: bots[5], p2: bots[6], winner: bots[6] }
    ],
    sf: [
      { p1: null, p2: bots[1], winner: null },
      { p1: bots[3], p2: bots[6], winner: bots[6] }
    ],
    final: { p1: null, p2: bots[6], winner: null }
  };

  setupRoundMatch(run, 0);
  return { ok: true, run };
}

function setupRoundMatch(run, roundIdx) {
  run.round = roundIdx;
  const opp = roundIdx === 0 ? run.bracket.qf[0].p2
    : roundIdx === 1 ? run.bracket.sf[0].p2
      : run.bracket.final.p2;
  run.currentMatch = {
    roundIdx,
    roundName: roundIdx === 0 ? '8강 (Quarterfinals)' : roundIdx === 1 ? '4강 (Semifinals)' : '결승전 (Grand Finals)',
    oppName: opp.name,
    oppLineup: [...opp.lineup],
    myBanned: null,
    oppBanned: null,
    myWonDecks: [],
    oppWonDecks: [],
    myScore: 0,
    oppScore: 0,
    lastGameClass: null,
    lastOppClass: null
  };
  run.status = 'ban_phase';
}

export function submitTournamentBan(profile, banOppClass) {
  const run = ensureTournamentProfile(profile).activeRun;
  if (!run?.currentMatch || run.status !== 'ban_phase') return { ok: false };
  const cm = run.currentMatch;
  if (!cm.oppLineup.includes(banOppClass)) return { ok: false };
  cm.oppBanned = banOppClass;
  // Opponent AI bans 1 of player's 3 classes
  cm.myBanned = run.myLineup[Math.floor(Math.random() * run.myLineup.length)];
  run.status = 'pick_deck';
  return { ok: true, myBanned: cm.myBanned, oppBanned: cm.oppBanned };
}

export function createTournamentGameOptions(profile, chosenClass) {
  const run = ensureTournamentProfile(profile).activeRun;
  if (!run?.currentMatch || run.status !== 'pick_deck') return null;
  const cm = run.currentMatch;
  const lg = TOURNAMENT_LEAGUES.find(l => l.id === run.leagueId) || TOURNAMENT_LEAGUES[0];

  const myAvail = run.myLineup.filter(c => c !== cm.myBanned && !cm.myWonDecks.includes(c));
  const oppAvail = cm.oppLineup.filter(c => c !== cm.oppBanned && !cm.oppWonDecks.includes(c));
  if (!myAvail.includes(chosenClass) || oppAvail.length === 0) return null;

  const oppClass = oppAvail[Math.floor(Math.random() * oppAvail.length)];
  cm.lastGameClass = chosenClass;
  cm.lastOppClass = oppClass;

  const slotIdx = typeof run.myDeckSlots?.[chosenClass] === 'number'
    ? Math.max(0, Math.min(4, run.myDeckSlots[chosenClass]))
    : (profile.activeDeckSlot?.[chosenClass] || 0);
  const slotObj = profile.deckSlots?.[chosenClass]?.[slotIdx];
  const chosenDeckIds = (slotObj?.cards && slotObj.cards.length > 0)
    ? [...slotObj.cards]
    : (profile.customDecks?.[chosenClass]?.length > 0 ? [...profile.customDecks[chosenClass]] : [...(DEFAULT_DECKS[chosenClass] || DEFAULT_DECKS.mage)]);

  return {
    matchMode: 'tournament',
    tournamentLeagueId: lg.id,
    tournamentRoundName: `${lg.name} · ${cm.roundName} (${cm.myScore}-${cm.oppScore})`,
    playerClass: chosenClass,
    enemyClass: oppClass,
    playerDeckIds: chosenDeckIds,
    aiDifficulty: lg.diffs[Math.min(2, cm.roundIdx)] || 'diamond',
    playerElo: profile.elo,
    enemyElo: lg.elos[Math.min(2, cm.roundIdx)] || 1600,
    enemyNameOverride: cm.oppName
  };
}

export function recordTournamentGameResult(profile, didWin) {
  const tp = ensureTournamentProfile(profile);
  const run = tp.activeRun;
  if (!run?.currentMatch) return null;
  const cm = run.currentMatch;
  const lg = TOURNAMENT_LEAGUES.find(l => l.id === run.leagueId) || TOURNAMENT_LEAGUES[0];

  if (didWin) {
    cm.myScore += 1;
    if (cm.lastGameClass && !cm.myWonDecks.includes(cm.lastGameClass)) cm.myWonDecks.push(cm.lastGameClass);
  } else {
    cm.oppScore += 1;
    if (cm.lastOppClass && !cm.oppWonDecks.includes(cm.lastOppClass)) cm.oppWonDecks.push(cm.lastOppClass);
  }

  // Bo3 Conquest Match Win (2 wins!)
  if (cm.myScore >= 2) {
    if (cm.roundIdx === 0) {
      run.bracket.qf[0].winner = run.bracket.qf[0].p1;
      run.bracket.sf[0].p1 = run.bracket.qf[0].p1;
      setupRoundMatch(run, 1);
      return { matchFinished: true, advanced: true, champion: false, nextRound: '4강 진출!' };
    }
    if (cm.roundIdx === 1) {
      run.bracket.sf[0].winner = run.bracket.sf[0].p1;
      run.bracket.final.p1 = run.bracket.sf[0].p1;
      setupRoundMatch(run, 2);
      return { matchFinished: true, advanced: true, champion: false, nextRound: '결승 진출!!' };
    }
    // GRAND CHAMPION!
    run.bracket.final.winner = run.bracket.final.p1;
    run.status = 'champion';
    tp.trophies[lg.id] = (tp.trophies[lg.id] || 0) + 1;
    tp.totalWins = (tp.totalWins || 0) + 1;
    profile.gold = (profile.gold || 0) + lg.rewardGold;
    profile.dust = (profile.dust || 0) + lg.rewardDust;
    let legCard = null;
    if (lg.grantLegendary) {
      const unowned = COLLECTIBLE_CARDS.filter(c => c.rarity === 'legendary' && getOwnedCount(profile, c.id) === 0);
      const pool = unowned.length ? unowned : COLLECTIBLE_CARDS.filter(c => c.rarity === 'legendary');
      legCard = pool[Math.floor(Math.random() * pool.length)] || null;
      if (legCard) {
        profile.collection = profile.collection || {};
        profile.collection[legCard.id] = Math.max(1, profile.collection[legCard.id] || 0);
      }
    }
    run.champReward = { gold: lg.rewardGold, dust: lg.rewardDust, legName: legCard?.name || null, leagueName: lg.name };
    return { matchFinished: true, advanced: true, champion: true, reward: run.champReward };
  }

  // Bo3 Eliminated (2 losses)
  if (cm.oppScore >= 2) {
    run.status = 'eliminated';
    const consolationGold = cm.roundIdx === 2 ? Math.round(lg.rewardGold * 0.35) : cm.roundIdx === 1 ? Math.round(lg.rewardGold * 0.18) : 40;
    const consolationDust = cm.roundIdx === 2 ? 150 : cm.roundIdx === 1 ? 80 : 20;
    profile.gold = (profile.gold || 0) + consolationGold;
    profile.dust = (profile.dust || 0) + consolationDust;
    run.elimReward = { gold: consolationGold, dust: consolationDust, reached: cm.roundName };
    return { matchFinished: true, advanced: false, eliminated: true, reward: run.elimReward };
  }

  // Continue Bo3
  run.status = 'pick_deck';
  return { matchFinished: false, myScore: cm.myScore, oppScore: cm.oppScore };
}
