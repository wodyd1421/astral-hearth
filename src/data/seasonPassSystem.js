// ASTRAL HEARTH — Update 18 (v6.7): Season Pass Reward Track (Lv.1 → Lv.30) & Automatic XP Progression!
import { COLLECTIBLE_CARDS } from './cards.js';
import { getOwnedCount } from './collectionSystem.js';

export const XP_PER_LEVEL = 100;
export const MAX_PASS_LEVEL = 80;

export const SEASON_PASS_TIERS = Array.from({ length: MAX_PASS_LEVEL }, (_, idx) => {
  const lv = idx + 1;
  if (lv === 5) return { level: lv, type: 'skin', skinId: 'icecrown', label: '❄️ 전장 스킨: 얼음왕관 성채' };
  if (lv === 10) return { level: lv, type: 'legendary', label: '🌟 무작위 미보유 전설 카드 1장!' };
  if (lv === 12) return { level: lv, type: 'cardback', cardBackId: 'blood', label: '🃏 카드 뒷면: 선혈의 서약' };
  if (lv === 15) return { level: lv, type: 'skin', skinId: 'void', label: '🌌 전장 스킨: 공허의 심연' };
  if (lv === 18) return { level: lv, type: 'cardback', cardBackId: 'void', label: '🃏 카드 뒷면: 공허 균열' };
  if (lv === 20) return { level: lv, type: 'legendary', label: '🌟 무작위 미보유 전설 카드 1장!' };
  if (lv === 22) return { level: lv, type: 'skin', skinId: 'solar', label: '☀️ 전장 스킨: 황금 태양신전' };
  if (lv === 25) return { level: lv, type: 'skin', skinId: 'blood_arena', label: '🩸 전장 스킨: 선혈 투기장' };
  if (lv === 28) return { level: lv, type: 'cardback', cardBackId: 'arena12', label: '🃏 카드 뒷면: 12승 제왕' };
  if (lv === 30) return { level: lv, type: 'grand', gold: 500, dust: 400, label: '👑 Lv.30 마스터 보상: 500G + 400가루 + 전설 카드!' };
  if (lv === 33) return { level: lv, type: 'cardback', cardBackId: 'illidari', label: '🟣 카드 뒷면: 일리다리 문장' };
  if (lv === 35) return { level: lv, type: 'skin', skinId: 'titan_sky', label: '⚜️ 전장 스킨: 티탄 천공신전' };
  if (lv === 38) return { level: lv, type: 'cardback', cardBackId: 'titan_awake', label: '⚜️ 카드 뒷면: 티탄 각성' };
  if (lv === 40) return { level: lv, type: 'legendary', label: '🌟 무작위 미보유 전설(티탄 포함!) 1장!' };
  if (lv === 42) return { level: lv, type: 'skin', skinId: 'fel_rift', label: '🟣 전장 스킨: 지옥불 균열' };
  if (lv === 44) return { level: lv, type: 'cardback', cardBackId: 'bg_champ', label: '♟️ 카드 뒷면: 전장 챔피언' };
  if (lv === 46) return { level: lv, type: 'skin', skinId: 'clockwork_forge', label: '⚙️ 전장 스킨: 기계 태엽공방' };
  if (lv === 48) return { level: lv, type: 'cardback', cardBackId: 'grand_prix', label: '🏆 카드 뒷면: 그랑프리 트로피' };
  if (lv === 50) return { level: lv, type: 'grand', gold: 1200, dust: 900, label: '⚜️ Lv.50 GENESIS 최종 보상: 1,200G + 900가루 + 전설 카드!' };
  if (lv === 55) return { level: lv, type: 'skin', skinId: 'expedition_mine', label: '⛏️ 전장 스킨: 성계 수정 광산' };
  if (lv === 60) return { level: lv, type: 'grand', gold: 1500, dust: 1000, cardBackId: 'expedition_gold', label: '⛏️ Lv.60 EXPEDITION 최종 보상: 1,500G + 1,000가루 + 아제라이트 보물 뒷면 + 전설 카드!' };
  if (lv === 65) return { level: lv, type: 'skin', skinId: 'great_dark_nebula', label: '🌌 전장 스킨: 끝없는 어둠 성운' };
  if (lv === 70) return { level: lv, type: 'legendary', label: '🌟 무작위 미보유 전설(끝없는 어둠 포함!) 1장!' };
  if (lv === 75) return { level: lv, type: 'cardback', cardBackId: 'starship_admiral', label: '🚀 카드 뒷면: 성계 제독 함선' };
  if (lv === 80) return { level: lv, type: 'grand', gold: 2000, dust: 1500, cardBackId: 'great_dark', label: '🌌 Lv.80 GREAT DARK 최종 보상: 2,000G + 1,500가루 + 끝없는 어둠 뒷면 + 전설 카드!' };
  if (lv % 4 === 0) return { level: lv, type: 'ticket', amount: 1, gold: 100, label: '🎟️ 무료 투기장 티켓 + 🪙 100G' };
  if (lv % 2 === 0) return { level: lv, type: 'dust', amount: 60 + lv * 5, label: `✨ 가루 +${60 + lv * 5}` };
  return { level: lv, type: 'gold', amount: 80 + lv * 6, label: `🪙 골드 +${80 + lv * 6}G` };
});

