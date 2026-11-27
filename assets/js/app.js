/**
 * JS HACKER - Core UI Controller & Game Loop
 */

document.addEventListener('DOMContentLoaded', () => {
  // Core System References
  const state = window.gameState;
  const sound = window.sound;
  const runner = window.codeRunner;

  // HUD Top Elements
  const elPlayerTitle = document.getElementById('player-title');
  const elPlayerLevel = document.getElementById('player-level');
  const elPlayerXpBar = document.getElementById('player-xp-bar');
  const elPlayerXpText = document.getElementById('player-xp-text');
  const elPlayerHp = document.getElementById('player-hp');
  const elPlayerHpMax = document.getElementById('player-hp-max');
  const elPlayerHpBar = document.getElementById('player-hp-bar');
  const elPlayerCoins = document.getElementById('player-coins');
  const elPlayerStreak = document.getElementById('player-streak');
  const elSoundToggle = document.getElementById('sound-toggle');
  
  // Inventory counts
  const elInvPotion = document.getElementById('inv-potion');
  const elInvShield = document.getElementById('inv-shield');
  const elInvHint = document.getElementById('inv-hint');
  const btnUseHint = document.getElementById('btn-use-hint');
  const btnToggleUnlock = document.getElementById('btn-toggle-unlock');

  // Main Views
  const realmSelectView = document.getElementById('realm-select-view');
  const realmsContainer = document.getElementById('realms-container');

  const questsView = document.getElementById('quests-view');
  const questsContainer = document.getElementById('quests-container');
  const btnBackToRealmSelect = document.getElementById('btn-back-to-realm-select');
  const currentRealmIcon = document.getElementById('current-realm-icon');
  const currentRealmTitle = document.getElementById('current-realm-title');
  const currentRealmDesc = document.getElementById('current-realm-desc');
  const currentRealmProgress = document.getElementById('current-realm-progress');

  // Battle Arena DOM
  const battleView = document.getElementById('battle-view');
  const questTitleEl = document.getElementById('quest-title');
  const questDescEl = document.getElementById('quest-desc');
  const enemyNameEl = document.getElementById('enemy-name');
  const enemyHpEl = document.getElementById('enemy-hp');
  const enemyMaxHpEl = document.getElementById('enemy-max-hp');
  const enemyHpBarEl = document.getElementById('enemy-hp-bar');
  const codeEditorEl = document.getElementById('code-editor');
  const consoleOutputEl = document.getElementById('console-output');
  const btnRunCode = document.getElementById('btn-run-code');
  const btnResetCode = document.getElementById('btn-reset-code');
  const btnHint = document.getElementById('btn-hint');
  const btnBackToRealms = document.getElementById('btn-back-to-realms');
  const hintBox = document.getElementById('hint-box');
  const hintTextEl = document.getElementById('hint-text');

  // Modals
  const modalVictory = document.getElementById('modal-victory');
  const vicRewardXp = document.getElementById('vic-reward-xp');
  const vicRewardCoins = document.getElementById('vic-reward-coins');
  const btnNextQuest = document.getElementById('btn-next-quest');
  const btnVicBackQuests = document.getElementById('btn-vic-back-quests');

  const modalDefeat = document.getElementById('modal-defeat');
  const btnRetryQuest = document.getElementById('btn-retry-quest');
  const btnDefeatBackQuests = document.getElementById('btn-defeat-back-quests');

  const modalShop = document.getElementById('modal-shop');
  const btnOpenShop = document.getElementById('btn-open-shop');
  const btnCloseShop = document.getElementById('btn-close-shop');
  const btnBuyPotion = document.getElementById('btn-buy-potion');
  const btnBuyShield = document.getElementById('btn-buy-shield');
  const btnBuyHint = document.getElementById('btn-buy-hint');
  const shopCoins = document.getElementById('shop-coins');

  const btnUsePotion = document.getElementById('btn-use-potion');
  const btnUseShield = document.getElementById('btn-use-shield');

  const materiView = document.getElementById('materi-view');
  const playgroundView = document.getElementById('playground-view');
  const navTabMateri = document.getElementById('nav-tab-materi');
  const navTabRpg = document.getElementById('nav-tab-rpg');
  const navTabPlayground = document.getElementById('nav-tab-playground');

  let currentActiveQuest = null;
  let currentSelectedRealmId = 'realm-1';
  let currentEnemyMaxHp = 100;
  let currentEnemyCurrentHp = 100;
  let currentMainMode = 'rpg'; // 'materi' | 'rpg' | 'playground'
  let currentRpgSubView = 'realms'; // 'realms' | 'quests' | 'battle'

  // Mode Switcher (Materi vs RPG vs Playground)
  function switchMainMode(mode) {
    currentMainMode = mode;

    if (materiView) materiView.classList.toggle('hidden', mode !== 'materi');
    if (playgroundView) playgroundView.classList.toggle('hidden', mode !== 'playground');

    const isRpg = mode === 'rpg';
    if (realmSelectView) realmSelectView.classList.toggle('hidden', !isRpg || currentRpgSubView !== 'realms');
    if (questsView) questsView.classList.toggle('hidden', !isRpg || currentRpgSubView !== 'quests');
    if (battleView) battleView.classList.toggle('hidden', !isRpg || currentRpgSubView !== 'battle');

    // Update Nav Tab UI
    const activeClass = 'px-4 py-2 bg-amber-400 text-black text-xs md:text-sm font-black border-2 border-black shadow-[3px_3px_0px_0px_#fff] cursor-pointer flex items-center gap-2 transition-all';
    const inactiveClass = 'px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white text-xs md:text-sm font-bold border-2 border-neutral-700 shadow-[2px_2px_0px_0px_#000] cursor-pointer flex items-center gap-2 transition-all';

    if (navTabMateri) navTabMateri.className = mode === 'materi' ? activeClass : inactiveClass;
    if (navTabRpg) navTabRpg.className = mode === 'rpg' ? activeClass : inactiveClass;
    if (navTabPlayground) navTabPlayground.className = mode === 'playground' ? activeClass : inactiveClass;

    if (mode === 'playground' && window.playgroundApp && window.playgroundApp.cm) {
      setTimeout(() => window.playgroundApp.cm.refresh(), 50);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // View Switcher inside RPG (Realms -> Quests -> Battle)
  function switchView(viewName) {
    currentRpgSubView = viewName;
    currentMainMode = 'rpg';

    if (materiView) materiView.classList.add('hidden');
    if (playgroundView) playgroundView.classList.add('hidden');

    if (realmSelectView) realmSelectView.classList.toggle('hidden', viewName !== 'realms');
    if (questsView) questsView.classList.toggle('hidden', viewName !== 'quests');
    if (battleView) battleView.classList.toggle('hidden', viewName !== 'battle');

    // Update nav tab
    const activeClass = 'px-4 py-2 bg-amber-400 text-black text-xs md:text-sm font-black border-2 border-black shadow-[3px_3px_0px_0px_#fff] cursor-pointer flex items-center gap-2 transition-all';
    const inactiveClass = 'px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white text-xs md:text-sm font-bold border-2 border-neutral-700 shadow-[2px_2px_0px_0px_#000] cursor-pointer flex items-center gap-2 transition-all';
    if (navTabMateri) navTabMateri.className = inactiveClass;
    if (navTabRpg) navTabRpg.className = activeClass;
    if (navTabPlayground) navTabPlayground.className = inactiveClass;

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update HUD
  function updateHUD() {
    const p = state.state.player;
    if (elPlayerTitle) elPlayerTitle.textContent = p.title;
    if (elPlayerLevel) elPlayerLevel.textContent = `LVL ${p.level}`;
    if (elPlayerHp) elPlayerHp.textContent = p.hp;
    if (elPlayerHpMax) elPlayerHpMax.textContent = p.maxHp;
    if (elPlayerHpBar) {
      const hpPercent = Math.round((p.hp / p.maxHp) * 100);
      elPlayerHpBar.style.width = `${Math.max(0, hpPercent)}%`;
    }

    if (elPlayerXpBar) {
      const xpPercent = Math.round((p.xp / p.xpToNext) * 100);
      elPlayerXpBar.style.width = `${Math.min(100, xpPercent)}%`;
    }
    if (elPlayerXpText) elPlayerXpText.textContent = `${p.xp} / ${p.xpToNext} XP`;

    if (elPlayerCoins) elPlayerCoins.textContent = p.coins;
    if (elPlayerStreak) elPlayerStreak.textContent = p.streak;

    // Inventory
    if (elInvPotion) elInvPotion.textContent = state.state.inventory.potion;
    if (elInvShield) elInvShield.textContent = state.state.inventory.shield;
    if (elInvHint) elInvHint.textContent = state.state.inventory.hintScroll;

    // Sound toggle state
    if (elSoundToggle) elSoundToggle.textContent = sound.isMuted() ? '🔇 MUTED' : '🔊 AUDIO ON';

    // Unlock All button state
    if (btnToggleUnlock) {
      btnToggleUnlock.textContent = state.state.unlockAllQuests ? '🔒 KUNCI PROGRESS' : '🔓 BUKA SEMUA';
    }
  }

  // Render Realms Selection
  function renderRealms() {
    if (!realmsContainer) return;
    realmsContainer.innerHTML = '';

    window.REALMS.forEach(realm => {
      const realmQuests = window.QUESTS.filter(q => q.realmId === realm.id);
      const completedCount = realmQuests.filter(q => state.state.completedQuests[q.id]).length;
      const isComplete = completedCount === realmQuests.length && realmQuests.length > 0;

      const card = document.createElement('div');
      card.className = `p-6 bg-neutral-900 border-4 border-neutral-700 shadow-[6px_6px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#000] transition-all cursor-pointer relative overflow-hidden group select-none flex flex-col justify-between`;
      card.style.borderLeftColor = realm.themeColor;
      card.style.borderLeftWidth = '12px';

      card.innerHTML = `
        <div>
          <div class="flex items-start justify-between mb-4">
            <div class="text-4xl p-2 bg-neutral-950 border-2 border-neutral-700 shadow-[2px_2px_0px_0px_#000]">${realm.icon}</div>
            <span class="text-xs font-bold px-2.5 py-1 ${isComplete ? 'bg-emerald-950 text-emerald-400 border-2 border-emerald-500' : 'bg-neutral-800 text-neutral-300 border-2 border-neutral-600'}">
              ${isComplete ? '👑 COMPLETED' : `${completedCount}/${realmQuests.length} SELESAI`}
            </span>
          </div>
          <h3 class="text-xl font-black text-white mb-2 group-hover:text-amber-400 transition-colors">${realm.name}</h3>
          <p class="text-sm text-neutral-400 mb-6 leading-relaxed">${realm.description}</p>
        </div>
        <button type="button" class="btn-enter-realm w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-black font-black border-2 border-black shadow-[3px_3px_0px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all cursor-pointer">
          MASUK REALM ➔
        </button>
      `;

      // Enter realm handler
      card.addEventListener('click', () => {
        sound.playClick();
        selectRealm(realm);
      });

      realmsContainer.appendChild(card);
    });
  }

  // Select Realm & Open Quest List
  function selectRealm(realm) {
    currentSelectedRealmId = realm.id;
    switchView('quests');
    renderQuests(realm.id);
  }

  // Render Quests List of a Realm
  function renderQuests(realmId) {
    currentSelectedRealmId = realmId;
    const realm = window.REALMS.find(r => r.id === realmId) || window.REALMS[0];
    const realmQuests = window.QUESTS.filter(q => q.realmId === realmId);
    const completedCount = realmQuests.filter(q => state.state.completedQuests[q.id]).length;

    // Update Realm Header Banner
    if (currentRealmIcon) currentRealmIcon.textContent = realm.icon;
    if (currentRealmTitle) currentRealmTitle.textContent = realm.name;
    if (currentRealmDesc) currentRealmDesc.textContent = realm.description;
    if (currentRealmProgress) {
      currentRealmProgress.textContent = `${completedCount}/${realmQuests.length} QUEST SELESAI`;
    }

    if (!questsContainer) return;
    questsContainer.innerHTML = '';

    realmQuests.forEach((quest, index) => {
      const isUnlocked = state.isQuestUnlocked(quest, window.QUESTS);
      const isCompleted = !!state.state.completedQuests[quest.id];

      const qCard = document.createElement('div');
      qCard.className = `p-6 border-4 shadow-[6px_6px_0px_0px_#000] flex flex-col justify-between transition-all select-none ${
        isUnlocked
          ? (isCompleted ? 'bg-neutral-900 border-emerald-500 hover:translate-x-1 hover:translate-y-1 cursor-pointer' : 'bg-neutral-900 border-neutral-700 hover:translate-x-1 hover:translate-y-1 cursor-pointer')
          : 'bg-neutral-950 border-neutral-800 opacity-60 cursor-not-allowed'
      }`;

      qCard.innerHTML = `
        <div>
          <div class="flex justify-between items-center mb-3">
            <span class="text-xs font-black px-2 py-1 ${
              quest.isBoss ? 'bg-red-950 text-red-400 border-2 border-red-600' : 'bg-neutral-800 text-neutral-300 border-2 border-neutral-600'
            }">
              ${quest.isBoss ? '🔥 BOSS BATTLE' : quest.difficulty}
            </span>
            <span class="text-xs font-bold px-2 py-0.5 border ${
              isCompleted 
                ? 'bg-emerald-950 text-emerald-400 border-emerald-500' 
                : (isUnlocked ? 'bg-amber-950 text-amber-400 border-amber-500' : 'bg-neutral-900 text-neutral-600 border-neutral-800')
            }">
              ${isCompleted ? '✅ SELESAI' : (isUnlocked ? '⚔️ TERSEDIA' : '🔒 TERKUNCI')}
            </span>
          </div>
          <h4 class="text-lg font-black text-white mb-2">${quest.title}</h4>
          <p class="text-xs text-neutral-400 mb-4">Target Musuh: <span class="text-red-400 font-bold">${quest.enemy}</span> (HP: ${quest.enemyHp})</p>
        </div>
        <button type="button" ${!isUnlocked ? 'disabled' : ''} class="w-full py-2.5 font-black border-2 shadow-[3px_3px_0px_0px_#000] cursor-pointer ${
          isUnlocked 
            ? (isCompleted
                ? 'bg-emerald-500 hover:bg-emerald-400 text-black border-black'
                : (quest.isBoss ? 'bg-red-600 hover:bg-red-500 text-white border-black' : 'bg-amber-400 hover:bg-amber-300 text-black border-black'))
            : 'bg-neutral-800 text-neutral-600 border-neutral-700 cursor-not-allowed'
        }">
          ${isUnlocked ? (isCompleted ? 'MAIN LAGI ↺' : (quest.isBoss ? 'LAWAN BOSS ➔' : 'MULAI QUEST ➔')) : '🔒 TERKUNCI'}
        </button>
      `;

      if (isUnlocked) {
        qCard.addEventListener('click', (e) => {
          sound.playClick();
          startBattle(quest);
        });
      }

      questsContainer.appendChild(qCard);
    });
  }

  // Start Battle Mode
  function startBattle(quest) {
    currentActiveQuest = quest;
    currentEnemyMaxHp = quest.enemyHp;
    currentEnemyCurrentHp = quest.enemyHp;

    switchView('battle');

    if (questTitleEl) questTitleEl.textContent = quest.title;
    if (questDescEl) questDescEl.innerHTML = quest.description;
    if (enemyNameEl) enemyNameEl.textContent = quest.enemy;
    if (enemyHpEl) enemyHpEl.textContent = currentEnemyCurrentHp;
    if (enemyMaxHpEl) enemyMaxHpEl.textContent = currentEnemyMaxHp;
    if (enemyHpBarEl) enemyHpBarEl.style.width = '100%';

    // Load draft or initial code
    const draft = state.getDraft(quest.id);
    if (codeEditorEl) codeEditorEl.value = draft !== null ? draft : quest.initialCode;
    if (consoleOutputEl) consoleOutputEl.textContent = '// Terminal output ready...\n';
    if (hintBox) hintBox.classList.add('hidden');
  }

  // Back from Quests List to Realms List
  if (btnBackToRealmSelect) {
    btnBackToRealmSelect.addEventListener('click', () => {
      sound.playClick();
      switchView('realms');
      renderRealms();
    });
  }

  // Back from Battle to Quests List
  if (btnBackToRealms) {
    btnBackToRealms.addEventListener('click', () => {
      sound.playClick();
      switchView('quests');
      renderQuests(currentSelectedRealmId);
    });
  }

  // Code Editor: Tab key & Ctrl+Alt+N & Ctrl+Enter support
  if (codeEditorEl) {
    codeEditorEl.addEventListener('keydown', (e) => {
      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = codeEditorEl.selectionStart;
        const end = codeEditorEl.selectionEnd;
        codeEditorEl.value = codeEditorEl.value.substring(0, start) + '  ' + codeEditorEl.value.substring(end);
        codeEditorEl.selectionStart = codeEditorEl.selectionEnd = start + 2;
      } else if (isCtrlOrCmd && e.altKey && (e.key === 'n' || e.key === 'N')) {
        e.preventDefault();
        if (btnRunCode && !btnRunCode.disabled) {
          btnRunCode.click();
        }
      } else if (isCtrlOrCmd && !e.altKey && e.key === 'Enter') {
        e.preventDefault();
        if (btnRunCode && !btnRunCode.disabled) {
          btnRunCode.click();
        }
      }
    });
  }

  // Reset Code Button
  if (btnResetCode) {
    btnResetCode.addEventListener('click', () => {
      if (!currentActiveQuest || !codeEditorEl) return;
      sound.playClick();
      if (confirm('Reset kode ke template awal quest ini?')) {
        codeEditorEl.value = currentActiveQuest.initialCode;
        state.saveDraft(currentActiveQuest.id, currentActiveQuest.initialCode);
      }
    });
  }

  // Run Code Execution
  if (btnRunCode) {
    btnRunCode.addEventListener('click', async () => {
      if (!currentActiveQuest) return;
      sound.playAttack();
      btnRunCode.disabled = true;
      btnRunCode.textContent = 'EXECUTING...';

      const code = codeEditorEl ? codeEditorEl.value : '';
      state.saveDraft(currentActiveQuest.id, code);

      const execResult = await runner.run(code);
      let logText = execResult.logs.length > 0 ? execResult.logs.join('\n') + '\n' : '';

      if (!execResult.success) {
        sound.playError();
        sound.playDamage();
        if (consoleOutputEl) consoleOutputEl.textContent = logText + `[ERROR] ${execResult.error}`;
        btnRunCode.disabled = false;
        btnRunCode.textContent = 'JALANKAN KODE (RUN) ⚡';

        // Damage penalty
        const dmg = currentActiveQuest.isBoss ? 30 : 15;
        const dmgRes = state.takeDamage(dmg);
        updateHUD();

        if (dmgRes.shielded) {
          alert('🛡️ Syntax Shield aktif! Kerusakan dari error kode berhasil diserap.');
        } else {
          alert(`❌ Kode Error! Kamu terkena ${dmg} damage dari serangan balik ${currentActiveQuest.enemy}.`);
        }

        if (state.state.player.hp <= 0 || dmgRes.isDead) {
          if (modalDefeat) modalDefeat.classList.remove('hidden');
        }
        return;
      }

      // Validate result
      const validation = currentActiveQuest.validate(execResult.result);

      if (validation.success) {
        sound.playCrit();
        sound.playVictory();
        currentEnemyCurrentHp = 0;
        if (enemyHpEl) enemyHpEl.textContent = 0;
        if (enemyHpBarEl) enemyHpBarEl.style.width = '0%';
        if (consoleOutputEl) {
          consoleOutputEl.textContent = logText + `[SUCCESS] Output valid: ${JSON.stringify(execResult.result)}\n⚡ Monster ${currentActiveQuest.enemy} dikalahkan!`;
        }

        // Reward player & show Victory Modal
        setTimeout(() => {
          const reward = state.markQuestComplete(
            currentActiveQuest.id,
            currentActiveQuest.xpReward,
            currentActiveQuest.coinReward,
            currentActiveQuest.isBoss
          );

          updateHUD();

          if (vicRewardXp) vicRewardXp.textContent = `+${reward.earnedXp} XP`;
          if (vicRewardCoins) vicRewardCoins.textContent = `+${reward.earnedCoins} ByteCoins`;
          if (modalVictory) modalVictory.classList.remove('hidden');

          if (reward.leveledUp) {
            sound.playLevelUp();
            alert(`🎉 LEVEL UP! Kamu naik ke Level ${reward.currentLevel}! HP maksimum bertambah.`);
          }
        }, 500);

      } else {
        sound.playError();
        sound.playDamage();
        if (consoleOutputEl) {
          consoleOutputEl.textContent = logText + `[VALIDASI GAGAL] ${validation.message}\n(Hasil return: ${JSON.stringify(execResult.result)})`;
        }
        
        const dmg = 10;
        const dmgRes = state.takeDamage(dmg);
        updateHUD();
        alert(`⚠️ Validasi Belum Tepat: ${validation.message}. Terkena ${dmg} damage!`);
      }

      btnRunCode.disabled = false;
      btnRunCode.textContent = 'JALANKAN KODE (RUN) ⚡';
    });
  }

  // Hint Button
  if (btnHint) {
    btnHint.addEventListener('click', () => {
      sound.playClick();
      if (!currentActiveQuest) return;

      if (state.state.inventory.hintScroll > 0) {
        state.state.inventory.hintScroll--;
        updateHUD();
        if (hintTextEl) hintTextEl.innerHTML = currentActiveQuest.hint;
        if (hintBox) hintBox.classList.remove('hidden');
      } else {
        if (confirm('Kamu tidak punya Hint Scroll! Beli 1 Hint Scroll seharga 25 ByteCoins di Shop?')) {
          const buyRes = state.buyItem('hintScroll', 25);
          if (buyRes.success) {
            state.state.inventory.hintScroll--;
            updateHUD();
            if (hintTextEl) hintTextEl.innerHTML = currentActiveQuest.hint;
            if (hintBox) hintBox.classList.remove('hidden');
          } else {
            alert(buyRes.reason);
          }
        }
      }
    });
  }

  // Next Quest Modal Button
  if (btnNextQuest) {
    btnNextQuest.addEventListener('click', () => {
      sound.playClick();
      if (modalVictory) modalVictory.classList.add('hidden');

      const realmQuests = window.QUESTS.filter(q => q.realmId === currentSelectedRealmId);
      const currentIndex = realmQuests.findIndex(q => q.id === (currentActiveQuest ? currentActiveQuest.id : ''));

      if (currentIndex !== -1 && currentIndex < realmQuests.length - 1) {
        const nextQuest = realmQuests[currentIndex + 1];
        startBattle(nextQuest);
      } else {
        alert('🎉 Selamat! Seluruh pertempuran di Realm ini telah kamu selesaikan!');
        switchView('quests');
        renderQuests(currentSelectedRealmId);
      }
    });
  }

  // Victory Modal: Back to Quests
  if (btnVicBackQuests) {
    btnVicBackQuests.addEventListener('click', () => {
      sound.playClick();
      if (modalVictory) modalVictory.classList.add('hidden');
      switchView('quests');
      renderQuests(currentSelectedRealmId);
    });
  }

  // Defeat Modal: Retry Quest
  if (btnRetryQuest) {
    btnRetryQuest.addEventListener('click', () => {
      sound.playClick();
      if (modalDefeat) modalDefeat.classList.add('hidden');
      state.heal(50);
      updateHUD();
      if (currentActiveQuest) {
        startBattle(currentActiveQuest);
      }
    });
  }

  // Defeat Modal: Back to Quests
  if (btnDefeatBackQuests) {
    btnDefeatBackQuests.addEventListener('click', () => {
      sound.playClick();
      if (modalDefeat) modalDefeat.classList.add('hidden');
      switchView('quests');
      renderQuests(currentSelectedRealmId);
    });
  }

  // Toggle Unlock All Mode
  if (btnToggleUnlock) {
    btnToggleUnlock.addEventListener('click', () => {
      sound.playClick();
      const isUnlocked = state.toggleUnlockAll();
      updateHUD();
      alert(isUnlocked ? '🔓 SEMUA REALM & QUEST TERBUKA! Kamu bebas masuk dan mencoba quest mana saja.' : '🔒 Mode progresif diaktifkan kembali.');
      if (questsView && !questsView.classList.contains('hidden')) {
        renderQuests(currentSelectedRealmId);
      } else {
        renderRealms();
      }
    });
  }

  // Shop Modals
  if (btnOpenShop) {
    btnOpenShop.addEventListener('click', () => {
      sound.playClick();
      if (shopCoins) shopCoins.textContent = state.state.player.coins;
      if (modalShop) modalShop.classList.remove('hidden');
    });
  }

  if (btnCloseShop) {
    btnCloseShop.addEventListener('click', () => {
      sound.playClick();
      if (modalShop) modalShop.classList.add('hidden');
    });
  }

  if (btnBuyPotion) {
    btnBuyPotion.addEventListener('click', () => {
      sound.playClick();
      const res = state.buyItem('potion', 30);
      if (res.success) {
        alert('Berhasil membeli Mana Potion!');
        updateHUD();
        if (shopCoins) shopCoins.textContent = state.state.player.coins;
      } else {
        alert(res.reason);
      }
    });
  }

  if (btnBuyShield) {
    btnBuyShield.addEventListener('click', () => {
      sound.playClick();
      const res = state.buyItem('shield', 50);
      if (res.success) {
        alert('Berhasil membeli Syntax Shield!');
        updateHUD();
        if (shopCoins) shopCoins.textContent = state.state.player.coins;
      } else {
        alert(res.reason);
      }
    });
  }

  if (btnBuyHint) {
    btnBuyHint.addEventListener('click', () => {
      sound.playClick();
      const res = state.buyItem('hintScroll', 25);
      if (res.success) {
        alert('Berhasil membeli Hint Scroll!');
        updateHUD();
        if (shopCoins) shopCoins.textContent = state.state.player.coins;
      } else {
        alert(res.reason);
      }
    });
  }

  // Inventory Quick Use
  if (btnUsePotion) {
    btnUsePotion.addEventListener('click', () => {
      sound.playClick();
      const res = state.useItem('potion');
      if (res.success) {
        alert(res.message);
        updateHUD();
      } else {
        alert(res.reason);
      }
    });
  }

  if (btnUseShield) {
    btnUseShield.addEventListener('click', () => {
      sound.playClick();
      const res = state.useItem('shield');
      if (res.success) {
        alert(res.message);
        updateHUD();
      } else {
        alert(res.reason);
      }
    });
  }

  if (btnUseHint) {
    btnUseHint.addEventListener('click', () => {
      sound.playClick();
      alert(`📜 Kamu memiliki ${state.state.inventory.hintScroll} Hint Scroll. Gunakan saat berada di pertempuran quest untuk meminta bantuan petunjuk.`);
    });
  }

  // Main Nav Tabs
  if (navTabMateri) {
    navTabMateri.addEventListener('click', () => {
      sound.playClick();
      switchMainMode('materi');
    });
  }

  if (navTabRpg) {
    navTabRpg.addEventListener('click', () => {
      sound.playClick();
      switchMainMode('rpg');
    });
  }

  if (navTabPlayground) {
    navTabPlayground.addEventListener('click', () => {
      sound.playClick();
      switchMainMode('playground');
    });
  }

  // Global listener for Ctrl+Alt+N in Battle Arena
  window.addEventListener('keydown', (e) => {
    const isCtrlOrCmd = e.ctrlKey || e.metaKey;
    if (isCtrlOrCmd && e.altKey && (e.key === 'n' || e.key === 'N')) {
      if (battleView && !battleView.classList.contains('hidden') && btnRunCode && !btnRunCode.disabled) {
        e.preventDefault();
        btnRunCode.click();
      }
    }
  });

  // Global Exports
  window.updatePlayerHUD = updateHUD;
  window.switchMainMode = switchMainMode;

  // Sound Toggle
  if (elSoundToggle) {
    elSoundToggle.addEventListener('click', () => {
      sound.setMuted(!sound.isMuted());
      updateHUD();
      if (!sound.isMuted()) sound.playClick();
    });
  }

  // Initial Load
  updateHUD();
  renderRealms();
});
