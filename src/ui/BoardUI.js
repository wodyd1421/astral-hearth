// Interactive Hearthstone Tavern Tabletop UI (Curved Fan Hand, Drag-and-Drop, Keyboard Shortcuts, Skins/BGM, AI Coach, Emotes & Local 2P)
import { renderFullCardHTML, renderBoardMinionHTML } from './cardRenderer.js';
import { CARDS } from '../data/cards.js';
import { DUNGEON_RELICS } from '../data/dungeonSystem.js';
import { customArt } from '../data/customArtStore.js';
import { getTierForElo } from '../data/eloSystem.js';
import { BGM_TRACKS } from '../audio/TavernAudio.js';
import { openGlossaryModal, GLOSSARY_BY_ID, GLOSSARY_ENTRIES, hideKeywordTooltip } from '../data/glossary.js';
import { getAnomalyById } from '../data/cataclysmSystem.js';
import { VfxEngine } from './VfxEngine.js';

export const BOARD_SKINS = [
  { id: 'tavern', name: '🍺 별빛 여관', desc: '따뜻한 원목과 석재 여관 테이블' },
  { id: 'icecrown', name: '❄️ 얼음왕관 성채', desc: '서리 흑요석과 푸른 룬 전장' },
  { id: 'void', name: '🌌 공허의 심연', desc: '성계 보랏빛 차원 균열 전장' },
  { id: 'solar', name: '☀️ 황금 태양신전', desc: '찬란한 황금 대리석 태양 전장' },
  { id: 'blood_arena', name: '🩸 선혈 투기장', desc: '검투사의 붉은 강철 투기장' },
  { id: 'titan_sky', name: '⚜️ 티탄 천공신전', desc: '성좌 천공 대리석과 황금 천구의 전장' },
  { id: 'fel_rift', name: '🟣 지옥불 균열', desc: '검은 사원의 에메랄드 지옥불 균열 전장' },
  { id: 'clockwork_forge', name: '⚙️ 기계 태엽공방', desc: '황동 톱니바퀴와 플라즈마 합체 공방' },
  { id: 'expedition_mine', name: '⛏️ 성계 수정 광산', desc: '황금 아제라이트 수정이 빛나는 대발굴 광산 전장' },
  { id: 'great_dark_nebula', name: '🌌 끝없는 어둠 성운', desc: '드레나이 성계 전함과 우주 성운이 빛나는 보드' },
  { id: 'nathria_castle', name: '🩸 나스리아 성채', desc: '진홍빛 고딕 촛대와 령 주입 제단의 연회장' }
];

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

const KEYWORD_GLOSSARY = {
  taunt: { name: '🛡 도발', desc: '적은 도발을 가진 하수인을 먼저 공격해야 합니다.' },
  divineShield: { name: '✨ 천상의 보호막', desc: '처음 받는 피해를 1회 완전히 무효화합니다.' },
  charge: { name: '⚡ 돌진', desc: '소환된 턴에 즉시 하수인이나 영웅을 공격할 수 있습니다.' },
  rush: { name: '💨 속공', desc: '소환된 턴에 즉시 적 하수인을 공격할 수 있습니다.' },
  windfury: { name: '🌪 질풍', desc: '한 턴에 2번 공격할 수 있습니다.' },
  lifesteal: { name: '💜 생명력 흡수', desc: '피해를 입힌 만큼 내 영웅의 생명력을 회복합니다.' },
  poisonous: { name: '☠ 독성', desc: '피해를 입힌 하수인을 즉시 처치합니다.' },
  critical: { name: '💥 치명', desc: '20% 확률로 모든 수치 효과가 1.5배로 증폭됩니다!' },
  bleed: { name: '🩸 출혈', desc: '피해 시 3턴간 회복량 50% 감소 + 턴당 지속 피해. 치명과 겹치면 대출혈(10% 즉사)!' },
  deathrattle: { name: '💀 죽음의 메아리', desc: '이 하수인이 파괴될 때 특수 효과가 발동합니다.' },
  frozen: { name: '❄ 빙결', desc: '다음 공격 기회를 1회 잃습니다.' },
  spellDamage: { name: '✦ 주문 공격력', desc: '내가 시전하는 피해 주문의 위력이 증가합니다.' },
  stealth: { name: '👤 은신', desc: '공격하거나 피해를 입힐 때까지 적 공격·단일 대상 주문으로 지정할 수 없습니다.' },
  reflect: { name: '🪞 반사', desc: '피해를 받을 때마다 받은 피해의 50%(올림)를 적 영웅에게 반사합니다!' },
  reborn: { name: '♻️ 환생', desc: '처음 파괴될 때 체력 1 상태로 즉시 부활합니다.' },
  spellburst: { name: '✨ 마법폭주', desc: '내가 주문을 시전하면 1회 한정 강력한 특수 효과를 발동합니다.' },
  location: { name: '🏛️ 장소', desc: '전장에 배치되는 건물입니다. 내 턴에 클릭해 발동 (2턴 쿨타임·격턴 발동, 공격받지 않음).' },
  colossal: { name: '⚡ 거수 +2', desc: '본체 소환 시 전용 부속 파츠 하수인 2기가 동시에 소환됩니다!' },
  tradeable: { name: '🔄 교환성', desc: '1마나로 카드를 덱에 섞어 넣고 새 카드 1장을 뽑을 수 있습니다.' },
  outcast: { name: '🟣 추방자', desc: '손패의 맨 왼쪽이나 맨 오른쪽 끝자리에서 내면 보너스 효과가 발동합니다.' },
  titan: { name: '⚜️ 티탄', desc: '공격 대신 클릭해 3가지 권능 중 매 턴 1개를 발동합니다.' },
  magnetic: { name: '🧲 합체', desc: '아군 기계 하수인에게 합체해 스탯과 키워드를 영구 부여합니다.' },
  frenzy: { name: '🔥 광폭', desc: '처음 피해를 입고 살아남으면 단 1회 특수 효과를 발동합니다.' },
  dormant: { name: '🌑 휴면', desc: '지정된 턴 수 동안 무적 상태로 잠들었다가 깨어날 때 효과를 발동합니다.' },
  forge: { name: '⚒️ 제련', desc: '2마나를 사용해 손패의 카드를 영구 강화 버전으로 업그레이드합니다.' },
  excavate: { name: '⛏️ 발굴', desc: '1→2→3→4단계 아제라이트 보물 카드를 순차 채굴해 손에 얻습니다!' },
  miniaturize: { name: '🧩 미니미', desc: '카드를 내면 비용 (1)의 1/1(내구도 1) [미니] 복사본을 손에 추가합니다!' },
  finale: { name: '🎵 피날레', desc: '이 카드를 내고 남은 마나가 정확히 0이 되면 보너스 효과가 발동합니다!' },
  isMini: { name: '🧩 미니', desc: '미니미로 생성된 1마나 1/1 소형 복사본 카드입니다.' },
  starship: { name: '🚀 우주선', desc: '우주선 부품이 파괴될 때마다 능력치와 효과가 도크에 누적됩니다. 5마나(기본)를 사용해 합체 전함으로 발사!' },
  infuse: { name: '🩸 주입', desc: '손패에 있는 동안 아군 하수인이 지정 횟수만큼 죽으면 카드가 강력한 형태로 영구 강화됩니다!' },
  overkill: { name: '💥⚔️ 압살', desc: '내 턴에 적 하수인의 남은 체력을 초과하는 피해를 입혀 처치하면 보너스 효과가 발동합니다!' },
  jade: { name: '🟢 비취 골렘', desc: '소환될 때마다 1/1 → 2/2 → 3/3… 능력치가 영구적으로 +1/+1씩 계속 성장합니다!' }
};

const PLAYER_EMOTES = [
  { id: 'greet', label: '인사', text: '별빛이 그대와 함께하길!' },
  { id: 'wp', label: '칭찬', text: '훌륭한 한 수였어!' },
  { id: 'thanks', label: '감사', text: '고맙군, 여행자여.' },
  { id: 'wow', label: '감탄', text: '놀라운 마력이로군!' },
  { id: 'oops', label: '실수', text: '앗… 이건 계산 밖이었어.' },
  { id: 'threat', label: '위협', text: '별의 심판을 받아라!' }
];

const BOSS_BANTER = {
  boss_lich: {
    start: '필멸자여… 종말의 심연 앞에서 무릎을 꿇어라!',
    crit: '흥… 제법 따끔한 일격이군!',
    hemo: '크윽… 피의 저주라니!',
    emote: '허튼 수작은 그만하고 패를 보여라!'
  },
  default: {
    start: '좋은 승부가 되길 바라지!',
    crit: '앗! 치명타가 터지다니!',
    hemo: '으악! 대출혈은 너무하잖아!',
    emote: '재밌는 승부군!'
  }
};

export class BoardUI {
  constructor(rootEl, engine, audio, callbacks) {
    this.root = rootEl;
    this.engine = engine;
    this.audio = audio;
    this.cb = callbacks; // { onExitToTavern, onMatchEnd }

    this.targeting = null; // { mode: 'attack_minion' | 'attack_hero' | 'spell' | 'hero_power', sourceUid, originX, originY, validTargets }
    this.pointerPos = { x: 0, y: 0 };
    this.aiRunning = false;
    this.matchToken = 0;
    this.currentMatchOpts = null;
    this.matchRecorded = false;
    this.lastEloResult = null;
    this.confirmConcede = false;
    this.delayEndModalUntil = 0;
    this.emoteMenuOpen = false;
    this.settingsMenuOpen = false;
    this.mobileToolsOpen = false;
    this.local2PHandoff = false;
    this.showPuzzleHint = false;
    this.coachSuggestion = null;
    this.titanModalUid = null;
    this.confirmFullBoardLocUid = null;
    this.confirmColossalCardUid = null;
    this.showWinMeter = true;
    this.historyExpanded = false;
    this.historyMobileOpen = false;
    this.fastAiSpeed = (() => { try { return localStorage.getItem('astral_hearth_fast_ai') === '1'; } catch (_) { return false; } })();
    this._toastTimer = null;
    this.vfx = new VfxEngine();
    this.dragState = null;
    this._suppressClickUntil = 0;
    this._consumedPointerAction = false;
    this._hoverTimer = null;
    this._hoverEl = null;
    this._longPressTimer = null;
    this._longPressStart = null;
    this._longPressTriggered = false;
    this._prePos = new Map();
    this._lockPrePos = false;
    this.isMounted = false;
    this.vfx = new VfxEngine();

    this.bindGlobalPointer();
  }

  isActiveBoard() {
    return !!(this.isMounted && this.root?.querySelector('#hs-tabletop'));
  }

  leaveBoard() {
    this.isMounted = false;
    this.matchToken += 1;
    this.aiRunning = false;
    this.targeting = null;
    this.dragState = null;
    this.confirmConcede = false;
    this.emoteMenuOpen = false;
    this.settingsMenuOpen = false;
    this.mobileToolsOpen = false;
    this.titanModalUid = null;
    this.confirmFullBoardLocUid = null;
    this.confirmColossalCardUid = null;
    clearTimeout(this._longPressTimer);
    clearTimeout(this._hoverTimer);
    clearTimeout(this._tbTimer);
    clearTimeout(this._toastTimer);
    this._longPressTimer = null;
    this._longPressStart = null;
    this._longPressTriggered = false;
    this.vfx?.stop();
    this.clearArrow();
    this.hideHoverInspector();
  }

