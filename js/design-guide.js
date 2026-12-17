// =============================================================================
// CẨM NANG KIẾN THỨC TOÀN DIỆN CHO KỸ SƯ THIẾT KẾ ĐIỆN (DESIGN ENGINEER)
// Bao gồm 8 chuyên đề chuyên sâu + Công cụ Máy tính Kỹ sư Tương tác
// =============================================================================

const DESIGN_ENGINEER_DATA = {
    modules: [
        {
            id: "fundamentals",
            icon: "⚡",
            shortTitle: "1. Nền tảng & Lý thuyết",
            title: "Nền Tảng Lý Thuyết Điện, Khí Cụ & Cấp Bảo Vệ (IP/IK)",
            subtitle: "Kiến thức vật lý - mạch điện cốt lõi mà mọi kỹ sư thiết kế phải nằm lòng trước khi đặt bút tính toán.",
            sections: [
                {
                    heading: "1.1. Mạch 1 Pha, 3 Pha & Tam Giác Công Suất (P - Q - S)",
                    type: "cards",
                    items: [
                        {
                            title: "Mạch 1 pha (220V - 50Hz)",
                            badge: "Dân dụng / Điều khiển",
                            color: "blue",
                            content: `
                                <p>Gồm 1 dây pha (L) và 1 dây trung tính (N), kèm dây bảo vệ (PE). Điện áp pha <strong>U<sub>p</sub> = 220V</strong>.</p>
                                <div class="mt-2 p-3 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs space-y-2">
                                    <div>P = U &times; I &times; cos&varphi; (W)</div>
                                    <div class="flex items-center flex-wrap gap-1">
                                        <span>I =</span>
                                        <span class="math-frac"><span class="num">P</span><span class="den">U &times; cos&varphi;</span></span>
                                        <span>(A)</span>
                                    </div>
                                    <div>Quy tắc nhớ nhanh: ~4.5A / 1kW (cos&varphi; = 1) hoặc ~5A / 1kW (cos&varphi; = 0.9)</div>
                                </div>
                            `
                        },
                        {
                            title: "Mạch 3 pha (380V/220V - 50Hz)",
                            badge: "Công nghiệp / Động lực",
                            color: "emerald",
                            content: `
                                <p>Gồm 3 dây pha (L1, L2, L3) lệch nhau 120°, điện áp dây <strong>U<sub>d</sub> = &radic;3 &times; U<sub>p</sub> &approx; 380V</strong>.</p>
                                <div class="mt-2 p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs">
                                    P = √3 × U_d × I_d × cosφ (W)<br>
                                    S = √3 × U_d × I_d (VA) | Q = √3 × U_d × I_d × sinφ (VAr)<br>
                                    Quy tắc nhớ nhanh: ~1.8A - 2A / 1kW (tải động cơ 3 pha cosφ ≈ 0.85)
                                </div>
                            `
                        },
                        {
                            title: "Đấu Sao (Y) vs Tam Giác (Δ)",
                            badge: "Động cơ & MBA",
                            color: "indigo",
                            content: `
                                <ul class="list-disc pl-4 space-y-2">
                                    <li><strong>Đấu Sao (Y):</strong> U<sub>pha</sub> = <span class="math-frac"><span class="num">U<sub>dây</sub></span><span class="den">&radic;3</span></span>, I<sub>pha</sub> = I<sub>dây</sub>. Có điểm trung tính nối đất. Dùng giảm dòng khởi động (giảm 3 lần so với Δ).</li>
                                    <li><strong>Đấu Tam giác (Δ):</strong> U<sub>pha</sub> = U<sub>dây</sub>, I<sub>pha</sub> = <span class="math-frac"><span class="num">I<sub>dây</sub></span><span class="den">&radic;3</span></span>. Cho mô-men lớn nhất khi chạy định mức.</li>
                                </ul>
                            `
                        },
                        {
                            title: "Sóng hài (Harmonics - THD)",
                            badge: "Chất lượng điện năng",
                            color: "amber",
                            content: `
                                <p>Sinh ra bởi tải phi tuyến: Biến tần (VFD), UPS, đèn LED, máy tính, lò hồ quang. Sóng hài bậc 3, 5, 7 gây:</p>
                                <ul class="list-disc pl-4 space-y-1 mt-1">
                                    <li>Quá nhiệt dây trung tính (dòng hài bậc 3 cộng hưởng trên dây N).</li>
                                    <li>Nổ tụ bù nếu không có <strong>cuộn kháng lọc sóng hài (Detuned Reactor 7% hoặc 14%)</strong>.</li>
                                    <li>Ngưỡng khuyến cáo IEEE 519: THD(U) &lt; 5%.</li>
                                </ul>
                            `
                        }
                    ]
                },
                {
                    heading: "1.2. Phân Biệt Nhanh Cấp Bảo Vệ Vỏ Thiết Bị (IP & IK)",
                    type: "table",
                    headers: ["Tiêu chuẩn", "Ý nghĩa", "Các cấp phổ biến trong thiết kế thực tế"],
                    rows: [
                        ["IP20", "Chống vật rắn &gt; 12.5mm (ngón tay), không chống nước", "Thiết bị lắp trong tủ điện kín, phòng điện sạch (MCB, Contactor)."],
                        ["IP40 / IP42", "Chống vật rắn &gt; 1mm, chống nước nhỏ giọt nghiêng 15°", "Tủ điện phân phối DB đặt trong nhà, hành lang kỹ thuật."],
                        ["IP54", "Chống bụi xâm nhập hạn chế, chống nước bắn từ mọi hướng", "Tủ điện nhà xưởng, tầng hầm ẩm, khu vực có bụi công nghiệp."],
                        ["IP65 / IP66", "Chống bụi hoàn toàn, chống tia nước áp lực cao", "Tủ điện ngoài trời (Outdoor), trạm bơm, khu vực rửa sàn thực phẩm."],
                        ["IP67 / IP68", "Chống ngâm nước tạm thời (1m/30p) hoặc liên tục", "Đèn âm đất, cảm biến ngập nước, bơm chìm."],
                        ["IK08 / IK10", "Chống va đập cơ học (IK10 = 20 Joules ~ búa 5kg rơi 40cm)", "Vỏ tủ điện công cộng, cột đèn chiếu sáng, trạm sạc EV ngoài trời."]
                    ]
                }
            ]
        },

        {
            id: "standards",
            icon: "📜",
            shortTitle: "2. Tiêu chuẩn & Quy chuẩn",
            title: "Hệ Thống Tiêu Chuẩn & Quy Chuẩn Thiết Kế (TCVN / QCVN / IEC)",
            subtitle: "Cơ sở pháp lý và kỹ thuật bắt buộc khi lập thuyết minh thiết kế, thẩm duyệt PCCC và nghiệm thu công trình.",
            sections: [
                {
                    heading: "2.1. Tiêu chuẩn & Quy chuẩn Việt Nam (Bắt buộc áp dụng)",
                    type: "table",
                    headers: ["Mã hiệu", "Tên tiêu chuẩn / quy chuẩn", "Nội dung cốt lõi kỹ sư cần trích xuất"],
                    rows: [
                        ["TCVN 9206:2012", "Đặt thiết bị điện trong nhà ở và công trình công cộng", "Hệ số nhu cầu (Knc), hệ số đồng thời (Kđt), suất phụ tải (W/m²), dự phòng công suất."],
                        ["TCVN 9207:2012", "Đặt đường dẫn điện trong nhà ở và công trình công cộng", "Chọn tiết diện dây dẫn theo phát nóng, sụt áp cho phép (ΔU ≤ 5%), khoảng cách đi dây với ống nước/khí."],
                        ["QCVN 12:2014/BXD", "Quy chuẩn kỹ thuật quốc gia về hệ thống điện của nhà ở và nhà công cộng", "Quy định bắt buộc về sơ đồ nối đất (TN-S/TT), RCD 30mA cho ổ cắm & khu ẩm ướt, an toàn điện."],
                        ["TCVN 4756:1989", "Quy phạm nối đất và nối không các thiết bị điện", "Giá trị điện trở nối đất cho phép (≤ 4Ω cho hạ áp, ≤ 0.5-1Ω cho trạm/thiết bị đặc biệt)."],
                        ["TCVN 9385:2012", "Chống sét cho công trình xây dựng (Hướng dẫn thiết kế, kiểm tra, bảo trì)", "Tính bán kính bảo vệ kim thu sét, lưới thu sét (Faraday), khoảng cách an toàn, tiếp địa chống sét ≤ 10Ω."],
                        ["QCVN 06:2022/BXD", "Quy chuẩn kỹ thuật quốc gia về An toàn cháy cho nhà và công trình", "Cấp điện ưu tiên 2 nguồn độc lập cho bơm PCCC, quạt tăng áp/hút khói, thang máy chữa cháy; dùng cáp chống cháy (FR)."],
                        ["TCVN 7114-1:2008", "Ecgônômi - Chiếu sáng nơi làm việc", "Độ rọi tiêu chuẩn (Lux), chỉ số hoàn màu (CRI), giới hạn độ chói (UGR) cho từng không gian."],
                        ["QCVN 09:2017/BXD", "Các công trình xây dựng sử dụng năng lượng hiệu quả", "Mật độ công suất chiếu sáng tối đa LPD (W/m²), yêu cầu đo đếm năng lượng, hệ số công suất."]
                    ]
                },
                {
                    heading: "2.2. Tiêu chuẩn Quốc tế (IEC / IEEE / NEC)",
                    type: "table",
                    headers: ["Mã hiệu", "Phạm vi áp dụng", "Ứng dụng cho kỹ sư thiết kế"],
                    rows: [
                        ["IEC 60364", "Lắp đặt điện hạ áp (Low-voltage electrical installations)", "Chuẩn mực tính chọn cáp, bảo vệ chống điện giật, sơ đồ nối đất, phân loại ảnh hưởng ngoài."],
                        ["IEC 61439-1/2", "Tủ đóng cắt và điều khiển hạ áp (Switchgear Assemblies)", "Quy định thử nghiệm điển hình (Type Test), Form tủ (1, 2a, 2b, 3a, 3b, 4a, 4b), độ tăng nhiệt, chịu ngắn mạch."],
                        ["IEC 60947", "Khí cụ đóng cắt và điều khiển hạ áp", "Phân loại tải AC-1/AC-3/AC-4, thông số Icu/Ics của CB, phối hợp bảo vệ Type 1 & Type 2."],
                        ["IEC 62305", "Bảo vệ chống sét (Protection against lightning)", "Đánh giá rủi ro sét (Risk Assessment), cấp bảo vệ LPL I–IV, vùng bảo vệ LPZ 0A/0B/1/2 và chọn SPD."],
                        ["IEC 60617 / 81346", "Ký hiệu đồ họa & Mã chữ thiết bị trên bản vẽ", "Chuẩn hóa ký hiệu SLD, mạch nhị thứ (QF, KM, KA, KT, FR, CT, SA...)."],
                        ["NFPA 70 (NEC) / IEEE", "Tiêu chuẩn điện Mỹ (cho dự án FDI/Mỹ/Dầu khí)", "Chọn dây theo AWG/kcmil, ống EMT/IMC/RMC, Arc Flash study (IEEE 1584)."]
                    ]
                }
            ]
        },

        {
            id: "calculations",
            icon: "🧮",
            shortTitle: "3. Tính toán Cốt lõi",
            title: "Quy Trình 6 Bài Toán Thiết Kế Hệ Thống Điện Cốt Lõi",
            subtitle: "Từ công suất đặt ban đầu đến chọn từng sợi cáp, Aptomat, MBA, Tụ bù, Tiếp địa và Chiếu sáng.",
            sections: [
                {
                    heading: "Bài toán 1: Xác định Phụ tải Tính toán & Chọn Nguồn (MBA / Máy phát)",
                    type: "formula_cards",
                    items: [
                        {
                            title: "Công suất tính toán nhóm & toàn công trình",
                            formula: `
                                <div>P<sub>tt</sub> = K<sub>đt</sub> &times; &Sigma;(P<sub>đặt,i</sub> &times; K<sub>nc,i</sub>) &nbsp;(kW)</div>
                                <div class="flex items-center flex-wrap gap-1">
                                    <span>S<sub>tt</sub> =</span>
                                    <span class="math-frac"><span class="num">P<sub>tt</sub></span><span class="den">cos&varphi;</span></span>
                                    <span>(kVA)</span>
                                </div>
                                <div class="flex items-center flex-wrap gap-1">
                                    <span>S<sub>MBA</sub> &ge;</span>
                                    <span class="math-frac"><span class="num">S<sub>tt</sub> &times; K<sub>dự phòng</sub></span><span class="den">K<sub>tải tối ưu</sub></span></span>
                                    <span>(kVA)</span>
                                </div>
                            `,
                            notes: [
                                "<strong>K<sub>nc</sub> (Hệ số nhu cầu):</strong> Tỷ số giữa công suất thực tế và công suất đặt (Chiếu sáng: 0.8–1.0; Ổ cắm: 0.3–0.5; Động cơ: 0.75–0.85).",
                                "<strong>K<sub>đt</sub> (Hệ số đồng thời):</strong> Tỷ số xét đến việc các nhánh không chạy max cùng lúc (thường 0.7–0.9 tùy số lộ).",
                                "<strong>Chọn MBA:</strong> Thường thiết kế MBA chạy ở 70%–85% tải định mức (K<sub>tải tối ưu</sub> = 0.7 – 0.85) để đạt hiệu suất cao và dự phòng mở rộng.",
                                "<strong>Chọn Máy phát điện (Genset):</strong> Tính tổng các tải ưu tiên (PCCC, thang máy, chiếu sáng khẩn cấp, bơm, server) + kiểm tra bước nhảy tải khởi động động cơ lớn nhất (tránh sụt áp quá 15–20%)."
                            ]
                        }
                    ]
                },
                {
                    heading: "Bài toán 2: Tính Chọn Dây Dẫn, Cáp Điện & Kiểm Tra Điều Kiện",
                    type: "formula_cards",
                    items: [
                        {
                            title: "4 Bước kiểm tra chọn tiết diện cáp chuẩn IEC 60364 / TCVN 9207",
                            formula: `
                                <div>Bước 1 (Phát nóng): &nbsp;I<sub>tt</sub> &le; I<sub>n</sub> (CB) &le; I<sub>z</sub> = I<sub>cp</sub> &times; K<sub>1</sub> &times; K<sub>2</sub> &times; K<sub>3</sub></div>
                                <div class="flex items-center flex-wrap gap-1">
                                    <span>Bước 2 (Sụt áp): &nbsp;&Delta;U% =</span>
                                    <span class="math-frac"><span class="num">&radic;3 &times; I<sub>tt</sub> &times; L &times; (R&middot;cos&varphi; + X&middot;sin&varphi;)</span><span class="den">10 &times; U<sub>d</sub></span></span>
                                    <span>&le; &Delta;U<sub>cho phép</sub></span>
                                </div>
                                <div class="flex items-center flex-wrap gap-1">
                                    <span>Bước 3 (Ổn định nhiệt): &nbsp;S<sub>min</sub> &ge;</span>
                                    <span class="math-frac"><span class="num">I<sub>sc</sub> &times; &radic;t</span><span class="den">k</span></span>
                                    <span>(mm&sup2;)</span>
                                </div>
                            `,
                            notes: [
                                "<strong>K1 (Nhiệt độ môi trường):</strong> Chuẩn 30°C (không khí) hoặc 20°C (trong đất). Việt Nam nóng hơn (35–40°C) nên K<sub>1</sub> &approx; 0.87 – 0.91 (với XLPE 90°C).",
                                "<strong>K2 (Đi chung nhóm cáp):</strong> Nhiều cáp đặt sát nhau trên máng cáp làm giảm tản nhiệt (K<sub>2</sub> &approx; 0.7 – 0.85).",
                                "<strong>K3 (Cách lắp đặt):</strong> Đi âm tường/trong ống kín giải nhiệt kém hơn đi trên thang máng cáp hở.",
                                "<strong>Độ sụt áp ΔU% cho phép (TCVN 9207 / IEC):</strong> Từ trạm đến tủ động lực ≤ 5%; chiếu sáng ≤ 3% (tính từ điểm đấu nối).",
                                "<strong>Ổn định nhiệt (k):</strong> Cáp đồng XLPE có k = 143; cáp đồng PVC có k = 115; cáp nhôm XLPE có k = 94."
                            ]
                        }
                    ]
                },
                {
                    heading: "Bài toán 3: Tính Ngắn Mạch & Phối Hợp Bảo Vệ (Selectivity / Back-up)",
                    type: "formula_cards",
                    items: [
                        {
                            title: "Tính dòng ngắn mạch sơ bộ & Chọn khả năng cắt CB",
                            formula: `
                                <div class="flex items-center flex-wrap gap-1">
                                    <span>I<sub>k3</sub> &approx;</span>
                                    <span class="math-frac"><span class="num">U<sub>d</sub></span><span class="den">&radic;3 &times; Z<sub>tổng</sub></span></span>
                                    <span>&nbsp;với &nbsp;Z<sub>tổng</sub> = &radic;((R<sub>nguồn</sub> + R<sub>cáp</sub>)&sup2; + (X<sub>nguồn</sub> + X<sub>cáp</sub>)&sup2;)</span>
                                </div>
                                <div>Điều kiện bắt buộc: &nbsp;I<sub>cu</sub> (hoặc I<sub>cs</sub>) của CB &ge; I<sub>k3,max</sub> tại điểm lắp đặt</div>
                            `,
                            notes: [
                                "<strong>Chọn lọc (Selectivity / Discrimination):</strong> Khi ngắn mạch tại nhánh dưới (DB), chỉ CB nhánh dưới cắt, CB tổng (MSB) KHÔNG được cắt theo để tránh mất điện toàn tòa nhà. Thực hiện bằng phối hợp dòng (I<sub>sd</sub>), thời gian (Δt) hoặc logic vùng (ZSI).",
                                "<strong>Bảo vệ dự phòng (Back-up / Cascading):</strong> Lợi dụng khả năng hạn chế dòng của CB cấp trên (MCCB tổng) để cho phép CB cấp dưới (MCB) dùng loại I<sub>cu</sub> nhỏ hơn dòng ngắn mạch tại chỗ (phải tra bảng Cascading của chính hãng sản xuất như Schneider/ABB/Siemens)."
                            ]
                        }
                    ]
                },
                {
                    heading: "Bài toán 4: Bù Công Suất Phản Kháng (Nâng cao cosφ)",
                    type: "formula_cards",
                    items: [
                        {
                            title: "Công thức tính dung lượng tụ bù (kVAr)",
                            formula: "Q_bù = P_tt × (tanφ₁ - tanφ₂)   (kVAr)",
                            notes: [
                                "<strong>Mục tiêu:</strong> Nâng từ cosφ<sub>1</sub> (thường 0.7–0.8) lên cosφ<sub>2</sub> &ge; 0.92 – 0.95 (quy định Điện lực Việt Nam phạt tiền vô công khi cosφ &lt; 0.9).",
                                "<strong>Lưu ý thực tế:</strong> Chia làm nhiều cấp (ví dụ: 10 + 20 + 20 + 50 kVAr) đóng cắt tự động qua bộ điều khiển APFC và Contactor chuyên dụng (hoặc Thyristor cho tải biến thiên cực nhanh).",
                                "<strong>Lọc sóng hài:</strong> Nếu có biến tần/UPS chiếm > 15–20% tải, bắt buộc lắp cuộn kháng 7% (cản hài bậc 5 trở lên) và chọn tụ bù điện áp danh định 440V/480V cho lưới 400V."
                            ]
                        }
                    ]
                },
                {
                    heading: "Bài toán 5: Hệ Thống Nối Đất & Chống Sét (Earthing & Lightning)",
                    type: "table",
                    headers: ["Sơ đồ nối đất", "Đặc điểm kỹ thuật", "Ứng dụng & Yêu cầu bảo vệ"],
                    rows: [
                        ["TN-S", "Trung tính (N) và dây bảo vệ (PE) tách riêng hoàn toàn từ trạm MBA đến tải.", "Phổ biến nhất cho tòa nhà, nhà xưởng hiện đại. Dòng chạm vỏ lớn → CB cắt nhanh; bắt buộc có RCD cho ổ cắm."],
                        ["TN-C-S", "Kết hợp PEN từ trạm đến tủ tổng MSB, sau MSB tách thành N và PE riêng.", "Tiết kiệm 1 lõi cáp tuyến trục chính; cấm dùng dây PEN cho tiết diện < 10mm² Cu."],
                        ["TT", "Trung tính nguồn nối đất; vỏ thiết bị nối vào cọc tiếp địa riêng tại công trình.", "Lưới điện nông thôn, trạm viễn thông lẻ. BẮT BUỘC dùng RCD/RCCB vì dòng chạm đất nhỏ CB thường không cắt kịp."],
                        ["IT", "Trung tính nguồn cách ly đất (hoặc qua tổng trở lớn). Chạm đất 1 điểm không gây mất điện.", "Phòng mổ bệnh viện, hầm mỏ, dây chuyền sản xuất liên tục cực kỳ quan trọng (kèm thiết bị giám sát cách điện IMD)."]
                    ]
                },
                {
                    heading: "Bài toán 6: Chống Sét Lan Truyền (SPD) & Chiếu Sáng",
                    type: "cards",
                    items: [
                        {
                            title: "Phân cấp Chống sét Lan truyền (SPD)",
                            badge: "IEC 62305 / 61643",
                            color: "amber",
                            content: `
                                <ul class="list-disc pl-4 space-y-1">
                                    <li><strong>Type 1 (Class I - dạng 10/350µs):</strong> Lắp tại tủ tổng MSB nơi có kim thu sét hoặc đường dây trên không đi vào. Cắt xung sét trực tiếp cực lớn (I<sub>imp</sub> = 12.5 – 25kA).</li>
                                    <li><strong>Type 2 (Class II - dạng 8/20µs):</strong> Lắp tại tủ phân phối tầng DB (I<sub>max</sub> = 20 – 40kA).</li>
                                    <li><strong>Type 3 (Class III):</strong> Lắp sát thiết bị nhạy cảm (Server, PLC, thiết bị y tế).</li>
                                    <li><em>Nguyên tắc:</em> Lắp CB/Cầu chì bảo vệ dự phòng trước SPD, dây nối SPD càng ngắn càng tốt (&lt; 0.5m).</li>
                                </ul>
                            `
                        },
                        {
                            title: "Tính toán Chiếu sáng (Phương pháp Hệ số sử dụng)",
                            badge: "TCVN 7114 / Dialux",
                            color: "blue",
                            content: `
                                <div class="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 font-mono text-xs mb-2 flex items-center flex-wrap gap-1">
                                    <span>Số bộ đèn N =</span>
                                    <span class="math-frac"><span class="num">E<sub>tc</sub> &times; S</span><span class="den">&Phi;<sub>đèn</sub> &times; n &times; UF &times; MF</span></span>
                                </div>
                                <p>Trong đó: E<sub>tc</sub> là độ rọi yêu cầu (Văn phòng: 300–500 Lux, Hành lang: 100–150 Lux, Xưởng cơ khí tinh: 500–750 Lux); S là diện tích (m<sup>2</sup>); &Phi; là quang thông bóng đèn (Lumen); UF là hệ số sử dụng; MF là hệ số bảo trì (~0.8).</p>
                            `
                        }
                    ]
                }
            ]
        },

        {
            id: "calculators",
            icon: "🖩",
            shortTitle: "4. Máy tính Kỹ sư",
            title: "Công Cụ Tính Nhanh Thiết Kế Điện (Interactive Calculators)",
            subtitle: "Tính dòng tải, chọn CB & cáp sơ bộ, kiểm tra sụt áp ΔU%, tính dung lượng Tụ bù và chọn công suất Máy biến áp.",
            isCalculatorTab: true
        },

        {
            id: "panels",
            icon: "🗄️",
            shortTitle: "5. Tủ điện & Hệ thống",
            title: "Thiết Kế Tủ Bảng Điện, Thanh Cái, Thang Máng Cáp & Tự Động Hóa",
            subtitle: "Kiến thức thực chiến từ Sơ đồ nguyên lý (SLD) đến sản xuất tủ điện và đi dây công trình.",
            sections: [
                {
                    heading: "5.1. Phân cấp Tủ điện & Phân chia Form Tủ (IEC 61439-2)",
                    type: "table",
                    headers: ["Loại tủ / Form", "Chức năng & Đặc điểm cấu tạo", "Ứng dụng thực tế"],
                    rows: [
                        ["MSB (Main Switchboard)", "Tủ phân phối tổng hạ thế nhận nguồn từ MBA/Máy phát qua ACB/MCCB tổng.", "Phòng điện tổng tòa nhà, nhà máy (dòng 400A – 6300A)."],
                        ["ATS (Automatic Transfer Switch)", "Tủ chuyển nguồn tự động giữa Lưới (Utility) và Máy phát (Generator) có khóa liên động cơ & điện.", "Tải ưu tiên, PCCC, bệnh viện, trung tâm dữ liệu."],
                        ["DB / Sub-DB", "Tủ phân phối nhánh cho từng tầng, khu vực, cấp nguồn cho chiếu sáng, ổ cắm, điều hòa cục bộ.", "Hành lang kỹ thuật tầng, phòng máy nhỏ."],
                        ["MCC (Motor Control Center)", "Tủ điều khiển tập trung nhiều động cơ (DOL, Sao-Tam giác, Khởi động mềm, Biến tần).", "Trạm bơm, nhà máy xi măng, xử lý nước thải, HVAC."],
                        ["Form 1 & Form 2a/2b", "Form 1: Không vách ngăn. Form 2: Ngăn cách thanh cái với các khối chức năng.", "Tủ DB, tủ phân phối nhỏ và vừa, chi phí tối ưu."],
                        ["Form 3a/3b & Form 4a/4b", "Form 3: Ngăn cách thanh cái + từng ngăn thiết bị. Form 4: Ngăn cách cả đầu đấu cáp ra từng lộ.", "Tủ MSB, MCC quan trọng cần bảo trì từng ngăn khi tủ vẫn đang có điện."]
                    ]
                },
                {
                    heading: "5.2. Bảng Tra Nhanh Thanh Cái Đồng (Busbar Cu) & Tản Nhiệt Tủ",
                    type: "table",
                    headers: ["Dòng định mức (A)", "Kích thước thanh đồng gợi ý (mm)", "Số thanh / pha", "Lưu ý thiết kế tủ"],
                    rows: [
                        ["100A – 160A", "15 × 3  hoặc  20 × 3", "1 thanh", "Mật độ dòng thiết kế an toàn ~ 1.5 – 2.0 A/mm² (tủ kín 35–40°C)."],
                        ["250A – 400A", "25 × 5  hoặc  30 × 5", "1 thanh", "Giữ khoảng cách pha-pha tối thiểu ≥ 20mm, pha-đất ≥ 20mm (hạ áp)."],
                        ["630A", "40 × 5  hoặc  50 × 5", "1 thanh", "Sơn tĩnh điện hoặc bọc co nhiệt phân biệt màu Pha: Đỏ - Vàng - Xanh (hoặc Nâu - Đen - Xám), N: Xanh dương, PE: Vàng-Xanh lá."],
                        ["800A – 1000A", "50 × 8  hoặc  60 × 6", "1–2 thanh", "Ưu tiên ghép 2 thanh mỏng cách nhau khe hở tản nhiệt bằng bề dày thanh (hiệu ứng bề mặt)."],
                        ["1250A – 1600A", "60 × 10  hoặc  80 × 6 (×2)", "2 thanh", "Bắt buộc tính công suất tỏa nhiệt (W) của thiết bị + thanh cái để chọn quạt hút kèm lọc bụi hoặc máy lạnh tủ điện."],
                        ["2000A – 3200A", "100 × 10 (×2 hoặc ×3)", "2–3 thanh", "Chú ý lực điện động khi ngắn mạch → bố trí sứ đỡ thanh cái dày hơn (cách 300–400mm)."]
                    ]
                },
                {
                    heading: "5.3. Thang Máng Cáp & Truyền Thông Công Nghiệp",
                    type: "cards",
                    items: [
                        {
                            title: "Thang cáp, Máng cáp & Ống luồn dây",
                            badge: "Đi dây công trình",
                            color: "blue",
                            content: `
                                <ul class="list-disc pl-4 space-y-1">
                                    <li><strong>Cable Ladder (Thang cáp):</strong> Dùng cho cáp động lực lớn (tản nhiệt tốt nhất, chịu tải nặng).</li>
                                    <li><strong>Cable Tray (Máng đục lỗ):</strong> Dùng cho cáp điều khiển, cáp động lực vừa & nhỏ.</li>
                                    <li><strong>Cable Trunking (Máng kín nắp):</strong> Dùng cho cáp điện nhẹ (ELV) chống nhiễu, thẩm mỹ.</li>
                                    <li><strong>Tỷ lệ lấp đầy (Fill ratio):</strong> Cáp trên máng chỉ chiếm tối đa <strong>40%–50%</strong> tiết diện máng (chừa khe hở tản nhiệt và dự phòng). Trong ống luồn dây PVC/EMT tối đa <strong>40%</strong>.</li>
                                    <li><strong>Phân tách nhiễu (EMI):</strong> Máng cáp động lực cách máng cáp ELV/tín hiệu tối thiểu <strong>300mm</strong> (hoặc có vách ngăn kim loại nối đất).</li>
                                </ul>
                            `
                        },
                        {
                            title: "Mạch Điều Khiển & Giao Thức Truyền Thông",
                            badge: "Automation & BMS",
                            color: "emerald",
                            content: `
                                <ul class="list-disc pl-4 space-y-1">
                                    <li><strong>Mạch động cơ:</strong> DOL (&lt; 5.5–7.5kW), Sao-Tam giác (7.5–45kW), Soft Starter / VFD (&gt; 15kW hoặc cần điều chỉnh tốc độ, tiết kiệm năng lượng).</li>
                                    <li><strong>Modbus RTU (RS485):</strong> Phổ biến nhất để đọc đồng hồ đa năng (MFM), đóng cắt/giám sát ACB, Biến tần, bộ điều khiển ATS.</li>
                                    <li><strong>Profibus / Profinet / EtherNet/IP:</strong> Dùng trong dây chuyền sản xuất tốc độ cao với PLC Siemens/Rockwell.</li>
                                    <li><strong>BACnet MS/TP hoặc BACnet IP:</strong> Chuẩn giao tiếp giữa hệ thống Điện/HVAC với hệ thống quản lý tòa nhà thông minh <strong>BMS</strong>.</li>
                                </ul>
                            `
                        }
                    ]
                }
            ]
        },

        {
            id: "software",
            icon: "💻",
            shortTitle: "6. Phần mềm Chuyên ngành",
            title: "Hệ Sinh Thái Phần Mềm Cho Kỹ Sư Thiết Kế Điện",
            subtitle: "Chọn đúng công cụ giúp tăng tốc độ triển khai, đảm bảo độ chính xác tính toán và hạn chế sai sót thi công.",
            sections: [
                {
                    heading: "6.1. Phần mềm Vẽ Kỹ Thuật, BIM & Thiết Kế Tủ Điện",
                    type: "table",
                    headers: ["Phần mềm", "Chuyên dụng cho", "Điểm mạnh & Đầu ra quan trọng"],
                    rows: [
                        ["AutoCAD (2D)", "Mặt bằng MEP, Sơ đồ nguyên lý (SLD), Chi tiết lắp đặt", "Bắt buộc phải thành thạo (Layer, Block động, Xref, Layout/Viewport, Lisp bóc khối lượng)."],
                        ["Revit MEP (BIM 3D)", "Thiết kế 3D tòa nhà, nhà xưởng lớn chuẩn BIM", "Dựng tủ, thang máng cáp 3D, phối hợp tránh va chạm (Clash Detection) với ống gió HVAC/PCCC, xuất BOQ tự động."],
                        ["EPLAN Electric P8", "Thiết kế Tủ điện công nghiệp, Tủ điều khiển PLC/MCC", "Chuẩn số 1 ngành tủ điện: tự động đánh số dây, kiểm tra chéo tiếp điểm (Cross-reference), xuất bảng đấu nối Terminal & BOM chính xác."],
                        ["AutoCAD Electrical", "Thiết kế sơ đồ điều khiển & tủ điện trên nền CAD", "Dễ tiếp cận cho người quen AutoCAD, có thư viện ký hiệu IEC/JIC và đánh số dây tự động."]
                    ]
                },
                {
                    heading: "6.2. Phần mềm Tính Toán, Mô Phỏng & Bóc Tách",
                    type: "table",
                    headers: ["Phần mềm", "Chuyên dụng cho", "Tính năng cốt lõi"],
                    rows: [
                        ["ETAP", "Hệ thống điện công nghiệp, nhà máy, trạm trung-cao áp", "Tính Load Flow, Ngắn mạch (IEC 60909), Phối hợp bảo vệ (Star), Arc Flash, Khởi động động cơ, Sóng hài."],
                        ["Ecodial (Schneider) / SIMARIS (Siemens) / DOC (ABB)", "Tính toán mạng hạ thế & trung thế công trình", "Vẽ SLD và tự động tính dòng tải, chọn cáp, sụt áp ΔU, dòng ngắn mạch, kiểm tra Selectivity/Cascading, xuất thuyết minh."],
                        ["Dialux / Dialux Evo", "Thiết kế & Mô phỏng chiếu sáng", "Tính độ rọi (Lux), phân bố ánh sáng 3D, kiểm tra UGR, mật độ công suất LPD theo file IES của đèn."],
                        ["Microsoft Excel (Chuyên sâu)", "Lập bảng tính phụ tải, cân pha, chọn cáp, BOQ", "Kỹ sư giỏi luôn có bộ template Excel chuẩn (VLOOKUP tra dòng cáp, công thức sụt áp, hàm tổng hợp phụ tải từng tủ)."]
                    ]
                }
            ]
        },

        {
            id: "workflow",
            icon: "📋",
            shortTitle: "7. Hồ sơ & Quy trình",
            title: "Quy Trình Triển Khai Dự Án & Bộ Hồ Sơ Bàn Giao Chuẩn",
            subtitle: "Hiểu rõ vai trò của từng giai đoạn thiết kế để xuất đúng và đủ hồ sơ theo yêu cầu chủ đầu tư.",
            sections: [
                {
                    heading: "7.1. 4 Giai đoạn của Một Dự Án Thiết Kế Điện",
                    type: "cards",
                    items: [
                        {
                            title: "1. Thiết kế Cơ sở (Basic Design)",
                            badge: "Xin phép / Thẩm định",
                            color: "blue",
                            content: "<p>Tính toán sơ bộ tổng công suất xin cấp điện với Điện lực, xác định vị trí trạm biến áp, phòng máy phát, phòng điện chính, trục đứng (Riser), thuyết minh giải pháp kỹ thuật và khái toán chi phí.</p>"
                        },
                        {
                            title: "2. Thiết kế Kỹ thuật (Technical Design)",
                            badge: "Đấu thầu (Tender)",
                            color: "indigo",
                            content: "<p>Tính toán chi tiết toàn hệ thống (ngắn mạch, chọn cáp, chiếu sáng, chống sét), hoàn thiện Sơ đồ nguyên lý (SLD), mặt bằng định tuyến chính, Chỉ dẫn kỹ thuật (Spec) và Bảng khối lượng mời thầu (BOQ).</p>"
                        },
                        {
                            title: "3. Bản vẽ Thi công (Shop Drawing)",
                            badge: "Ra công trường",
                            color: "emerald",
                            content: "<p>Triển khai chi tiết từng tuyến dây, cao độ chính xác thang máng cáp phối hợp tránh đụng ống HVAC/PCCC, chi tiết lắp đặt giá đỡ, bản vẽ sản xuất từng tủ điện (Layout + Nhị thứ).</p>"
                        },
                        {
                            title: "4. Hồ sơ Hoàn công (As-built Drawing)",
                            badge: "Nghiệm thu & Bàn giao",
                            color: "amber",
                            content: "<p>Cập nhật chính xác những thay đổi thực tế ngoài công trường (vị trí ổ cắm, đường đi cáp, thông số thiết bị thực tế lắp đặt) phục vụ vận hành & bảo trì sau này.</p>"
                        }
                    ]
                },
                {
                    heading: "7.2. Checklist Bộ Hồ Sơ Thiết Kế Điện Đầy Đủ",
                    type: "checklist",
                    items: [
                        "<strong>Thuyết minh tính toán (Calculation Report):</strong> Bảng tính phụ tải, tính chọn MBA/Genset, bảng tính chọn cáp & CB, tính ngắn mạch, tính bù cosφ, tính tiếp địa & chống sét, báo cáo Dialux chiếu sáng.",
                        "<strong>Danh mục bản vẽ & Ký hiệu quy ước (Drawing List & Legend):</strong> Giải thích toàn bộ ký hiệu sử dụng trên mặt bằng và SLD.",
                        "<strong>Sơ đồ nguyên lý (Single Line Diagram - SLD):</strong> Toàn hệ thống từ trung thế đến từng lộ tủ DB cuối cùng.",
                        "<strong>Sơ đồ trục đứng (Riser Diagram):</strong> Thể hiện liên kết nguồn, busway/cáp trục chính giữa các tầng.",
                        "<strong>Các bản vẽ Mặt bằng (Layouts):</strong> Chiếu sáng, Ổ cắm & Nguồn động lực, Thang máng cáp, Nối đất & Chống sét, Cấp nguồn điều hòa/bơm/PCCC.",
                        "<strong>Bản vẽ Chi tiết lắp đặt (Installation Details):</strong> Chi tiết lắp tủ, treo máng cáp, chôn cọc tiếp địa, hộp kiểm tra điện trở đất, xuyên tường chống cháy (Firestop).",
                        "<strong>Bảng tiên lượng khối lượng (BOQ) & Chỉ dẫn kỹ thuật (Technical Specification):</strong> Ghi rõ chủng loại cáp, hãng thiết bị tương đương, tiêu chuẩn thử nghiệm."
                    ]
                }
            ]
        },

        {
            id: "practical",
            icon: "🦺",
            shortTitle: "8. Thực tế & Phối hợp",
            title: "Kỹ Năng Thực Chiến, Phối Hợp Liên Bộ Môn & An Toàn Điện",
            subtitle: "Sự khác biệt giữa kỹ sư chỉ biết vẽ trên giấy và kỹ sư thiết kế giỏi nằm ở khả năng lường trước thực tế thi công.",
            sections: [
                {
                    heading: "8.1. Phối hợp Liên Bộ Môn (Inter-disciplinary Coordination)",
                    type: "table",
                    headers: ["Bộ môn liên quan", "Thông tin cần nhận (Input)", "Hạng mục kỹ sư Điện phải thiết kế (Output)"],
                    rows: [
                        ["HVAC (Điều hòa thông gió)", "Danh sách công suất Chiller, AHU, FCU, quạt cấp/hút (1P hay 3P, dòng khởi động).", "Cấp nguồn đến tủ/CB cách ly gần máy; thiết kế mạch liên động cắt AHU/quạt khi có tín hiệu báo cháy."],
                        ["PCCC (Chữa cháy)", "Công suất bơm chữa cháy (điện/diesel), bơm bù áp, quạt tăng áp cầu thang, hút khói hành lang.", "Cấp nguồn ưu tiên (đấu TRƯỚC CB tổng tòa nhà hoặc ATS riêng), dùng cáp chống cháy (FR), nối tiếp điểm báo cháy từ tủ FACP."],
                        ["Cấp thoát nước (Plumbing)", "Công suất bơm cấp nước sạch, bơm chìm nước thải, bơm tăng áp.", "Cấp nguồn + tủ điều khiển luân phiên/báo cạn/báo tràn theo phao mức nước."],
                        ["Kiến trúc & Kết cấu", "Bản vẽ trần (RCP), bố trí nội thất, dầm sàn chịu lực.", "Đặt đèn tránh đụng dầm/xà gồ, xin lỗ mở xuyên sàn/tường (Sleeve/Opening) cho trục cáp và Busway trước khi đổ bê tông."]
                    ]
                },
                {
                    heading: "8.2. Kinh Nghiệm Nghiệm Thu Đo Kiểm & An Toàn Lao Động",
                    type: "cards",
                    items: [
                        {
                            title: "Nghiệm thu & Đo kiểm (Testing & Commissioning)",
                            badge: "T&C",
                            color: "blue",
                            content: `
                                <ul class="list-disc pl-4 space-y-1">
                                    <li><strong>Đo điện trở cách điện (Megohmmeter):</strong> Đo pha-pha, pha-đất ở 500VDC/1000VDC. Cáp hạ áp mới phải đạt &ge; 1 – 100 M&Omega; tùy loại (tối thiểu &ge; 0.5 M&Omega; theo IEC 60364).</li>
                                    <li><strong>Đo điện trở nối đất (Earth Tester):</strong> Đảm bảo &le; 4 &Omega; (an toàn hạ áp), &le; 10 &Omega; (chống sét), &le; 1 &Omega; (điện nhẹ/phòng server).</li>
                                    <li><strong>Kiểm tra thứ tự pha (Phase Sequence):</strong> Đảm bảo đồng bộ R-S-T trước khi đóng máy biến áp/ATS và chạy thử chiều quay động cơ.</li>
                                    <li><strong>Siết lực đầu cốt & Chụp nhiệt (Thermography):</strong> Kiểm tra độ chặt bulong thanh cái bằng cờ lê lực, soi camera nhiệt khi mang tải tìm điểm phát nóng bất thường.</li>
                                </ul>
                            `
                        },
                        {
                            title: "Quy tắc An toàn Điện (LOTO & PPE)",
                            badge: "An toàn bắt buộc",
                            color: "amber",
                            content: `
                                <ul class="list-disc pl-4 space-y-1">
                                    <li><strong>LOTO (Lockout - Tagout):</strong> Ngắt nguồn &rarr; Khóa cơ khí CB bằng ổ khóa cá nhân &rarr; Treo thẻ cảnh báo ghi tên người thao tác &rarr; Thử hết điện bằng bút/đồng hồ trước khi chạm vào mạch.</li>
                                    <li><strong>PPE (Trang bị bảo hộ):</strong> Găng tay cách điện theo cấp điện áp, giày cách điện, kính chống hồ quang (Arc-flash) khi thao tác đóng cắt tủ MSB/trung thế.</li>
                                    <li><strong>Quy tắc vàng:</strong> Không bao giờ để hở mạch thứ cấp biến dòng (CT); luôn kiểm tra nối đất vỏ tủ trước khi đóng điện.</li>
                                </ul>
                            `
                        }
                    ]
                }
            ]
        }
    ]
};

