<!-- VIEW: MATERI & PEMBELAJARAN JS -->
<section id="materi-view" class="hidden space-y-6">
    <!-- Banner Header -->
    <div class="bg-neutral-900 border-4 border-neutral-700 p-6 shadow-[8px_8px_0px_0px_#000] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <div class="flex items-center gap-2 mb-2">
                <span class="bg-amber-400 text-black text-xs font-black px-2 py-0.5 border border-black">ACADEMY</span>
                <span class="text-xs text-neutral-400 font-bold uppercase tracking-wider">Kurikulum JavaScript Modern</span>
            </div>
            <h1 class="text-3xl md:text-5xl font-black text-white uppercase tracking-wide">Materi Pembelajaran JS</h1>
            <p class="text-neutral-400 text-sm md:text-base mt-1">Pelajari teori, pahami konsep, langsung praktekkan contoh kode, dan uji pemahamanmu!</p>
        </div>
        <div class="flex items-center gap-2 bg-neutral-950 p-3 border-2 border-neutral-800">
            <span class="text-2xl">🎓</span>
            <div>
                <div class="text-[11px] text-neutral-400 uppercase font-bold">Progres Belajar</div>
                <div id="materi-overall-progress" class="text-sm font-black text-amber-400">0 / 8 Modul Selesai</div>
            </div>
        </div>
    </div>

    <!-- Main Content Layout (Sidebar Modul + Content Panel) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- Sidebar Daftar Materi / Modul -->
        <div class="lg:col-span-4 bg-neutral-900 border-4 border-neutral-700 p-4 shadow-[6px_6px_0px_0px_#000] space-y-3">
            <div class="flex items-center justify-between pb-3 border-b-2 border-neutral-800">
                <span class="text-xs font-black text-neutral-300 uppercase tracking-wider">DAFTAR MODUL</span>
                <span class="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-0.5 border border-neutral-700 font-mono">8 Bab</span>
            </div>

            <!-- Modul List Buttons -->
            <div id="materi-sidebar-list" class="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                <!-- Rendered dynamically by materi.js -->
            </div>

            <!-- Quick Action: Ke Playground -->
            <div class="pt-4 border-t-2 border-neutral-800">
                <button id="btn-materi-go-playground" class="w-full py-2.5 px-3 bg-neutral-800 hover:bg-neutral-700 text-amber-300 border-2 border-neutral-600 text-xs font-bold shadow-[2px_2px_0px_0px_#000] flex items-center justify-center gap-2 cursor-pointer transition-all">
                    <span>⚡ Buka Playground Mandiri</span>
                </button>
            </div>
        </div>

        <!-- Detail Materi Display Area -->
        <div class="lg:col-span-8 bg-neutral-900 border-4 border-neutral-700 p-6 md:p-8 shadow-[6px_6px_0px_0px_#000] space-y-6">
            
            <!-- Materi Header Info -->
            <div class="border-b-2 border-neutral-800 pb-4">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span id="materi-badge" class="px-2.5 py-0.5 bg-cyan-900/50 text-cyan-400 border border-cyan-600 text-xs font-bold font-mono">
                        MODUL 1
                    </span>
                    <span id="materi-duration" class="text-xs text-neutral-400 flex items-center gap-1 font-mono">
                        ⏱️ Est. 5 Menit Baca
                    </span>
                </div>
                <h2 id="materi-title" class="text-2xl md:text-3xl font-black text-amber-400">
                    Memuat materi...
                </h2>
                <p id="materi-subtitle" class="text-sm text-neutral-300 mt-1">
                    Ringkasan modul
                </p>
            </div>

            <!-- Isi Teori & Penjelasan (HTML injected) -->
            <div id="materi-content-body" class="space-y-4 text-neutral-200 text-sm leading-relaxed">
                <!-- Injected by materi.js -->
            </div>

            <!-- Interactive Code Demo & Praktek Box -->
            <div class="bg-neutral-950 border-2 border-neutral-700 p-4 shadow-[4px_4px_0px_0px_#000] space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-neutral-800">
                    <div class="flex items-center gap-2">
                        <span class="w-3 h-3 bg-red-500 rounded-full inline-block"></span>
                        <span class="w-3 h-3 bg-amber-500 rounded-full inline-block"></span>
                        <span class="w-3 h-3 bg-emerald-500 rounded-full inline-block"></span>
                        <span class="text-xs font-bold text-neutral-400 ml-2 font-mono">contoh_praktek.js</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button id="btn-copy-materi-code" class="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white text-[11px] font-bold border border-neutral-600 cursor-pointer">
                            📋 Salin
                        </button>
                        <button id="btn-run-materi-in-playground" class="px-3 py-1 bg-amber-400 hover:bg-amber-300 text-black text-xs font-black border border-black shadow-[2px_2px_0px_0px_#fff] cursor-pointer flex items-center gap-1.5">
                            <span>⚡ Praktekkan di Playground</span>
                        </button>
                    </div>
                </div>
                <pre id="materi-code-preview" class="p-4 bg-neutral-900 border border-neutral-800 text-emerald-400 font-mono text-xs overflow-x-auto rounded-none leading-relaxed"></pre>
            </div>

            <!-- Mini Quiz / Latihan Pemahaman -->
            <div class="bg-neutral-950 border-2 border-neutral-700 p-5 space-y-4">
                <div class="flex items-center justify-between border-b border-neutral-800 pb-2">
                    <h3 class="text-sm font-black text-white flex items-center gap-2">
                        <span>🎯</span> MINI KUIS PEMAHAMAN
                    </h3>
                    <span class="text-[11px] text-amber-400 font-bold">+25 XP & 10 Koin</span>
                </div>
                <p id="materi-quiz-question" class="text-sm text-neutral-200 font-semibold">
                    Pertanyaan kuis akan muncul di sini...
                </p>
                <div id="materi-quiz-options" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <!-- Option buttons rendered dynamically -->
                </div>
                <div id="materi-quiz-feedback" class="hidden p-3 text-xs font-bold"></div>
            </div>

            <!-- Navigation Modul (Prev / Next) -->
            <div class="flex items-center justify-between pt-4 border-t-2 border-neutral-800">
                <button id="btn-materi-prev" class="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white text-xs font-bold border-2 border-neutral-600 shadow-[2px_2px_0px_0px_#000] cursor-pointer">
                    ← Modul Sebelumnya
                </button>
                <button id="btn-materi-next" class="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-black text-xs font-black border-2 border-black shadow-[3px_3px_0px_0px_#000] cursor-pointer">
                    Modul Selanjutnya →
                </button>
            </div>

        </div>

    </div>
</section>
