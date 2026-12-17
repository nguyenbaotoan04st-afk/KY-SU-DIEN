// =============================================================================
// BỘ MÔ PHỎNG MẠCH ĐIỆN TƯƠNG TÁC ĐA DẠNG (CIRCUIT INTERACTIVE SIMULATOR)
// =============================================================================

class CircuitSimulator {
    constructor() {
        this.currentCircuitId = "circuit-dol";
        this.state = {
            cbMain: true,       // Aptomat đóng
            isRunning: false,   // Động cơ đang chạy
            isTripped: false,   // Rơ le nhiệt bị trip quá tải
            direction: "stop",  // "forward", "reverse", "stop"
            starDeltaStage: "off", // "star", "delta", "off"
            timerCountdown: 0,
            activePump: 1,      // Bơm 1 hay Bơm 2
            waterLevel: "normal" // "low", "normal", "high"
        };
        this.timer = null;
        this.logHistory = [];
    }

    init() {
        this.renderCircuitSelect();
        this.loadCircuit(this.currentCircuitId);
    }

    renderCircuitSelect() {
        const selectContainer = document.getElementById("circuit-select-tabs");
        if (!selectContainer) return;

        selectContainer.innerHTML = ELECTRICAL_DATA.circuits.map(c => `
            <button class="circuit-tab-btn px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 border ${c.id === this.currentCircuitId ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'}" data-circuit-id="${c.id}">
                ${c.name}
            </button>
        `).join('');

        selectContainer.querySelectorAll('.circuit-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-circuit-id');
                this.loadCircuit(id);
                selectContainer.querySelectorAll('.circuit-tab-btn').forEach(b => {
                    b.className = "circuit-tab-btn px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 border bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400";
                });
                btn.className = "circuit-tab-btn px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 border bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20";
            });
        });
    }

    loadCircuit(circuitId) {
        if (this.timer) clearInterval(this.timer);
        this.currentCircuitId = circuitId;
        const circuit = ELECTRICAL_DATA.circuits.find(c => c.id === circuitId);
        if (!circuit) return;

        // Reset state
        this.state = {
            cbMain: true,
            isRunning: false,
            isTripped: false,
            direction: "stop",
            starDeltaStage: "off",
            timerCountdown: 0,
            activePump: 1,
            waterLevel: "normal"
        };
        this.logHistory = [];

        // Header info
        document.getElementById("circuit-title").textContent = circuit.name;
        document.getElementById("circuit-english").textContent = circuit.englishName;
        document.getElementById("circuit-category-badge").textContent = circuit.category;
        document.getElementById("circuit-level-badge").textContent = circuit.level;
        document.getElementById("circuit-app-range").textContent = circuit.applicableRange;

        // BOM Table
        const bomTable = document.getElementById("circuit-bom-tbody");
        bomTable.innerHTML = circuit.bom.map(b => `
            <tr class="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors">
                <td class="py-3 px-3 font-mono font-extrabold text-sm text-blue-600 dark:text-blue-400">${b.code}</td>
                <td class="py-3 px-3 font-bold text-sm text-slate-900 dark:text-slate-100">${b.item}</td>
                <td class="py-3 px-3 text-center font-black text-sm text-slate-800 dark:text-slate-200">${b.qty}</td>
                <td class="py-3 px-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">${b.note}</td>
            </tr>
        `).join('');

        // SVG Render
        document.getElementById("schematic-power-container").innerHTML = circuit.powerDiagramSvg;
        document.getElementById("schematic-control-container").innerHTML = circuit.controlDiagramSvg;

        // Operation Steps
        const stepsContainer = document.getElementById("circuit-steps-container");
        stepsContainer.innerHTML = circuit.operationSteps.map(s => `
            <div class="relative pl-8 pb-5 border-l-2 border-blue-500/40 last:border-0 last:pb-0">
                <div class="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shadow-sm">
                    ${s.step}
                </div>
                <h5 class="text-base font-bold text-slate-900 dark:text-white mb-1.5">${s.title}</h5>
                <p class="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-normal">${s.desc}</p>
            </div>
        `).join('');

        this.renderDynamicControls();
        this.addLog(`Đã tải sơ đồ: ${circuit.name}. Sẵn sàng thực nghiệm đóng điện.`);
        this.updateSimulatorView();
    }

    renderDynamicControls() {
        const controlsContainer = document.getElementById("dynamic-sim-controls");
        if (!controlsContainer) return;

        if (this.currentCircuitId === "circuit-dol") {
            controlsContainer.innerHTML = `
                <div class="grid grid-cols-2 gap-2.5 mb-3">
                    <button id="btn-dol-start" class="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20 active:scale-95 transition-all">
                        <span>▶ START (SB2)</span>
                    </button>
                    <button id="btn-dol-stop" class="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-rose-600/20 active:scale-95 transition-all">
                        <span>⏹ STOP (SB1)</span>
                    </button>
                    <button id="btn-dol-trip" class="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 active:scale-95 transition-all">
                        <span>⚡ TRIP Quá Tải</span>
                    </button>
                    <button id="btn-dol-reset" class="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20 active:scale-95 transition-all">
                        <span>🔄 RESET FR</span>
                    </button>
                </div>
            `;
            document.getElementById("btn-dol-start")?.addEventListener("click", () => this.handleDolStart());
            document.getElementById("btn-dol-stop")?.addEventListener("click", () => this.handleDolStop());
            document.getElementById("btn-dol-trip")?.addEventListener("click", () => this.handleTrip());
            document.getElementById("btn-dol-reset")?.addEventListener("click", () => this.handleReset());

        } else if (this.currentCircuitId === "circuit-reversing") {
            controlsContainer.innerHTML = `
                <div class="grid grid-cols-2 gap-2.5 mb-3">
                    <button id="btn-rev-fwd" class="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20 active:scale-95 transition-all">
                        <span>⟳ CHẠY THUẬN (KM1)</span>
                    </button>
                    <button id="btn-rev-rev" class="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/20 active:scale-95 transition-all">
                        <span>⟲ CHẠY NGHỊCH (KM2)</span>
                    </button>
                    <button id="btn-rev-stop" class="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-rose-600/20 active:scale-95 transition-all">
                        <span>⏹ DỪNG MÁY (STOP)</span>
                    </button>
                    <button id="btn-rev-trip" class="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 active:scale-95 transition-all">
                        <span>⚡ TRIP Quá Tải</span>
                    </button>
                </div>
                <button id="btn-rev-reset" class="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs mb-3 shadow-md transition-all">
                    🔄 RESET Rơ Le Nhiệt
                </button>
            `;
            document.getElementById("btn-rev-fwd")?.addEventListener("click", () => this.handleRevFwd());
            document.getElementById("btn-rev-rev")?.addEventListener("click", () => this.handleRevRev());
            document.getElementById("btn-rev-stop")?.addEventListener("click", () => this.handleRevStop());
            document.getElementById("btn-rev-trip")?.addEventListener("click", () => this.handleTrip());
            document.getElementById("btn-rev-reset")?.addEventListener("click", () => this.handleReset());

        } else if (this.currentCircuitId === "circuit-star-delta") {
            controlsContainer.innerHTML = `
                <div class="grid grid-cols-2 gap-2.5 mb-3">
                    <button id="btn-sd-start" class="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20 active:scale-95 transition-all">
                        <span>▶ MỞ MÁY (Y-Δ Tự Động)</span>
                    </button>
                    <button id="btn-sd-stop" class="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-rose-600/20 active:scale-95 transition-all">
                        <span>⏹ DỪNG MÁY (STOP)</span>
                    </button>
                    <button id="btn-sd-trip" class="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 active:scale-95 transition-all">
                        <span>⚡ TRIP Quá Tải</span>
                    </button>
                    <button id="btn-sd-reset" class="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20 active:scale-95 transition-all">
                        <span>🔄 RESET FR</span>
                    </button>
                </div>
            `;
            document.getElementById("btn-sd-start")?.addEventListener("click", () => this.handleStarDeltaStart());
            document.getElementById("btn-sd-stop")?.addEventListener("click", () => this.handleStarDeltaStop());
            document.getElementById("btn-sd-trip")?.addEventListener("click", () => this.handleTrip());
            document.getElementById("btn-sd-reset")?.addEventListener("click", () => this.handleReset());

        } else if (this.currentCircuitId === "circuit-dual-pump") {
            controlsContainer.innerHTML = `
                <div class="space-y-2 mb-3">
                    <div class="grid grid-cols-2 gap-2.5">
                        <button id="btn-pump-low" class="py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md active:scale-95 transition-all">
                            💧 Phao Báo Cạn Nước (Bơm Chạy)
                        </button>
                        <button id="btn-pump-high" class="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md active:scale-95 transition-all">
                            🌊 Phao Báo Đầy Nước (Ngắt Bơm)
                        </button>
                    </div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <button id="btn-pump-fail1" class="py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md active:scale-95 transition-all">
                            ⚡ Bơm 1 Bị Lỗi (Chuyển Bơm 2)
                        </button>
                        <button id="btn-pump-reset" class="py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md active:scale-95 transition-all">
                            🔄 Reset Trạng Thái
                        </button>
                    </div>
                </div>
            `;
            document.getElementById("btn-pump-low")?.addEventListener("click", () => this.handlePumpWaterLow());
            document.getElementById("btn-pump-high")?.addEventListener("click", () => this.handlePumpWaterHigh());
            document.getElementById("btn-pump-fail1")?.addEventListener("click", () => this.handlePump1Fail());
            document.getElementById("btn-pump-reset")?.addEventListener("click", () => this.handleReset());
        }

        // Toggle CB Switch
        const btnToggleCB = document.getElementById("sim-action-toggle-cb");
        if (btnToggleCB) {
            btnToggleCB.onclick = () => this.handleToggleCB();
        }
    }

    handleToggleCB() {
        this.state.cbMain = !this.state.cbMain;
        if (!this.state.cbMain) {
            this.state.isRunning = false;
            this.state.direction = "stop";
            this.state.starDeltaStage = "off";
            if (this.timer) clearInterval(this.timer);
            this.addLog("Đã gạt ngắt Aptomat QF1. Mạch mất nguồn toàn phần.");
        } else {
            this.addLog("Đã đóng Aptomat QF1. Nguồn 3 pha và mạch điều khiển sẵn sàng.");
        }
        this.updateSimulatorView();
    }

    // --- Mạch 1: DOL ---
    handleDolStart() {
        if (!this.state.cbMain) {
            this.addLog("CẢNH BÁO: Aptomat chưa đóng! Không có điện nguồn cấp vào mạch.", "warn");
            return;
        }
        if (this.state.isTripped) {
            this.addLog("LỖI: Rơ le nhiệt FR đang bị ngắt quá tải (Trip). Hãy bấm RESET trước!", "error");
            return;
        }
        if (this.state.isRunning) return;

        this.state.isRunning = true;
        this.addLog("Đã ấn nút START (SB2): Cuộn hút Contactor KM có điện!");
        this.addLog("Tiếp điểm phụ KM(13-14) đóng lại tự giữ, tiếp điểm chính đóng cấp điện cho Động cơ M.");
        this.addLog("Đèn RUN (Đỏ) SÁNG. Động cơ quay tốc độ định mức 1450 RPM.", "success");
        this.updateSimulatorView();
    }

    handleDolStop() {
        if (!this.state.isRunning && !this.state.isTripped) return;
        this.state.isRunning = false;
        this.addLog("Đã ấn nút STOP (SB1): Mạch điều khiển hở, cuộn hút KM mất điện.");
        this.addLog("Tiếp điểm nhả ra: Động cơ dừng quay. Đèn STOP (Xanh) sáng.", "info");
        this.updateSimulatorView();
    }

    // --- Mạch 2: Đảo chiều quay ---
    handleRevFwd() {
        if (!this.state.cbMain || this.state.isTripped) return;
        if (this.state.direction === "reverse") {
            this.addLog("CẢNH BÁO KHÓA CHÉO (Interlocking): Động cơ đang chạy Nghịch! Tiếp điểm NC KM2 đang mở khóa chéo ngăn cấp điện cho KM1. Bắt buộc bấm STOP trước!", "warn");
            return;
        }
        this.state.isRunning = true;
        this.state.direction = "forward";
        this.addLog("Đã ấn nút CHẠY THUẬN (SB2): Cuộn KM1 có điện, tiếp điểm KM1(NC) mở ra khóa chéo KM2.");
        this.addLog("Động cơ quay THEO CHIỀU KIM ĐỒNG HỒ (+1450 RPM).", "success");
        this.updateSimulatorView();
    }

    handleRevRev() {
        if (!this.state.cbMain || this.state.isTripped) return;
        if (this.state.direction === "forward") {
            this.addLog("CẢNH BÁO KHÓA CHÉO (Interlocking): Động cơ đang chạy Thuận! Tiếp điểm NC KM1 đang mở khóa chéo ngăn cấp điện cho KM2. Bắt buộc bấm STOP trước!", "warn");
            return;
        }
        this.state.isRunning = true;
        this.state.direction = "reverse";
        this.addLog("Đã ấn nút CHẠY NGHỊCH (SB3): Cuộn KM2 có điện, đảo 2 pha L1-L3, tiếp điểm KM2(NC) mở ra khóa chéo KM1.");
        this.addLog("Động cơ quay NGƯỢC CHIỀU KIM ĐỒNG HỒ (-1450 RPM).", "success");
        this.updateSimulatorView();
    }

    handleRevStop() {
        this.state.isRunning = false;
        this.state.direction = "stop";
        this.addLog("Đã ấn STOP: Các contactor nhả ra, khóa liên động được giải phóng. Động cơ dừng hẳn.");
        this.updateSimulatorView();
    }

    // --- Mạch 3: Sao - Tam giác ---
    handleStarDeltaStart() {
        if (!this.state.cbMain || this.state.isTripped) return;
        if (this.state.isRunning) return;

        this.state.isRunning = true;
        this.state.starDeltaStage = "star";
        this.state.timerCountdown = 4;

        this.addLog("Nhấn START: Contactor KM_Star (K3) đóng trước -> Contactor KM_Main (K1) đóng sau.");
        this.addLog("GIAI ĐOẠN 1: Động cơ đang chạy SAO (Y). Điện áp pha 220V, dòng mở máy giảm 3 lần!", "info");
        this.addLog("Timer KT bắt đầu đếm trễ 4 giây...");

        this.updateSimulatorView();

        this.timer = setInterval(() => {
            this.state.timerCountdown--;
            if (this.state.timerCountdown > 0) {
                this.addLog(`Timer KT đếm ngược: còn ${this.state.timerCountdown} giây...`);
            } else {
                clearInterval(this.timer);
                this.state.starDeltaStage = "delta";
                this.addLog("HẾT THỜI GIAN TRỄ: Tiếp điểm KT ngắt cuộn KM_Star -> Đóng cuộn KM_Delta (K2)!", "warn");
                this.addLog("GIAI ĐOẠN 2: Động cơ chuyển sang chạy TAM GIÁC (Δ). Điện áp đặt đủ 380V, đạt 100% công suất!", "success");
                this.updateSimulatorView();
            }
        }, 1000);
    }

    handleStarDeltaStop() {
        if (this.timer) clearInterval(this.timer);
        this.state.isRunning = false;
        this.state.starDeltaStage = "off";
        this.addLog("Đã nhấn STOP: Cắt toàn bộ các Contactor KM_Main, KM_Delta, KM_Star.");
        this.updateSimulatorView();
    }

    // --- Mạch 4: 2 Bơm luân phiên ---
    handlePumpWaterLow() {
        if (!this.state.cbMain) return;
        this.state.waterLevel = "low";
        this.state.isRunning = true;

        this.addLog(`Nước cạn xuống mức MIN -> Tiếp điểm phao đóng kín.`);
        this.addLog(`Hệ thống kích chạy [BƠM ${this.state.activePump}] để cấp nước lên bồn.`, "success");
        this.updateSimulatorView();
    }

    handlePumpWaterHigh() {
        if (!this.state.isRunning) return;
        this.state.waterLevel = "high";
        this.state.isRunning = false;

        this.addLog(`Nước đã dâng đầy mức MAX -> Phao ngắt, [BƠM ${this.state.activePump}] DỪNG.`);
        // Đảo luân phiên
        this.state.activePump = this.state.activePump === 1 ? 2 : 1;
        this.addLog(`Rơ le luân phiên đảo trạng thái: Lần cạn nước tiếp theo sẽ ưu tiên chạy [BƠM ${this.state.activePump}].`, "info");
        this.updateSimulatorView();
    }

    handlePump1Fail() {
        this.addLog("SỰ CỐ: Bơm 1 bị kẹt rác, rơ le nhiệt FR1 nhảy Trip quá tải!", "error");
        this.state.activePump = 2;
        this.state.isRunning = true;
        this.addLog("Mạch tự động kích hoạt chế độ dự phòng khẩn cấp: ÉP BƠM 2 CHẠY THẾ CHỖ NGAY LẬP TỨC!", "warn");
        this.updateSimulatorView();
    }

    // --- Trip & Reset Chung ---
    handleTrip() {
        if (!this.state.cbMain) return;
        if (this.timer) clearInterval(this.timer);
        this.state.isTripped = true;
        this.state.isRunning = false;
        this.state.direction = "stop";
        this.state.starDeltaStage = "off";

        this.addLog("SỰ CỐ QUÁ TẢI (TRIP): Dòng điện vượt ngưỡng nung nóng thanh lưỡng kim FR!", "error");
        this.addLog("Tiếp điểm FR(95-96) MỞ RA ngắt khẩn cấp toàn bộ mạch điều khiển -> Động cơ DỪNG!");
        this.addLog("Tiếp điểm FR(97-98) ĐÓNG LẠI -> Đèn Báo Lỗi TRIP (Vàng) sáng nhấp nháy, Còi hú!", "warn");
        this.updateSimulatorView();
    }

    handleReset() {
        if (this.timer) clearInterval(this.timer);
        this.state.isTripped = false;
        this.state.isRunning = false;
        this.state.direction = "stop";
        this.state.starDeltaStage = "off";
        this.addLog("Đã bấm nút RESET trên Rơ le nhiệt FR. Các tiếp điểm 95-96 và 97-98 trở lại trạng thái ban đầu.", "success");
        this.updateSimulatorView();
    }

    updateSimulatorView() {
        const motorStatusEl = document.getElementById("sim-status-motor");
        const btnToggleCB = document.getElementById("sim-action-toggle-cb");

        if (btnToggleCB) {
            btnToggleCB.textContent = this.state.cbMain ? "Gạt Tắt CB (QF1)" : "Đóng Bật CB (QF1)";
            btnToggleCB.className = this.state.cbMain ? 
                "px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800" :
                "px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-800";
        }

        if (motorStatusEl) {
            if (!this.state.cbMain) {
                motorStatusEl.innerHTML = '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"><span class="w-2 h-2 rounded-full bg-slate-400"></span> MẤT NGUỒN</span>';
            } else if (this.state.isTripped) {
                motorStatusEl.innerHTML = '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 animate-pulse"><span class="w-2 h-2 rounded-full bg-amber-500"></span> SỰ CỐ TRIP QUÁ TẢI</span>';
            } else if (this.state.isRunning) {
                let text = "ĐANG CHẠY (1450 RPM)";
                if (this.state.direction === "forward") text = "CHẠY THUẬN (+1450 RPM)";
                if (this.state.direction === "reverse") text = "CHẠY NGHỊCH (-1450 RPM)";
                if (this.state.starDeltaStage === "star") text = `CHẠY SAO Y (Đang đếm ${this.state.timerCountdown}s)`;
                if (this.state.starDeltaStage === "delta") text = "CHẠY TAM GIÁC Δ (100% TẢI)";
                if (this.currentCircuitId === "circuit-dual-pump") text = `ĐANG CHẠY [BƠM ${this.state.activePump}]`;

                motorStatusEl.innerHTML = `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400"><span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> ${text}</span>`;
            } else {
                motorStatusEl.innerHTML = '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400"><span class="w-2 h-2 rounded-full bg-blue-500"></span> ĐANG DỪNG CHỜ</span>';
            }
        }

        // SVG Motor and Coils highlight
        const motorCircle = document.getElementById("sim-motor-circle");
        const kmCoil = document.getElementById("sim-km-coil");
        const lampRunEl = document.getElementById("sim-lamp-run");
        const lampStopEl = document.getElementById("sim-lamp-stop");
        const lampTripEl = document.getElementById("sim-lamp-trip");

        if (motorCircle) {
            if (this.state.isRunning) {
                motorCircle.setAttribute("stroke", "#10b981");
                motorCircle.setAttribute("stroke-width", "3");
                motorCircle.classList.add("motor-spinning");
            } else {
                motorCircle.setAttribute("stroke", "currentColor");
                motorCircle.setAttribute("stroke-width", "2.5");
                motorCircle.classList.remove("motor-spinning");
            }
        }

        if (kmCoil) {
            if (this.state.isRunning) {
                kmCoil.setAttribute("fill", "#fef08a");
                kmCoil.setAttribute("stroke", "#eab308");
            } else {
                kmCoil.setAttribute("fill", "none");
                kmCoil.setAttribute("stroke", "currentColor");
            }
        }

        if (lampRunEl) {
            if (this.state.isRunning) {
                lampRunEl.setAttribute("fill", "#ef4444");
                lampRunEl.classList.add("lamp-glow-red");
            } else {
                lampRunEl.setAttribute("fill", "none");
                lampRunEl.classList.remove("lamp-glow-red");
            }
        }

        if (lampStopEl) {
            if (!this.state.isRunning && this.state.cbMain && !this.state.isTripped) {
                lampStopEl.setAttribute("fill", "#10b981");
                lampStopEl.classList.add("lamp-glow-green");
            } else {
                lampStopEl.setAttribute("fill", "none");
                lampStopEl.classList.remove("lamp-glow-green");
            }
        }

        if (lampTripEl) {
            if (this.state.isTripped) {
                lampTripEl.setAttribute("fill", "#f59e0b");
                lampTripEl.classList.add("lamp-glow-amber", "animate-pulse");
            } else {
                lampTripEl.setAttribute("fill", "none");
                lampTripEl.classList.remove("lamp-glow-amber", "animate-pulse");
            }
        }

        // Wires
        const wires = document.querySelectorAll(".sim-wire-m1, .sim-wire-m2, .sim-wire-m3");
        wires.forEach(w => {
            if (this.state.isRunning) {
                w.setAttribute("stroke", "#3b82f6");
                w.setAttribute("stroke-width", "3");
                w.classList.add("active-wire-glow");
            } else {
                w.setAttribute("stroke", "currentColor");
                w.setAttribute("stroke-width", "2");
                w.classList.remove("active-wire-glow");
            }
        });

        this.renderLogs();
    }

    addLog(msg, type = "normal") {
        const time = new Date().toLocaleTimeString('vi-VN');
        this.logHistory.unshift({ time, msg, type });
        if (this.logHistory.length > 25) this.logHistory.pop();
        this.renderLogs();
    }

    renderLogs() {
        const logBox = document.getElementById("sim-log-terminal");
        if (!logBox) return;

        logBox.innerHTML = this.logHistory.map(l => {
            let color = "text-slate-300";
            let prefix = "●";
            if (l.type === "error") {
                color = "text-rose-400 font-semibold";
                prefix = "✖";
            } else if (l.type === "warn") {
                color = "text-amber-400 font-semibold";
                prefix = "▲";
            } else if (l.type === "success") {
                color = "text-emerald-400 font-semibold";
                prefix = "✔";
            } else if (l.type === "info") {
                color = "text-blue-400";
                prefix = "ℹ";
            }

            return `
                <div class="py-1 border-b border-slate-800/80 last:border-0 ${color}">
                    <span class="text-[10px] text-slate-500 font-mono mr-1.5">[${l.time}]</span>
                    <span class="mr-1">${prefix}</span>
                    <span>${l.msg}</span>
                </div>
            `;
        }).join('');
    }
}

window.CircuitSimulator = CircuitSimulator;
