<!-- VIEW 2: QUESTS LIST VIEW (Hidden initially) -->
<section id="quests-view" class="hidden space-y-6">
    <!-- Top Realm Banner -->
    <div class="bg-neutral-900 border-4 border-neutral-700 p-6 shadow-[8px_8px_0px_0px_#000] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <button id="btn-back-to-realm-select" class="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-bold border-2 border-neutral-600 shadow-[3px_3px_0px_0px_#000] text-xs mb-3 inline-flex items-center gap-2 cursor-pointer transition-all active:translate-x-1 active:translate-y-1">
                ← KEMBALI KE PILIH REALM
            </button>
            <div class="flex items-center gap-3">
                <span id="current-realm-icon" class="text-3xl md:text-4xl p-2 bg-neutral-950 border-2 border-neutral-700 shadow-[2px_2px_0px_0px_#000]">⚡</span>
                <div>
                    <h2 id="current-realm-title" class="text-2xl md:text-3xl font-black text-amber-400 uppercase">REALM 1: SYNTAX WASTELAND</h2>
                    <p id="current-realm-desc" class="text-neutral-400 text-xs md:text-sm mt-1">Selesaikan quest secara bertahap untuk menaklukkan realm ini!</p>
                </div>
            </div>
        </div>
        <div class="flex items-center gap-3">
            <span id="current-realm-progress" class="px-3 py-1.5 bg-neutral-800 border-2 border-neutral-600 font-bold text-xs text-neutral-300">
                0/4 QUESTS SELESAI
            </span>
        </div>
    </div>

    <!-- Quests Cards Grid -->
    <div id="quests-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Rendered dynamically by app.js -->
    </div>
</section>
