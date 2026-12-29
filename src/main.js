// ASTRAL HEARTH — Main Bootstrap
import { HearthEngine } from './game/hearthEngine.js';
import { TavernAudio } from './audio/TavernAudio.js';
import { BoardUI } from './ui/BoardUI.js';
import { TavernHubUI } from './ui/TavernHubUI.js';
import { customArt } from './data/customArtStore.js';
import { initKeywordTooltips } from './data/glossary.js';

async function boot() {
  await customArt.ready;
  initKeywordTooltips();
  const root = document.getElementById('app-root');
  const engine = new HearthEngine();
  const audio = new TavernAudio();

  let lastMatchOpts = null;
  let boardUI = null;

  const hubUI = new TavernHubUI(root, audio, (opts) => {
    lastMatchOpts = opts;
    boardUI.startMatch(opts);
  });

  boardUI = new BoardUI(root, engine, audio, {
    onExitToTavern: () => {
      const mode = lastMatchOpts?.matchMode;
      if (mode === 'cataclysm_boss') { hubUI.cataclysmTab = 'bosses'; hubUI.open('cataclysm'); }
      else if (mode === 'survival') { hubUI.cataclysmTab = 'survival'; hubUI.open('cataclysm'); }
      else if (['arena', 'dungeon', 'brawl', 'puzzle', 'local2p', 'spire', 'raid', 'tournament', 'twist'].includes(mode)) hubUI.open(mode);
      else hubUI.open('lobby');
    },
    onRematch: () => {
      if (!lastMatchOpts) return;
      const mode = lastMatchOpts.matchMode;
      if (mode === 'arena') {
        const nextOpts = hubUI.createArenaMatch();
        if (nextOpts) { lastMatchOpts = nextOpts; boardUI.startMatch(nextOpts); }
        else hubUI.open('arena');
        return;
      }
      if (mode === 'survival') {
        hubUI.cataclysmTab = 'survival';
        hubUI.open('cataclysm');
        return;
      }
      if (mode === 'dungeon' || mode === 'spire' || mode === 'tournament') {
        hubUI.open(mode);
        return;
      }
      if (['brawl', 'puzzle', 'local2p', 'raid', 'twist', 'cataclysm_boss'].includes(mode)) {
        boardUI.startMatch(lastMatchOpts);
        return;
      }
      const nextOpts = hubUI.createMatchOptions();
      lastMatchOpts = nextOpts;
      boardUI.startMatch(nextOpts);
    },
    onMatchEnd: (winner, meta) => hubUI.recordMatchResult(winner, meta),
    getCosmetics: () => hubUI.getCosmetics(),
    onSetBoardSkin: (skinId) => hubUI.setBoardSkin(skinId),
    onSetBgmTrack: (trackId) => hubUI.setBgmTrack(trackId)
  });

  hubUI.open('lobby');
  window.__ASTRAL_HEARTH__ = { engine, audio, hubUI, boardUI };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
