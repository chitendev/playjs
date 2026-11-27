/**
 * playjs - Materi Pembelajaran Controller
 */

class MateriController {
  constructor() {
    this.modules = window.MATERI_DATA || [];
    this.currentModuleIndex = 0;
    this.completedModules = new Set(
      JSON.parse(localStorage.getItem('playjs_materi_completed') || '[]')
    );

    this.initDOM();
    this.bindEvents();
    this.render();
  }

  initDOM() {
    this.sidebarListEl = document.getElementById('materi-sidebar-list');
    this.badgeEl = document.getElementById('materi-badge');
    this.durationEl = document.getElementById('materi-duration');
    this.titleEl = document.getElementById('materi-title');
    this.subtitleEl = document.getElementById('materi-subtitle');
    this.contentBodyEl = document.getElementById('materi-content-body');
    this.codePreviewEl = document.getElementById('materi-code-preview');
    this.overallProgressEl = document.getElementById('materi-overall-progress');

    this.btnPrev = document.getElementById('btn-materi-prev');
    this.btnNext = document.getElementById('btn-materi-next');
    this.btnCopyCode = document.getElementById('btn-copy-materi-code');
    this.btnRunInPlayground = document.getElementById('btn-run-materi-in-playground');
    this.btnGoPlayground = document.getElementById('btn-materi-go-playground');

    // Quiz elements
    this.quizQuestionEl = document.getElementById('materi-quiz-question');
    this.quizOptionsEl = document.getElementById('materi-quiz-options');
    this.quizFeedbackEl = document.getElementById('materi-quiz-feedback');
  }

  bindEvents() {
    if (this.btnPrev) {
      this.btnPrev.addEventListener('click', () => {
        if (this.currentModuleIndex > 0) {
          this.currentModuleIndex--;
          this.render();
          if (window.sound) window.sound.playClick();
        }
      });
    }

    if (this.btnNext) {
      this.btnNext.addEventListener('click', () => {
        if (this.currentModuleIndex < this.modules.length - 1) {
          this.currentModuleIndex++;
          this.render();
          if (window.sound) window.sound.playClick();
        }
      });
    }

    if (this.btnCopyCode) {
      this.btnCopyCode.addEventListener('click', () => {
        const currentMod = this.modules[this.currentModuleIndex];
        if (!currentMod) return;
        navigator.clipboard.writeText(currentMod.codeExample).then(() => {
          const orig = this.btnCopyCode.textContent;
          this.btnCopyCode.textContent = '✓ Disalin!';
          setTimeout(() => { this.btnCopyCode.textContent = orig; }, 1500);
          if (window.sound) window.sound.playClick();
        });
      });
    }

    if (this.btnRunInPlayground) {
      this.btnRunInPlayground.addEventListener('click', () => {
        const currentMod = this.modules[this.currentModuleIndex];
        if (!currentMod) return;
        this.sendCodeToPlayground(currentMod.codeExample);
      });
    }

    if (this.btnGoPlayground) {
      this.btnGoPlayground.addEventListener('click', () => {
        const navPlayground = document.getElementById('nav-tab-playground');
        if (navPlayground) navPlayground.click();
      });
    }
  }

  sendCodeToPlayground(code) {
    if (window.playgroundApp) {
      window.playgroundApp.setCode(code);
    } else {
      localStorage.setItem('playjs_playground_code', code);
    }

    // Switch view to playground
    const navPlayground = document.getElementById('nav-tab-playground');
    if (navPlayground) {
      navPlayground.click();
    }

    if (window.sound) window.sound.playLevelUp();
  }

  saveProgress() {
    localStorage.setItem(
      'playjs_materi_completed',
      JSON.stringify(Array.from(this.completedModules))
    );
    this.updateProgressBadge();
  }

  updateProgressBadge() {
    if (this.overallProgressEl) {
      this.overallProgressEl.textContent = `${this.completedModules.size} / ${this.modules.length} Modul Selesai`;
    }
  }

