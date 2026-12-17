// =============================================================================
// MAIN APPLICATION LOGIC (APP.JS) - BẢN TỐI ƯU CỠ CHỮ & ĐỘ RÕ NÉT CAO
// =============================================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Quản lý Dark / Light mode
    initTheme();

    // 2. Quản lý Cỡ chữ To / Nhỏ (Font size control)
    initFontSizeControl();

    // 3. Render danh mục loại khí cụ
    renderCategories();

    // 4. Render danh sách thẻ khí cụ điện
    renderComponents(ELECTRICAL_DATA.components);

    // 5. Render Bảng tra cứu ký hiệu IEC Cheat Sheet
    renderCheatSheet();

    // 6. Khởi tạo Trình mô phỏng mạch điện
    const sim = new CircuitSimulator();
    sim.init();

    // 7. Khởi tạo Bộ trắc nghiệm Quiz
    const quiz = new ElectricalQuiz();
    quiz.init();

    // 8. Gắn các sự kiện tìm kiếm & lọc
    bindFilterEvents();

    // 9. Quản lý chuyển Tab chính
    initTabNavigation();

    // 10. Công cụ so sánh khí cụ
    initComparisonTool();

    // 11. Cẩm nang Kỹ sư Thiết kế Điện & Máy tính kỹ thuật
    if (typeof DesignGuideModule !== "undefined") {
        DesignGuideModule.init();
    }

    // 12. Module An toàn điện & Mô phỏng phóng điện
    if (typeof SafetyModule !== "undefined") {
        SafetyModule.init();
    }
});

// Font Size Control
function initFontSizeControl() {
    const btnDec = document.getElementById("font-size-dec");
    const btnReset = document.getElementById("font-size-reset");
    const btnInc = document.getElementById("font-size-inc");

    const savedSize = localStorage.getItem("app_font_size") || "large";
    applyFontSize(savedSize);

    if (btnDec) {
        btnDec.addEventListener("click", () => applyFontSize("normal"));
    }
    if (btnReset) {
        btnReset.addEventListener("click", () => applyFontSize("large"));
    }
    if (btnInc) {
        btnInc.addEventListener("click", () => applyFontSize("xlarge"));
    }
}

function applyFontSize(level) {
    const root = document.documentElement;
    root.classList.remove("font-size-normal", "font-size-large", "font-size-xlarge");

    const btnDec = document.getElementById("font-size-dec");
    const btnReset = document.getElementById("font-size-reset");
    const btnInc = document.getElementById("font-size-inc");

    // Reset styles on buttons
    [btnDec, btnReset, btnInc].forEach(b => {
        if (b) {
            b.className = "px-2 py-1 text-xs font-bold rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors";
        }
    });

    if (level === "normal") {
        root.classList.add("font-size-normal");
        if (btnDec) btnDec.className = "px-2 py-1 text-xs font-black rounded-lg bg-blue-600 text-white shadow-sm";
    } else if (level === "xlarge") {
        root.classList.add("font-size-xlarge");
        if (btnInc) btnInc.className = "px-2 py-1 text-xs font-black rounded-lg bg-blue-600 text-white shadow-sm";
    } else {
        root.classList.add("font-size-large");
        if (btnReset) btnReset.className = "px-2 py-1 text-xs font-black rounded-lg bg-blue-600 text-white shadow-sm";
    }

    localStorage.setItem("app_font_size", level);
}

// Theme Management
function initTheme() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    const isDark = localStorage.getItem("theme") === "dark" || 
        (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);

    if (isDark) {
        document.documentElement.classList.add("dark");
    } else {
        document.documentElement.classList.remove("dark");
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const currentlyDark = document.documentElement.classList.contains("dark");
            if (currentlyDark) {
                document.documentElement.classList.remove("dark");
                localStorage.setItem("theme", "light");
            } else {
                document.documentElement.classList.add("dark");
                localStorage.setItem("theme", "dark");
            }
        });
    }
}

// Tab Navigation
function initTabNavigation() {
    const navButtons = document.querySelectorAll(".nav-tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel-section");

    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetTab = btn.getAttribute("data-tab");
            
            navButtons.forEach(b => {
                b.classList.remove("active-nav-tab", "text-blue-600", "dark:text-blue-400", "border-blue-600", "bg-blue-50", "dark:bg-blue-950/60");
                b.classList.add("text-slate-700", "dark:text-slate-300", "border-transparent");
            });

            btn.classList.add("active-nav-tab", "text-blue-600", "dark:text-blue-400", "border-blue-600");
            btn.classList.remove("text-slate-700", "dark:text-slate-300", "border-transparent");

            tabPanels.forEach(panel => {
                if (panel.id === `panel-${targetTab}`) {
                    panel.classList.remove("hidden");
                } else {
                    panel.classList.add("hidden");
                }
            });

            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });
}

