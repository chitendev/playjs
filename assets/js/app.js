/**
 * JS HACKER - Core UI Controller & Game Loop
 */

document.addEventListener('DOMContentLoaded', () => {
  // References
  const state = window.gameState;
  const sound = window.sound;
  const runner = window.codeRunner;

  // DOM Elements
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

  // Realm & Quests DOM
  const realmsContainer = document.getElementById('realms-container');
  const questsContainer = document.getElementById('quests-container');
  let currentRealmTitle = document.getElementById('current-realm-title');

  // Battle Arena DOM
  const battleView = document.getElementById('battle-view');
  const realmSelectView = document.getElementById('realm-select-view');
  const questTitleEl = document.getElementById('quest-title');
  const questDescEl = document.getElementById('quest-desc');
  const enemyNameEl = document.getElementById('enemy-name');
  const enemyHpEl = document.getElementById('enemy-hp');
  const enemyMaxHpEl = document.getElementById('enemy-max-hp');
  const enemyHpBarEl = document.getElementById('enemy-hp-bar');
  const codeEditorEl = document.getElementById('code-editor');
  const consoleOutputEl = document.getElementById('console-output');
  const btnRunCode = document.getElementById('btn-run-code');
  const btnHint = document.getElementById('btn-hint');
  const btnBackToRealms = document.getElementById('btn-back-to-realms');
  const hintBox = document.getElementById('hint-box');
  const hintTextEl = document.getElementById('hint-text');

  // Modals
  const modalVictory = document.getElementById('modal-victory');
  const vicRewardXp = document.getElementById('vic-reward-xp');
  const vicRewardCoins = document.getElementById('vic-reward-coins');
  const btnNextQuest = document.getElementById('btn-next-quest');

  const modalDefeat = document.getElementById('modal-defeat');
  const btnRetryQuest = document.getElementById('btn-retry-quest');

  const modalShop = document.getElementById('modal-shop');
  const btnOpenShop = document.getElementById('btn-open-shop');
  const btnCloseShop = document.getElementById('btn-close-shop');
  const btnBuyPotion = document.getElementById('btn-buy-potion');
  const btnBuyShield = document.getElementById('btn-buy-shield');
  const btnBuyHint = document.getElementById('btn-buy-hint');
  const shopCoins = document.getElementById('shop-coins');

  const btnUsePotion = document.getElementById('btn-use-potion');
  const btnUseShield = document.getElementById('btn-use-shield');

  let currentActiveQuest = null;
  let currentSelectedRealmId = null;
  let currentEnemyMaxHp = 100;
  let currentEnemyCurrentHp = 100;

  // Initialize UI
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

    // Sound icon
    if (elSoundToggle) elSoundToggle.textContent = sound.isMuted() ? '🔇 MUTED' : '🔊 AUDIO ON';
  }

  // Render Realms List
  function renderRealms() {
    if (!realmsContainer) return;
    realmsContainer.innerHTML = '';
    window.REALMS.forEach(realm => {
      const realmQuests = window.QUESTS.filter(q => q.realmId === realm.id);
      const completedCount = realmQuests.filter(q => state.state.completedQuests[q.id]).length;
      const isComplete = completedCount === realmQuests.length;

      const card = document.createElement('div');
      card.className = `p-6 bg-neutral-900 border-4 border-neutral-700 shadow-[6px_6px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#000] transition-all cursor-pointer relative overflow-hidden`;
      card.style.borderLeftColor = realm.themeColor;
      card.style.borderLeftWidth = '12px';

      card.innerHTML = `
        <div class="flex items-start justify-between">
          <div class="text-4xl mb-3">${realm.icon}</div>
          <span class="text-xs font-bold px-2 py-1 bg-neutral-800 border-2 border-neutral-600 text-neutral-300">
            ${completedCount}/${realmQuests.length} COMPLETED
          </span>
        </div>
        <h3 class="text-xl font-black text-white mb-2">${realm.name}</h3>
        <p class="text-sm text-neutral-400 mb-4">${realm.description}</p>
        <button class="w-full py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-bold border-2 border-neutral-600 shadow-[3px_3px_0px_0px_#000]">
          ENTER REALM ➔
        </button>
      `;

      card.addEventListener('click', () => {
        sound.playClick();
        selectRealm(realm);
      });

      realmsContainer.appendChild(card);
    });
  }

  function selectRealm(realm) {
    currentSelectedRealmId = realm.id;
    if (currentRealmTitle) {
      currentRealmTitle.textContent = realm.name;
    }
    realmSelectView.classList.add('hidden');
    questsContainer.classList.remove('hidden');
    renderQuests(realm.id);
  }

  function renderQuests(realmId) {
    currentSelectedRealmId = realmId;
    const realm = window.REALMS.find(r => r.id === realmId);
    const realmName = realm ? realm.name : 'DAFTAR QUEST';
    const realmDesc = realm ? realm.description : 'Selesaikan quest secara bertahap untuk menaklukkan realm ini!';

    questsContainer.innerHTML = `
      <div class="col-span-full mb-2 bg-neutral-900 border-4 border-neutral-700 p-6 shadow-[6px_6px_0px_0px_#000] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <button id="btn-back-realms-list" class="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-bold border-2 border-neutral-600 shadow-[3px_3px_0px_0px_#000] text-xs mb-3 inline-flex items-center gap-1 cursor-pointer">
            ← KEMBALI KE PILIH REALM
          </button>
          <h2 id="current-realm-title" class="text-2xl md:text-3xl font-black text-amber-400 uppercase">${realmName}</h2>
          <p class="text-neutral-400 text-xs md:text-sm mt-1">${realmDesc}</p>
        </div>
      </div>
    `;

    // Re-bind currentRealmTitle reference
    currentRealmTitle = document.getElementById('current-realm-title');

    const btnBackRealmsList = document.getElementById('btn-back-realms-list');
    if (btnBackRealmsList) {
      btnBackRealmsList.addEventListener('click', () => {
        sound.playClick();
        questsContainer.classList.add('hidden');
        realmSelectView.classList.remove('hidden');
        renderRealms();
      });
    }

    const realmQuests = window.QUESTS.filter(q => q.realmId === realmId);
    realmQuests.forEach((quest, index) => {
      const isUnlocked = state.isQuestUnlocked(quest, window.QUESTS);
      const isCompleted = !!state.state.completedQuests[quest.id];

      const qCard = document.createElement('div');
      qCard.className = `p-6 border-4 shadow-[6px_6px_0px_0px_#000] flex flex-col justify-between transition-all ${
        isUnlocked ? (isCompleted ? 'bg-neutral-900 border-emerald-500' : 'bg-neutral-900 border-neutral-700 hover:translate-x-1 hover:translate-y-1') : 'bg-neutral-950 border-neutral-800 opacity-60 cursor-not-allowed'
      }`;

      qCard.innerHTML = `
        <div>
          <div class="flex justify-between items-center mb-3">
            <span class="text-xs font-black px-2 py-1 ${
              quest.isBoss ? 'bg-red-950 text-red-400 border-2 border-red-600' : 'bg-neutral-800 text-neutral-300 border-2 border-neutral-600'
            }">
              ${quest.isBoss ? '🔥 BOSS BATTLE' : quest.difficulty}
            </span>
            <span class="text-sm font-bold ${isCompleted ? 'text-emerald-400' : 'text-neutral-500'}">
              ${isCompleted ? '✅ CLEARED' : (isUnlocked ? '⚔️ READY' : '🔒 LOCKED')}
            </span>
          </div>
          <h4 class="text-lg font-black text-white mb-2">${quest.title}</h4>
          <p class="text-xs text-neutral-400 mb-4">Target Musuh: <span class="text-red-400 font-bold">${quest.enemy}</span> (HP: ${quest.enemyHp})</p>
        </div>
        <button ${!isUnlocked ? 'disabled' : ''} class="w-full py-2 font-black border-2 shadow-[3px_3px_0px_0px_#000] ${
          isUnlocked 
            ? (quest.isBoss ? 'bg-red-600 hover:bg-red-500 text-white border-black' : 'bg-amber-400 hover:bg-amber-300 text-black border-black')
            : 'bg-neutral-800 text-neutral-600 border-neutral-700 cursor-not-allowed'
        }">
          ${isUnlocked ? (quest.isBoss ? 'LAWAN BOSS ➔' : 'MULAI QUEST ➔') : 'TERKUNCI'}
        </button>
      `;

      if (isUnlocked) {
        const btnStart = qCard.querySelector('button');
        if (btnStart) {
          btnStart.addEventListener('click', () => {
            sound.playClick();
            startBattle(quest);
          });
        }
      }

      questsContainer.appendChild(qCard);
    });
  }

  // Start Battle
  function startBattle(quest) {
    currentActiveQuest = quest;
    currentEnemyMaxHp = quest.enemyHp;
    currentEnemyCurrentHp = quest.enemyHp;

    realmSelectView.classList.add('hidden');
    questsContainer.classList.add('hidden');
    battleView.classList.remove('hidden');

    if (questTitleEl) questTitleEl.textContent = quest.title;
    if (questDescEl) questDescEl.innerHTML = quest.description;
    if (enemyNameEl) enemyNameEl.textContent = quest.enemy;
    if (enemyHpEl) enemyHpEl.textContent = currentEnemyCurrentHp;
    if (enemyMaxHpEl) enemyMaxHpEl.textContent = currentEnemyMaxHp;
    if (enemyHpBarEl) enemyHpBarEl.style.width = '100%';

    // Load draft or initial code
    const draft = state.getDraft(quest.id);
    if (codeEditorEl) codeEditorEl.value = draft !== null ? draft : quest.initialCode;
    if (consoleOutputEl) consoleOutputEl.textContent = '// Console output will appear here...\n';
    if (hintBox) hintBox.classList.add('hidden');
  }

  // Run Code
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

        // Player takes damage on failure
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
        if (consoleOutputEl) consoleOutputEl.textContent = logText + `[SUCCESS] Output valid: ${JSON.stringify(execResult.result)}\n⚡ Monster ${currentActiveQuest.enemy} dikalahkan!`;

        // Mark complete & reward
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
        if (consoleOutputEl) consoleOutputEl.textContent = logText + `[VALIDASI GAGAL] ${validation.message}\n(Hasil return: ${JSON.stringify(execResult.result)})`;
        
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

  // Back to Realms / Quest list
  if (btnBackToRealms) {
    btnBackToRealms.addEventListener('click', () => {
      sound.playClick();
      battleView.classList.add('hidden');
      if (currentActiveQuest && currentActiveQuest.realmId) {
        questsContainer.classList.remove('hidden');
        renderQuests(currentActiveQuest.realmId);
      } else if (currentSelectedRealmId) {
        questsContainer.classList.remove('hidden');
        renderQuests(currentSelectedRealmId);
      } else {
        realmSelectView.classList.remove('hidden');
        renderRealms();
      }
    });
  }

  // Next Quest Modal Button
  if (btnNextQuest) {
    btnNextQuest.addEventListener('click', () => {
      sound.playClick();
      modalVictory.classList.add('hidden');
      battleView.classList.add('hidden');
      if (currentActiveQuest && currentActiveQuest.realmId) {
        questsContainer.classList.remove('hidden');
        renderQuests(currentActiveQuest.realmId);
      } else if (currentSelectedRealmId) {
        questsContainer.classList.remove('hidden');
        renderQuests(currentSelectedRealmId);
      } else {
        realmSelectView.classList.remove('hidden');
        renderRealms();
      }
    });
  }

  // Retry Quest on Defeat
  if (btnRetryQuest) {
    btnRetryQuest.addEventListener('click', () => {
      sound.playClick();
      modalDefeat.classList.add('hidden');
      state.heal(50); // heal player for retry
      updateHUD();
      if (currentActiveQuest) {
        startBattle(currentActiveQuest);
      }
    });
  }

  // Shop Modals
  if (btnOpenShop) {
    btnOpenShop.addEventListener('click', () => {
      sound.playClick();
      if (shopCoins) shopCoins.textContent = state.state.player.coins;
      modalShop.classList.remove('hidden');
    });
  }

  if (btnCloseShop) {
    btnCloseShop.addEventListener('click', () => {
      sound.playClick();
      modalShop.classList.add('hidden');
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
      alert(`📜 Kamu memiliki ${state.state.inventory.hintScroll} Hint Scroll. Gunakan saat berada di pertempuran quest untuk meminta bantuan hint jawaban.`);
    });
  }

  // Sound Toggle
  if (elSoundToggle) {
    elSoundToggle.addEventListener('click', () => {
      sound.setMuted(!sound.isMuted());
      updateHUD();
      if (!sound.isMuted()) sound.playClick();
    });
  }

  // Initial render
  updateHUD();
  renderRealms();
});
