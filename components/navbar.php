<!-- TOP HEADER / HUD NAVBAR -->
<header class="bg-neutral-900 border-b-4 border-neutral-700 px-4 py-3 sticky top-0 z-50 shadow-[0px_4px_0px_0px_#000]">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <!-- Logo / Title playjs -->
        <div class="flex items-center gap-3">
            <a href="index.php" class="flex items-center gap-3 group select-none">
                <div class="w-10 h-10 border-2 border-black bg-amber-400 p-0.5 shadow-[3px_3px_0px_0px_#000] rotate-[-2deg] group-hover:rotate-0 transition-transform flex items-center justify-center overflow-hidden">
                    <img src="assets/images/logo.svg" alt="playjs logo" class="w-full h-full object-contain">
                </div>
                <div class="flex flex-col">
                    <span class="font-heading font-black text-2xl tracking-wider text-amber-400 group-hover:text-amber-300 transition-colors drop-shadow-[2px_2px_0px_#000]">
                        <?= htmlspecialchars($siteName ?? 'playjs') ?>
                    </span>
                    <span class="text-[10px] font-bold text-neutral-400 tracking-widest uppercase -mt-1">
                        BYTE SLAYER RPG
                    </span>
                </div>
            </a>
        </div>

        <!-- Player Status HUD -->
        <div class="flex flex-wrap items-center gap-3 text-xs md:text-sm font-bold">
            <!-- Title & Level -->
            <div class="bg-neutral-800 px-3 py-1.5 border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] flex items-center gap-2">
                <span id="player-title" class="text-amber-400">Script Novice</span>
                <span id="player-level" class="bg-black px-2 py-0.5 text-white border border-neutral-700">LVL 1</span>
            </div>

            <!-- XP Bar -->
            <div class="bg-neutral-800 px-3 py-1.5 border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] flex items-center gap-2">
                <span>XP</span>
                <div class="w-24 bg-neutral-950 h-3 border border-neutral-700 overflow-hidden relative">
                    <div id="player-xp-bar" class="bg-cyan-400 h-full w-0 transition-all duration-300"></div>
                </div>
                <span id="player-xp-text" class="text-[10px] text-neutral-400">0 / 100</span>
            </div>

            <!-- HP -->
            <div class="bg-neutral-800 px-3 py-1.5 border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] flex items-center gap-2">
                <span>❤️ HP</span>
                <span id="player-hp" class="text-red-400 font-black">100</span>/<span id="player-hp-max">100</span>
                <div class="w-16 bg-neutral-950 h-3 border border-neutral-700 overflow-hidden relative hidden sm:block">
                    <div id="player-hp-bar" class="bg-red-500 h-full w-full transition-all duration-300"></div>
                </div>
            </div>

            <!-- Coins -->
            <div class="bg-neutral-800 px-3 py-1.5 border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] flex items-center gap-1">
                <span>🪙</span>
                <span id="player-coins" class="text-amber-400 font-black">50</span>
            </div>

            <!-- Streak -->
            <div class="bg-neutral-800 px-3 py-1.5 border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] flex items-center gap-1">
                <span>🔥</span>
                <span id="player-streak" class="text-orange-400 font-black">0</span>
            </div>
        </div>

        <!-- Quick Actions / Shop / Audio Toggle -->
        <div class="flex items-center gap-2">
            <!-- Inventory Quick Items -->
            <button id="btn-use-potion" class="px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] text-emerald-400 cursor-pointer" title="Gunakan Mana Potion (+50 HP)">
                🧪 Potion (<span id="inv-potion">2</span>)
            </button>
            <button id="btn-use-shield" class="px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] text-cyan-400 cursor-pointer" title="Gunakan Syntax Shield">
                🛡️ Shield (<span id="inv-shield">0</span>)
            </button>
            <button id="btn-use-hint" class="px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] text-amber-300 hidden sm:inline-block cursor-pointer" title="Hint Scroll Tersedia">
                📜 Hint (<span id="inv-hint">1</span>)
            </button>
            <button id="btn-toggle-unlock" class="px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] text-purple-400 cursor-pointer" title="Buka Semua Realm & Quest">
                🔓 BUKA SEMUA
            </button>
            <button id="btn-open-shop" class="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-black font-black border-2 border-black shadow-[2px_2px_0px_0px_#000] cursor-pointer">
                🛒 SHOP
            </button>
            <button id="sound-toggle" class="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white font-bold border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] cursor-pointer">
                🔊 AUDIO ON
            </button>
        </div>

    </div>

    <!-- Navigation Mode Tabs -->
    <div class="max-w-7xl mx-auto mt-3 pt-3 border-t-2 border-neutral-800 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2 overflow-x-auto py-1">
            <button id="nav-tab-materi" class="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white text-xs md:text-sm font-bold border-2 border-neutral-700 shadow-[2px_2px_0px_0px_#000] cursor-pointer flex items-center gap-2 transition-all">
                <span>📚</span> MATERI BELAJAR
            </button>
            <button id="nav-tab-rpg" class="px-4 py-2 bg-amber-400 text-black text-xs md:text-sm font-black border-2 border-black shadow-[3px_3px_0px_0px_#fff] cursor-pointer flex items-center gap-2 transition-all">
                <span>⚔️</span> LATIHAN & TANTANGAN (RPG)
            </button>
            <button id="nav-tab-playground" class="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white text-xs md:text-sm font-bold border-2 border-neutral-700 shadow-[2px_2px_0px_0px_#000] cursor-pointer flex items-center gap-2 transition-all">
                <span>⚡</span> PLAYGROUND JS (EDITOR)
                <span class="bg-cyan-900/60 text-cyan-300 px-1.5 py-0.5 rounded text-[10px] font-mono border border-cyan-600">Ctrl+Alt+N</span>
            </button>
        </div>

        <div class="hidden lg:flex items-center gap-3 text-xs text-neutral-400">
            <span class="flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Runner Ready</span>
            </span>
            <span class="text-neutral-600">|</span>
            <span class="font-mono text-[11px] text-amber-400 bg-black/40 px-2 py-1 border border-neutral-800">
                Shortcut Run: <strong>Ctrl + Alt + N</strong>
            </span>
        </div>
    </div>
</header>
