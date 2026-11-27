/**
 * JS HACKER - Game State Management & Persistence
 */

const STORAGE_KEY = 'PLAYJS_HACKER_SAVE_V1';

class GameState {
  constructor() {
    this.defaults = {
      player: {
        name: 'ROOT_RUNNER',
        title: 'Script Novice',
        level: 1,
        xp: 0,
        xpToNext: 100,
        hp: 100,
        maxHp: 100,
        coins: 50,
        streak: 0,
        bestStreak: 0,
        shieldActive: false
      },
      inventory: {
        potion: 2,       // heals 50 HP
        hintScroll: 1,   // free hint unlock
        shield: 0        // protects against 1 failed run penalty
      },
      badges: [],
      completedQuests: {}, // questId: { completed: true, stars: 3, timestamp: ... }
      currentRealm: 'realm-1',
      activeQuestId: 'q-1-1',
      codeDrafts: {},      // questId: savedCode
      settings: {
        sound: true,
        crtOverlay: false,
        theme: 'brutalist-dark'
      },
      stats: {
        totalSubmissions: 0,
        totalBugsFixed: 0,
        bossesDefeated: 0,
        damageDealt: 0
      },
      unlockAllQuests: false
    };

    this.state = this.load();
  }

  load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...this.defaults,
          ...parsed,
          player: { ...this.defaults.player, ...(parsed.player || {}) },
          inventory: { ...this.defaults.inventory, ...(parsed.inventory || {}) },
          settings: { ...this.defaults.settings, ...(parsed.settings || {}) },
          stats: { ...this.defaults.stats, ...(parsed.stats || {}) }
        };
      }
    } catch (e) {
      console.warn('Could not load saved game state, using defaults', e);
    }
    return JSON.parse(JSON.stringify(this.defaults));
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error('Failed to save state to localStorage', e);
    }
  }

  reset() {
    this.state = JSON.parse(JSON.stringify(this.defaults));
    this.save();
  }

  // Player Stats Operations
  addXp(amount) {
    this.state.player.xp += amount;
    let leveledUp = false;

    while (this.state.player.xp >= this.state.player.xpToNext) {
      this.state.player.xp -= this.state.player.xpToNext;
      this.state.player.level += 1;
      this.state.player.maxHp += 15;
      this.state.player.hp = this.state.player.maxHp; // free full heal on level up
      this.state.player.xpToNext = Math.round(this.state.player.level * 120);
      leveledUp = true;
      this.updatePlayerTitle();
    }

    this.save();
    return { leveledUp, currentLevel: this.state.player.level };
  }

  updatePlayerTitle() {
    const lvl = this.state.player.level;
    if (lvl >= 15) this.state.player.title = 'Cyber Archmage';
    else if (lvl >= 12) this.state.player.title = 'Async Sovereign';
    else if (lvl >= 9) this.state.player.title = 'Prototype Slayer';
    else if (lvl >= 6) this.state.player.title = 'Closure Enchanter';
    else if (lvl >= 3) this.state.player.title = 'Syntax Raider';
    else this.state.player.title = 'Script Novice';
  }

  takeDamage(amount) {
    if (this.state.player.shieldActive) {
      this.state.player.shieldActive = false;
      this.save();
      return { damageTaken: 0, shielded: true, isDead: false };
    }

    this.state.player.hp = Math.max(0, this.state.player.hp - amount);
    this.state.player.streak = 0; // reset streak on failure
    const isDead = this.state.player.hp <= 0;

    if (isDead) {
      // Auto-revive with 40 HP so the player is never permanently stuck
      this.state.player.hp = Math.min(40, this.state.player.maxHp);
    }

    this.save();
    return { damageTaken: amount, shielded: false, isDead };
  }

  heal(amount) {
    const oldHp = this.state.player.hp;
    this.state.player.hp = Math.min(this.state.player.maxHp, this.state.player.hp + amount);
    const healed = this.state.player.hp - oldHp;
    this.save();
    return healed;
  }

  addCoins(amount) {
    this.state.player.coins += amount;
    this.save();
  }

  incrementStreak() {
    this.state.player.streak += 1;
    if (this.state.player.streak > this.state.player.bestStreak) {
      this.state.player.bestStreak = this.state.player.streak;
    }
    this.save();
    return this.state.player.streak;
  }

  // Inventory / Shop Operations
  buyItem(itemId, cost) {
    if (this.state.player.coins < cost) {
      return { success: false, reason: 'Not enough ByteCoins!' };
    }
    this.state.player.coins -= cost;
    this.state.inventory[itemId] = (this.state.inventory[itemId] || 0) + 1;
    this.save();
    return { success: true };
  }

  useItem(itemId) {
    if (!this.state.inventory[itemId] || this.state.inventory[itemId] <= 0) {
      return { success: false, reason: 'Item not in inventory!' };
    }

    if (itemId === 'potion') {
      if (this.state.player.hp >= this.state.player.maxHp) {
        return { success: false, reason: 'HP is already at maximum!' };
      }
      this.state.inventory.potion--;
      const healed = this.heal(50);
      this.save();
      return { success: true, message: `Restored ${healed} HP!` };
    }

    if (itemId === 'shield') {
      if (this.state.player.shieldActive) {
        return { success: false, reason: 'Shield is already active!' };
      }
      this.state.inventory.shield--;
      this.state.player.shieldActive = true;
      this.save();
      return { success: true, message: 'Syntax Shield activated! Next error penalty absorbed.' };
    }

    if (itemId === 'hintScroll') {
      this.state.inventory.hintScroll--;
      this.save();
      return { success: true, message: 'Hint Scroll used!' };
    }

    return { success: false, reason: 'Unknown item' };
  }

  // Quests & Code Drafts
  saveDraft(questId, code) {
    this.state.codeDrafts[questId] = code;
    this.save();
  }

  getDraft(questId) {
    return this.state.codeDrafts[questId] || null;
  }

  markQuestComplete(questId, xpReward, coinReward, isBoss = false) {
    const isFirstTime = !this.state.completedQuests[questId];
    this.state.completedQuests[questId] = {
      completed: true,
      timestamp: Date.now()
    };

    this.state.stats.totalSubmissions++;
    this.state.stats.totalBugsFixed++;
    if (isBoss) this.state.stats.bossesDefeated++;

    const earnedXp = isFirstTime ? xpReward : Math.round(xpReward * 0.3);
    const earnedCoins = isFirstTime ? coinReward : Math.round(coinReward * 0.2);

    const levelResult = this.addXp(earnedXp);
    this.addCoins(earnedCoins);
    const newStreak = this.incrementStreak();

    this.save();
    return {
      isFirstTime,
      earnedXp,
      earnedCoins,
      newStreak,
      ...levelResult
    };
  }

  toggleUnlockAll() {
    this.state.unlockAllQuests = !this.state.unlockAllQuests;
    this.save();
    return this.state.unlockAllQuests;
  }

  isQuestUnlocked(quest, allQuests) {
    if (this.state.unlockAllQuests) return true;

    // First quest of any realm is unlocked so players can enter and start any realm directly!
    if (allQuests && Array.isArray(allQuests)) {
      const realmQuests = allQuests.filter(q => q.realmId === quest.realmId);
      if (realmQuests.length > 0 && realmQuests[0].id === quest.id) {
        return true;
      }
    }

    if (!quest.requires) return true;
    return !!this.state.completedQuests[quest.requires];
  }
}

// Global Game State instance
window.gameState = new GameState();