  bindGlobalPointer() {
    window.addEventListener('pointerdown', (e) => {
      if (this._hoverEl && !e.target?.closest?.('.hs-hover-inspector')) {
        this.hideHoverInspector();
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.isActiveBoard()) return;
      this.pointerPos.x = e.clientX;
      this.pointerPos.y = e.clientY;
      if (this._longPressStart) {
        const ldx = e.clientX - this._longPressStart.x;
        const ldy = e.clientY - this._longPressStart.y;
        if (Math.hypot(ldx, ldy) >= 22) {
          clearTimeout(this._longPressTimer);
          this._longPressTimer = null;
          this._longPressStart = null;
        }
      }
      if (this.dragState) {
        const dx = e.clientX - this.dragState.startX;
        const dy = e.clientY - this.dragState.startY;
        if (!this.dragState.active && Math.hypot(dx, dy) > 22) {
          this.dragState.active = true;
          this.hideHoverInspector();
          if (this.dragState.needsTarget || this.dragState.kind === 'minion') {
            this.targeting = {
              mode: this.dragState.kind === 'minion' ? 'attack_minion' : 'spell',
              sourceUid: this.dragState.uid,
              originX: this.dragState.startX,
              originY: this.dragState.startY,
              validTargets: this.dragState.validTargets || []
            };
            this.render();
          }
        }
        if (this.dragState.active && !this.targeting) {
          this.drawDragPlayArrow(this.dragState.startX, this.dragState.startY, e.clientX, e.clientY);
        }
      }
      if (this.targeting) this.drawTargetingArrow();
    });

    window.addEventListener('pointerup', (e) => {
      if (!this.isActiveBoard()) {
        this.dragState = null;
        this.targeting = null;
        return;
      }
      clearTimeout(this._longPressTimer);
      this._longPressTimer = null;
      this._longPressStart = null;
      if (this._consumedPointerAction) {
        this._consumedPointerAction = false;
        this._suppressClickUntil = Date.now() + 450;
        this.dragState = null;
        this.clearArrow();
        return;
      }
      if (this._longPressTriggered) {
        this._longPressTriggered = false;
        this._suppressClickUntil = Date.now() + 350;
        this.dragState = null;
        this.clearArrow();
        return;
      }
      if (!this.dragState) return;
      const ds = this.dragState;
      this.dragState = null;
      if (!ds.active) return;

      this._suppressClickUntil = Date.now() + 180;
      const viewSide = this.getActiveViewSide();
      if (ds.kind === 'card') {
        // Drag Forgeable or Tradeable card onto your Deck Pile (generous ±36px hit area so near-misses never accidentally play the card for full cost!)
        const dropEl0 = document.elementFromPoint(e.clientX, e.clientY);
        const deckEl = this.root.querySelector('.hs-player-zone .hs-deck-pile');
        let onMyDeck = !!dropEl0?.closest('.hs-player-zone .hs-deck-pile');
        if (!onMyDeck && deckEl) {
          const dr = deckEl.getBoundingClientRect();
          const pad = 36;
          if (e.clientX >= dr.left - pad && e.clientX <= dr.right + pad && e.clientY >= dr.top - pad && e.clientY <= dr.bottom + pad) {
            onMyDeck = true;
          }
        }
        if (onMyDeck) {
          this.clearArrow();
          this.targeting = null;
          const card0 = this.engine.players[viewSide]?.hand.find(c => c.uid === ds.uid);
          if (card0 && this.engine.canForgeCard(viewSide, card0)) {
            this.coachSuggestion = null;
            this.audio.play('forge_hammer');
            const evs = this.engine.forgeCard(viewSide, card0.uid);
            this.render();
            this.playVisualEvents(evs);
            return;
          }
          if (card0 && this.engine.canTradeCard(viewSide, card0)) {
            this.coachSuggestion = null;
            this.audio.play('card_draw');
            const evs = this.engine.tradeCard(viewSide, card0.uid);
            this.render();
            this.playVisualEvents(evs);
            return;
          }
          // Dropped on deck pile when neither forge nor trade is available -> cancel cleanly without playing card!
          return;
        }
      }
      if (ds.kind === 'card' && !ds.needsTarget) {
        this.clearArrow();
        if (e.clientY < window.innerHeight * 0.74) {
          const card = this.engine.players[viewSide]?.hand.find(c => c.uid === ds.uid);
          if (card && this.engine.canPlayCard(viewSide, card)) {
            let playTarget = null;
            if (card.type === 'minion' && card.def?.magnetic) {
              const dropMinEl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hs-minion');
              if (dropMinEl && dropMinEl.dataset.side === viewSide) {
                const mech = this.engine.players[viewSide].board.find(m => m.uid === dropMinEl.dataset.minionUid && !m.isLocation && !m.dormantTurns && m.tribe === 'mech');
                if (mech) playTarget = { kind: 'minion', side: viewSide, uid: mech.uid };
              }
              if (!playTarget && this.engine.players[viewSide].board.length >= 7) {
                return;
              }
            }
            const colWarn = this.getColossalBoardWarning(card, this.engine.players[viewSide].board.length);
            if (colWarn && this.confirmColossalCardUid !== card.uid) {
              this.confirmColossalCardUid = card.uid;
              this.audio.play('shield_pop');
              this.showBoardToast(`⚠️ 전장 빈칸 부족 (${this.engine.players[viewSide].board.length}/7)! 지금 [${card.name}] 소환 시 거수 파츠 ${colWarn.total}기 중 ${colWarn.skipped}기가 스킵됩니다. 그래도 소환하려면 한 번 더 클릭/드래그!`, 'warn');
              this.render();
              return;
            }
            this.confirmColossalCardUid = null;
            this.coachSuggestion = null;
            this.audio.play((card.rarity === 'mythic' || card.rarity === 'legendary') ? 'legendary' : card.id === 'the_coin' ? 'coin' : card.type === 'spell' ? 'spell_cast' : 'card_slam');
            const evs = this.engine.playCard(viewSide, card.uid, playTarget);
            this.render();
            this.playVisualEvents(evs);
          }
        }
        return;
      }

      if (this.targeting) {
        const dropEl = document.elementFromPoint(e.clientX, e.clientY);
        const minEl = dropEl?.closest('.hs-minion');
        const heroEl = dropEl?.closest('.hs-hero-portrait');
        if (minEl) {
          const match = this.targeting.validTargets.find(v => v.kind === 'minion' && v.side === minEl.dataset.side && v.uid === minEl.dataset.minionUid);
          if (match) { this.resolveTargetClick(match); return; }
        } else if (heroEl) {
          const match = this.targeting.validTargets.find(v => v.kind === 'hero' && v.side === heroEl.dataset.heroSide);
          if (match) { this.resolveTargetClick(match); return; }
        }
        this.cancelTargeting();
      }
    });

    window.addEventListener('pointercancel', () => {
      clearTimeout(this._longPressTimer);
      this._longPressTimer = null;
      this._longPressStart = null;
      this._longPressTriggered = false;
      if (!this.isActiveBoard()) {
        this.dragState = null;
        this.targeting = null;
        return;
      }
      if (this.dragState) {
        this.dragState = null;
        this.clearArrow();
        if (this.targeting) this.cancelTargeting();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (!this.isActiveBoard()) return;
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      const viewSide = this.getActiveViewSide();
      const canAct = this.engine.phase === 'playing' && this.engine.activeSide === viewSide && !this.aiRunning && !this.local2PHandoff;
      if (e.code === 'Escape') {
        if (this.targeting) this.cancelTargeting();
        else if (this.emoteMenuOpen || this.settingsMenuOpen || this.mobileToolsOpen) {
          this.emoteMenuOpen = false;
          this.settingsMenuOpen = false;
          this.mobileToolsOpen = false;
          this.render();
        }
      } else if (e.code === 'Space' && canAct) {
        e.preventDefault();
        this.onClickEndTurn();
      } else if ((e.key === 'h' || e.key === 'H') && canAct) {
        this.root.querySelector('#btn-hero-power')?.click();
      } else if ((e.key === 'e' || e.key === 'E') && this.engine.phase === 'playing') {
        this.emoteMenuOpen = !this.emoteMenuOpen;
        this.render();
      } else if (/^[0-9]$/.test(e.key) && canAct) {
        const idx = e.key === '0' ? 9 : (Number(e.key) - 1);
        const cards = this.root.querySelectorAll('#hs-player-hand .hs-card');
        if (cards[idx]) cards[idx].click();
      }
    });

    window.addEventListener('contextmenu', (e) => {
      if (!this.isActiveBoard()) return;
      if (this.targeting) {
        e.preventDefault();
        this.cancelTargeting();
      }
    });
  }

  drawDragPlayArrow(x1, y1, x2, y2) {
    const svg = this.root.querySelector('#hs-arrow-svg');
    if (!svg) return;
    const ready = y2 < window.innerHeight * 0.74;
    const col = ready ? '#5eff8e' : '#ffcf59';
    svg.innerHTML = `
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="5" stroke-dasharray="10 7" stroke-linecap="round" />
      <circle cx="${x2}" cy="${y2}" r="22" fill="${ready ? 'rgba(94,255,142,0.18)' : 'none'}" stroke="${col}" stroke-width="3" />
    `;
  }

  startMatch(opts) {
    this.matchToken += 1;
    this.targeting = null;
    this.aiRunning = false;
    this.currentMatchOpts = opts || {};
    this.matchRecorded = false;
    this.lastEloResult = null;
    this.confirmConcede = false;
    this.delayEndModalUntil = 0;
    this.emoteMenuOpen = false;
    this.settingsMenuOpen = false;
    this.mobileToolsOpen = false;
    this.coachSuggestion = null;
    this.titanModalUid = null;
    this.confirmFullBoardLocUid = null;
    this.confirmColossalCardUid = null;
    this.showWinMeter = true;
    this.historyExpanded = false;
    this.historyMobileOpen = false;
    this.fastAiSpeed = (() => { try { return localStorage.getItem('astral_hearth_fast_ai') === '1'; } catch (_) { return false; } })();
    this._toastTimer = null;
    this.isMounted = true;
    this.vfx?.stop();
    if (!this.vfx) this.vfx = new VfxEngine();
    this.dragState = null;
    this.local2PHandoff = false;
    this.showPuzzleHint = false;
    this._prePos = new Map();
    this._lockPrePos = false;
    this.hideHoverInspector();
    if (opts?.matchMode === 'puzzle' && opts.puzzleConfig) {
      this.engine.startPuzzle(opts.puzzleConfig);
    } else {
      this.engine.startMatch(opts);
    }
    this.audio.init();
    this.audio.play('card_draw');
    this.render();
    // Friendly / Boss opening banter!
    if (opts?.matchMode !== 'puzzle' && !opts?.local2P) {
      const tok = this.matchToken;
      setTimeout(() => {
        if (tok !== this.matchToken || !this.isMounted) return;
        if (this.engine.phase === 'mulligan' || this.engine.phase === 'playing') {
          const bossBanter = this.currentMatchOpts?.bossOverride?.banter;
          const clsId = this.engine.players.enemy?.classId;
          const line = bossBanter || (BOSS_BANTER[clsId] || BOSS_BANTER.default).start;
          this.showEmoteBubble('enemy', line);
        }
      }, 450);
    }
  }

  cancelTargeting() {
    this.targeting = null;
    this.clearArrow();
    this.render();
  }

  getActiveViewSide() {
    if (this.engine.local2P && this.engine.phase === 'playing') return this.engine.activeSide;
    return 'player';
  }

  captureBoardPositions() {
    if (!this.root) return;
    if (!this._prePos) this._prePos = new Map();
    const saveRect = (key, el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        this._prePos.set(key, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }
    };
    this.root.querySelectorAll('.hs-minion[data-minion-uid]').forEach(el => {
      saveRect(`minion:${el.dataset.minionUid}`, el);
    });
    this.root.querySelectorAll('.hs-card[data-card-uid]').forEach(el => {
      saveRect(`hand:${el.dataset.cardUid}`, el);
    });
    this.root.querySelectorAll('.hs-hero-portrait[data-hero-side]').forEach(el => {
      saveRect(`hero:${el.dataset.heroSide}`, el);
    });
    this.root.querySelectorAll('.hs-hero-power[data-hp-side]').forEach(el => {
      saveRect(`hp:${el.dataset.hpSide}`, el);
    });
    saveRect('board:player', this.root.querySelector('#hs-board-player'));
    saveRect('board:enemy', this.root.querySelector('#hs-board-enemy'));
  }

  render() {
    if (!this._lockPrePos) this.captureBoardPositions();
    // Always clear floating hover/keyword tooltips on re-render so destroyed DOM nodes never leave frozen popups on screen!
    this.hideHoverInspector();
    const e = this.engine;
    const viewSide = this.getActiveViewSide();
    const oppViewSide = e.otherSide(viewSide);
    const pl = e.players[viewSide];
    const en = e.players[oppViewSide];
    if (!pl || !en) return;

    const isPlayerTurn = e.phase === 'playing' && e.activeSide === viewSide && !this.aiRunning && !this.local2PHandoff;
    const validSet = new Set((this.targeting?.validTargets || []).map(v => `${v.kind}:${v.side}:${v.uid || ''}`));
    const isTargetable = (kind, side, uid = '') => validSet.has(`${kind}:${side}:${uid}`);

    // Determine if active side has any playable moves left (lights End Turn button bright green like real Hearthstone!)
    const plHeroAtkTotal = (pl.weapon ? pl.weapon.atk : 0) + (pl.tempHeroAtk || 0);
    const plHpDef = e.getHeroPower(viewSide);
    const enHpDef = e.getHeroPower(oppViewSide);
    const hasMoves = isPlayerTurn && (
      pl.hand.some(c => e.canPlayCard(viewSide, c) || e.canForgeCard(viewSide, c)) ||
      pl.board.some(m => e.canActivateLocation(viewSide, m) || e.canUseTitanAbility(viewSide, m) || (!m.isLocation && !m.dormantTurns && m.attacksLeft > 0 && !m.frozen && m.atk > 0 && e.getValidAttackTargets(viewSide, m.rushTurnOnly).length > 0)) ||
      (plHeroAtkTotal > 0 && pl.heroAttacksLeft > 0 && !pl.heroFrozen) ||
      (plHpDef && !pl.heroPowerUsed && pl.mana >= plHpDef.cost && !((plHpDef.id === 'hp_reinforce' || plHpDef.id === 'hp_totemic_call' || plHpDef.id === 'hp_dk_paladin' || plHpDef.id === 'hp_ghoul_charge' || plHpDef.id === 'hp_dk_deathknight') && pl.board.length >= 7)) ||
      !!e.canLaunchStarship?.(viewSide)
    );

    // Build Sapphire Mana Crystals (supports 10+ overcap crystals gained via ramp skills!)
    const totalCrystals = Math.max(10, pl.maxMana);
    const shownCrystals = Math.min(20, totalCrystals);
    let manaCrystals = '';
    for (let i = 0; i < shownCrystals; i++) {
      const state = i < pl.mana ? 'full' : i < pl.maxMana ? 'spent' : 'locked';
      const over = i >= 10 ? 'overcap' : '';
      manaCrystals += `<span class="mana-crystal ${state} ${over}"></span>`;
    }
    if (totalCrystals > 20) {
      manaCrystals += `<span class="mana-overcap-plus">+${totalCrystals - 20}</span>`;
    }

    const enHeroTarget = isTargetable('hero', oppViewSide);
    const plHeroTarget = isTargetable('hero', viewSide);
    const plHeroCanAttack = isPlayerTurn && plHeroAtkTotal > 0 && pl.heroAttacksLeft > 0 && !pl.heroFrozen;
    const SECRET_LABELS = {
      ice_block: '얼음 방패 (치명 피해 면역)',
      counterspell: '마법 차단 (주문 무효)',
      mirror_entity: '거울상 (하수인 복사)',
      noble_sacrifice: '고귀한 희생 (2/1 대신 방어)',
      explosive_trap: '폭발의 덫 (공격 시 전체 2딜)',
      freezing_trap: '빙결의 덫 (공격 하수인 손으로 +2코)',
      ambush: '그림자 매복 (적 하수인 시 2/3 독성 소환)',
      cheat_death: '구사일생 (내 하수인 사망 시 손으로 -2코)',
      explosive_runes: '폭발 룬 (적 하수인 5딜 · 초과분 영웅 피해)',
      reckoning_humility: '심판의 성서 (공2+ 적 공격 시 공격력 1로)',
      vaporize: '증발의 화염진 (영웅 공격 하수인 즉시 파괴)',
      ice_barrier: '만년설 얼음 보호막 (영웅 피격 시 방어도 +8)',
      spellbender_ward: '주문 복사 결계 (적 주문 시전 시 1장 복사)',
      potion_of_polymorph: '양 변이 물약 (적 하수인 소환 시 1/1 양 변이)',
      avenge: '성전의 복수 (아군 사망 시 무작위 아군 +3/+2 & 천보)',
      oh_my_yogg: '이럴 수가! (적 주문 시 적 영웅 3딜 & 아군 전체 +1/+1)',
      redemption: '천상의 구원 (아군 사망 시 체력 1·천보로 즉시 부활)',
      snipe: '정밀 저격 사격 (적 하수인 소환 시 4피해)',
      cat_trick: '그림자 표범 마술 (적 주문 시 4/2 은신 소환)',
      venomstrike_trap: '맹독 뱀 함정 (하수인 피격 시 2/3 독성 소환)',
      plagiarize: '암시장 표절술 (적 주문 시 상대 직업 카드 2장 강탈 · 비용 -1)',
      bamboozle: '환영 기만술 (아군 하수인 피격 시 +3/+3 & 천보)',
      evasion_veil: '회피의 그림자 장막 (영웅 피해 직후 이번 턴 면역 & 1드로우)',
      fel_sigil_trap: '지옥 인장 함정 (적 하수인 시 적 전체 2딜 & 다음 내 턴 영웅 공+2)',
      astral_mirror_ward: '성계 반사 결계 (영웅 피격 시 방어도 +6 & 4반사)'
    };
    const customBg = customArt.resolveBoardBg();
    const enPortrait = en.heroCardId
      ? customArt.resolveCardArt(en.heroCardId, en.portrait)
      : (this.currentMatchOpts?.bossOverride ? en.portrait : customArt.resolveHeroArt(en.classId, en.portrait));
    const plPortrait = pl.heroCardId ? customArt.resolveCardArt(pl.heroCardId, pl.portrait) : customArt.resolveHeroArt(pl.classId, pl.portrait);
    const activeRelicObjs = (pl.relics || []).map(rid => DUNGEON_RELICS.find(r => r.id === rid)).filter(Boolean);
    const matchMode = this.currentMatchOpts?.matchMode || 'ranked';
    const plElo = this.currentMatchOpts?.playerElo ?? 1100;
    const enElo = this.currentMatchOpts?.enemyElo ?? 1100;
    const plTier = getTierForElo(plElo);
    const enTier = getTierForElo(enElo);
    const eloRes = this.lastEloResult;

    // Build transparent enemy AI brain & Ascension Perks summary pill
    const enPerks = en.perks || {};
    const perkTags = [];
    if (e.aiProfile?.beamSearch) perkTags.push('🧠 1.5-Ply Expectimax AI');
    else if (e.aiProfile?.smartTactics) perkTags.push('⚔ 전술 AI');
    if (enPerks.bonusStartMana > 0) perkTags.push(`시작 마나 +${enPerks.bonusStartMana}`);
    if (enPerks.extraDrawEvery > 0) perkTags.push(enPerks.extraDrawEvery === 1 ? '매턴 +1드로우' : `매${enPerks.extraDrawEvery}턴 +1드로우`);
    if (enPerks.minionBuffAtk > 0 || enPerks.minionBuffHp > 0) perkTags.push(`소환 +${enPerks.minionBuffAtk}/+${enPerks.minionBuffHp}`);
    if ((enPerks.heroPowerPower || 1) >= 2) perkTags.push(`강화 영능 Lv.${enPerks.heroPowerPower}`);

    const cosmetics = this.cb.getCosmetics?.() || { boardSkin: 'tavern', cardBack: 'classic' };
    const skinId = cosmetics.boardSkin || 'tavern';
    const cardBackId = cosmetics.cardBack || 'classic';

    this.root.innerHTML = `
      <div class="hs-tabletop skin-${skinId} cb-${cardBackId} ${customBg ? 'has-custom-bg' : ''}" id="hs-tabletop" ${customBg ? `style="background-image:linear-gradient(rgba(14,8,4,0.16), rgba(14,8,4,0.22)), url('${customBg}'); background-size:cover; background-position:center;"` : ''}>
        <!-- SVG Targeting Arrow Overlay -->
        <svg class="hs-arrow-svg" id="hs-arrow-svg"></svg>
        <div class="hs-fx-layer" id="hs-fx-layer"></div>
        <div class="hs-turn-banner hidden" id="hs-turn-banner"></div>

        <!-- Top HUD Bar (Dedicated non-overlapping flex header row!) -->
        <div class="hs-top-controls">
          <div class="hs-top-left">
            <span class="tavern-elo-pill" title="현재 매치 정보">${matchMode === 'arena'
              ? `🏟️ 투기장 ${this.currentMatchOpts?.arenaWins || 0}승 ${this.currentMatchOpts?.arenaLosses || 0}패`
              : matchMode === 'dungeon'
                ? `🗺️ 보스 원정 STAGE ${this.currentMatchOpts?.dungeonStage || 1}/5`
                : matchMode === 'spire'
                  ? `♾️ 무한 타워 ${this.currentMatchOpts?.spireFloor || 1}F`
                  : matchMode === 'raid'
                    ? `🐉 월드 레이드 P${e.raidPhase}/${e.raidConfig?.phases?.length || 3}`
                    : matchMode === 'cataclysm_boss'
                      ? `🌋 대격변 보스 P${e.raidPhase}/${e.raidConfig?.phases?.length || 4}`
                      : matchMode === 'survival'
                        ? `⚔️ 생존 건틀렛 W${this.currentMatchOpts?.survivalWave || 1}/10`
                    : matchMode === 'tournament'
                      ? `🏆 ${this.currentMatchOpts?.tournamentRoundName || '그랑프리 토너먼트'}`
                      : matchMode === 'brawl'
                      ? `🎪 선술집 난투`
                      : matchMode === 'twist'
                        ? `🌌 트위스트 (${this.currentMatchOpts?.twistFormatName || e.twistRule || '특별 룰'})`
                      : matchMode === 'puzzle'
                        ? `🧩 퍼즐 연구소`
                        : matchMode === 'local2p'
                          ? `🤝 2P 핫시트 (${viewSide === 'player' ? 'P1' : 'P2'})`
                          : `${plTier.icon} ${plElo} <small>vs</small> ${enTier.icon} ${enElo}${this.currentMatchOpts?.deckName ? ` · <small>${this.currentMatchOpts.deckRank ?? ((this.currentMatchOpts.deckIdx ?? 0) + 1)}위 ${this.currentMatchOpts.deckName}</small>` : ''}`}</span>
            <span class="tavern-turn-pill">TURN ${e.turnNumber} · ${e.local2P ? (viewSide === 'player' ? '🔵 P1 턴' : '🔴 P2 턴') : (e.activeSide === 'player' ? '내 턴' : '상대 턴')}</span>
            ${this.showWinMeter && e.phase === 'playing' && !e.local2P && !e.puzzleConfig ? (() => {
              const wp = e.getLiveWinProbPct ? e.getLiveWinProbPct('player') : 50;
              return `
                <div class="hs-winmeter-bar" title="AI 2.0 실시간 판세 평가 (내 승률 ${wp}% vs 상대 ${100 - wp}%)">
                  <span class="wm-me">🔵 ${wp}%</span>
                  <div class="wm-track"><div class="wm-fill" style="width:${wp}%"></div></div>
                  <span class="wm-en">${100 - wp}% 🔴</span>
                </div>
              `;
            })() : ''}
          </div>
          <div class="hs-top-right">
            ${e.phase === 'playing' && !e.local2P && isPlayerTurn ? `<button class="tavern-chip gold" id="btn-hs-coach" title="AI 2.0 킬각 탐색 및 1.5-Ply Expectimax가 최적의 1순위 수를 제안합니다!">🧠 AI 코치</button>` : ''}
            ${e.phase === 'playing' && !e.local2P && !e.puzzleConfig ? `<button class="tavern-chip ${this.showWinMeter ? 'gold' : ''}" id="btn-hs-winmeter" title="실시간 AI 승률 게이지 토글">📊 승률</button>` : ''}
            ${e.phase === 'playing' && !e.local2P ? `<button class="tavern-chip ${this.fastAiSpeed ? 'gold' : ''}" id="btn-hs-speed" title="상대 AI 턴 진행 속도 전환 (1x 기본 / 2x 고속)">${this.fastAiSpeed ? '⏩ 2x' : '▶ 1x'}</button>` : ''}
            <button class="tavern-chip ${this.historyMobileOpen ? 'gold' : ''}" id="btn-hs-log-toggle" title="전투 로그 피드 열기/닫기">📜 로그</button>
            <button class="tavern-chip" id="btn-hs-glossary" title="마법폭주·반사·환생·대출혈 등 모든 용어·기믹 사전 열기">📖 사전</button>
            ${e.phase === 'playing' ? `<button class="tavern-chip ${this.emoteMenuOpen ? 'gold' : ''}" id="btn-hs-emote" title="단축키 E">💬 대사</button>` : ''}
            <button class="tavern-chip ${this.settingsMenuOpen ? 'gold' : ''}" id="btn-hs-settings">🎨 테마·BGM</button>
            ${e.phase === 'playing' ? `<button class="tavern-chip ${this.confirmConcede ? 'gold' : ''}" id="btn-hs-concede">${this.confirmConcede ? '항복 확정?' : '🏳 항복'}</button>` : ''}
            <button class="tavern-chip" id="btn-hs-mute">${this.audio.muted ? '🔇 음소거' : '🔊 사운드'}</button>
            <button class="tavern-chip ${this.mobileToolsOpen ? 'gold' : ''}" id="btn-hs-mobile-tools">⚙️ 도구</button>
            <button class="tavern-chip" id="btn-hs-menu">여관으로</button>
            ${this.mobileToolsOpen ? `
              <div class="hs-mobile-tools-pop" id="hs-mobile-tools-pop">
                ${e.phase === 'playing' && !e.local2P && !e.puzzleConfig ? `<button class="tavern-chip ${this.showWinMeter ? 'gold' : ''}" data-mt-action="winmeter">📊 승률 게이지 (${this.showWinMeter ? 'ON' : 'OFF'})</button>` : ''}
                ${e.phase === 'playing' && !e.local2P ? `<button class="tavern-chip ${this.fastAiSpeed ? 'gold' : ''}" data-mt-action="speed">${this.fastAiSpeed ? '⏩ 상대 턴 속도: 2x 고속' : '▶ 상대 턴 속도: 1x 기본'}</button>` : ''}
                <button class="tavern-chip ${this.historyMobileOpen ? 'gold' : ''}" data-mt-action="log">📜 전투 로그 (${this.historyMobileOpen ? '닫기' : '열기'})</button>
                <button class="tavern-chip" data-mt-action="glossary">📖 용어·기믹 사전</button>
                ${e.phase === 'playing' ? `<button class="tavern-chip ${this.emoteMenuOpen ? 'gold' : ''}" data-mt-action="emote">💬 영웅 대사</button>` : ''}
                <button class="tavern-chip ${this.settingsMenuOpen ? 'gold' : ''}" data-mt-action="settings">🎨 테마·BGM 설정</button>
                <button class="tavern-chip" data-mt-action="mute">${this.audio.muted ? '🔇 음소거 해제' : '🔊 사운드 끄기'}</button>
                ${e.phase === 'playing' ? `<button class="tavern-chip ${this.confirmConcede ? 'gold' : ''}" data-mt-action="concede">${this.confirmConcede ? '🏳 항복 확정?' : '🏳 항복하기'}</button>` : ''}
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Left-Side Match Status Dock (NEVER overlaps Enemy Hero!) -->
        ${(() => {
          const statusBlocks = [];
          if (perkTags.length > 0 && !e.local2P && !e.puzzleConfig) {
            statusBlocks.push(`<div class="hs-ascension-banner" style="--tier-col:${enTier.color}"><b>${enTier.icon} ${enTier.name}</b> · ${perkTags.join(' · ')}</div>`);
          }
          if (e.raidConfig) {
            const totalPh = e.raidConfig.phases?.length || 3;
            statusBlocks.push(`<div class="hs-raid-phase-bar">${matchMode === 'cataclysm_boss' ? '🌋' : '🐉'} <b>${e.raidConfig.name}</b> · <span>PHASE ${e.raidPhase}/${totalPh}</span>${e.raidPhase < totalPh ? ` · 다음 페이즈 HP ≤ ${e.raidConfig.phases[e.raidPhase]?.threshold}` : ' · 🔥 최종 광폭화!'}</div>`);
          }
          const anom = e.anomalyId ? getAnomalyById(e.anomalyId) : null;
          if (anom) {
            statusBlocks.push(`<div class="hs-brawl-banner anomaly-banner" title="${anom.desc}">☄️ 이상 현상: <b>${anom.icon} ${anom.name}</b> — ${anom.desc}</div>`);
          }
          if (e.brawlRule) {
            statusBlocks.push(`<div class="hs-brawl-banner">🎪 난투 룰: <b>${this.currentMatchOpts?.brawlName || e.brawlRule}</b></div>`);
          }
          if (e.twistRule) {
            statusBlocks.push(`<div class="hs-brawl-banner twist-banner">🌌 트위스트 룰: <b>${this.currentMatchOpts?.twistFormatName || e.twistRule}</b></div>`);
          }
          if (e.puzzleConfig) {
            statusBlocks.push(`
              <div class="hs-puzzle-bar">
                <span>🧩 <b>${e.puzzleConfig.name}</b>: ${e.puzzleConfig.goal}</span>
                <button class="tavern-chip sm gold" id="btn-puz-hint">${this.showPuzzleHint ? '힌트 닫기' : '💡 힌트'}</button>
                <button class="tavern-chip sm" id="btn-puz-retry">🔄 1클릭 재시도</button>
              </div>
              ${this.showPuzzleHint ? `<div class="hs-puzzle-hint-pop">💡 <b>해법 힌트:</b> ${e.puzzleConfig.hint}</div>` : ''}
            `);
          }
          if (activeRelicObjs.length > 0) {
            statusBlocks.push(`
              <div class="hs-relic-bar">
                ${activeRelicObjs.map(r => `<span class="hs-relic-chip" title="${r.name}: ${r.desc}">${r.icon} ${r.name}</span>`).join('')}
              </div>
            `);
          }
          return statusBlocks.length ? `<div class="hs-status-dock">${statusBlocks.join('')}</div>` : '';
        })()}

        ${this.coachSuggestion ? `
          <div class="hs-coach-toast">
            <span>🧠 <b>AI 코치 추천:</b> ${this.coachSuggestion.text}</span>
            <button class="tavern-chip sm" id="btn-coach-close">✕</button>
          </div>
        ` : ''}

        ${this.settingsMenuOpen ? `
          <div class="hs-settings-pop" id="hs-settings-pop">
            <div class="hsp-sec">
              <b>🎨 전장 스킨 테마 (${BOARD_SKINS.length}종)</b>
              <div class="hsp-row">
                ${BOARD_SKINS.map(sk => `<button class="tavern-chip sm ${skinId === sk.id ? 'gold' : ''}" data-pick-skin="${sk.id}">${sk.name}</button>`).join('')}
              </div>
            </div>
            <div class="hsp-sec">
              <b>🎵 동적 BGM 트랙 (${BGM_TRACKS.length}곡)</b>
              <div class="hsp-row">
                ${BGM_TRACKS.map(tr => `<button class="tavern-chip sm ${this.audio.currentTrack === tr.id ? 'gold' : ''}" data-pick-bgm="${tr.id}">${tr.name}</button>`).join('')}
              </div>
            </div>
            <div class="hsp-sec hsp-vols">
              <label>BGM 볼륨 <input type="range" id="rng-bgm-vol" min="0" max="100" value="${Math.round(this.audio.bgmVolume * 100)}"></label>
              <label>효과음 볼륨 <input type="range" id="rng-sfx-vol" min="0" max="100" value="${Math.round(this.audio.sfxVolume * 100)}"></label>
            </div>
            <div class="hsp-keys">⌨ 단축키: <b>1~0</b> 카드 · <b>H</b> 영능 · <b>Space</b> 턴종료 · <b>E</b> 대사 · <b>드래그앤드롭</b> 지원!</div>
          </div>
        ` : ''}

        ${this.emoteMenuOpen ? `
          <div class="hs-emote-wheel" id="hs-emote-wheel">
            ${PLAYER_EMOTES.map(em => `<button class="he-btn" data-emote-id="${em.id}"><b>${em.label}</b><small>${em.text}</small></button>`).join('')}
          </div>
        ` : ''}

        <!-- 4 Clickable Hearthstone Board Corner Toys! -->
        <button class="board-toy tl" data-toy="catapult" title="여관 투석기 클릭!">🏰</button>
        <button class="board-toy tr" data-toy="gong" title="황금 별빛 징 클릭!">🔔</button>
        <button class="board-toy bl" data-toy="brazier" title="비전 화로 클릭!">🔥</button>
        <button class="board-toy br" data-toy="crystal" title="성계 수정 클릭!">💎</button>

        <!-- 60FPS Particle & Shockwave Canvas Layer -->
        <canvas id="hs-vfx-canvas" class="hs-vfx-canvas"></canvas>

        <!-- Visual Interactive Action History Rail -->
        <div class="hs-history-rail ${this.historyExpanded ? 'expanded' : ''} ${this.historyMobileOpen ? 'mobile-open' : ''}">
          <div class="hr-head">
            <span class="hr-title">⚡ 전투 피드 <small>(${e.history.length})</small></span>
            <button type="button" class="hr-toggle-btn" id="btn-hs-feed-toggle" title="${this.historyExpanded ? '피드 접기' : '피드 넓혀서 자세히 보기'}">${this.historyExpanded ? '▴' : '▾'}</button>
          </div>
          <div class="hr-list">
            ${(() => {
              const escAttr = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
              const limit = (this.historyExpanded || this.historyMobileOpen) ? 80 : 10;
              return e.history.slice(0, limit).map(h => {
                const rawMsg = String(h.msg || '');
                const hSide = h.side || (rawMsg.startsWith(en.heroName) ? oppViewSide : viewSide);
                const isSystemAct = hSide === 'system';
                const isEnemyAct = !isSystemAct && hSide === oppViewSide;
                const isHpAct = rawMsg.includes('영웅 능력');
                const isDmgAct = rawMsg.startsWith('💢');
                const isSummaryAct = rawMsg.startsWith('📊');
                const sideClass = isSystemAct ? 'is-system' : (isEnemyAct ? 'is-enemy' : 'is-player');
                const dotCls = isSystemAct ? 'system' : (isEnemyAct ? 'enemy' : 'player');
                const sideLabel = isSystemAct ? '시스템' : (isEnemyAct ? '상대' : '나');
                return `<div class="hr-item ${sideClass} ${isHpAct ? 'is-hp' : ''} ${isDmgAct ? 'is-dmg' : ''} ${isSummaryAct ? 'is-summary' : ''}" title="[턴 ${h.turn} · ${sideLabel}] ${escAttr(rawMsg)}"><span class="hr-side-badge ${dotCls}"></span><span class="hr-turn">T${h.turn}</span> <span class="hr-txt">${escAttr(rawMsg)}</span></div>`;
              }).join('') || '<div class="hr-empty">전투 기록이 여기에 표시됩니다</div>';
            })()}
          </div>
        </div>

        <!-- ENEMY AREA (Top) -->
        <div class="hs-enemy-zone">
          <div class="hs-enemy-hand">
            ${en.hand.map((_, idx) => `<div class="hs-card-back" style="--i:${idx}; --n:${en.hand.length}"></div>`).join('')}
            <span class="hs-hand-count-pill enemy ${en.hand.length >= 10 ? 'full' : en.hand.length >= 9 ? 'warn' : ''}" title="상대 손패 ${en.hand.length}/10장">🃏 ${en.hand.length}/10</span>
          </div>

          <div class="hs-hero-row enemy">
            <div class="hs-deck-pile ${en.deck.length === 0 ? 'fatigue' : ''}" title="${en.deck.length === 0 ? `상대 덱 소진! 다음 드로우 시 탈진 피해 -${(en.fatigue || 0) + 1}` : `상대 남은 덱: ${en.deck.length}장`}">
              <div class="dp-count">${en.deck.length}</div>
              <small>${en.deck.length === 0 ? '탈진!' : 'DECK'}</small>
            </div>

            ${en.weapon ? `
              <div class="hs-weapon-medallion ${en.weapon.critical ? 'is-crit' : ''} ${en.weapon.bleed > 0 ? 'is-bleed-w' : ''}" title="${en.weapon.name} — 공격력 ${en.weapon.atk} / 남은 사용 횟수 ${en.weapon.dur}회${en.weapon.onAttackArmor > 0 ? ` · 🛡 공격 시 방어도 +${en.weapon.onAttackArmor}` : ''}${en.weapon.onAttackHeal > 0 ? ` · 💚 공격 시 회복 +${en.weapon.onAttackHeal}` : ''}${en.weapon.lifesteal ? ' · 생명력 흡수' : ''}${en.weapon.critical ? ' · 💥 치명 (20% 1.5배!)' : ''}${en.weapon.bleed > 0 ? ` · 🩸 출혈 ${en.weapon.bleed}` : ''}">
                <img src="${customArt.resolveCardArt(en.weapon.id, en.weapon.art)}" alt="${en.weapon.name}">
                ${en.weapon.critical ? '<span class="wm-crit">💥</span>' : ''}
                ${en.weapon.bleed > 0 ? `<span class="wm-bleed">🩸${en.weapon.bleed}</span>` : ''}
                <span class="wm-atk" title="무기 공격력 ${en.weapon.atk}">${en.weapon.atk}</span>
                <span class="wm-dur" title="남은 사용 횟수(내구도) ${en.weapon.dur}회">${en.weapon.dur}회</span>
              </div>
            ` : '<div class="hs-weapon-slot empty"></div>'}

            <div class="hs-hero-portrait enemy ${enHeroTarget ? 'valid-target' : ''} ${en.heroFrozen ? 'is-frozen' : ''} ${en.immuneThisTurn ? 'is-immune' : ''} ${en.bleedTurns > 0 ? 'is-bleeding' : ''}" data-hero-side="${oppViewSide}">
              <img src="${enPortrait}" alt="${en.heroName}" draggable="false">
              ${en.secrets?.length ? `<div class="secret-orbs">${en.secrets.map(() => `<span class="secret-orb enemy" title="상대 비밀 발동 대기 중">?</span>`).join('')}</div>` : ''}
              ${en.activeQuest ? `<div class="quest-orb enemy" title="상대 퀘스트 [${en.activeQuest.name}]: ${en.activeQuest.label} ${en.activeQuest.progress}/${en.activeQuest.goal}">📜 ${en.activeQuest.progress}/${en.activeQuest.goal}</div>` : ''}
              ${((en.excavateCount || 0) > 0 || (en.excavateTier || 0) > 0) ? `<div class="hero-excavate-pill enemy" title="상대 발굴 단계 ${en.excavateTier || 0}/4 (누적 ${en.excavateCount || 0}회)">⛏️ 발굴 ${en.excavateTier || 0}/4</div>` : ''}
              ${en.bleedTurns > 0 && en.bleedDmg > 0 ? `<div class="hero-bleed-pill" title="출혈 상태: 회복 50% 감소 · 상대 턴 끝마다 피해 ${en.bleedDmg} (${en.bleedTurns}턴 남음)">🩸 -${en.bleedDmg}/T (${en.bleedTurns}턴 · 치유½)</div>` : ''}
              <div class="hero-nameplate">${en.heroName}</div>
              ${((en.weapon ? en.weapon.atk : 0) + (en.tempHeroAtk || 0)) > 0 ? `<div class="hero-atk-badge">${(en.weapon ? en.weapon.atk : 0) + (en.tempHeroAtk || 0)}</div>` : ''}
              <div class="hero-hp-drop">${en.hp}</div>
              ${en.armor > 0 ? `<div class="hero-armor-shield">${en.armor}</div>` : ''}
            </div>

            <div class="hs-hero-power enemy ${en.heroPowerUsed ? 'used' : ''} ${en.transformedHeroPower ? 'dk-power' : ''}" data-hp-side="${oppViewSide}">
              <span class="hp-cost">${enHpDef.cost}</span>
              <span class="hp-name">${enHpDef.name}</span>
            </div>

            <div class="hs-enemy-mana">
              <span>${en.mana} / ${en.maxMana}</span>
              <small>상대 마나${(en.classDef?.usesCorpses || en.corpses > 0) ? ` · 💀 ${en.corpses || 0}` : ''}</small>
            </div>

            ${en.starship?.pieces?.length > 0 ? (() => {
              const enShipCost = e.getStarshipLaunchCost ? e.getStarshipLaunchCost(oppViewSide) : 5;
              const enPieces = en.starship.pieces.map(p => p.name || p).join(', ');
              const enKws = (en.starship.keywords || []).length ? ` · 키워드: ${en.starship.keywords.map(k => GLOSSARY_BY_ID[k]?.name || k).join(', ')}` : '';
              const enBonuses = (en.starship.launchEffects || []).map(b => this.formatStarshipBonus(b)).filter(Boolean);
              const enBonusTxt = enBonuses.length ? ` · 발사 효과: ${enBonuses.join(', ')}` : '';
              return `<div class="hs-starship-dock enemy" title="상대 건조 중인 우주선 (${en.starship.pieces.length}부품: ${enPieces}${enKws}${enBonusTxt}) · 발사 비용 ${enShipCost}코"><span class="ssd-icon">🚀</span><span class="ssd-stat">${en.starship.atk}/${en.starship.hp}</span><small class="ssd-pieces">${en.starship.pieces.length}부품</small></div>`;
            })() : ''}
          </div>
        </div>

        <!-- CENTER CARVED STONE BATTLEFIELD (7 vs 7 Minion Slots) -->
        <div class="hs-battlefield ${e.voidField ? 'void-active' : ''}" id="hs-battlefield">
          ${this.targeting ? (() => {
            const t = this.targeting;
            const enHasVisTaunt = en.board.some(m => !m.isLocation && !m.dormantTurns && !m.stealth && m.taunt);
            let msg = '🎯 대상을 선택하세요';
            if (t.mode === 'attack_minion' || t.mode === 'attack_hero') {
              msg = enHasVisTaunt
                ? '🛡 적 [도발] 하수인을 먼저 공격해야 합니다!'
                : '⚔ 공격할 적 하수인 또는 영웅을 선택하세요';
            } else if (t.mode === 'hero_power') {
              msg = `⚡ 영웅 능력 [${plHpDef?.name || '영능'}] 대상 선택`;
            } else if (t.mode === 'spell') {
              const sc = pl.hand.find(c => c.uid === t.sourceUid);
              if (sc?.type === 'minion' && sc.def?.magnetic && !sc.def?.needsTarget) {
                msg = `🧲 [${sc.name}] 합체할 기계 선택 (카드 다시 클릭 시 단독 소환)`;
              } else {
                msg = `🎯 [${sc?.name || '카드'}] 대상을 선택하세요`;
              }
            }
            return `<div class="hs-target-hint-pill">${msg} <span class="thp-cancel">· 우클릭/ESC 취소</span></div>`;
          })() : ''}
          <div class="hs-board-row enemy" id="hs-board-enemy">
            ${en.board.length ? en.board.map(m => renderBoardMinionHTML(m, oppViewSide, {
              isTargetable: isTargetable('minion', oppViewSide, m.uid)
            })).join('') : '<div class="board-empty-hint">상대 전장</div>'}
          </div>

          <div class="hs-board-divider">
            ${e.voidField ? `
              <div class="board-emblem void-rift-pill" title="공허 발동 중: 매 턴 종료 시 전장 모든 하수인 체력 -1 흡수 (천상의 보호막 무시). 종료 시 중앙에서 공허의 생물이 현현하여 무작위 대상(1/n)에게 흡수한 체력만큼 도발·방어 관통 일격!">
                <img src="${customArt.resolveCardArt('tok_void_entity', './assets/art/void_entity.jpg')}" alt="공허의 생물">
                <span class="vr-title">🌌 공허 발동 중</span>
                <b class="vr-turns">남은 ${e.voidField.turnsLeft}턴</b>
                <em class="vr-atk">⚡ 흡수 공격력 ${e.voidField.absorbedHp}</em>
              </div>
            ` : '<div class="board-emblem">✦ ASTRAL HEARTH ✦</div>'}
          </div>

          <div class="hs-board-row player" id="hs-board-player">
            ${pl.board.length ? pl.board.map(m => {
              const canLoc = isPlayerTurn && e.canActivateLocation(viewSide, m);
              const locWarn = canLoc ? this.getLocationSummonWarning(m, pl.board.length) : null;
              const canTitan = isPlayerTurn && e.canUseTitanAbility(viewSide, m);
              const canAtk = isPlayerTurn && !m.isLocation && !canTitan && m.attacksLeft > 0 && !m.frozen && m.atk > 0 && e.getValidAttackTargets(viewSide, m.rushTurnOnly).length > 0;
              return renderBoardMinionHTML(m, viewSide, {
                canAttack: canAtk,
                canActivateLoc: canLoc,
                locFullWarn: locWarn,
                locConfirming: canLoc && this.confirmFullBoardLocUid === m.uid,
                canUseTitan: canTitan,
                isTargetable: isTargetable('minion', viewSide, m.uid),
                isSelected: (this.targeting?.mode === 'attack_minion' && this.targeting?.sourceUid === m.uid) || (this.coachSuggestion?.highlightUid === m.uid)
              });
            }).join('') : '<div class="board-empty-hint">카드를 클릭해 하수인을 소환하세요!</div>'}
          </div>

          <!-- Iconic Right-Edge Physical End Turn Button -->
          <button class="hs-end-turn-btn ${isPlayerTurn ? (hasMoves ? 'active' : 'no-moves') : 'enemy-turn'}" id="btn-end-turn" ${!isPlayerTurn ? 'disabled' : ''}>
            ${isPlayerTurn ? '턴 종료' : '상대 턴'}
          </button>
        </div>

        <!-- PLAYER AREA (Bottom Hero + Mana + Curved Fanned Hand) -->
        <div class="hs-player-zone">
          <div class="hs-hero-row player">
            <div class="hs-deck-pile ${pl.deck.length === 0 ? 'fatigue' : ''}" title="${pl.deck.length === 0 ? `내 덱 소진! 다음 드로우 시 탈진 피해 -${(pl.fatigue || 0) + 1}` : `내 남은 덱: ${pl.deck.length}장 (제련/교환 카드를 여기로 드래그 가능)`}">
              <div class="dp-count">${pl.deck.length}</div>
              <small>${pl.deck.length === 0 ? '탈진!' : 'DECK'}</small>
            </div>

            ${pl.weapon ? `
              <div class="hs-weapon-medallion ${plHeroCanAttack ? 'can-attack' : ''} ${pl.weapon.critical ? 'is-crit' : ''} ${pl.weapon.bleed > 0 ? 'is-bleed-w' : ''}" title="${pl.weapon.name} — 공격력 ${pl.weapon.atk} / 남은 사용 횟수 ${pl.weapon.dur}회${pl.weapon.onAttackArmor > 0 ? ` · 🛡 공격 시 방어도 +${pl.weapon.onAttackArmor}` : ''}${pl.weapon.onAttackHeal > 0 ? ` · 💚 공격 시 회복 +${pl.weapon.onAttackHeal}` : ''}${pl.weapon.lifesteal ? ' · 생명력 흡수' : ''}${pl.weapon.critical ? ' · 💥 치명 (20% 1.5배!)' : ''}${pl.weapon.bleed > 0 ? ` · 🩸 출혈 ${pl.weapon.bleed}` : ''} — 영웅을 클릭해 공격!">
                <img src="${customArt.resolveCardArt(pl.weapon.id, pl.weapon.art)}" alt="${pl.weapon.name}">
                ${pl.weapon.critical ? '<span class="wm-crit">💥</span>' : ''}
                ${pl.weapon.bleed > 0 ? `<span class="wm-bleed">🩸${pl.weapon.bleed}</span>` : ''}
                <span class="wm-atk" title="무기 공격력 ${pl.weapon.atk}">${pl.weapon.atk}</span>
                <span class="wm-dur" title="남은 사용 횟수(내구도) ${pl.weapon.dur}회">${pl.weapon.dur}회</span>
              </div>
            ` : '<div class="hs-weapon-slot empty">무기 없음</div>'}

            <div class="hs-hero-portrait player ${plHeroTarget ? 'valid-target' : ''} ${plHeroCanAttack ? 'can-attack' : ''} ${pl.heroFrozen ? 'is-frozen' : ''} ${pl.immuneThisTurn ? 'is-immune' : ''} ${pl.bleedTurns > 0 ? 'is-bleeding' : ''}" data-hero-side="${viewSide}" title="${plHeroCanAttack ? '클릭하여 영웅 공격!' : pl.heroName}">
              <img src="${plPortrait}" alt="${pl.heroName}" draggable="false">
              ${pl.secrets?.length ? `<div class="secret-orbs">${pl.secrets.map(sid => `<span class="secret-orb" title="내 비밀: ${SECRET_LABELS[sid] || sid}">?</span>`).join('')}</div>` : ''}
              ${pl.activeQuest ? `<div class="quest-orb" title="진행 중인 퀘스트 [${pl.activeQuest.name}]: ${pl.activeQuest.label} ${pl.activeQuest.progress}/${pl.activeQuest.goal}">📜 ${pl.activeQuest.progress}/${pl.activeQuest.goal}</div>` : ''}
              ${((pl.excavateCount || 0) > 0 || (pl.excavateTier || 0) > 0) ? `<div class="hero-excavate-pill" title="현재 발굴 단계 ${pl.excavateTier || 0}/4 · 누적 ${pl.excavateCount || 0}회 (다음 발굴 시 ${((pl.excavateTier || 0) % 4) + 1}단계 보물 획득!)">⛏️ 발굴 ${pl.excavateTier || 0}/4</div>` : ''}
              ${pl.bleedTurns > 0 && pl.bleedDmg > 0 ? `<div class="hero-bleed-pill" title="출혈 상태: 회복 50% 감소 · 내 턴 끝마다 피해 ${pl.bleedDmg} (${pl.bleedTurns}턴 남음)">🩸 -${pl.bleedDmg}/T (${pl.bleedTurns}턴 · 치유½)</div>` : ''}
              <div class="hero-nameplate">${pl.heroName}</div>
              ${plHeroAtkTotal > 0 ? `<div class="hero-atk-badge">${plHeroAtkTotal}</div>` : ''}
              <div class="hero-hp-drop">${pl.hp}</div>
              ${pl.armor > 0 ? `<div class="hero-armor-shield">${pl.armor}</div>` : ''}
            </div>

            <button class="hs-hero-power player ${pl.heroPowerUsed ? 'used' : ''} ${pl.transformedHeroPower ? 'dk-power' : ''} ${isPlayerTurn && !pl.heroPowerUsed && pl.mana >= plHpDef.cost ? 'ready' : ''}" id="btn-hero-power" data-hp-side="${viewSide}">
              <span class="hp-cost">${plHpDef.cost}</span>
              <span class="hp-name">${plHpDef.name}</span>
            </button>

            <div class="hs-mana-tray">
              <div class="mt-num"><b>${pl.mana}</b> / ${pl.maxMana} <span class="hs-hand-count-pill inline ${pl.hand.length >= 10 ? 'full' : pl.hand.length >= 9 ? 'warn' : ''}" title="현재 손패 ${pl.hand.length}/10장 (10장이 넘으면 뽑은 카드가 소멸합니다!)">🃏 ${pl.hand.length}/10</span> ${(pl.classDef?.usesCorpses || (pl.corpses || 0) > 0) ? `<span class="corpse-pill" title="💀 시체 자원: 아군 하수인이 죽을 때마다 +1 획득!">💀 ${pl.corpses || 0}</span>` : ''}</div>
              <div class="mt-crystals">${manaCrystals}</div>
            </div>

            ${pl.starship?.pieces?.length > 0 ? (() => {
              const shipCost = e.getStarshipLaunchCost ? e.getStarshipLaunchCost(viewSide) : 5;
              const canLaunch = isPlayerTurn && !!(e.canLaunchStarship?.(viewSide));
              const piecesTip = pl.starship.pieces.map(p => p.name || p).join(', ');
              const kwsTxt = (pl.starship.keywords || []).length ? ` · 키워드: ${pl.starship.keywords.map(k => GLOSSARY_BY_ID[k]?.name || k).join(', ')}` : '';
              const bonuses = (pl.starship.launchEffects || []).map(b => this.formatStarshipBonus(b)).filter(Boolean);
              const bonusTxt = bonuses.length ? ` · 발사 효과: ${bonuses.join(', ')}` : '';
              return `
                <button type="button" class="hs-starship-dock player ${canLaunch ? 'ready' : ''}" id="btn-launch-starship" ${!canLaunch ? 'disabled' : ''} title="🚀 건조 중인 성계 우주선 (${pl.starship.pieces.length}부품: ${piecesTip}${kwsTxt}${bonusTxt}) — ${canLaunch ? `클릭하여 ${shipCost}마나로 우주선 발사!` : `발사 비용 ${shipCost}마나 (전장 빈칸 필요)`}">
                  <span class="ssd-cost">${shipCost}</span>
                  <span class="ssd-icon">🚀</span>
                  <span class="ssd-stat">${pl.starship.atk}/${pl.starship.hp}</span>
                  <small class="ssd-pieces">${pl.starship.pieces.length}부품 ${canLaunch ? '발사!' : '건조중'}</small>
                </button>
              `;
            })() : ''}

            ${(() => {
              const forgeables = isPlayerTurn ? pl.hand.filter(c => e.canForgeCard(viewSide, c)) : [];
              if (!forgeables.length) return '';
              return `
                <div class="hs-quick-forge-bar" title="손패의 제련 가능 카드를 즉시 2마나로 강화합니다!">
                  ${forgeables.map(fc => `<button type="button" class="hs-quick-forge-btn" data-forge-uid="${fc.uid}">⚒️ ${fc.name} 제련 (2코)</button>`).join('')}
                </div>
              `;
            })()}
          </div>

          <!-- Curved Fanned Hand -->
          <div class="hs-player-hand" id="hs-player-hand">
            ${pl.hand.map((card, idx) => {
              const n = pl.hand.length;
              const mid = (n - 1) / 2;
              const offset = idx - mid;
              const angle = offset * Math.min(4.8, 28 / Math.max(1, n));
              const liftY = Math.abs(offset) * Math.abs(offset) * 1.9;
              const playable = e.canPlayCard(viewSide, card) && isPlayerTurn;
              const canTrade = e.canTradeCard(viewSide, card) && isPlayerTurn;
              const canForge = e.canForgeCard(viewSide, card) && isPlayerTurn;
              const outcastActive = !!(card.def?.outcast && (idx === 0 || idx === n - 1));
              const finaleActive = isPlayerTurn && !!(e.canTriggerFinale?.(viewSide, card));
              const colossalWarn = playable ? this.getColossalBoardWarning(card, pl.board.length) : null;
              const colossalConfirming = !!(colossalWarn && this.confirmColossalCardUid === card.uid);
              const selected = (this.targeting?.mode === 'spell' && this.targeting?.sourceUid === card.uid) || (this.coachSuggestion?.highlightUid === card.uid);
              return `
                <div class="hand-fan-slot" style="--rot:${angle}deg; --dy:${liftY}px; --z:${idx + 1}">
                  ${renderFullCardHTML(card, { playable, canTrade, canForge, outcastActive, finaleActive, colossalWarn, colossalConfirming, selected, extraClass: this.coachSuggestion?.highlightUid === card.uid ? 'coach-highlight' : '', effectiveCost: e.getEffectiveCardCost(viewSide, card), descHTML: e.getDynamicCardDesc(card, viewSide) })}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- LOCAL 2P PRIVACY HANDOFF MODAL -->
        ${this.local2PHandoff && e.phase === 'playing' ? `
          <div class="hs-modal-backdrop" style="background:rgba(8,6,14,0.96)">
            <div class="hs-mulligan-box">
              <h2>🤝 ${e.activeSide === 'player' ? '🔵 PLAYER 1' : '🔴 PLAYER 2'} 차례입니다!</h2>
              <p>상대 손패가 보이지 않도록 화면을 넘겨주세요. 준비되면 아래 버튼을 눌러 턴을 시작하세요!</p>
              <button class="tavern-gold-btn lg" id="btn-l2p-ready">${e.activeSide === 'player' ? '🔵 PLAYER 1' : '🔴 PLAYER 2'} 손패 공개 & 턴 시작!</button>
            </div>
          </div>
        ` : ''}

        <!-- MULLIGAN MODAL -->
        ${e.phase === 'mulligan' ? `
          <div class="hs-modal-backdrop">
            <div class="hs-mulligan-box">
              <h2>시작 손패 선택 (멀리건)</h2>
              <div class="mulligan-coin-badge ${e.firstSide === 'enemy' ? 'is-second' : 'is-first'}">
                ${e.firstSide === 'enemy'
                  ? '🪙 동전 던지기: <strong>후공</strong>! (시작 4장 + 동전 한 닢 · 상대가 먼저 시작)'
                  : '⚔️ 동전 던지기: <strong>선공</strong>! (시작 3장 · 내가 먼저 시작)'}
              </div>
              <p>교체하고 싶은 카드를 클릭한 뒤 확정하세요.</p>
              <div class="mulligan-cards">
                ${pl.hand.map(c => {
                  const marked = e.mulliganMarked.has(c.uid);
                  return `
                    <div class="mulligan-pick ${marked ? 'marked' : ''}" data-mul-uid="${c.uid}">
                      ${renderFullCardHTML(c, { playable: true })}
                      ${marked ? '<div class="mul-x-badge">✕ 교체</div>' : '<div class="mul-keep-badge">유지</div>'}
                    </div>
                  `;
                }).join('')}
              </div>
              <button class="tavern-gold-btn lg" id="btn-mulligan-confirm">${e.firstSide === 'enemy' ? '손패 확정 & 동전 획득 (상대 선공 시작!)' : '손패 확정 & 선공 시작!'}</button>
            </div>
          </div>
        ` : ''}

        <!-- TITAN 3-ABILITY PICKER MODAL -->
        ${this.titanModalUid && e.phase === 'playing' ? (() => {
          const tm = pl.board.find(x => x.uid === this.titanModalUid);
          if (!tm || !e.canUseTitanAbility(viewSide, tm)) return '';
          const usedSet = new Set(tm.titanUsed || []);
          return `
            <div class="hs-modal-backdrop" id="titan-modal-backdrop">
              <div class="hs-mulligan-box titan-modal-box">
                <div class="tm-header">
                  <h2>⚜️ 티탄 권능 선택: ${tm.name}</h2>
                  <button class="tavern-chip sm" id="btn-close-titan-modal">✕ 닫기</button>
                </div>
                <p>이번 턴에 발동할 티탄 권능 1개를 선택하세요! (남은 권능 ${3 - usedSet.size}/3 — 모두 사용 시 각성하여 직접 공격 가능!)</p>
                <div class="titan-abilities-grid">
                  ${(tm.titanAbilities || []).map(ab => {
                    const used = usedSet.has(ab.id);
                    return `
                      <button class="titan-ab-card ${used ? 'used' : 'ready'}" data-titan-ab="${ab.id}" ${used ? 'disabled' : ''}>
                        <div class="tab-icon">${ab.icon}</div>
                        <div class="tab-name">${ab.name}</div>
                        <div class="tab-desc">${ab.desc}</div>
                        <div class="tab-state">${used ? '✔ 사용 완료' : '⚡ 클릭해 발동!'}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          `;
        })() : ''}

        <!-- DISCOVER 3-CARD MODAL -->
        ${e.phase === 'discover' && e.discoverState ? `
          <div class="hs-modal-backdrop">
            <div class="hs-mulligan-box">
              <h2>✦ 발견 (DISCOVER) ✦</h2>
              <p>손으로 가져올 카드 1장을 선택하세요!</p>
              <div class="mulligan-cards">
                ${e.discoverState.options.map(c => `
                  <div class="discover-pick" data-disc-uid="${c.uid}">
                    ${renderFullCardHTML(c, { playable: true, descHTML: e.getDynamicCardDesc(c, 'player') })}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}

        <!-- VICTORY / DEFEAT MODAL -->
        ${e.phase === 'ended' && Date.now() >= this.delayEndModalUntil ? `
          <div class="hs-modal-backdrop">
            <div class="hs-result-box ${e.winner === 'player' ? 'win' : 'lose'}">
              <div class="hr-crown">${e.winner === 'player' ? '👑 VICTORY' : '💀 DEFEAT'}</div>
              <h2>${e.winner === 'player' ? '승리했습니다!' : '패배했습니다!'}</h2>
              ${matchMode === 'arena' ? `
                <p>🏟️ 투기장 현재 전적: <b>${eloRes?.wins ?? 0}승 ${eloRes?.losses ?? 0}패</b>${eloRes?.finished ? ' — 투기장 종료! 보상 상자를 열어보세요!' : ''}</p>
                <div class="hr-actions">
                  ${!eloRes?.finished ? '<button class="tavern-gold-btn" id="btn-hs-rematch">⚔ 다음 투기장 대전</button>' : ''}
                  <button class="tavern-chip lg" id="btn-hs-return">${eloRes?.finished ? '🎁 보상 상자 열기' : '투기장 화면으로'}</button>
                </div>
              ` : matchMode === 'dungeon' ? `
                <p>🗺️ 성계 보스 원정 STAGE ${this.currentMatchOpts?.dungeonStage || 1} — ${e.winner === 'player' ? (eloRes?.status === 'victory' ? '🏆 최종 보스 아콘 Ω 격파! 원정 완전 정복!!' : '보스 격파! 유물/카드 보상을 선택하세요!') : '원정이 종료되었습니다.'}</p>
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-return">${e.winner === 'player' ? '🎁 보상 선택 & 다음 스테이지' : '🗺️ 보스 원정 화면으로'}</button>
                </div>
              ` : matchMode === 'puzzle' ? `
                <p>🧩 ${e.winner === 'player'
                  ? `퍼즐 [${e.puzzleConfig?.name}] 완벽 클리어!!${eloRes?.firstClear ? ` (최초 보상 🪙 +${eloRes.goldEarned}G · ✨ +${eloRes.dustEarned} 가루!)` : ''}`
                  : '1턴 내 목표를 달성하지 못했습니다. 힌트를 보고 다시 도전해보세요!'}</p>
                <div class="hr-actions">
                  ${e.winner !== 'player' ? '<button class="tavern-gold-btn" id="btn-puz-retry-end">🔄 즉시 재시도</button>' : ''}
                  <button class="tavern-chip lg" id="btn-hs-return">🧩 퍼즐 목록으로</button>
                </div>
              ` : matchMode === 'local2p' ? `
                <p>🤝 로컬 2인 대전 종료! <b>${e.winner === 'player' ? '🔵 PLAYER 1' : '🔴 PLAYER 2'}</b> (${e.players[e.winner]?.heroName})의 승리입니다!</p>
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-rematch">다시 대전하기</button>
                  <button class="tavern-chip lg" id="btn-hs-return">2P 설정으로</button>
                </div>
              ` : matchMode === 'spire' ? `
                <p>♾️ 무한 승천 타워 ${this.currentMatchOpts?.spireFloor || 1}F — ${e.winner === 'player' ? `돌파 성공! (🪙 +${eloRes?.goldEarned || 0}G · ✨ +${eloRes?.dustEarned || 0} 가루)` : `아쉽게 패배했습니다. (최종 도달 ${eloRes?.floorReached || 0}F · 보상 +${eloRes?.goldEarned || 0}G)`}</p>
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-return">${e.winner === 'player' ? '🎁 보상 선택 & 다음 층' : '♾️ 타워 로비로'}</button>
                </div>
              ` : matchMode === 'raid' ? `
                <p>🐉 ${e.raidConfig?.name} 레이드 — ${e.winner === 'player' ? `고대신 격파 성공!! (🪙 +${eloRes?.goldEarned || 0}G · ✨ +${eloRes?.dustEarned || 0} 가루${eloRes?.unlockedCardBack ? ' · 🃏 전용 카드 뒷면 해금!' : ''})` : `레이드 전멸 (참가 보상 +${eloRes?.goldEarned || 50}G)`}</p>
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-rematch">⚔ 재도전</button>
                  <button class="tavern-chip lg" id="btn-hs-return">🐉 레이드 목록으로</button>
                </div>
              ` : matchMode === 'cataclysm_boss' ? `
                <p>🌋 ${e.raidConfig?.name} — ${e.winner === 'player'
                  ? `초월 보스 격파 대성공!! (🪙 +${eloRes?.goldEarned || 0}G · ✨ +${eloRes?.dustEarned || 0} 가루 · ⭐ +${eloRes?.shardsEarned || 0} 파편${eloRes?.guaranteedMythicCard ? ` · ❖ 신화 [${eloRes.guaranteedMythicCard.name}] 확정 획득!!` : eloRes?.bonusPack ? ' · ❖ 신화 성좌 팩 즉시 지급!!' : ''})`
                  : `아쉽게 패배했습니다. (참가 보상 🪙 +${eloRes?.goldEarned || 80}G · ⭐ +${eloRes?.shardsEarned || 15} 파편)`}</p>
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-rematch">🌋 재도전</button>
                  <button class="tavern-chip lg" id="btn-hs-return">🌋 대격변 허브로</button>
                </div>
              ` : matchMode === 'survival' ? `
                <p>⚔️ 대격변 생존 건틀렛 WAVE ${this.currentMatchOpts?.survivalWave || 1}/10 — ${e.winner === 'player'
                  ? (eloRes?.completedAll
                    ? `🏆 10웨이브 완전 정복!! (🪙+${eloRes.goldEarned}G · ✨+${eloRes.dustEarned} · ⭐+${eloRes.shardsEarned} + ❖ 신화 성좌 팩 무료 지급!!)`
                    : `웨이브 돌파! (🪙+${eloRes?.goldEarned || 0}G · ✨+${eloRes?.dustEarned || 0} · ⭐+${eloRes?.shardsEarned || 0} · 잔여 HP ${pl.hp}/${pl.maxHp})`)
                  : `생존 종료 (최종 돌파 ${eloRes?.waveReached || 0}/10 · 보상 🪙+${eloRes?.goldEarned || 50}G)`}</p>
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-return">${e.winner === 'player' && !eloRes?.completedAll ? '🎁 보급 선택 & 다음 웨이브' : '⚔️ 생존 건틀렛으로'}</button>
                </div>
              ` : matchMode === 'brawl' ? `
                <p>🎪 ${this.currentMatchOpts?.brawlName} — ${e.winner === 'player' ? `난투 승리!! (🪙 +${eloRes?.goldEarned || 60}G${eloRes?.dustEarned ? ` · ✨ +${eloRes.dustEarned} 가루` : ''})` : '난투 패배 (+30G)'}</p>
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-rematch">다시 난투하기</button>
                  <button class="tavern-chip lg" id="btn-hs-return">🎪 난투 목록으로</button>
                </div>
              ` : matchMode === 'twist' ? `
                <p>🌌 ${this.currentMatchOpts?.twistFormatName || '아스트랄 트위스트'} — ${e.winner === 'player'
                  ? `트위스트 승리!! (🪙 +${eloRes?.goldEarned || 90}G${eloRes?.dustEarned ? ` · ✨ +${eloRes.dustEarned} 가루` : ''} · ⭐ +${eloRes?.pointsEarned || 30}PT)`
                  : `아쉽게 패배했습니다. (참가 보상 🪙 +${eloRes?.goldEarned || 35}G)`}</p>
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-rematch">다시 도전하기</button>
                  <button class="tavern-chip lg" id="btn-hs-return">🌌 트위스트 목록으로</button>
                </div>
              ` : `
                <p>${e.winner === 'player'
                  ? `${en.heroName} (${enElo} ELO)을(를) 제압하고 여관 골드 +${eloRes?.goldEarned ?? 120}을 획득했습니다!`
                  : `${en.heroName} (${enElo} ELO)에게 패배했습니다. (참가 보상 +${eloRes?.goldEarned ?? 30}G)`}</p>
                ${eloRes?.newTier ? `
                  <div class="hr-elo-card" style="--tier-col:${eloRes.newTier.color}">
                    <div class="hre-tier">${eloRes.newTier.icon} ${eloRes.newTier.name} 티어</div>
                    <div class="hre-score">
                      <span class="hre-old">${eloRes.oldElo}</span>
                      <span class="hre-arrow">→</span>
                      <strong class="hre-new">${eloRes.newElo} ELO</strong>
                      <span class="hre-delta ${eloRes.delta >= 0 ? 'pos' : 'neg'}">${eloRes.delta >= 0 ? `+${eloRes.delta}` : eloRes.delta}</span>
                    </div>
                    ${eloRes.promoted ? `<div class="hre-promo up">🎉 티어 승격! ${eloRes.oldTier.name} → ${eloRes.newTier.icon} ${eloRes.newTier.name}</div>` : ''}
                    ${eloRes.demoted ? `<div class="hre-promo down">⬇ 티어 하락 (${eloRes.oldTier.name} → ${eloRes.newTier.name})</div>` : ''}
                    ${eloRes.isPlacement ? `<div class="hre-streak">⚡ 배치고사 2배(K=64) 반영됨</div>` : ''}
                    ${eloRes.streak >= 2 ? `<div class="hre-streak">🔥 현재 ${eloRes.streak}연승 중!${eloRes.streakBonus ? ` (연승 보너스 +${eloRes.streakBonus} 포함)` : ''}</div>` : ''}
                  </div>
                ` : ''}
                <div class="hr-actions">
                  <button class="tavern-gold-btn" id="btn-hs-rematch">다시 대전하기</button>
                  <button class="tavern-chip lg" id="btn-hs-return">여관 로비로</button>
                </div>
              `}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    this.bindRenderedHandlers();
    this.bindHoverInspector();
    if (this.targeting) this.drawTargetingArrow();
  }

  bindRenderedHandlers() {
    const e = this.engine;
    const viewSide = this.getActiveViewSide();
    const isPlayerTurn = e.phase === 'playing' && e.activeSide === viewSide && !this.aiRunning && !this.local2PHandoff;

    this.root.querySelector('#btn-l2p-ready')?.addEventListener('click', () => {
      this.local2PHandoff = false;
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelector('#btn-puz-hint')?.addEventListener('click', () => {
      this.showPuzzleHint = !this.showPuzzleHint;
      this.render();
    });
    const retryPuz = () => {
      if (this.currentMatchOpts?.puzzleConfig) this.startMatch(this.currentMatchOpts);
    };
    this.root.querySelector('#btn-puz-retry')?.addEventListener('click', retryPuz);
    this.root.querySelector('#btn-puz-retry-end')?.addEventListener('click', retryPuz);

    this.root.querySelector('#btn-hs-menu')?.addEventListener('click', () => {
      this.leaveBoard();
      this.cb.onExitToTavern?.();
    });
    this.root.querySelector('#btn-hs-coach')?.addEventListener('click', () => this.runAiCoach());
    this.root.querySelector('#btn-hs-glossary')?.addEventListener('click', () => {
      this.audio.play('card_draw');
      openGlossaryModal();
    });
    this.root.querySelector('#btn-coach-close')?.addEventListener('click', () => { this.coachSuggestion = null; this.render(); });
    this.root.querySelector('#btn-hs-settings')?.addEventListener('click', () => {
      this.settingsMenuOpen = !this.settingsMenuOpen;
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelectorAll('[data-pick-skin]').forEach(b => {
      b.addEventListener('click', () => {
        this.cb.onSetBoardSkin?.(b.dataset.pickSkin);
        this.audio.play('card_draw');
        this.render();
      });
    });
    this.root.querySelectorAll('[data-pick-bgm]').forEach(b => {
      b.addEventListener('click', () => {
        this.audio.init();
        this.audio.setTrack(b.dataset.pickBgm);
        this.cb.onSetBgmTrack?.(b.dataset.pickBgm);
        this.render();
      });
    });
    this.root.querySelector('#rng-bgm-vol')?.addEventListener('input', (ev) => {
      this.audio.setBgmVolume(Number(ev.target.value) / 100);
    });
    this.root.querySelector('#rng-sfx-vol')?.addEventListener('input', (ev) => {
      this.audio.setSfxVolume(Number(ev.target.value) / 100);
    });
    this.root.querySelector('#btn-hs-emote')?.addEventListener('click', () => {
      this.emoteMenuOpen = !this.emoteMenuOpen;
      this.audio.play('emote');
      this.render();
    });
    this.root.querySelectorAll('[data-emote-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const em = PLAYER_EMOTES.find(x => x.id === btn.dataset.emoteId);
        this.emoteMenuOpen = false;
        this.render();
        if (em) {
          this.showEmoteBubble('player', em.text);
          const tok = this.matchToken;
          setTimeout(() => {
            if (tok !== this.matchToken || !this.isMounted) return;
            const clsId = this.engine.players.enemy?.classId;
            const reply = (BOSS_BANTER[clsId] || BOSS_BANTER.default).emote;
            this.showEmoteBubble('enemy', reply);
          }, 950);
        }
      });
    });
    this.root.querySelector('#btn-hs-concede')?.addEventListener('click', () => {
      if (!this.confirmConcede) {
        this.confirmConcede = true;
        this.audio.play('card_draw');
        this.render();
        return;
      }
      this.confirmConcede = false;
      this.matchToken += 1;
      this.aiRunning = false;
      this.targeting = null;
      this.clearArrow();
      const evs = this.engine.concede('player');
      this.render();
      this.playVisualEvents(evs);
    });
    this.root.querySelector('#btn-hs-mute')?.addEventListener('click', () => {
      this.audio.toggleMute();
      this.render();
    });
    this.root.querySelector('#btn-hs-mobile-tools')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      this.mobileToolsOpen = !this.mobileToolsOpen;
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelectorAll('#hs-mobile-tools-pop [data-mt-action]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const act = btn.dataset.mtAction;
        if (act === 'winmeter') {
          this.showWinMeter = !this.showWinMeter;
          this.mobileToolsOpen = false;
          this.render();
        } else if (act === 'speed') {
          this.toggleAiSpeed();
          this.mobileToolsOpen = false;
          this.render();
        } else if (act === 'log') {
          this.historyMobileOpen = !this.historyMobileOpen;
          if (this.historyMobileOpen) this.historyExpanded = true;
          this.mobileToolsOpen = false;
          this.render();
        } else if (act === 'glossary') {
          this.mobileToolsOpen = false;
          this.audio.play('card_draw');
          this.render();
          openGlossaryModal();
        } else if (act === 'emote') {
          this.mobileToolsOpen = false;
          this.emoteMenuOpen = !this.emoteMenuOpen;
          this.audio.play('emote');
          this.render();
        } else if (act === 'settings') {
          this.mobileToolsOpen = false;
          this.settingsMenuOpen = !this.settingsMenuOpen;
          this.audio.play('card_draw');
          this.render();
        } else if (act === 'mute') {
          this.audio.toggleMute();
          this.mobileToolsOpen = false;
          this.render();
        } else if (act === 'concede') {
          if (!this.confirmConcede) {
            this.confirmConcede = true;
            this.audio.play('card_draw');
            this.render();
            return;
          }
          this.confirmConcede = false;
          this.mobileToolsOpen = false;
          this.matchToken += 1;
          this.aiRunning = false;
          this.targeting = null;
          this.clearArrow();
          const evs = this.engine.concede('player');
          this.render();
          this.playVisualEvents(evs);
        }
      });
    });

    // Interactive Board Corner Toys!
    this.root.querySelectorAll('.board-toy').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        this.audio.play('board_click');
        btn.classList.remove('pop');
        void btn.offsetWidth;
        btn.classList.add('pop');
        this.spawnFloatAt(ev.clientX, ev.clientY, '✦', 'toy');
      });
    });

    // Mulligan clicks
    this.root.querySelectorAll('[data-mul-uid]').forEach(el => {
      el.addEventListener('click', () => {
        this.audio.play('card_draw');
        e.toggleMulliganCard(el.dataset.mulUid);
        this.render();
      });
    });
    this.root.querySelector('#btn-mulligan-confirm')?.addEventListener('click', () => {
      this.audio.play('end_turn');
      const evs = e.confirmMulligan();
      if (e.local2P && e.phase === 'playing' && e.activeSide === 'enemy') {
        this.local2PHandoff = true;
      }
      this.render();
      this.playVisualEvents(evs);
      if (e.local2P) {
        if (e.activeSide === 'player') {
          this.showTurnBanner('🔵 PLAYER 1 선공!', '카드를 내거나 하수인으로 공격하세요');
        }
      } else if (e.phase === 'playing' && e.activeSide === 'enemy') {
        this.runEnemyAiLoop(this.matchToken);
      } else {
        this.showTurnBanner('⚔️ 내 턴! (선공)', '카드를 내거나 하수인으로 공격하세요');
      }
    });

    // Titan Ability Modal Clicks
    this.root.querySelector('#btn-close-titan-modal')?.addEventListener('click', () => {
      this.titanModalUid = null;
      this.render();
    });
    this.root.querySelectorAll('[data-titan-ab]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!this.titanModalUid) return;
        const uid = this.titanModalUid;
        const abId = btn.dataset.titanAb;
        this.titanModalUid = null;
        this.audio.play('legendary');
        const evs = e.useTitanAbility(viewSide, uid, abId);
        this.render();
        this.playVisualEvents(evs);
      });
    });

    this.vfx.attach(this.root.querySelector('#hs-vfx-canvas'));
    this.root.querySelector('#btn-hs-winmeter')?.addEventListener('click', () => {
      this.showWinMeter = !this.showWinMeter;
      this.render();
    });
    this.root.querySelector('#btn-hs-speed')?.addEventListener('click', () => {
      this.toggleAiSpeed();
      this.render();
    });
    this.root.querySelector('#btn-hs-log-toggle')?.addEventListener('click', () => {
      const isCompactFeed = window.innerWidth <= 1060 || window.innerHeight <= 540;
      if (isCompactFeed) {
        this.historyMobileOpen = !this.historyMobileOpen;
        if (this.historyMobileOpen) this.historyExpanded = true;
      } else {
        this.historyExpanded = !this.historyExpanded;
      }
      this.audio.play('card_draw');
      this.render();
    });
    this.root.querySelector('#btn-hs-feed-toggle')?.addEventListener('click', () => {
      const isCompactFeed = window.innerWidth <= 1060 || window.innerHeight <= 540;
      if (this.historyMobileOpen && isCompactFeed) {
        this.historyMobileOpen = false;
      } else {
        this.historyExpanded = !this.historyExpanded;
      }
      this.audio.play('card_draw');
      this.render();
    });
    // Discover clicks
    this.root.querySelectorAll('[data-disc-uid]').forEach(el => {
      el.addEventListener('click', () => {
        this.audio.play('legendary');
        e.pickDiscoverCard(el.dataset.discUid);
        this.render();
      });
    });

    // Victory/Defeat modal
    this.root.querySelector('#btn-hs-rematch')?.addEventListener('click', () => this.cb.onRematch?.());
    this.root.querySelector('#btn-hs-return')?.addEventListener('click', () => {
      this.leaveBoard();
      this.cb.onExitToTavern?.();
    });

    // End Turn
    this.root.querySelector('#btn-end-turn')?.addEventListener('click', () => this.onClickEndTurn());

    // Launch Starship Dock Button
    this.root.querySelector('#btn-launch-starship')?.addEventListener('click', () => {
      if (!isPlayerTurn || !e.canLaunchStarship?.(viewSide)) return;
      this.coachSuggestion = null;
      this.targeting = null;
      this.clearArrow();
      this.audio.play('starship_launch');
      const evs = e.launchStarship(viewSide);
      this.render();
      this.playVisualEvents(evs);
    });

    // Hero Power
    this.root.querySelector('#btn-hero-power')?.addEventListener('click', (ev) => {
      if (!isPlayerTurn) return;
      const pl = e.players[viewSide];
      const hp = e.getHeroPower(viewSide);
      if (!hp || pl.heroPowerUsed || pl.mana < hp.cost) return;
      if (hp.needsTarget) {
        const rect = ev.currentTarget.getBoundingClientRect();
        this.targeting = {
          mode: 'hero_power',
          sourceUid: 'hero_power',
          originX: rect.left + rect.width / 2,
          originY: rect.top + rect.height / 2,
          validTargets: e.getValidSpellTargets(viewSide, hp.targetFilter)
        };
        this.audio.play('spell_cast');
        this.render();
      } else {
        this.audio.play(hp.effect.type === 'armor' ? 'armor' : 'card_slam');
        const evs = e.useHeroPower(viewSide, null);
        this.render();
        this.playVisualEvents(evs);
      }
    });

    // Tradeable 1-Mana Cycle Button on Hand Cards (instant pointerdown trigger + full release-click guard so shifted neighbor cards NEVER fire!)
    this.root.querySelectorAll('.hs-trade-btn').forEach(btn => {
      const doTrade = (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        if (!isPlayerTurn) return;
        const uid = btn.dataset.tradeUid;
        if (!uid) return;
        clearTimeout(this._longPressTimer);
        clearTimeout(this._hoverTimer);
        this._longPressTimer = null;
        this._longPressStart = null;
        this.hideHoverInspector();
        this._consumedPointerAction = true;
        this._suppressClickUntil = Date.now() + 550;
        this.targeting = null;
        this.dragState = null;
        this.coachSuggestion = null;
        this.audio.play('card_draw');
        const evs = e.tradeCard(viewSide, uid);
        this.render();
        this.playVisualEvents(evs);
      };
      btn.addEventListener('pointerdown', doTrade);
      btn.addEventListener('click', (ev) => { ev.stopPropagation(); ev.preventDefault(); });
    });

    // Forge 2-Mana Upgrade Button (both on hand cards & stationary quick-forge bar!)
    this.root.querySelectorAll('.hs-forge-btn, .hs-quick-forge-btn').forEach(btn => {
      const doForge = (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        if (!isPlayerTurn) return;
        const uid = btn.dataset.forgeUid;
        if (!uid) return;
        clearTimeout(this._longPressTimer);
        clearTimeout(this._hoverTimer);
        this._longPressTimer = null;
        this._longPressStart = null;
        this.hideHoverInspector();
        this._consumedPointerAction = true;
        this._suppressClickUntil = Date.now() + 550;
        this.targeting = null;
        this.dragState = null;
        this.coachSuggestion = null;
        this.audio.play('forge_hammer');
        const evs = e.forgeCard(viewSide, uid);
        this.render();
        this.playVisualEvents(evs);
      };
      btn.addEventListener('pointerdown', doForge);
      btn.addEventListener('click', (ev) => { ev.stopPropagation(); ev.preventDefault(); });
    });

    // Player Hand Card Clicks + Pointer Drag-and-Drop + Right-Click Quick Forge!
    this.root.querySelectorAll('#hs-player-hand .hs-card').forEach(cardEl => {
      cardEl.addEventListener('contextmenu', (ev) => {
        if (this._longPressTriggered || Date.now() < this._suppressClickUntil) {
          ev.preventDefault();
          return;
        }
        if (!isPlayerTurn || this.targeting) return;
        const uid = cardEl.dataset.cardUid;
        const card = e.players[viewSide].hand.find(c => c.uid === uid);
        if (card && e.canForgeCard(viewSide, card)) {
          ev.preventDefault();
          this.coachSuggestion = null;
          this.audio.play('forge_hammer');
          const evs = e.forgeCard(viewSide, card.uid);
          this.render();
          this.playVisualEvents(evs);
        }
      });
      cardEl.addEventListener('pointerdown', (ev) => {
        if (!isPlayerTurn || ev.button !== 0 || ev.target.closest('.hs-trade-btn') || ev.target.closest('.hs-forge-btn')) return;
        const uid = cardEl.dataset.cardUid;
        const card = e.players[viewSide].hand.find(c => c.uid === uid);
        const canPlayNow = !!(card && e.canPlayCard(viewSide, card));
        const canForgeNow = !!(card && e.canForgeCard(viewSide, card));
        const canTradeNow = !!(card && e.canTradeCard(viewSide, card));
        if (!card || (!canPlayNow && !canForgeNow && !canTradeNow)) return;
        const mechTargets = (canPlayNow && card.type === 'minion' && card.def?.magnetic)
          ? e.players[viewSide].board
              .filter(m => !m.isLocation && !m.dormantTurns && m.tribe === 'mech')
              .map(m => ({ kind: 'minion', side: viewSide, uid: m.uid }))
          : [];
        const fullBoardMagnetic = canPlayNow && e.players[viewSide].board.length >= 7 && mechTargets.length > 0;
        const validTargets = (canPlayNow && card.def?.needsTarget)
          ? e.getValidSpellTargets(viewSide, card.def.targetFilter)
          : (fullBoardMagnetic ? mechTargets : []);
        const requiresTarget = !!(
          canPlayNow && (
            (card.def?.needsTarget && (card.type !== 'minion' || validTargets.length > 0)) ||
            fullBoardMagnetic
          )
        );
        this.dragState = {
          kind: 'card', uid: card.uid, startX: ev.clientX, startY: ev.clientY, active: false,
          needsTarget: requiresTarget,
          validTargets
        };
      });
      cardEl.addEventListener('click', (ev) => {
        if (ev.target.closest('.hs-trade-btn') || ev.target.closest('.hs-forge-btn')) return;
        if (Date.now() < this._suppressClickUntil) return;
        if (!isPlayerTurn) {
          this.showBoardToast('⏳ 상대 턴이 끝날 때까지 기다려 주세요!');
          return;
        }
        this.coachSuggestion = null;
        const uid = cardEl.dataset.cardUid;
        const card = e.players[viewSide].hand.find(c => c.uid === uid);
        if (!card) return;
        if (!e.canPlayCard(viewSide, card)) {
          this.showUnplayableReason(viewSide, card);
          return;
        }
        const colWarn = this.getColossalBoardWarning(card, e.players[viewSide].board.length);
        if (colWarn && this.confirmColossalCardUid !== card.uid) {
          this.confirmColossalCardUid = card.uid;
          this.audio.play('shield_pop');
          this.showBoardToast(`⚠️ 전장 빈칸 부족 (${e.players[viewSide].board.length}/7)! 지금 [${card.name}] 소환 시 거수 파츠 ${colWarn.total}기 중 ${colWarn.skipped}기가 스킵됩니다. 그래도 소환하려면 한 번 더 클릭!`, 'warn');
          this.render();
          return;
        }
        this.confirmColossalCardUid = null;

        const validTargets = card.def?.needsTarget ? e.getValidSpellTargets(viewSide, card.def.targetFilter) : [];
        const requiresTarget = !!(card.def?.needsTarget && (card.type !== 'minion' || validTargets.length > 0));
        if (requiresTarget) {
          const rect = cardEl.getBoundingClientRect();
          this.targeting = {
            mode: 'spell',
            sourceUid: card.uid,
            originX: rect.left + rect.width / 2,
            originY: rect.top + rect.height / 3,
            validTargets
          };
          this.audio.play('card_draw');
          this.render();
        } else if (card.type === 'minion' && card.def?.magnetic && e.players[viewSide].board.some(m => !m.isLocation && !m.dormantTurns && m.tribe === 'mech')) {
          // Click Magnetic minion once to pick friendly Mech to fuse; click same card again to summon standalone!
          if (this.targeting?.mode === 'spell' && this.targeting?.sourceUid === card.uid && e.players[viewSide].board.length < 7) {
            this.targeting = null;
            this.audio.play('card_slam');
            const evs = e.playCard(viewSide, card.uid, null);
            this.render();
            this.playVisualEvents(evs);
            return;
          }
          const rect = cardEl.getBoundingClientRect();
          const mechTargets = e.players[viewSide].board
            .filter(m => !m.isLocation && !m.dormantTurns && m.tribe === 'mech')
            .map(m => ({ kind: 'minion', side: viewSide, uid: m.uid }));
          this.targeting = {
            mode: 'spell',
            sourceUid: card.uid,
            originX: rect.left + rect.width / 2,
            originY: rect.top + rect.height / 3,
            validTargets: mechTargets
          };
          this.audio.play('card_draw');
          this.render();
        } else {
          this.targeting = null;
          this.audio.play((card.rarity === 'mythic' || card.rarity === 'legendary') ? 'legendary' : card.id === 'the_coin' ? 'coin' : card.type === 'spell' ? 'spell_cast' : 'card_slam');
          const evs = e.playCard(viewSide, card.uid, null);
          this.render();
          this.playVisualEvents(evs);
        }
      });
    });

    // Board Minion Clicks + Pointer Drag-to-Attack!
    this.root.querySelectorAll('.hs-minion').forEach(el => {
      el.addEventListener('pointerdown', (ev) => {
        if (!isPlayerTurn || ev.button !== 0 || this.targeting) return;
        if (el.dataset.side !== viewSide || el.classList.contains('is-location')) return;
        const m = e.players[viewSide].board.find(x => x.uid === el.dataset.minionUid);
        if (!m || m.attacksLeft <= 0 || m.frozen || m.atk <= 0) return;
        const valid = e.getValidAttackTargets(viewSide, m.rushTurnOnly);
        if (valid.length === 0) return;
        const rect = el.getBoundingClientRect();
        this.dragState = {
          kind: 'minion', uid: m.uid,
          startX: rect.left + rect.width / 2, startY: rect.top + rect.height / 2,
          active: false, needsTarget: true, validTargets: valid
        };
      });
      el.addEventListener('click', (ev) => {
        if (Date.now() < this._suppressClickUntil) return;
        if (!isPlayerTurn) return;
        this.coachSuggestion = null;
        const uid = el.dataset.minionUid;
        const side = el.dataset.side;

        // If currently targeting, check if this minion is a valid target!
        if (this.targeting) {
          const match = this.targeting.validTargets.find(v => v.kind === 'minion' && v.side === side && v.uid === uid);
          if (match) {
            this.resolveTargetClick(match);
            return;
          }
          if ((this.targeting.mode === 'attack_minion' || this.targeting.mode === 'attack_hero') && side !== viewSide) {
            this.notifyTauntBlocked(side);
            return;
          }
          this.cancelTargeting();
          return;
        }

        // Location Activation Click!
        if (side === viewSide && el.classList.contains('is-location')) {
          const loc = e.players[viewSide].board.find(x => x.uid === uid);
          if (loc && e.canActivateLocation(viewSide, loc)) {
            const warnName = this.getLocationSummonWarning(loc, e.players[viewSide].board.length);
            if (warnName && this.confirmFullBoardLocUid !== loc.uid) {
              this.confirmFullBoardLocUid = loc.uid;
              this.audio.play('shield_pop');
              this.showBoardToast(`⚠️ 전장이 가득 찼습니다 (${e.players[viewSide].board.length}/7)! 지금 [${loc.name}] 발동 시 [${warnName}]이(가) 소환되지 않습니다. 그래도 발동하려면 한 번 더 클릭!`, 'warn');
              this.render();
              return;
            }
            this.confirmFullBoardLocUid = null;
            this.audio.play('spell_cast');
            const evs = e.activateLocation(viewSide, uid);
            this.render();
            this.playVisualEvents(evs);
          }
          return;
        }
        if (this.confirmFullBoardLocUid) this.confirmFullBoardLocUid = null;

        // Titan Ability Modal Click!
        if (side === viewSide) {
          const tm = e.players[viewSide].board.find(x => x.uid === uid);
          if (tm && e.canUseTitanAbility(viewSide, tm)) {
            this.titanModalUid = tm.uid;
            this.audio.play('spell_cast');
            this.render();
            return;
          }
        }

        // Otherwise start attack arrow from friendly ready minion!
        if (side === viewSide) {
          const m = e.players[viewSide].board.find(x => x.uid === uid);
          if (m && m.attacksLeft > 0 && !m.frozen && m.atk > 0) {
            const valid = e.getValidAttackTargets(viewSide, m.rushTurnOnly);
            if (valid.length > 0) {
              const rect = el.getBoundingClientRect();
              this.targeting = {
                mode: 'attack_minion',
                sourceUid: m.uid,
                originX: rect.left + rect.width / 2,
                originY: rect.top + rect.height / 2,
                validTargets: valid
              };
              this.audio.play('card_draw');
              this.render();
            }
          }
        }
      });
    });

    // Hero Portrait Clicks (Weapon Attack OR Confirm Hero Target!)
    this.root.querySelectorAll('.hs-hero-portrait').forEach(el => {
      el.addEventListener('click', () => {
        if (Date.now() < this._suppressClickUntil) return;
        if (!isPlayerTurn) return;
        const side = el.dataset.heroSide;

        if (this.targeting) {
          const match = this.targeting.validTargets.find(v => v.kind === 'hero' && v.side === side);
          if (match) {
            this.resolveTargetClick(match);
            return;
          }
          if ((this.targeting.mode === 'attack_minion' || this.targeting.mode === 'attack_hero') && side !== viewSide) {
            this.notifyTauntBlocked(side);
            return;
          }
          this.cancelTargeting();
          return;
        }

        // Start Weapon / Shapeshift Attack from Active Hero!
        const pl = e.players[viewSide];
        const heroAtk = (pl.weapon ? pl.weapon.atk : 0) + (pl.tempHeroAtk || 0);
        if (side === viewSide && heroAtk > 0 && pl.heroAttacksLeft > 0 && !pl.heroFrozen) {
          const valid = e.getValidAttackTargets(viewSide, false);
          if (valid.length > 0) {
            const rect = el.getBoundingClientRect();
            this.targeting = {
              mode: 'attack_hero',
              sourceUid: 'hero',
              originX: rect.left + rect.width / 2,
              originY: rect.top + rect.height / 2,
              validTargets: valid
            };
            this.audio.play('card_draw');
            this.render();
          }
        }
      });
    });
  }

  resolveTargetClick(target) {
    const t = this.targeting;
    const viewSide = this.getActiveViewSide();
    this.targeting = null;
    this.clearArrow();

    let evs = [];
    if (t.mode === 'spell') {
      this.audio.play('spell_cast');
      evs = this.engine.playCard(viewSide, t.sourceUid, target);
    } else if (t.mode === 'hero_power') {
      this.audio.play('spell_cast');
      evs = this.engine.useHeroPower(viewSide, target);
    } else if (t.mode === 'attack_minion') {
      this.audio.play('attack_hit');
      evs = this.engine.performAttack(viewSide, { kind: 'minion', uid: t.sourceUid }, target);
    } else if (t.mode === 'attack_hero') {
      this.audio.play('attack_hit');
      evs = this.engine.performAttack(viewSide, { kind: 'hero' }, target);
    }
    this.render();
    this.playVisualEvents(evs);
  }

  async onClickEndTurn() {
    const viewSide = this.getActiveViewSide();
    if (this.engine.phase !== 'playing' || this.engine.activeSide !== viewSide || this.aiRunning || this.local2PHandoff) return;
    this.confirmFullBoardLocUid = null;
    this.confirmColossalCardUid = null;
    this.cancelTargeting();

    // In 1-turn Puzzle Lab, ending turn without solving = defeat!
    if (this.engine.puzzleConfig) {
      if (!this.engine.checkPuzzleVictory()) {
        this.engine.phase = 'ended';
        this.engine.winner = 'enemy';
        this.playVisualEvents([{ type: 'game_over', winner: 'enemy' }]);
      }
      return;
    }

    this.audio.play('end_turn');
    const evs = this.engine.endTurn(viewSide);
    const hasVoidStrike = evs.some(ev => ev.type === 'void_entity_strike');
    if (hasVoidStrike && this.engine.phase === 'ended') {
      this.delayEndModalUntil = Date.now() + 2400;
    }

    if (this.engine.local2P) {
      if (this.engine.phase === 'playing') this.local2PHandoff = true;
      this.render();
      this.playVisualEvents(evs);
      return;
    }

    this.render();
    this.playVisualEvents(evs);

    if (this.engine.phase === 'playing' && this.engine.activeSide === 'enemy') {
      if (hasVoidStrike) await sleep(2250);
      await this.runEnemyAiLoop(this.matchToken);
    }
  }

  async runEnemyAiLoop(token) {
    this.aiRunning = true;
    try {
      const stepDelay = this.fastAiSpeed ? 280 : 620;
      const introDelay = this.fastAiSpeed ? 320 : 650;
      this.showTurnBanner('상대의 턴!', `${this.engine.players.enemy.heroName}이(가) 생각 중...`);
      await sleep(introDelay);

      let safety = 0;
      while (token === this.matchToken && this.isMounted && this.engine.phase === 'playing' && this.engine.activeSide === 'enemy' && safety++ < 25) {
        const action = this.engine.getNextAiAction();
        if (!action || action.kind === 'end_turn') break;

        let evs = [];
        if (action.kind === 'play_card') {
          const card = this.engine.players.enemy.hand.find(c => c.uid === action.cardUid);
          this.audio.play((card?.rarity === 'mythic' || card?.rarity === 'legendary') ? 'legendary' : card?.type === 'spell' ? 'spell_cast' : 'card_slam');
          evs = this.engine.playCard('enemy', action.cardUid, action.target) || [];
        } else if (action.kind === 'attack') {
          this.audio.play('attack_hit');
          evs = this.engine.performAttack('enemy', action.attackerRef, action.target) || [];
        } else if (action.kind === 'hero_power') {
          this.audio.play('spell_cast');
          evs = this.engine.useHeroPower('enemy', action.target) || [];
        } else if (action.kind === 'activate_location') {
          this.audio.play('spell_cast');
          evs = this.engine.activateLocation('enemy', action.locUid) || [];
        } else if (action.kind === 'use_titan') {
          this.audio.play('legendary');
          evs = this.engine.useTitanAbility('enemy', action.minionUid, action.abilityId) || [];
        } else if (action.kind === 'forge_card') {
          this.audio.play('armor');
          evs = this.engine.forgeCard('enemy', action.cardUid) || [];
        } else if (action.kind === 'trade_card') {
          this.audio.play('card_draw');
          evs = this.engine.tradeCard('enemy', action.cardUid) || [];
        } else if (action.kind === 'launch_starship') {
          this.audio.play('starship_launch');
          evs = this.engine.launchStarship('enemy') || [];
        }
        this.render();
        this.playVisualEvents(evs);
        if (this.engine.phase === 'ended') break;
        await sleep(stepDelay);
      }
    } catch (err) {
      if (typeof console !== 'undefined') console.error('[BoardUI] Enemy AI turn error recovered:', err);
    } finally {
      if (token === this.matchToken && this.isMounted) {
        if (this.engine.phase === 'playing' && this.engine.activeSide === 'enemy') {
          let endEvs = [];
          try { endEvs = this.engine.endTurn('enemy') || []; } catch (err) { if (typeof console !== 'undefined') console.error('[BoardUI] endTurn recovery error:', err); }
          const hasVoidStrike = endEvs.some(ev => ev.type === 'void_entity_strike');
          if (hasVoidStrike && this.engine.phase === 'ended') {
            this.delayEndModalUntil = Date.now() + 2400;
          }
          this.aiRunning = false;
          this.render();
          this.playVisualEvents(endEvs);
          if (this.engine.phase === 'playing') {
            this.audio.play('card_draw');
            if (!hasVoidStrike) {
              this.showTurnBanner(`내 턴! (마나 ${this.engine.players.player.mana})`, '새로운 카드를 뽑았습니다');
            }
          }
        } else {
          this.aiRunning = false;
          this.render();
        }
      } else if (token === this.matchToken) {
        this.aiRunning = false;
      }
    }
  }

  playVisualEvents(evs) {
    if (!evs || !evs.length) return;
    this._lockPrePos = true;
    try {
    const hasVoidStrike = evs.some(ev => ev.type === 'void_entity_strike');
    const hasHemoKill = evs.some(ev => ev.type === 'hemorrhage' && ev.executed);
    const hasCinematicFinish = hasVoidStrike || hasHemoKill;
    const gameOverEv = evs.find(ev => ev.type === 'game_over');

    // Record Elo/gold immediately on game_over, and only delay modal if Void Entity or Hemorrhage Kill cinematic is playing!
    if (gameOverEv) {
      if (hasCinematicFinish) {
        this.delayEndModalUntil = Date.now() + 2350;
      }
      if (!this.matchRecorded) {
        this.matchRecorded = true;
        const en = this.engine.players.enemy;
        this.lastEloResult = this.cb.onMatchEnd?.(gameOverEv.winner, {
          matchMode: this.currentMatchOpts?.matchMode || 'ranked',
          brawlId: this.currentMatchOpts?.brawlId,
          twistFormatId: this.currentMatchOpts?.twistFormatId,
          puzzleId: this.currentMatchOpts?.puzzleId,
          raidId: this.currentMatchOpts?.raidId,
          catBossId: this.currentMatchOpts?.catBossId,
          survivalWave: this.currentMatchOpts?.survivalWave,
          anomalyId: this.engine.anomalyId || null,
          endPlayerHp: this.engine.players.player?.hp,
          endPlayerArmor: this.engine.players.player?.armor,
          spireFloor: this.currentMatchOpts?.spireFloor,
          playerClass: this.engine.players.player?.classId,
          enemyClass: en?.classId,
          enemyName: this.currentMatchOpts?.deckName ? `${this.currentMatchOpts.deckRank ?? ((this.currentMatchOpts.deckIdx ?? 0) + 1)}위 ${this.currentMatchOpts.deckName}` : en?.heroName,
          enemyElo: this.currentMatchOpts?.enemyElo,
          turns: this.engine.turnNumber,
          difficulty: this.engine.aiDifficulty,
          isRankedAuto: !!this.currentMatchOpts?.isRankedAuto,
          matchStats: { ...(this.engine.matchStats || {}) },
          replayFrames: [...(this.engine.replayFrames || [])]
        }) || null;
      }
      if (hasCinematicFinish) {
        this.render();
        const tok = this.matchToken;
        setTimeout(() => {
          if (tok !== this.matchToken || !this.isMounted) return;
          this.audio.play(gameOverEv.winner === 'player' ? 'victory' : 'defeat');
          this.delayEndModalUntil = 0;
          this.render();
        }, 2400);
      } else {
        this.audio.play(gameOverEv.winner === 'player' ? 'victory' : 'defeat');
        this.render();
      }
    }

    const table = this.root.querySelector('#hs-tabletop');
    const beamedTargets = new Set();
    const targetFloatSlot = new Map();
    const activeView = this.getActiveViewSide();
    const spawnStackedFloat = (targetKind, side, uid, pos, text, cls) => {
      const fKey = `${targetKind}:${side}:${uid || ''}`;
      const slot = targetFloatSlot.get(fKey) || 0;
      targetFloatSlot.set(fKey, slot + 1);
      const isTopHero = targetKind === 'hero' && side !== activeView;
      const dy = isTopHero ? (slot * 26) : (-slot * 28);
      const dx = slot === 0 ? 0 : (slot % 2 === 1 ? 22 : -22);
      this.spawnFloatAt(pos.x + dx, pos.y + dy, text, cls, slot * 150);
    };
    let lastPlayedCard = null;
    let lastSummonedMinion = null;
    let lastHitPos = null;
    let extraBeams = 0;

    for (let ei = 0; ei < evs.length; ei++) {
      const ev = evs[ei];
      if (ev.type === 'summon' && ev.minion) {
        lastSummonedMinion = { side: ev.side, uid: ev.minion.uid, id: ev.minion.id };
      }
      if (ev.type === 'play_card' && ev.card) {
        // Resolve the actual summoned board minion UID (emitted right after play_card) so Battlecry beams fire from the minion on board instead of falling back to Hero!
        let summonedUid = null;
        if (ev.card.type === 'minion') {
          for (let j = ei + 1; j < evs.length; j++) {
            const nxt = evs[j];
            if (nxt.type === 'play_card') break;
            if (nxt.type === 'summon' && nxt.side === ev.side && nxt.minion && nxt.minion.id === ev.card.id) {
              summonedUid = nxt.minion.uid;
              break;
            }
            if (nxt.type === 'magnetic_fuse' && nxt.side === ev.side && nxt.uid) {
              summonedUid = nxt.uid;
              break;
            }
          }
        }
        lastPlayedCard = { side: ev.side, card: ev.card, summonedUid };
        const isHiddenSecret = !!(ev.isSecret || ev.card.def?.effect?.type === 'secret' || ev.card.def?.isSecret)
          && (ev.hideSecret || ev.side !== activeView);
        if (isHiddenSecret) {
          this.audio.play('secret');
          this.showHiddenSecretSplash(ev.side, ev.card.cost ?? ev.card.baseCost ?? 2);
        } else {
          this.showPlayedCardSplash(ev.side, ev.card);
          if (ev.card.rarity === 'mythic' || ev.card.def?.isTitan || (ev.card.rarity === 'legendary' && ev.card.cost >= 5)) {
            this.showCinematicCutin(ev.card, ev.card.rarity === 'mythic' ? '❖ MYTHIC AWAKENS ❖' : ev.card.def?.isTitan ? '⚜️ TITAN AWAKENS' : '✦ LEGENDARY');
          }
        }
        if ((ev.card.type === 'spell' || ev.card.type === 'minion') && ev.target) {
          this.playSpellProjectile(ev.side, ev.card, ev.target, summonedUid);
          beamedTargets.add(`${ev.target.kind}:${ev.target.side}:${ev.target.uid || ''}`);
          const tp = this.findTargetCenter(ev.target.kind, ev.target.side, ev.target.uid, true);
          lastHitPos = tp;
          this.vfx.burst('fireball', tp.x, tp.y, 24);
        }
      } else if (ev.type === 'hero_power' && ev.hp) {
        this.showHeroPowerVisual(ev.side, ev.hp, ev.target);
        if (ev.target) beamedTargets.add(`${ev.target.kind}:${ev.target.side}:${ev.target.uid || ''}`);
      } else if (ev.type === 'titan_ability') {
        this.audio.play('titan_ability');
        const pos = this.findTargetCenter('minion', ev.side, ev.uid, true);
        this.vfx.beam('titan_beam', pos.x, pos.y);
        this.vfx.shake(table, true);
      } else if (ev.type === 'magnetic_fuse') {
        this.audio.play('magnetic_fuse');
        const pos = this.findTargetCenter('minion', ev.side, ev.uid);
        this.vfx.burst('magnetic', pos.x, pos.y, 32);
      } else if (ev.type === 'forge_card') {
        this.audio.play('forge_hammer');
        this.vfx.burst('forge', window.innerWidth / 2, window.innerHeight * 0.78, 34);
        this.spawnFloatAt(window.innerWidth / 2, window.innerHeight * 0.72, `⚒️ 제련 완료! [${ev.card?.name || '강화'}]`, 'buff');
      } else if (ev.type === 'outcast_trigger') {
        this.audio.play('outcast_proc');
        this.vfx.burst('outcast', window.innerWidth / 2, window.innerHeight * 0.72, 22);
      } else if (ev.type === 'excavate') {
        this.audio.play('excavate');
        const pos = this.findTargetCenter('hero', ev.side);
        this.vfx.burst('forge', pos.x, pos.y, 26);
        this.spawnFloatAt(pos.x, pos.y - 24, `⛏️ 발굴 ${ev.tier || 1}단계! [${ev.card?.name || '보물'}]`, 'buff');
      } else if (ev.type === 'miniaturize') {
        this.audio.play('miniaturize');
        const pos = this.findTargetCenter('hero', ev.side);
        this.vfx.burst('heal', pos.x, pos.y - 20, 18);
        this.spawnFloatAt(pos.x, pos.y - 16, `🧩 미니미! [${ev.card?.name || '미니'}]`, 'buff');
      } else if (ev.type === 'finale_trigger') {
        this.audio.play('finale');
        const pos = this.findTargetCenter('hero', ev.side);
        this.vfx.burst('crit', pos.x, pos.y - 30, 26);
        this.spawnFloatAt(window.innerWidth / 2, window.innerHeight * 0.56, `🎵 피날레 발동! [${ev.cardName || ''}]`, 'crit-banner');
      } else if (ev.type === 'trade_card') {
        const pos = this.findTargetCenter('hero', ev.side);
        spawnStackedFloat('hero', ev.side, null, pos, '🔄 1코 교환! (-1 마나)', 'buff');
      } else if (ev.type === 'secret_cast') {
        this.audio.play('secret');
        const pos = this.findTargetCenter('hero', ev.side);
        this.vfx.burst('outcast', pos.x, pos.y, 18);
        spawnStackedFloat('hero', ev.side, null, pos, '❓ 비밀 시전!', 'shield');
      } else if (ev.type === 'secret_trigger') {
        this.audio.play('secret');
        const pos = this.findTargetCenter('hero', ev.side);
        this.vfx.burst('outcast', pos.x, pos.y, 24);
        this.spawnFloatAt(pos.x, pos.y + 18, `❓ 비밀 발동! [${ev.secretName || ev.secretId || ''}]`, 'shield');
        this.showTurnBanner('❓ 비밀 발동!', `[${ev.secretName || ev.secretId || ''}]`);
      } else if (ev.type === 'starship_launch') {
        this.audio.play('starship_launch');
        const pos = this.findTargetCenter('minion', ev.side, ev.minion?.uid);
        this.vfx.beam('starship', pos.x, pos.y);
        this.vfx.shake(table, true);
        if (ev.minion) {
          this.showCinematicCutin({ id: ev.minion.id || 'tok_starship_hull', name: `${ev.minion.name || '성계 우주선'} (${ev.minion.atk}/${ev.minion.hp})`, art: ev.minion.art || './assets/art/hs_exodar.jpg' }, `🚀 STARSHIP LAUNCH (${ev.pieceCount || 1}부품 합체!)`);
        }
        this.spawnFloatAt(pos.x, pos.y - 24, `🚀 우주선 발사! (${ev.minion?.atk || 1}/${ev.minion?.hp || 1})`, 'buff');
      } else if (ev.type === 'starship_add') {
        const pos = this.findTargetCenter('hero', ev.side);
        this.vfx.burst('starship', pos.x, pos.y - 16, 16);
        this.spawnFloatAt(pos.x, pos.y - 24, `🚀 부품 +[${ev.pieceName || '부품'}] (${ev.totalAtk}/${ev.totalHp})`, 'buff');
      } else if (ev.type === 'infuse_complete') {
        this.audio.play('infuse_complete');
        const hx = window.innerWidth / 2;
        const hy = ev.side === 'player' ? window.innerHeight * 0.78 : window.innerHeight * 0.16;
        this.vfx.burst('infuse', hx, hy, 32);
        this.spawnFloatAt(hx, hy - 28, `✨ 주입 완료! [${ev.card?.name || '강화'}]`, 'crit-banner');
      } else if (ev.type === 'overkill') {
        this.audio.play('overkill_boom');
        const oppSide = ev.side === 'player' ? 'enemy' : 'player';
        const pos = lastHitPos || this.findTargetCenter('hero', oppSide);
        this.vfx.burst('overkill', pos.x, pos.y, 34);
        this.vfx.shake(table, false);
        this.spawnFloatAt(pos.x, pos.y - 28, `💥⚔️ 압살! [${ev.sourceName || ''}] (+${ev.excess || 1} 초과)`, 'crit-banner');
      } else if (ev.type === 'attack' && ev.target) {
        this.playAttackClash(ev.attackerSide, ev.attackerRef, ev.target);
        beamedTargets.add(`${ev.target.kind}:${ev.target.side}:${ev.target.uid || ''}`);
        lastHitPos = this.findTargetCenter(ev.target.kind, ev.target.side, ev.target.uid, true);
      } else if (ev.type === 'damage') {
        const pos = this.findTargetCenter(ev.targetKind, ev.side, ev.uid, true);
        lastHitPos = pos;
        const tKey = `${ev.targetKind}:${ev.side}:${ev.uid || ''}`;
        if (ev.targetKind === 'minion' && ev.uid) {
          this.pulseMinionClass(ev.uid, 'card-hit-flash', 340);
        }
        // Fire direct card-targeted beam for AoE / Battlecry / EoT / Random damage events not already beamed!
        if (!beamedTargets.has(tKey) && ev.label !== '🩸 출혈' && extraBeams < 8) {
          const srcSide = (lastPlayedCard && lastPlayedCard.side !== ev.side)
            ? lastPlayedCard.side
            : this.engine.otherSide(ev.side);
          let srcPos = null;
          if (lastPlayedCard && lastPlayedCard.side === srcSide) {
            if (lastPlayedCard.card.type === 'minion') {
              const mUid = lastPlayedCard.summonedUid || (lastSummonedMinion?.side === srcSide ? lastSummonedMinion.uid : lastPlayedCard.card.uid);
              srcPos = this.findTargetCenter('minion', srcSide, mUid, true);
            } else if (this._prePos?.has(`hand:${lastPlayedCard.card.uid}`)) {
              srcPos = this._prePos.get(`hand:${lastPlayedCard.card.uid}`);
            }
          }
          if (!srcPos) srcPos = this.findTargetCenter('hero', srcSide);
          const isVoid = ev.label === '공허 흡수' || ev.label === '공허 관통';
          const col = isVoid ? '#b84dff' : ev.crit ? '#ff4055' : '#ff7b3b';
          const core = isVoid ? '#f5ddff' : '#fff4d6';
          this.spawnProjectileLine(srcPos, pos, col, core, 420, false, extraBeams * 35);
          extraBeams++;
        }
        const fullBlocked = ev.targetKind === 'hero' && (ev.absorbed || 0) > 0 && (ev.hpDmg || 0) === 0;
        const partialBlocked = ev.targetKind === 'hero' && (ev.absorbed || 0) > 0 && (ev.hpDmg || 0) > 0;
        const cls = fullBlocked ? 'armor'
          : ev.crit ? 'crit-dmg'
          : ev.label === '🩸 출혈' ? 'bleed-dmg'
          : (ev.label === '공허 흡수' || ev.label === '공허 관통' ? 'void-dmg' : 'dmg');
        const txt = fullBlocked
          ? `${ev.label ? `${ev.label} ` : ''}🛡 -${ev.absorbed} (방어)`
          : partialBlocked
            ? `${ev.label ? `${ev.label} ` : ''}🛡-${ev.absorbed} · -${ev.hpDmg}`
            : (ev.label ? `${ev.label} -${ev.amount}` : `-${ev.amount}`);
        spawnStackedFloat(ev.targetKind, ev.side, ev.uid, pos, txt, cls);
        this.vfx.burst(fullBlocked ? 'shield_pop' : ev.crit ? 'crit' : ev.label === '🩸 출혈' ? 'hemorrhage' : 'hit', pos.x, pos.y, ev.crit ? 34 : 18);
        if ((ev.amount >= 4 || ev.crit) && table) {
          this.vfx.shake(table, ev.amount >= 6 || ev.crit);
        }
      } else if (ev.type === 'bleed_apply') {
        const pos = this.findTargetCenter(ev.targetKind, ev.side, ev.uid, true);
        spawnStackedFloat(ev.targetKind, ev.side, ev.uid, { x: pos.x, y: pos.y - 22 }, `🩸 출혈 -${ev.bleedDmg}/T`, 'bleed-apply');
        this.vfx.burst('hemorrhage', pos.x, pos.y, 16);
      } else if (ev.type === 'crit_cast') {
        this.audio.play('crit');
        this.vfx.burst('crit', window.innerWidth / 2, window.innerHeight * 0.46, 38);
        this.vfx.shake(table, true);
        this.spawnFloatAt(window.innerWidth / 2, window.innerHeight * 0.44, `💥 CRITICAL! ×1.5 (${ev.cardName})`, 'crit-banner');
        if (ev.side === 'player' && Math.random() < 0.35) {
          const clsId = this.engine.players.enemy?.classId;
          this.showEmoteBubble('enemy', (BOSS_BANTER[clsId] || BOSS_BANTER.default).crit);
        }
      } else if (ev.type === 'hemorrhage') {
        this.showHemorrhageEffect(ev);
        const pos = this.findTargetCenter(ev.targetKind, ev.side, ev.uid, true);
        this.vfx.burst('hemorrhage', pos.x, pos.y, 44);
        if (ev.side === 'enemy') {
          const clsId = this.engine.players.enemy?.classId;
          this.showEmoteBubble('enemy', (BOSS_BANTER[clsId] || BOSS_BANTER.default).hemo);
        }
      } else if (ev.type === 'hero_transform') {
        this.showHeroTransformCutscene(ev);
        this.vfx.beam('titan_beam', window.innerWidth / 2, window.innerHeight * 0.52);
      } else if (ev.type === 'void_entity_strike') {
        this.showVoidEntityStrike(ev);
        this.vfx.burst('void', window.innerWidth / 2, window.innerHeight * 0.48, 48);
      } else if (ev.type === 'heal') {
        this.audio.play('heal');
        const pos = this.findTargetCenter(ev.targetKind, ev.side, ev.uid, true);
        spawnStackedFloat(ev.targetKind, ev.side, ev.uid, pos, ev.reducedByBleed ? `💚 +${ev.amount} (🩸치유½)` : `💚 +${ev.amount}`, 'heal');
        this.vfx.burst('heal', pos.x, pos.y, 16);
      } else if (ev.type === 'armor') {
        this.audio.play('armor');
        const pos = this.findTargetCenter('hero', ev.side);
        spawnStackedFloat('hero', ev.side, null, pos, `🛡 방어도 +${ev.amount}`, 'armor');
        this.vfx.burst('shield_pop', pos.x, pos.y, 14);
      } else if (ev.type === 'shield_pop') {
        this.audio.play('shield_pop');
        const pos = this.findTargetCenter('minion', ev.side, ev.uid, true);
        spawnStackedFloat('minion', ev.side, ev.uid, pos, '보호막 파괴!', 'shield');
        this.vfx.burst('shield_pop', pos.x, pos.y, 24);
      } else if (ev.type === 'buff') {
        const pos = this.findTargetCenter('minion', ev.side, ev.uid);
        spawnStackedFloat('minion', ev.side, ev.uid, pos, ev.text, 'buff');
      } else if (ev.type === 'board_full_summon') {
        if (ev.side === this.getActiveViewSide()) {
          const pos = this.findTargetCenter('hero', ev.side);
          this.spawnFloatAt(pos.x, pos.y - 46, `⚠️ 전장 가득! [${ev.name}] 소환 불가`, 'shield');
          this.showBoardToast(`⚠️ 전장이 가득 차서 (7/7) [${ev.name}]이(가) 소환되지 않았습니다!`, 'warn');
        }
      } else if (ev.type === 'banner') {
        this.showTurnBanner(ev.text, ev.subtext);
      }
    }
    } finally {
      this._lockPrePos = false;
    }
  }

  showCinematicCutin(card, badgeText = '✦ LEGENDARY') {
    const old = document.querySelector('.hs-cinematic-cutin');
    if (old) old.remove();
    const art = customArt.resolveCardArt(card.id, card.art);
    const el = document.createElement('div');
    el.className = 'hs-cinematic-cutin';
    el.innerHTML = `
      <div class="hcc-bg"></div>
      <img src="${art}" alt="${card.name}">
      <div class="hcc-txt">
        <span class="hcc-badge">${badgeText}</span>
        <strong>${card.name}</strong>
      </div>
    `;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add('out'), 950);
    setTimeout(() => el.remove(), 1300);
  }

  showVoidEntityStrike(ev) {
    this.audio.play('legendary');
    const table = this.root.querySelector('#hs-tabletop');
    if (table) {
      table.classList.remove('shake');
      void table.offsetWidth;
      table.classList.add('shake');
    }

    const bf = this.root.querySelector('#hs-battlefield');
    const bfRect = bf ? bf.getBoundingClientRect() : null;
    const cx = bfRect ? bfRect.left + bfRect.width / 2 : window.innerWidth / 2;
    const cy = bfRect ? bfRect.top + bfRect.height / 2 : window.innerHeight * 0.48;

    const tgtPos = this.findTargetCenter(ev.target.kind, ev.target.side, ev.target.uid, true);

    const artSrc = customArt.resolveCardArt('tok_void_entity', './assets/art/void_entity.jpg');
    const stage = document.createElement('div');
    stage.className = 'hs-void-strike-stage';
    stage.innerHTML = `
      <svg class="void-beam-svg" viewBox="0 0 ${window.innerWidth} ${window.innerHeight}" preserveAspectRatio="none">
        <defs>
          <filter id="voidGlow"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <line class="void-beam-outer" x1="${cx}" y1="${cy}" x2="${tgtPos.x}" y2="${tgtPos.y}" filter="url(#voidGlow)" />
        <line class="void-beam-core" x1="${cx}" y1="${cy}" x2="${tgtPos.x}" y2="${tgtPos.y}" />
        <circle class="void-impact-ring" cx="${tgtPos.x}" cy="${tgtPos.y}" r="42" />
        <circle class="void-impact-core" cx="${tgtPos.x}" cy="${tgtPos.y}" r="18" />
      </svg>
      <div class="void-entity-manifest" style="left:${cx}px; top:${cy}px;">
        <div class="vem-vortex"></div>
        <div class="vem-portrait">
          <img src="${artSrc}" alt="공허의 생물">
          <span class="vem-atk">⚡ ${ev.dmg}</span>
          <span class="vem-hp">1</span>
        </div>
        <div class="vem-caption">
          <strong>🌌 공허의 생물 현현!</strong>
          <span>무작위 (1/${ev.poolSize}) → <b>${ev.targetName}</b>에게 도발·방어 관통 <em>-${ev.dmg}</em>!!</span>
        </div>
      </div>
    `;
    document.body.appendChild(stage);
    setTimeout(() => stage.classList.add('fade-out'), 1850);
    setTimeout(() => stage.remove(), 2300);
  }

  showHemorrhageEffect(ev) {
    this.audio.play(ev.executed ? 'hemorrhage_kill' : 'hemorrhage');
    const table = this.root.querySelector('#hs-tabletop');
    if (table) {
      table.classList.remove('shake');
      void table.offsetWidth;
      table.classList.add('shake');
    }

    const pos = this.findTargetCenter(ev.targetKind, ev.side, ev.uid, true);

    const stage = document.createElement('div');
    stage.className = `hs-hemo-stage ${ev.executed ? 'is-exec' : ''}`;
    const x = pos.x, y = pos.y;
    stage.innerHTML = `
      <svg class="hemo-slash-svg" viewBox="0 0 ${window.innerWidth} ${window.innerHeight}" preserveAspectRatio="none">
        <defs>
          <filter id="hemoGlow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <line class="hemo-slash s1" x1="${x - 135}" y1="${y - 95}" x2="${x + 135}" y2="${y + 95}" filter="url(#hemoGlow)" />
        <line class="hemo-slash s2" x1="${x + 135}" y1="${y - 95}" x2="${x - 135}" y2="${y + 95}" filter="url(#hemoGlow)" />
        <line class="hemo-slash-core s1" x1="${x - 130}" y1="${y - 90}" x2="${x + 130}" y2="${y + 90}" />
        <line class="hemo-slash-core s2" x1="${x + 130}" y1="${y - 90}" x2="${x - 130}" y2="${y + 90}" />
        <circle class="hemo-burst-ring" cx="${x}" cy="${y}" r="48" />
        <circle class="hemo-burst-ring r2" cx="${x}" cy="${y}" r="76" />
      </svg>
      <div class="hemo-banner ${ev.executed ? 'exec' : ''}" style="left:${window.innerWidth / 2}px; top:${window.innerHeight * 0.42}px;">
        <div class="hb-title">${ev.executed ? '🩸☠ 대출혈 — 즉사!!' : '🩸💥 대출혈!! (HEMORRHAGE)'}</div>
        <div class="hb-sub">${ev.executed
          ? `<b>${ev.targetName}</b> 과다출혈 즉사 발동!! (10% 확률 적중!)`
          : `<b>${ev.targetName}</b> 치명 출혈 심화! (턴당 -${ev.bleedDmg} · 치유 50% 감소)`}</div>
      </div>
    `;
    document.body.appendChild(stage);
    const hold = ev.executed ? 1850 : 1250;
    setTimeout(() => stage.classList.add('fade-out'), hold);
    setTimeout(() => stage.remove(), hold + 420);
  }

  pulseMinionClass(uid, cls, durationMs = 340) {
    if (!uid || !this.root) return;
    const el = this.root.querySelector(`.hs-minion[data-minion-uid="${uid}"]`);
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), durationMs);
  }

  findTargetCenter(kind, side, uid, preferPre = false) {
    if (kind === 'minion' && uid) {
      if (preferPre && this._prePos?.has(`minion:${uid}`)) {
        return this._prePos.get(`minion:${uid}`);
      }
      const el = this.root.querySelector(`.hs-minion[data-minion-uid="${uid}"]`);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }
      if (this._prePos?.has(`minion:${uid}`)) {
        return this._prePos.get(`minion:${uid}`);
      }
      // Fallback for minion: battlefield row center, NEVER the hero portrait!
      const row = this.root.querySelector(`#hs-board-${side}`);
      if (row) {
        const rr = row.getBoundingClientRect();
        if (rr.width > 0 && rr.height > 0) return { x: rr.left + rr.width / 2, y: rr.top + rr.height / 2 };
      }
      if (this._prePos?.has(`board:${side}`)) return this._prePos.get(`board:${side}`);
      return { x: window.innerWidth / 2, y: side === 'enemy' ? window.innerHeight * 0.37 : window.innerHeight * 0.57 };
    }
    if (kind === 'hero') {
      const el = this.root.querySelector(`.hs-hero-portrait[data-hero-side="${side}"]`);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }
      if (this._prePos?.has(`hero:${side}`)) return this._prePos.get(`hero:${side}`);
    }
    return { x: window.innerWidth / 2, y: side === 'enemy' ? window.innerHeight * 0.16 : window.innerHeight * 0.80 };
  }

  spawnFloatAt(x, y, text, cls, delayMs = 0) {
    const run = () => {
      const layer = this.root.querySelector('#hs-fx-layer');
      if (!layer) return;
      const el = document.createElement('div');
      el.className = `hs-float ${cls}`;
      const clampedX = Math.max(70, Math.min(window.innerWidth - 70, x));
      const clampedY = Math.max(44, Math.min(window.innerHeight - 44, y));
      el.style.left = `${clampedX}px`;
      el.style.top = `${clampedY}px`;
      el.textContent = text;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 1350);
    };
    if (delayMs > 0) setTimeout(run, delayMs);
    else run();
  }

  showTurnBanner(title, sub = '') {
    const el = this.root.querySelector('#hs-turn-banner');
    if (!el) return;
    el.innerHTML = `<div class="tb-main">${title}</div>${sub ? `<div class="tb-sub">${sub}</div>` : ''}`;
    el.classList.remove('hidden');
    clearTimeout(this._tbTimer);
    this._tbTimer = setTimeout(() => el.classList.add('hidden'), 1350);
  }

  drawTargetingArrow() {
    const svg = this.root.querySelector('#hs-arrow-svg');
    if (!svg || !this.targeting) return;
    const x1 = this.targeting.originX, y1 = this.targeting.originY;
    const x2 = this.pointerPos.x, y2 = this.pointerPos.y;
    const cx = (x1 + x2) / 2;
    const cy = Math.min(y1, y2) - 80;
    const col = this.targeting.mode === 'spell' ? '#4de0ff' : '#ff4055';
    svg.innerHTML = `
      <defs>
        <marker id="hs-arrowhead" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
          <path d="M0,1 L9,5 L0,9 Z" fill="${col}" />
        </marker>
      </defs>
      <path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="12 8" stroke-linecap="round" marker-end="url(#hs-arrowhead)" />
      <circle cx="${x2}" cy="${y2}" r="18" fill="none" stroke="${col}" stroke-width="3" opacity="0.85" />
    `;
  }

  clearArrow() {
    const svg = this.root.querySelector('#hs-arrow-svg');
    if (svg) svg.innerHTML = '';
  }

  // ==================== v4.0 COMBAT JUICE: CARD SPLASH, PROJECTILES, HOVER ZOOM & EMOTES ====================
  showPlayedCardSplash(side, card) {
    document.querySelectorAll('.hs-played-splash').forEach(el => el.remove());
    const wrap = document.createElement('div');
    wrap.className = `hs-played-splash from-${side}`;
    wrap.innerHTML = `
      <div class="hps-tag">${side === 'enemy' ? '상대 카드 발동!' : '카드 발동!'}</div>
      ${renderFullCardHTML(card, { playable: false, descHTML: this.engine.getDynamicCardDesc(card, side) })}
    `;
    document.body.appendChild(wrap);
    setTimeout(() => wrap.classList.add('fade-out'), 1050);
    setTimeout(() => wrap.remove(), 1450);
  }

  showHiddenSecretSplash(side, cost) {
    document.querySelectorAll('.hs-played-splash').forEach(el => el.remove());
    const wrap = document.createElement('div');
    wrap.className = `hs-played-splash from-${side}`;
    wrap.innerHTML = `
      <div class="hps-tag">${side === 'enemy' ? '❓ 상대 비밀 시전!' : '❓ 비밀 시전!'}</div>
      <div class="hs-hidden-secret-card">
        <div class="hsc-cost">${cost}</div>
        <div class="hsc-orb">?</div>
        <div class="hsc-title">비밀 (비공개)</div>
        <div class="hsc-desc">조건 충족 시 발동하며 정체가 공개됩니다!</div>
      </div>
    `;
    document.body.appendChild(wrap);
    setTimeout(() => wrap.classList.add('fade-out'), 1050);
    setTimeout(() => wrap.remove(), 1450);
  }

  playAttackClash(attackerSide, attackerRef, target) {
    const src = attackerRef.kind === 'hero'
      ? this.findTargetCenter('hero', attackerSide)
      : this.findTargetCenter('minion', attackerSide, attackerRef.uid, true);
    const dst = this.findTargetCenter(target.kind, target.side, target.uid, true);
    if (attackerRef.kind === 'minion' && attackerRef.uid) {
      this.pulseMinionClass(attackerRef.uid, 'card-atk-lunge', 320);
    }
    if (target.kind === 'minion' && target.uid) {
      this.pulseMinionClass(target.uid, 'card-hit-flash', 360);
    }
    this.spawnProjectileLine(src, dst, '#ffae38', '#fff4cc', 440, true);
  }

  playSpellProjectile(side, card, target, summonedUid = null) {
    let src = null;
    if (card.type === 'minion') {
      const mUid = summonedUid || card.uid;
      src = this.findTargetCenter('minion', side, mUid, true);
    } else if (this._prePos?.has(`hand:${card.uid}`)) {
      src = this._prePos.get(`hand:${card.uid}`);
    }
    if (!src) src = this.findTargetCenter('hero', side);
    const dst = this.findTargetCenter(target.kind, target.side, target.uid, true);
    if (target.kind === 'minion' && target.uid) {
      this.pulseMinionClass(target.uid, 'card-hit-flash', 380);
    }
    const nm = (card.name || '') + (card.id || '');
    let col = '#4de0ff', core = '#e8fbff';
    if (card.def?.bleed > 0 || nm.includes('절개') || nm.includes('기습')) { col = '#e62244'; core = '#ffe2e8'; }
    else if (nm.includes('화염') || nm.includes('불') || nm.includes('fire') || nm.includes('pyro')) { col = '#ff6a22'; core = '#fff0b8'; }
    else if (nm.includes('공허') || nm.includes('황천') || nm.includes('void')) { col = '#b84dff'; core = '#f5ddff'; }
    else if (nm.includes('신성') || nm.includes('축복') || nm.includes('holy')) { col = '#ffd85e'; core = '#fffbe0'; }
    this.spawnProjectileLine(src, dst, col, core, 520, false);
  }

  spawnProjectileLine(src, dst, outerCol, coreCol, durationMs = 460, isSlash = false, delayMs = 0) {
    const launch = () => {
      const len = Math.max(40, Math.round(Math.hypot(dst.x - src.x, dst.y - src.y)));
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'hs-proj-svg');
      svg.setAttribute('viewBox', `0 0 ${window.innerWidth} ${window.innerHeight}`);
      svg.style.setProperty('--proj-len', String(len));
      svg.innerHTML = `
        <line class="proj-outer" x1="${src.x}" y1="${src.y}" x2="${dst.x}" y2="${dst.y}" stroke="${outerCol}" stroke-width="${isSlash ? 10 : 14}" stroke-linecap="round" />
        <line class="proj-core" x1="${src.x}" y1="${src.y}" x2="${dst.x}" y2="${dst.y}" stroke="${coreCol}" stroke-width="${isSlash ? 4 : 5}" stroke-linecap="round" />
        <circle class="proj-impact" cx="${dst.x}" cy="${dst.y}" r="${isSlash ? 28 : 34}" stroke="${outerCol}" fill="none" stroke-width="4" />
      `;
      document.body.appendChild(svg);
      setTimeout(() => svg.remove(), durationMs);
    };
    if (delayMs > 0) setTimeout(launch, delayMs);
    else launch();
  }

  showHeroTransformCutscene(ev) {
    this.audio.play('hero_transform');
    const table = this.root.querySelector('#hs-tabletop');
    if (table) {
      table.classList.remove('shake');
      void table.offsetWidth;
      table.classList.add('shake');
    }
    const c = ev.card;
    if (!c) return;
    const artSrc = customArt.resolveCardArt(c.id, c.art);
    const stage = document.createElement('div');
    stage.className = 'hs-hero-tf-stage';
    stage.innerHTML = `
      <div class="htf-card">
        <div class="htf-ring"></div>
        <img src="${artSrc}" alt="${c.name}">
        <div class="htf-caption">
          <span class="htf-kicker">👑 LEGENDARY HERO AWAKENING</span>
          <strong>${c.name}</strong>
          <small>방어도 +${ev.armorGain} · 강화 영웅 능력 [${c.def?.heroPower?.name || ''}] 개방!</small>
        </div>
      </div>
    `;
    document.body.appendChild(stage);
    setTimeout(() => stage.classList.add('fade-out'), 1550);
    setTimeout(() => stage.remove(), 1980);
  }

  showEmoteBubble(side, text) {
    this.audio.play('emote');
    document.querySelectorAll(`.hs-emote-bubble.side-${side}`).forEach(el => el.remove());
    const pos = this.findTargetCenter('hero', side);
    const b = document.createElement('div');
    b.className = `hs-emote-bubble side-${side}`;
    b.style.left = `${Math.min(window.innerWidth - 170, Math.max(150, pos.x + (side === 'enemy' ? 120 : 120)))}px`;
    b.style.top = `${pos.y + (side === 'enemy' ? 12 : -26)}px`;
    b.textContent = text;
    document.body.appendChild(b);
    setTimeout(() => b.classList.add('fade-out'), 2100);
    setTimeout(() => b.remove(), 2550);
  }

  bindHoverInspector() {
    this.hideHoverInspector();
    clearTimeout(this._longPressTimer);
    this._longPressTimer = null;
    this._longPressStart = null;
    this._longPressTriggered = false;

    const bindLongPress = (el, getModel) => {
      el.addEventListener('pointerdown', (ev) => {
        if (ev.button && ev.button !== 0) return;
        if (ev.target.closest('.hs-trade-btn, .hs-forge-btn')) return;
        clearTimeout(this._longPressTimer);
        this._longPressTriggered = false;
        this._longPressStart = { x: ev.clientX, y: ev.clientY, el };
        this._longPressTimer = setTimeout(() => {
          this._longPressTimer = null;
          this._longPressStart = null;
          this._longPressTriggered = true;
          this.dragState = null;
          this.clearArrow();
          if (this.targeting) {
            this.targeting = null;
          }
          this._suppressClickUntil = Date.now() + 350;
          const model = getModel();
          if (model) {
            this.showHoverInspector(el, model.card, model.keywords, model.extraNote, model.descHTML ?? null);
          }
        }, 380);
      });
    };

    const bindTarget = (el, getModel, enableMouseHover = true) => {
      if (enableMouseHover) {
        el.addEventListener('mouseenter', () => {
          clearTimeout(this._hoverTimer);
          this._hoverTimer = setTimeout(() => {
            if (this.targeting) return;
            const model = getModel();
            if (model) this.showHoverInspector(el, model.card, model.keywords, model.extraNote, model.descHTML ?? null, false, model.extraHTML || '');
          }, 160);
        });
        el.addEventListener('mouseleave', () => this.hideHoverInspector());
      }
      el.addEventListener('pointerdown', () => this.hideHoverInspector());
      bindLongPress(el, getModel);
    };

    const getMinionModel = (el) => {
      const side = el.dataset.side;
      const uid = el.dataset.minionUid;
      const m = this.engine.players[side]?.board.find(x => x.uid === uid);
      if (!m) return null;
      const def = m.def || CARDS[m.id] || m;
      const card = {
        id: m.id, name: m.name, classId: def.classId || 'neutral', type: m.isLocation ? 'location' : 'minion',
        rarity: m.rarity || def.rarity || 'common', cost: m.cost ?? def.cost ?? 1, baseCost: def.cost ?? m.cost ?? 1,
        atk: m.atk, hp: m.hp, dur: m.dur, art: m.art, desc: def.desc || '', keywords: def.keywords || [], bleed: m.bleed || 0,
        isMini: !!m.isMini, excavate: !!def.excavate, miniaturize: !!def.miniaturize, finale: def.finale || null,
        starshipPiece: !!def.starshipPiece, isStarship: !!m.isStarship, overkill: m.overkill || def.overkill || null, def
      };
      const kws = [];
      if (m.isLocation) kws.push('location');
      if (m.isTitan) kws.push('titan');
      if (m.taunt) kws.push('taunt');
      if (m.divineShield) kws.push('divineShield');
      if (m.charge) kws.push('charge');
      if (m.rush) kws.push('rush');
      if (m.windfury) kws.push('windfury');
      if (m.lifesteal) kws.push('lifesteal');
      if (m.poisonous) kws.push('poisonous');
      if (m.stealth) kws.push('stealth');
      if (m.reflect) kws.push('reflect');
      if (m.reborn) kws.push('reborn');
      if (m.spellburst) kws.push('spellburst');
      if (m.frenzy && !m.frenzyUsed) kws.push('frenzy');
      if ((m.dormantTurns || 0) > 0) kws.push('dormant');
      if (def.colossalTokens?.length) kws.push('colossal');
      if (def.tradeable) kws.push('tradeable');
      if (def.excavate || def.battlecry?.type === 'excavate') kws.push('excavate');
      if (def.miniaturize) kws.push('miniaturize');
      if (def.finale) kws.push('finale');
      if (m.isMini) kws.push('isMini');
      if ((def.starshipPiece && !m.silenced) || m.isStarship) kws.push('starship');
      if (def.infuse) kws.push('infuse');
      if ((def.overkill || m.overkill) && !m.silenced) kws.push('overkill');
      if (m.critical) kws.push('critical');
      if (m.bleed > 0 || (m.bleedTurns > 0 && m.bleedDmg > 0)) kws.push('bleed');
      if (m.deathrattle) kws.push('deathrattle');
      if (m.spellDamage > 0) kws.push('spellDamage');
      if (m.frozen) kws.push('frozen');
      const isJadeRelated = m.id === 'tok_jade' || def.locEffect?.type === 'loc_world_tree' || def.deathrattle?.type === 'summon_jade' || (def.desc || '').includes('비취 골렘');
      if (isJadeRelated) kws.push('jade');
      const mNotes = [];
      if (m.isLocation) {
        const cdTxt = m.cooldown >= 2
          ? '방금 사용 — 다음 내 턴(1턴) 휴식 후 격턴 재사용'
          : m.cooldown === 1
            ? '휴식 중 — 다음 내 턴에 즉시 재사용 가능!'
            : '지금 클릭해서 발동 가능!';
        mNotes.push(`🏛️ 장소: 남은 내구도 ${m.dur}/${m.maxDur} (${cdTxt})`);
        const locWarn = this.getLocationSummonWarning(m, this.engine.players[side]?.board?.length || 0);
        if (locWarn && side === this.getActiveViewSide()) {
          mNotes.push(`⚠️ 전장 가득 (${this.engine.players[side].board.length}/7)! 지금 발동 시 [${locWarn}]이(가) 소환되지 않습니다!`);
        }
      }
      if (isJadeRelated) {
        const nextJade = Math.min(30, (this.engine.players[side]?.jadeCounter || 0) + 1);
        mNotes.push(`🟢 다음 비취 골렘 크기: ${nextJade}/${nextJade}`);
      }
      if (m.bleedTurns > 0 && m.bleedDmg > 0) {
        mNotes.push(`🩸 현재 출혈 상태: 턴당 -${m.bleedDmg} (${m.bleedTurns}턴 남음 · 회복 -50%)`);
      }
      if (m.isStarship) {
        mNotes.push('🚀 조립 완료된 성계 우주선! 누적 부품의 스탯과 키워드가 모두 적용되었습니다.');
      } else if (def.starshipPiece && !m.silenced) {
        const dock = this.engine.players[side]?.starship;
        const dockTxt = dock?.pieces?.length ? ` (현재 도크: ${dock.pieces.length}부품 ${dock.atk}/${dock.hp})` : '';
        mNotes.push(`🚀 우주선 부품: 파괴 시 +${m.atk}/${m.maxHp} 우주선 도크에 합류${dockTxt}`);
      }
      if ((def.overkill || m.overkill) && !m.silenced) {
        mNotes.push('💥⚔️ 압살: 내 턴 초과 피해 처치 시 보너스 발동');
      }
      const extraHTML = this.buildSpecialCardInspectorHTML(def, m);
      const note = mNotes.join(' · ');
      return { card, keywords: kws, extraNote: note, extraHTML };
    };

    const getHandCardModel = (el) => {
      const uid = el.dataset.cardUid;
      const viewSide = this.getActiveViewSide();
      const card = this.engine.players[viewSide]?.hand.find(c => c.uid === uid);
      if (!card) return null;
      const def = card.def || CARDS[card.id] || card;
      const kws = [...(card.keywords || def.keywords || [])];
      if (def.colossalTokens?.length) kws.push('colossal');
      if (def.tradeable) kws.push('tradeable');
      if (def.outcast) kws.push('outcast');
      if (def.isTitan) kws.push('titan');
      if (def.magnetic) kws.push('magnetic');
      if (def.frenzy) kws.push('frenzy');
      if (def.dormantTurns > 0) kws.push('dormant');
      if (def.forge && !card.forged) kws.push('forge');
      if (def.excavate || def.battlecry?.type === 'excavate' || def.effect?.type === 'excavate') kws.push('excavate');
      if (def.miniaturize) kws.push('miniaturize');
      if (def.finale) kws.push('finale');
      if (card.isMini || def.isMini) kws.push('isMini');
      if (def.starshipPiece || def.isStarship) kws.push('starship');
      if (def.infuse) kws.push('infuse');
      if (def.overkill) kws.push('overkill');
      if ((card.bleed || def.bleed || 0) > 0) kws.push('bleed');
      const cardSpawnsJade = def.locEffect?.type === 'loc_world_tree' || def.battlecry?.type === 'summon_jade' || def.deathrattle?.type === 'summon_jade' || ['jade_idol', 'jade_ramp', 'damage_and_jade', 'damage_and_combo_jade'].includes(def.effect?.type) || (card.desc || def.desc || '').includes('비취 골렘');
      if (cardSpawnsJade) kws.push('jade');
      const effCost = this.engine.getEffectiveCardCost(viewSide, card);
      const descHTML = this.engine.getDynamicCardDesc(card, viewSide);
      const inspCard = { ...card, cost: effCost, baseCost: card.baseCost ?? def.cost ?? card.cost };
      const notes = [];
      if (def.type === 'weapon') {
        notes.push(`⚔️ 영웅 무기 · 공격력 ${card.atk ?? def.atk} / 사용 횟수 ${card.dur ?? def.dur}회 (공격 시 1회 소모)`);
      }
      if (cardSpawnsJade) {
        const nextJade = Math.min(30, (this.engine.players[viewSide]?.jadeCounter || 0) + 1);
        notes.push(`🟢 다음 비취 골렘 크기: ${nextJade}/${nextJade}`);
      }
      const colWarn = this.getColossalBoardWarning(card, this.engine.players[viewSide]?.board?.length || 0);
      if (colWarn) {
        notes.push(`⚠️ 전장 빈칸 부족 (${this.engine.players[viewSide].board.length}/7)! 지금 소환 시 거수 파츠 ${colWarn.total}기 중 ${colWarn.skipped}기가 스킵됩니다!`);
      }
      if (def.infuse) {
        notes.push(card.infused
          ? '✨ 주입 완료! 강화된 효과로 발동합니다.'
          : `🩸 주입 진행도: ${card.infuseProgress || 0}/${def.infuse.need} (손패에서 아군 사망 시 충전)`);
      }
      if (def.starshipPiece) {
        const st = this.engine.players[viewSide]?.starship;
        notes.push(st?.pieces?.length
          ? `🚀 현재 우주선 도크: ${st.pieces.length}부품 (${st.atk}/${st.hp})`
          : '🚀 파괴 시 우주선 도크에 스탯·효과 누적');
      }
      if (def.overkill) notes.push('💥⚔️ 압살: 내 턴 초과 피해 처치 시 보너스 발동');
      if (this.engine.canTriggerFinale?.(viewSide, card)) notes.push('🎵 지금 내면 마나 0 — 피날레 즉시 발동!');
      if (def.type === 'location') kws.push('location');
      if (def.type === 'hero') kws.push('hero_card');
      if (def.isQuest) kws.push('quest');
      if (def.isSecret || def.effect?.type === 'secret') kws.push('secret');
      if (def.cataclysm) kws.push('cataclysm');
      if (def.rarity === 'mythic') kws.push('mythic');
      if (def.elementalChain) kws.push('elementalChain');
      if (def.deathrattle) kws.push('deathrattle');
      if (def.spellDamage > 0) kws.push('spellDamage');
      if (card.isMini || def.isMini) notes.push('🧩 미니미 복사본 (1마나 1/1)');
      const extraHTML = this.buildSpecialCardInspectorHTML(def, card);
      return { card: inspCard, keywords: kws, extraNote: notes.join(' · '), descHTML, extraHTML };
    };

    this.root.querySelectorAll('.hs-minion').forEach(el => {
      bindTarget(el, () => getMinionModel(el), true);
    });

    this.root.querySelectorAll('#hs-player-hand .hs-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        clearTimeout(this._hoverTimer);
        this._hoverTimer = setTimeout(() => {
          if (this.targeting || this.dragState) return;
          const model = getHandCardModel(el);
          if (model) {
            this.showHoverInspector(el, model.card, model.keywords, model.extraNote, model.descHTML ?? null, true, model.extraHTML || '');
          }
        }, 260);
      });
      el.addEventListener('mouseleave', () => this.hideHoverInspector());
      bindTarget(el, () => getHandCardModel(el), false);
    });

