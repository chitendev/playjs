/**
 * playjs - JavaScript Playground, Live Console & HTML Preview
 * With CodeMirror integration and Ctrl + Alt + N Shortcut
 */

class PlaygroundController {
  constructor() {
    this.templates = {
      hello: `// 👋 Halo! Selamat datang di JS Playground playjs!
// Shortcut untuk Menjalankan Kode: [Ctrl + Alt + N] atau [Ctrl + Enter]

const pesan = "Selamat Belajar JavaScript!";
const tahun = 2026;
const developer = {
  nama: "Coder Novice",
  role: "Byte Slayer",
  status: "Siap Bertualang"
};

console.log("Pesan:", pesan);
console.log("Tahun:", tahun);
console.log("Informasi Developer:", developer);

// Return value akan ditampilkan di console
return "Eksekusi berhasil!";`,

      math: `// 🧮 Variabel & Operasi Matematika
const hargaBarang = 150000;
const jumlahBeli = 3;
const diskonPersen = 15;
const ppnPersen = 11;

const subtotal = hargaBarang * jumlahBeli;
const nilaiDiskon = (subtotal * diskonPersen) / 100;
const setelahDiskon = subtotal - nilaiDiskon;
const nilaiPpn = (setelahDiskon * ppnPersen) / 100;
const totalAkhir = setelahDiskon + nilaiPpn;

console.log("Subtotal: Rp", subtotal);
console.log("Diskon (" + diskonPersen + "%): -Rp", nilaiDiskon);
console.log("PPN (" + ppnPersen + "%): +Rp", nilaiPpn);
console.log("TOTAL BAYAR: Rp", totalAkhir);

return totalAkhir;`,

      array: `// 📦 Array Modern Methods: Map, Filter, Reduce
const produkList = [
  { id: 1, nama: "Mechanical Keyboard", harga: 650000, stok: 8, kategori: "aksesoris" },
  { id: 2, nama: "Gaming Mouse", harga: 320000, stok: 0, kategori: "aksesoris" },
  { id: 3, nama: "Curved Monitor 24inch", harga: 1850000, stok: 4, kategori: "monitor" },
  { id: 4, nama: "Desk Mat XXL", harga: 95000, stok: 15, kategori: "aksesoris" }
];

// 1. FILTER: Ambil produk yang masih memiliki stok (> 0)
const readyStock = produkList.filter(item => item.stok > 0);
console.log("--- PRODUK TERSEDIA ---");
console.table(readyStock);

// 2. MAP: Format nama dan harga rupiah
const listTampil = readyStock.map(item => \`\${item.nama} - Rp \${item.harga.toLocaleString('id-ID')}\`);
console.log("Daftar Tampil:", listTampil);

// 3. REDUCE: Hitung total nilai valuasi stok toko
const totalValuasi = readyStock.reduce((total, item) => total + (item.harga * item.stok), 0);
console.log("Total Valuasi Aset Toko: Rp", totalValuasi.toLocaleString('id-ID'));`,

      loop: `// 🔄 Looping & Pola Bintang
console.log("--- 1. Deret Bilangan Ganjil 1 s/d 15 ---");
const ganjil = [];
for (let i = 1; i <= 15; i++) {
  if (i % 2 !== 0) {
    ganjil.push(i);
  }
}
console.log("Angka Ganjil:", ganjil.join(", "));

console.log("\\n--- 2. Piramida Bintang ASCII ---");
const tinggi = 5;
for (let row = 1; row <= tinggi; row++) {
  const spasi = " ".repeat(tinggi - row);
  const bintang = "*".repeat(2 * row - 1);
  console.log(spasi + bintang);
}`,

      dom: `// 🌐 Manipulasi DOM & Live Preview
// Pindah ke tab "🌐 HTML Preview" di sebelah kanan untuk melihat hasil tampilannya!

console.log("Merender komponen UI ke dalam HTML Preview...");

document.body.style.backgroundColor = "#0d1117";
document.body.style.color = "#f0f6fc";
document.body.style.fontFamily = "system-ui, -apple-system, sans-serif";
document.body.style.padding = "20px";
document.body.style.margin = "0";

document.body.innerHTML = \`
  <div style="max-width: 450px; margin: 0 auto; background: #161b22; border: 2px solid #30363d; border-radius: 8px; padding: 20px; box-shadow: 0 8px 24px rgba(0,0,0,0.5);">
    <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
      <span style="font-size:32px;">⚡</span>
      <div>
        <h2 style="margin:0; font-size:18px; color:#facc15;">playjs Interactive Widget</h2>
        <p style="margin:2px 0 0; font-size:12px; color:#8b949e;">Live DOM Manipulation Test</p>
      </div>
    </div>
    <p style="font-size:14px; line-height:1.5; color:#c9d1d9;">
      Kamu bisa memanipulasi elemen HTML dan CSS secara langsung menggunakan JavaScript di sini!
    </p>
    <div style="margin-top:16px; display:flex; gap:8px;">
      <button id="btn-demo-click" style="background:#facc15; color:#000; font-weight:bold; border:none; padding:8px 16px; border-radius:4px; cursor:pointer;">
        Klik Saya (<span id="count-val">0</span>)
      </button>
      <button id="btn-demo-reset" style="background:#21262d; color:#c9d1d9; border:1px solid #30363d; padding:8px 14px; border-radius:4px; cursor:pointer;">
        Reset
      </button>
    </div>
  </div>
\`;

// Pasang event listener interaktif di dalam preview
let counter = 0;
const countEl = document.getElementById('count-val');
const btnClick = document.getElementById('btn-demo-click');
const btnReset = document.getElementById('btn-demo-reset');

btnClick.addEventListener('click', () => {
  counter++;
  countEl.textContent = counter;
  console.log("Tombol diklik! Counter sekarang:", counter);
});

btnReset.addEventListener('click', () => {
  counter = 0;
  countEl.textContent = counter;
  console.log("Counter direset.");
});

return "Tampilan HTML Widget Berhasil Dirender! Periksa tab HTML Preview.";`,

      async: `// ⚡ Asynchronous JS (Promise & Async / Await)
console.log("1. Mengirim permintaan data ke server simulasi...");

function requestDatabase(query) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!query) {
        reject(new Error("Query database tidak boleh kosong!"));
      } else {
        resolve([
          { id: "Q01", title: "Syntax Wasteland", boss: "Monster Bug", status: "CLEARED" },
          { id: "Q02", title: "Control Flow", boss: "Arithmetic Slime", status: "CLEARED" },
          { id: "Q03", title: "Function Citadel", boss: "Gorgon String", status: "UNLOCKED" }
        ]);
      }
    }, 600);
  });
}

async function jalankanProses() {
  try {
    const data = await requestDatabase("SELECT * FROM quests");
    console.log("2. Data berhasil diterima dari server!");
    console.table(data);
    console.log("3. Menghitung quest yang sudah selesai...");
    const selesai = data.filter(q => q.status === "CLEARED").length;
    console.log("Quest Selesai:", selesai, "dari", data.length);
  } catch (error) {
    console.error("Terjadi kegagalan:", error.message);
  }
}

jalankanProses();`,

      custom: `// 📝 Scratchpad Kosong
// Tuliskan eksperimen JavaScript kamu di sini.
// Tekan [Ctrl + Alt + N] untuk menjalankan!

console.log("Hello from scratchpad!");
`
    };

    this.activeTab = 'console'; // 'console' | 'preview'
    this.initDOM();
    this.initEditor();
    this.bindEvents();
    this.setupKeyboardShortcuts();
  }

