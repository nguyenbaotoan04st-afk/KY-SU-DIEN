// =============================================================================
// HỆ THỐNG TRẮC NGHIỆM ÔN TẬP KHÍ CỤ ĐIỆN (QUIZ MODULE) - CHỮ TO, RÕ RÀNG
// =============================================================================

class ElectricalQuiz {
    constructor() {
        this.quizzes = ELECTRICAL_DATA.quizzes;
        this.userAnswers = {};
        this.isSubmitted = false;
    }

    init() {
        this.renderQuiz();
        this.bindEvents();
    }

    renderQuiz() {
        const container = document.getElementById("quiz-questions-list");
        if (!container) return;

        container.innerHTML = this.quizzes.map((q, idx) => `
            <div class="p-6 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 shadow-sm" id="quiz-card-${q.id}">
                <div class="flex items-start gap-3.5 mb-4">
                    <span class="flex-shrink-0 w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-black text-sm flex items-center justify-center border border-blue-200 dark:border-blue-800 shadow-sm">
                        ${idx + 1}
                    </span>
                    <h4 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        ${q.question}
                    </h4>
                </div>

                <div class="space-y-2.5 pl-0 sm:pl-12" id="options-group-${q.id}">
                    ${q.options.map((opt, optIdx) => `
                        <label class="flex items-center gap-3.5 p-3.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-slate-700/50 cursor-pointer transition-all option-label-${q.id}" data-opt-idx="${optIdx}">
                            <input type="radio" name="quiz-${q.id}" value="${optIdx}" class="text-blue-600 focus:ring-blue-500 w-5 h-5 flex-shrink-0" ${this.userAnswers[q.id] === optIdx ? 'checked' : ''} ${this.isSubmitted ? 'disabled' : ''}>
                            <span class="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">${opt}</span>
                        </label>
                    `).join('')}
                </div>

                <div class="hidden mt-4 pl-0 sm:pl-12 pt-4 border-t border-slate-200 dark:border-slate-700 text-sm leading-relaxed" id="quiz-explain-${q.id}">
                    <!-- Sẽ render sau khi chấm điểm -->
                </div>
            </div>
        `).join('');

        this.updateStats();
    }

    bindEvents() {
        const container = document.getElementById("quiz-questions-list");
        if (!container) return;

        container.addEventListener("change", (e) => {
            if (e.target.type === "radio") {
                const qId = parseInt(e.target.name.replace("quiz-", ""));
                const selectedOpt = parseInt(e.target.value);
                this.userAnswers[qId] = selectedOpt;
                this.updateStats();
            }
        });

        const btnSubmit = document.getElementById("quiz-submit-btn");
        if (btnSubmit) {
            btnSubmit.addEventListener("click", () => this.submitQuiz());
        }

        const btnReset = document.getElementById("quiz-reset-btn");
        if (btnReset) {
            btnReset.addEventListener("click", () => this.resetQuiz());
        }
    }

    updateStats() {
        const answeredCount = Object.keys(this.userAnswers).length;
        const totalCount = this.quizzes.length;
        const countEl = document.getElementById("quiz-answered-count");
        if (countEl) countEl.textContent = `Đã làm: ${answeredCount} / ${totalCount} câu`;
    }

    submitQuiz() {
        const totalCount = this.quizzes.length;
        const answeredCount = Object.keys(this.userAnswers).length;

        if (answeredCount < totalCount) {
            if (!confirm(`Bạn mới trả lời ${answeredCount}/${totalCount} câu. Bạn có chắc chắn muốn nộp bài luôn không?`)) {
                return;
            }
        }

        this.isSubmitted = true;
        let score = 0;

        this.quizzes.forEach(q => {
            const userAns = this.userAnswers[q.id];
            const isCorrect = userAns === q.correct;
            if (isCorrect) score++;

            const explainEl = document.getElementById(`quiz-explain-${q.id}`);
            const cardEl = document.getElementById(`quiz-card-${q.id}`);

            if (explainEl && cardEl) {
                explainEl.classList.remove("hidden");
                if (isCorrect) {
                    cardEl.classList.add("ring-2", "ring-emerald-500", "border-emerald-500");
                    explainEl.innerHTML = `
                        <div class="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-2 border-emerald-300 dark:border-emerald-800">
                            <span class="font-extrabold flex items-center gap-1.5 text-base mb-1">✔ Chính xác!</span>
                            <p class="font-medium">${q.explanation}</p>
                        </div>
                    `;
                } else {
                    cardEl.classList.add("ring-2", "ring-rose-500", "border-rose-500");
                    explainEl.innerHTML = `
                        <div class="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border-2 border-rose-300 dark:border-rose-800">
                            <span class="font-extrabold flex items-center gap-1.5 text-base mb-1">✖ Chưa chính xác!</span>
                            <p class="mb-1.5"><strong>Đáp án đúng:</strong> <span class="text-emerald-700 dark:text-emerald-300 font-bold">${q.options[q.correct]}</span></p>
                            <p class="font-medium">${q.explanation}</p>
                        </div>
                    `;
                }
            }
        });

        const resultModal = document.getElementById("quiz-result-banner");
        if (resultModal) {
            resultModal.classList.remove("hidden");
            const scorePct = Math.round((score / totalCount) * 100);
            document.getElementById("quiz-final-score").textContent = `${score} / ${totalCount} (${scorePct}%)`;
            
            let message = "";
            if (scorePct >= 90) message = "🎉 Xuất sắc! Bạn nắm rất vững kiến thức khí cụ và mạch điện!";
            else if (scorePct >= 70) message = "👍 Rất tốt! Kiến thức cơ bản của bạn khá chắc chắn.";
            else message = "📖 Hãy xem lại lý thuyết trong thư viện và các mạch điện mẫu để ôn tập thêm nhé!";
            
            document.getElementById("quiz-final-msg").textContent = message;
            resultModal.scrollIntoView({ behavior: 'smooth' });
        }

        // Disable nút nộp
        const btnSubmit = document.getElementById("quiz-submit-btn");
        if (btnSubmit) btnSubmit.disabled = true;
    }

    resetQuiz() {
        this.userAnswers = {};
        this.isSubmitted = false;
        const resultModal = document.getElementById("quiz-result-banner");
        if (resultModal) resultModal.classList.add("hidden");

        const btnSubmit = document.getElementById("quiz-submit-btn");
        if (btnSubmit) btnSubmit.disabled = false;

        this.renderQuiz();
    }
}

window.ElectricalQuiz = ElectricalQuiz;
