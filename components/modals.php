<!-- MODAL: VICTORY -->
<div id="modal-victory" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-neutral-900 border-4 border-emerald-500 max-w-md w-full p-8 shadow-[10px_10px_0px_0px_#000] text-center space-y-6">
        <div class="text-6xl animate-bounce">🏆</div>
        <h2 class="text-3xl font-black text-emerald-400">MONSTER DIKALAHKAN!</h2>
        <p class="text-sm text-neutral-300">Kode kamu berhasil mengeksekusi logika dengan sempurna tanpa error.</p>
        
        <div class="bg-neutral-950 p-4 border-2 border-neutral-700 flex justify-around font-bold text-sm">
            <div>
                <div class="text-neutral-500 text-xs">REWARD XP</div>
                <div id="vic-reward-xp" class="text-cyan-400 text-lg">+100 XP</div>
            </div>
            <div>
                <div class="text-neutral-500 text-xs">REWARD COIN</div>
                <div id="vic-reward-coins" class="text-amber-400 text-lg">+50 🪙</div>
            </div>
        </div>

        <div class="space-y-3">
            <button id="btn-next-quest" class="w-full py-3 bg-emerald-400 hover:bg-emerald-300 text-black font-black border-2 border-black shadow-[4px_4px_0px_0px_#000] cursor-pointer">
                LANJUTKAN QUEST BERIKUTNYA ➔
            </button>
            <button id="btn-vic-back-quests" class="w-full py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-bold border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] text-xs cursor-pointer">
                ← KEMBALI KE DAFTAR QUEST
            </button>
        </div>
    </div>
</div>

<!-- MODAL: DEFEAT -->
<div id="modal-defeat" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-neutral-900 border-4 border-red-600 max-w-md w-full p-8 shadow-[10px_10px_0px_0px_#000] text-center space-y-6">
        <div class="text-6xl">💀</div>
        <h2 class="text-3xl font-black text-red-500">KAMU DIKALAHKAN BUG!</h2>
        <p class="text-sm text-neutral-300">Kodesamamu mengalami kesalahan fatal atau validasi tidak sesuai. Monster melancarkan serangan balik!</p>
        
        <div class="space-y-3">
            <button id="btn-retry-quest" class="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-black border-2 border-black shadow-[4px_4px_0px_0px_#000] cursor-pointer">
                COBA LAGI (RETRY) ⚔️
            </button>
            <button id="btn-defeat-back-quests" class="w-full py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-bold border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] text-xs cursor-pointer">
                ← KEMBALI KE DAFTAR QUEST
            </button>
        </div>
    </div>
</div>

<!-- MODAL: SHOP -->
<div id="modal-shop" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-neutral-900 border-4 border-amber-400 max-w-lg w-full p-6 shadow-[10px_10px_0px_0px_#000] space-y-6">
        <div class="flex justify-between items-center border-b-2 border-neutral-700 pb-4">
            <h2 class="text-2xl font-black text-amber-400">🛒 CYBER ITEM SHOP</h2>
            <button id="btn-close-shop" class="px-3 py-1 bg-neutral-800 text-white font-bold border-2 border-neutral-600 cursor-pointer">✕</button>
        </div>

        <div class="text-sm text-neutral-300 flex justify-between items-center bg-neutral-950 p-3 border-2 border-neutral-800">
            <span>ByteCoins Kamu:</span>
            <span id="shop-coins" class="text-amber-400 font-black text-lg">50</span> 🪙
        </div>

        <div class="space-y-4">
            <!-- Potion -->
            <div class="bg-neutral-950 p-4 border-2 border-neutral-800 flex items-center justify-between">
                <div>
                    <div class="font-black text-white">🧪 Mana Potion</div>
                    <div class="text-xs text-neutral-400">Memulihkan 50 HP pahlawan.</div>
                </div>
                <button id="btn-buy-potion" class="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-black font-black border-2 border-black shadow-[2px_2px_0px_0px_#000] text-xs cursor-pointer">
                    BELI (30 🪙)
                </button>
            </div>

            <!-- Shield -->
            <div class="bg-neutral-950 p-4 border-2 border-neutral-800 flex items-center justify-between">
                <div>
                    <div class="font-black text-white">🛡️ Syntax Shield</div>
                    <div class="text-xs text-neutral-400">Menyerap 1x penalty damage error kode.</div>
                </div>
                <button id="btn-buy-shield" class="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-black font-black border-2 border-black shadow-[2px_2px_0px_0px_#000] text-xs cursor-pointer">
                    BELI (50 🪙)
                </button>
            </div>

            <!-- Hint Scroll -->
            <div class="bg-neutral-950 p-4 border-2 border-neutral-800 flex items-center justify-between">
                <div>
                    <div class="font-black text-white">📜 Hint Scroll</div>
                    <div class="text-xs text-neutral-400">Membuka bantuan hint jawaban quest.</div>
                </div>
                <button id="btn-buy-hint" class="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-black font-black border-2 border-black shadow-[2px_2px_0px_0px_#000] text-xs cursor-pointer">
                    BELI (25 🪙)
                </button>
            </div>
        </div>
    </div>
</div>
