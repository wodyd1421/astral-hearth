// Cozy Hearthstone Tavern Main Lobby, 30-Card Deck Builder, Real Collection Pack Opener, Dust Crafting, Custom Card Forge & Elo Ladder
import { CLASSES, CARDS, COLLECTIBLE_CARDS, DEFAULT_DECKS, saveCustomCard, deleteCustomCard, getCustomCardsList, matchesCardSearchQuery } from '../data/cards.js';
import { customArt } from '../data/customArtStore.js';
import {
  DEFAULT_ELO, ELO_TIERS, FIXED_OPPONENTS, PLACEMENT_GAMES,
  ensureEloProfile, getTierForElo, getTierProgress,
  previewEloDelta, computeEloUpdate, rollRankedOpponent, getNearestRankedPool
} from '../data/eloSystem.js';
import {
  CRAFT_COST, MYTHIC_PITY_MAX, getPackUnitCost, ensureCollectionProfile, getOwnedCount, getCardCap, getDeckAllowedCount,
  getCollectionProgress, rollPackCards, craftCardWithDust
} from '../data/collectionSystem.js';
import {
  ARENA_ENTRY_FEE, ARENA_DECK_SIZE, ARENA_MAX_WINS, ARENA_MAX_LOSSES,
  startNewArenaRun, selectArenaHero, pickArenaCard, createArenaMatchOptions,
  recordArenaMatchResult, claimArenaReward, computeArenaReward
} from '../data/arenaSystem.js';
import {
  DUNGEON_RELICS, DUNGEON_BOSSES,
  startNewDungeonRun, createDungeonMatchOptions, recordDungeonMatchResult,
  pickDungeonRelic, pickDungeonBucket
} from '../data/dungeonSystem.js';
import {
  QUEST_POOL, ACHIEVEMENTS, PROFILE_TITLES, ensureMetaProfile, applyMatchStatsToQuests,
  claimQuestReward, claimAchievementReward, countUnclaimedRewards,
  encodeDeckCode, decodeDeckCode, autoFillDeck, autoBuildArchetypeDeck,
  getClassMastery, getUnlockedTitles
} from '../data/questSystem.js';
import { ensureBrawlProfile, recordBrawlResult } from '../data/brawlSystem.js';
import { ensurePuzzleProfile, recordPuzzleClear } from '../data/puzzleSystem.js';
import { ensureSpireProfile, recordSpireFloorResult } from '../data/spireSystem.js';
import { ensureRaidProfile, recordRaidResult } from '../data/raidSystem.js';
import { ensureBgProfile } from '../data/battlegroundsSystem.js';
import { renderBattlegroundsScreen } from './BattlegroundsUI.js';
import { ensureTournamentProfile, recordTournamentGameResult } from '../data/tournamentSystem.js';
import { renderTournamentScreen } from './TournamentUI.js';
import {
  renderBrawlScreen, renderPuzzleScreen, renderLocal2PScreen, renderSpireScreen, renderRaidScreen, renderTwistScreen
} from './ModesUI.js';
import { ensureTwistProfile, recordTwistResult } from '../data/twistSystem.js';
import {
  CATACLYSM_BOSSES, evaluateCustomCardBalance, BALANCE_PATCH_NOTES_V131,
  ensureCataclysmProfile, getAnomalyById, getTalentBonuses,
  recordCataclysmBossResult, recordSurvivalWaveResult, applyMatchToCataclysm,
  canFreeSpinWheel, BOUNTY_POOL
} from '../data/cataclysmSystem.js';
import { renderCataclysmScreen } from './CataclysmUI.js';
import {
  ensureSeasonPassProfile, getSeasonPassLevel, grantSeasonXp, countUnclaimedPassRewards
} from '../data/seasonPassSystem.js';
import {
  analyzeDeck, ensureReplayProfile, saveMatchReplay,
  renderReplayScreen, renderCosmeticsScreen, renderSeasonPassScreen
} from './MetaUI.js';
import { openGlossaryModal } from '../data/glossary.js';
import { renderFullCardHTML } from './cardRenderer.js';

const STORAGE_KEY = 'astral_hearth_profile_v1';

export class TavernHubUI {
  constructor(rootEl, audio, onStartMatch) {
    this.root = rootEl;
    this.audio = audio;
    this.onStartMatch = onStartMatch;

    this.profile = this.loadProfile();
    this.screen = 'lobby'; // 'lobby' | 'deck' | 'packs' | 'art' | 'elo' | 'forge'
    const validClass = (cid) => (cid && CLASSES[cid] && !CLASSES[cid].isBossOnly) ? cid : 'mage';
    this.selectedClass = validClass(this.profile.lastSelectedClass);
    this.selectedOpponent = this.profile.lastSelectedOpponent || 'ranked_auto';
    this.selectedDiff = this.profile.lastSelectedDiff || 'ranked';
    this.deckFilter = 'all'; // 'all' | 'class' | 'neutral' | 'expansion' | 'unowned'
    this.deckSearch = '';
    this.deckManaFilter = 'all'; // 'all' | 'low' | 'mid' | 'high'
    this.deckKwFilter = 'all'; // 'all' | 'starship' | 'infuse' | 'overkill' | 'excavate' | 'miniaturize' | 'finale' | 'titan' | 'low_leg' | 'outcast' | 'magnetic' | 'frenzy' | 'dormant' | 'forge' | 'elemental' | 'colossal' | 'location' | 'critical' | 'bleed'
    this.deckOwnedOnly = false;
    this.deckSort = 'cost'; // 'cost' | 'rarity' | 'atk'
    this.deckToolsOpen = false;
    this._hubToastTimer = null;
    this._deckHoverEl = null;
    this.packType = 'mythic_vault';
    this.deckRenderLimit = 150;
    this.packCards = null;
    this.packBulkSummary = null;
    this.flippedIdx = new Set();
    this.confirmResetElo = false;
    this.artFilter = this.selectedClass;
    this.artSearch = '';
    this.forgeNotice = '';
    this.deckCodeMsg = '';
    this.deckCodeInput = '';
    this.questNotice = '';
    this.returnScreenAfterDeck = null;
    this.dungeonClass = validClass(this.profile.lastDungeonClass || this.selectedClass);
    this.dungeonDeckMode = 'starter';
    this.spireClass = validClass(this.profile.lastSpireClass || this.selectedClass);
    this.spireDeckMode = 'starter';
    this.cataclysmTab = 'bosses';
    this.survivalClass = validClass(this.selectedClass);
    this.forgeFairMode = true;
    this.patchNotesOpen = false;
    this.p1LocalDeck = null;
    this.p2LocalDeck = null;
  }