    this.root.querySelectorAll('.hs-hero-power[data-hp-side]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        clearTimeout(this._hoverTimer);
        this._hoverTimer = setTimeout(() => {
          if (this.targeting) return;
          const side = el.dataset.hpSide;
          const p = this.engine.players[side];
          const hp = this.engine.getHeroPower(side);
          if (!p || !hp) return;
          const pwr = p.perks?.heroPowerPower || 1;
          const ef = hp.effect || {};
          const bypassesTaunt = ef.type === 'boss_reap' || ef.type === 'enemy_hero_dmg' || ef.type === 'damage' || ef.type === 'dk_icy_touch' || ef.type === 'dk_siphon_life';
          let scaledNote = '';
          if (ef.type === 'boss_reap') {
            const dmg = 1 + pwr;
            const skBase = 2 + Math.max(0, pwr - 1);
            const bAtk = p.perks?.minionBuffAtk || 0;
            const bHp = p.perks?.minionBuffHp || 0;
            const skAtk = skBase + bAtk;
            const skHp = skBase + bHp;
            const perkNote = (bAtk > 0 || bHp > 0) ? ` (소환 +${bAtk}/+${bHp} 포함)` : '';
            scaledNote = `⚡ 현재 위력 Lv.${pwr}: 적 영웅 직접 -${dmg} (도발 무시) + ${skAtk}/${skHp}${perkNote} 해골 소환`;
          } else if (bypassesTaunt) {
            scaledNote = `⚡ 영웅 능력 피해는 도발을 무시하고 직접 적용됩니다${pwr > 1 ? ` (강화 Lv.${pwr})` : ''}`;
          } else if (pwr > 1) {
            scaledNote = `✨ 강화 영웅 능력 Lv.${pwr} 적용 중`;
          }
          const hpCard = {
            id: hp.id,
            name: hp.name,
            classId: p.classId,
            type: 'spell',
            rarity: p.transformedHeroPower || p.classId === 'boss_lich' ? 'legendary' : 'rare',
            cost: hp.cost,
            baseCost: hp.cost,
            art: p.heroCardId ? customArt.resolveCardArt(p.heroCardId, p.portrait) : p.portrait,
            desc: hp.desc || '',
            keywords: []
          };
          this.showHoverInspector(el, hpCard, [], scaledNote, null, false);
        }, 180);
      });
      el.addEventListener('mouseleave', () => this.hideHoverInspector());
      el.addEventListener('pointerdown', () => this.hideHoverInspector());
    });

    this.root.querySelectorAll('.hs-weapon-medallion').forEach(el => {
      bindTarget(el, () => {
        const isEn = !!el.closest('.enemy');
        const side = isEn ? 'enemy' : 'player';
        const w = this.engine.players[side]?.weapon;
        if (!w) return null;
        const def = CARDS[w.id] || {};
        const card = {
          id: w.id || 'weapon', name: w.name, classId: def.classId || 'neutral', type: 'weapon',
          rarity: def.rarity || 'rare', cost: def.cost ?? 3, baseCost: def.cost ?? 3,
          atk: w.atk, dur: w.dur, art: w.art, desc: def.desc || '', keywords: w.critical ? ['critical'] : [], bleed: w.bleed || 0, def
        };
        const kws = [];
        if (w.lifesteal) kws.push('lifesteal');
        if (w.critical) kws.push('critical');
        if (w.bleed > 0) kws.push('bleed');
        if (w.overkill) kws.push('overkill');
        const extras = [`⚔️ 장착 중인 영웅 무기 · 공격력 ${w.atk} / 남은 사용 횟수 ${w.dur}회 (공격 시 1회 소모)`];
        if (w.onAttackArmor > 0) extras.push(`🛡 공격 시 방어도 +${w.onAttackArmor}`);
        if (w.onAttackHeal > 0) extras.push(`💚 공격 시 생명력 +${w.onAttackHeal} 회복`);
        return { card, keywords: kws, extraNote: extras.join(' · ') };
      }, true);
    });
  }

  getColossalBoardWarning(card, boardLen) {
    const parts = card?.def?.colossalTokens?.length || card?.colossalTokens?.length || 0;
    if (parts <= 0 || boardLen >= 7) return null;
    const freeAfterMain = Math.max(0, 7 - (boardLen + 1));
    const skipped = parts - freeAfterMain;
    if (skipped <= 0) return null;
    return { total: parts, spawned: freeAfterMain, skipped };
  }

  getLocationSummonWarning(loc, boardLen) {
    if (!loc?.isLocation) return null;
    const t = loc.locEffect?.type;
    if (t === 'loc_world_tree' && boardLen >= 7) return '비취 골렘';
    if (t === 'loc_beast_nest' && boardLen >= 7) return '2/1 돌진 사냥개';
    if (t === 'loc_void_portal' && boardLen >= 7) return '3/2 임프';
    if (t === 'loc_icecrown_spire' && boardLen >= 7) return '2/2 속공 죽음기사';
    if (t === 'loc_black_temple') {
      if (boardLen >= 7) return '1/1 일리다리 2기';
      if (boardLen === 6) return '1/1 일리다리 1기 (빈칸 1칸뿐)';
    }
    return null;
  }

  toggleAiSpeed() {
    this.fastAiSpeed = !this.fastAiSpeed;
    try { localStorage.setItem('astral_hearth_fast_ai', this.fastAiSpeed ? '1' : '0'); } catch (_) {}
    this.audio.play('card_draw');
    this.showBoardToast(this.fastAiSpeed ? '⏩ 상대 턴 속도: 2x 고속 모드' : '▶ 상대 턴 속도: 1x 기본 속도');
  }

  showBoardToast(text, kind = 'info') {
    document.querySelectorAll('.hs-ux-toast').forEach(el => el.remove());
    const el = document.createElement('div');
    el.className = `hs-ux-toast ${kind}`;
    el.textContent = text;
    document.body.appendChild(el);
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      el.classList.add('fade-out');
      setTimeout(() => el.remove(), 300);
    }, 1850);
  }

  showUnplayableReason(side, card) {
    const p = this.engine.players[side];
    if (!p || !card) return;
    const effCost = this.engine.getEffectiveCardCost(side, card);
    if (card.id === 'sp_spirit_bomb') {
      const orbs = p.hand.filter(c => c.def?.isSpiritOrb).length;
      if (orbs < 5) {
        this.showBoardToast(`🔮 [원기옥] 발동 조건: 이름없는 구슬 5장 필요 (현재 ${orbs}/5장)`, 'warn');
        return;
      }
    }
    if (effCost > p.mana) {
      if (this.engine.canTradeCard(side, card)) {
        this.showBoardToast(`💎 발동 마나 부족 (발동 ${effCost}코 / 현재 ${p.mana}) · 우측 상단 [🔄 1코 교환] 또는 덱으로 드래그해 1마나 교환 가능!`, 'warn');
      } else {
        this.showBoardToast(`💎 마나가 부족합니다 (필요 ${effCost} / 현재 ${p.mana})`, 'warn');
      }
      return;
    }
    if ((card.type === 'minion' || card.type === 'location') && p.board.length >= 7) {
      const hasMech = card.def?.magnetic && p.board.some(m => !m.isLocation && !m.dormantTurns && m.tribe === 'mech');
      if (!hasMech) {
        this.showBoardToast('⚔ 전장이 가득 찼습니다 (최대 7기)', 'warn');
        return;
      }
    }
    if (card.def?.effect?.type === 'secret' && p.secrets?.includes(card.def.effect.secretId)) {
      this.showBoardToast('❓ 동일한 비밀이 이미 걸려 있습니다!', 'warn');
      return;
    }
    if (card.def?.needsTarget) {
      const valid = this.engine.getValidSpellTargets(side, card.def.targetFilter);
      if (valid.length === 0) {
        this.showBoardToast('🎯 지정할 수 있는 유효한 대상이 없습니다', 'warn');
        return;
      }
    }
    this.showBoardToast(`⚠️ 지금 [${card.name}] 카드를 사용할 수 없습니다`, 'warn');
  }

  notifyTauntBlocked(enemySide) {
    const opp = this.engine.players[enemySide];
    const visTaunts = (opp?.board || []).filter(m => !m.isLocation && !m.dormantTurns && !m.stealth && m.taunt);
    if (visTaunts.length > 0) {
      this.audio.play('shield_pop');
      this.showBoardToast(`🛡 적 [도발] 하수인(${visTaunts.map(m => m.name).slice(0, 2).join(', ')})을 먼저 공격해야 합니다!`, 'warn');
      for (const tm of visTaunts) {
        const el = this.root.querySelector(`.hs-minion[data-minion-uid="${tm.uid}"]`);
        if (el) {
          el.classList.remove('taunt-block-flash');
          void el.offsetWidth;
          el.classList.add('taunt-block-flash');
        }
      }
    } else {
      this.showBoardToast('⚠️ 이 대상은 공격할 수 없습니다 (은신 또는 속공 첫 턴)', 'warn');
    }
  }

  showHeroPowerVisual(side, hp, target) {
    const p = this.engine.players[side];
    const oppSide = this.engine.otherSide(side);
    const hpEl = this.root.querySelector(`.hs-hero-power[data-hp-side="${side}"]`);
    if (hpEl) {
      hpEl.classList.remove('hp-cast-pulse');
      void hpEl.offsetWidth;
      hpEl.classList.add('hp-cast-pulse');
    }
    const ef = hp.effect || {};
    const pwr = p?.perks?.heroPowerPower || 1;
    let detail = hp.desc || '';
    let projTarget = target || null;
    let projCol = '#b86bff';
    if (ef.type === 'boss_reap') {
      const dmg = 1 + pwr;
      detail = `적 영웅 직접 -${dmg} (도발 무시) + 해골 소환`;
      projTarget = { kind: 'hero', side: oppSide };
      projCol = '#d84dff';
    } else if (ef.type === 'enemy_hero_dmg') {
      detail = `적 영웅 직접 -${(ef.amount || 2) * pwr} (도발 무시)`;
      projTarget = { kind: 'hero', side: oppSide };
      projCol = '#ff6b42';
    } else if (ef.type === 'damage' || ef.type === 'dk_icy_touch') {
      projCol = '#ff7b3b';
    }

    if (projTarget) {
      const src = hpEl
        ? (() => { const r = hpEl.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()
        : (this._prePos?.get(`hp:${side}`) || this.findTargetCenter('hero', side));
      const dst = this.findTargetCenter(projTarget.kind, projTarget.side, projTarget.uid, true);
      if (projTarget.kind === 'minion' && projTarget.uid) {
        this.pulseMinionClass(projTarget.uid, 'card-hit-flash', 360);
      }
      this.spawnProjectileLine(src, dst, projCol, '#fff4ff', 480, false);
      this.vfx.burst('fireball', dst.x, dst.y, 18);
    }

    document.querySelectorAll('.hs-hp-toast').forEach(el => el.remove());
    const toast = document.createElement('div');
    toast.className = `hs-hp-toast from-${side}`;
    toast.innerHTML = `<span class="hpt-badge">⚡ ${p?.heroName || (side === 'enemy' ? '상대' : '내 영웅')} 영능</span><strong>[${hp.name}]</strong><small>${detail}</small>`;
    document.body.appendChild(toast);
    const hold = this.fastAiSpeed ? 900 : 1400;
    setTimeout(() => toast.classList.add('fade-out'), hold);
    setTimeout(() => toast.remove(), hold + 340);
  }

  buildSpecialCardInspectorHTML(def, inst = null) {
    if (!def) return '';
    const blocks = [];
    // 1. Titan 3 abilities breakdown (shows used vs ready on board!)
    if (def.isTitan && Array.isArray(def.titanAbilities) && def.titanAbilities.length > 0) {
      const used = new Set(inst?.titanUsed || []);
      blocks.push(`
        <div class="hhi-sub-block">
          <b>⚜️ 티탄 3대 권능 (${3 - used.size}/3 남음)</b>
          ${def.titanAbilities.map(ab => `<div class="hhi-sub-item ${used.has(ab.id) ? 'used' : ''}">${used.has(ab.id) ? '✓' : '●'} ${ab.icon || '⚡'} <strong>${ab.name}</strong>: ${ab.desc}</div>`).join('')}
        </div>
      `);
    }
    // 2. Colossal parts breakdown
    if (Array.isArray(def.colossalTokens) && def.colossalTokens.length > 0) {
      const parts = def.colossalTokens.map(tid => CARDS[tid]).filter(Boolean);
      if (parts.length > 0) {
        blocks.push(`
          <div class="hhi-sub-block">
            <b>⚡ 거수 부속 파츠 (+${parts.length})</b>
            ${parts.map(pt => `<div class="hhi-sub-item">• <strong>${pt.name}</strong> (${pt.atk}/${pt.hp}) — ${String(pt.desc || '').replace(/<[^>]+>/g, '').replace(/\$(\d+)/g, '$1')}</div>`).join('')}
          </div>
        `);
      }
    }
    // 3. Forge upgraded preview
    if (def.forge && !inst?.forged && def.forge.desc) {
      blocks.push(`<div class="hhi-sub-block"><b>⚒️ 2코 제련 강화 후</b><div>${String(def.forge.desc).replace(/\$(\d+)/g, '$1')}</div></div>`);
    }
    // 4. Infuse upgraded preview
    if (def.infuse && !inst?.infused && def.infuse.desc) {
      blocks.push(`<div class="hhi-sub-block"><b>✨ 주입(${def.infuse.need}) 완료 후</b><div>${String(def.infuse.desc).replace(/\$(\d+)/g, '$1')}</div></div>`);
    }
    // 5. Starship launch bonus breakdown
    const sb = def.starshipBonus || def.effect?.starshipBonus || def.battlecry?.starshipBonus;
    if (sb && typeof sb === 'object') {
      const txt = this.formatStarshipBonus(sb);
      if (txt) {
        blocks.push(`<div class="hhi-sub-block"><b>🚀 우주선 발사 보너스</b><div>${txt}</div></div>`);
      }
    }
    return blocks.join('');
  }

  formatStarshipBonus(b) {
    if (!b || typeof b !== 'object') return '';
    switch (b.type) {
      case 'aoe_enemies': return `적 하수인 전체 피해 ${b.amount || 2}`;
      case 'dmg_enemy_hero': return `적 영웅 피해 ${b.amount || 3}`;
      case 'draw': return `카드 ${b.amount || 1}장 드로우`;
      case 'gain_armor': return `방어도 +${b.amount || 4}`;
      case 'heal_hero': return `영웅 생명력 ${b.amount || 4} 회복`;
      case 'buff_all_allies': return `모든 아군 하수인 +${b.atk || 1}/+${b.hp || 1}`;
      case 'buff_self': return `우주선 +${b.atk || 0}/+${b.hp || 0}`;
      case 'summon': {
        const tok = CARDS[b.tokenId];
        return tok ? `[${tok.name}](${tok.atk}/${tok.hp}) 소환` : '토큰 소환';
      }
      case 'gain_corpses': return `시체 +${b.amount || 2}`;
      default: {
        const tags = [];
        if (b.armor) tags.push(`방어도 +${b.armor}`);
        if (b.aoe) tags.push(`적 하수인 전체 피해 ${b.aoe}`);
        if (b.dmgHero) tags.push(`적 영웅 피해 ${b.dmgHero}`);
        if (b.draw) tags.push(`드로우 ${b.draw}장`);
        if (b.heal) tags.push(`영웅 회복 ${b.heal}`);
        if (b.atkBuff || b.hpBuff) tags.push(`발사 스탯 +${b.atkBuff || 0}/+${b.hpBuff || 0}`);
        if (Array.isArray(b.keywords) && b.keywords.length) tags.push(b.keywords.map(k => GLOSSARY_BY_ID[k]?.name || k).join('·'));
        return tags.join(' · ');
      }
    }
  }

  showHoverInspector(anchorEl, card, kwKeys = [], extraNote = '', descHTML = null, isHandAnchor = false, extraHTML = '') {
    this.hideHoverInspector();
    hideKeywordTooltip();
    const rect = anchorEl.getBoundingClientRect();
    const showRight = rect.left < window.innerWidth * 0.54;
    const panel = document.createElement('div');
    panel.className = 'hs-hover-inspector';
    panel.style.visibility = 'hidden';

    // Auto-extract ALL glossary keywords mentioned in card description + explicit kwKeys!
    const mergedKws = [...kwKeys];
    const plainDesc = String(descHTML !== null ? descHTML : (card.desc || '')).replace(/<[^>]+>/g, '');
    for (const entry of GLOSSARY_ENTRIES) {
      if (entry.tokens.some(tk => plainDesc.includes(tk))) {
        mergedKws.push(entry.id);
      }
    }
    const resolveKw = (k) => {
      if (k === 'isMini') return KEYWORD_GLOSSARY.isMini;
      if (GLOSSARY_BY_ID[k]) return { name: `${GLOSSARY_BY_ID[k].icon} ${GLOSSARY_BY_ID[k].name}`, desc: GLOSSARY_BY_ID[k].short };
      return KEYWORD_GLOSSARY[k] || null;
    };
    const seenNames = new Set();
    const uniqueKws = [];
    for (const k of mergedKws) {
      const info = resolveKw(k);
      if (!info || seenNames.has(info.name)) continue;
      seenNames.add(info.name);
      uniqueKws.push(info);
      if (uniqueKws.length >= 6) break;
    }

    panel.innerHTML = `
      <div class="hhi-card-wrap">${renderFullCardHTML(card, { playable: false, descHTML })}</div>
      ${(uniqueKws.length || extraNote || extraHTML) ? `
        <div class="hhi-glossary">
          ${extraNote ? `<div class="hhi-note">${extraNote}</div>` : ''}
          ${extraHTML || ''}
          ${uniqueKws.map(info => `<div class="hhi-kw"><b>${info.name}</b><span>${info.desc}</span></div>`).join('')}
        </div>
      ` : ''}
    `;
    document.body.appendChild(panel);
    this._hoverEl = panel;

    // Measure actual rendered size so inspector NEVER clips outside viewport or covers the card/top bar!
    const pad = 8;
    const topPad = window.innerHeight <= 540 ? 28 : 42;
    const pw = panel.offsetWidth || 380;
    const ph = panel.offsetHeight || 280;
    let left = showRight ? (rect.right + 14) : (rect.left - pw - 14);
    if (left + pw + pad > window.innerWidth) left = Math.max(pad, rect.left - pw - 14);
    if (left < pad) left = Math.min(window.innerWidth - pw - pad, rect.right + 14);
    left = Math.max(pad, Math.min(window.innerWidth - pw - pad, left));

    let top = isHandAnchor ? (rect.top - ph - 10) : (rect.top - 24);
    if (top < topPad) top = topPad;
    if (top + ph + pad > window.innerHeight) top = Math.max(topPad, window.innerHeight - ph - pad);

    panel.style.left = `${Math.round(left)}px`;
    panel.style.top = `${Math.round(top)}px`;
    panel.style.visibility = 'visible';
  }

  hideHoverInspector() {
    clearTimeout(this._hoverTimer);
    if (this._hoverEl) {
      this._hoverEl.remove();
      this._hoverEl = null;
    }
    hideKeywordTooltip();
  }

  runAiCoach() {
    const viewSide = this.getActiveViewSide();
    const e = this.engine;
    if (e.phase !== 'playing' || e.activeSide !== viewSide || this.aiRunning) return;
    this.audio.play('emote');
    e._planCache = null;
    const act = e.getBeamSearchAction(viewSide, 8, 'expectimax');
    const me = e.players[viewSide];

    const fmtTarget = (tgt) => {
      if (!tgt) return '';
      if (tgt.kind === 'hero') return ` → ${e.players[tgt.side]?.heroName || '영웅'}`;
      const m = e.players[tgt.side]?.board.find(x => x.uid === tgt.uid);
      return m ? ` → [${m.name}]` : '';
    };

    if (!act || act.kind === 'end_turn') {
      this.coachSuggestion = { text: '⏭ 추가 이득 수 없음 — 지금 턴 종료가 최선입니다!', highlightUid: null };
    } else if (act.kind === 'play_card') {
      const c = me.hand.find(x => x.uid === act.cardUid);
      this.coachSuggestion = { text: `🃏 [${c?.name || '카드'}] 사용${fmtTarget(act.target)} (1.5-Ply 기대 승률 최선!)`, highlightUid: act.cardUid };
    } else if (act.kind === 'attack') {
      const atkName = act.attackerRef.kind === 'hero'
        ? me.heroName
        : (me.board.find(x => x.uid === act.attackerRef.uid)?.name || '하수인');
      this.coachSuggestion = { text: `⚔ [${atkName}] 공격${fmtTarget(act.target)}`, highlightUid: act.attackerRef.uid || null };
    } else if (act.kind === 'activate_location') {
      const loc = me.board.find(x => x.uid === act.locUid);
      this.coachSuggestion = { text: `🏛️ 장소 [${loc?.name || '장소'}] 클릭 발동!`, highlightUid: act.locUid };
    } else if (act.kind === 'use_titan') {
      const tm = me.board.find(x => x.uid === act.minionUid);
      const ab = tm?.titanAbilities?.find(a => a.id === act.abilityId);
      this.coachSuggestion = { text: `⚜️ 티탄 [${tm?.name || '티탄'}] 클릭 → 권능 [${ab?.name || ''}] 발동!`, highlightUid: act.minionUid };
    } else if (act.kind === 'forge_card') {
      const fc = me.hand.find(x => x.uid === act.cardUid);
      this.coachSuggestion = { text: `⚒️ [${fc?.name || '카드'}]의 [⚒️ 2코 제련] 버튼 클릭 (또는 우클릭)!`, highlightUid: act.cardUid };
    } else if (act.kind === 'launch_starship') {
      const ship = me.starship;
      const cost = e.getStarshipLaunchCost ? e.getStarshipLaunchCost(viewSide) : 5;
      this.coachSuggestion = { text: `🚀 [성계 우주선] (${ship?.atk || 1}/${ship?.hp || 1}, ${cost}마나) 발사 버튼 클릭!`, highlightUid: null };
    } else if (act.kind === 'hero_power') {
      const hp = e.getHeroPower(viewSide);
      this.coachSuggestion = { text: `👑 영웅 능력 [${hp?.name || ''}] 사용${fmtTarget(act.target)}`, highlightUid: null };
    }
    this.render();
  }
}