export function ensureSeasonPassProfile(profile) {
  if (!profile.seasonPass) {
    profile.seasonPass = { xp: 0, claimedLevels: [] };
  }
  if (!Array.isArray(profile.seasonPass.claimedLevels)) profile.seasonPass.claimedLevels = [];
  if (!profile.cosmetics) {
    profile.cosmetics = {
      cardBack: 'classic',
      ownedCardBacks: ['classic'],
      boardSkin: 'tavern',
      ownedBoardSkins: ['tavern'],
      bgmTrack: 'lute'
    };
  }
  if (!Array.isArray(profile.cosmetics.ownedCardBacks)) profile.cosmetics.ownedCardBacks = ['classic'];
  if (!Array.isArray(profile.cosmetics.ownedBoardSkins)) profile.cosmetics.ownedBoardSkins = ['tavern'];
  return profile.seasonPass;
}

export function getSeasonPassLevel(profile) {
  const sp = ensureSeasonPassProfile(profile);
  const level = Math.min(MAX_PASS_LEVEL, Math.floor((sp.xp || 0) / XP_PER_LEVEL) + 1);
  const currXp = level >= MAX_PASS_LEVEL ? XP_PER_LEVEL : (sp.xp || 0) % XP_PER_LEVEL;
  return { level, currXp, nextXp: XP_PER_LEVEL, totalXp: sp.xp || 0 };
}

export function grantSeasonXp(profile, amount) {
  const sp = ensureSeasonPassProfile(profile);
  if (!amount || amount <= 0) return getSeasonPassLevel(profile);
  sp.xp = (sp.xp || 0) + Math.round(amount);
  return getSeasonPassLevel(profile);
}

export function countUnclaimedPassRewards(profile) {
  const sp = ensureSeasonPassProfile(profile);
  const { level } = getSeasonPassLevel(profile);
  let cnt = 0;
  for (let lv = 1; lv <= level; lv++) {
    if (!sp.claimedLevels.includes(lv)) cnt++;
  }
  return cnt;
}

function grantRandomLegendary(profile) {
  const unowned = COLLECTIBLE_CARDS.filter(c => c.rarity === 'legendary' && getOwnedCount(profile, c.id) === 0);
  const pool = unowned.length > 0 ? unowned : COLLECTIBLE_CARDS.filter(c => c.rarity === 'legendary');
  if (pool.length === 0) return null;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  profile.collection = profile.collection || {};
  profile.collection[pick.id] = Math.max(1, profile.collection[pick.id] || 0);
  return pick;
}

export function claimSeasonPassTier(profile, level) {
  const sp = ensureSeasonPassProfile(profile);
  const info = getSeasonPassLevel(profile);
  if (level > info.level || sp.claimedLevels.includes(level)) return { ok: false, msg: '수령 불가' };
  const tier = SEASON_PASS_TIERS.find(t => t.level === level);
  if (!tier) return { ok: false, msg: '존재하지 않는 단계' };

  sp.claimedLevels.push(level);
  let msg = `Lv.${level} 보상 수령 완료! `;
  if (tier.type === 'gold') {
    profile.gold += tier.amount;
    msg += `🪙 +${tier.amount}G`;
  } else if (tier.type === 'dust') {
    profile.dust += tier.amount;
    msg += `✨ +${tier.amount} 가루`;
  } else if (tier.type === 'ticket') {
    profile.freeArenaTickets = (profile.freeArenaTickets || 0) + tier.amount;
    profile.gold += tier.gold || 0;
    msg += `🎟️ 투기장 티켓 +${tier.amount} & 🪙 +${tier.gold}G`;
  } else if (tier.type === 'skin') {
    if (!profile.cosmetics.ownedBoardSkins.includes(tier.skinId)) profile.cosmetics.ownedBoardSkins.push(tier.skinId);
    profile.cosmetics.boardSkin = tier.skinId;
    msg += `${tier.label} 해금 & 자동 장착!`;
  } else if (tier.type === 'cardback') {
    if (!profile.cosmetics.ownedCardBacks.includes(tier.cardBackId)) profile.cosmetics.ownedCardBacks.push(tier.cardBackId);
    profile.cosmetics.cardBack = tier.cardBackId;
    msg += `${tier.label} 해금 & 자동 장착!`;
  } else if (tier.type === 'legendary') {
    const leg = grantRandomLegendary(profile);
    msg += leg ? `🌟 전설 [${leg.name}] 획득!` : '✨ +400 가루!';
  } else if (tier.type === 'grand') {
    profile.gold += tier.gold;
    profile.dust += tier.dust;
    if (tier.cardBackId) {
      if (!profile.cosmetics.ownedCardBacks.includes(tier.cardBackId)) profile.cosmetics.ownedCardBacks.push(tier.cardBackId);
      profile.cosmetics.cardBack = tier.cardBackId;
    }
    const leg = grantRandomLegendary(profile);
    msg += `👑 ${tier.gold}G + ${tier.dust}가루${tier.cardBackId ? ' + 카드 뒷면' : ''} + 전설 [${leg?.name || '보너스'}]!`;
  }
  return { ok: true, msg };
}