  loadProfile() {
    let prof = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) prof = JSON.parse(raw);
    } catch (_) {}
    if (!prof) {
      prof = {
        gold: 500,
        dust: 0,
        wins: 0,
        losses: 0,
        elo: DEFAULT_ELO,
        peakElo: DEFAULT_ELO,
        streak: 0,
        bestStreak: 0,
        eloHistory: [],
        customDecks: JSON.parse(JSON.stringify(DEFAULT_DECKS))
      };
    }
    ensureEloProfile(prof);
    ensureCollectionProfile(prof);
    ensureMetaProfile(prof);
    ensureBrawlProfile(prof);
    ensurePuzzleProfile(prof);
    ensureSpireProfile(prof);
    ensureRaidProfile(prof);
    ensureBgProfile(prof);
    ensureTournamentProfile(prof);
    ensureSeasonPassProfile(prof);
    ensureReplayProfile(prof);
    ensureTwistProfile(prof);
    ensureCataclysmProfile(prof);
    if (prof.cosmetics?.bgmTrack && this.audio?.setTrack) {
      this.audio.setTrack(prof.cosmetics.bgmTrack);
    }
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prof)); } catch (_) {}
    return prof;
  }

  restoreFullProfile(newProf) {
    ensureEloProfile(newProf);
    ensureCollectionProfile(newProf);
    ensureMetaProfile(newProf);
    ensureBrawlProfile(newProf);
    ensurePuzzleProfile(newProf);
    ensureSpireProfile(newProf);
    ensureRaidProfile(newProf);
    ensureBgProfile(newProf);
    ensureTournamentProfile(newProf);
    ensureSeasonPassProfile(newProf);
    ensureReplayProfile(newProf);
    ensureTwistProfile(newProf);
    ensureCataclysmProfile(newProf);
    this.profile = newProf;
    if (newProf.lastSelectedClass && CLASSES[newProf.lastSelectedClass] && !CLASSES[newProf.lastSelectedClass].isBossOnly) {
      this.selectedClass = newProf.lastSelectedClass;
    }
    if (newProf.lastDungeonClass && CLASSES[newProf.lastDungeonClass] && !CLASSES[newProf.lastDungeonClass].isBossOnly) {
      this.dungeonClass = newProf.lastDungeonClass;
    }
    if (newProf.lastSpireClass && CLASSES[newProf.lastSpireClass] && !CLASSES[newProf.lastSpireClass].isBossOnly) {
      this.spireClass = newProf.lastSpireClass;
    }
    if (newProf.cosmetics?.bgmTrack && this.audio?.setTrack) {
      this.audio.setTrack(newProf.cosmetics.bgmTrack);
    }
    this.saveProfile();
  }

  getCosmetics() {
    ensureSeasonPassProfile(this.profile);
    return this.profile.cosmetics;
  }

  setBoardSkin(skinId) {
    ensureSeasonPassProfile(this.profile);
    this.profile.cosmetics.boardSkin = skinId;
    if (!this.profile.cosmetics.ownedBoardSkins.includes(skinId)) this.profile.cosmetics.ownedBoardSkins.push(skinId);
    this.saveProfile();
  }

  setBgmTrack(trackId) {
    ensureSeasonPassProfile(this.profile);
    this.profile.cosmetics.bgmTrack = trackId;
    this.audio?.setTrack?.(trackId);
    this.saveProfile();
  }

  saveProfile() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.profile)); } catch (_) {}
  }

  getClassDeckSlots(clsId) {
    ensureMetaProfile(this.profile);
    const cid = (clsId && CLASSES[clsId] && !CLASSES[clsId].isBossOnly) ? clsId : 'mage';
    return this.profile.deckSlots?.[cid] || [{ name: '기본 덱', cards: [...(DEFAULT_DECKS[cid] || DEFAULT_DECKS.mage)] }];
  }

  getActiveDeckSlotIndex(clsId) {
    ensureMetaProfile(this.profile);
    const cid = (clsId && CLASSES[clsId] && !CLASSES[clsId].isBossOnly) ? clsId : 'mage';
    const slots = this.getClassDeckSlots(cid);
    const raw = typeof this.profile.activeDeckSlot?.[cid] === 'number' ? this.profile.activeDeckSlot[cid] : 0;
    return Math.max(0, Math.min(slots.length - 1, raw));
  }

  getActiveDeckSlot(clsId) {
    const cid = (clsId && CLASSES[clsId] && !CLASSES[clsId].isBossOnly) ? clsId : 'mage';
    const slots = this.getClassDeckSlots(cid);
    const idx = this.getActiveDeckSlotIndex(cid);
    const slot = slots[idx] || slots[0];
    this.profile.customDecks[cid] = slot.cards;
    return { idx, slot, name: slot.name || `덱 #${idx + 1}`, cards: slot.cards || [] };
  }

  setActiveDeckSlot(clsId, slotIdx) {
    ensureMetaProfile(this.profile);
    const cid = (clsId && CLASSES[clsId] && !CLASSES[clsId].isBossOnly) ? clsId : 'mage';
    const slots = this.getClassDeckSlots(cid);
    const idx = Math.max(0, Math.min(slots.length - 1, Number(slotIdx) || 0));
    this.profile.activeDeckSlot[cid] = idx;
    this.profile.customDecks[cid] = slots[idx].cards;
    this.saveProfile();
    return { idx, slot: slots[idx], name: slots[idx].name, cards: slots[idx].cards };
  }

  describeDeckCards(cards) {
    if (!Array.isArray(cards) || cards.length === 0) return '비어 있는 덱 (0장) — ✏️ 편집으로 카드를 담아주세요';
    let manaSum = 0;
    let mythicCount = 0;
    let legCount = 0;
    const notableMythic = [];
    const notableLeg = [];
    const seen = new Set();
    for (const id of cards) {
      const c = CARDS[id];
      if (!c) continue;
      manaSum += c.cost || 0;
      if (c.rarity === 'mythic') {
        mythicCount++;
        if (!seen.has(c.id) && notableMythic.length < 4) { seen.add(c.id); notableMythic.push(`❖${c.name}`); }
      } else if (c.rarity === 'legendary') {
        legCount++;
        if (!seen.has(c.id) && notableLeg.length < 4) { seen.add(c.id); notableLeg.push(c.name); }
      }
    }
    const notable = [...notableMythic, ...notableLeg].slice(0, 4);
    const avg = (manaSum / cards.length).toFixed(1);
    const mythicPart = mythicCount > 0 ? ` · ❖신화 ${mythicCount}장` : '';
    return `${cards.length}장 · 평균 마나 ${avg}${mythicPart} · 전설 ${legCount}장${notable.length ? ` · 주요: ${notable.join(', ')}` : ''}`;
  }

  openDeckEditorFor(clsId, slotIdx = null, returnScreen = null) {
    const cid = (clsId && CLASSES[clsId] && !CLASSES[clsId].isBossOnly) ? clsId : this.selectedClass;
    this.selectedClass = cid;
    this.profile.lastSelectedClass = cid;
    if (typeof slotIdx === 'number' && !Number.isNaN(slotIdx)) {
      this.setActiveDeckSlot(cid, slotIdx);
    } else {
      this.saveProfile();
    }
    this.returnScreenAfterDeck = returnScreen || null;
    this.audio.play('card_draw');
    this.open('deck');
  }

  renderDeckPickerHTML(clsId, opts = {}) {
    const {
      selectedValue = this.getActiveDeckSlotIndex(clsId),
      starterValue = 'starter',
      starterLabel = null,
      starterTitle = '모드 전용 기본 시작 덱을 사용합니다',
      attr = 'data-mode-deck-slot',
      editAttr = 'data-mode-deck-edit',
      label = '🃏 출전 덱 선택:',
      showEditBtn = true,
      extraHint = '',
      compact = false
    } = opts;
    const slots = this.getClassDeckSlots(clsId);
    const selStr = String(selectedValue);
    const editSlotIdx = /^\d+$/.test(selStr) ? Number(selStr) : this.getActiveDeckSlotIndex(clsId);
    return `
      <div class="mode-deck-picker ${compact ? 'compact' : ''}">
        <span class="mdp-label">${label}</span>
        <div class="mdp-chips">
          ${starterLabel ? `
            <button type="button" class="tavern-chip sm ${selStr === String(starterValue) ? 'gold' : ''}" ${attr}="${starterValue}" title="${starterTitle}">${starterLabel}</button>
          ` : ''}
          ${slots.map((sl, idx) => {
            const cnt = sl.cards?.length || 0;
            const active = selStr === String(idx);
            const emptyCls = cnt === 0 ? 'mdp-empty' : (cnt < 30 ? 'mdp-short' : '');
            return `<button type="button" class="tavern-chip sm ${active ? 'gold' : ''} ${emptyCls}" ${attr}="${idx}" title="${this.describeDeckCards(sl.cards)}">#${idx + 1} ${sl.name} <small>(${cnt})</small></button>`;
          }).join('')}
          ${showEditBtn ? `<button type="button" class="tavern-chip sm mdp-edit-btn" ${editAttr}="${clsId}:${editSlotIdx}" title="선택한 덱을 편집하고 이 화면으로 돌아옵니다">✏️ 편집</button>` : ''}
        </div>
        ${extraHint ? `<span class="mdp-hint">${extraHint}</span>` : ''}
      </div>
    `;
  }

  createArenaMatch() {
    return createArenaMatchOptions(this.profile);
  }

  recordMatchResult(winner, meta = {}) {
    const didWin = winner === 'player';
    const mode = meta.matchMode || 'ranked';
    const pCls = meta.playerClass || this.selectedClass;
    if (['ranked', 'brawl', 'raid', 'twist', 'cataclysm_boss'].includes(mode) && pCls && CLASSES[pCls] && !CLASSES[pCls].isBossOnly) {
      this.selectedClass = pCls;
      this.profile.lastSelectedClass = pCls;
    }

    // Always track Quests, Achievements, Season Pass XP, Cataclysm Shards/Bounties, Match Replay & Combat Stats across ALL modes!
    applyMatchStatsToQuests(this.profile, meta.matchStats || {}, didWin, mode, pCls);
    applyMatchToCataclysm(this.profile, didWin, meta);
    grantSeasonXp(this.profile, didWin ? ((mode === 'raid' || mode === 'cataclysm_boss') ? 140 : 60) : 25);
    if (Array.isArray(meta.replayFrames) && meta.replayFrames.length > 0 && mode !== 'puzzle') {
      saveMatchReplay(this.profile, {
        ts: Date.now(),
        didWin,
        mode,
        playerClass: pCls,
        enemyName: meta.enemyName || '상대',
        turns: meta.turns || 1,
        frames: meta.replayFrames
      });
    }

    if (mode === 'arena') {
      const res = recordArenaMatchResult(this.profile, didWin, meta);
      this.saveProfile();
      return res;
    }
    if (mode === 'dungeon') {
      const res = recordDungeonMatchResult(this.profile, didWin);
      this.saveProfile();
      return res;
    }
    if (mode === 'brawl') {
      const res = recordBrawlResult(this.profile, meta.brawlId, didWin);
      this.saveProfile();
      return res;
    }
    if (mode === 'puzzle') {
      const res = didWin ? recordPuzzleClear(this.profile, meta.puzzleId) : { firstClear: false, goldEarned: 0, dustEarned: 0 };
      this.saveProfile();
      return res;
    }
    if (mode === 'local2p') {
      return { local2p: true, winner };
    }
    if (mode === 'spire') {
      const res = recordSpireFloorResult(this.profile, didWin);
      this.saveProfile();
      return res;
    }
    if (mode === 'raid') {
      const res = recordRaidResult(this.profile, meta.raidId, didWin);
      this.saveProfile();
      return res;
    }
    if (mode === 'tournament') {
      const res = recordTournamentGameResult(this.profile, didWin);
      this.saveProfile();
      return res;
    }
    if (mode === 'twist') {
      const res = recordTwistResult(this.profile, meta.twistFormatId, didWin);
      this.saveProfile();
      return res;
    }
    if (mode === 'cataclysm_boss') {
      const res = recordCataclysmBossResult(this.profile, meta.catBossId, didWin);
      this.saveProfile();
      return res;
    }
    if (mode === 'survival') {
      const res = recordSurvivalWaveResult(this.profile, didWin, meta.endPlayerHp, meta.endPlayerArmor);
      this.saveProfile();
      return res;
    }

    const oppElo = typeof meta.enemyElo === 'number' ? meta.enemyElo : DEFAULT_ELO;
    const totalGames = this.profile.wins + this.profile.losses;
    const update = computeEloUpdate(this.profile.elo, oppElo, didWin, totalGames, this.profile.streak);

    this.profile.elo = update.newElo;
    if (update.newElo > this.profile.peakElo) this.profile.peakElo = update.newElo;

    const goldEarned = didWin ? 120 : 30;
    this.profile.gold += goldEarned;

    if (didWin) {
      this.profile.wins += 1;
      this.profile.streak = this.profile.streak >= 0 ? this.profile.streak + 1 : 1;
      if (this.profile.streak > this.profile.bestStreak) this.profile.bestStreak = this.profile.streak;
    } else {
      this.profile.losses += 1;
      this.profile.streak = this.profile.streak <= 0 ? this.profile.streak - 1 : -1;
    }

    this.profile.eloHistory.unshift({
      ts: Date.now(),
      didWin,
      playerClass: this.selectedClass,
      enemyClass: meta.enemyClass || 'paladin',
      enemyName: meta.enemyName || '상대',
      oppElo,
      oldElo: update.oldElo,
      newElo: update.newElo,
      delta: update.delta,
      turns: meta.turns || 1,
      isRankedAuto: !!meta.isRankedAuto
    });
    if (this.profile.eloHistory.length > 30) this.profile.eloHistory.length = 30;

    this.saveProfile();
    return {
      ...update,
      streak: this.profile.streak,
      goldEarned
    };
  }

  createMatchOptions() {
    const playerDeckIds = this.profile.customDecks[this.selectedClass];
    const cat = ensureCataclysmProfile(this.profile);
    const catExtras = {
      anomalyId: cat.activeAnomaly || null,
      playerTalents: getTalentBonuses(this.profile)
    };
    if (this.selectedOpponent === 'ranked_auto') {
      const rolled = rollRankedOpponent(this.profile.elo);
      return {
        playerClass: this.selectedClass,
        playerDeckIds,
        playerElo: this.profile.elo,
        ...catExtras,
        ...rolled
      };
    }
    const fixed = FIXED_OPPONENTS.find(o => o.id === this.selectedOpponent && o.diff === this.selectedDiff)
      || FIXED_OPPONENTS[1];
    return {
      playerClass: this.selectedClass,
      enemyClass: fixed.id,
      playerDeckIds,
      aiDifficulty: fixed.diff,
      playerElo: this.profile.elo,
      enemyElo: fixed.elo,
      isRankedAuto: false,
      ...catExtras
    };
  }

  showHubToast(text, kind = 'info') {
    document.querySelectorAll('.hs-ux-toast').forEach(el => el.remove());
    const el = document.createElement('div');
    el.className = `hs-ux-toast ${kind}`;
    el.textContent = text;
    document.body.appendChild(el);
    clearTimeout(this._hubToastTimer);
    this._hubToastTimer = setTimeout(() => {
      el.classList.add('fade-out');
      setTimeout(() => el.remove(), 300);
    }, 1900);
  }

  showDeckRowPreview(anchorEl, card) {
    this.hideDeckRowPreview();
    if (!card) return;
    const rect = anchorEl.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'deck-row-preview';
    const top = Math.max(12, Math.min(window.innerHeight - 255, rect.top - 70));
    const left = Math.max(12, rect.left - 188);
    el.style.top = `${top}px`;
    el.style.left = `${left}px`;
    el.innerHTML = renderFullCardHTML({ ...card, baseCost: card.cost, def: card }, { playable: false, compact: true });
    document.body.appendChild(el);
    this._deckHoverEl = el;
  }

  hideDeckRowPreview() {
    if (this._deckHoverEl) {
      this._deckHoverEl.remove();
      this._deckHoverEl = null;
    }
  }

  open(screen = 'lobby') {
    this.hideDeckRowPreview();
    this.screen = screen;
    this.confirmResetElo = false;
    this._resetScrollOnce = true;
    this.render();
  }

  render() {
    const scrollSelectors = [
      '.tavern-lobby', '.tavern-subscreen', '.hero-pick-grid', '.collection-grid', '.deck-list-scroll',
      '.art-studio-scroll', '.cosmetics-scroll', '.modes-card-grid', '.pass-grid',
      '.quest-col', '.stats-col', '.opp-list', '.elo-history-list', '.forge-list-panel'
    ];
    const preserveScroll = !this._resetScrollOnce && this._lastRenderedScreen === this.screen;
    this._resetScrollOnce = false;
    const savedScrolls = {};
    const savedWinY = preserveScroll ? window.scrollY : 0;
    if (preserveScroll) {
      for (const sel of scrollSelectors) {
        const el = this.root.querySelector(sel);
        if (el && el.scrollTop > 0) savedScrolls[sel] = el.scrollTop;
      }
    }

    if (this.screen === 'deck') this.renderDeckBuilder();
    else if (this.screen === 'packs') this.renderPackOpener();
    else if (this.screen === 'art') this.renderArtStudio();
    else if (this.screen === 'elo') this.renderEloLadder();
    else if (this.screen === 'forge') this.renderCardForge();
    else if (this.screen === 'arena') this.renderArena();
    else if (this.screen === 'dungeon') this.renderDungeon();
    else if (this.screen === 'quests') this.renderQuestsAndStats();
    else if (this.screen === 'brawl') renderBrawlScreen(this);
    else if (this.screen === 'puzzle') renderPuzzleScreen(this);
    else if (this.screen === 'local2p') renderLocal2PScreen(this);
    else if (this.screen === 'spire') renderSpireScreen(this);
    else if (this.screen === 'raid') renderRaidScreen(this);
    else if (this.screen === 'twist') renderTwistScreen(this);
    else if (this.screen === 'cataclysm') renderCataclysmScreen(this);
    else if (this.screen === 'battlegrounds') renderBattlegroundsScreen(this);
    else if (this.screen === 'tournament') renderTournamentScreen(this);
    else if (this.screen === 'replay') renderReplayScreen(this);
    else if (this.screen === 'cosmetics') renderCosmeticsScreen(this);
    else if (this.screen === 'seasonpass') renderSeasonPassScreen(this);
    else this.renderLobby();

    this._lastRenderedScreen = this.screen;
    if (preserveScroll) {
      const restore = () => {
        for (const [sel, top] of Object.entries(savedScrolls)) {
          const el = this.root.querySelector(sel);
          if (el) el.scrollTop = top;
        }
        if (savedWinY > 0) window.scrollTo(0, savedWinY);
      };
      restore();
      requestAnimationFrame(restore);
    }
  }

  renderLobby() {
    const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);
    const myCls = CLASSES[this.selectedClass];
    const deckCount = (this.profile.customDecks[this.selectedClass] || []).length;
    const customBg = customArt.resolveBoardBg();
    const bgStyle = customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.22), rgba(14,8,4,0.34)), url('${customBg}'); background-size:cover; background-position:center;"` : '';

    const elo = this.profile.elo;
    const totalGames = this.profile.wins + this.profile.losses;
    const tierInfo = getTierProgress(elo);
    const tier = tierInfo.tier;
    const nearestPool = getNearestRankedPool(elo);
    const autoPreview = previewEloDelta(elo, nearestPool.elo, totalGames, this.profile.streak);
    const isPlacement = totalGames < PLACEMENT_GAMES;

    const colProg = getCollectionProgress(this.profile);
    const unclaimedCnt = countUnclaimedRewards(this.profile);
    const ar = this.profile.arenaRun;
    const arBadge = ar && ar.status === 'ready' ? ` (${ar.wins}승${ar.losses}패)` : ((this.profile.freeArenaTickets || 0) > 0 ? ' (🎟️무료)' : '');
    const dr = this.profile.dungeonRun;
    const drBadge = dr && (dr.status === 'ready' || dr.status === 'pick_relic' || dr.status === 'pick_bucket') ? ` (S${dr.stage}/5)` : '';
    const bp = ensureBrawlProfile(this.profile);
    const pp = ensurePuzzleProfile(this.profile);
    const sp = ensureSpireProfile(this.profile);
    const rp = ensureRaidProfile(this.profile);
    const bgp = ensureBgProfile(this.profile);
    const tp = ensureTournamentProfile(this.profile);
    const twistProf = ensureTwistProfile(this.profile);
    const catProf = ensureCataclysmProfile(this.profile);
    const activeAnom = getAnomalyById(catProf.activeAnomaly);
    const catNotify = canFreeSpinWheel(this.profile) || (catProf.bounties || []).some(b => {
      const d = BOUNTY_POOL.find(x => x.id === b.id);
      return d && !b.claimed && b.progress >= d.target;
    });
    const passInfo = getSeasonPassLevel(this.profile);
    const passUnclaimed = countUnclaimedPassRewards(this.profile);
    const replayCnt = ensureReplayProfile(this.profile).length;
    const unlockedTitles = getUnlockedTitles(this.profile);
    const curTitleObj = PROFILE_TITLES.find(t => t.id === this.profile.equippedTitle) || unlockedTitles[0] || PROFILE_TITLES[0];

    const curDeckSlots = this.profile.deckSlots?.[this.selectedClass];
    const curSlotIdx = Math.max(0, Math.min(4, this.profile.activeDeckSlot?.[this.selectedClass] || 0));
    const curDeckName = curDeckSlots?.[curSlotIdx]?.name || '기본 덱';
    const curDeckCards = curDeckSlots?.[curSlotIdx]?.cards || [];
    const curDeckCustomCnt = curDeckCards.filter(id => CARDS[id]?.isCustomForged).length;
    const selOppObj = this.selectedOpponent === 'ranked_auto'
      ? { label: `⚔ ELO 자동 매칭`, elo: nearestPool.elo }
      : (FIXED_OPPONENTS.find(o => o.id === this.selectedOpponent && o.diff === this.selectedDiff) || FIXED_OPPONENTS[0]);

    this.root.innerHTML = `
      <div class="tavern-lobby ${customBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-bg-glow"></div>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">v13.1.0 GRAND BALANCE & MIRROR ARCHON · 11 CLASSES · ${colProg.totalAll} CARDS · 13 MODES · AI 2.0 · ELO 3000</span>
            <h1>ASTRAL HEARTH <small>${curTitleObj.label}</small></h1>
          </div>
          <div class="th-right">
            <button class="elo-badge-btn" id="btn-go-elo" style="--tier-col:${tier.color}" title="클릭해서 ELO 랭크 & 전적 상세 보기">
              <span class="eb-icon">${tier.icon}</span>
              <span class="eb-tier">${tier.name}</span>
              <strong class="eb-num">${elo} ELO</strong>
              ${this.profile.streak >= 2 ? `<span class="eb-streak">🔥${this.profile.streak}연승</span>` : ''}
            </button>
            <span class="gold-pill">🪙 ${this.profile.gold}G</span>
            <span class="gold-pill dust-pill">✨ ${this.profile.dust} 가루</span>
            <button class="tavern-chip ${deckCount < 30 ? 'gold pulse-glow' : ''}" id="btn-go-deck">🃏 내 덱 편성 (${deckCount}/30)</button>
            <button class="tavern-chip gold" id="btn-go-packs">🎁 카드팩 (${colProg.ownedExp}/${colProg.totalExp})</button>
            <button class="tavern-chip ${passUnclaimed > 0 ? 'gold pulse-glow' : ''}" id="btn-go-pass">🎖️ 패스 Lv.${passInfo.level}/80${passUnclaimed > 0 ? ` (${passUnclaimed}!)` : ''}</button>
            <button class="tavern-chip ${unclaimedCnt > 0 ? 'gold pulse-glow' : ''}" id="btn-go-quests">📜 퀘스트${unclaimedCnt > 0 ? ` (${unclaimedCnt}!)` : ''}</button>
          </div>
        </div>

        <!-- Secondary Utility Dock (keeps primary header crisp and uncluttered!) -->
        <div class="lobby-utility-strip">
          <button class="tavern-chip sm gold" id="btn-go-patchnotes" title="v13.1.0 11직업 대밸런스 패치 노트 & 공정 제작기 안내">⚖️ 패치노트 v13.1</button>
          <button class="tavern-chip sm" id="btn-go-glossary" title="우주선·주입·압살·티탄·추방자·합체·광폭·휴면·제련 등 모든 용어 설명 사전">📖 용어 사전</button>
          <button class="tavern-chip sm" id="btn-go-cosmetics">📚 도감·뒷면</button>
          <button class="tavern-chip sm" id="btn-go-forge">🛠 제작 V3</button>
          <button class="tavern-chip sm art-btn" id="btn-go-art">🎨 일러스트</button>
          <button class="tavern-chip sm" id="btn-go-replay">🎞️ 리플레이 (${replayCnt})</button>
          <button class="tavern-chip sm" id="btn-cycle-title" title="클릭해 보유 칭호 교체 (${unlockedTitles.length}/${PROFILE_TITLES.length} 해금)">🏷️ 칭호 (${unlockedTitles.length}/${PROFILE_TITLES.length})</button>
          <button class="tavern-chip sm" id="btn-go-backup" title="프로필·제작카드·커스텀 일러스트 JSON 백업 및 다른 기기 이전">💾 데이터 이전</button>
        </div>

        <!-- 10 Special Game Modes Quick Launch Strip (+ Ranked = 11 Modes!) -->
        <div class="modes-strip-wrap">
          <button type="button" class="strip-nav-btn left" id="btn-modes-left" title="왼쪽으로 스크롤">‹</button>
          <div class="modes-strip">
            <button class="tavern-chip mode-cataclysm gold ${catNotify ? 'pulse-glow' : ''}" id="btn-go-cataclysm">🌋 대격변 허브 (${catProf.clearedBosses.length}/${CATACLYSM_BOSSES.length} · W${catProf.survivalBestWave}${activeAnom ? ` · ${activeAnom.icon}이상현상` : ''}${catNotify ? ' !' : ''})</button>
            <button class="tavern-chip mode-twist gold" id="btn-go-twist">🌌 아스트랄 트위스트 (${twistProf.clearedFormats.length}/4)</button>
            <button class="tavern-chip mode-bg gold" id="btn-go-bg">♟️ 선술집 전장 (MMR ${bgp.mmr})</button>
            <button class="tavern-chip mode-tourney gold" id="btn-go-tourney">🏆 그랑프리 토너먼트 (🏆${tp.totalWins || 0})</button>
            <button class="tavern-chip mode-arena" id="btn-go-arena">🏟️ 투기장${arBadge}</button>
            <button class="tavern-chip mode-dungeon" id="btn-go-dungeon">🗺️ 보스 원정${drBadge}</button>
            <button class="tavern-chip mode-brawl" id="btn-go-brawl">🎪 선술집 난투 (${bp.cleared.length}/10)</button>
            <button class="tavern-chip mode-puzzle" id="btn-go-puzzle">🧩 퍼즐 연구소 (${pp.cleared.length}/21)</button>
            <button class="tavern-chip mode-local2p" id="btn-go-local2p">🤝 2인 로컬 대전</button>
            <button class="tavern-chip mode-spire" id="btn-go-spire">♾️ 무한 타워 (${sp.bestFloor || 0}F)</button>
            <button class="tavern-chip mode-raid" id="btn-go-raid">🐉 고대신 레이드 (${rp.cleared.length}/3)</button>
          </div>
          <button type="button" class="strip-nav-btn right" id="btn-modes-right" title="오른쪽으로 스크롤">›</button>
        </div>

        <div class="lobby-grid">
          <!-- Left: Choose Your Hero Class (All 11 Classes + Mastery Lv.1~60!) -->
          <div class="lobby-panel">
            <h3>1. 내 영웅 직업 선택 <small class="elo-sub-hint">· 총 ${playableClasses.length}개 직업 (50승 황금 영웅!)</small></h3>
            <div class="hero-pick-grid nine-classes">
              ${playableClasses.map(c => {
                const mst = getClassMastery(this.profile, c.id);
                return `
                  <button class="hero-pick-card ${c.id === this.selectedClass ? 'active' : ''} ${mst.isGoldenHero ? 'golden-hero' : ''}" data-pick-cls="${c.id}" style="--cls-col:${c.color}" title="${c.name} 마스터리 Lv.${mst.level} (${mst.wins}승 ${mst.losses}패 · 황금 영웅까지 ${mst.toGolden}승)">
                    <img src="${customArt.resolveHeroArt(c.id, c.portrait)}" alt="${c.heroName}">
                    <div class="hpc-info">
                      <div class="hpc-cls">${mst.isGoldenHero ? '👑 ' : ''}${c.name} <small class="mst-lv">Lv.${mst.level}</small></div>
                      <div class="hpc-name">${c.heroName}</div>
                      <div class="hpc-hp">영능: ${c.heroPower.name} (${c.heroPower.cost}코)</div>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
            <div class="selected-hp-preview">
              <b>${myCls.heroName} · 영웅 능력 [${myCls.heroPower.name}]</b>
              <p>${myCls.heroPower.desc}</p>
            </div>
            <div class="lobby-elo-strip" id="btn-elo-strip" style="--tier-col:${tier.color}">
              <div class="les-top">
                <span>${tier.icon} <b>${tier.name}</b> · <strong>${elo} ELO</strong> <small>(최고 ${this.profile.peakElo})</small></span>
                <span class="les-next">${tierInfo.nextTier ? `${tierInfo.nextTier.icon} ${tierInfo.nextTier.name}까지 ${tierInfo.remaining}점` : '👑 최고 티어 전설!'}</span>
              </div>
              <div class="les-bar"><div style="width:${tierInfo.pct}%"></div></div>
            </div>
          </div>

          <!-- Right: Choose Opponent & Start Duel -->
          <div class="lobby-panel">
            <h3>2. 대전 상대 선택 <small class="elo-sub-hint">· 965~3245 실측 ELO (Beam Search + 승천)${isPlacement ? ` · ⚡배치고사 ${totalGames}/${PLACEMENT_GAMES}` : ''}</small></h3>
            <div class="opp-list">
              <button class="opp-row ranked ${this.selectedOpponent === 'ranked_auto' ? 'active' : ''}" data-opp="ranked_auto" data-diff="ranked">
                <div class="or-ranked-emblem">${tier.icon}</div>
                <div class="or-meta">
                  <b>⚔ ELO 랭크 자동 매칭 (965 ~ 3245 풀 연동)</b>
                  <small>현재 내 ELO에 가장 가까운 실측 AI 풀(${nearestPool.elo} ELO) 자동 배정!</small>
                </div>
                <div class="or-elo-col">
                  <span class="or-elo-pill">${nearestPool.elo} ELO</span>
                  <small class="or-delta"><em class="pos">+${autoPreview.winDelta}</em> / <em class="neg">${autoPreview.loseDelta}</em></small>
                </div>
              </button>

              ${FIXED_OPPONENTS.map(o => {
                const oc = CLASSES[o.id];
                const active = o.id === this.selectedOpponent && o.diff === this.selectedDiff;
                const pv = previewEloDelta(elo, o.elo, totalGames, this.profile.streak);
                const ot = getTierForElo(o.elo);
                const extraCls = o.diff === 'celestial' ? 'celestial' : (o.id === 'boss_lich' || o.diff === 'mythic' ? 'boss' : '');
                return `
                  <button class="opp-row ${active ? 'active' : ''} ${extraCls}" data-opp="${o.id}" data-diff="${o.diff}">
                    <img src="${customArt.resolveHeroArt(o.id, oc.portrait)}" alt="${o.label}">
                    <div class="or-meta">
                      <b>${o.label}</b>
                      <small>${o.desc}</small>
                    </div>
                    <div class="or-elo-col">
                      <span class="or-elo-pill" style="border-color:${ot.color}">${ot.icon} ${o.elo}</span>
                      <small class="or-delta"><em class="pos">+${pv.winDelta}</em> / <em class="neg">${pv.loseDelta}</em></small>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
            ${this.renderDeckPickerHTML(this.selectedClass, {
              selectedValue: curSlotIdx,
              attr: 'data-lobby-deck-slot',
              editAttr: 'data-lobby-deck-edit',
              label: `🃏 ${myCls.name} 덱:`,
              compact: true
            })}
            <div class="lobby-matchup-bar">
              <span class="lmb-me"><b>${myCls.name}</b> · ${curDeckName} <em class="${deckCount < 30 ? 'warn' : 'ok'}">(${deckCount}/30장)</em> ${curDeckCustomCnt > 0 ? `<span class="deck-fair-pill sandbox">🛠 커스텀 ${curDeckCustomCnt}장</span>` : '<span class="deck-fair-pill fair">⚖️ 정규 덱</span>'}</span>
              <span class="lmb-vs">VS</span>
              <span class="lmb-opp"><b>${selOppObj.label}</b> <small>(${selOppObj.elo} ELO)</small></span>
              ${deckCount < 30 ? '<button type="button" class="tavern-chip sm gold" id="btn-lobby-fix-deck">덱 편집</button>' : ''}
            </div>
            <div class="lobby-play-row">
              <button class="tavern-gold-btn xl" id="btn-start-duel">⚔ 랭크 대전 시작! (PLAY)</button>
            </div>
          </div>
        </div>
        ${this.patchNotesOpen ? `
          <div class="hs-modal-backdrop" id="patch-notes-backdrop">
            <div class="patch-notes-modal">
              <div class="pn-head">
                <h2>⚖️ v13.1.0 대밸런스 패치 노트 (GRAND BALANCE)</h2>
                <button type="button" class="tavern-chip sm" id="btn-close-patchnotes">✕ 닫기</button>
              </div>
              <div class="pn-body">
                ${BALANCE_PATCH_NOTES_V131.map(sec => `
                  <div class="pn-section" style="--pn-col:${sec.color}">
                    <h3>${sec.group}</h3>
                    <ul>${sec.items.map(it => `<li>${it}</li>`).join('')}</ul>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    this.root.querySelectorAll('[data-pick-cls]').forEach(b => {
      b.addEventListener('click', () => {
        this.audio.play('card_draw');
        this.selectedClass = b.dataset.pickCls;
        this.profile.lastSelectedClass = this.selectedClass;
        this.saveProfile();
        this.render();
      });
    });
    this.root.querySelector('.hero-pick-card.active')?.scrollIntoView({ block: 'nearest' });
    this.root.querySelectorAll('[data-opp]').forEach(b => {
      b.addEventListener('click', () => {
        this.audio.play('card_draw');
        this.selectedOpponent = b.dataset.opp;
        this.selectedDiff = b.dataset.diff;
        this.profile.lastSelectedOpponent = this.selectedOpponent;
        this.profile.lastSelectedDiff = this.selectedDiff;
        this.saveProfile();
        this.render();
      });
    });
    this.root.querySelector('#btn-go-elo').addEventListener('click', () => { this.audio.play('card_draw'); this.open('elo'); });
    this.root.querySelector('#btn-elo-strip').addEventListener('click', () => { this.audio.play('card_draw'); this.open('elo'); });
    this.root.querySelector('#btn-cycle-title')?.addEventListener('click', () => {
      const unlocked = getUnlockedTitles(this.profile);
      const curIdx = unlocked.findIndex(t => t.id === this.profile.equippedTitle);
      const next = unlocked[(curIdx + 1) % unlocked.length] || unlocked[0];
      if (next) { this.profile.equippedTitle = next.id; this.saveProfile(); this.audio.play('coin'); this.render(); }
    });
    this.root.querySelector('#btn-go-cataclysm')?.addEventListener('click', () => { this.audio.play('legendary'); this.open('cataclysm'); });
    this.root.querySelector('#btn-go-twist')?.addEventListener('click', () => { this.audio.play('card_draw'); this.open('twist'); });
    this.root.querySelector('#btn-go-bg')?.addEventListener('click', () => { this.audio.play('card_draw'); this.open('battlegrounds'); });
    this.root.querySelector('#btn-go-tourney')?.addEventListener('click', () => { this.audio.play('card_draw'); this.open('tournament'); });
    this.root.querySelector('#btn-go-arena').addEventListener('click', () => { this.audio.play('card_draw'); this.open('arena'); });
    this.root.querySelector('#btn-go-dungeon').addEventListener('click', () => { this.audio.play('card_draw'); this.open('dungeon'); });
    this.root.querySelector('#btn-go-brawl').addEventListener('click', () => { this.audio.play('card_draw'); this.open('brawl'); });
    this.root.querySelector('#btn-go-puzzle').addEventListener('click', () => { this.audio.play('card_draw'); this.open('puzzle'); });
    this.root.querySelector('#btn-go-local2p').addEventListener('click', () => { this.audio.play('card_draw'); this.open('local2p'); });
    this.root.querySelector('#btn-go-spire').addEventListener('click', () => { this.audio.play('card_draw'); this.open('spire'); });
    this.root.querySelector('#btn-go-raid').addEventListener('click', () => { this.audio.play('card_draw'); this.open('raid'); });
    const modesStrip = this.root.querySelector('.modes-strip');
    modesStrip?.addEventListener('wheel', (ev) => {
      if (modesStrip.scrollWidth > modesStrip.clientWidth && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
        ev.preventDefault();
        modesStrip.scrollLeft += ev.deltaY;
      }
    }, { passive: false });
    this.root.querySelector('#btn-modes-left')?.addEventListener('click', () => {
      modesStrip?.scrollBy({ left: -260, behavior: 'smooth' });
    });
    this.root.querySelector('#btn-modes-right')?.addEventListener('click', () => {
      modesStrip?.scrollBy({ left: 260, behavior: 'smooth' });
    });
    this.root.querySelectorAll('[data-lobby-deck-slot]').forEach(b => {
      b.addEventListener('click', () => {
        this.audio.play('card_draw');
        this.setActiveDeckSlot(this.selectedClass, Number(b.dataset.lobbyDeckSlot));
        this.render();
      });
    });
    this.root.querySelectorAll('[data-lobby-deck-edit]').forEach(b => {
      b.addEventListener('click', () => {
        const [cid, sidx] = b.dataset.lobbyDeckEdit.split(':');
        this.openDeckEditorFor(cid, Number(sidx), 'lobby');
      });
    });
    this.root.querySelector('#btn-lobby-fix-deck')?.addEventListener('click', () => {
      this.openDeckEditorFor(this.selectedClass, curSlotIdx, 'lobby');
    });
    this.root.querySelector('#btn-go-quests').addEventListener('click', () => { this.audio.play('card_draw'); this.open('quests'); });
    this.root.querySelector('#btn-go-patchnotes')?.addEventListener('click', () => { this.patchNotesOpen = true; this.audio.play('card_draw'); this.render(); });
    this.root.querySelector('#btn-close-patchnotes')?.addEventListener('click', () => { this.patchNotesOpen = false; this.audio.play('card_draw'); this.render(); });
    this.root.querySelector('#patch-notes-backdrop')?.addEventListener('click', (ev) => {
      if (ev.target.id === 'patch-notes-backdrop') { this.patchNotesOpen = false; this.render(); }
    });
    this.root.querySelector('#btn-go-glossary').addEventListener('click', () => { this.audio.play('card_draw'); openGlossaryModal(); });
    this.root.querySelector('#btn-go-pass').addEventListener('click', () => { this.audio.play('card_draw'); this.scrollToBackup = false; this.open('seasonpass'); });
    this.root.querySelector('#btn-go-backup')?.addEventListener('click', () => { this.audio.play('card_draw'); this.scrollToBackup = true; this.open('seasonpass'); });
    this.root.querySelector('#btn-go-cosmetics').addEventListener('click', () => { this.audio.play('card_draw'); this.open('cosmetics'); });
    this.root.querySelector('#btn-go-replay').addEventListener('click', () => { this.audio.play('card_draw'); this.open('replay'); });
    this.root.querySelector('#btn-go-deck').addEventListener('click', () => { this.returnScreenAfterDeck = null; this.audio.play('card_draw'); this.open('deck'); });
    this.root.querySelector('#btn-go-packs').addEventListener('click', () => { this.audio.play('card_draw'); this.open('packs'); });
    this.root.querySelector('#btn-go-forge').addEventListener('click', () => { this.audio.play('card_draw'); this.open('forge'); });
    this.root.querySelector('#btn-go-art').addEventListener('click', () => { this.audio.play('card_draw'); this.open('art'); });
    this.root.querySelector('#btn-start-duel').addEventListener('click', () => {
      const activeDeck = this.profile.customDecks[this.selectedClass] || [];
      if (activeDeck.length === 0) {
        this.deckCodeMsg = '⚠️ 덱에 카드가 0장입니다! 카드를 1장 이상 넣은 뒤 대전해 주세요.';
        this.audio.play('card_draw');
        this.open('deck');
        return;
      }
      this.audio.init();
      this.audio.play('legendary');
      this.onStartMatch(this.createMatchOptions());
    });
  }

  renderDeckBuilder() {
    ensureMetaProfile(this.profile);
    const cls = CLASSES[this.selectedClass];
    const slots = this.profile.deckSlots[this.selectedClass];
    const slotIdx = Math.max(0, Math.min(4, this.profile.activeDeckSlot[this.selectedClass] || 0));
    const curSlot = slots[slotIdx];
    const deck = curSlot.cards;
    this.profile.customDecks[this.selectedClass] = deck;

    const matchKwFilter = (c, kf) => {
      if (!kf || kf === 'all') return true;
      const kws = c.keywords || [];
      if (kf === 'mythic') return c.rarity === 'mythic';
      if (kf === 'cataclysm') return !!c.cataclysm;
      if (kf === 'spell') return c.type === 'spell';
      if (kf === 'minion') return c.type === 'minion';
      if (kf === 'weapon') return c.type === 'weapon';
      if (kf === 'hero') return c.type === 'hero';
      if (kf === 'secret') return !!(c.isSecret || c.effect?.type === 'secret' || c.secretTrigger);
      if (kf === 'starship') return !!(c.starshipPiece || c.isStarship || c.battlecry?.type === 'build_starship' || c.effect?.type === 'build_starship' || c.battlecry?.type === 'discount_starship' || c.effect?.type === 'discount_starship' || c.battlecry?.type === 'launch_starship_now' || c.effect?.type === 'launch_starship_now');
      if (kf === 'infuse') return !!c.infuse;
      if (kf === 'overkill') return !!c.overkill;
      if (kf === 'excavate') return !!(c.excavate || c.battlecry?.type === 'excavate' || c.effect?.type === 'excavate' || c.finale?.excavate);
      if (kf === 'miniaturize') return !!c.miniaturize;
      if (kf === 'finale') return !!c.finale;
      if (kf === 'titan') return !!c.isTitan;
      if (kf === 'low_leg') return c.rarity === 'legendary' && c.cost <= 3;
      if (kf === 'outcast') return !!c.outcast;
      if (kf === 'magnetic') return !!c.magnetic;
      if (kf === 'frenzy') return !!c.frenzy;
      if (kf === 'dormant') return (c.dormantTurns || 0) > 0;
      if (kf === 'forge') return !!c.forge;
      if (kf === 'elemental') return c.tribe === 'elemental' || !!c.elementalChain;
      if (kf === 'colossal') return !!(c.colossalTokens?.length);
      if (kf === 'location') return c.type === 'location';
      if (kf === 'critical') return kws.includes('critical');
      if (kf === 'bleed') return (c.bleed || 0) > 0;
      return true;
    };

    const counts = {};
    const curve = [0, 0, 0, 0, 0, 0, 0, 0]; // 0..7+
    for (const id of deck) {
      counts[id] = (counts[id] || 0) + 1;
      const c = CARDS[id];
      if (c) curve[Math.min(7, c.cost)] += 1;
    }
    const maxCurve = Math.max(4, ...curve);
    const isHighlander = deck.length > 0 && Object.values(counts).every(q => q === 1);

    const RARITY_RANK = { mythic: 5, legendary: 4, epic: 3, rare: 2, common: 1, free: 0 };
    const sortCards = (a, b) => {
      if (this.deckSort === 'rarity') {
        return (RARITY_RANK[b.rarity] || 0) - (RARITY_RANK[a.rarity] || 0) || a.cost - b.cost || a.name.localeCompare(b.name);
      }
      if (this.deckSort === 'atk') {
        return (b.atk || 0) - (a.atk || 0) || a.cost - b.cost || a.name.localeCompare(b.name);
      }
      return a.cost - b.cost || a.name.localeCompare(b.name);
    };
    const hasActiveFilters = this.deckFilter !== 'all' || this.deckManaFilter !== 'all' || this.deckKwFilter !== 'all' || this.deckOwnedOnly || !!(this.deckSearch || '').trim();

    const q = (this.deckSearch || '').trim().toLowerCase();
    const pool = COLLECTIBLE_CARDS
      .filter(c => c.classId === this.selectedClass || c.classId === 'neutral')
      .filter(c => {
        const owned = getOwnedCount(this.profile, c.id);
        if (this.deckOwnedOnly && owned === 0) return false;
        if (this.deckFilter === 'class' && c.classId !== this.selectedClass) return false;
        if (this.deckFilter === 'neutral' && c.classId !== 'neutral') return false;
        if (this.deckFilter === 'expansion' && !c.isExpansion) return false;
        if (this.deckFilter === 'unowned' && owned >= getCardCap(c)) return false;
        if (this.deckManaFilter === 'low' && c.cost > 2) return false;
        if (this.deckManaFilter === 'mid' && (c.cost < 3 || c.cost > 5)) return false;
        if (this.deckManaFilter === 'high' && c.cost < 6) return false;
        if (!matchKwFilter(c, this.deckKwFilter)) return false;
        if (q && !matchesCardSearchQuery(c, q)) return false;
        return true;
      })
      .sort(sortCards);

    const deckList = Object.entries(counts)
      .map(([id, qty]) => ({ card: CARDS[id], qty }))
      .filter(x => x.card)
      .sort((a, b) => a.card.cost - b.card.cost);

    const customBg = customArt.resolveBoardBg();
    const bgStyle = customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.3), rgba(14,8,4,0.42)), url('${customBg}'); background-size:cover; background-position:center;"` : '';

    this.root.innerHTML = `
      <div class="tavern-lobby ${customBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">MY COLLECTION · 팩으로 해금하거나 ✨가루로 제작해 30장 덱 구성!</span>
            <h1>${cls.name} 덱 편집 <small id="deck-count-hdr">${deck.length} / 30장 ${isHighlander ? '· ✨ 하이랜더 활성!' : ''}</small></h1>
          </div>
          <div class="th-right">
            <span class="gold-pill dust-pill" id="deck-dust-pill">✨ ${this.profile.dust} 가루</span>
            <button class="tavern-chip ${this.deckFilter === 'all' ? 'gold' : ''}" data-df="all">전체</button>
            <button class="tavern-chip ${this.deckFilter === 'class' ? 'gold' : ''}" data-df="class">${cls.name}</button>
            <button class="tavern-chip ${this.deckFilter === 'neutral' ? 'gold' : ''}" data-df="neutral">중립</button>
            <button class="tavern-chip ${this.deckFilter === 'expansion' ? 'gold' : ''}" data-df="expansion">확장팩</button>
            <button class="tavern-chip ${this.deckFilter === 'unowned' ? 'gold' : ''}" data-df="unowned">미보유/제작</button>
            <button class="tavern-chip" id="btn-deck-glossary">📖 용어 사전</button>
            <button class="tavern-chip" id="btn-deck-reset">기본 덱</button>
            <button class="tavern-gold-btn sm" id="btn-deck-done">${this.returnScreenAfterDeck && this.returnScreenAfterDeck !== 'lobby' ? '완료 & 모드로 돌아가기' : '완료 & 로비로'}</button>
          </div>
        </div>

        <div class="deck-search-bar">
          <div class="deck-slot-tabs">
            ${slots.map((sl, idx) => `<button class="tavern-chip sm ${idx === slotIdx ? 'gold' : ''}" data-deck-slot="${idx}">#${idx + 1} ${sl.name} (${sl.cards.length})</button>`).join('')}
          </div>
          <div class="search-inp-wrap">
            <input type="text" class="tavern-search-input" id="inp-deck-search" value="${this.deckSearch}" placeholder="🔍 이름·효과·타입 검색 (예: 주문, 무기, 전설, 비밀, 우주선...)">
            <button type="button" class="search-clear-btn ${this.deckSearch ? '' : 'hidden'}" id="btn-search-clear" title="검색어 지우기">✕</button>
          </div>
          <button class="tavern-chip sm ${this.deckManaFilter === 'all' ? 'gold' : ''}" data-mf="all">전 코스트</button>
          <button class="tavern-chip sm ${this.deckManaFilter === 'low' ? 'gold' : ''}" data-mf="low">0~2</button>
          <button class="tavern-chip sm ${this.deckManaFilter === 'mid' ? 'gold' : ''}" data-mf="mid">3~5</button>
          <button class="tavern-chip sm ${this.deckManaFilter === 'high' ? 'gold' : ''}" data-mf="high">6+</button>
          <button class="tavern-chip sm ${this.deckOwnedOnly ? 'gold' : ''}" id="btn-deck-owned-only" title="현재 보유해서 덱에 넣을 수 있는 카드만 보기">✔ 보유만</button>
          <button class="tavern-chip sm" id="btn-deck-sort" title="카드 정렬 순서 전환 (코스트순 / 등급순 / 공격력순)">⇅ ${this.deckSort === 'rarity' ? '등급순' : this.deckSort === 'atk' ? '공격력순' : '코스트순'}</button>
          <button class="tavern-chip sm ${(this.deckToolsOpen || this.deckCodeMsg) ? 'gold' : ''}" id="btn-deck-tools-toggle" title="덱 이름·코드 복사/불러오기·추천 아키타입 자동 편성">📋 덱 도구 ${(this.deckToolsOpen || this.deckCodeMsg) ? '▴' : '▾'}</button>
          <button class="tavern-chip sm art-btn" id="btn-deck-autofill" title="보유 카드로 빈 칸을 마나 커브에 맞춰 자동 완성!">⚡ 자동 완성</button>
          <button class="tavern-chip sm" id="btn-deck-clear">🗑 비우기</button>
          ${hasActiveFilters ? '<button class="tavern-chip sm gold" id="btn-deck-reset-filters" title="모든 필터와 검색어 초기화">🔄 필터 초기화</button>' : ''}
          <span class="search-cnt-lbl">표시: ${pool.length}종</span>
        </div>

        ${(this.deckToolsOpen || this.deckCodeMsg) ? `
          <div class="deck-code-bar">
            <input type="text" class="tavern-search-input sm" id="inp-deck-name" value="${curSlot.name}" maxlength="18" placeholder="덱 이름">
            <input type="text" class="tavern-search-input" id="inp-deck-code" value="${this.deckCodeInput}" placeholder="AH4_... 덱 코드 붙여넣기 또는 복사">
            <button class="tavern-chip sm gold" id="btn-deck-copy">📋 덱 코드 복사</button>
            <button class="tavern-chip sm" id="btn-deck-import">📥 코드 불러오기</button>
            <button class="tavern-chip sm" data-arch-build="aggro" title="보유 카드로 초고속 어그로 덱 자동 편성!">⚡ 어그로</button>
            <button class="tavern-chip sm" data-arch-build="titan_control" title="티탄·영웅교체·장소 중심 컨트롤 덱 자동 편성!">⚜️ 티탄 컨트롤</button>
            <button class="tavern-chip sm gold" data-arch-build="low_legendary" title="보유 0~3코 저코 전설 총동원 러시 덱 자동 편성!">🌟 저코전설</button>
            ${this.deckCodeMsg ? `<span class="deck-code-msg">${this.deckCodeMsg}</span>` : ''}
          </div>
        ` : ''}

        <div class="deck-kw-filter-bar scrollable-strip" id="deck-kw-strip">
          ${[
            ['all', '전체 기믹'], ['mythic', '❖ 신화'], ['cataclysm', '🌋 대격변'], ['spell', '✨ 주문'], ['minion', '👹 하수인'], ['weapon', '⚔️ 무기'],
            ['hero', '👑 영웅'], ['secret', '❓ 비밀'], ['starship', '🚀 우주선'], ['infuse', '🩸 주입'], ['overkill', '💥 압살'],
            ['excavate', '⛏️ 발굴'], ['miniaturize', '🧩 미니미'], ['finale', '🎵 피날레'],
            ['titan', '⚜️ 티탄'], ['low_leg', '⚡ 저코전설'], ['outcast', '🟣 추방자'],
            ['magnetic', '🧲 합체'], ['frenzy', '🔥 광폭'], ['dormant', '🌑 휴면'], ['forge', '⚒️ 제련'],
            ['elemental', '🔥 정령연쇄'], ['colossal', '⚡ 거수'], ['location', '🏛️ 장소'], ['critical', '💥 치명'], ['bleed', '🩸 출혈']
          ].map(([k, lbl]) => `<button class="tavern-chip sm ${this.deckKwFilter === k ? 'gold' : ''}" data-kwf="${k}">${lbl}</button>`).join('')}
        </div>

        <div class="deck-builder-layout">
          <div class="collection-grid">
            ${pool.slice(0, this.deckRenderLimit || 150).map(c => {
              const curQty = counts[c.id] || 0;
              const cap = getCardCap(c);
              const owned = getOwnedCount(this.profile, c.id);
              const allowed = getDeckAllowedCount(this.profile, c.id);
              const canAdd = curQty < allowed && deck.length < 30;
              const craftCost = CRAFT_COST[c.rarity] || 40;
              const isGolden = !!this.profile.goldenCards?.[c.id];
              return `
                <div class="col-card-wrap ${owned === 0 ? 'locked' : (curQty >= allowed ? 'maxed' : '')}" data-wrap-cid="${c.id}">
                  <div class="col-card-click" data-add-cid="${c.id}" title="${curQty > 0 ? '클릭: 추가 또는 덱에서 빼기 · 우클릭: 1장 빼기' : '클릭해서 덱에 추가'}">
                    ${renderFullCardHTML({ ...c, baseCost: c.cost, def: c }, { playable: canAdd, compact: true, extraClass: isGolden ? 'is-golden' : '' })}
                  </div>
                  <div class="col-foot-row">
                    <span class="col-qty-pill">${owned === 0 ? '미보유 (잠금)' : (c.deckCap ? `${curQty} / 최대 ${allowed}장` : `${curQty} / 보유 ${owned}${owned < cap ? ` (최대${cap})` : ''}`)}</span>
                    ${curQty > 0 ? `<button class="at-reset col-rem-btn" data-grid-rem="${c.id}" title="덱에서 1장 빼기">−1</button>` : ''}
                    ${owned < cap ? `<button class="col-craft-btn" data-craft-cid="${c.id}" ${this.profile.dust < craftCost ? 'disabled' : ''}>✨제작 ${craftCost}</button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
            ${pool.length > (this.deckRenderLimit || 150) ? `
              <div style="grid-column:1/-1;display:flex;justify-content:center;gap:8px;padding:10px 0;">
                <button class="tavern-gold-btn sm" id="btn-deck-load-more">📄 카드 더 보기 (+150장 · 남은 ${pool.length - (this.deckRenderLimit || 150)}장)</button>
                <button class="tavern-chip" id="btn-deck-load-all">전체 ${pool.length}장 모두 펼치기</button>
              </div>
            ` : ''}
          </div>

          <div class="deck-sidebar">
            ${(() => {
              const doc = analyzeDeck(deck, this.selectedClass);
              return `
                <div class="deck-doctor-box grade-${doc.grade}">
                  <div class="dd-head">
                    <b>🩺 덱 닥터 진단</b>
                    <span class="dd-grade">${doc.grade}등급 (${doc.score}점)</span>
                  </div>
                  <div class="dd-metrics">평균 ${doc.avgCost}코 · 초반 ${doc.early} / 중반 ${doc.mid} / 후반 ${doc.late} · 제압 ${doc.removal} · 드로우 ${doc.draw} · 시너지 ${doc.synergies}</div>
                  <div class="dd-tip">${doc.tips.join(' ')}</div>
                </div>
              `;
            })()}
            <div class="mana-curve-box">
              <div class="mc-title">마나 커브 ${isHighlander ? '· ✨하이랜더 OK' : ''}</div>
              <div class="mc-bars">
                ${curve.map((cnt, cost) => `
                  <div class="mc-col">
                    <span class="mc-cnt">${cnt || ''}</span>
                    <div class="mc-bar"><div style="height:${(cnt / maxCurve) * 100}%"></div></div>
                    <span class="mc-lbl">${cost === 7 ? '7+' : cost}</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="deck-list-scroll">
              ${deckList.map(({ card, qty }) => `
                <div class="deck-row rarity-${card.rarity}" data-jump-cid="${card.id}" title="클릭: 왼쪽 목록에서 [${card.name}] 위치로 이동 · −: 1장 빼기">
                  <span class="dr-cost">${card.cost}</span>
                  <span class="dr-name">${card.name}</span>
                  <span class="dr-qty">${qty > 1 ? `×${qty}` : (card.rarity === 'mythic' ? '❖' : card.rarity === 'legendary' ? '★' : `×${qty}`)}</span>
                  <button type="button" class="dr-sub-btn" data-side-rem="${card.id}" title="덱에서 1장 빼기">−</button>
                </div>
              `).join('') || '<div class="deck-empty-tip">왼쪽 카드를 클릭해 덱에 추가하세요!</div>'}
            </div>
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#btn-deck-glossary')?.addEventListener('click', () => { this.audio.play('card_draw'); openGlossaryModal(); });
    this.root.querySelectorAll('[data-df]').forEach(b => b.addEventListener('click', () => { this.deckFilter = b.dataset.df; this._resetScrollOnce = true; this.render(); }));
    this.root.querySelectorAll('[data-mf]').forEach(b => b.addEventListener('click', () => { this.deckManaFilter = b.dataset.mf; this._resetScrollOnce = true; this.render(); }));
    this.root.querySelectorAll('[data-kwf]').forEach(b => b.addEventListener('click', () => {
      this.deckKwFilter = b.dataset.kwf;
      this.root.querySelectorAll('[data-kwf]').forEach(x => x.classList.toggle('gold', x.dataset.kwf === this.deckKwFilter));
      rebuildCollectionGridInPlace();
    }));
    this.root.querySelectorAll('[data-arch-build]').forEach(b => b.addEventListener('click', () => {
      const arch = b.dataset.archBuild;
      curSlot.cards = autoBuildArchetypeDeck(this.profile, this.selectedClass, arch);
      this.profile.customDecks[this.selectedClass] = curSlot.cards;
      const lbls = { aggro: '⚡ 어그로', titan_control: '⚜️ 티탄 컨트롤', low_legendary: '🌟 저코 전설 러시' };
      this.deckCodeMsg = `${lbls[arch] || arch} 아키타입 30장 자동 완성!`;
      this.saveProfile();
      this.audio.play('legendary');
      this.render();
    }));
    const kwStrip = this.root.querySelector('#deck-kw-strip');
    kwStrip?.addEventListener('wheel', (ev) => {
      if (kwStrip.scrollWidth > kwStrip.clientWidth && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
        ev.preventDefault();
        kwStrip.scrollLeft += ev.deltaY;
      }
    }, { passive: false });
    this.root.querySelector('#btn-deck-owned-only')?.addEventListener('click', () => {
      this.deckOwnedOnly = !this.deckOwnedOnly;
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelector('#btn-deck-sort')?.addEventListener('click', () => {
      const order = ['cost', 'rarity', 'atk'];
      this.deckSort = order[(order.indexOf(this.deckSort) + 1) % order.length];
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelector('#btn-deck-tools-toggle')?.addEventListener('click', () => {
      this.deckToolsOpen = !this.deckToolsOpen;
      if (!this.deckToolsOpen) this.deckCodeMsg = '';
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelector('#btn-deck-reset-filters')?.addEventListener('click', () => {
      this.deckFilter = 'all';
      this.deckManaFilter = 'all';
      this.deckKwFilter = 'all';
      this.deckOwnedOnly = false;
      this.deckSearch = '';
      this.audio.play('card_draw');
      this.render();
    });
    const searchInp = this.root.querySelector('#inp-deck-search');
    const clearSearchBtn = this.root.querySelector('#btn-search-clear');
    if (searchInp) {
      // Korean IME-safe live search: NEVER destroy the <input> while typing!
      searchInp.addEventListener('input', (ev) => {
        this.deckSearch = ev.target.value;
        clearSearchBtn?.classList.toggle('hidden', !this.deckSearch);
        rebuildCollectionGridInPlace();
      });
    }
    clearSearchBtn?.addEventListener('click', () => {
      this.deckSearch = '';
      if (searchInp) { searchInp.value = ''; searchInp.focus(); }
      clearSearchBtn.classList.add('hidden');
      rebuildCollectionGridInPlace();
    });
    this.root.querySelectorAll('[data-deck-slot]').forEach(b => b.addEventListener('click', () => {
      this.profile.activeDeckSlot[this.selectedClass] = Number(b.dataset.deckSlot);
      this.profile.customDecks[this.selectedClass] = this.profile.deckSlots[this.selectedClass][Number(b.dataset.deckSlot)].cards;
      this.deckCodeMsg = '';
      this.saveProfile();
      this.audio.play('card_draw');
      this.render();
    }));
    this.root.querySelector('#inp-deck-name')?.addEventListener('change', (ev) => {
      curSlot.name = ev.target.value.trim() || `덱 #${slotIdx + 1}`;
      this.saveProfile();
      this.render();
    });
    this.root.querySelector('#inp-deck-code')?.addEventListener('input', (ev) => {
      this.deckCodeInput = ev.target.value;
    });
    this.root.querySelector('#btn-deck-autofill')?.addEventListener('click', () => {
      curSlot.cards = autoFillDeck(this.profile, this.selectedClass, deck);
      this.profile.customDecks[this.selectedClass] = curSlot.cards;
      this.deckCodeMsg = `⚡ 보유 카드로 ${curSlot.cards.length}장 자동 완성 완료!`;
      this.saveProfile();
      this.audio.play('legendary');
      this.render();
    });
    this.root.querySelector('#btn-deck-clear')?.addEventListener('click', () => {
      curSlot.cards = [];
      this.profile.customDecks[this.selectedClass] = curSlot.cards;
      this.deckCodeMsg = '덱을 비웠습니다. 카드를 담거나 ⚡자동 완성을 눌러보세요!';
      this.saveProfile();
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelector('#btn-deck-copy')?.addEventListener('click', () => {
      const code = encodeDeckCode(this.selectedClass, deck);
      this.deckCodeInput = code;
      try { navigator.clipboard?.writeText(code); } catch (_) {}
      this.deckCodeMsg = '📋 덱 코드가 생성·복사되었습니다!';
      this.audio.play('coin');
      this.render();
    });
    this.root.querySelector('#btn-deck-import')?.addEventListener('click', () => {
      const res = decodeDeckCode(this.deckCodeInput);
      if (!res.ok) {
        this.deckCodeMsg = `❌ ${res.reason}`;
        this.render();
        return;
      }
      if (res.classId !== this.selectedClass && CLASSES[res.classId] && !CLASSES[res.classId].isBossOnly) {
        this.selectedClass = res.classId;
      }
      const targetSlot = this.profile.deckSlots[this.selectedClass][this.profile.activeDeckSlot[this.selectedClass] || 0];
      const imported = [];
      const seen = {};
      let missing = 0;
      for (const id of res.cardIds) {
        const allow = getDeckAllowedCount(this.profile, id);
        if ((seen[id] || 0) < allow && imported.length < 30) {
          imported.push(id);
          seen[id] = (seen[id] || 0) + 1;
        } else {
          missing++;
        }
      }
      targetSlot.cards = imported;
      this.profile.customDecks[this.selectedClass] = imported;
      this.deckCodeMsg = missing > 0
        ? `📥 ${imported.length}장 적용 완료! (미보유 ${missing}장 제외 — ⚡자동 완성 또는 제작 가능)`
        : `📥 덱 코드 ${imported.length}장 완벽 적용!`;
      this.saveProfile();
      this.audio.play('legendary');
      this.render();
    });
    this.root.querySelector('#btn-deck-reset').addEventListener('click', () => {
      curSlot.cards = [...DEFAULT_DECKS[this.selectedClass]];
      this.profile.customDecks[this.selectedClass] = curSlot.cards;
      this.deckCodeMsg = '기본 30장 덱으로 복원했습니다.';
      this.saveProfile();
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelector('#btn-deck-done').addEventListener('click', () => {
      this.profile.customDecks[this.selectedClass] = curSlot.cards;
      this.saveProfile();
      this.deckCodeMsg = '';
      this.audio.play('end_turn');
      const back = this.returnScreenAfterDeck || 'lobby';
      this.returnScreenAfterDeck = null;
      this.open(back);
    });
    const refreshDeckUI = () => {
      const liveDeck = curSlot.cards;
      const liveCounts = {};
      const liveCurve = [0, 0, 0, 0, 0, 0, 0, 0];
      for (const id of liveDeck) {
        liveCounts[id] = (liveCounts[id] || 0) + 1;
        const c = CARDS[id];
        if (c) liveCurve[Math.min(7, c.cost)] += 1;
      }
      const liveMaxCurve = Math.max(4, ...liveCurve);
      const liveHighlander = liveDeck.length > 0 && Object.values(liveCounts).every(q => q === 1);
      const liveDeckList = Object.entries(liveCounts)
        .map(([id, qty]) => ({ card: CARDS[id], qty }))
        .filter(x => x.card)
        .sort((a, b) => a.card.cost - b.card.cost);

      // 1. Update header & slot tab in place (zero DOM teardown of .collection-grid!)
      const hdr = this.root.querySelector('#deck-count-hdr');
      if (hdr) hdr.textContent = `${liveDeck.length} / 30장 ${liveHighlander ? '· ✨ 하이랜더 활성!' : ''}`;
      const dustEl = this.root.querySelector('#deck-dust-pill');
      if (dustEl) dustEl.textContent = `✨ ${this.profile.dust} 가루`;
      const slotTab = this.root.querySelector(`[data-deck-slot="${slotIdx}"]`);
      if (slotTab) slotTab.textContent = `#${slotIdx + 1} ${curSlot.name} (${liveDeck.length})`;

      // 2. Patch every card wrap in .collection-grid IN PLACE (scrollTop stays 100% untouched!)
      this.root.querySelectorAll('.col-card-wrap[data-wrap-cid]').forEach(wrap => {
        const cid = wrap.dataset.wrapCid;
        const c = CARDS[cid];
        if (!c) return;
        const curQty = liveCounts[cid] || 0;
        const cap = getCardCap(c);
        const owned = getOwnedCount(this.profile, cid);
        const allowed = getDeckAllowedCount(this.profile, cid);
        const canAdd = curQty < allowed && liveDeck.length < 30;
        const craftCost = CRAFT_COST[c.rarity] || 40;

        wrap.classList.toggle('locked', owned === 0);
        wrap.classList.toggle('maxed', owned > 0 && curQty >= allowed);
        const hsCard = wrap.querySelector('.hs-card');
        if (hsCard) hsCard.classList.toggle('playable', canAdd);
        const pill = wrap.querySelector('.col-qty-pill');
        if (pill) {
          pill.textContent = owned === 0
            ? '미보유 (잠금)'
            : (c.deckCap ? `${curQty} / 최대 ${allowed}장` : `${curQty} / 보유 ${owned}${owned < cap ? ` (최대${cap})` : ''}`);
        }
        const foot = wrap.querySelector('.col-foot-row');
        if (foot) {
          let remBtn = foot.querySelector('.col-rem-btn');
          if (curQty > 0 && !remBtn) {
            remBtn = document.createElement('button');
            remBtn.className = 'at-reset col-rem-btn';
            remBtn.dataset.gridRem = cid;
            remBtn.title = '덱에서 1장 빼기';
            remBtn.textContent = '−1';
            remBtn.addEventListener('click', (ev) => {
              ev.stopPropagation();
              removeOneFromDeck(cid);
            });
            const craftBtnRef = foot.querySelector('.col-craft-btn');
            foot.insertBefore(remBtn, craftBtnRef || null);
          } else if (curQty === 0 && remBtn) {
            remBtn.remove();
          }
        }
        const craftBtn = wrap.querySelector('.col-craft-btn');
        if (craftBtn) {
          if (owned >= cap) craftBtn.remove();
          else craftBtn.disabled = this.profile.dust < craftCost;
        }
      });

      // 3. Refresh right sidebar (Deck Doctor + Mana Curve + Deck List) preserving its own scrollTop
      const sidebar = this.root.querySelector('.deck-sidebar');
      if (sidebar) {
        const prevSideScroll = sidebar.querySelector('.deck-list-scroll')?.scrollTop || 0;
        const doc = analyzeDeck(liveDeck, this.selectedClass);
        sidebar.innerHTML = `
          <div class="deck-doctor-box grade-${doc.grade}">
            <div class="dd-head">
              <b>🩺 덱 닥터 진단</b>
              <span class="dd-grade">${doc.grade}등급 (${doc.score}점)</span>
            </div>
            <div class="dd-metrics">평균 ${doc.avgCost}코 · 초반 ${doc.early} / 중반 ${doc.mid} / 후반 ${doc.late} · 제압 ${doc.removal} · 드로우 ${doc.draw} · 시너지 ${doc.synergies}</div>
            <div class="dd-tip">${doc.tips.join(' ')}</div>
          </div>
          <div class="mana-curve-box">
            <div class="mc-title">마나 커브 ${liveHighlander ? '· ✨하이랜더 OK' : ''}</div>
            <div class="mc-bars">
              ${liveCurve.map((cnt, cost) => `
                <div class="mc-col">
                  <span class="mc-cnt">${cnt || ''}</span>
                  <div class="mc-bar"><div style="height:${(cnt / liveMaxCurve) * 100}%"></div></div>
                  <span class="mc-lbl">${cost === 7 ? '7+' : cost}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="deck-list-scroll">
            ${liveDeckList.map(({ card, qty }) => `
              <div class="deck-row rarity-${card.rarity}" data-jump-cid="${card.id}" title="클릭: 왼쪽 목록에서 [${card.name}] 위치로 이동 · −: 1장 빼기">
                <span class="dr-cost">${card.cost}</span>
                <span class="dr-name">${card.name}</span>
                <span class="dr-qty">${qty > 1 ? `×${qty}` : (card.rarity === 'legendary' ? '★' : `×${qty}`)}</span>
                <button type="button" class="dr-sub-btn" data-side-rem="${card.id}" title="덱에서 1장 빼기">−</button>
              </div>
            `).join('') || '<div class="deck-empty-tip">왼쪽 카드를 클릭해 덱에 추가하세요!</div>'}
          </div>
        `;
        const newListEl = sidebar.querySelector('.deck-list-scroll');
        if (newListEl) newListEl.scrollTop = prevSideScroll;
        bindDeckRowJumpHandlers();
      }
    };

    const removeOneFromDeck = (cid) => {
      const idx = curSlot.cards.indexOf(cid);
      if (idx >= 0) {
        curSlot.cards.splice(idx, 1);
        this.profile.customDecks[this.selectedClass] = curSlot.cards;
        this.saveProfile();
        this.audio.play('card_draw');
        refreshDeckUI();
      }
    };

    const focusCardInGrid = (cid) => {
      this.hideDeckRowPreview();
      let target = this.root.querySelector(`.col-card-wrap[data-wrap-cid="${cid}"]`);
      if (!target) {
        // Card may be hidden by current filter/search OR past the 150-card pagination limit — expand & reset cleanly!
        const allPool = COLLECTIBLE_CARDS
          .filter(c => c.classId === this.selectedClass || c.classId === 'neutral')
          .sort(sortCards);
        const pos = allPool.findIndex(c => c.id === cid);
        if (pos >= (this.deckRenderLimit || 150)) {
          this.deckRenderLimit = Math.max(this.deckRenderLimit || 150, pos + 40);
        }
        this.deckFilter = 'all';
        this.deckManaFilter = 'all';
        this.deckKwFilter = 'all';
        this.deckOwnedOnly = false;
        this.deckSearch = '';
        this._resetScrollOnce = true;
        this.render();
        target = this.root.querySelector(`.col-card-wrap[data-wrap-cid="${cid}"]`);
      }
      if (!target) return;
      this.audio.play('card_draw');
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.classList.remove('card-jump-flash');
      void target.offsetWidth;
      target.classList.add('card-jump-flash');
      setTimeout(() => target.classList.remove('card-jump-flash'), 1500);
    };

    const bindDeckRowJumpHandlers = () => {
      this.root.querySelectorAll('[data-jump-cid]').forEach(el => {
        el.addEventListener('click', (ev) => {
          if (ev.target.closest('[data-side-rem]')) return;
          focusCardInGrid(el.dataset.jumpCid);
        });
        el.addEventListener('mouseenter', () => {
          const card = CARDS[el.dataset.jumpCid];
          if (card) this.showDeckRowPreview(el, card);
        });
        el.addEventListener('mouseleave', () => this.hideDeckRowPreview());
      });
      this.root.querySelectorAll('[data-side-rem]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          this.hideDeckRowPreview();
          removeOneFromDeck(btn.dataset.sideRem);
        });
      });
    };

    const bindCollectionGridHandlers = (scope = this.root) => {
      scope.querySelectorAll('[data-grid-rem]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          removeOneFromDeck(btn.dataset.gridRem);
        });
      });

      scope.querySelectorAll('[data-add-cid]').forEach(el => {
        el.addEventListener('click', () => {
          const id = el.dataset.addCid;
          const card = CARDS[id];
          const owned = getOwnedCount(this.profile, id);
          const allowed = getDeckAllowedCount(this.profile, id);
          const curQty = curSlot.cards.filter(x => x === id).length;
          if (owned === 0) {
            this.showHubToast(`🔒 [${card?.name || '카드'}] 미보유 카드 — 아래 ✨제작 버튼으로 제작할 수 있어요!`, 'warn');
            return;
          }
          if (curQty < allowed && curSlot.cards.length < 30) {
            curSlot.cards.push(id);
            this.profile.customDecks[this.selectedClass] = curSlot.cards;
            this.saveProfile();
            this.audio.play('card_slam');
            refreshDeckUI();
            return;
          }
          if (curQty >= allowed && curQty > 0) {
            for (let i = curSlot.cards.length - 1; i >= 0; i--) {
              if (curSlot.cards[i] === id) curSlot.cards.splice(i, 1);
            }
            this.profile.customDecks[this.selectedClass] = curSlot.cards;
            this.saveProfile();
            this.audio.play('card_draw');
            refreshDeckUI();
            return;
          }
          if (curSlot.cards.length >= 30 && curQty === 0) {
            this.showHubToast('⚠️ 덱이 이미 30장으로 가득 찼습니다! 오른쪽 목록의 − 버튼으로 카드를 빼보세요.', 'warn');
            return;
          }
          if (curQty > 0) removeOneFromDeck(id);
        });
        el.addEventListener('contextmenu', (ev) => {
          ev.preventDefault();
          removeOneFromDeck(el.dataset.addCid);
        });
      });

      scope.querySelectorAll('[data-craft-cid]').forEach(btn => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const cid = btn.dataset.craftCid;
          const res = craftCardWithDust(this.profile, cid);
          if (res.ok) {
            this.saveProfile();
            this.audio.play('legendary');
            this.showHubToast(`✨ [${CARDS[cid]?.name || '카드'}] 제작 완료! (-${res.cost} 가루)`, 'ok');
            refreshDeckUI();
          } else {
            this.showHubToast(`⚠️ 가루가 부족합니다 (보유 ${this.profile.dust} ✨)`, 'warn');
          }
        });
      });
    };

    const rebuildCollectionGridInPlace = () => {
      const gridEl = this.root.querySelector('.collection-grid');
      if (!gridEl) return;
      const liveCounts = {};
      for (const id of curSlot.cards) liveCounts[id] = (liveCounts[id] || 0) + 1;
      const qStr = (this.deckSearch || '').trim().toLowerCase();
      const filteredPool = COLLECTIBLE_CARDS
        .filter(c => c.classId === this.selectedClass || c.classId === 'neutral')
        .filter(c => {
          const owned = getOwnedCount(this.profile, c.id);
          if (this.deckOwnedOnly && owned === 0) return false;
          if (this.deckFilter === 'class' && c.classId !== this.selectedClass) return false;
          if (this.deckFilter === 'neutral' && c.classId !== 'neutral') return false;
          if (this.deckFilter === 'expansion' && !c.isExpansion) return false;
          if (this.deckFilter === 'unowned' && owned >= getCardCap(c)) return false;
          if (this.deckManaFilter === 'low' && c.cost > 2) return false;
          if (this.deckManaFilter === 'mid' && (c.cost < 3 || c.cost > 5)) return false;
          if (this.deckManaFilter === 'high' && c.cost < 6) return false;
          if (!matchKwFilter(c, this.deckKwFilter)) return false;
          if (qStr && !matchesCardSearchQuery(c, qStr)) return false;
          return true;
        })
        .sort(sortCards);

      const renderLim = this.deckRenderLimit || 150;
      gridEl.innerHTML = filteredPool.slice(0, renderLim).map(c => {
        const curQty = liveCounts[c.id] || 0;
        const cap = getCardCap(c);
        const owned = getOwnedCount(this.profile, c.id);
        const allowed = getDeckAllowedCount(this.profile, c.id);
        const canAdd = curQty < allowed && curSlot.cards.length < 30;
        const craftCost = CRAFT_COST[c.rarity] || 40;
        const isGolden = !!this.profile.goldenCards?.[c.id];
        return `
          <div class="col-card-wrap ${owned === 0 ? 'locked' : (curQty >= allowed ? 'maxed' : '')}" data-wrap-cid="${c.id}">
            <div class="col-card-click" data-add-cid="${c.id}" title="${curQty > 0 ? '클릭: 추가 또는 덱에서 빼기 · 우클릭: 1장 빼기' : '클릭해서 덱에 추가'}">
              ${renderFullCardHTML({ ...c, baseCost: c.cost, def: c }, { playable: canAdd, compact: true, extraClass: isGolden ? 'is-golden' : '' })}
            </div>
            <div class="col-foot-row">
              <span class="col-qty-pill">${owned === 0 ? '미보유 (잠금)' : (c.deckCap ? `${curQty} / 최대 ${allowed}장` : `${curQty} / 보유 ${owned}${owned < cap ? ` (최대${cap})` : ''}`)}</span>
              ${curQty > 0 ? `<button class="at-reset col-rem-btn" data-grid-rem="${c.id}" title="덱에서 1장 빼기">−1</button>` : ''}
              ${owned < cap ? `<button class="col-craft-btn" data-craft-cid="${c.id}" ${this.profile.dust < craftCost ? 'disabled' : ''}>✨제작 ${craftCost}</button>` : ''}
            </div>
          </div>
        `;
      }).join('') + (filteredPool.length > renderLim ? `
        <div style="grid-column:1/-1;display:flex;justify-content:center;gap:8px;padding:10px 0;">
          <button class="tavern-gold-btn sm" id="btn-deck-load-more">📄 카드 더 보기 (+150장 · 남은 ${filteredPool.length - renderLim}장)</button>
          <button class="tavern-chip" id="btn-deck-load-all">전체 ${filteredPool.length}장 모두 펼치기</button>
        </div>
      ` : '');
      const cntLbl = this.root.querySelector('.search-cnt-lbl');
      if (cntLbl) cntLbl.textContent = `표시: ${filteredPool.length}종`;
      gridEl.scrollTop = 0;
      bindCollectionGridHandlers(gridEl);
      bindLoadMoreHandlers(gridEl);
    };

    const bindLoadMoreHandlers = (scope) => {
      scope.querySelector('#btn-deck-load-more')?.addEventListener('click', () => {
        this.deckRenderLimit = (this.deckRenderLimit || 150) + 150;
        const gridEl = this.root.querySelector('.collection-grid');
        const prevScroll = gridEl ? gridEl.scrollTop : 0;
        rebuildCollectionGridInPlace();
        if (gridEl) gridEl.scrollTop = prevScroll;
      });
      scope.querySelector('#btn-deck-load-all')?.addEventListener('click', () => {
        this.deckRenderLimit = 5000;
        const gridEl = this.root.querySelector('.collection-grid');
        const prevScroll = gridEl ? gridEl.scrollTop : 0;
        rebuildCollectionGridInPlace();
        if (gridEl) gridEl.scrollTop = prevScroll;
      });
    };

    bindCollectionGridHandlers(this.root);
    bindLoadMoreHandlers(this.root);
    bindDeckRowJumpHandlers();
  }

  renderPackOpener() {
    const customBg = customArt.resolveBoardBg();
    const bgStyle = customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.25), rgba(14,8,4,0.38)), url('${customBg}'); background-size:cover; background-position:center;"` : '';
    const prog = getCollectionProgress(this.profile);
    const packPrice = getPackUnitCost(this.packType);
    const isMythicVault = this.packType === 'mythic_vault';
    const mythicAll = COLLECTIBLE_CARDS.filter(c => c.rarity === 'mythic');
    const mythicOwned = mythicAll.filter(c => getOwnedCount(this.profile, c.id) > 0).length;
    const pityNow = this.profile.mythicPity || 0;
    const fortuneLv = this.profile.cataclysm?.talents?.t_mythic_fortune || 0;
    const effPityMax = Math.max(10, MYTHIC_PITY_MAX - fortuneLv);
    const fmtG = (n) => `${n.toLocaleString()}G`;

    this.root.innerHTML = `
      <div class="tavern-lobby ${customBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">REAL COLLECTION PACKS · 뽑은 카드 즉시 해금 + 중복 자동 가루 환원!</span>
            <h1>여관 카드팩 개봉 <small>❖ 신화 ${mythicOwned}/${mythicAll.length}종 · 확장팩 ${prog.ownedExp}/${prog.totalExp}종 · 전체 ${prog.ownedAll}/${prog.totalAll}종</small></h1>
          </div>
          <div class="th-right">
            <span class="gold-pill">🪙 ${this.profile.gold}G</span>
            <span class="gold-pill dust-pill">✨ ${this.profile.dust} 가루</span>
            <button class="tavern-chip" id="btn-pack-back">로비로 돌아가기</button>
          </div>
        </div>

        <div class="pack-selector-strip scrollable-strip" id="pack-selector-strip">
          <button class="tavern-chip sm mythic-pack-chip ${isMythicVault ? 'gold' : ''}" data-pt="mythic_vault">❖ 신화 성좌 팩 (500G)</button>
          <button class="tavern-chip sm ${this.packType === 'cataclysm60' ? 'gold' : ''}" data-pt="cataclysm60">🌋 대격변: 부서진 성좌 (60종 · NEW!)</button>
          <button class="tavern-chip sm ${this.packType === 'eternity1000' ? 'gold' : ''}" data-pt="eternity1000">🌌 영겁의 오디세이 1000</button>
          <button class="tavern-chip sm ${this.packType === 'pantheon1000' ? 'gold' : ''}" data-pt="pantheon1000">🌠 무한 판테온 1000</button>
          <button class="tavern-chip sm ${this.packType === 'shadows60' ? 'gold' : ''}" data-pt="shadows60">🔮 비밀·전설주문·추방자 (60종)</button>
          <button class="tavern-chip sm ${this.packType === 'grimoire100' ? 'gold' : ''}" data-pt="grimoire100">📖 비전 마도서 100 (주문)</button>
          <button class="tavern-chip sm ${this.packType === 'cosmos300' ? 'gold' : ''}" data-pt="cosmos300">🌌 코스모스 300</button>
          <button class="tavern-chip sm ${this.packType === 'great_dark' ? 'gold' : ''}" data-pt="great_dark">🌌 끝없는 어둠 (70종)</button>
          <button class="tavern-chip sm ${this.packType === 'expedition' ? 'gold' : ''}" data-pt="expedition">⛏️ 성계의 대발굴 (70종)</button>
          <button class="tavern-chip sm ${this.packType === 'titan_war' ? 'gold' : ''}" data-pt="titan_war">⚜️ 티탄 전쟁 (134종)</button>
          <button class="tavern-chip sm ${this.packType === 'dh_master' ? 'gold' : ''}" data-pt="dh_master">🟣 악마사냥꾼 팩</button>
          <button class="tavern-chip sm ${this.packType === 'low_leg' ? 'gold' : ''}" data-pt="low_leg">⚡ 저코 전설 (150종+)</button>
          <button class="tavern-chip sm ${this.packType === 'twilight60' ? 'gold' : ''}" data-pt="twilight60">🌌 성좌의 황혼</button>
          <button class="tavern-chip sm ${this.packType === 'hero_dk' ? 'gold' : ''}" data-pt="hero_dk">👑 영웅 변신</button>
          <button class="tavern-chip sm ${this.packType === 'mega300' ? 'gold' : ''}" data-pt="mega300">메가 300종</button>
          <button class="tavern-chip sm ${this.packType === 'expansion' ? 'gold' : ''}" data-pt="expansion">확장팩 전체</button>
          <button class="tavern-chip sm ${this.packType === 'classic' ? 'gold' : ''}" data-pt="classic">전체 통합</button>
        </div>

        <div class="pack-stage">
          ${this.packBulkSummary ? `
            <div class="bulk-summary-banner">
              ✨ ${this.packBulkSummary.packs}팩 일괄 개봉 완료! 신규 해금 <b>${this.packBulkSummary.newCnt}장</b> · 추가 보유 <b>${this.packBulkSummary.addCnt}장</b> · 중복 가루 <b>+${this.packBulkSummary.dust} ✨</b>${this.packBulkSummary.mythicCnt > 0 ? ` · <b style="color:#ff66c4;">❖ 신화 ${this.packBulkSummary.mythicCnt}장!!</b>` : ''} · 전설 <b>${this.packBulkSummary.legCnt}장</b>!
            </div>
          ` : ''}

          ${!this.packCards ? `
            <div class="sealed-pack-box ${isMythicVault ? 'is-mythic-vault' : ''}">
              <div class="sealed-pack-emblem">${isMythicVault ? '❖ MYTHIC VAULT · PANTHEON 108 ❖' : this.packType === 'cataclysm60' ? '🌋 CATACLYSM: SHATTERED COSMOS 60 PACK 🌋' : this.packType === 'eternity1000' ? '🌌 ETERNITY ODYSSEY 1000 MEGA PACK 🌌' : this.packType === 'pantheon1000' ? '🌠 INFINITE PANTHEON 1000 MEGA PACK 🌠' : this.packType === 'shadows60' ? '🔮 SHADOWS & SECRETS SPECIAL PACK 🔮' : this.packType === 'grimoire100' ? '📖 ARCANE GRIMOIRE 100 SPELL PACK 📖' : this.packType === 'cosmos300' ? '🌌 COSMOS 300 EXPANSION PACK 🌌' : this.packType === 'great_dark' ? '🌌 THE GREAT DARK BEYOND PACK 🌌' : this.packType === 'expedition' ? '⛏️ EXPEDITION & FINALE PACK ⛏️' : this.packType === 'titan_war' ? '⚜️ ETERNAL TITAN WAR PACK ⚜️' : this.packType === 'dh_master' ? '🟣 DEMON HUNTER MASTER PACK 🟣' : this.packType === 'low_leg' ? '⚡ LOW-COST LEGENDARY PACK ⚡' : this.packType === 'twilight60' ? '🌌 ASTRAL TWILIGHT 60 PACK 🌌' : this.packType === 'hero_dk' ? '👑 HERO AWAKENING PACK 👑' : this.packType === 'mega300' ? '✦ MEGA 300 PACK ✦' : this.packType === 'expansion' ? '✦ EXPANSION PACK ✦' : '✦ ALL CARDS PACK ✦'}</div>
              <p>${isMythicVault
                ? `❖ 전설을 초월한 최상위 등급 [신화 (MYTHIC) ${mythicAll.length}종] 전용 금고 팩 (500G)! 1~4번 칸 ${(1.5 + fortuneLv * 0.5).toFixed(1)}% · 마지막 칸 ${(6.0 + fortuneLv * 0.5).toFixed(1)}% · <b>${effPityMax}팩 천장 확정</b> (현재 천장 게이지: <b>${pityNow} / ${effPityMax}팩</b>) · 100% 미보유 신화 우선 · 가루 제작 6,400✨! (AI·아콘 절대 미사용)`
                : this.packType === 'cataclysm60'
                ? '🌋 v13.0.0 [대격변: 부서진 성좌] 신규 60종! 전 11직업×4종 + 중립 16종 (신규 🌋 대격변 키워드 + 마지막 슬롯 1.5% 확률로 대격변 초월 ❖신화 8종 출현)! 전 슬롯 전설 35% · 마지막 칸 65%!'
                : this.packType === 'eternity1000'
                ? '🌌 v12.0.0 초대형 1,000장 확장팩! 전 11직업×75장 + 중립 175장 (주문 360 · 하수인 530 · 무기 65 · 장소 45 · 거수+2 · 휴면 각성 · 비취 · 방어관통 · 우주선·주입·압살·제련 총출동)! 전 슬롯 전설 35% · 마지막 칸 65%!'
                : this.packType === 'pantheon1000'
                ? '🌠 사상 최대 규모 1,000장 대형 확장팩! 전 11직업×75장 + 중립 175장 (신규 주문 350장 · 하수인 553장 · 무기 52장 · 장소 45장 · 전설 120종+)! 전 슬롯 전설 35% · 마지막 칸 65%!'
                : this.packType === 'shadows60'
                ? '🔮 신규 비밀 15종(전용 엔진 트리거!) + 전 11직업·중립 전설 주문 24종 + 추방자 21종 = 총 60종! 전 슬롯 전설 35% · 마지막 칸 65%!'
                : this.packType === 'grimoire100'
                ? '📖 100% 주문 카드만 등장하는 비전 마도서 100 팩! 11직업×8장 + 중립 12장 = 총 100종 신규 주문(제련·주입·압살·피날레·발굴·추방자·우주선·전설 주문 12종)! 마지막 칸 전설 65%!'
                : this.packType === 'cosmos300'
                ? '🌌 11개 직업 + 중립 총 300종 대형 확장팩 코스모스 300! 우주선·주입·압살·발굴·미니미·피날레·추방자·합체·광폭·휴면·제련 총집합! 마지막 칸 전설 65%!'
                : this.packType === 'great_dark'
                ? '🚀 성계 우주선 부품 · 🩸✨ 주입 · 💥⚔️ 압살 포함 끝없는 어둠 신규 70종 총출동! 마지막 칸 전설 65%!'
                : this.packType === 'expedition'
                ? '⛏️ 발굴(4단계 전설 보물) · 🧩 미니미 · 🎵 피날레 · 도적 비밀 포함 성계의 대발굴 신규 70종 총출동! 마지막 칸 전설 65%!'
                : this.packType === 'titan_war'
                ? '⚜️ 14종 전설 티탄 + 🧲합체·🔥광폭·🌑휴면·⚒️제련 40종 + 영겁의 티탄 전쟁 80종 총출동! 마지막 칸 전설 65%!'
                : this.packType === 'dh_master'
                  ? '제11직업 🟣 악마사냥꾼 35종 + 추방자·악마변신 영웅카드·검은사원 장소·아르거스 티탄 대확률 등장!'
                : this.packType === 'low_leg'
                  ? '0~3코스트 초고속 전설 150종+ 총집합! 마지막 칸 전설 75% · 전 슬롯 42% 초고확률!'
                : this.packType === 'twilight60'
                  ? '최신 확장팩 [🌌 성좌의 황혼 60종] + 저코 전설 + 시즌 I 장소·퀘스트·거수 대확률 등장!'
                : this.packType === 'hero_dk'
                  ? '10개 직업 전설 영웅 교체 카드(서리 리치·칠흑의 기사·스컬지 군주·리치 아서 등) 대확률 등장!'
                  : this.packType === 'mega300'
                    ? '신규 300종 + 원기옥·인신 공양·엑스칼리버 + 영웅 변신 카드까지 등장!'
                    : this.packType === 'expansion'
                      ? '비밀·비취·하이랜더·고대신 + 메가 300종 + 영웅 변신 + 성좌의 황혼 확장팩 전체 등장! (+ 초극희귀 0.2% 슬롯 ❖신화 잭팟!)'
                      : '전 카드 통합 등장 + 12% 황금 카드 + 중복 시 신비한 가루 자동 지급! (+ 초극희귀 0.2% 슬롯 ❖신화 잭팟!)'}</p>
              <div class="pack-btn-row">
                <button class="tavern-gold-btn xl" id="btn-open-pack" ${this.profile.gold < packPrice ? 'disabled' : ''}>1팩 개봉 (${fmtG(packPrice)})</button>
                <button class="tavern-chip lg gold" id="btn-open-5packs" ${this.profile.gold < packPrice * 5 ? 'disabled' : ''}>⚡ 5팩 연속 (${fmtG(packPrice * 5)})</button>
                <button class="tavern-chip lg art-btn" id="btn-open-10packs" ${this.profile.gold < packPrice * 10 ? 'disabled' : ''}>🔥 10팩 폭풍 개봉 (${fmtG(packPrice * 10)})</button>
                <button class="tavern-chip lg gold" id="btn-open-20packs" ${this.profile.gold < packPrice * 20 ? 'disabled' : ''}>💥 20팩 대폭발 (${fmtG(packPrice * 20)})</button>
              </div>
            </div>
          ` : `
            <div class="pack-cards-row">
              ${this.packCards.map((entry, idx) => {
                const c = entry.card;
                const flipped = this.flippedIdx.has(idx);
                return flipped ? `
                  <div class="pack-reveal rarity-${c.rarity} ${entry.isGolden ? 'golden-reveal' : ''}">
                    ${c.rarity === 'mythic' ? '<div class="leg-shout mythic-shout">❖ 신화 카드 강림!! ❖</div>' : c.rarity === 'legendary' ? '<div class="leg-shout">★ 전설 카드!! ★</div>' : ''}
                    ${renderFullCardHTML({ ...c, baseCost: c.cost, def: c }, { playable: false, extraClass: `pack-card-face rarity-glow-${c.rarity} ${entry.isGolden ? 'is-golden' : ''}` })}
                    <div class="pack-status-pill st-${entry.status}">
                      ${entry.isGolden ? '✨황금 · ' : ''}${entry.status === 'new' ? 'NEW 해금!' : entry.status === 'added' ? '+1 보유!' : `중복 +${entry.dustGained} 가루`}
                    </div>
                  </div>
                ` : `
                  <button class="pack-card-back rarity-hint-${c.rarity}" data-flip="${idx}">
                    <div class="pcb-emblem">${c.rarity === 'mythic' ? '❖' : '✦'}</div>
                    <span>클릭해서 공개</span>
                  </button>
                `;
              }).join('')}
            </div>
            <div class="pack-foot">
              ${this.flippedIdx.size < 5
                ? '<button class="tavern-chip" id="btn-flip-all">모두 공개</button>'
                : `
                  <button class="tavern-gold-btn" id="btn-open-another" ${this.profile.gold < packPrice ? 'disabled' : ''}>1팩 더 개봉 (${fmtG(packPrice)})</button>
                  <button class="tavern-chip gold" id="btn-open-5more" ${this.profile.gold < packPrice * 5 ? 'disabled' : ''}>⚡ 5팩 연속 (${fmtG(packPrice * 5)})</button>
                  <button class="tavern-chip art-btn" id="btn-open-10more" ${this.profile.gold < packPrice * 10 ? 'disabled' : ''}>🔥 10팩 개봉 (${fmtG(packPrice * 10)})</button>
                  <button class="tavern-chip gold" id="btn-open-20more" ${this.profile.gold < packPrice * 20 ? 'disabled' : ''}>💥 20팩 대폭발 (${fmtG(packPrice * 20)})</button>
                  <button class="tavern-chip" id="btn-pack-to-deck">덱 편성하러 가기</button>
                `}
            </div>
          `}
        </div>
      </div>
    `;

    this.root.querySelector('#btn-pack-back').addEventListener('click', () => { this.packCards = null; this.packBulkSummary = null; this.open('lobby'); });
    this.root.querySelector('#btn-pack-to-deck')?.addEventListener('click', () => { this.packCards = null; this.packBulkSummary = null; this.open('deck'); });
    const packStrip = this.root.querySelector('#pack-selector-strip');
    packStrip?.addEventListener('wheel', (ev) => {
      if (packStrip.scrollWidth > packStrip.clientWidth && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
        ev.preventDefault();
        packStrip.scrollLeft += ev.deltaY;
      }
    }, { passive: false });
    this.root.querySelectorAll('[data-pt]').forEach(b => b.addEventListener('click', () => {
      this.packType = b.dataset.pt;
      this.packCards = null;
      this.packBulkSummary = null;
      this.render();
    }));

    const openOnePack = () => {
      const unitCost = getPackUnitCost(this.packType);
      if (this.profile.gold < unitCost) return;
      this.profile.gold -= unitCost;
      this.packBulkSummary = null;
      this.packCards = rollPackCards(this.profile, this.packType);
      this.flippedIdx = new Set();
      this.saveProfile();
      this.audio.play('spell_cast');
      this.render();
    };

    const openBulkPacks = (numPacks) => {
      const totalCost = numPacks * getPackUnitCost(this.packType);
      if (this.profile.gold < totalCost) return;
      this.profile.gold -= totalCost;
      let newCnt = 0, addCnt = 0, dust = 0, legCnt = 0, mythicCnt = 0;
      let bestAll = [];
      for (let p = 0; p < numPacks; p++) {
        const res = rollPackCards(this.profile, this.packType);
        for (const e of res) {
          if (e.status === 'new') newCnt++;
          else if (e.status === 'added') addCnt++;
          dust += e.dustGained;
          if (e.card.rarity === 'mythic') mythicCnt++;
          else if (e.card.rarity === 'legendary') legCnt++;
          bestAll.push(e);
        }
      }
      const rankOrd = { mythic: 5, legendary: 4, epic: 3, rare: 2, common: 1, free: 0 };
      bestAll.sort((a, b) => (rankOrd[b.card.rarity] - rankOrd[a.card.rarity]) || (b.isGolden ? 1 : 0) - (a.isGolden ? 1 : 0));
      this.packCards = bestAll.slice(0, 5);
      this.flippedIdx = new Set([0, 1, 2, 3, 4]);
      this.packBulkSummary = { packs: numPacks, newCnt, addCnt, dust, legCnt, mythicCnt };
      this.saveProfile();
      this.audio.play((mythicCnt > 0 || legCnt > 0) ? 'legendary' : 'card_slam');
      this.render();
    };

    this.root.querySelector('#btn-open-pack')?.addEventListener('click', openOnePack);
    this.root.querySelector('#btn-open-another')?.addEventListener('click', openOnePack);
    this.root.querySelector('#btn-open-5packs')?.addEventListener('click', () => openBulkPacks(5));
    this.root.querySelector('#btn-open-5more')?.addEventListener('click', () => openBulkPacks(5));
    this.root.querySelector('#btn-open-10packs')?.addEventListener('click', () => openBulkPacks(10));
    this.root.querySelector('#btn-open-10more')?.addEventListener('click', () => openBulkPacks(10));
    this.root.querySelector('#btn-open-20packs')?.addEventListener('click', () => openBulkPacks(20));
    this.root.querySelector('#btn-open-20more')?.addEventListener('click', () => openBulkPacks(20));

    this.root.querySelectorAll('[data-flip]').forEach(b => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.flip);
        this.flippedIdx.add(idx);
        const c = this.packCards[idx].card;
        this.audio.play((c.rarity === 'mythic' || c.rarity === 'legendary') ? 'legendary' : 'card_draw');
        this.render();
      });
    });
    this.root.querySelector('#btn-flip-all')?.addEventListener('click', () => {
      const hasHigh = this.packCards.some(e => e.card.rarity === 'mythic' || e.card.rarity === 'legendary');
      for (let i = 0; i < 5; i++) this.flippedIdx.add(i);
      this.audio.play(hasHigh ? 'legendary' : 'card_slam');
      this.render();
    });
  }

  // ==================== IN-GAME CUSTOM CARD FORGE (Create Unlimited Cards!) ====================
  renderCardForge() {
    const customBg = customArt.resolveBoardBg();
    const bgStyle = customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.3), rgba(14,8,4,0.44)), url('${customBg}'); background-size:cover; background-position:center;"` : '';
    const customList = getCustomCardsList();
    const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);

    this.root.innerHTML = `
      <div class="tavern-lobby ${customBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">CUSTOM CARD FORGE · 원하는 하스스톤 카드 성능 직접 무제한 제작!</span>
            <h1>🛠 커스텀 카드 제작기</h1>
          </div>
          <div class="th-right">
            <button class="tavern-chip" id="btn-forge-art">🎨 제작한 카드 일러 넣기</button>
            <button class="tavern-gold-btn sm" id="btn-forge-back">로비로 돌아가기</button>
          </div>
        </div>

        <div class="forge-layout">
          <form class="lobby-panel forge-form" id="forge-form">
            <h3>새 카드 스펙 설정</h3>
            ${this.forgeNotice ? `<div class="forge-notice">${this.forgeNotice}</div>` : ''}
            <div class="ff-row">
              <label>카드 이름 <input type="text" name="name" required placeholder="예: 나만의 전설 용" maxlength="20"></label>
              <label>직업
                <select name="classId">
                  <option value="neutral">중립 (전 직업)</option>
                  ${playableClasses.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                </select>
              </label>
            </div>
            <div class="ff-row">
              <label>종류
                <select name="type" id="ff-type">
                  <option value="minion">하수인</option>
                  <option value="spell">주문</option>
                  <option value="weapon">무기</option>
                  <option value="location">🏛️ 장소 (건물)</option>
                  <option value="hero">👑 영웅 교체</option>
                </select>
              </label>
              <label>등급
                <select name="rarity">
                  <option value="legendary">전설 (덱 1장)</option>
                  <option value="epic">영웅 (덱 2장)</option>
                  <option value="rare">희귀 (덱 2장)</option>
                  <option value="common">일반 (덱 2장)</option>
                </select>
              </label>
              <label>비용 (0~10) <input type="number" name="cost" min="0" max="10" value="5"></label>
            </div>
            <div class="ff-row">
              <label>공격력 <input type="number" name="atk" min="0" max="30" value="5"></label>
              <label>체력 / 내구도 / 방어도 <input type="number" name="hp" min="1" max="30" value="5"></label>
              <label>주문 공격력+ <input type="number" name="spellDamage" min="0" max="10" value="0"></label>
              <label>🩸 출혈 (0~5) <input type="number" name="bleed" min="0" max="5" value="0"></label>
            </div>
            <div class="ff-kw-row">
              <span>키워드 V3:</span>
              <label><input type="checkbox" name="kw" value="taunt"> 도발</label>
              <label><input type="checkbox" name="kw" value="divineShield"> 천보</label>
              <label><input type="checkbox" name="kw" value="charge"> 돌진</label>
              <label><input type="checkbox" name="kw" value="rush"> 속공</label>
              <label><input type="checkbox" name="kw" value="windfury"> 질풍</label>
              <label><input type="checkbox" name="kw" value="lifesteal"> 생흡</label>
              <label><input type="checkbox" name="kw" value="poisonous"> 독성</label>
              <label><input type="checkbox" name="kw" value="stealth"> 👤 은신</label>
              <label><input type="checkbox" name="kw" value="reflect"> 🪞 반사</label>
              <label><input type="checkbox" name="kw" value="reborn"> ♻️ 환생</label>
              <label><input type="checkbox" name="kw" value="spellburst"> ✨ 마법폭주</label>
              <label><input type="checkbox" name="tradeable" value="1"> 🔄 교환성</label>
              <label><input type="checkbox" name="magnetic" value="1"> 🧲 합체(기계)</label>
              <label><input type="checkbox" name="frenzy" value="1"> 🔥 광폭</label>
              <label><input type="checkbox" name="outcast" value="1"> 🟣 추방자</label>
              <label><input type="checkbox" name="dormant" value="1"> 🌑 휴면 2턴</label>
              <label><input type="checkbox" name="kw" value="critical"> 💥 치명</label>
            </div>
            <div class="ff-row">
              <label>특수 효과
                <select name="fx">
                  <option value="none">없음 (순수 스탯/키워드)</option>
                  <option value="bc_draw">전투의 함성: 카드 N장 드로우</option>
                  <option value="bc_heal">전투의 함성: 내 영웅 N 회복</option>
                  <option value="bc_drain">전투의 함성: 적 영웅 N피해 & N회복</option>
                  <option value="bc_armor">전투의 함성: 방어도 +N</option>
                  <option value="bc_corpses">전투의 함성: 💀 시체 +N 획득</option>
                  <option value="bc_jade">전투의 함성: 비취 골렘 소환</option>
                  <option value="bc_buff_all">전투의 함성: 다른 아군 +N/+N</option>
                  <option value="eot_dmg">턴 종료 시: 무작위 적에게 N 피해</option>
                  <option value="sp_dmg">주문: 대상에게 N 피해</option>
                  <option value="sp_aoe">주문: 모든 적 하수인에게 N 피해</option>
                  <option value="sp_destroy">주문: 적 하수인 즉시 처치</option>
                  <option value="sp_draw">주문: 카드 N장 드로우</option>
                  <option value="sp_armor">주문: 방어도 +N & 카드 1장 드로우</option>
                  <option value="sp_heal_draw">주문: 영웅 N회복 + 카드 2장 드로우</option>
                </select>
              </label>
              <label>효과 수치 N <input type="number" name="fxVal" min="1" max="20" value="3"></label>
            </div>
            <div class="forge-balance-bar">
              <label class="fbb-toggle">
                <input type="checkbox" id="chk-forge-fair" ${this.forgeFairMode ? 'checked' : ''}>
                <b>${this.forgeFairMode ? '⚖️ 공정 밸런스 모드 ON (권장 · 키워드 최대 3개 & 코스트 자동 보정)' : '🔓 샌드박스 무제한 모드 (0코 30/30 신 카드 자유 제작!)'}</b>
              </label>
              <div class="fbb-meter" id="forge-balance-meter">⚖️ 실시간 파워 버짓 계산 중…</div>
            </div>
            <button type="submit" class="tavern-gold-btn lg">⚒ 카드 생성 & 내 컬렉션에 추가!</button>
            <div class="deck-code-bar" style="margin-top:8px">
              <input type="text" class="tavern-search-input" id="inp-forge-code" placeholder="AHC_... 공유 카드 코드 붙여넣기">
              <button type="button" class="tavern-chip" id="btn-forge-import">📥 코드로 가져오기</button>
            </div>
          </form>

          <div class="lobby-panel forge-list-panel">
            <h3>내가 만든 커스텀 카드 (${customList.length}종)</h3>
            <div class="collection-grid">
              ${customList.length === 0 ? '<div class="elo-empty">아직 만든 커스텀 카드가 없습니다. 왼쪽에서 바로 만들어 덱에 넣어보세요!</div>' : customList.map(c => `
                <div class="col-card-wrap">
                  ${renderFullCardHTML({ ...c, baseCost: c.cost, def: c }, { playable: true, compact: true })}
                  <div class="col-foot-row">
                    <button class="col-craft-btn" data-share-custom="${c.id}">📋 코드 복사</button>
                    <button class="at-reset" data-del-custom="${c.id}">삭제</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#btn-forge-back').addEventListener('click', () => { this.forgeNotice = ''; this.open('lobby'); });
    this.root.querySelector('#btn-forge-art').addEventListener('click', () => { this.forgeNotice = ''; this.open('art'); });

    const forgeFormEl = this.root.querySelector('#forge-form');
    const fairChk = this.root.querySelector('#chk-forge-fair');
    const meterEl = this.root.querySelector('#forge-balance-meter');
    const updateForgeMeter = () => {
      if (!forgeFormEl || !meterEl) return;
      const fd = new FormData(forgeFormEl);
      const spec = {
        type: String(fd.get('type') || 'minion'),
        cost: Number(fd.get('cost')) || 0,
        atk: Number(fd.get('atk')) || 0,
        hp: Number(fd.get('hp')) || 1,
        spellDamage: Number(fd.get('spellDamage')) || 0,
        bleed: Number(fd.get('bleed')) || 0,
        keywords: fd.getAll('kw').map(String),
        tradeable: !!fd.get('tradeable'),
        magnetic: !!fd.get('magnetic'),
        frenzy: !!fd.get('frenzy'),
        outcast: !!fd.get('outcast'),
        dormant: !!fd.get('dormant'),
        fx: String(fd.get('fx') || 'none'),
        fxVal: Number(fd.get('fxVal')) || 1
      };
      const ev = evaluateCustomCardBalance(spec);
      const lbl = ev.verdict === 'fair' ? '✅ 공정 밸런스' : ev.verdict === 'strong' ? '⚡ 약간 강함' : '🔥 오버파워(OP)';
      meterEl.className = `fbb-meter v-${ev.verdict}`;
      meterEl.textContent = `${lbl} · 파워 ${ev.powerPts}pt → 권장 비용 ${ev.recommendedCost}코 (설정 ${spec.cost}코 · 키워드 ${ev.totalKwCount}개)`;
    };
    fairChk?.addEventListener('change', () => {
      this.forgeFairMode = fairChk.checked;
      this.render();
    });
    forgeFormEl?.addEventListener('input', updateForgeMeter);
    forgeFormEl?.addEventListener('change', updateForgeMeter);
    updateForgeMeter();

    forgeFormEl.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const name = String(fd.get('name') || '').trim();
      if (!name) return;
      const classId = String(fd.get('classId') || 'neutral');
      const type = String(fd.get('type') || 'minion');
      const rarity = String(fd.get('rarity') || 'legendary');
      let cost = Math.max(0, Math.min(10, Number(fd.get('cost')) || 0));
      let atk = Math.max(0, Math.min(30, Number(fd.get('atk')) || 1));
      let hp = Math.max(1, Math.min(30, Number(fd.get('hp')) || 1));
      let spellDamage = Math.max(0, Math.min(10, Number(fd.get('spellDamage')) || 0));
      let bleed = Math.max(0, Math.min(5, Number(fd.get('bleed')) || 0));
      let keywords = fd.getAll('kw').map(String);
      const tradeable = fd.get('tradeable') === '1';
      const fx = String(fd.get('fx') || 'none');
      let n = Math.max(1, Math.min(20, Number(fd.get('fxVal')) || 2));
      let fairAdjustedNote = '';
      if (this.forgeFairMode) {
        if (keywords.length > 3) keywords = keywords.slice(0, 3);
        const bal = evaluateCustomCardBalance({
          type, cost, atk, hp, spellDamage, bleed, keywords, tradeable,
          magnetic: !!fd.get('magnetic'), frenzy: !!fd.get('frenzy'), outcast: !!fd.get('outcast'), dormant: !!fd.get('dormant'),
          fx, fxVal: n
        });
        if (bal.overBudget > 0) {
          const oldCost = cost;
          cost = Math.max(cost, bal.recommendedCost);
          if (type === 'minion') {
            atk = Math.min(atk, Math.max(1, cost * 2 + 1));
            hp = Math.min(hp, Math.max(1, cost * 2 + 2));
            spellDamage = Math.min(spellDamage, Math.max(1, Math.floor(cost / 2)));
          } else if (type === 'weapon') {
            atk = Math.min(atk, Math.max(1, cost + 2));
          }
          n = Math.min(n, Math.max(2, cost + 1));
          bleed = Math.min(bleed, 3);
          fairAdjustedNote = ` (⚖️ 공정 보정 적용: ${oldCost}코→${cost}코)`;
        }
      }
      if (bleed > 0 && !keywords.includes('bleed')) keywords.push('bleed');

      const cardDef = {
        id: `custom_${Date.now()}_${Math.floor(Math.random() * 999)}`,
        name, classId, type, rarity, cost,
        atk: (type === 'minion' || type === 'weapon') ? atk : 0,
        hp: type === 'minion' ? hp : 0,
        dur: (type === 'weapon' || type === 'location') ? Math.max(2, Math.min(6, hp)) : 0,
        armorGain: type === 'hero' ? Math.max(5, Math.min(15, hp)) : 0,
        spellDamage: type === 'minion' ? spellDamage : 0,
        bleed,
        tradeable,
        keywords: type === 'minion' ? keywords : keywords.filter(k => k === 'critical' || k === 'bleed'),
        art: type === 'spell' ? './assets/art/card_fireball.jpg'
          : type === 'weapon' ? './assets/art/card_axe.jpg'
          : type === 'location' ? './assets/art/loc_sanctum.jpg'
          : type === 'hero' ? './assets/art/hero_dk_class.jpg'
          : './assets/art/card_dragon.jpg',
        isCustomForged: true,
        desc: ''
      };

      const descParts = [];
      if (tradeable) descParts.push('<b>교환성</b>');
      const activeKws = cardDef.keywords;
      if (activeKws.length) {
        const kwKo = { taunt: '도발', divineShield: '천상의 보호막', charge: '돌진', rush: '속공', windfury: '질풍', lifesteal: '생명력 흡수', poisonous: '독성', stealth: '은신', reflect: '반사', reborn: '환생', spellburst: '마법폭주', critical: '치명' };
        descParts.push(activeKws.map(k =>
          k === 'critical' ? '<b class="kw-crit">치명</b>'
            : k === 'bleed' ? `<b class="kw-bleed">출혈 ${bleed}</b>`
            : `<b>${kwKo[k] || k}</b>`
        ).join(', '));
      }
      if (type === 'minion' && activeKws.includes('spellburst')) {
        cardDef.spellburst = { type: 'aoe_enemies', amount: Math.max(1, Math.min(5, n)) };
      }
      if (type === 'minion' && fd.get('magnetic')) {
        cardDef.tribe = 'mech';
        cardDef.magnetic = true;
        descParts.push('기계. <b>🧲 합체</b>.');
      }
      if (type === 'minion' && fd.get('frenzy')) {
        cardDef.frenzy = { type: 'draw_and_shield', draw: 2 };
        descParts.push('<b>🔥 광폭:</b> 2드로우 & 천보!');
      }
      if (fd.get('outcast')) {
        cardDef.outcast = { costReduce: 1, draw: 1 };
        descParts.push('<b>🟣 추방자:</b> 비용 -1 & 1드로우!');
      }
      if (type === 'minion' && fd.get('dormant')) {
        cardDef.dormantTurns = 2;
        cardDef.dormantAwaken = { type: 'aoe_enemies', amount: 3 };
        descParts.push('<b>🌑 휴면 2턴</b> (각성 시 적 전체 3딜).');
      }
      if (spellDamage > 0 && type === 'minion') descParts.push(`<b>주문 공격력 +${spellDamage}</b>`);

      if (type === 'location') {
        cardDef.locEffect = { type: 'loc_freeze_draw', amount: Math.max(1, Math.min(4, n)) };
        descParts.push(`<b>🏛️ 장소 (내구도 ${cardDef.dur})</b>. 발동: 무작위 적 피해 ${cardDef.locEffect.amount} & 빙결 + 1드로우!`);
      } else if (type === 'hero') {
        cardDef.heroPower = { id: `hp_${cardDef.id}`, name: `${name}의 권능`, cost: 2, needsTarget: false, desc: `적 영웅에게 피해 ${Math.min(4, n)} & 방어도 +2`, effect: { type: 'enemy_hero_dmg', amount: Math.min(4, n), armor: 2 } };
        cardDef.battlecry = { type: 'gain_armor', amount: Math.min(10, n) };
        descParts.push(`<b>👑 영웅 교체 (+방어도 ${cardDef.armorGain})</b>. 강화 영능: 적 영웅 피해 ${Math.min(4, n)} & 방어도 +2!`);
      } else if (type === 'weapon') {
        if (fx === 'bc_armor') { cardDef.battlecry = { type: 'gain_armor', amount: n }; descParts.push(`<b>전투의 함성:</b> 방어도 +${n}.`); }
        else if (fx === 'bc_draw') { cardDef.battlecry = { type: 'draw', amount: n }; descParts.push(`<b>전투의 함성:</b> 카드 ${n}장 드로우.`); }
        else if (fx === 'bc_heal') { cardDef.battlecry = { type: 'heal_hero', amount: n }; descParts.push(`<b>전투의 함성:</b> 영웅 생명력 ${n} 회복.`); }
      } else if (type === 'minion') {
        if (fx === 'bc_draw') { cardDef.battlecry = { type: 'draw', amount: n }; descParts.push(`<b>전투의 함성:</b> 카드 ${n}장 드로우.`); }
        else if (fx === 'bc_heal') { cardDef.battlecry = { type: 'heal_hero', amount: n }; descParts.push(`<b>전투의 함성:</b> 영웅 생명력 ${n} 회복.`); }
        else if (fx === 'bc_drain') { cardDef.battlecry = { type: 'drain_hero', amount: n }; descParts.push(`<b>전투의 함성:</b> 적 영웅 피해 ${n}, 내 영웅 ${n} 회복.`); }
        else if (fx === 'bc_armor') { cardDef.battlecry = { type: 'gain_armor', amount: n }; descParts.push(`<b>전투의 함성:</b> 방어도 +${n}.`); }
        else if (fx === 'bc_corpses') { cardDef.battlecry = { type: 'gain_corpses', amount: n }; descParts.push(`<b>전투의 함성:</b> 💀 시체 +${n} 획득.`); }
        else if (fx === 'bc_jade') { cardDef.battlecry = { type: 'summon_jade' }; descParts.push('<b>전투의 함성:</b> 비취 골렘 소환.'); }
        else if (fx === 'bc_buff_all') { cardDef.battlecry = { type: 'buff_all_allies', atk: n, hp: n }; descParts.push(`<b>전투의 함성:</b> 다른 아군 +${n}/+${n}.`); }
        else if (fx === 'eot_dmg') { cardDef.endOfTurnDmg = n; descParts.push(`<b>턴 종료 시:</b> 무작위 적에게 피해 ${n}.`); }
      } else if (type === 'spell') {
        if (fx === 'sp_aoe') { cardDef.effect = { type: 'aoe_enemies', amount: n }; descParts.push(`모든 적 하수인에게 피해 $${n}.`); }
        else if (fx === 'sp_destroy') { cardDef.needsTarget = true; cardDef.targetFilter = 'enemy_minion'; cardDef.effect = { type: 'destroy' }; descParts.push('적 하수인을 즉시 처치합니다.'); }
        else if (fx === 'sp_draw') { cardDef.effect = { type: 'draw', amount: n }; descParts.push(`카드를 ${n}장 뽑습니다.`); }
        else if (fx === 'sp_armor' || fx === 'bc_armor') { cardDef.effect = { type: 'armor_draw', armor: n, draw: 1 }; descParts.push(`방어도 +${n} 및 카드 1장 드로우.`); }
        else if (fx === 'sp_heal_draw') { cardDef.effect = { type: 'heal_and_draw', heal: n, draw: 2 }; descParts.push(`영웅 생명력 ${n} 회복, 카드 2장 드로우.`); }
        else { cardDef.needsTarget = true; cardDef.targetFilter = 'any'; cardDef.effect = { type: 'damage', amount: n }; descParts.push(`대상에게 피해 $${n}를 줍니다.`); }
      }
      cardDef.desc = descParts.join(' ');

      saveCustomCard(cardDef);
      this.profile.collection[cardDef.id] = getCardCap(cardDef);
      this.saveProfile();
      this.forgeNotice = `✨ [${name}] 생성 완료!${fairAdjustedNote} 이제 덱 편성에서 바로 넣거나 공유 코드로 친구에게 보낼 수 있어!`;
      this.audio.play('legendary');
      this.render();
    });

    this.root.querySelectorAll('[data-share-custom]').forEach(btn => {
      btn.addEventListener('click', () => {
        const c = CARDS[btn.dataset.shareCustom];
        if (!c) return;
        const code = 'AHC_' + btoa(unescape(encodeURIComponent(JSON.stringify(c))));
        try { navigator.clipboard?.writeText(code); } catch (_) {}
        this.forgeNotice = `📋 [${c.name}] 공유 코드 복사 완료! (${code.slice(0, 26)}...)`;
        this.audio.play('coin');
        this.render();
      });
    });

    this.root.querySelector('#btn-forge-import')?.addEventListener('click', () => {
      const raw = (this.root.querySelector('#inp-forge-code')?.value || '').trim();
      if (!raw.startsWith('AHC_')) { this.forgeNotice = '❌ AHC_ 로 시작하는 올바른 카드 코드가 아닙니다.'; this.render(); return; }
      try {
        const obj = JSON.parse(decodeURIComponent(escape(atob(raw.slice(4)))));
        if (!obj?.name || !obj?.type) throw new Error('형식 오류');
        obj.id = `custom_imp_${Date.now()}`;
        obj.isCustomForged = true;
        saveCustomCard(obj);
        this.profile.collection[obj.id] = getCardCap(obj);
        this.saveProfile();
        this.forgeNotice = `📥 공유 카드 [${obj.name}] 불러오기 완료!`;
        this.audio.play('legendary');
        this.render();
      } catch (err) {
        this.forgeNotice = `❌ 카드 코드 해석 실패: ${err.message}`;
        this.render();
      }
    });

    this.root.querySelectorAll('[data-del-custom]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delCustom;
        deleteCustomCard(id);
        delete this.profile.collection[id];
        for (const d of Object.values(this.profile.customDecks)) {
          for (let i = d.length - 1; i >= 0; i--) if (d[i] === id) d.splice(i, 1);
        }
        this.saveProfile();
        this.audio.play('card_draw');
        this.render();
      });
    });
  }

  // ==================== CUSTOM ILLUSTRATION STUDIO (Drag-Drop / File Picker -> IndexedDB) ====================
  renderArtStudio() {
    const allHeroes = Object.values(CLASSES);
    const aq = (this.artSearch || '').trim().toLowerCase();
    const filteredCards = Object.values(CARDS).filter(c => {
      if (this.artFilter !== 'all' && c.classId !== this.artFilter) return false;
      if (aq && !(c.name.toLowerCase().includes(aq) || c.id.toLowerCase().includes(aq))) return false;
      return true;
    });
    const boardBg = customArt.resolveBoardBg();
    const bgStyle = boardBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.32), rgba(14,8,4,0.45)), url('${boardBg}'); background-size:cover; background-position:center;"` : '';

    this.root.innerHTML = `
      <div class="tavern-lobby ${boardBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">CUSTOM ILLUSTRATION STUDIO · 클릭 또는 이미지 드래그 앤 드롭 (자동 저장)</span>
            <h1>🎨 내 일러스트 넣기</h1>
          </div>
          <div class="th-right">
            <button class="tavern-chip" id="btn-art-clear-all">전체 기본 일러로 복원</button>
            <button class="tavern-gold-btn sm" id="btn-art-back">적용 완료 & 로비로</button>
          </div>
        </div>

        <div class="art-studio-scroll">
          <div class="art-section-title">1. 게임판 배경 이미지 (드래그 앤 드롭 또는 클릭)</div>
          <div class="art-drop-row">
            <label class="art-drop-card wide" data-drop-key="board:bg">
              ${boardBg ? `<img src="${boardBg}" alt="보드 배경">` : '<div class="adc-placeholder">기본 여관 테이블</div>'}
              <div class="adc-meta">
                <b>여관 게임판 배경</b>
                <small>클릭하거나 이미지를 여기로 드래그하세요 (PNG/JPG/WebP)</small>
              </div>
              <input type="file" accept="image/*" hidden data-file-key="board:bg">
            </label>
            ${boardBg ? `<button class="tavern-chip" data-reset-key="board:bg">배경 복원</button>` : ''}
          </div>

          <div class="art-section-title">2. 영웅 & 보스 초상화 (${allHeroes.length}종) — 클릭하거나 이미지를 카드 위에 드래그</div>
          <div class="art-grid heroes">
            ${allHeroes.map(h => {
              const key = `hero:${h.id}`;
              const src = customArt.resolveHeroArt(h.id, h.portrait);
              const isCustom = customArt.hasCustom(key);
              return `
                <div class="art-tile ${isCustom ? 'customized' : ''}">
                  <label class="art-drop-card" data-drop-key="${key}">
                    <img src="${src}" alt="${h.heroName}">
                    <div class="adc-overlay">이미지 교체</div>
                    <input type="file" accept="image/*" hidden data-file-key="${key}">
                  </label>
                  <div class="at-foot">
                    <span><b>${h.heroName}</b> <small>(${h.name})</small></span>
                    ${isCustom ? `<button class="at-reset" data-reset-key="${key}">복원</button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="art-section-title">3. 카드 일러스트 (${filteredCards.length} / 총 ${Object.keys(CARDS).length}종) — 직업 필터 & 검색</div>
          <div class="deck-search-bar">
            <input type="text" class="tavern-search-input" id="inp-art-search" value="${this.artSearch}" placeholder="🔍 카드 이름 검색...">
            <button class="tavern-chip ${this.artFilter === 'all' ? 'gold' : ''}" data-af="all">전체</button>
            ${Object.values(CLASSES).filter(c => !c.isBossOnly).map(c => `<button class="tavern-chip ${this.artFilter === c.id ? 'gold' : ''}" data-af="${c.id}">${c.name}</button>`).join('')}
            <button class="tavern-chip ${this.artFilter === 'neutral' ? 'gold' : ''}" data-af="neutral">중립</button>
          </div>
          <div class="art-grid cards">
            ${filteredCards.map(c => {
              const key = `card:${c.id}`;
              const src = customArt.resolveCardArt(c.id, c.art);
              const isCustom = customArt.hasCustom(key);
              return `
                <div class="art-tile ${isCustom ? 'customized' : ''}">
                  <label class="art-drop-card" data-drop-key="${key}">
                    <img src="${src}" alt="${c.name}">
                    <div class="adc-overlay">클릭 / 드롭</div>
                    <input type="file" accept="image/*" hidden data-file-key="${key}">
                  </label>
                  <div class="at-foot">
                    <span title="${c.id}"><b>${c.name}</b> <small>${c.cost}코</small></span>
                    ${isCustom ? `<button class="at-reset" data-reset-key="${key}">복원</button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#btn-art-back').addEventListener('click', () => { this.audio.play('end_turn'); this.open('lobby'); });
    this.root.querySelectorAll('[data-af]').forEach(b => b.addEventListener('click', () => { this.artFilter = b.dataset.af; this.render(); }));
    const artInp = this.root.querySelector('#inp-art-search');
    if (artInp) {
      // Korean IME-safe live search in Art Studio (update only .art-grid.cards in place!)
      artInp.addEventListener('input', (ev) => {
        this.artSearch = ev.target.value;
        const grid = this.root.querySelector('.art-grid.cards');
        if (!grid) return;
        const q2 = (this.artSearch || '').trim().toLowerCase();
        const items = Object.values(CARDS).filter(c => {
          if (this.artFilter !== 'all' && c.classId !== this.artFilter) return false;
          if (q2 && !(c.name.toLowerCase().includes(q2) || c.id.toLowerCase().includes(q2))) return false;
          return true;
        });
        grid.innerHTML = items.map(c => {
          const key = `card:${c.id}`;
          const src = customArt.resolveCardArt(c.id, c.art);
          const isCustom = customArt.hasCustom(key);
          return `
            <div class="art-tile ${isCustom ? 'customized' : ''}">
              <label class="art-drop-card" data-drop-key="${key}">
                <img src="${src}" alt="${c.name}">
                <div class="adc-overlay">클릭 / 드롭</div>
                <input type="file" accept="image/*" hidden data-file-key="${key}">
              </label>
              <div class="at-foot">
                <span title="${c.id}"><b>${c.name}</b> <small>${c.cost}코</small></span>
                ${isCustom ? `<button class="at-reset" data-reset-key="${key}">복원</button>` : ''}
              </div>
            </div>
          `;
        }).join('');
        grid.querySelectorAll('[data-file-key]').forEach(inp => inp.addEventListener('change', (e) => handleFile(inp.dataset.fileKey, e.target.files?.[0])));
        grid.querySelectorAll('[data-drop-key]').forEach(zone => {
          zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('dragover'); });
          zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
          zone.addEventListener('drop', (e) => { e.preventDefault(); zone.classList.remove('dragover'); handleFile(zone.dataset.dropKey, e.dataTransfer?.files?.[0]); });
        });
        grid.querySelectorAll('[data-reset-key]').forEach(btn => btn.addEventListener('click', async () => {
          await customArt.removeImage(btn.dataset.resetKey);
          this.audio.play('card_draw');
          this.render();
        }));
      });
    }
    this.root.querySelector('#btn-art-clear-all').addEventListener('click', async () => {
      await customArt.clearAll();
      this.audio.play('card_draw');
      this.render();
    });

    const handleFile = async (key, file) => {
      if (!file || !file.type.startsWith('image/')) return;
      await customArt.setImage(key, file);
      this.audio.play('card_slam');
      this.render();
    };

    this.root.querySelectorAll('[data-file-key]').forEach(inp => {
      inp.addEventListener('change', (e) => handleFile(inp.dataset.fileKey, e.target.files?.[0]));
    });

    this.root.querySelectorAll('[data-drop-key]').forEach(zone => {
      zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('dragover'); });
      zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('dragover');
        handleFile(zone.dataset.dropKey, e.dataTransfer?.files?.[0]);
      });
    });

    this.root.querySelectorAll('[data-reset-key]').forEach(btn => {
      btn.addEventListener('click', async () => {
        await customArt.removeImage(btn.dataset.resetKey);
        this.audio.play('card_draw');
        this.render();
      });
    });
  }

  // ==================== ELO RANKED LADDER, CHART & MATCH HISTORY ====================
  renderEloLadder() {
    const p = this.profile;
    const elo = p.elo;
    const tierInfo = getTierProgress(elo);
    const tier = tierInfo.tier;
    const totalGames = p.wins + p.losses;
    const winRate = totalGames > 0 ? Math.round((p.wins / totalGames) * 100) : 0;
    const customBg = customArt.resolveBoardBg();
    const bgStyle = customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.28), rgba(14,8,4,0.42)), url('${customBg}'); background-size:cover; background-position:center;"` : '';

    // Build chronological Elo points for inline SVG sparkline chart
    const histChrono = [...p.eloHistory].reverse();
    const pts = histChrono.length > 0
      ? [histChrono[0].oldElo, ...histChrono.map(h => h.newElo)]
      : [DEFAULT_ELO, elo];
    const minVal = Math.min(...pts, DEFAULT_ELO - 50);
    const maxVal = Math.max(...pts, DEFAULT_ELO + 50);
    const span = Math.max(40, maxVal - minVal);
    const W = 520, H = 130, PAD = 16;
    const coords = pts.map((v, i) => {
      const x = PAD + (i / Math.max(1, pts.length - 1)) * (W - PAD * 2);
      const y = H - PAD - ((v - minVal) / span) * (H - PAD * 2);
      return { x: x.toFixed(1), y: y.toFixed(1), v };
    });
    const polyline = coords.map(c => `${c.x},${c.y}`).join(' ');
    const areaPath = `M ${coords[0].x},${H - PAD} L ${coords.map(c => `${c.x},${c.y}`).join(' L ')} L ${coords[coords.length - 1].x},${H - PAD} Z`;

    this.root.innerHTML = `
      <div class="tavern-lobby ${customBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">CHAINED BRADLEY-TERRY ELO · 965 ~ 3245 (10 TIERS)</span>
            <h1>${tier.icon} 내 ELO 랭크 & 전적</h1>
          </div>
          <div class="th-right">
            <button class="tavern-chip ${this.confirmResetElo ? 'gold' : ''}" id="btn-elo-reset">
              ${this.confirmResetElo ? `정말 ${DEFAULT_ELO}으로 초기화할까요? (클릭)` : `ELO 초기화 (${DEFAULT_ELO})`}
            </button>
            <button class="tavern-gold-btn sm" id="btn-elo-back">로비로 돌아가기</button>
          </div>
        </div>

        <div class="elo-dashboard-grid">
          <div class="lobby-panel elo-summary-panel">
            <div class="elo-hero-card" style="--tier-col:${tier.color}">
              <div class="ehc-crest">${tier.icon}</div>
              <div class="ehc-info">
                <div class="ehc-tier">${tier.name} 티어</div>
                <div class="ehc-score">${elo} <span>ELO</span></div>
                <div class="ehc-sub">${tierInfo.nextTier ? `${tierInfo.nextTier.icon} ${tierInfo.nextTier.name} (${tierInfo.nextTier.min})까지 ${tierInfo.remaining}점 남음` : '👑 최고 등급 전설 달성!'}</div>
              </div>
            </div>
            <div class="les-bar big" style="--tier-col:${tier.color}"><div style="width:${tierInfo.pct}%"></div></div>

            <div class="elo-stats-row">
              <div class="es-box"><small>최고 ELO</small><b>${p.peakElo}</b></div>
              <div class="es-box"><small>전적 / 승률</small><b>${p.wins}승 ${p.losses}패 <em>(${winRate}%)</em></b></div>
              <div class="es-box"><small>현재 / 최고 연승</small><b>${p.streak > 0 ? `🔥 ${p.streak}연승` : p.streak < 0 ? `${Math.abs(p.streak)}연패` : '0'} / ${p.bestStreak}연승</b></div>
            </div>

            <div class="elo-chart-box">
              <div class="mc-title">ELO 변동 추이 (${histChrono.length}경기 · 범위 ${Math.round(minVal)}~${Math.round(maxVal)})</div>
              <svg class="elo-sparkline" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="eloFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${tier.color}" stop-opacity="0.45"/>
                    <stop offset="100%" stop-color="${tier.color}" stop-opacity="0.02"/>
                  </linearGradient>
                </defs>
                <path d="${areaPath}" fill="url(#eloFill)" />
                <polyline points="${polyline}" fill="none" stroke="${tier.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                ${coords.map(c => `<circle cx="${c.x}" cy="${c.y}" r="3.5" fill="#fff" stroke="${tier.color}" stroke-width="2"><title>${c.v} ELO</title></circle>`).join('')}
              </svg>
            </div>

            <div class="elo-tiers-strip">
              ${ELO_TIERS.map(t => `
                <div class="et-chip ${t.id === tier.id ? 'current' : ''}" style="--tc:${t.color}">
                  <span>${t.icon} ${t.name}</span>
                  <small>${t.min}+</small>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="lobby-panel elo-history-panel">
            <h3>최근 대전 기록 (최대 30경기)</h3>
            <div class="elo-history-list">
              ${p.eloHistory.length === 0 ? '<div class="elo-empty">아직 랭크 대전 기록이 없습니다. 로비에서 첫 대전을 시작해보세요!</div>' : p.eloHistory.map(h => {
                const cls = CLASSES[h.playerClass];
                const dSign = h.delta >= 0 ? `+${h.delta}` : `${h.delta}`;
                return `
                  <div class="eh-row ${h.didWin ? 'win' : 'lose'}">
                    <span class="eh-res">${h.didWin ? '승리' : '패배'}</span>
                    <div class="eh-meta">
                      <b>${cls ? cls.name : ''} vs ${h.enemyName} <small>(${h.oppElo} ELO)</small></b>
                      <small>${h.isRankedAuto ? '랭크 자동매칭 · ' : ''}${h.turns}턴</small>
                    </div>
                    <div class="eh-delta ${h.delta >= 0 ? 'pos' : 'neg'}">
                      <strong>${dSign}</strong>
                      <small>${h.oldElo} → ${h.newElo}</small>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#btn-elo-back').addEventListener('click', () => { this.audio.play('end_turn'); this.open('lobby'); });
    this.root.querySelector('#btn-elo-reset').addEventListener('click', () => {
      if (!this.confirmResetElo) {
        this.confirmResetElo = true;
        this.audio.play('card_draw');
        this.render();
        return;
      }
      this.profile.elo = DEFAULT_ELO;
      this.profile.peakElo = DEFAULT_ELO;
      this.profile.wins = 0;
      this.profile.losses = 0;
      this.profile.streak = 0;
      this.profile.bestStreak = 0;
      this.profile.eloHistory = [];
      this.confirmResetElo = false;
      this.saveProfile();
      this.audio.play('card_slam');
      this.render();
    });
  }

  // ==================== UPDATE 3 (v4.2): ARENA 3-PICK DRAFT MODE ====================
  renderArena() {
    const customBg = customArt.resolveBoardBg();
    const bgStyle = customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.28), rgba(14,8,4,0.42)), url('${customBg}'); background-size:cover; background-position:center;"` : '';
    const run = this.profile.arenaRun;
    const tickets = this.profile.freeArenaTickets || 0;

    let bodyHTML = '';
    if (!run || (run.status === 'finished' && run.rewardClaimed)) {
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="mode-hero-card arena">
            <div class="mhc-badge">🏟️ ARENA · 3-PICK DRAFT · MAX 12 WINS</div>
            <h2>별빛 투기장 3택 드래프트</h2>
            <p>무작위 영웅 3명 중 1명을 고르고, <b>30라운드 3택 드래프트</b>로 즉석 덱을 짜세요! (1·15·30라운드 전설/영웅 확정!)<br>최대 <b>12승</b> 또는 <b>3패</b>까지 도전하며, 랭크 ELO는 변동 없이 승수에 따라 대량의 골드·가루·보너스 팩을 획득합니다.</p>
            <div class="mode-stat-pills">
              <span>🏆 내 최고 투기장 기록: <b>${this.profile.bestArenaWins || 0}승</b></span>
              <span>🎟️ 무료 입장권: <b>${tickets}장</b></span>
              <span>🪙 보유 골드: <b>${this.profile.gold}G</b></span>
            </div>
            ${run?.lastReward ? `
              <div class="bulk-summary-banner">
                직전 보상 수령 완료 (${run.lastReward.title}): <b>+${run.lastReward.gold}G</b> · <b>+${run.lastReward.dust} 가루</b>${run.lastReward.packs ? ` · <b>보너스 ${run.lastReward.packs}팩!</b>` : ''}
              </div>
            ` : ''}
            <button class="tavern-gold-btn xl" id="btn-arena-enter" ${tickets === 0 && this.profile.gold < ARENA_ENTRY_FEE ? 'disabled' : ''}>
              ${tickets > 0 ? '🎟️ 무료 티켓으로 투기장 입장!' : `🪙 ${ARENA_ENTRY_FEE}G로 투기장 입장!`}
            </button>
          </div>
        </div>
      `;
    } else if (run.status === 'pick_hero') {
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="arena-pick-panel">
            <h2>1단계 · 투기장 영웅 3택</h2>
            <p>이번 투기장을 함께할 직업을 선택하세요!</p>
            <div class="arena-hero-3">
              ${run.heroChoices.map(cid => {
                const c = CLASSES[cid];
                return `
                  <button class="arena-hero-tile" data-ar-hero="${cid}" style="--cls-col:${c.color}">
                    <img src="${customArt.resolveHeroArt(cid, c.portrait)}" alt="${c.heroName}">
                    <div class="aht-cls">${c.name}</div>
                    <strong>${c.heroName}</strong>
                    <small>영능: ${c.heroPower.name} — ${c.heroPower.desc}</small>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (run.status === 'drafting') {
      const round = run.deck.length + 1;
      const isSpecialRound = round === 1 || round === 15 || round === 30;
      const cls = CLASSES[run.classId];
      const curve = [0, 0, 0, 0, 0, 0, 0, 0];
      let critCnt = 0, bleedCnt = 0;
      for (const id of run.deck) {
        const c = CARDS[id];
        if (!c) continue;
        curve[Math.min(7, c.cost)] += 1;
        if ((c.keywords || []).includes('critical')) critCnt++;
        if (c.bleed > 0) bleedCnt++;
      }
      const maxC = Math.max(4, ...curve);
      bodyHTML = `
        <div class="arena-draft-grid">
          <div class="lobby-panel arena-draft-stage">
            <div class="ads-head">
              <h2>${cls.name} 드래프트 · 라운드 ${round} / ${ARENA_DECK_SIZE}</h2>
              ${isSpecialRound ? '<span class="ads-special">★ 전설 / 영웅 확정 라운드!</span>' : '<span class="ads-sub">3장 중 1장을 클릭해 덱에 추가하세요</span>'}
            </div>
            <div class="arena-3cards">
              ${run.currentChoices.map(cid => {
                const c = CARDS[cid];
                return `
                  <div class="arena-card-choice" data-ar-pick="${cid}">
                    ${renderFullCardHTML({ ...c, baseCost: c.cost, def: c }, { playable: true })}
                    <button class="tavern-gold-btn sm">이 카드 선택</button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
          <div class="deck-sidebar">
            ${(() => {
              const doc = analyzeDeck(run.deck, run.classId);
              return `
                <div class="deck-doctor-box grade-${doc.grade}">
                  <div class="dd-head">
                    <b>🩺 덱 닥터 진단</b>
                    <span class="dd-grade">${doc.grade}등급 (${doc.score}점)</span>
                  </div>
                  <div class="dd-metrics">평균 ${doc.avgCost}코 · 초반 ${doc.early} / 중반 ${doc.mid} / 후반 ${doc.late} · 제압 ${doc.removal} · 드로우 ${doc.draw} · 시너지 ${doc.synergies}</div>
                  <div class="dd-tip">${doc.tips.join(' ')}</div>
                </div>
              `;
            })()}
            <div class="mana-curve-box">
              <div class="mc-title">실시간 마나 커브 (${run.deck.length}/30) · 💥${critCnt} 🩸${bleedCnt}</div>
              <div class="mc-bars">
                ${curve.map((cnt, cost) => `
                  <div class="mc-col">
                    <span class="mc-cnt">${cnt || ''}</span>
                    <div class="mc-bar"><div style="height:${(cnt / maxC) * 100}%"></div></div>
                    <span class="mc-lbl">${cost === 7 ? '7+' : cost}</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="deck-list-scroll">
              ${[...run.deck].sort((a, b) => (CARDS[a]?.cost || 0) - (CARDS[b]?.cost || 0)).map(id => {
                const c = CARDS[id];
                return `<div class="deck-row rarity-${c?.rarity || 'common'}"><span class="dr-cost">${c?.cost ?? 0}</span><span class="dr-name">${c?.name || id}</span></div>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (run.status === 'ready') {
      const cls = CLASSES[run.classId];
      const nextRew = computeArenaReward(run.wins);
      bodyHTML = `
        <div class="arena-draft-grid">
          <div class="lobby-panel arena-ready-panel">
            <div class="ar-key-banner">
              <img src="${customArt.resolveHeroArt(run.classId, cls.portrait)}" alt="${cls.heroName}">
              <div>
                <div class="mhc-badge">🏟️ ${cls.name} 투기장 진행 중</div>
                <h2>🏆 ${run.wins}승 · ❌ ${run.losses}패 <small>(최대 ${ARENA_MAX_WINS}승 / ${ARENA_MAX_LOSSES}패 종료)</small></h2>
                <p>현재 보장 보상: <b>${nextRew.title}</b> (🪙 ${nextRew.gold}G · ✨ ${nextRew.dust} 가루${nextRew.packs ? ` · 🃏 보너스 ${nextRew.packs}팩` : ''})</p>
              </div>
            </div>
            <div class="ar-pips">
              <span>승리: ${'🏆'.repeat(run.wins)}${'▫️'.repeat(ARENA_MAX_WINS - run.wins)}</span>
              <span>패배: ${'❌'.repeat(run.losses)}${'⭕'.repeat(ARENA_MAX_LOSSES - run.losses)}</span>
            </div>
            <div class="ar-actions">
              <button class="tavern-gold-btn xl" id="btn-arena-fight">⚔ 다음 투기장 대전 시작!</button>
              <button class="tavern-chip" id="btn-arena-retire">투기장 조기 종료 & 보상 받기</button>
            </div>
          </div>
          <div class="deck-sidebar">
            <div class="mc-title">내 투기장 덱 (30장)</div>
            <div class="deck-list-scroll">
              ${[...run.deck].sort((a, b) => (CARDS[a]?.cost || 0) - (CARDS[b]?.cost || 0)).map(id => {
                const c = CARDS[id];
                return `<div class="deck-row rarity-${c?.rarity || 'common'}"><span class="dr-cost">${c?.cost ?? 0}</span><span class="dr-name">${c?.name || id}</span></div>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (run.status === 'finished') {
      const rew = computeArenaReward(run.wins);
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="mode-hero-card arena">
            <div class="mhc-badge">🎁 ARENA FINISHED</div>
            <h2>${rew.title} (${run.wins}승 ${run.losses}패)</h2>
            <p>보상 내역: <b>🪙 +${rew.gold}G</b> · <b>✨ +${rew.dust} 가루</b>${rew.packs ? ` · <b>🃏 메가 300종 보너스 ${rew.packs}팩 즉시 개봉!</b>` : ''}</p>
            <button class="tavern-gold-btn xl" id="btn-arena-claim">🎁 투기장 보상 상자 수령!</button>
          </div>
        </div>
      `;
    }

    this.root.innerHTML = `
      <div class="tavern-lobby ${customBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">UPDATE 3 (v4.2) · HEARTHSTONE ARENA DRAFT</span>
            <h1>🏟️ 별빛 투기장 (ARENA)</h1>
          </div>
          <div class="th-right">
            <span class="gold-pill">🪙 ${this.profile.gold}G</span>
            <span class="gold-pill dust-pill">✨ ${this.profile.dust} 가루</span>
            <button class="tavern-gold-btn sm" id="btn-arena-back">로비로 돌아가기</button>
          </div>
        </div>
        ${bodyHTML}
      </div>
    `;

    this.root.querySelector('#btn-arena-back')?.addEventListener('click', () => { this.audio.play('end_turn'); this.open('lobby'); });
    this.root.querySelector('#btn-arena-enter')?.addEventListener('click', () => {
      const res = startNewArenaRun(this.profile);
      if (res.ok) { this.saveProfile(); this.audio.play('legendary'); this.render(); }
    });
    this.root.querySelectorAll('[data-ar-hero]').forEach(b => b.addEventListener('click', () => {
      selectArenaHero(this.profile.arenaRun, b.dataset.arHero);
      this.saveProfile();
      this.audio.play('card_slam');
      this.render();
    }));
    this.root.querySelectorAll('[data-ar-pick]').forEach(el => el.addEventListener('click', () => {
      pickArenaCard(this.profile.arenaRun, el.dataset.arPick);
      this.saveProfile();
      this.audio.play(this.profile.arenaRun.status === 'ready' ? 'legendary' : 'card_draw');
      this.render();
    }));
    this.root.querySelector('#btn-arena-fight')?.addEventListener('click', () => {
      const opts = createArenaMatchOptions(this.profile);
      if (opts) { this.audio.init(); this.audio.play('legendary'); this.onStartMatch(opts); }
    });
    this.root.querySelector('#btn-arena-retire')?.addEventListener('click', () => {
      if (this.profile.arenaRun) {
        this.profile.arenaRun.status = 'finished';
        this.saveProfile();
        this.audio.play('end_turn');
        this.render();
      }
    });
    this.root.querySelector('#btn-arena-claim')?.addEventListener('click', () => {
      claimArenaReward(this.profile);
      this.saveProfile();
      this.audio.play('victory');
      this.render();
    });
  }

  // ==================== UPDATE 4 (v4.3): ROGUELIKE DUNGEON RUN (성계 보스 원정) ====================
  renderDungeon() {
    const customBg = customArt.resolveBoardBg();
    const bgStyle = customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.28), rgba(14,8,4,0.42)), url('${customBg}'); background-size:cover; background-position:center;"` : '';
    const run = this.profile.dungeonRun;
    const playable = Object.values(CLASSES).filter(c => !c.isBossOnly);

    let bodyHTML = '';
    if (!run || run.status === 'victory' || run.status === 'defeat') {
      const dgSlots = this.getClassDeckSlots(this.dungeonClass);
      const dgIsCustom = typeof this.dungeonDeckMode === 'number' && !!dgSlots[this.dungeonDeckMode];
      const dgDeckLabel = dgIsCustom
        ? `#${this.dungeonDeckMode + 1} ${dgSlots[this.dungeonDeckMode].name} (${dgSlots[this.dungeonDeckMode].cards.length}장)`
        : '원정 스타터 (15장+영웅)';
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="mode-hero-card dungeon">
            <div class="mhc-badge">🗺️ ROGUELIKE DUNGEON RUN · 5-STAGE BOSS GAUNTLET</div>
            <h2>성계 보스 원정 — 아콘 Ω 토벌전</h2>
            <p>원정대 스타터 덱(15장 + 직업 <b>전설 영웅 교체 카드</b>) 또는 <b>내가 편성한 커스텀 덱(#1~#5)</b> 중 원하는 덱을 골라 5연속 보스전에 도전하세요.<br>보스를 격파할 때마다 <b>전설 유물 패시브</b>와 <b>3장 시너지 묶음</b>을 얻어 덱을 강화합니다! 완주 보상: <b>🪙 500G + ✨ 350 가루 + 보너스 2팩!</b></p>
            ${run?.status === 'victory' ? `<div class="bulk-summary-banner">🏆 축하합니다! 최종 보스 아콘 Ω 격파 완료! (+500G · +350 가루 · 보너스 2팩 지급! 총 클리어 ${this.profile.dungeonClears || 1}회)</div>` : ''}
            ${run?.status === 'defeat' ? `<div class="forge-notice">💀 STAGE ${run.stage}에서 원정이 종료되었습니다. 유물·덱 조합을 바꿔 다시 도전하세요!</div>` : ''}
            <div class="dungeon-cls-row">
              ${playable.map(c => `
                <button class="tavern-chip ${this.dungeonClass === c.id ? 'gold' : ''}" data-dg-cls="${c.id}">${c.name}</button>
              `).join('')}
            </div>
            ${this.renderDeckPickerHTML(this.dungeonClass, {
              selectedValue: dgIsCustom ? this.dungeonDeckMode : 'starter',
              starterValue: 'starter',
              starterLabel: '🗺️ 원정 스타터 (15장+영웅)',
              starterTitle: '15장 원정 스타터 + 직업 전설 영웅 교체 카드로 클래식 원정 시작',
              attr: 'data-dg-deck',
              editAttr: 'data-dg-deck-edit',
              label: '🃏 시작 덱 선택:'
            })}
            <div class="dungeon-boss-strip">
              ${DUNGEON_BOSSES.map(b => `
                <div class="dbs-node">
                  <img src="${b.portrait}" alt="${b.name}">
                  <small>STAGE ${b.stage}</small>
                  <b>${b.name}</b>
                </div>
              `).join('')}
            </div>
            <button class="tavern-gold-btn xl" id="btn-dg-start">🗺️ ${CLASSES[this.dungeonClass]?.name} · [${dgDeckLabel}] 출발!</button>
          </div>
        </div>
      `;
    } else if (run.status === 'pick_relic') {
      const choices = run.relicChoices.map(id => DUNGEON_RELICS.find(r => r.id === id)).filter(Boolean);
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="arena-pick-panel">
            <h2>✨ 전설 유물 패시브 3택!</h2>
            <p>이번 원정이 끝날 때까지 영구 적용되는 강력한 유물 1종을 선택하세요!</p>
            <div class="relic-3-grid">
              ${choices.map(r => `
                <button class="relic-pick-card" data-dg-relic="${r.id}">
                  <div class="rpc-icon">${r.icon}</div>
                  <strong>${r.name}</strong>
                  <p>${r.desc}</p>
                  <span class="tavern-gold-btn sm">유물 장착</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (run.status === 'pick_bucket') {
      bodyHTML = `
        <div class="mode-hero-stage">
          <div class="arena-pick-panel">
            <h2>📦 전리품 시너지 카드 묶음 3택!</h2>
            <p>원정 덱(현재 ${run.deck.length}장)에 추가할 3장 묶음을 선택하세요!</p>
            <div class="relic-3-grid">
              ${run.bucketChoices.map(b => `
                <button class="relic-pick-card bucket" data-dg-bucket="${b.id}">
                  <strong>${b.name}</strong>
                  <div class="bucket-mini-list">
                    ${b.cards.map(cid => {
                      const c = CARDS[cid];
                      return `<div class="deck-row rarity-${c?.rarity || 'common'}"><span class="dr-cost">${c?.cost ?? 0}</span><span class="dr-name">${c?.name || cid}</span></div>`;
                    }).join('')}
                  </div>
                  <span class="tavern-gold-btn sm">3장 모두 영입</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      const boss = DUNGEON_BOSSES[run.stage - 1] || DUNGEON_BOSSES[0];
      const relObjs = run.relics.map(id => DUNGEON_RELICS.find(r => r.id === id)).filter(Boolean);
      bodyHTML = `
        <div class="arena-draft-grid">
          <div class="lobby-panel dungeon-map-panel">
            <div class="dungeon-boss-strip progress">
              ${DUNGEON_BOSSES.map(b => {
                const st = run.clearedStages.includes(b.stage) ? 'cleared' : (b.stage === run.stage ? 'current' : 'locked');
                return `
                  <div class="dbs-node ${st}">
                    <img src="${b.portrait}" alt="${b.name}">
                    <small>${st === 'cleared' ? '✅ 격파' : `STAGE ${b.stage}`}</small>
                    <b>${b.name}</b>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="dungeon-next-boss">
              <img src="${boss.portrait}" alt="${boss.name}">
              <div>
                <div class="mhc-badge">${boss.title}</div>
                <h2>${boss.name} <small>(HP ${boss.hp}${boss.armor ? ` + 방어 ${boss.armor}` : ''})</small></h2>
                <p><b>보스 영능 [${boss.heroPower.name}]:</b> ${boss.heroPower.desc}</p>
                <p class="dnb-quote">"${boss.banter}"</p>
              </div>
            </div>
            <div class="dungeon-relics-owned">
              <b>장착 중인 전설 유물 (${relObjs.length}):</b>
              ${relObjs.length ? relObjs.map(r => `<span class="hs-relic-chip" title="${r.desc}">${r.icon} ${r.name}</span>`).join('') : '<small>Stage 1 클리어 시 첫 전설 유물 해금!</small>'}
            </div>
            <div class="ar-actions">
              <button class="tavern-gold-btn xl" id="btn-dg-fight">⚔ STAGE ${run.stage} 보스전 출격!</button>
              <button class="tavern-chip" id="btn-dg-abandon">원정 포기</button>
            </div>
          </div>
          <div class="deck-sidebar">
            <div class="mc-title">원정대 덱 · ${run.deckLabel || '원정 스타터'} (${run.deck.length}장)</div>
            <div class="deck-list-scroll">
              ${[...run.deck].sort((a, b) => (CARDS[a]?.cost || 0) - (CARDS[b]?.cost || 0)).map(id => {
                const c = CARDS[id];
                return `<div class="deck-row rarity-${c?.rarity || 'common'}"><span class="dr-cost">${c?.cost ?? 0}</span><span class="dr-name">${c?.name || id}</span></div>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    this.root.innerHTML = `
      <div class="tavern-lobby ${customBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">UPDATE 4 (v4.3) · ROGUELIKE RELIC DUNGEON RUN · CLEARS: ${this.profile.dungeonClears || 0}</span>
            <h1>🗺️ 성계 보스 원정</h1>
          </div>
          <div class="th-right">
            <span class="gold-pill">🪙 ${this.profile.gold}G</span>
            <span class="gold-pill dust-pill">✨ ${this.profile.dust} 가루</span>
            <button class="tavern-gold-btn sm" id="btn-dg-back">로비로 돌아가기</button>
          </div>
        </div>
        ${bodyHTML}
      </div>
    `;

    this.root.querySelector('#btn-dg-back')?.addEventListener('click', () => { this.audio.play('end_turn'); this.open('lobby'); });
    this.root.querySelectorAll('[data-dg-cls]').forEach(b => b.addEventListener('click', () => {
      this.dungeonClass = b.dataset.dgCls;
      this.profile.lastDungeonClass = this.dungeonClass;
      this.saveProfile();
      this.audio.play('card_draw');
      this.render();
    }));
    this.root.querySelectorAll('[data-dg-deck]').forEach(b => b.addEventListener('click', () => {
      const val = b.dataset.dgDeck;
      this.dungeonDeckMode = val === 'starter' ? 'starter' : Number(val);
      this.audio.play('card_draw');
      this.render();
    }));
    this.root.querySelectorAll('[data-dg-deck-edit]').forEach(b => b.addEventListener('click', () => {
      const [cid, sidx] = b.dataset.dgDeckEdit.split(':');
      this.openDeckEditorFor(cid, Number(sidx), 'dungeon');
    }));
    this.root.querySelector('#btn-dg-start')?.addEventListener('click', () => {
      const slots = this.getClassDeckSlots(this.dungeonClass);
      if (typeof this.dungeonDeckMode === 'number' && slots[this.dungeonDeckMode]) {
        const sl = slots[this.dungeonDeckMode];
        if (!sl.cards || sl.cards.length === 0) {
          this.showHubToast('⚠️ 선택한 커스텀 덱이 비어 있습니다! ✏️ 편집으로 카드를 채우거나 다른 덱을 선택하세요.', 'warn');
          return;
        }
        startNewDungeonRun(this.profile, this.dungeonClass, sl.cards, `#${this.dungeonDeckMode + 1} ${sl.name}`);
      } else {
        startNewDungeonRun(this.profile, this.dungeonClass, null, '원정 스타터 (15장)');
      }
      this.saveProfile();
      this.audio.play('legendary');
      this.render();
    });
    this.root.querySelectorAll('[data-dg-relic]').forEach(b => b.addEventListener('click', () => {
      pickDungeonRelic(this.profile.dungeonRun, b.dataset.dgRelic);
      this.saveProfile();
      this.audio.play('relic_pick');
      this.render();
    }));
    this.root.querySelectorAll('[data-dg-bucket]').forEach(b => b.addEventListener('click', () => {
      pickDungeonBucket(this.profile.dungeonRun, b.dataset.dgBucket);
      this.saveProfile();
      this.audio.play('card_slam');
      this.render();
    }));
    this.root.querySelector('#btn-dg-fight')?.addEventListener('click', () => {
      const opts = createDungeonMatchOptions(this.profile);
      if (opts) { this.audio.init(); this.audio.play('legendary'); this.onStartMatch(opts); }
    });
    this.root.querySelector('#btn-dg-abandon')?.addEventListener('click', () => {
      this.profile.dungeonRun = null;
      this.saveProfile();
      this.audio.play('card_draw');
      this.render();
    });
  }

  // ==================== UPDATE 5 (v4.4): QUESTS, ACHIEVEMENTS & COMBAT STATS ====================
  renderQuestsAndStats() {
    ensureMetaProfile(this.profile);
    const customBg = customArt.resolveBoardBg();
    const bgStyle = customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.28), rgba(14,8,4,0.42)), url('${customBg}'); background-size:cover; background-position:center;"` : '';
    const cs = this.profile.combatStats;
    const playable = Object.values(CLASSES).filter(c => !c.isBossOnly);

    this.root.innerHTML = `
      <div class="tavern-lobby ${customBg ? 'has-custom-bg' : ''}" ${bgStyle}>
        <div class="tavern-header">
          <div class="th-brand">
            <span class="th-kicker">UPDATE 5 (v4.4) · TAVERN JOURNAL · QUESTS, ACHIEVEMENTS & CLASS STATS</span>
            <h1>📜 여관 퀘스트 · 업적 · 통계</h1>
          </div>
          <div class="th-right">
            <span class="gold-pill">🪙 ${this.profile.gold}G</span>
            <span class="gold-pill dust-pill">✨ ${this.profile.dust} 가루</span>
            <button class="tavern-gold-btn sm" id="btn-qs-back">로비로 돌아가기</button>
          </div>
        </div>

        ${this.questNotice ? `<div class="bulk-summary-banner">${this.questNotice}</div>` : ''}

        <div class="elo-dashboard-grid">
          <div class="lobby-panel quest-col">
            <h3>🔥 진행 중인 여관 퀘스트 (완료 시 즉시 새 퀘스트 갱신!)</h3>
            <div class="quest-list">
              ${this.profile.activeQuests.map(aq => {
                const def = QUEST_POOL.find(q => q.id === aq.id);
                if (!def) return '';
                const pct = Math.min(100, Math.round(((aq.progress || 0) / def.target) * 100));
                const done = (aq.progress || 0) >= def.target;
                return `
                  <div class="quest-card ${done ? 'done' : ''}">
                    <div class="qc-top">
                      <div><b>${def.title}</b><small>${def.desc}</small></div>
                      <span class="qc-rew">🪙${def.gold} · ✨${def.dust}</span>
                    </div>
                    <div class="qc-bar-row">
                      <div class="les-bar"><div style="width:${pct}%"></div></div>
                      <span class="qc-prog">${aq.progress || 0} / ${def.target}</span>
                      ${done ? `<button class="tavern-gold-btn sm" data-claim-q="${def.id}">🎁 수령</button>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <h3 style="margin-top:12px;">🏆 영구 업적 (${Object.keys(this.profile.claimedAchievements).length} / ${ACHIEVEMENTS.length})</h3>
            <div class="ach-list">
              ${ACHIEVEMENTS.map(a => {
                const claimed = !!this.profile.claimedAchievements?.[a.id];
                const ready = !claimed && a.check(this.profile);
                return `
                  <div class="ach-row ${claimed ? 'claimed' : (ready ? 'ready' : '')}">
                    <span class="ach-ic">${a.icon}</span>
                    <div class="ach-meta"><b>${a.name}</b><small>${a.desc}</small></div>
                    <span class="qc-rew">🪙${a.gold} · ✨${a.dust}</span>
                    ${claimed ? '<span class="ach-done-tag">✅ 완료</span>'
                      : ready ? `<button class="tavern-gold-btn sm" data-claim-a="${a.id}">수령!</button>`
                      : '<span class="ach-lock-tag">진행 중</span>'}
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="lobby-panel stats-col">
            <h3>📊 누적 전투 하이라이트 통계</h3>
            <div class="stats-kpi-grid">
              <div class="es-box"><small>총 대전 / 승리</small><b>${cs.gamesPlayed}판 / ${cs.wins}승</b></div>
              <div class="es-box"><small>💥 치명타 발동</small><b>${cs.crits}회</b></div>
              <div class="es-box"><small>🩸 출혈 부여</small><b>${cs.bleeds}회</b></div>
              <div class="es-box"><small>☠ 대출혈 즉사</small><b>${cs.hemoKills}회</b></div>
              <div class="es-box"><small>🌌 공허의 생물</small><b>${cs.voidSummons}회</b></div>
              <div class="es-box"><small>👑 영웅 변신</small><b>${cs.heroTransforms}회</b></div>
              <div class="es-box"><small>⚔️ 엑스칼리버</small><b>${cs.excaliburUsed}회</b></div>
              <div class="es-box"><small>🏟️ 투기장 최고</small><b>${this.profile.bestArenaWins || 0}승</b></div>
              <div class="es-box"><small>🗺️ 보스 원정 클리어</small><b>${this.profile.dungeonClears || 0}회</b></div>
              <div class="es-box"><small>⛏️ 발굴 / 🎵 피날레</small><b>${cs.excavates || 0}회 / ${cs.finales || 0}회</b></div>
              <div class="es-box"><small>🧩 미니미 / ❓ 비밀</small><b>${cs.minisPlayed || 0}회 / ${cs.secretsTriggered || 0}회</b></div>
              <div class="es-box"><small>🚀 우주선 / 🩸 주입 / 💥 압살</small><b>${cs.starshipsLaunched || 0} / ${cs.infusedTriggered || 0} / ${cs.overkillsTriggered || 0}</b></div>
            </div>

            <h3 style="margin-top:12px;">⚔ 직업별 승률 기록</h3>
            <div class="cls-stats-list">
              ${playable.map(c => {
                const rec = cs.byClass?.[c.id] || { wins: 0, losses: 0 };
                const tot = rec.wins + rec.losses;
                const wr = tot > 0 ? Math.round((rec.wins / tot) * 100) : 0;
                return `
                  <div class="csl-row">
                    <span class="csl-name" style="color:${c.color}">${c.name}</span>
                    <div class="les-bar" style="--tier-col:${c.color}"><div style="width:${wr}%"></div></div>
                    <span class="csl-num">${rec.wins}승 ${rec.losses}패 (${wr}%)</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    this.root.querySelector('#btn-qs-back')?.addEventListener('click', () => { this.questNotice = ''; this.audio.play('end_turn'); this.open('lobby'); });
    this.root.querySelectorAll('[data-claim-q]').forEach(b => b.addEventListener('click', () => {
      const res = claimQuestReward(this.profile, b.dataset.claimQ);
      if (res) {
        this.questNotice = `🎉 퀘스트 [${res.title}] 보상 수령! 🪙 +${res.gold}G · ✨ +${res.dust} 가루!`;
        this.saveProfile();
        this.audio.play('legendary');
        this.render();
      }
    }));
    this.root.querySelectorAll('[data-claim-a]').forEach(b => b.addEventListener('click', () => {
      const res = claimAchievementReward(this.profile, b.dataset.claimA);
      if (res) {
        this.questNotice = `🏆 업적 [${res.name}] 달성 보상! 🪙 +${res.gold}G · ✨ +${res.dust} 가루!`;
        this.saveProfile();
        this.audio.play('victory');
        this.render();
      }
    }));
  }
}