  initDOM() {
    this.editorTextarea = document.getElementById('playground-editor');
    this.templateSelect = document.getElementById('playground-template-select');
    this.btnRun = document.getElementById('btn-pg-run');
    this.btnReset = document.getElementById('btn-pg-reset');
    this.btnCopy = document.getElementById('btn-pg-copy');
    this.btnFormat = document.getElementById('btn-pg-format');
    this.saveStatusEl = document.getElementById('playground-save-status');

    // Output panels
    this.btnTabConsole = document.getElementById('btn-tab-console');
    this.btnTabPreview = document.getElementById('btn-tab-preview');
    this.panelConsole = document.getElementById('panel-console');
    this.panelPreview = document.getElementById('panel-preview');
    this.consoleLogsEl = document.getElementById('pg-console-logs');
    this.consoleBadgeEl = document.getElementById('pg-console-badge');
    this.btnClearConsole = document.getElementById('btn-clear-console');
    this.execTimeEl = document.getElementById('pg-exec-time');
    this.previewFrame = document.getElementById('playground-preview-frame');
  }

  initEditor() {
    const savedCode = localStorage.getItem('playjs_playground_code');
    const initialCode = savedCode || this.templates.hello;

    if (this.editorTextarea) {
      this.editorTextarea.value = initialCode;
    }

    // Try CodeMirror initialization
    if (typeof CodeMirror !== 'undefined' && this.editorTextarea) {
      try {
        this.cm = CodeMirror.fromTextArea(this.editorTextarea, {
          mode: 'javascript',
          theme: 'dracula',
          lineNumbers: true,
          lineWrapping: true,
          autoCloseBrackets: true,
          matchBrackets: true,
          indentUnit: 2,
          tabSize: 2,
          extraKeys: {
            'Tab': (cm) => {
              cm.replaceSelection('  ', 'end');
            },
            'Ctrl-Alt-N': () => {
              this.runCode();
            },
            'Cmd-Alt-N': () => {
              this.runCode();
            },
            'Ctrl-Enter': () => {
              this.runCode();
            },
            'Cmd-Enter': () => {
              this.runCode();
            }
          }
        });

        this.cm.on('change', () => {
          this.autoSave();
        });
      } catch (err) {
        console.warn("CodeMirror initialization fallback to textarea:", err);
      }
    }

    if (!this.cm && this.editorTextarea) {
      // Fallback tab key support on textarea
      this.editorTextarea.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = this.editorTextarea.selectionStart;
          const end = this.editorTextarea.selectionEnd;
          this.editorTextarea.value = this.editorTextarea.value.substring(0, start) + '  ' + this.editorTextarea.value.substring(end);
          this.editorTextarea.selectionStart = this.editorTextarea.selectionEnd = start + 2;
        }
      });
      this.editorTextarea.addEventListener('input', () => {
        this.autoSave();
      });
    }
  }

  getCode() {
    if (this.cm) {
      return this.cm.getValue();
    }
    return this.editorTextarea ? this.editorTextarea.value : '';
  }

  setCode(code) {
    if (this.cm) {
      this.cm.setValue(code);
    } else if (this.editorTextarea) {
      this.editorTextarea.value = code;
    }
    this.autoSave();
  }

  autoSave() {
    const code = this.getCode();
    localStorage.setItem('playjs_playground_code', code);
    if (this.saveStatusEl) {
      this.saveStatusEl.textContent = '✓ Tersimpan';
      this.saveStatusEl.classList.remove('text-neutral-500');
      this.saveStatusEl.classList.add('text-emerald-400');
      setTimeout(() => {
        if (this.saveStatusEl) {
          this.saveStatusEl.classList.remove('text-emerald-400');
          this.saveStatusEl.classList.add('text-neutral-500');
        }
      }, 1200);
    }
  }

  bindEvents() {
    if (this.btnRun) {
      this.btnRun.addEventListener('click', () => this.runCode());
    }

    if (this.templateSelect) {
      this.templateSelect.addEventListener('change', (e) => {
        const key = e.target.value;
        if (this.templates[key]) {
          this.setCode(this.templates[key]);
          if (key === 'dom') {
            this.switchTab('preview');
          } else {
            this.switchTab('console');
          }
          this.runCode();
          if (window.sound) window.sound.playClick();
        }
      });
    }

    if (this.btnReset) {
      this.btnReset.addEventListener('click', () => {
        const curTemplateKey = this.templateSelect ? this.templateSelect.value : 'hello';
        const defaultCode = this.templates[curTemplateKey] || this.templates.hello;
        this.setCode(defaultCode);
        this.clearConsole();
        if (window.sound) window.sound.playClick();
      });
    }

    if (this.btnCopy) {
      this.btnCopy.addEventListener('click', () => {
        navigator.clipboard.writeText(this.getCode()).then(() => {
          const orig = this.btnCopy.textContent;
          this.btnCopy.textContent = '✓ Disalin!';
          setTimeout(() => { this.btnCopy.textContent = orig; }, 1200);
          if (window.sound) window.sound.playClick();
        });
      });
    }

    if (this.btnFormat) {
      this.btnFormat.addEventListener('click', () => {
        // Simple trim & standard indent formatter
        const raw = this.getCode();
        try {
          const lines = raw.split('\n');
          let indent = 0;
          const formatted = lines.map(line => {
            let trimmed = line.trim();
            if (trimmed.startsWith('}') || trimmed.startsWith(']')) indent = Math.max(0, indent - 1);
            const res = '  '.repeat(indent) + trimmed;
            if (trimmed.endsWith('{') || trimmed.endsWith('[')) indent++;
            return res;
          }).join('\n');
          this.setCode(formatted);
          if (window.sound) window.sound.playClick();
        } catch (e) {
          // ignore
        }
      });
    }

    if (this.btnClearConsole) {
      this.btnClearConsole.addEventListener('click', () => this.clearConsole());
    }

    // Tab buttons
    if (this.btnTabConsole) {
      this.btnTabConsole.addEventListener('click', () => this.switchTab('console'));
    }
    if (this.btnTabPreview) {
      this.btnTabPreview.addEventListener('click', () => this.switchTab('preview'));
    }
  }

  setupKeyboardShortcuts() {
    // Global keyboard listener for Ctrl + Alt + N and Ctrl + Enter
    window.addEventListener('keydown', (e) => {
      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      const isAlt = e.altKey;

      // Check if Ctrl + Alt + N or Cmd + Alt + N
      if (isCtrlOrCmd && isAlt && (e.key === 'n' || e.key === 'N')) {
        e.preventDefault();
        this.runCode();
      }

      // Check if Ctrl + Enter
      if (isCtrlOrCmd && !isAlt && e.key === 'Enter') {
        const playgroundView = document.getElementById('playground-view');
        const battleView = document.getElementById('battle-view');
        
        // If playground is visible, run playground
        if (playgroundView && !playgroundView.classList.contains('hidden')) {
          e.preventDefault();
          this.runCode();
        }
      }
    });
  }

  switchTab(tab) {
    this.activeTab = tab;
    if (!this.panelConsole || !this.panelPreview) return;

    if (tab === 'console') {
      this.panelConsole.classList.remove('hidden');
      this.panelPreview.classList.add('hidden');
      this.btnTabConsole.className = 'px-3 py-1 bg-neutral-950 text-amber-400 text-xs font-bold border-2 border-neutral-700 border-b-0 cursor-pointer flex items-center gap-1.5';
      this.btnTabPreview.className = 'px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold border border-transparent cursor-pointer flex items-center gap-1.5';
    } else {
      this.panelConsole.classList.add('hidden');
      this.panelPreview.classList.remove('hidden');
      this.btnTabPreview.className = 'px-3 py-1 bg-neutral-950 text-amber-400 text-xs font-bold border-2 border-neutral-700 border-b-0 cursor-pointer flex items-center gap-1.5';
      this.btnTabConsole.className = 'px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold border border-transparent cursor-pointer flex items-center gap-1.5';
    }
  }

  clearConsole() {
    if (this.consoleLogsEl) {
      this.consoleLogsEl.innerHTML = '';
    }
    if (this.consoleBadgeEl) {
      this.consoleBadgeEl.classList.add('hidden');
      this.consoleBadgeEl.textContent = '0';
    }
  }

  appendLog(type, content) {
    if (!this.consoleLogsEl) return;

    const row = document.createElement('div');
    row.className = 'py-1 px-2 border-l-2 text-xs font-mono break-all leading-normal flex items-start gap-2 animate-fadeIn';

    let badge = 'LOG';
    let badgeClass = 'text-neutral-400 border-neutral-700';

    if (type === 'error') {
      row.className += ' bg-red-950/40 border-red-500 text-red-300';
      badge = 'ERR';
      badgeClass = 'bg-red-900 text-red-200 border-red-600';
    } else if (type === 'warn') {
      row.className += ' bg-amber-950/30 border-amber-500 text-amber-300';
      badge = 'WRN';
      badgeClass = 'bg-amber-900 text-amber-200 border-amber-600';
    } else if (type === 'info') {
      row.className += ' bg-cyan-950/30 border-cyan-500 text-cyan-300';
      badge = 'INF';
      badgeClass = 'bg-cyan-900 text-cyan-200 border-cyan-600';
    } else if (type === 'table') {
      row.className += ' bg-neutral-900 border-purple-500 text-purple-200';
      badge = 'TBL';
      badgeClass = 'bg-purple-900 text-purple-200 border-purple-600';
    } else if (type === 'return') {
      row.className += ' bg-emerald-950/40 border-emerald-500 text-emerald-300';
      badge = 'RET';
      badgeClass = 'bg-emerald-900 text-emerald-200 border-emerald-600';
    } else {
      row.className += ' bg-neutral-900/60 border-neutral-700 text-neutral-200';
    }

    row.innerHTML = `
      <span class="text-[10px] font-bold px-1.5 py-0.2 border ${badgeClass} uppercase select-none">${badge}</span>
      <div class="flex-grow overflow-x-auto">${content}</div>
    `;

    this.consoleLogsEl.appendChild(row);
    this.consoleLogsEl.scrollTop = this.consoleLogsEl.scrollHeight;

    // Update badge count
    if (this.consoleBadgeEl) {
      const current = parseInt(this.consoleBadgeEl.textContent || '0', 10) + 1;
      this.consoleBadgeEl.textContent = current;
      this.consoleBadgeEl.classList.remove('hidden');
    }
  }

  formatArg(arg) {
    if (arg === null) return '<span class="text-neutral-500 font-bold">null</span>';
    if (arg === undefined) return '<span class="text-neutral-500 font-bold">undefined</span>';
    if (typeof arg === 'boolean') return `<span class="text-amber-400 font-bold">${arg}</span>`;
    if (typeof arg === 'number') return `<span class="text-cyan-400 font-bold">${arg}</span>`;
    if (typeof arg === 'string') return `<span class="text-emerald-400">"${this.escapeHtml(arg)}"</span>`;
    
    if (typeof arg === 'object') {
      try {
        const formatted = JSON.stringify(arg, null, 2);
        return `<pre class="text-xs text-neutral-300 bg-neutral-950 p-2 border border-neutral-800 rounded-none overflow-x-auto">${this.escapeHtml(formatted)}</pre>`;
      } catch (e) {
        return `<span class="text-neutral-400">${this.escapeHtml(String(arg))}</span>`;
      }
    }

    return `<span class="text-neutral-200">${this.escapeHtml(String(arg))}</span>`;
  }

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  runCode() {
    const code = this.getCode();
    const startTime = performance.now();

    // Check if code contains DOM manipulation or document references
    const hasDomOperations = code.includes('document.') || code.includes('window.') || code.includes('alert(');

    // Provide visual feedback on button
    if (this.btnRun) {
      this.btnRun.classList.add('brightness-125', 'scale-[0.98]');
      setTimeout(() => this.btnRun.classList.remove('brightness-125', 'scale-[0.98]'), 150);
    }

    if (window.sound) window.sound.playClick();

    // Setup Custom Sandboxed Console for Playground
    const customConsole = {
      log: (...args) => {
        const rendered = args.map(a => this.formatArg(a)).join(' ');
        this.appendLog('log', rendered);
      },
      info: (...args) => {
        const rendered = args.map(a => this.formatArg(a)).join(' ');
        this.appendLog('info', rendered);
      },
      warn: (...args) => {
        const rendered = args.map(a => this.formatArg(a)).join(' ');
        this.appendLog('warn', rendered);
      },
      error: (...args) => {
        const rendered = args.map(a => this.formatArg(a)).join(' ');
        this.appendLog('error', rendered);
      },
      table: (data) => {
        if (Array.isArray(data) && data.length > 0 && typeof data[0] === 'object') {
          const keys = Object.keys(data[0]);
          let tableHtml = '<table class="w-full text-left border-collapse border border-neutral-700 text-[11px] my-1"><thead class="bg-neutral-800 text-neutral-300"><tr><th class="p-1 border border-neutral-700 font-bold">(index)</th>';
          keys.forEach(k => { tableHtml += `<th class="p-1 border border-neutral-700 font-bold text-amber-400">${this.escapeHtml(k)}</th>`; });
          tableHtml += '</tr></thead><tbody>';
          data.forEach((row, i) => {
            tableHtml += `<tr class="hover:bg-neutral-800/50"><td class="p-1 border border-neutral-700 text-neutral-500 font-mono">${i}</td>`;
            keys.forEach(k => {
              tableHtml += `<td class="p-1 border border-neutral-700 font-mono">${this.escapeHtml(String(row[k]))}</td>`;
            });
            tableHtml += '</tr>';
          });
          tableHtml += '</tbody></table>';
          this.appendLog('table', tableHtml);
        } else {
          this.appendLog('table', this.formatArg(data));
        }
      }
    };

    // If live preview iframe is used, update iframe
    if (this.previewFrame) {
      const iframeDoc = this.previewFrame.contentDocument || this.previewFrame.contentWindow.document;
      if (iframeDoc) {
        iframeDoc.open();
        iframeDoc.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="UTF-8">
            <style>
              body { margin:0; padding:16px; background:#0c0c0c; color:#f5f5f5; font-family:monospace; }
            </style>
          </head>
          <body>
            <div id="app"></div>
            <script>
              window.onerror = function(msg, url, line) {
                parent.postMessage({ type: 'playjs_iframe_error', error: msg + ' (Line ' + line + ')' }, '*');
              };
            </script>
          </body>
          </html>
        `);
        iframeDoc.close();
      }
    }

    try {
      // Execute within async function wrapper
      const executionFn = new Function('console', 'document', 'window', `
        'use strict';
        return (async function(console, document, window) {
          ${code}
        })(console, document, window);
      `);

      // Target document is iframe document if preview mode or contains DOM operations
      const targetDoc = (this.previewFrame && this.previewFrame.contentDocument) 
        ? this.previewFrame.contentDocument 
        : document;
      
      const targetWin = (this.previewFrame && this.previewFrame.contentWindow) 
        ? this.previewFrame.contentWindow 
        : window;

      const promise = executionFn(customConsole, targetDoc, targetWin);

      Promise.race([
        promise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout: Eksekusi melebihi batas waktu 3 detik (mungkin terdapat perulangan tak hingga / infinite loop).')), 3000))
      ]).then((result) => {
        const duration = Math.round(performance.now() - startTime);
        if (this.execTimeEl) {
          this.execTimeEl.textContent = `${duration}ms`;
          this.execTimeEl.classList.remove('hidden');
        }

        if (result !== undefined) {
          this.appendLog('return', `↳ Nilai Kembalian: ${this.formatArg(result)}`);
        }

        // If code has DOM operations and user is on console, suggest or auto switch
        if (hasDomOperations && this.activeTab === 'console') {
          this.appendLog('info', '💡 Kode terdeteksi memanipulasi DOM. Buka tab <strong>"🌐 HTML Preview"</strong> untuk melihat tampilan live-nya!');
        }
      }).catch((err) => {
        const duration = Math.round(performance.now() - startTime);
        if (this.execTimeEl) {
          this.execTimeEl.textContent = `${duration}ms`;
          this.execTimeEl.classList.remove('hidden');
        }
        this.appendLog('error', err.message || String(err));
      });

    } catch (err) {
      const duration = Math.round(performance.now() - startTime);
      if (this.execTimeEl) {
        this.execTimeEl.textContent = `${duration}ms`;
        this.execTimeEl.classList.remove('hidden');
      }
      this.appendLog('error', err.message || String(err));
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.playgroundApp = new PlaygroundController();
});