  render() {
    if (!this.modules.length) return;
    const current = this.modules[this.currentModuleIndex];
    if (!current) return;

    // Render Sidebar List
    if (this.sidebarListEl) {
      this.sidebarListEl.innerHTML = this.modules.map((mod, idx) => {
        const isActive = idx === this.currentModuleIndex;
        const isDone = this.completedModules.has(mod.id);
        return `
          <button data-mod-idx="${idx}" class="w-full text-left p-2.5 border-2 transition-all cursor-pointer flex items-center justify-between gap-2 ${
            isActive
              ? 'bg-amber-400 text-black border-black font-bold shadow-[2px_2px_0px_0px_#fff]'
              : 'bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-600 hover:bg-neutral-900'
          }">
            <div class="flex items-center gap-2 overflow-hidden">
              <span class="text-xs font-mono ${isActive ? 'text-black' : 'text-neutral-500'}">0${idx + 1}.</span>
              <span class="text-xs truncate ${isActive ? 'font-black' : 'font-medium'}">${mod.title}</span>
            </div>
            <span>${isDone ? '✅' : '⚪'}</span>
          </button>
        `;
      }).join('');

      // Add click listeners to sidebar buttons
      this.sidebarListEl.querySelectorAll('[data-mod-idx]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const idx = parseInt(btn.getAttribute('data-mod-idx'), 10);
          this.currentModuleIndex = idx;
          this.render();
          if (window.sound) window.sound.playClick();
        });
      });
    }

    // Render Detail Header
    if (this.badgeEl) this.badgeEl.textContent = current.badge;
    if (this.durationEl) this.durationEl.textContent = `⏱️ Est. ${current.duration} Baca`;
    if (this.titleEl) this.titleEl.textContent = current.title;
    if (this.subtitleEl) this.subtitleEl.textContent = current.subtitle;

    // Render Body & Code
    if (this.contentBodyEl) this.contentBodyEl.innerHTML = current.theoryHtml;
    if (this.codePreviewEl) this.codePreviewEl.textContent = current.codeExample;

    // Prev / Next button states
    if (this.btnPrev) this.btnPrev.disabled = this.currentModuleIndex === 0;
    if (this.btnNext) this.btnNext.disabled = this.currentModuleIndex === this.modules.length - 1;

    // Render Quiz
    this.renderQuiz(current);
    this.updateProgressBadge();
  }

  renderQuiz(mod) {
    if (!this.quizQuestionEl || !this.quizOptionsEl || !this.quizFeedbackEl) return;
    
    this.quizFeedbackEl.className = 'hidden p-3 text-xs font-bold';
    this.quizQuestionEl.textContent = mod.quiz.question;
    
    const isAlreadyCompleted = this.completedModules.has(mod.id);

    this.quizOptionsEl.innerHTML = mod.quiz.options.map((opt, optIdx) => {
      return `
        <button data-opt-idx="${optIdx}" class="p-3 bg-neutral-900 border-2 border-neutral-700 hover:border-amber-400 hover:bg-neutral-800 text-left text-xs font-mono text-neutral-200 transition-all cursor-pointer">
          <span class="text-amber-400 font-bold mr-1.5">[${String.fromCharCode(65 + optIdx)}]</span> ${opt}
        </button>
      `;
    }).join('');

    this.quizOptionsEl.querySelectorAll('[data-opt-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = parseInt(btn.getAttribute('data-opt-idx'), 10);
        if (chosen === mod.quiz.correctIndex) {
          // Correct!
          this.quizFeedbackEl.className = 'p-3 bg-emerald-950/80 border-2 border-emerald-500 text-emerald-200 text-xs font-bold block';
          this.quizFeedbackEl.innerHTML = `🎉 TEPAT SEKALI! ${mod.quiz.explanation}`;
          
          if (!this.completedModules.has(mod.id)) {
            this.completedModules.add(mod.id);
            this.saveProgress();

            // Reward player XP & Coins in gameState
            if (window.gameState && window.gameState.state) {
              window.gameState.state.player.xp += 25;
              window.gameState.state.player.coins += 10;
              window.gameState.save();
              if (window.updatePlayerHUD) window.updatePlayerHUD();
            }
            if (window.sound) window.sound.playVictory();
          } else {
            if (window.sound) window.sound.playHit();
          }

          // Re-render sidebar checkmarks
          this.render();
        } else {
          // Incorrect
          this.quizFeedbackEl.className = 'p-3 bg-red-950/80 border-2 border-red-500 text-red-200 text-xs font-bold block';
          this.quizFeedbackEl.innerHTML = `❌ Kurang tepat. Coba baca kembali materi di atas dan pilih jawaban yang benar!`;
          if (window.sound) window.sound.playDamage();
        }
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.materiApp = new MateriController();
});
