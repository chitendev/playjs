<!-- VIEW: JAVASCRIPT PLAYGROUND & SANDBOX -->
<section id="playground-view" class="hidden space-y-6">
    
    <!-- Playground Header Bar -->
    <div class="bg-neutral-900 border-4 border-neutral-700 p-5 shadow-[8px_8px_0px_0px_#000] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
            <div class="flex items-center gap-2 mb-1">
                <span class="bg-emerald-400 text-black text-xs font-black px-2 py-0.5 border border-black">SANDBOX</span>
                <span class="text-xs text-neutral-400 font-bold uppercase tracking-wider">Interactive JavaScript Engine</span>
            </div>
            <h1 class="text-2xl md:text-4xl font-black text-white uppercase tracking-wide">JS Playground & Console</h1>
            <p class="text-neutral-400 text-xs md:text-sm mt-0.5">Eksperimen bebas kode JavaScript, lihat output console & preview live HTML/DOM secara instan.</p>
        </div>

        <!-- Quick Template Selector -->
        <div class="flex flex-wrap items-center gap-2">
            <label for="playground-template-select" class="text-xs font-bold text-neutral-400">Template Cepat:</label>
            <select id="playground-template-select" class="bg-neutral-950 text-neutral-200 border-2 border-neutral-700 text-xs px-3 py-2 font-mono focus:border-amber-400 focus:outline-none cursor-pointer">
                <option value="hello">👋 Hello World & Console</option>
                <option value="math">🧮 Variabel & Operasi Matematika</option>
                <option value="array">📦 Array Filter, Map & Reduce</option>
                <option value="loop">🔄 Looping & Pola Bintang</option>
                <option value="dom">🌐 Manipulasi DOM & Elemen HTML</option>
                <option value="async">⚡ Async / Await & Fetch API</option>
                <option value="custom">📝 Scratchpad Kosong</option>
            </select>
        </div>
    </div>

    <!-- Playground Workspace (Editor + Output Grid) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        <!-- Left/Top: Text Editor Box -->
        <div class="lg:col-span-7 flex flex-col bg-neutral-900 border-4 border-neutral-700 shadow-[6px_6px_0px_0px_#000]">
            <!-- Editor Toolbar Header -->
            <div class="bg-neutral-800 px-4 py-2.5 border-b-2 border-neutral-700 flex flex-wrap justify-between items-center gap-2 text-xs font-bold">
                <div class="flex items-center gap-2">
                    <span class="text-amber-400">⚡ TEXT EDITOR (JS)</span>
                    <span id="playground-save-status" class="text-[10px] text-neutral-400 font-mono hidden sm:inline">✓ Auto-saved</span>
                </div>
                
                <div class="flex items-center gap-2">
                    <button id="btn-pg-copy" type="button" class="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-700 text-neutral-300 hover:text-white text-[11px] font-bold border border-neutral-600 cursor-pointer" title="Salin Kode ke Clipboard">
                        📋 Salin
                    </button>
                    <button id="btn-pg-format" type="button" class="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-700 text-neutral-300 hover:text-white text-[11px] font-bold border border-neutral-600 cursor-pointer" title="Format Indentasi Kode">
                        🪄 Format
                    </button>
                    <button id="btn-pg-reset" type="button" class="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-700 text-neutral-300 hover:text-white text-[11px] font-bold border border-neutral-600 cursor-pointer" title="Reset ke Template Awal">
                        ↺ Reset
                    </button>
                </div>
            </div>

            <!-- Code Editor Container -->
            <div class="p-3 bg-neutral-950 flex-grow relative">
                <textarea id="playground-editor" rows="18" spellcheck="false" class="w-full h-full min-h-[360px] bg-neutral-950 text-emerald-400 font-mono text-sm p-3 border-2 border-neutral-800 focus:border-amber-400 focus:outline-none resize-y leading-relaxed" placeholder="// Ketik kode JavaScript kamu di sini..."></textarea>
            </div>

            <!-- Editor Footer & Run Button -->
            <div class="p-4 bg-neutral-900 border-t-2 border-neutral-700 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div class="flex items-center gap-2 text-xs text-neutral-400">
                    <span class="text-neutral-500">Shortcut Cepat:</span>
                    <kbd class="px-2 py-1 bg-neutral-950 border border-neutral-700 text-amber-400 font-mono text-xs font-bold shadow-[1px_1px_0px_0px_#000]">
                        Ctrl + Alt + N
                    </kbd>
                    <span class="text-neutral-600">atau</span>
                    <kbd class="px-2 py-1 bg-neutral-950 border border-neutral-700 text-neutral-300 font-mono text-xs shadow-[1px_1px_0px_0px_#000]">
                        Ctrl + Enter
                    </kbd>
                </div>

                <button id="btn-pg-run" type="button" class="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-black font-black border-2 border-black shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2 group">
                    <span class="text-sm">JALANKAN KODE (RUN)</span>
                    <span class="bg-black text-amber-400 px-2 py-0.5 text-xs font-mono font-bold group-hover:bg-neutral-900">
                        ⚡ Ctrl+Alt+N
                    </span>
                </button>
            </div>
        </div>

        <!-- Right/Bottom: Output Tabs (Console & Preview) -->
        <div class="lg:col-span-5 flex flex-col bg-neutral-900 border-4 border-neutral-700 shadow-[6px_6px_0px_0px_#000]">
            <!-- Output Header & Switcher Tabs -->
            <div class="bg-neutral-800 px-4 py-2 border-b-2 border-neutral-700 flex justify-between items-center">
                <div class="flex items-center gap-1">
                    <button id="btn-tab-console" class="px-3 py-1 bg-neutral-950 text-amber-400 text-xs font-bold border-2 border-neutral-700 border-b-0 cursor-pointer flex items-center gap-1.5">
                        <span>🖥️ Console</span>
                        <span id="pg-console-badge" class="hidden text-[10px] bg-amber-400 text-black px-1 font-mono font-bold">0</span>
                    </button>
                    <button id="btn-tab-preview" class="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold border border-transparent cursor-pointer flex items-center gap-1.5">
                        <span>🌐 HTML Preview</span>
                    </button>
                </div>

                <div class="flex items-center gap-2">
                    <span id="pg-exec-time" class="text-[10px] text-neutral-400 font-mono hidden">0ms</span>
                    <button id="btn-clear-console" type="button" class="px-2 py-0.5 bg-neutral-900 hover:bg-neutral-700 text-neutral-400 hover:text-white text-[11px] font-bold border border-neutral-700 cursor-pointer" title="Bersihkan Terminal Console">
                        🧹 Bersihkan
                    </button>
                </div>
            </div>

            <!-- Tab 1: Terminal Console Output Body -->
            <div id="panel-console" class="p-4 bg-neutral-950 flex-grow font-mono text-xs min-h-[360px] max-h-[500px] overflow-y-auto space-y-2">
                <div class="text-neutral-500 italic pb-2 border-b border-neutral-800">
                    // Tekan [Ctrl + Alt + N] atau klik tombol "Jalankan Kode" untuk melihat output console.
                </div>
                <div id="pg-console-logs" class="space-y-1.5"></div>
            </div>

            <!-- Tab 2: HTML Live Preview Body (Sandboxed Iframe) -->
            <div id="panel-preview" class="hidden p-3 bg-neutral-950 flex-grow min-h-[360px]">
                <div class="mb-2 flex items-center justify-between text-[11px] text-neutral-400">
                    <span>Sandboxed DOM Preview Container:</span>
                    <span class="text-emerald-400 font-mono">Live Renderer</span>
                </div>
                <iframe id="playground-preview-frame" sandbox="allow-scripts" class="w-full h-[400px] bg-white border-2 border-neutral-700 text-black"></iframe>
            </div>

            <!-- Output Footer Info Bar -->
            <div class="p-3 bg-neutral-900 border-t-2 border-neutral-700 text-[11px] text-neutral-400 flex items-center justify-between font-mono">
                <div class="flex items-center gap-2">
                    <span class="text-emerald-400">● Sandbox Active</span>
                    <span class="text-neutral-600">|</span>
                    <span>ES2022+ Standard</span>
                </div>
                <span class="text-neutral-500">Auto-isolate protection</span>
            </div>
        </div>

    </div>

</section>
