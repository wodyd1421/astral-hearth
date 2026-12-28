// ASTRAL HEARTH — Update 5 (v7.4): 8-Player Conquest Grand Prix Tournament UI
import { CLASSES } from '../data/cards.js';
import {
  TOURNAMENT_LEAGUES, ensureTournamentProfile, startTournamentDraft,
  confirmTournamentLineup, submitTournamentBan, createTournamentGameOptions
} from '../data/tournamentSystem.js';

export function renderTournamentScreen(hub) {
  const tp = ensureTournamentProfile(hub.profile);
  const run = tp.activeRun;

  // 1) League Selection & Trophy Cabinet
  if (!run) {
    hub.root.innerHTML = `
      <div class="tavern-subscreen">
        <div class="sub-header">
          <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
          <h2>🏆 아스트랄 그랑프리 토너먼트 (8인 3덱 정복전)</h2>
          <div class="sub-stats">
            <span class="gold-pill">🏆 우승 트로피: 오픈 ${tp.trophies.open_cup || 0} · 마스터즈 ${tp.trophies.masters || 0} · 월드 ${tp.trophies.worlds || 0}</span>
            <span class="gold-pill">🪙 ${hub.profile.gold}G</span>
          </div>
        </div>
        <div class="modes-card-grid">
          ${TOURNAMENT_LEAGUES.map(lg => `
            <div class="mode-tile" style="--m-col:${lg.color}">
              <div class="mt-head">
                <span class="mt-badge">${lg.badge}</span>
                <span class="mt-rew">우승 🪙${lg.rewardGold}G + ✨${lg.rewardDust}${lg.grantLegendary ? ' + 🌟전설' : ''}</span>
              </div>
              <h3>${lg.name}</h3>
              <p>${lg.desc}</p>
              <div style="font-size:0.78rem;color:#d6c09a;margin:4px 0">🏆 내 우승 기록: <b>${tp.trophies[lg.id] || 0}회</b></div>
              <button class="tavern-gold-btn" data-join-lg="${lg.id}" ${hub.profile.gold < lg.entryFee ? 'disabled' : ''}>
                ⚔️ 참가하기 (입장료 🪙 ${lg.entryFee}G)
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
    hub.root.querySelectorAll('[data-join-lg]').forEach(btn => {
      btn.addEventListener('click', () => {
        const res = startTournamentDraft(hub.profile, btn.dataset.joinLg);
        if (res.ok) { hub.audio.play('end_turn'); hub.saveProfile(); hub.render(); }
      });
    });
    return;
  }

  const lg = TOURNAMENT_LEAGUES.find(l => l.id === run.leagueId) || TOURNAMENT_LEAGUES[0];
  const playableClasses = Object.values(CLASSES).filter(c => !c.isBossOnly);

  // 2) Pick 3-Deck Conquest Lineup
  if (run.status === 'pick_lineup') {
    const sel = new Set(run.myLineup || []);
    run.myDeckSlots = run.myDeckSlots || {};
    for (const cid of sel) {
      if (typeof run.myDeckSlots[cid] !== 'number') {
        run.myDeckSlots[cid] = hub.getActiveDeckSlotIndex(cid);
      }
    }
    hub.root.innerHTML = `
      <div class="tavern-subscreen">
        <div class="sub-header">
          <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
          <h2>🏆 ${lg.name} — 정복전 3직업 & 덱 라인업 등록 (${sel.size}/3)</h2>
          <div class="sub-stats"><span class="gold-pill">상대가 1직업 밴 · 남은 2직업으로 2선승!</span></div>
        </div>
        <div class="mode-hero-stage">
          <div class="mode-hero-card" style="max-width:900px">
            <div class="mhc-badge">CONQUEST BO3 LINEUP</div>
            <h2>출전할 서로 다른 직업 3개와 각 직업의 덱을 선택하세요!</h2>
            <p>매 라운드마다 상대의 1직업을 밴하고, 남은 2직업 모두로 1승씩 거두면 승리합니다! 직업별 5개 슬롯(#1~#5) 중 원하는 덱을 직접 지정할 수 있습니다.</p>
            <div class="l2p-cls-list" style="justify-content:center;margin:14px 0">
              ${playableClasses.map(c => `
                <button class="tavern-chip ${sel.has(c.id) ? 'gold' : ''}" data-t-cls="${c.id}" style="border-color:${c.color}">
                  ${sel.has(c.id) ? '✔ ' : ''}${c.name}
                </button>
              `).join('')}
            </div>
            ${sel.size > 0 ? `
              <div class="tourney-deck-pick-box">
                ${[...sel].map(cid => {
                  const c = CLASSES[cid] || CLASSES.mage;
                  const sIdx = run.myDeckSlots[cid] ?? hub.getActiveDeckSlotIndex(cid);
                  return hub.renderDeckPickerHTML(cid, {
                    selectedValue: sIdx,
                    attr: `data-t-slot-${cid}`,
                    editAttr: 'data-t-deck-edit',
                    label: `🃏 ${c.name} 덱:`,
                    compact: true
                  });
                }).join('')}
              </div>
            ` : ''}
            <button class="tavern-gold-btn lg" id="btn-t-confirm-lineup" ${sel.size !== 3 ? 'disabled' : ''}>
              🏆 8강 토너먼트 대진표 생성 (${sel.size}/3)
            </button>
          </div>
        </div>
      </div>
    `;
    hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => hub.open('lobby'));
    hub.root.querySelectorAll('[data-t-cls]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.tCls;
        if (sel.has(cid)) sel.delete(cid);
        else if (sel.size < 3) {
          sel.add(cid);
          if (typeof run.myDeckSlots[cid] !== 'number') {
            run.myDeckSlots[cid] = hub.getActiveDeckSlotIndex(cid);
          }
        }
        run.myLineup = [...sel];
        hub.audio.play('card_draw');
        hub.render();
      });
    });
    for (const cid of sel) {
      hub.root.querySelectorAll(`[data-t-slot-${cid}]`).forEach(btn => {
        btn.addEventListener('click', () => {
          run.myDeckSlots[cid] = Number(btn.getAttribute(`data-t-slot-${cid}`));
          hub.audio.play('card_draw');
          hub.saveProfile();
          hub.render();
        });
      });
    }
    hub.root.querySelectorAll('[data-t-deck-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [cid, sidx] = btn.dataset.tDeckEdit.split(':');
        hub.openDeckEditorFor(cid, Number(sidx), 'tournament');
      });
    });
    hub.root.querySelector('#btn-t-confirm-lineup')?.addEventListener('click', () => {
      for (const cid of run.myLineup) {
        const slots = hub.getClassDeckSlots(cid);
        const sl = slots[run.myDeckSlots[cid] ?? hub.getActiveDeckSlotIndex(cid)];
        if (!sl?.cards || sl.cards.length === 0) {
          hub.showHubToast(`⚠️ [${CLASSES[cid]?.name}] 선택 덱이 비어 있습니다! 카드를 채우거나 다른 덱을 골라주세요.`, 'warn');
          return;
        }
      }
      const r = confirmTournamentLineup(hub.profile, run.myLineup, run.myDeckSlots);
      if (r.ok) { hub.audio.play('legendary'); hub.saveProfile(); hub.render(); }
    });
    return;
  }

  // 3) Champion / Eliminated Summary
  if (run.status === 'champion' || run.status === 'eliminated') {
    const isChamp = run.status === 'champion';
    const rw = isChamp ? run.champReward : run.elimReward;
    hub.root.innerHTML = `
      <div class="tavern-subscreen">
        <div class="sub-header">
          <button class="tavern-chip" id="btn-back-lobby">← 여관으로</button>
          <h2>🏆 ${lg.name} — ${isChamp ? '그랑프리 최종 우승!!' : '토너먼트 종료'}</h2>
        </div>
        <div class="mode-hero-stage">
          <div class="mode-hero-card">
            <div class="mhc-badge">${isChamp ? '👑 GRAND PRIX CHAMPION!!' : `최종 성적: ${rw?.reached || '참가'}`}</div>
            <h2>${isChamp ? `축하합니다! ${lg.name} 우승 트로피를 들어올렸습니다!!` : '아쉽게 탈락했습니다! 다음 대회에 다시 도전하세요!'}</h2>
            <p>
              획득 보상: 🪙 <b>+${rw?.gold || 0}G</b> · ✨ <b>+${rw?.dust || 0} 가루</b>
              ${rw?.legName ? `<br>🌟 <b>우승 보너스 전설 카드: [${rw.legName}] 획득!</b>` : ''}
            </p>
            <button class="tavern-gold-btn lg" id="btn-t-finish">🏆 트로피 진열장으로</button>
          </div>
        </div>
      </div>
    `;
    const clearAndGo = (toLobby) => { tp.activeRun = null; hub.saveProfile(); if (toLobby) hub.open('lobby'); else hub.render(); };
    hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => clearAndGo(true));
    hub.root.querySelector('#btn-t-finish')?.addEventListener('click', () => clearAndGo(false));
    return;
  }

  // 4) Active Bracket + Ban Phase or Deck Pick Phase
  const cm = run.currentMatch;
  const br = run.bracket;
  const renderBracketBox = (m, label) => `
    <div class="tb-match ${m.p1?.id === 'player' ? 'is-me' : ''}">
      <small>${label}</small>
      <div class="${m.winner?.id === m.p1?.id && m.p1 ? 'win' : ''}">${m.p1 ? m.p1.name : 'TBD'}</div>
      <div class="${m.winner?.id === m.p2?.id && m.p2 ? 'win' : ''}">${m.p2 ? m.p2.name : 'TBD'}</div>
    </div>
  `;

  hub.root.innerHTML = `
    <div class="tavern-subscreen">
      <div class="sub-header">
        <button class="tavern-chip" id="btn-back-lobby">← 여관 (진행 저장)</button>
        <h2>🏆 ${lg.name} · ${cm.roundName}</h2>
        <div class="sub-stats">
          <span class="gold-pill">현재 스코어: 나 ${cm.myScore} : ${cm.oppScore} ${cm.oppName} (2선승)</span>
          <button class="tavern-chip danger sm" id="btn-t-forfeit">기권</button>
        </div>
      </div>

      <!-- Visual 8-Player Knockout Bracket -->
      <div class="tourney-bracket">
        <div class="tb-col">
          <h4>8강 (QF)</h4>
          ${br.qf.map((m, i) => renderBracketBox(m, `QF #${i + 1}`)).join('')}
        </div>
        <div class="tb-col">
          <h4>4강 (SF)</h4>
          ${br.sf.map((m, i) => renderBracketBox(m, `SF #${i + 1}`)).join('')}
        </div>
        <div class="tb-col">
          <h4>🏆 결승 (FINAL)</h4>
          ${renderBracketBox(br.final, 'GRAND FINAL')}
        </div>
      </div>

      ${run.status === 'ban_phase' ? `
        <div class="mode-hero-card" style="margin:12px auto;max-width:780px">
          <div class="mhc-badge">BAN PHASE · VS ${cm.oppName}</div>
          <h3>🚫 상대 [${cm.oppName}]의 직업 중 1개를 밴(Ban)하세요!</h3>
          <div class="l2p-cls-list" style="justify-content:center;margin:14px 0">
            ${cm.oppLineup.map(cid => {
              const c = CLASSES[cid] || CLASSES.mage;
              return `<button class="tavern-gold-btn" data-t-ban="${cid}" style="border-color:${c.color}">🚫 ${c.name} 밴하기</button>`;
            }).join('')}
          </div>
        </div>
      ` : `
        <div class="mode-hero-card" style="margin:12px auto;max-width:780px">
          <div class="mhc-badge">CONQUEST PICK · ${cm.myScore} - ${cm.oppScore} VS ${cm.oppName}</div>
          <h3>⚔️ 이번 세트에 출전할 내 덱을 선택하세요!</h3>
          <p>
            상대 밴: <b style="color:#ff8080">${CLASSES[cm.oppBanned]?.name}</b> · 내 밴 당한 직업: <b style="color:#ff8080">${CLASSES[cm.myBanned]?.name}</b>
          </p>
          <div class="l2p-cls-list" style="justify-content:center;margin:14px 0">
            ${run.myLineup.map(cid => {
              const c = CLASSES[cid] || CLASSES.mage;
              const banned = cid === cm.myBanned;
              const won = cm.myWonDecks.includes(cid);
              const sIdx = typeof run.myDeckSlots?.[cid] === 'number' ? run.myDeckSlots[cid] : hub.getActiveDeckSlotIndex(cid);
              const sl = hub.getClassDeckSlots(cid)[sIdx];
              const dName = sl?.name || `덱 #${sIdx + 1}`;
              return `
                <button class="tavern-gold-btn" data-t-play="${cid}" ${banned || won ? 'disabled' : ''} title="${hub.describeDeckCards(sl?.cards || [])}">
                  ${banned ? `🚫 ${c.name} · ${dName} (밴됨)` : won ? `✔ ${c.name} · ${dName} (승리 완료)` : `⚔️ ${c.name} · [${dName}] 출전!`}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `}
    </div>
  `;

  hub.root.querySelector('#btn-back-lobby')?.addEventListener('click', () => { hub.saveProfile(); hub.open('lobby'); });
  hub.root.querySelector('#btn-t-forfeit')?.addEventListener('click', () => { tp.activeRun = null; hub.saveProfile(); hub.render(); });
  hub.root.querySelectorAll('[data-t-ban]').forEach(btn => {
    btn.addEventListener('click', () => {
      hub.audio.play('spell_cast');
      submitTournamentBan(hub.profile, btn.dataset.tBan);
      hub.saveProfile();
      hub.render();
    });
  });
  hub.root.querySelectorAll('[data-t-play]').forEach(btn => {
    btn.addEventListener('click', () => {
      const opts = createTournamentGameOptions(hub.profile, btn.dataset.tPlay);
      if (opts) {
        hub.audio.play('end_turn');
        hub.saveProfile();
        hub.onStartMatch?.(opts);
      }
    });
  });
}