// Categories Filter
function renderCategories() {
    const filterContainer = document.getElementById("category-filter-list");
    if (!filterContainer) return;

    filterContainer.innerHTML = ELECTRICAL_DATA.categories.map((cat, idx) => `
        <button class="cat-filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${idx === 0 ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20' : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-blue-500'}" data-category="${cat.id}">
            ${cat.name}
        </button>
    `).join('');

    filterContainer.querySelectorAll('.cat-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterContainer.querySelectorAll('.cat-filter-btn').forEach(b => {
                b.className = "cat-filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-blue-500";
            });
            btn.className = "cat-filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20";

            const catId = btn.getAttribute('data-category');
            filterComponents(catId, document.getElementById('search-input')?.value || '');
        });
    });
}

function bindFilterEvents() {
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const activeCatBtn = document.querySelector(".cat-filter-btn.bg-blue-600");
            const catId = activeCatBtn ? activeCatBtn.getAttribute("data-category") : "all";
            filterComponents(catId, e.target.value);
        });
    }
}

function filterComponents(categoryId, keyword) {
    keyword = keyword.toLowerCase().trim();
    let filtered = ELECTRICAL_DATA.components;

    if (categoryId && categoryId !== "all") {
        filtered = filtered.filter(c => c.category === categoryId);
    }

    if (keyword) {
        filtered = filtered.filter(c => 
            c.name.toLowerCase().includes(keyword) ||
            c.englishName.toLowerCase().includes(keyword) ||
            c.letterCode.toLowerCase().includes(keyword) ||
            c.summary.toLowerCase().includes(keyword) ||
            c.abbreviations.some(a => a.term.toLowerCase().includes(keyword) || a.meaning.toLowerCase().includes(keyword))
        );
    }

    renderComponents(filtered);
}