// =============================================================================
// MODULE ĐIỀU KHIỂN HIỂN THỊ & MÁY TÍNH KỸ SƯ (DESIGN GUIDE CONTROLLER)
// =============================================================================
const DesignGuideModule = {
    activeModuleId: "fundamentals",

    init() {
        this.renderSubNav();
        this.renderModule(this.activeModuleId);
    },

    renderSubNav() {
        const navContainer = document.getElementById("design-guide-subnav");
        if (!navContainer) return;

        navContainer.innerHTML = DESIGN_ENGINEER_DATA.modules.map(mod => {
            const isActive = mod.id === this.activeModuleId;
            return `
                <button class="dg-subnav-btn px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-500'
                }" data-mod-id="${mod.id}">
                    <span>${mod.icon}</span>
                    <span>${mod.shortTitle}</span>
                </button>
            `;
        }).join('');

        navContainer.querySelectorAll(".dg-subnav-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                this.activeModuleId = btn.getAttribute("data-mod-id");
                this.renderSubNav();
                this.renderModule(this.activeModuleId);
            });
        });
    },

    renderModule(modId) {
        const container = document.getElementById("design-guide-content");
        if (!container) return;

        const mod = DESIGN_ENGINEER_DATA.modules.find(m => m.id === modId);
        if (!mod) return;

        if (mod.isCalculatorTab) {
            container.innerHTML = this.getCalculatorTemplate(mod);
            this.bindCalculatorEvents();
            return;
        }

        const sectionsHtml = mod.sections.map(sec => {
            if (sec.type === "cards" || sec.type === "formula_cards") {
                return `
                    <div class="space-y-4">
                        <h4 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                            ${sec.heading}
                        </h4>
                        <div class="grid grid-cols-1 ${sec.type === 'formula_cards' ? '' : 'md:grid-cols-2'} gap-4">
                            ${sec.items.map(item => this.renderCardItem(item, sec.type === 'formula_cards')).join('')}
                        </div>
                    </div>
                `;
            }

            if (sec.type === "table") {
                return `
                    <div class="space-y-3">
                        <h4 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 border-l-4 border-blue-600 pl-3">
                            ${sec.heading}
                        </h4>
                        <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                            <table class="w-full text-left text-xs sm:text-sm">
                                <thead>
                                    <tr class="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                                        ${sec.headers.map(h => `<th class="py-3 px-4 font-extrabold">${h}</th>`).join('')}
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
                                    ${sec.rows.map(row => `
                                        <tr class="hover:bg-blue-50/40 dark:hover:bg-slate-700/30 transition-colors">
                                            ${row.map((cell, idx) => `
                                                <td class="py-3 px-4 leading-relaxed ${idx === 0 ? 'font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap' : 'text-slate-800 dark:text-slate-200'}">${cell}</td>
                                            `).join('')}
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
            }

            if (sec.type === "checklist") {
                return `
                    <div class="space-y-3">
                        <h4 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 border-l-4 border-emerald-600 pl-3">
                            ${sec.heading}
                        </h4>
                        <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                            ${sec.items.map(text => `
                                <div class="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                                    <span class="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-xs font-black mt-0.5">✓</span>
                                    <p class="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">${text}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            return "";
        }).join('<div class="my-6"></div>');

        container.innerHTML = `
            <div class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/80 border border-blue-200/80 dark:border-slate-700 mb-6">
                <div class="flex items-center gap-3">
                    <span class="text-3xl">${mod.icon}</span>
                    <div>
                        <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">${mod.title}</h3>
                        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">${mod.subtitle}</p>
                    </div>
                </div>
            </div>
            <div class="space-y-8">
                ${sectionsHtml}
            </div>
        `;
    },

    renderCardItem(item, isFormula) {
        const badgeColors = {
            blue: "bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300",
            emerald: "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300",
            indigo: "bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300",
            amber: "bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300"
        };
        const badgeCls = badgeColors[item.color] || badgeColors.blue;

        if (isFormula) {
            return `
                <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                    <h5 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">${item.title}</h5>
                    <div class="p-4 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs sm:text-sm overflow-x-auto space-y-3 leading-relaxed">${item.formula}</div>
                    <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        ${item.notes.map(n => `<li>${n}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        return `
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                        <h5 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">${item.title}</h5>
                        ${item.badge ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${badgeCls}">${item.badge}</span>` : ''}
                    </div>
                    <div class="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        ${item.content}
                    </div>
                </div>
            </div>
        `;
    },

    // =========================================================================
    // CÔNG CỤ TÍNH TOÁN KỸ SƯ (INTERACTIVE CALCULATORS)
    // =========================================================================
    getCalculatorTemplate(mod) {
        return `
            <div class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800/80 border border-blue-200/80 dark:border-slate-700 mb-6">
                <div class="flex items-center gap-3">
                    <span class="text-3xl">${mod.icon}</span>
                    <div>
                        <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">${mod.title}</h3>
                        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">${mod.subtitle}</p>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- CALCULATOR 1: CHỌN CÁP, CB & KIỂM TRA SỤT ÁP -->
                <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border-2 border-blue-500/30 shadow-sm space-y-4">
                    <div class="border-b border-slate-200 dark:border-slate-700 pb-3">
                        <h4 class="text-base font-extrabold text-blue-600 dark:text-blue-400">1. Tính Dòng Tải, Chọn CB & Cáp (Cu/XLPE)</h4>
                        <p class="text-xs text-slate-500">Ước tính nhanh dòng định mức, Aptomat bảo vệ và kiểm tra độ sụt áp ΔU%</p>
                    </div>

                    <div class="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                        <div>
                            <label class="block font-bold mb-1">Hệ thống điện</label>
                            <select id="calc-phase" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                                <option value="3">3 Pha (380V)</option>
                                <option value="1">1 Pha (220V)</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold mb-1">Công suất tải P (kW)</label>
                            <input type="number" id="calc-power" value="15" min="0.1" step="0.5" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                        </div>
                        <div>
                            <label class="block font-bold mb-1">Hệ số công suất (cosφ)</label>
                            <input type="number" id="calc-cosphi" value="0.85" min="0.5" max="1" step="0.01" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                        </div>
                        <div>
                            <label class="block font-bold mb-1">Chiều dài tuyến cáp L (m)</label>
                            <input type="number" id="calc-length" value="45" min="1" step="1" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                        </div>
                        <div class="col-span-2">
                            <label class="block font-bold mb-1">Hệ số hiệu chỉnh lắp đặt K (nhiệt độ, đi chung máng)</label>
                            <select id="calc-kfactor" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                                <option value="0.85">K = 0.85 (Tiêu chuẩn Việt Nam 35°C, đi máng)</option>
                                <option value="0.75">K = 0.75 (Đi chung nhiều tuyến cáp / trong ống)</option>
                                <option value="1.0">K = 1.00 (Điều kiện lý tưởng 30°C, đi đơn)</option>
                            </select>
                        </div>
                    </div>

                    <button id="btn-calc-cable" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors shadow-sm">
                        Tính Toán Chọn CB & Cáp
                    </button>

                    <div id="calc-cable-result" class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1.5">
                        <!-- Rendered by JS -->
                    </div>
                </div>

                <!-- RIGHT COLUMN: TỤ BÙ + MÁY BIẾN ÁP -->
                <div class="space-y-6">
                    <!-- CALCULATOR 2: TỤ BÙ CÔNG SUẤT PHẢN KHÁNG -->
                    <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border-2 border-emerald-500/30 shadow-sm space-y-4">
                        <div class="border-b border-slate-200 dark:border-slate-700 pb-3">
                            <h4 class="text-base font-extrabold text-emerald-600 dark:text-emerald-400">2. Tính Dung Lượng Tụ Bù (kVAr)</h4>
                            <p class="text-xs text-slate-500">Nâng hệ số công suất từ cosφ₁ lên cosφ₂ mục tiêu (≥ 0.92 tránh phạt vô công)</p>
                        </div>

                        <div class="grid grid-cols-3 gap-3 text-xs sm:text-sm">
                            <div>
                                <label class="block font-bold mb-1">P_tt (kW)</label>
                                <input type="number" id="calc-comp-p" value="300" min="1" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                            </div>
                            <div>
                                <label class="block font-bold mb-1">cosφ₁ (Hiện tại)</label>
                                <input type="number" id="calc-comp-c1" value="0.75" min="0.4" max="0.98" step="0.01" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                            </div>
                            <div>
                                <label class="block font-bold mb-1">cosφ₂ (Mục tiêu)</label>
                                <input type="number" id="calc-comp-c2" value="0.95" min="0.8" max="0.99" step="0.01" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                            </div>
                        </div>

                        <button id="btn-calc-comp" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors shadow-sm">
                            Tính Dung Lượng Bù (kVAr)
                        </button>

                        <div id="calc-comp-result" class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1">
                            <!-- Rendered by JS -->
                        </div>
                    </div>

                    <!-- CALCULATOR 3: CHỌN CÔNG SUẤT MBA -->
                    <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border-2 border-indigo-500/30 shadow-sm space-y-4">
                        <div class="border-b border-slate-200 dark:border-slate-700 pb-3">
                            <h4 class="text-base font-extrabold text-indigo-600 dark:text-indigo-400">3. Chọn Công Suất Máy Biến Áp (kVA)</h4>
                            <p class="text-xs text-slate-500">Chọn cấp công suất MBA chuẩn dựa trên tải tính toán và hệ số mang tải</p>
                        </div>

                        <div class="grid grid-cols-3 gap-3 text-xs sm:text-sm">
                            <div>
                                <label class="block font-bold mb-1">P_tt tổng (kW)</label>
                                <input type="number" id="calc-tx-p" value="650" min="10" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                            </div>
                            <div>
                                <label class="block font-bold mb-1">cosφ sau bù</label>
                                <input type="number" id="calc-tx-cos" value="0.92" min="0.7" max="0.99" step="0.01" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                            </div>
                            <div>
                                <label class="block font-bold mb-1">Hệ số tải tối đa</label>
                                <input type="number" id="calc-tx-load" value="0.80" min="0.6" max="0.95" step="0.05" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-semibold">
                            </div>
                        </div>

                        <button id="btn-calc-tx" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-colors shadow-sm">
                            Gợi Ý Công Suất MBA
                        </button>

                        <div id="calc-tx-result" class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1">
                            <!-- Rendered by JS -->
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    bindCalculatorEvents() {
        const btnCable = document.getElementById("btn-calc-cable");
        const btnComp = document.getElementById("btn-calc-comp");
        const btnTx = document.getElementById("btn-calc-tx");

        if (btnCable) btnCable.addEventListener("click", () => this.runCableCalc());
        if (btnComp) btnComp.addEventListener("click", () => this.runCompCalc());
        if (btnTx) btnTx.addEventListener("click", () => this.runTxCalc());

        // Chạy lần đầu để hiển thị kết quả mẫu ngay lập tức
        this.runCableCalc();
        this.runCompCalc();
        this.runTxCalc();
    },

    runCableCalc() {
        const phase = parseInt(document.getElementById("calc-phase").value, 10);
        const P = parseFloat(document.getElementById("calc-power").value) || 0;
        const cosPhi = Math.min(1, Math.max(0.4, parseFloat(document.getElementById("calc-cosphi").value) || 0.85));
        const L = parseFloat(document.getElementById("calc-length").value) || 1;
        const K = parseFloat(document.getElementById("calc-kfactor").value) || 0.85;

        const U = phase === 3 ? 380 : 220;
        const I_tt = phase === 3
            ? (P * 1000) / (Math.sqrt(3) * U * cosPhi)
            : (P * 1000) / (U * cosPhi);

        // Dãy dòng CB tiêu chuẩn IEC
        const cbSteps = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320, 400, 500, 630, 800, 1000, 1250, 1600];
        const cbRated = cbSteps.find(c => c >= I_tt * 1.05) || cbSteps[cbSteps.length - 1];

        // Bảng tiết diện cáp Cu/XLPE/PVC chuẩn tham khảo (Icp trong không khí 30C)
        const cableTable = [
            { s: 1.5, icp: 24, r: 12.1, x: 0.10 },
            { s: 2.5, icp: 33, r: 7.41, x: 0.095 },
            { s: 4, icp: 45, r: 4.61, x: 0.09 },
            { s: 6, icp: 58, r: 3.08, x: 0.085 },
            { s: 10, icp: 80, r: 1.83, x: 0.08 },
            { s: 16, icp: 107, r: 1.15, x: 0.078 },
            { s: 25, icp: 138, r: 0.727, x: 0.075 },
            { s: 35, icp: 169, r: 0.524, x: 0.074 },
            { s: 50, icp: 207, r: 0.387, x: 0.073 },
            { s: 70, icp: 268, r: 0.268, x: 0.072 },
            { s: 95, icp: 328, r: 0.193, x: 0.071 },
            { s: 120, icp: 382, r: 0.153, x: 0.070 },
            { s: 150, icp: 441, r: 0.124, x: 0.069 },
            { s: 185, icp: 506, r: 0.0991, x: 0.069 },
            { s: 240, icp: 599, r: 0.0754, x: 0.068 },
            { s: 300, icp: 693, r: 0.0601, x: 0.068 }
        ];

        const sinPhi = Math.sqrt(1 - cosPhi * cosPhi);
        let chosen = cableTable[cableTable.length - 1];
        let dropPct = 0;

        for (const c of cableTable) {
            const iz = c.icp * K;
            if (iz >= cbRated) {
                const coef = phase === 3 ? Math.sqrt(3) : 2;
                const dU = coef * I_tt * (L / 1000) * (c.r * cosPhi + c.x * sinPhi);
                const pct = (dU / U) * 100;
                chosen = c;
                dropPct = pct;
                if (pct <= 3.0) break; // ưu tiên đạt sụt áp <= 3%
            }
        }

        const izChosen = chosen.icp * K;
        const dropStatus = dropPct <= 3
            ? `<span class="text-emerald-600 dark:text-emerald-400 font-bold">Đạt chuẩn chiếu sáng & động lực (&le; 3%)</span>`
            : dropPct <= 5
                ? `<span class="text-amber-600 dark:text-amber-400 font-bold">Đạt động lực (&le; 5%), không đạt chiếu sáng</span>`
                : `<span class="text-red-600 dark:text-red-400 font-bold">Vượt sụt áp 5% — Cần tăng tiết diện cáp!</span>`;

        const out = document.getElementById("calc-cable-result");
        if (out) {
            out.innerHTML = `
                <div>• <strong>Dòng tính toán (I_tt):</strong> <span class="font-mono font-bold text-blue-600 dark:text-blue-400">${I_tt.toFixed(2)} A</span></div>
                <div>• <strong>Aptomat gợi ý (I_n):</strong> <span class="font-mono font-bold text-slate-900 dark:text-white">${cbRated} A</span> (${cbRated <= 63 ? 'MCB' : 'MCCB'})</div>
                <div>• <strong>Cáp Cu/XLPE/PVC gợi ý:</strong> <span class="font-mono font-bold text-emerald-600 dark:text-emerald-400">${chosen.s} mm²</span> (I_z = ${izChosen.toFixed(1)} A &ge; ${cbRated} A)</div>
                <div>• <strong>Độ sụt áp tuyến cáp (ΔU):</strong> <span class="font-mono font-bold">${dropPct.toFixed(2)}%</span> — ${dropStatus}</div>
            `;
        }
    },

    runCompCalc() {
        const P = parseFloat(document.getElementById("calc-comp-p").value) || 0;
        const c1 = Math.min(0.99, Math.max(0.3, parseFloat(document.getElementById("calc-comp-c1").value) || 0.75));
        const c2 = Math.min(0.99, Math.max(c1, parseFloat(document.getElementById("calc-comp-c2").value) || 0.95));

        const tan1 = Math.tan(Math.acos(c1));
        const tan2 = Math.tan(Math.acos(c2));
        const Qbu = P * (tan1 - tan2);

        const out = document.getElementById("calc-comp-result");
        if (out) {
            out.innerHTML = `
                <div>• <strong>Hệ số tanφ₁ &rarr; tanφ₂:</strong> <span class="font-mono">${tan1.toFixed(3)} &rarr; ${tan2.toFixed(3)}</span></div>
                <div>• <strong>Dung lượng bù cần thiết (Q_bù):</strong> <span class="font-mono font-bold text-emerald-600 dark:text-emerald-400">${Qbu.toFixed(1)} kVAr</span></div>
                <div class="text-slate-600 dark:text-slate-300">💡 <em>Gợi ý tủ tụ bù:</em> Chọn cấp gần nhất <strong>${Math.ceil(Qbu / 10) * 10} kVAr</strong> (chia nhiều bước nhỏ 10/20/25 kVAr đóng cắt tự động qua bộ điều khiển APFC).</div>
            `;
        }
    },

    runTxCalc() {
        const P = parseFloat(document.getElementById("calc-tx-p").value) || 0;
        const cosPhi = Math.min(1, Math.max(0.6, parseFloat(document.getElementById("calc-tx-cos").value) || 0.92));
        const loadFactor = Math.min(0.95, Math.max(0.5, parseFloat(document.getElementById("calc-tx-load").value) || 0.8));

        const S_tt = P / cosPhi;
        const S_req = S_tt / loadFactor;

        const txSizes = [100, 160, 250, 320, 400, 500, 560, 630, 750, 800, 1000, 1250, 1600, 2000, 2500, 3200];
        const chosenTx = txSizes.find(s => s >= S_req) || txSizes[txSizes.length - 1];
        const actualLoad = (S_tt / chosenTx) * 100;

        const out = document.getElementById("calc-tx-result");
        if (out) {
            out.innerHTML = `
                <div>• <strong>Công suất biểu kiến tải (S_tt):</strong> <span class="font-mono font-bold">${S_tt.toFixed(1)} kVA</span></div>
                <div>• <strong>Công suất MBA chuẩn gợi ý:</strong> <span class="font-mono font-bold text-indigo-600 dark:text-indigo-400">${chosenTx} kVA</span> (22/0.4kV - Dyn11)</div>
                <div>• <strong>Hệ số mang tải thực tế:</strong> <span class="font-mono font-bold">${actualLoad.toFixed(1)}%</span> (Tối ưu trong vùng 65% – 85%)</div>
            `;
        }
    }
};
