<!-- VIEW 3: BATTLE ARENA & CODE EDITOR (Hidden initially) -->
<section id="battle-view" class="hidden space-y-6">
    
    <!-- Top Battle Arena Header -->
    <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-neutral-900 border-4 border-neutral-700 p-4 shadow-[6px_6px_0px_0px_#000]">
        <div>
            <button id="btn-back-to-realms" class="text-xs font-bold text-neutral-400 hover:text-white mb-2 inline-block cursor-pointer">
                ← KEMBALI KE DAFTAR QUEST
            </button>
            <h2 id="quest-title" class="text-2xl font-black text-amber-400">Quest Title</h2>
        </div>

        <!-- Enemy Health & Status -->
        <div class="bg-neutral-950 p-3 border-2 border-neutral-700 flex items-center gap-4 min-w-[280px]">
            <div class="text-3xl">👾</div>
            <div class="flex-grow">
                <div class="flex justify-between text-xs font-bold mb-1">
                    <span id="enemy-name" class="text-red-400">Monster Bug</span>
                    <span><span id="enemy-hp">100</span>/<span id="enemy-max-hp">100</span> HP</span>
                </div>
                <div class="w-full bg-neutral-900 h-3 border border-neutral-700 overflow-hidden">
                    <div id="enemy-hp-bar" class="bg-red-600 h-full w-full transition-all duration-300"></div>
                </div>
            </div>
        </div>
    </div>

    <!-- Main Workspace: Description & Code Editor Split -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        <!-- Left Column: Quest Briefing & Hint -->
        <div class="lg:col-span-5 space-y-6 flex flex-col">
            <div class="bg-neutral-900 border-4 border-neutral-700 p-6 shadow-[6px_6px_0px_0px_#000] flex-grow">
                <h3 class="text-lg font-black text-white mb-3 flex items-center gap-2">
                    <span>📜</span> MISI PERTEMPURAN
                </h3>
                <div id="quest-desc" class="text-sm text-neutral-300 leading-relaxed space-y-3 mb-6">
                    <!-- Quest description -->
                </div>

                <div class="pt-4 border-t-2 border-neutral-800">
                    <button id="btn-hint" class="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-amber-400 font-bold border-2 border-neutral-600 shadow-[3px_3px_0px_0px_#000] text-xs cursor-pointer">
                        💡 MINTA HINT SCROLL (-1 Hint)
                    </button>
                    <div id="hint-box" class="hidden mt-4 p-4 bg-amber-950/40 border-2 border-amber-500 text-amber-200 text-xs">
                        <strong>💡 Hint:</strong> <span id="hint-text"></span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Column: Code Editor & Console Output -->
        <div class="lg:col-span-7 space-y-6 flex flex-col">
            
            <!-- Code Editor Box -->
            <div class="bg-neutral-900 border-4 border-neutral-700 shadow-[6px_6px_0px_0px_#000] flex flex-col">
                <div class="bg-neutral-800 px-4 py-2 border-b-2 border-neutral-700 flex justify-between items-center text-xs font-bold">
                    <span class="text-neutral-300">⚡ JAVASCRIPT CODE EDITOR</span>
                    <div class="flex items-center gap-2">
                        <span class="text-neutral-500 hidden sm:inline">[Tab / Ctrl+Alt+N / Ctrl+Enter]</span>
                        <button id="btn-reset-code" type="button" class="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-700 text-neutral-300 hover:text-white text-[11px] font-bold border border-neutral-600 cursor-pointer">
                            ↺ Reset Kode
                        </button>
                    </div>
                </div>
                <div class="p-4 bg-neutral-950">
                    <textarea id="code-editor" rows="10" spellcheck="false" class="w-full bg-neutral-950 text-emerald-400 font-mono text-sm p-3 border-2 border-neutral-800 focus:border-amber-400 focus:outline-none resize-y"></textarea>
                </div>
                <div class="p-4 bg-neutral-900 border-t-2 border-neutral-700 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                    <span class="text-xs text-neutral-400">Tip: Tekan <kbd class="px-1.5 py-0.5 bg-neutral-800 border border-neutral-600 text-amber-400 font-mono text-[11px]">Ctrl+Alt+N</kbd> untuk Run cepat!</span>
                    <button id="btn-run-code" class="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-black font-black border-2 border-black shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2">
                        <span>JALANKAN KODE (RUN) ⚡</span>
                        <span class="text-[11px] bg-black/80 text-amber-300 px-2 py-0.5 font-mono">Ctrl+Alt+N</span>
                    </button>
                </div>
            </div>

            <!-- Console Output Terminal -->
            <div class="bg-neutral-900 border-4 border-neutral-700 shadow-[6px_6px_0px_0px_#000]">
                <div class="bg-neutral-800 px-4 py-2 border-b-2 border-neutral-700 text-xs font-bold text-neutral-300">
                    🖥️ TERMINAL OUTPUT
                </div>
                <pre id="console-output" class="p-4 bg-neutral-950 text-neutral-300 font-mono text-xs overflow-x-auto min-h-[90px] max-h-[160px]">// Console output will appear here...</pre>
            </div>

        </div>

    </div>
</section>