// Render Components Grid (Font to, rõ ràng)
function renderComponents(list) {
    const grid = document.getElementById("components-grid");
    const countEl = document.getElementById("components-count-badge");
    if (countEl) countEl.textContent = `${list.length} thiết bị`;

    if (!grid) return;

    if (list.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-16 text-center">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 mb-3">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <h4 class="text-base font-bold text-slate-800 dark:text-slate-200">Không tìm thấy khí cụ phù hợp</h4>
                <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">Hãy thử tìm với từ khóa khác (ví dụ: Contactor, MCB, FR, 95-96...)</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = list.map(item => `
        <div class="group relative rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 p-6 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
            <div>
                <!-- Header Card -->
                <div class="flex items-start justify-between gap-3 mb-3">
                    <div>
                        <span class="inline-block px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-800 mb-2">
                            MÃ: ${item.letterCode}
                        </span>
                        <h3 class="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                            ${item.name}
                        </h3>
                        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 italic mt-0.5">
                            ${item.englishName}
                        </p>
                    </div>
                    <span class="px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600">
                        ${item.badge}
                    </span>
                </div>

                <!-- SVG Symbol Preview -->
                <div class="my-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-900 dark:text-slate-100 overflow-hidden">
                    <div class="w-44 h-32 flex items-center justify-center">
                        ${item.symbolSvg}
                    </div>
                </div>

                <!-- Summary Description -->
                <p class="text-sm text-slate-700 dark:text-slate-200 leading-relaxed mb-4 font-normal">
                    ${item.summary}
                </p>

                <!-- Abbreviations Badges -->
                <div class="flex flex-wrap gap-2 mb-4">
                    ${item.abbreviations.slice(0, 3).map(a => `
                        <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600" title="${a.meaning}">
                            ${a.term}
                        </span>
                    `).join('')}
                    ${item.abbreviations.length > 3 ? `<span class="text-xs font-bold text-slate-500 self-center">+${item.abbreviations.length - 3}</span>` : ''}
                </div>
            </div>

            <!-- Footer Action Button -->
            <button class="w-full mt-3 py-3 px-4 rounded-xl bg-blue-50 dark:bg-slate-700 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white text-blue-700 dark:text-blue-300 text-sm font-bold flex items-center justify-center gap-2 border border-blue-200 dark:border-slate-600 transition-all shadow-sm view-detail-btn" data-id="${item.id}">
                <span>Xem chi tiết lý thuyết & ứng dụng</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
        </div>
    `).join('');

    // Attach click modal event
    grid.querySelectorAll('.view-detail-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            openDetailModal(id);
        });
    });
}

// Modal View Details (Cỡ chữ to & phân mục sắc nét)
function openDetailModal(componentId) {
    const item = ELECTRICAL_DATA.components.find(c => c.id === componentId);
    if (!item) return;

    const modal = document.getElementById("detail-modal");
    if (!modal) return;

    document.getElementById("modal-title").textContent = item.name;
    document.getElementById("modal-english").textContent = item.englishName;
    document.getElementById("modal-letter-code").textContent = item.letterCode;
    document.getElementById("modal-symbol-container").innerHTML = item.symbolSvg;
    document.getElementById("modal-summary").textContent = item.summary;
    document.getElementById("modal-theory-content").innerHTML = item.theory;

    // Abbreviations
    const abbrContainer = document.getElementById("modal-abbr-list");
    abbrContainer.innerHTML = item.abbreviations.map(a => `
        <li class="flex items-start gap-2.5 text-sm p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
            <span class="font-mono font-black px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex-shrink-0 text-xs">${a.term}</span>
            <span class="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">${a.meaning}</span>
        </li>
    `).join('');

    // Specs
    const specsContainer = document.getElementById("modal-specs-list");
    specsContainer.innerHTML = item.parameters.map(p => `
        <tr class="border-b border-slate-200 dark:border-slate-700">
            <td class="py-3 pr-4 font-bold text-slate-900 dark:text-white text-sm w-2/5">${p.name}</td>
            <td class="py-3 text-slate-800 dark:text-slate-200 text-sm leading-relaxed">${p.value}</td>
        </tr>
    `).join('');

    // Applications
    const appContainer = document.getElementById("modal-apps-list");
    appContainer.innerHTML = item.applications.map(app => `
        <li class="flex items-start gap-3 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            <span class="text-emerald-600 dark:text-emerald-400 font-extrabold text-base">✔</span>
            <span class="font-medium">${app}</span>
        </li>
    `).join('');

    // Maintenance
    const maintContainer = document.getElementById("modal-maint-list");
    maintContainer.innerHTML = item.maintenanceTips.map(tip => `
        <li class="flex items-start gap-3 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            <span class="text-amber-600 dark:text-amber-400 font-extrabold text-base">▲</span>
            <span class="font-medium">${tip}</span>
        </li>
    `).join('');

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

// Close Modal
window.closeDetailModal = function() {
    const modal = document.getElementById("detail-modal");
    if (modal) {
        modal.classList.add("hidden");
        document.body.style.overflow = "auto";
    }
};

// Render Cheat Sheet (Rõ nét, dễ đọc)
function renderCheatSheet() {
    const tbody = document.getElementById("cheatsheet-tbody");
    if (!tbody) return;

    tbody.innerHTML = ELECTRICAL_DATA.components.map(c => `
        <tr class="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors">
            <td class="py-4 px-4 font-mono font-extrabold text-base text-blue-600 dark:text-blue-400">${c.letterCode}</td>
            <td class="py-4 px-4">
                <span class="font-bold text-base text-slate-900 dark:text-white block">${c.name}</span>
                <span class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 italic">${c.englishName}</span>
            </td>
            <td class="py-4 px-4">
                <div class="w-32 h-24 bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-900 dark:text-slate-100 shadow-sm">
                    ${c.symbolSvg}
                </div>
            </td>
            <td class="py-4 px-4">
                <div class="space-y-1.5">
                    ${c.abbreviations.slice(0, 2).map(a => `
                        <div class="text-xs sm:text-sm text-slate-800 dark:text-slate-200"><strong class="font-mono text-blue-600 dark:text-blue-400 font-black">${a.term}:</strong> ${a.meaning}</div>
                    `).join('')}
                </div>
            </td>
            <td class="py-4 px-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed max-w-sm font-medium">
                ${c.applications[0]}
            </td>
        </tr>
    `).join('');
}

// Comparison Tool (Chữ lớn, tương phản cao)
function initComparisonTool() {
    const compPairs = [
        {
            title: "MCB vs MCCB (Aptomat tép vs Aptomat khối)",
            itemA: "MCB (Miniature Circuit Breaker)",
            itemB: "MCCB (Molded Case Circuit Breaker)",
            criteria: [
                { aspect: "Dòng định mức (In)", a: "Nhỏ, thường từ 6A đến 125A", b: "Lớn, từ 16A đến 1600A (hoặc đến 2500A)" },
                { aspect: "Dòng cắt ngắn mạch (Icu)", a: "Thấp: 4.5kA, 6kA, tối đa 10kA - 15kA", b: "Rất cao: 18kA, 25kA, 36kA, 50kA, đến 100kA" },
                { aspect: "Khả năng điều chỉnh dòng", a: "Cố định (Fixed), không chỉnh được dòng bảo vệ", b: "Chỉnh được dòng nhiệt Ir (0.7 - 1.0 In) và dòng từ Im" },
                { aspect: "Hình thức lắp đặt", a: "Cài gài thanh ray Din-rail (35mm)", b: "Bắt vít cố định vào mặt sàn đáy tủ điện" },
                { aspect: "Ứng dụng phổ biến", a: "Tủ điện dân dụng gia đình, mạch nhánh chiếu sáng", b: "Át tổng nhà xưởng, trạm biến áp, tủ phân phối MSB/DB" }
            ]
        },
        {
            title: "Contactor vs Rơ le trung gian (Intermediate Relay)",
            itemA: "Contactor (Khởi động từ)",
            itemB: "Rơ le trung gian (KA)",
            criteria: [
                { aspect: "Chức năng chính", a: "Đóng cắt dòng điện ĐỘNG LỰC công suất lớn", b: "Khuếch đại, chia nhánh và cách ly tín hiệu ĐIỀU KHIỂN" },
                { aspect: "Khả năng chịu dòng tiếp điểm", a: "Từ 9A đến hàng trăm, hàng ngàn Ampe", b: "Nhỏ, chỉ từ 3A đến 10A" },
                { aspect: "Hệ thống dập hồ quang", a: "Bắt buộc có buồng dập hồ quang chuyên dụng", b: "Không có buồng dập hồ quang" },
                { aspect: "Số lượng tiếp điểm", a: "3 tiếp điểm chính động lực + 1-2 tiếp điểm phụ", b: "Thường có 2 đến 4 cặp tiếp điểm đảo cực (DPDT/4PDT)" }
            ]
        },
        {
            title: "Timer On-Delay vs Timer Off-Delay",
            itemA: "Timer On-Delay (Trễ đóng)",
            itemB: "Timer Off-Delay (Trễ ngắt)",
            criteria: [
                { aspect: "Khi cấp nguồn cuộn coil", a: "Bắt đầu đếm thời gian. Tiếp điểm CHƯA đổi trạng thái", b: "Tiếp điểm đổi trạng thái TỨC THÌ ngay lập tức" },
                { aspect: "Khi hết thời gian trễ T", a: "Tiếp điểm mới đảo trạng thái (NO đóng, NC mở)", b: "Đếm sau khi mất điện rồi mới nhả tiếp điểm" },
                { aspect: "Khi ngắt nguồn cuộn coil", a: "Tiếp điểm lập tức trở về ban đầu ngay", b: "Bắt đầu đếm thời gian trễ duy trì" },
                { aspect: "Ứng dụng kinh điển", a: "Mạch khởi động Sao - Tam giác, trễ đóng tải", b: "Mạch quạt hút tiếp tục chạy làm mát 5 phút sau khi tắt lò" }
            ]
        }
    ];

    const container = document.getElementById("comparison-cards-container");
    if (!container) return;

    container.innerHTML = compPairs.map(cp => `
        <div class="rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 p-6 shadow-sm">
            <h4 class="text-lg font-extrabold text-slate-900 dark:text-white mb-4 pb-3 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2.5">
                <span class="w-3 h-3 rounded-full bg-blue-600"></span>
                ${cp.title}
            </h4>
            <div class="overflow-x-auto">
                <table class="w-full text-sm text-left">
                    <thead>
                        <tr class="border-b-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                            <th class="py-3 pr-4 w-1/4 font-extrabold text-sm sm:text-base">Tiêu chí so sánh</th>
                            <th class="py-3 px-4 w-3/8 font-black text-sm sm:text-base text-blue-600 dark:text-blue-400">${cp.itemA}</th>
                            <th class="py-3 pl-4 w-3/8 font-black text-sm sm:text-base text-emerald-600 dark:text-emerald-400">${cp.itemB}</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
                        ${cp.criteria.map(c => `
                            <tr>
                                <td class="py-3.5 pr-4 font-bold text-slate-900 dark:text-white">${c.aspect}</td>
                                <td class="py-3.5 px-4 text-slate-800 dark:text-slate-200 bg-blue-50/50 dark:bg-blue-950/30 leading-relaxed font-medium">${c.a}</td>
                                <td class="py-3.5 pl-4 text-slate-800 dark:text-slate-200 bg-emerald-50/50 dark:bg-emerald-950/30 leading-relaxed font-medium">${c.b}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `).join('');
}
