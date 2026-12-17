// =============================================================================
// DỮ LIỆU TOÀN DIỆN KHÍ CỤ ĐIỆN VÀ CÁC MẠCH ĐIỆN THÔNG DỤNG
// Chuẩn kỹ thuật IEC 60617 / TCVN / IEEE
// =============================================================================

const ELECTRICAL_DATA = {
    categories: [
        { id: "all", name: "Tất cả khí cụ", icon: "zap" },
        { id: "switching", name: "Đóng cắt & Điều khiển", icon: "toggle-right" },
        { id: "protection", name: "Bảo vệ & An toàn", icon: "shield" },
        { id: "measurement", name: "Đo lường & Tín hiệu", icon: "activity" },
        { id: "automation", name: "Tự động & Cảm biến", icon: "cpu" }
    ],

    components: [
        {
            id: "contactor",
            name: "Contactor (Khởi động từ)",
            englishName: "Magnetic Contactor / Motor Starter",
            letterCode: "KM (hoặc K)",
            category: "switching",
            badge: "Khí cụ chủ lực",
            abbreviations: [
                { term: "KM", meaning: "K: Khí cụ đóng cắt, M: Motor (Contactor điều khiển động cơ)" },
                { term: "NO", meaning: "Normally Open (Tiếp điểm thường mở, đóng lại khi cuộn hút có điện)" },
                { term: "NC", meaning: "Normally Closed (Tiếp điểm thường đóng, mở ra khi cuộn hút có điện)" },
                { term: "Coil (A1 - A2)", meaning: "Hai đầu cực của cuộn dây nam châm điện" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Cuộn coil -->
                <rect x="20" y="45" width="40" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="20" y1="45" x2="60" y2="75" stroke="currentColor" stroke-width="1.5"/>
                <line x1="40" y1="20" x2="40" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="40" y1="75" x2="40" y2="100" stroke="currentColor" stroke-width="2"/>
                <text x="40" y="15" text-anchor="middle" font-size="10" fill="currentColor">A1</text>
                <text x="40" y="112" text-anchor="middle" font-size="10" fill="currentColor">A2</text>
                <text x="40" y="63" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">KM</text>
                <!-- Tiếp điểm chính động lực -->
                <line x1="90" y1="20" x2="90" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="90" y1="45" x2="105" y2="68" stroke="currentColor" stroke-width="2.5"/>
                <line x1="90" y1="75" x2="90" y2="100" stroke="currentColor" stroke-width="2"/>
                <circle cx="90" cy="45" r="2.5" fill="currentColor"/>
                <circle cx="90" cy="75" r="2.5" fill="currentColor"/>
                <!-- Ký hiệu hồ quang tiếp điểm chính -->
                <path d="M 103 62 Q 108 65 103 70" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="110" y="35" font-size="9" fill="currentColor">1/L1-2/T1</text>
                <!-- Tiếp điểm phụ NO -->
                <line x1="135" y1="20" x2="135" y2="45" stroke="currentColor" stroke-width="1.5"/>
                <line x1="135" y1="45" x2="148" y2="70" stroke="currentColor" stroke-width="2"/>
                <line x1="135" y1="75" x2="135" y2="100" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="135" cy="45" r="2" fill="currentColor"/>
                <circle cx="135" cy="75" r="2" fill="currentColor"/>
                <text x="145" y="35" font-size="9" fill="currentColor">13-14</text>
            </svg>`,
            summary: "Khí cụ đóng cắt hạ áp bằng điện từ điều khiển từ xa, cho phép đóng cắt tải công suất lớn với tần số thao tác cao.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Cấu tạo chính:</h4>
                    <ul class="list-disc pl-5 space-y-1 text-sm">
                        <li><strong>Nam châm điện:</strong> Gồm lõi sắt tĩnh (cố định), lõi sắt động (nắp) và cuộn dây hút (Coil A1-A2, thường là 24VDC, 110VAC, 220VAC hoặc 380VAC). Có vòng chống rung (vòng ngắn mạch) trên mặt cực lõi tĩnh để giảm rung giật và tiếng ù khi dùng điện AC.</li>
                        <li><strong>Hệ thống tiếp điểm chính (Động lực):</strong> 3 cặp tiếp điểm chịu dòng điện lớn (từ 9A đến hàng ngàn Ampe), bề mặt tiếp điểm mạ bạc hoặc hợp kim gốm bạc (AgCdO) để dẫn điện tốt và chịu hồ quang.</li>
                        <li><strong>Hệ thống tiếp điểm phụ (Điều khiển):</strong> Gồm các tiếp điểm NO (thường mở 13-14) và NC (thường đóng 21-22), chịu dòng nhỏ (5A - 10A) dùng trong mạch tự giữ, khóa chéo, báo đèn.</li>
                        <li><strong>Hệ thống dập hồ quang:</strong> Buồng dập hồ quang dạng cánh gãy (de-ion grid) xẻ nhỏ tia lửa điện khi tiếp điểm tách ra dưới tải nặng.</li>
                        <li><strong>Lò xo phản hồi:</strong> Đẩy lõi động trở về vị trí ban đầu ngay khi cuộn hút mất điện.</li>
                    </ul>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Nguyên lý hoạt động:</h4>
                    <p class="text-sm">Khi cấp điện áp định mức vào 2 đầu cuộn coil (A1 - A2), từ trường sinh ra trong lõi sắt hút nắp động chuyển động thắng lực cản của lò xo. Trục truyền động kéo theo: các tiếp điểm chính đóng lại cấp điện cho động cơ; tiếp điểm phụ NO đóng lại (thường dùng làm tiếp điểm duy trì tự giữ); tiếp điểm phụ NC mở ra (dùng khóa liên động ngắt mạch đối kháng). Khi ngắt điện cuộn coil, từ trường biến mất, lò xo phản hồi đẩy lõi động về vị trí cũ, các tiếp điểm trở về trạng thái nguyên bản.</p>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">3. Tiêu chuẩn phân loại loại tải (Utilization Categories):</h4>
                    <ul class="list-disc pl-5 space-y-1 text-sm">
                        <li><strong>AC-1:</strong> Tải thuần trở, sưởi điện, lò nhiệt (cosφ ≥ 0.95).</li>
                        <li><strong>AC-3:</strong> Động cơ lồng sóc (khởi động bình thường, ngắt khi động cơ đang quay ở tốc độ định mức) - loại phổ biến nhất.</li>
                        <li><strong>AC-4:</strong> Động cơ lồng sóc nhấp nhả (inching), đảo chiều quay tức thời, hãm ngược (chịu dòng khởi động cực lớn và hồ quang khốc liệt).</li>
                    </ul>
                </div>
            `,
            parameters: [
                { name: "Điện áp cuộn hút (Coil Voltage)", value: "24VDC, 110VAC, 220VAC, 380VAC (50/60Hz)" },
                { name: "Dòng điện định mức (Ie - AC3)", value: "9A, 12A, 18A, 25A, 32A, 40A, 50A, 65A, 95A, 150A... đến 800A" },
                { name: "Điện áp cách điện (Ui)", value: "690V / 1000V" },
                { name: "Tiếp điểm phụ tích hợp", value: "1NO, 1NC, 1NO+1NC, 2NO+2NC (có thể gắn thêm khối tiếp điểm mở rộng phụ đỉnh/hông)" },
                { name: "Độ bền cơ khí / điện", value: "10-15 triệu lần đóng cắt cơ / 1-2 triệu lần đóng cắt điện" }
            ],
            applications: [
                "Khởi động trực tiếp (DOL), đảo chiều quay động cơ điện 3 pha.",
                "Khởi động Sao - Tam giác (Star - Delta) giảm dòng mở máy cho động cơ công suất vừa & lớn.",
                "Tủ điện điều khiển máy bơm nước, quạt thông gió, máy nén khí, băng tải sản xuất.",
                "Đóng cắt dàn tụ bù công suất phản kháng (Contactor chuyên dụng cho tụ bù có điện trở xả sạc hạn chế dòng xung).",
                "Bộ chuyển đổi nguồn tự động ATS (chuyển đổi giữa lưới điện và máy phát điện dự phòng)."
            ],
            maintenanceTips: [
                "Đo kiểm cuộn hút: Dùng đồng hồ VOM thang Ohm (Ω) đo điện trở cuộn dây. Nếu R = 0 Ω là chập cuộn dây; R = ∞ là đứt cuộn hút; giá trị R bình thường dao động vài chục đến vài trăm Ohm tùy công suất.",
                "Kiểm tra tiếp điểm: Nếu tiếp điểm bị đen muội than nhẹ, dùng giũa mịn làm phẳng, không dùng giấy nhám kim loại hạt thô làm mất lớp tráng bạc bảo vệ.",
                "Hiện tượng dính tiếp điểm (Contact welding): Thường xảy ra khi ngắn mạch hoặc dòng khởi động quá lớn, làm tiếp điểm hàn chảy dính chặt vào nhau, động cơ không thể dừng dù đã ngắt nút Stop - cực kỳ nguy hiểm!"
            ]
        },

        {
            id: "circuit-breaker",
            name: "Aptomat / Cầu dao tự động (MCB, MCCB)",
            englishName: "Circuit Breaker (MCB, MCCB, ACB)",
            letterCode: "QF (hoặc CB)",
            category: "protection",
            badge: "Bảo vệ quá dòng",
            abbreviations: [
                { term: "MCB", meaning: "Miniature Circuit Breaker (Aptomat tép dạng thanh ray, dòng định mức ≤ 125A, Icu ≤ 10-15kA)" },
                { term: "MCCB", meaning: "Molded Case Circuit Breaker (Aptomat khối hộp đúc, dòng lớn lên đến 1600A, Icu đến 100kA)" },
                { term: "ACB", meaning: "Air Circuit Breaker (Máy cắt không khí, dùng cho tổng tủ MSB công nghiệp, dòng đến 6300A)" },
                { term: "Icu / Ics", meaning: "Dòng cắt ngắn mạch tối đa (Ultimate) / Dòng cắt ngắn mạch vận hành (Service) tính bằng kA" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Đường vào -->
                <line x1="80" y1="15" x2="80" y2="40" stroke="currentColor" stroke-width="2"/>
                <circle cx="80" cy="40" r="2.5" fill="currentColor"/>
                <!-- Tiếp điểm chính CB -->
                <line x1="80" y1="40" x2="98" y2="65" stroke="currentColor" stroke-width="2.5"/>
                <!-- Ký hiệu đóng mở ngắt mạch cưỡng bức -->
                <path d="M 94 58 L 102 58" stroke="currentColor" stroke-width="2"/>
                <!-- Cơ cấu bảo vệ nhiệt (quá tải) -->
                <path d="M 80 75 L 85 80 L 80 85 L 75 80 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
                <!-- Cơ cấu bảo vệ điện từ (ngắn mạch) -->
                <path d="M 75 92 Q 80 87 85 92" fill="none" stroke="currentColor" stroke-width="2"/>
                <!-- Đường ra -->
                <line x1="80" y1="68" x2="80" y2="105" stroke="currentColor" stroke-width="2"/>
                <circle cx="80" cy="68" r="2.5" fill="currentColor"/>
                <!-- Text -->
                <text x="50" y="45" font-size="12" font-weight="bold" fill="currentColor">QF</text>
                <text x="110" y="60" font-size="9" fill="currentColor">>I (Từ)</text>
                <text x="95" y="82" font-size="9" fill="currentColor">t° (Nhiệt)</text>
            </svg>`,
            summary: "Khí cụ tự động ngắt mạch điện khi xảy ra sự cố quá tải, ngắn mạch (chập điện) và sụt áp để bảo vệ cáp dẫn và tải tiêu thụ.",
            theory: `
                <div class="space-y-4">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Lý thuyết chi tiết từng loại Aptomat (MCB – MCCB – ACB):</h4>
                    <div class="space-y-3 text-sm">
                        <div class="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
                            <p class="font-extrabold text-blue-700 dark:text-blue-300 mb-1">A. MCB (Miniature Circuit Breaker — Aptomat tép)</p>
                            <ul class="list-disc pl-5 space-y-1">
                                <li><strong>Khái niệm:</strong> Aptomat dạng mô-đun tép lắp trên thanh DIN rail 35mm, kích thước nhỏ gọn (18mm/cực), dùng cho lưới hạ áp dân dụng và nhánh phụ tải công nghiệp nhẹ.</li>
                                <li><strong>Cấu tạo:</strong> Vỏ nhựa cách điện chống cháy, tiếp điểm động lực hợp kim bạc, thanh lưỡng kim (bảo vệ quá tải), cuộn dây điện từ (bảo vệ ngắn mạch), buồng dập hồ quang lá thép và cần gạt đóng/cắt cơ khí.</li>
                                <li><strong>Thông số chuẩn:</strong> Dòng định mức <strong>I<sub>n</sub> = 6A – 125A</strong>; Số cực: <strong>1P, 1P+N, 2P, 3P, 4P</strong>; Khả năng cắt ngắn mạch <strong>I<sub>cn</sub> / I<sub>cu</sub> = 4.5kA, 6kA, 10kA, 15kA</strong> (theo IEC 60898-1 / IEC 60947-2).</li>
                                <li><strong>Đặc tuyến ngắt (Trip Curve):</strong> <strong>Type B</strong> (3–5 I<sub>n</sub>: chiếu sáng, đường dây dài); <strong>Type C</strong> (5–10 I<sub>n</sub>: ổ cắm, động cơ nhỏ, phổ biến nhất); <strong>Type D</strong> (10–20 I<sub>n</sub>: MBA, máy hàn, động cơ dòng mở máy lớn).</li>
                            </ul>
                        </div>

                        <div class="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                            <p class="font-extrabold text-emerald-700 dark:text-emerald-300 mb-1">B. CB Khối / MCCB (Molded Case Circuit Breaker — Aptomat khối vỏ đúc)</p>
                            <ul class="list-disc pl-5 space-y-1">
                                <li><strong>Khái niệm:</strong> Aptomat dạng khối đúc nguyên khối bằng nhựa chịu nhiệt cao, bắt vít cố định lên tấm panel tủ điện, dùng làm CB nhánh chính hoặc CB tổng tủ phân phối (DB, MSB nhỏ).</li>
                                <li><strong>Cấu tạo & Phân loại bộ bảo vệ (Trip Unit):</strong>
                                    <br>• <em>Loại Nhiệt – Từ (Thermal-Magnetic):</em> Dùng lưỡng kim + cuộn từ, một số dòng cho phép chỉnh I<sub>r</sub> (0.7–1.0 I<sub>n</sub>).
                                    <br>• <em>Loại Điện tử (Electronic / Micrologic):</em> Dùng biến dòng CT tích hợp và vi xử lý, cho phép cài đặt chính xác <strong>L</strong> (quá tải), <strong>S</strong> (ngắn mạch có trễ để phối hợp chọn lọc Selectivity), <strong>I</strong> (ngắn mạch tức thời), <strong>G</strong> (chạm đất).</li>
                                <li><strong>Thông số chuẩn:</strong> Dòng định mức <strong>I<sub>n</sub> = 16A – 1600A</strong>; Khả năng cắt <strong>I<sub>cu</sub> = 18kA, 25kA, 36kA, 50kA, 70kA, 100kA</strong>; Tỷ lệ <strong>I<sub>cs</sub> = 50% / 75% / 100% I<sub>cu</sub></strong>.</li>
                                <li><strong>Phụ kiện mở rộng:</strong> Cuộn cắt từ xa (Shunt Trip MX), cuộn thấp áp (UVT / MN), tiếp điểm phụ báo trạng thái (OF), báo lỗi Trip (SD), cơ cấu motor đóng cắt.</li>
                            </ul>
                        </div>

                        <div class="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900">
                            <p class="font-extrabold text-indigo-700 dark:text-indigo-300 mb-1">C. ACB (Air Circuit Breaker — Máy cắt không khí)</p>
                            <ul class="list-disc pl-5 space-y-1">
                                <li><strong>Khái niệm:</strong> Thiết bị đóng cắt hạ thế cỡ lớn chuyên dùng làm CB tổng đầu vào (từ MBA hoặc Máy phát) và CB liên lạc (Bus Coupler) trong tủ phân phối tổng MSB công nghiệp.</li>
                                <li><strong>Đặc điểm:</strong> Dòng định mức <strong>630A – 6300A</strong>; Dập hồ quang bằng không khí ở áp suất thường với buồng dập cực lớn; Cơ cấu tích năng lò xo (nạp bằng tay hoặc motor); Có kiểu <strong>Fixed</strong> (cố định) và <strong>Draw-out</strong> (kéo rút bảo trì an toàn).</li>
                                <li><strong>Thông số đặc trưng:</strong> Khả năng chịu dòng ngắn mạch ngắn hạn <strong>I<sub>cw</sub></strong> (ví dụ 50kA–100kA trong 1 giây) giúp duy trì cấp điện để phối hợp chọn lọc với các MCCB cấp dưới.</li>
                            </ul>
                        </div>
                    </div>

                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Nguyên lý 2 cơ cấu bảo vệ kép (Thermal-Magnetic Trip):</h4>
                    <ul class="list-disc pl-5 space-y-1 text-sm">
                        <li><strong>Bảo vệ Quá tải (Nhiệt):</strong> Thanh lưỡng kim giãn nở khi dòng đạt 1.13 – 1.45 lần I<sub>n</sub>, uốn cong gạt then nhả cơ khí (đặc tính thời gian nghịch: dòng càng lớn ngắt càng nhanh).</li>
                        <li><strong>Bảo vệ Ngắn mạch (Điện từ):</strong> Khi dòng chập mạch tăng vọt (5–20 lần I<sub>n</sub>), lực từ trường trong cuộn dây đẩy chốt phóng tức thì trong vài mili-giây (&lt; 10ms), buồng dập hồ quang xẻ nhỏ và làm nguội tia lửa điện.</li>
                    </ul>
                </div>
            `,
            parameters: [
                { name: "Số cực (Poles)", value: "1P (1 pha nóng), 1P+N, 2P (1 pha 2 dây), 3P (3 pha), 4P (3 pha 4 dây có trung tính)" },
                { name: "Dòng định mức (In)", value: "6A, 10A, 16A, 20A, 25A, 32A, 40A, 50A, 63A, 80A, 100A, 125A..." },
                { name: "Khả năng cắt ngắn mạch (Icu)", value: "4.5kA, 6kA, 10kA (MCB); 18kA, 25kA, 36kA, 50kA, 70kA, 100kA (MCCB)" },
                { name: "Điện áp định mức (Ue)", value: "230VAC (1P), 400VAC / 690VAC (3P)" }
            ],
            applications: [
                "Đóng cắt và bảo vệ đầu nguồn tổng cho toàn bộ công trình, nhà xưởng, chung cư.",
                "Bảo vệ từng nhánh dây dẫn, phụ tải chiếu sáng, ổ cắm và thiết bị gia dụng.",
                "Cầu dao bảo vệ mạch động lực cho từng cụm động cơ điện trong tủ điều khiển công nghiệp."
            ],
            maintenanceTips: [
                "Khi CB bị nhảy (Trip): Không được lập tức bật lại ngay! Phải tìm nguyên nhân: Kiểm tra xem có mùi khét, chạm chập dây pha xuống đất (PE) hay chạm chập giữa các pha không.",
                "Kiểm tra nhiệt độ bằng súng bắn nhiệt hồng ngoại: Đầu nối ốc siết dây vào CB nếu siết lỏng sẽ phát sinh điện trở tiếp xúc lớn, sinh nhiệt cao làm chảy vỏ nhựa CB."
            ]
        },

        {
            id: "thermal-relay",
            name: "Rơ le nhiệt (Thermal Overload Relay)",
            englishName: "Thermal Overload Relay",
            letterCode: "FR (hoặc KK / RN)",
            category: "protection",
            badge: "Bảo vệ động cơ",
            abbreviations: [
                { term: "FR", meaning: "F: Thiết bị bảo vệ, R: Relay nhiệt (Thermal Relay)" },
                { term: "NC 95-96", meaning: "Tiếp điểm thường đóng, mắc nối tiếp ngắt cuộn hút Contactor khi bị quá tải" },
                { term: "NO 97-98", meaning: "Tiếp điểm thường mở, đóng lại kích sáng đèn vàng báo lỗi (Trip) hoặc còi hú" },
                { term: "Reset", meaning: "Nút khôi phục trạng thái (chọn chế độ Man - thủ công hoặc Auto - tự động)" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Phần tử nhiệt động lực 3 pha -->
                <path d="M 30 20 L 30 45 L 38 52 L 30 60 L 30 100" fill="none" stroke="currentColor" stroke-width="2"/>
                <path d="M 50 20 L 50 45 L 58 52 L 50 60 L 50 100" fill="none" stroke="currentColor" stroke-width="2"/>
                <path d="M 70 20 L 70 45 L 78 52 L 70 60 L 70 100" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="50" y="15" text-anchor="middle" font-size="10" fill="currentColor">Động lực</text>
                <!-- Tiếp điểm phụ 95-96 NC -->
                <line x1="110" y1="20" x2="110" y2="45" stroke="currentColor" stroke-width="1.5"/>
                <line x1="110" y1="45" x2="120" y2="70" stroke="currentColor" stroke-width="2"/>
                <line x1="110" y1="65" x2="110" y2="100" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="110" cy="45" r="2" fill="currentColor"/>
                <circle cx="110" cy="65" r="2" fill="currentColor"/>
                <text x="95" y="35" font-size="9" fill="currentColor">95</text>
                <text x="95" y="90" font-size="9" fill="currentColor">96</text>
                <text x="115" y="85" font-size="8" fill="currentColor">(NC)</text>
                <!-- Tiếp điểm phụ 97-98 NO -->
                <line x1="140" y1="20" x2="140" y2="45" stroke="currentColor" stroke-width="1.5"/>
                <line x1="140" y1="45" x2="152" y2="68" stroke="currentColor" stroke-width="2"/>
                <line x1="140" y1="72" x2="140" y2="100" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="140" cy="45" r="2" fill="currentColor"/>
                <circle cx="140" cy="72" r="2" fill="currentColor"/>
                <text x="145" y="35" font-size="9" fill="currentColor">97</text>
                <text x="145" y="90" font-size="9" fill="currentColor">98</text>
                <text x="145" y="80" font-size="8" fill="currentColor">(NO)</text>
            </svg>`,
            summary: "Khí cụ chuyên dụng bảo vệ động cơ điện khỏi tình trạng quá tải kéo dài hoặc mất pha gây nóng cháy cuộn dây stato.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Vì sao Contactor phải kết hợp với Rơ le nhiệt?</h4>
                    <p class="text-sm">Bản thân Contactor chỉ có chức năng đóng cắt từ xa, không có khả năng tự phát hiện dòng điện quá tải. CB bảo vệ ngắn mạch nhưng dòng chỉnh quá tải thường thô. Do đó, tổ hợp Contactor + Rơ le nhiệt (tạo thành bộ khởi động từ hoàn chỉnh) là giải pháp tiêu chuẩn kinh điển để bảo vệ động cơ.</p>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Cấu tạo & Nguyên lý:</h4>
                    <p class="text-sm">Rơ le nhiệt có 3 phiến kim loại kép (lưỡng kim) đặt trực tiếp trên 3 đường dây động lực cấp cho động cơ. Dòng điện chạy qua thanh đốt làm nóng phiến lưỡng kim. Khi động cơ bị quá tải (kẹt trục cơ khí, bơm cạn bùn nặng tải), dòng điện tăng cao sinh nhiệt làm phiến lưỡng kim cong sang một phía, gạt thanh trượt đẩy mở tiếp điểm thường đóng NC (95-96) và đóng tiếp điểm thường mở NO (97-98).</p>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">3. Chức năng bù nhiệt độ môi trường & Bảo vệ mất pha:</h4>
                    <p class="text-sm">Rơ le nhiệt chất lượng cao luôn có phiến lưỡng kim phụ để bù trừ nhiệt độ bên ngoài tủ điện (từ -20°C đến +60°C). Cơ cấu thanh trượt so lệch (differential mechanism) giúp phát hiện mất 1 pha: khi 1 pha mất dòng, thanh của pha đó không cong trong khi 2 pha còn lại cong mạnh do gánh dòng cao, cơ cấu so lệch sẽ tác động kích ngắt nhanh hơn bình thường rất nhiều.</p>
                </div>
            `,
            parameters: [
                { name: "Dải dòng chỉnh định (Setting current)", value: "Có núm xoay chỉnh: 0.1-0.16A, 1-1.6A, 4-6A, 9-13A, 23-32A, 60-80A..." },
                { name: "Cấp tác động (Trip Class)", value: "Class 10A, Class 10 (ngắt trong 10s tại 7.2 lần In), Class 20 (cho tải nặng)" },
                { name: "Tiếp điểm phụ đi kèm", value: "1NC (chân 95-96) + 1NO (chân 97-98)" },
                { name: "Phương thức đấu nối", value: "Cắm trực tiếp chân đuôi vào ngõ ra 2/T1, 4/T2, 6/T3 của Contactor hoặc lắp trên đế rời" }
            ],
            applications: [
                "Bảo vệ quá tải cho tất cả các loại động cơ điện không đồng bộ 3 pha và 1 pha.",
                "Tủ bơm nước sinh hoạt, bơm cứu hỏa, quạt hút khói công nghiệp.",
                "Băng chuyền tải hàng hóa, cầu trục nâng hạ hàng hóa trong nhà xưởng."
            ],
            maintenanceTips: [
                "Quy tắc vàng cài đặt dòng: Cài núm xoay của Rơ le nhiệt bằng đúng dòng định mức ghi trên nhãn động cơ (I_cài = I_đm_động cơ), không được chỉnh vặn bừa lên kịch kim sẽ làm mất tác dụng bảo vệ gây cháy động cơ.",
                "Sau khi rơ le nhiệt nhảy Trip, phiến kim loại cần từ 1 - 3 phút để nguội bớt mới bấm được nút Reset màu xanh."
            ]
        },

        {
            id: "relay-intermediate",
            name: "Rơ le trung gian (Intermediate / Control Relay)",
            englishName: "Electromechanical Intermediate Relay",
            letterCode: "KA (hoặc R)",
            category: "switching",
            badge: "Khuyếch đại & Cách ly",
            abbreviations: [
                { term: "KA", meaning: "K: Khí cụ đóng cắt, A: Phụ trợ / Trung gian (Auxiliary)" },
                { term: "DPDT / 4PDT", meaning: "Double Pole / 4 Pole Double Throw (2 cặp hoặc 4 cặp tiếp điểm đảo cực NO/NC chung chân C)" },
                { term: "Coil (13-14)", meaning: "Chân cấp nguồn cuộn hút (loại 8 chân hoặc 14 chân đế cắm tròn/dẹp)" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Cuộn hút KA -->
                <rect x="25" y="45" width="40" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="25" y1="45" x2="65" y2="75" stroke="currentColor" stroke-width="1.5"/>
                <line x1="45" y1="20" x2="45" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="45" y1="75" x2="45" y2="100" stroke="currentColor" stroke-width="2"/>
                <text x="45" y="15" text-anchor="middle" font-size="10" fill="currentColor">13</text>
                <text x="45" y="112" text-anchor="middle" font-size="10" fill="currentColor">14</text>
                <text x="45" y="63" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">KA</text>
                <!-- Tiếp điểm chuyển đổi SPDT/DPDT -->
                <line x1="110" y1="20" x2="110" y2="40" stroke="currentColor" stroke-width="2"/>
                <circle cx="110" cy="40" r="2.5" fill="currentColor"/>
                <line x1="110" y1="40" x2="95" y2="75" stroke="currentColor" stroke-width="2"/>
                <line x1="90" y1="75" x2="90" y2="100" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="90" cy="75" r="2.5" fill="currentColor"/>
                <line x1="130" y1="75" x2="130" y2="100" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="130" cy="75" r="2.5" fill="currentColor"/>
                <text x="110" y="15" text-anchor="middle" font-size="10" fill="currentColor">COM (9)</text>
                <text x="85" y="112" font-size="9" fill="currentColor">NC (1)</text>
                <text x="135" y="112" font-size="9" fill="currentColor">NO (5)</text>
            </svg>`,
            summary: "Khí cụ điện từ dùng để nhân đôi, chia nhánh tín hiệu điều khiển, khuếch đại công suất tín hiệu và cách ly an toàn giữa các cấp điện áp.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Nhiệm vụ trong hệ thống điều khiển:</h4>
                    <p class="text-sm">Rơ le trung gian có kích thước nhỏ gọn, cuộn coil tiêu thụ dòng rất thấp (chỉ vài chục mA). Nó đóng vai trò cầu nối trung gian giữa mạch xử lý logic (PLC, vi điều khiển, cảm biến nhỏ) và các thiết bị chấp hành công suất lớn (cuộn hút Contactor, van điện từ Solenoid).</p>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Cấu tạo:</h4>
                    <ul class="list-disc pl-5 space-y-1 text-sm">
                        <li><strong>Vỏ trong suốt:</strong> Thường làm bằng nhựa Polycarbonate nhìn rõ cơ cấu cơ khí và đèn LED tích hợp hiển thị trạng thái cuộn coil.</li>
                        <li><strong>Chân cắm:</strong> Tiêu chuẩn 8 chân (2 cặp tiếp điểm chuyển đổi DPDT) hoặc 14 chân (4 cặp tiếp điểm 4PDT), cắm vào đế gắn thanh ray tủ điện (Din-rail socket).</li>
                        <li><strong>Nút Test cơ (Manual Test button):</strong> Cho phép dùng tay ấn thử tiếp điểm để test mạch dây dẫn mà không cần cấp điện cuộn hút.</li>
                    </ul>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">3. Khả năng cách ly điện áp:</h4>
                    <p class="text-sm">Ví dụ: Đầu ra PLC xuất tín hiệu 24VDC cấp cho cuộn coil KA. Các tiếp điểm của KA có thể đóng cắt mạch điện 220VAC hoặc 380VAC cho tải mà không lo bị xông ngược điện áp cao làm cháy bo mạch PLC đắt tiền.</p>
                </div>
            `,
            parameters: [
                { name: "Điện áp cuộn hút", value: "12VDC, 24VDC, 110VAC, 220VAC" },
                { name: "Số lượng tiếp điểm", value: "2 Cặp (8 chân - 2NO/2NC) hoặc 4 Cặp (14 chân - 4NO/4NC)" },
                { name: "Dòng tải tiếp điểm", value: "3A, 5A, 10A (250VAC / 30VDC)" },
                { name: "Đèn chỉ thị", value: "LED đỏ (báo có điện coil AC), LED xanh (coil DC)" }
            ],
            applications: [
                "Nhân rộng số lượng tiếp điểm thường mở, thường đóng khi một thiết bị thiếu tiếp điểm.",
                "Mạch cách ly bảo vệ ngõ ra vi điều khiển, Arduino, bo mạch PLC.",
                "Mạch liên động báo động, liên khóa an toàn trong dây chuyền đóng gói."
            ],
            maintenanceTips: [
                "Khi cuộn coil DC có gắn Đi-ốt chống ngược (Flyback Diode) dập xung ngược, bắt buộc phải đấu đúng cực tính dương (+) vào chân 14 và âm (-) vào chân 13, đấu ngược sẽ gây chập nổ nguồn 24VDC ngay lập tức.",
                "Rơ le trung gian dùng lâu năm tiếp điểm có thể bị mòn rỗ, đo thông mạch bằng chuông VOM khi test cơ."
            ]
        },

        {
            id: "timer-relay",
            name: "Rơ le thời gian (Timer Relay)",
            englishName: "Time Delay Relay (Timer)",
            letterCode: "KT (hoặc T)",
            category: "automation",
            badge: "Định thời gian",
            abbreviations: [
                { term: "KT", meaning: "K: Khí cụ điều khiển, T: Time (Thời gian)" },
                { term: "On-Delay", meaning: "Trễ khi có điện: Cấp điện cuộn hút -> Đếm hết thời gian T -> Tiếp điểm mới đổi trạng thái" },
                { term: "Off-Delay", meaning: "Trễ khi mất điện: Cấp điện tiếp điểm đổi ngay -> Ngắt điện -> Đếm hết thời gian T -> Tiếp điểm mới về vị trí cũ" },
                { term: "Flicker / Twin", meaning: "Timer luân phiên lặp lại chu kỳ On-Off tuần hoàn" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Cuộn Timer On-Delay -->
                <rect x="20" y="45" width="40" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="20" y1="45" x2="35" y2="45" stroke="currentColor" stroke-width="1.5"/>
                <line x1="20" y1="75" x2="35" y2="75" stroke="currentColor" stroke-width="1.5"/>
                <line x1="35" y1="45" x2="35" y2="75" stroke="currentColor" stroke-width="1.5"/>
                <line x1="40" y1="20" x2="40" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="40" y1="75" x2="40" y2="100" stroke="currentColor" stroke-width="2"/>
                <text x="40" y="63" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">KT</text>
                <!-- Tiếp điểm thường mở đóng chậm (On-Delay NO) -->
                <line x1="110" y1="20" x2="110" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="110" y1="45" x2="128" y2="68" stroke="currentColor" stroke-width="2"/>
                <line x1="110" y1="70" x2="110" y2="100" stroke="currentColor" stroke-width="2"/>
                <circle cx="110" cy="45" r="2.5" fill="currentColor"/>
                <circle cx="110" cy="70" r="2.5" fill="currentColor"/>
                <!-- Ký hiệu chiếc dù / cánh cung On-delay -->
                <path d="M 112 55 Q 118 60 115 67" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="130" y="55" font-size="9" fill="currentColor">NO đóng chậm</text>
            </svg>`,
            summary: "Khí cụ tạo trễ thời gian đóng hoặc mở của hệ thống tiếp điểm sau khi nhận được tín hiệu điều khiển kích hoạt.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Hai chế độ làm việc cốt lõi cần phân biệt:</h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-800 p-2.5 rounded border border-slate-200 dark:border-slate-700">
                        <div>
                            <span class="font-bold text-amber-600 dark:text-amber-400">ON-DELAY (Trễ đóng):</span>
                            <p class="mt-1">Khi cấp nguồn cho cuộn coil KT, rơ le bắt đầu đếm giờ (t=0 -> T_cài). Trong lúc đếm, các tiếp điểm giữ nguyên. Khi đếm đủ thời gian T, tiếp điểm NO đóng lại và NC mở ra. Duy trì đến khi nào mất nguồn cuộn coil thì tiếp điểm lập tức hoàn nguyên ngay.</p>
                        </div>
                        <div>
                            <span class="font-bold text-emerald-600 dark:text-emerald-400">OFF-DELAY (Trễ ngắt):</span>
                            <p class="mt-1">Khi cấp nguồn cho cuộn coil, tiếp điểm tác động đổi trạng thái NGAY LẬP TỨC. Khi ngắt nguồn cuộn coil, bộ định thời mới bắt đầu đếm ngược. Đếm hết thời gian T thì tiếp điểm mới trở lại trạng thái ban đầu.</p>
                        </div>
                    </div>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Các loại Timer thực tế:</h4>
                    <p class="text-sm">Rơ le thời gian điện tử dạng núm vặn analog (dòng Omron H3CR, Selec...), hiển thị số màn hình LED (Digital Timer), hoặc rơ le thời gian 24 giờ cài đặt lịch biểu theo ngày (Timer 24h cơ hoặc số cho chiếu sáng đô thị).</p>
                </div>
            `,
            parameters: [
                { name: "Dải thời gian cài đặt", value: "0.1 giây đến 300 giờ (chọn theo nấc Sec, Min, Hour)" },
                { name: "Điện áp hoạt động", value: "Nguồn vạn năng (Universal) 24-240VAC/DC hoặc 220VAC" },
                { name: "Độ chính xác lặp lại", value: "±0.3% giá trị lớn nhất của thang đo" },
                { name: "Tiếp điểm ngõ ra", value: "Tiếp điểm tức thời (Inst.) và tiếp điểm có trễ thời gian (Delay DPDT 5A)" }
            ],
            applications: [
                "Mạch khởi động động cơ Sao - Tam giác: Chuyển từ chạy Sao sang Tam giác sau 3 - 7 giây.",
                "Hệ thống bơm nước tăng áp, bơm luân phiên 2 bơm (chạy 4 tiếng bơm 1 rồi đổi sang bơm 2).",
                "Mạch điều khiển đèn giao thông, hệ thống tưới cây tự động hẹn giờ.",
                "Mạch trễ đóng nguồn máy phát điện ATS (đợi điện áp máy phát ổn định 5s mới đóng tải)."
            ],
            maintenanceTips: [
                "Cần chọn đúng chân cấp nguồn: Ví dụ Omron H3CR-A8 chân cấp nguồn là chân 2 và chân 7; các chân tiếp điểm chuyển đổi là (1-4 NC, 1-3 NO) và (8-5 NC, 8-6 NO).",
                "Khi lắp vào tủ rung lắc nhiều (gần máy dập), chân cắm timer có thể bị lỏng, nên dùng kẹp gài khóa chốt rơ le."
            ]
        },

        {
            id: "push-button",
            name: "Nút nhấn điều khiển (Push Button)",
            englishName: "Control Pushbutton & Selector Switch",
            letterCode: "SB (hoặc PB)",
            category: "switching",
            badge: "Giao diện thao tác",
            abbreviations: [
                { term: "SB", meaning: "S: Khí cụ chuyển mạch, B: Nút bấm (Button)" },
                { term: "Start (NO)", meaning: "Nút nhấn mở máy màu Xanh lá (tiếp điểm 13-14 hoặc 3-4)" },
                { term: "Stop (NC)", meaning: "Nút nhấn dừng máy màu Đỏ (tiếp điểm 11-12 hoặc 1-2)" },
                { term: "E-Stop (NC)", meaning: "Nút dừng khẩn cấp đầu nấm đỏ (Emergency Stop Mushroom), nhấn vào khóa chốt, xoay để mở" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Nút Start NO -->
                <line x1="40" y1="20" x2="40" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="40" y1="75" x2="40" y2="100" stroke="currentColor" stroke-width="2"/>
                <circle cx="40" cy="45" r="2.5" fill="currentColor"/>
                <circle cx="40" cy="75" r="2.5" fill="currentColor"/>
                <line x1="25" y1="45" x2="25" y2="75" stroke="currentColor" stroke-width="2"/>
                <line x1="12" y1="60" x2="25" y2="60" stroke="currentColor" stroke-width="1.5"/>
                <text x="40" y="15" text-anchor="middle" font-size="9" fill="currentColor">3</text>
                <text x="40" y="112" text-anchor="middle" font-size="9" fill="currentColor">4</text>
                <text x="15" y="40" font-size="9" font-weight="bold" fill="currentColor">START</text>
                <!-- Nút Stop NC -->
                <line x1="120" y1="20" x2="120" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="120" y1="75" x2="120" y2="100" stroke="currentColor" stroke-width="2"/>
                <circle cx="120" cy="45" r="2.5" fill="currentColor"/>
                <circle cx="120" cy="75" r="2.5" fill="currentColor"/>
                <line x1="120" y1="52" x2="135" y2="52" stroke="currentColor" stroke-width="2"/>
                <line x1="135" y1="38" x2="135" y2="68" stroke="currentColor" stroke-width="2"/>
                <line x1="135" y1="52" x2="148" y2="52" stroke="currentColor" stroke-width="1.5"/>
                <text x="120" y="15" text-anchor="middle" font-size="9" fill="currentColor">1</text>
                <text x="120" y="112" text-anchor="middle" font-size="9" fill="currentColor">2</text>
                <text x="100" y="40" font-size="9" font-weight="bold" fill="currentColor">STOP</text>
            </svg>`,
            summary: "Khí cụ đóng cắt điều khiển bằng tay dùng để phát tín hiệu đóng/ngắt, thay đổi chế độ làm việc cho mạch điện.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Quy định màu sắc chuẩn quốc tế (IEC 60204-1):</h4>
                    <ul class="list-disc pl-5 space-y-1 text-sm">
                        <li><strong>Màu Đỏ (Red):</strong> Dừng khẩn cấp, dừng hệ thống (Stop), ngắt điện. Luôn sử dụng tiếp điểm thường đóng (NC).</li>
                        <li><strong>Màu Xanh lá cây (Green):</strong> Khởi động máy, mở máy (Start), cấp điện. Sử dụng tiếp điểm thường mở (NO).</li>
                        <li><strong>Màu Vàng (Yellow):</strong> Can thiệp bất thường, hủy bỏ cảnh báo.</li>
                        <li><strong>Màu Xanh dương / Trắng / Đen:</strong> Chức năng phụ trợ, Reset lỗi hoặc chuyển chế độ Manual/Auto.</li>
                    </ul>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Nút dừng khẩn cấp (Emergency Stop Pushbutton):</h4>
                    <p class="text-sm">Được thiết kế nấm to màu đỏ trên nền vàng, cơ cấu tự khóa cơ học (latching). Khi có sự cố đe dọa con người hoặc thiết bị, người vận hành chỉ cần đập mạnh tay vào nấm. Tiếp điểm NC lập tức ngắt toàn bộ mạch điều khiển và tự giữ khóa ở vị trí ngắt. Muốn khởi động lại, bắt buộc phải xoay nấm theo chiều kim đồng hồ hoặc kéo khóa để nhả cơ cấu.</p>
                </div>
            `,
            parameters: [
                { name: "Đường kính khoét lỗ lắp tủ (Cut-out)", value: "Phi 22mm (tiêu chuẩn phổ biến nhất) hoặc Phi 25mm, Phi 30mm" },
                { name: "Điện áp / Dòng điện tiếp điểm", value: "240VAC - 3A đến 5A" },
                { name: "Cấp độ bảo vệ chống nước/bụi", value: "IP65, IP66 (mặt ngoài tủ điện công nghiệp)" },
                { name: "Module tiếp điểm", value: "Có thể ghép thêm nhiều block tiếp điểm NO hoặc NC phía sau đuôi nút" }
            ],
            applications: [
                "Lắp trên mặt cánh cửa tủ điện công nghiệp để công nhân vận hành bật/tắt máy móc.",
                "Hộp nút bấm điều khiển tay cầm cầu trục, palang nâng hàng (Lên - Xuống - Đông - Tây - Nam - Bắc).",
                "Trạm dừng khẩn cấp dọc theo thân các dây chuyền băng tải vận chuyển dài."
            ],
            maintenanceTips: [
                "Nguyên tắc an toàn bắt buộc: Mạch dừng luôn dùng tiếp điểm thường đóng NC mắc nối tiếp. Nếu đứt dây điều khiển nút Stop, mạch sẽ tự hở và dừng máy an toàn (Fail-Safe), tuyệt đối không dùng tiếp điểm NO để dừng máy!"
            ]
        },

        {
            id: "fuse",
            name: "Cầu chì (Fuse)",
            englishName: "Low Voltage Electrical Fuse",
            letterCode: "FU (hoặc F)",
            category: "protection",
            badge: "Bảo vệ ngắn mạch",
            abbreviations: [
                { term: "FU", meaning: "F: Thiết bị bảo vệ, U: Dây chảy chì (Fuse Unit)" },
                { term: "gG / gL", meaning: "Cầu chì đa dụng bảo vệ cả quá tải nhẹ và ngắn mạch cho đường dây hạ thế" },
                { term: "aM", meaning: "Cầu chì chuyên dụng bảo vệ ngắn mạch động cơ (chịu được dòng khởi động đỉnh cao mà không đứt)" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Cầu chì tiêu chuẩn IEC -->
                <line x1="80" y1="15" x2="80" y2="35" stroke="currentColor" stroke-width="2"/>
                <rect x="65" y="35" width="30" height="50" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="80" y1="35" x2="80" y2="85" stroke="currentColor" stroke-width="1.5"/>
                <line x1="80" y1="85" x2="80" y2="105" stroke="currentColor" stroke-width="2"/>
                <text x="110" y="65" font-size="12" font-weight="bold" fill="currentColor">FU</text>
            </svg>`,
            summary: "Khí cụ bảo vệ mạch điện đơn giản và kinh tế nhất, tự đứt dây chảy để cô lập đoạn mạch bị chập ngắn mạch.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Cấu tạo & Nguyên lý nhiệt nung chảy:</h4>
                    <p class="text-sm">Bộ phận chính của cầu chì là dây chảy hoặc lá chảy làm bằng chì, kẽm, đồng hoặc bạc bọc trong vỏ gốm sứ cách điện chứa đầy cát thạch anh (SiO2). Khi dòng ngắn mạch chạy qua, định luật Jun-Lenxơ phát huy (Q = I²Rt): nhiệt lượng cực lớn trong thời gian siêu ngắn làm dây chảy bốc hơi ngay lập tức. Cát thạch anh lập tức dập tắt tia hồ quang và làm nguội ion kim loại.</p>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Ưu điểm cắt ngắn mạch vượt trội:</h4>
                    <p class="text-sm">Cầu chì loại HRC (High Rupturing Capacity) có khả năng cắt dòng ngắn mạch cực khủng lên tới 100kA - 120kA, vượt trội hơn rất nhiều so với MCB dân dụng. Tốc độ cắt cực nhanh ở dòng đỉnh giúp bảo vệ an toàn cho các linh kiện bán dẫn công suất nhạy cảm (Thyristor, IGBT trong Biến tần).</p>
                </div>
            `,
            parameters: [
                { name: "Dòng định mức (In)", value: "2A, 4A, 6A, 10A, 16A, 25A, 63A, 100A, 200A đến 1000A" },
                { name: "Hình dạng phổ biến", value: "Cầu chì ống thủy tinh (mạch điều khiển), Cầu chì ống trụ 10x38mm, Cầu chì dao HRC gG" },
                { name: "Khả năng cắt ngắn mạch", value: "Lên tới 100kA / 120kA tại điện áp 500VAC" }
            ],
            applications: [
                "Bảo vệ bảo vệ biến áp điều khiển và đường dây tín hiệu trong tủ điện (cầu chì tép 10x38mm 2A-6A).",
                "Cầu chì dao HRC bảo vệ đầu nguồn các phụ tải lớn hoặc bảo vệ dàn tụ bù công nghiệp.",
                "Cầu chì tác động cực nhanh (Ultra Fast Fuse) bảo vệ Biến tần và Khởi động mềm."
            ],
            maintenanceTips: [
                "Quy tắc tuyệt đối: Không bao giờ được dùng dây đồng hoặc dây thép buộc quấn thay thế cho cầu chì đã cháy! Điều này sẽ làm mất toàn bộ chức năng bảo vệ và gây cháy nổ tủ điện khi xảy ra sự cố chập mạch tiếp theo."
            ]
        },

        {
            id: "phase-failure-relay",
            name: "Rơ le bảo vệ pha & điện áp (Phase Failure & Voltage Relay)",
            englishName: "Phase Failure & Voltage Monitoring Relay",
            letterCode: "KVP (hoặc MPR)",
            category: "protection",
            badge: "Bảo vệ lưới điện",
            abbreviations: [
                { term: "MPR", meaning: "Motor Protection Relay / Multifunction Phase Relay" },
                { term: "Phase Loss", meaning: "Mất 1 trong 3 pha (nguyên nhân hàng đầu làm cháy cuộn dây động cơ)" },
                { term: "Phase Reverse", meaning: "Đảo thứ tự pha (làm động cơ quay ngược chiều thiết kế cực kỳ nguy hiểm)" },
                { term: "Over / Under Voltage", meaning: "Quá áp (U > 245V) hoặc Sụt áp sâu (U < 185V)" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Hộp rơ le bảo vệ điện áp -->
                <rect x="25" y="25" width="60" height="70" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="55" y="45" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">KVP</text>
                <text x="55" y="60" text-anchor="middle" font-size="8" fill="currentColor">U &lt; / U &gt;</text>
                <text x="55" y="73" text-anchor="middle" font-size="8" fill="currentColor">Mất / Đảo pha</text>
                <!-- Tiếp điểm ngõ ra -->
                <line x1="120" y1="20" x2="120" y2="45" stroke="currentColor" stroke-width="2"/>
                <circle cx="120" cy="45" r="2.5" fill="currentColor"/>
                <line x1="120" y1="45" x2="135" y2="70" stroke="currentColor" stroke-width="2"/>
                <line x1="120" y1="70" x2="120" y2="100" stroke="currentColor" stroke-width="2"/>
                <circle cx="120" cy="70" r="2.5" fill="currentColor"/>
                <text x="135" y="35" font-size="9" fill="currentColor">11 (COM)</text>
                <text x="135" y="95" font-size="9" fill="currentColor">14 (NO)</text>
            </svg>`,
            summary: "Khí cụ giám sát liên tục chất lượng điện áp 3 pha: mất pha, đảo pha, lệch pha, quá áp và thấp áp để khóa an toàn mạch điều khiển.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Tác hại chết người của sự cố mất pha:</h4>
                    <p class="text-sm">Khi động cơ 3 pha đang chạy mà bị mất 1 pha (do đứt dây trên cột điện hoặc nổ 1 cầu chì), từ trường quay biến thành từ trường đập mạch. Động cơ sẽ phát ra tiếng gầm gừ rất to, tốc độ giảm nhanh, dòng điện ở 2 pha còn lại tăng vọt lên 1.7 - 2.5 lần. Nếu không cắt điện trong vòng 5-10 giây, cuộn dây động cơ sẽ nóng chảy cách điện và bốc khói cháy hoàn toàn!</p>
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Sự cố đảo thứ tự pha (Phase Sequence):</h4>
                    <p class="text-sm">Khi điện lực sửa chữa lưới điện ngoài đường và vô tình đấu nhầm thứ tự pha L1-L2-L3, toàn bộ động cơ 3 pha trong nhà xưởng sẽ quay ngược chiều! Điều này gây thảm họa với máy nén lạnh, máy nén khí trục vít (vỡ trục vít), thang máy hoặc bơm dầu thủy lực.</p>
                </div>
            `,
            parameters: [
                { name: "Điện áp ngõ vào giám sát", value: "3 pha 3 dây hoặc 3 pha 4 dây 380VAC / 415VAC" },
                { name: "Cài đặt dải thấp áp (Under Voltage)", value: "Chỉnh từ -2% đến -20% Uđm (thường cài ngắt tại 340V)" },
                { name: "Cài đặt dải quá áp (Over Voltage)", value: "Chỉnh từ +2% đến +20% Uđm (thường cài ngắt tại 420V)" },
                { name: "Thời gian trễ tác động", value: "Chỉnh được từ 0.1s đến 10s (chống nhảy giả khi điện áp dao động thoáng qua)" }
            ],
            applications: [
                "Bảo vệ đầu vào tủ điện cho các máy đắt tiền: Thang máy chở khách, máy phay tiện CNC, hệ thống điều hòa Chiller trung tâm.",
                "Tủ điện máy nén khí công nghiệp, tủ bơm nước cứu hỏa cao ốc.",
                "Hệ thống giám sát điện áp tự động cho trạm biến áp và tủ phân phối tổng."
            ],
            maintenanceTips: [
                "Khi lắp mới rơ le bảo vệ pha mà đèn đỏ báo lỗi nhấp nháy không chịu đóng tiếp điểm dù điện áp bình thường: 90% là do ngược thứ tự pha. Hãy hoán đổi vị trí của 2 trong 3 dây pha (ví dụ đổi L1 cho L2) là rơ le sẽ hoạt động chuẩn ngay."
            ]
        },

        {
            id: "current-transformer",
            name: "Biến dòng đo lường (Current Transformer - CT)",
            englishName: "Instrument Current Transformer (CT)",
            letterCode: "CT (hoặc TI)",
            category: "measurement",
            badge: "Đo lường an toàn",
            abbreviations: [
                { term: "CT", meaning: "Current Transformer (Máy biến áp biến đổi dòng điện)" },
                { term: "5A / 1A", meaning: "Dòng điện thứ cấp tiêu chuẩn đưa vào đồng hồ Ampe kế hoặc đồng hồ đa năng" },
                { term: "Class 0.5 / 1.0", meaning: "Cấp độ chính xác của phép đo (Sai số 0.5% hoặc 1.0%)" },
                { term: "k - l (K - L)", meaning: "Đầu vào sơ cấp P1 - P2 và đầu ra thứ cấp S1 - S2" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Dây dẫn sơ cấp xuyên qua lỗ -->
                <line x1="20" y1="60" x2="140" y2="60" stroke="currentColor" stroke-width="4"/>
                <polygon points="140,56 148,60 140,64" fill="currentColor"/>
                <text x="35" y="50" font-size="9" fill="currentColor">P1 (K)</text>
                <text x="125" y="50" font-size="9" fill="currentColor">P2 (L)</text>
                <!-- Vòng xuyến thứ cấp CT -->
                <circle cx="80" cy="60" r="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4,2"/>
                <!-- Đầu ra thứ cấp s1 s2 -->
                <line x1="72" y1="84" x2="72" y2="105" stroke="currentColor" stroke-width="2"/>
                <line x1="88" y1="84" x2="88" y2="105" stroke="currentColor" stroke-width="2"/>
                <circle cx="72" cy="105" r="2" fill="currentColor"/>
                <circle cx="88" cy="105" r="2" fill="currentColor"/>
                <text x="60" y="112" font-size="8" fill="currentColor">S1(k)</text>
                <text x="95" y="112" font-size="8" fill="currentColor">S2(l)</text>
                <text x="80" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">CT</text>
            </svg>`,
            summary: "Khí cụ biến đổi dòng điện xoay chiều trị số lớn (hàng trăm đến hàng ngàn Ampe) thành dòng điện nhỏ chuẩn 5A để an toàn đo lường.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Nguyên lý cảm ứng điện từ:</h4>
                    <p class="text-sm">Hoạt động theo nguyên lý biến áp (I1 * W1 = I2 * W2). Dây cáp điện lực hoặc thanh cái đồng chạy xuyên qua tâm vòng xuyến đóng vai trò là cuộn sơ cấp 1 vòng (W1 = 1). Cuộn thứ cấp gồm nhiều vòng dây mảnh quấn quanh lõi thép kỹ thuật điện khép kín để tạo ra dòng thứ cấp chuẩn hóa I2 = 5A hoặc 1A.</p>
                    <h4 class="font-bold text-red-600 dark:text-red-400">2. CẢNH BÁO AN TOÀN ĐẶC BIỆT NGUY HIỂM:</h4>
                    <p class="text-sm font-semibold">TUYỆT ĐỐI KHÔNG ĐƯỢC ĐỂ HỞ MẠCH THỨ CẤP CỦA BIẾN DÒNG (CT) KHI CÓ DÒNG ĐIỆN CHẠY Ở SƠ CẤP!</p>
                    <p class="text-sm">Khi thứ cấp hở mạch (I2 = 0), từ thông khử của thứ cấp biến mất, toàn bộ dòng sơ cấp lớn sẽ biến thành dòng từ hóa kích thích lõi thép đến mức bão hòa cực độ. Điện áp cảm ứng đặt lên 2 đầu thứ cấp hở mạch có thể vọt lên hàng ngàn Volt (kV), phóng điện giật chết người kiểm tra và nổ phá hủy biến dòng!</p>
                </div>
            `,
            parameters: [
                { name: "Tỉ số biến dòng định mức", value: "50/5A, 100/5A, 200/5A, 400/5A, 600/5A, 1000/5A, 2500/5A" },
                { name: "Dung lượng định mức (Burden)", value: "2.5VA, 5VA, 10VA, 15VA (công suất tải cho phép của dây và đồng hồ)" },
                { name: "Cấp chính xác (Accuracy Class)", value: "Class 0.5 (cho đo đếm điện năng tính tiền), Class 1.0 (cho đồng hồ kim chỉ thị tủ điện), 5P10 / 10P10 (cho bảo vệ Rơ le)" }
            ],
            applications: [
                "Lắp cùng với đồng hồ Ampe kế kim hoặc số để giám sát dòng điện tải của các pha.",
                "Cung cấp tín hiệu dòng cho Công tơ điện tử đa năng (đo kWh, kVA, kW, cosφ, sóng hài).",
                "Cung cấp tín hiệu đo dòng cho Bộ điều khiển tụ bù tự động tính toán hệ số công suất đóng/ngắt các cấp tụ."
            ],
            maintenanceTips: [
                "Luôn phải nối đất an toàn 1 đầu cực thứ cấp (S2 / l) của biến dòng để phòng ngừa trường hợp đánh thủng cách điện giữa sơ cấp và thứ cấp.",
                "Nếu muốn tháo đồng hồ Ampe ra kiểm tra, bắt buộc phải dùng cầu dao nối tắt (Shorting block) làm ngắn mạch 2 đầu S1-S2 trước khi tháo."
            ]
        },

        {
            id: "residual-current-breaker",
            name: "Aptomat chống rò & chống giật (RCCB, RCBO, ELCB)",
            englishName: "Residual Current Device (RCD / RCCB / RCBO)",
            letterCode: "QFR (hoặc RCD)",
            category: "protection",
            badge: "Bảo vệ sinh mạng",
            abbreviations: [
                { term: "RCCB", meaning: "Residual Current Circuit Breaker (Chỉ chống dòng rò điện, KHÔNG có bảo vệ quá tải)" },
                { term: "RCBO", meaning: "Residual Current Breaker with Overcurrent (Bảo vệ tích hợp toàn diện 3 trong 1: Chống rò + Quá tải + Ngắn mạch)" },
                { term: "ELCB", meaning: "Earth Leakage Circuit Breaker (Tên gọi thế hệ cũ của aptomat chống dòng rò đất)" },
                { term: "IΔn", meaning: "Dòng rò định mức tác động (30mA bảo vệ sinh mạng con người, 100mA/300mA chống cháy nổ)" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Vòng xuyến vi sai ZCT -->
                <ellipse cx="80" cy="55" rx="30" ry="16" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="68" y1="20" x2="68" y2="95" stroke="currentColor" stroke-width="2"/>
                <line x1="92" y1="20" x2="92" y2="95" stroke="currentColor" stroke-width="2"/>
                <!-- Cuộn cảm nhận dòng rò -->
                <path d="M 80 71 Q 80 85 95 85" fill="none" stroke="currentColor" stroke-width="1.5"/>
                <!-- Khối ngắt mở tiếp điểm -->
                <rect x="95" y="78" width="16" height="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
                <text x="103" y="88" text-anchor="middle" font-size="8" fill="currentColor">T</text>
                <text x="120" y="45" font-size="10" font-weight="bold" fill="currentColor">RCBO</text>
                <text x="115" y="60" font-size="8" fill="currentColor">IΔn: 30mA</text>
            </svg>`,
            summary: "Khí cụ bảo vệ an toàn tính mạng con người chống điện giật do tiếp xúc gián tiếp/trực tiếp và phòng ngừa hỏa hoạn do rò rỉ điện.",
            theory: `
                <div class="space-y-4">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Lý thuyết chi tiết từng loại (RCB/RCCB – ELCB – RCBO):</h4>
                    <div class="space-y-3 text-sm">
                        <div class="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
                            <p class="font-extrabold text-amber-800 dark:text-amber-300 mb-1">A. RCB / RCCB (Residual Current Circuit Breaker — Aptomat chống dòng rò thuần)</p>
                            <ul class="list-disc pl-5 space-y-1">
                                <li><strong>Chức năng:</strong> <strong>CHỈ</strong> bảo vệ chống dòng rò (chống giật & chống cháy do rò điện), <strong>KHÔNG</strong> có chức năng bảo vệ quá tải hay ngắn mạch.</li>
                                <li><strong>Cấu tạo:</strong> Gồm biến dòng vi sai thứ tự không (ZCT), mạch điện tử so sánh, cuộn dây nhả cơ khí, tiếp điểm đóng cắt và nút kiểm tra (Test <strong>T</strong>).</li>
                                <li><strong>Nguyên tắc lắp đặt BẮT BUỘC:</strong> Phải luôn mắc nối tiếp phía sau một <strong>MCB hoặc MCCB</strong> có dòng định mức ≤ dòng định mức của RCCB để bảo vệ quá tải/ngắn mạch cho bản thân RCCB và đường dây.</li>
                                <li><strong>Thông số phổ biến:</strong> 2P hoặc 4P; Dòng chịu tải I<sub>n</sub> = 25A, 40A, 63A, 80A, 100A; Độ nhạy I<sub>Δn</sub> = 30mA (chống giật), 100mA / 300mA (chống hỏa hoạn).</li>
                            </ul>
                        </div>

                        <div class="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                            <p class="font-extrabold text-emerald-700 dark:text-emerald-300 mb-1">B. RCBO (Residual Current Breaker with Overcurrent — Bảo vệ 3 trong 1)</p>
                            <ul class="list-disc pl-5 space-y-1">
                                <li><strong>Chức năng:</strong> Tích hợp hoàn chỉnh <strong>3 chức năng trong 1 thiết bị</strong>: Chống dòng rò (ZCT) + Chống quá tải (Lưỡng kim nhiệt) + Chống ngắn mạch (Cuộn từ).</li>
                                <li><strong>Ưu điểm vượt trội:</strong> Có thể lắp độc lập trực tiếp cho từng lộ nhánh (ổ cắm, bình nóng lạnh, máy bơm, điều hòa) mà <strong>không cần lắp thêm MCB nối tiếp</strong>, tiết kiệm không gian tủ điện và giúp cô lập sự cố từng nhánh riêng biệt (khi 1 lộ rò điện không làm mất điện cả tầng).</li>
                                <li><strong>Thông số phổ biến:</strong> 1P+N, 2P, 4P; Dòng định mức I<sub>n</sub> = 6A – 63A; Khả năng cắt ngắn mạch I<sub>cn</sub> = 4.5kA, 6kA, 10kA; Độ nhạy I<sub>Δn</sub> = 10mA / 30mA / 100mA / 300mA.</li>
                            </ul>
                        </div>

                        <div class="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
                            <p class="font-extrabold text-blue-700 dark:text-blue-300 mb-1">C. ELCB (Earth Leakage Circuit Breaker)</p>
                            <ul class="list-disc pl-5 space-y-1">
                                <li><strong>Thế hệ cũ (Voltage-operated):</strong> Phát hiện điện áp rò xuất hiện trên dây nối đất vỏ thiết bị (hiện nay ít dùng vì phụ thuộc vào dây tiếp địa).</li>
                                <li><strong>Thực tế công nghiệp hiện nay:</strong> Tên gọi ELCB thường được các hãng (như Mitsubishi, LS, Schneider...) dùng cho dòng <strong>MCCB khối đúc 3P/4P tích hợp khối chống rò</strong> (dòng lớn 30A – 800A), vừa chống quá tải, ngắn mạch, vừa chống rò đất (30mA / 100mA / 300mA / 500mA).</li>
                            </ul>
                        </div>
                    </div>

                    <h4 class="font-bold text-blue-600 dark:text-blue-400">2. Nguyên lý dòng điện vi sai (ZCT) & Phân loại theo dạng sóng:</h4>
                    <p class="text-sm">Dây pha (L) và dây trung tính (N) đi cùng qua lõi biến dòng thứ tự không (ZCT). Bình thường <strong>I<sub>L</sub> + I<sub>N</sub> = 0</strong> nên từ thông triệt tiêu. Khi có dòng rò xuống đất (I<sub>rò</sub>), cân bằng bị phá vỡ (<strong>I<sub>L</sub> + I<sub>N</sub> = I<sub>rò</sub> ≠ 0</strong>), ZCT sinh tín hiệu ngắt mạch siêu tốc trong <strong>&lt; 0.03 giây (30 ms)</strong>.</p>
                    <ul class="list-disc pl-5 space-y-1 text-sm">
                        <li><strong>Type AC:</strong> Chỉ phát hiện dòng rò xoay chiều hình sin thuần túy (tải thuần trở, đèn sợi đốt).</li>
                        <li><strong>Type A:</strong> Phát hiện cả dòng rò xoay chiều AC và dòng rò DC xung một chiều (bắt buộc cho thiết bị Inverter, máy giặt, bếp từ, máy tính).</li>
                        <li><strong>Type F / Type B:</strong> Phát hiện thêm dòng rò tần số cao và dòng rò DC phẳng (dùng cho Biến tần 3 pha, trạm sạc xe điện EV, hệ thống năng lượng mặt trời).</li>
                    </ul>
                </div>
            `,
            parameters: [
                { name: "Dòng rò định mức (Sensitivity)", value: "10mA (dành cho bồn tắm, y tế), 30mA (bảo vệ con người dân dụng), 100mA, 300mA, 500mA (chống cháy nhà xưởng)" },
                { name: "Thời gian ngắt (Trip time)", value: "Siêu tốc ≤ 0.03 giây (30 ms)" },
                { name: "Loại bảo vệ theo dạng sóng", value: "Type AC (chỉ rò AC xoay chiều), Type A (phát hiện cả dòng rò DC xung từ thiết bị điện tử, máy giặt Inverter)" }
            ],
            applications: [
                "Lắp đặt bảo vệ nhánh ổ cắm trong nhà dân, trường học, bệnh viện.",
                "Bảo vệ chống giật cho bình nước nóng năng lượng mặt trời / bình nóng lạnh gián tiếp.",
                "Tủ điện thi công tạm thời trên các công trường xây dựng có nguy cơ đứt dây ẩm ướt."
            ],
            maintenanceTips: [
                "Trên mỗi chiếc RCBO luôn có nút ấn kiểm tra (Test button, thường ký hiệu chữ T). Quy chuẩn an toàn điện yêu cầu người sử dụng phải ấn nút Test này mỗi tháng 1 lần: Nếu ấn mà CB nhảy tức thì là thiết bị hoạt động tốt; nếu ấn mà CB không nhảy thì bộ vi sai đã hỏng, phải thay thế ngay!"
            ]
        },

        {
            id: "limit-switch",
            name: "Công tắc hành trình (Limit Switch)",
            englishName: "Mechanical Limit Switch",
            letterCode: "SQ (hoặc LS)",
            category: "switching",
            badge: "Cảm biến vị trí cơ học",
            abbreviations: [
                { term: "SQ", meaning: "S: Công tắc (Switch), Q: Tác động theo vị trí hành trình (Position Limit)" },
                { term: "LS", meaning: "Limit Switch (Tên tiếng Anh phổ biến)" },
                { term: "Roller Lever", meaning: "Cần gạt con lăn bánh xe chịu lực va quẹt" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Tiếp điểm NC công tắc hành trình -->
                <line x1="50" y1="20" x2="50" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="50" y1="45" x2="65" y2="70" stroke="currentColor" stroke-width="2"/>
                <line x1="50" y1="70" x2="50" y2="100" stroke="currentColor" stroke-width="2"/>
                <circle cx="50" cy="45" r="2.5" fill="currentColor"/>
                <circle cx="50" cy="70" r="2.5" fill="currentColor"/>
                <!-- Con lăn bánh xe -->
                <circle cx="70" cy="62" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
                <text x="30" y="40" font-size="9" fill="currentColor">11-12 (NC)</text>
                <text x="50" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">SQ1</text>
            </svg>`,
            summary: "Khí cụ chuyển đổi chuyển động cơ học của vật thể thành tín hiệu đóng/ngắt mạch điện để giới hạn điểm dừng.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Cấu tạo & Nguyên lý tiếp xúc cưỡng bức:</h4>
                    <p class="text-sm">Gồm một cơ cấu tiếp nhận lực va chạm bên ngoài (dạng đòn bẩy con lăn, lò xo mềm, chốt nhấn piston) kết nối với một cụm tiếp điểm nhảy nhanh (Snap-action contacts) bên trong thân vỏ đúc bằng hợp kim nhôm cứng kín nước. Khi chi tiết máy di chuyển đến vị trí xác định, nó đè lên con lăn làm mở tiếp điểm thường đóng (ngắt điện dừng động cơ) và đóng tiếp điểm thường mở (phát lệnh đảo chiều hoặc chuyển bước chu kỳ tiếp theo).</p>
                </div>
            `,
            parameters: [
                { name: "Cấu trúc tiếp điểm", value: "1NO + 1NC (tiếp điểm đôi cách ly)" },
                { name: "Lực tác động cơ học", value: "Tối thiểu 1.5N đến 8N tùy kiểu cần gạt" },
                { name: "Cấp độ bảo vệ môi trường", value: "IP67 chịu dầu mỡ máy tiện, mạt phoi kim loại và nước phun" }
            ],
            applications: [
                "Giới hạn hành trình nâng hạ trên nóc và đáy của thang máy chở hàng, cầu trục công xưởng.",
                "Cửa cuốn tự động dừng khi chạm đất hoặc khi mở hết cỡ lên trần.",
                "Bàn trượt máy phay, máy bào kim loại tự động đảo chiều di chuyển qua lại."
            ],
            maintenanceTips: [
                "Cần siết chặt ốc định vị góc cần gạt, tránh tình trạng sau thời gian rung lắc cần gạt bị trượt lệch góc làm máy chạy quá đà đâm va vào cơ khí gây hỏng máy."
            ]
        },

        {
            id: "pilot-light",
            name: "Đèn báo pha & Còi báo động (Pilot Light / Buzzer)",
            englishName: "Pilot Light / Indicator & Alarm Buzzer",
            letterCode: "HL (Đèn) / HA (Còi)",
            category: "measurement",
            badge: "Báo trạng thái trực quan",
            abbreviations: [
                { term: "HL", meaning: "H: Thiết bị báo hiệu (Signaling), L: Đèn (Light)" },
                { term: "HA", meaning: "H: Báo hiệu, A: Báo âm thanh (Acoustic / Buzzer)" },
                { term: "R - S - T", meaning: "3 đèn báo 3 pha: Đỏ (L1) - Vàng (L2) - Xanh (L3)" }
            ],
            symbolSvg: `<svg viewBox="0 0 160 120" class="schematic-symbol">
                <!-- Đèn báo HL -->
                <circle cx="50" cy="60" r="18" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="37" y1="47" x2="63" y2="73" stroke="currentColor" stroke-width="2"/>
                <line x1="37" y1="73" x2="63" y2="47" stroke="currentColor" stroke-width="2"/>
                <line x1="50" y1="20" x2="50" y2="42" stroke="currentColor" stroke-width="2"/>
                <line x1="50" y1="78" x2="50" y2="100" stroke="currentColor" stroke-width="2"/>
                <text x="50" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">HL (Đèn)</text>
                <!-- Còi báo HA -->
                <path d="M 115 45 L 130 35 L 130 85 L 115 75 Z" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="105" y1="45" x2="115" y2="45" stroke="currentColor" stroke-width="2"/>
                <line x1="105" y1="75" x2="115" y2="75" stroke="currentColor" stroke-width="2"/>
                <line x1="110" y1="20" x2="110" y2="45" stroke="currentColor" stroke-width="1.5"/>
                <line x1="110" y1="75" x2="110" y2="100" stroke="currentColor" stroke-width="1.5"/>
                <text x="120" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">HA (Còi)</text>
            </svg>`,
            summary: "Khí cụ hiển thị trạng thái hoạt động thực tế của tủ điện (có nguồn, đang chạy, dừng, lỗi quá tải...) bằng ánh sáng LED và âm thanh cảnh báo.",
            theory: `
                <div class="space-y-3">
                    <h4 class="font-bold text-blue-600 dark:text-blue-400">1. Quy ước màu sắc đèn chỉ thị theo IEC:</h4>
                    <ul class="list-disc pl-5 space-y-1 text-sm">
                        <li><strong>Đèn Đỏ (Red Light):</strong> Báo máy ĐANG CHẠY (Run) hoặc Báo có điện nguồn nguy hiểm (quy chuẩn an toàn điện Việt Nam & công nghiệp).</li>
                        <li><strong>Đèn Xanh (Green Light):</strong> Báo máy ĐANG DỪNG (Stop) an toàn hoặc Đang sẵn sàng khởi động (Ready).</li>
                        <li><strong>Đèn Vàng / Cam (Yellow/Amber):</strong> Báo trạng thái LỖI / SỰ CỐ (Trip quá tải rơ le nhiệt, lỗi biến tần, áp suất thấp...).</li>
                        <li><strong>Bộ 3 đèn báo pha mặt tủ (Đỏ - Vàng - Xanh):</strong> Lắp độc lập 3 pha R-S-T để kiểm tra nhanh tủ có bị mất pha lưới điện hay không.</li>
                    </ul>
                </div>
            `,
            parameters: [
                { name: "Điện áp hoạt động", value: "LED siêu sáng 24VDC, 220VAC (50/60Hz)" },
                { name: "Kích thước khoét lỗ tủ", value: "Phi 22mm tiêu chuẩn" },
                { name: "Âm lượng còi hú (Buzzer)", value: "80dB đến 100dB (nghe rõ trong môi trường ồn ào nhà máy)" }
            ],
            applications: [
                "Lắp hàng loạt trên mặt ngoài cửa tủ điện phân phối và tủ điều khiển để nhân viên trực ca quan sát từ xa.",
                "Còi kết hợp đèn chớp xoay báo động sự cố tràn dầu, tràn bể nước hoặc báo cháy."
            ],
            maintenanceTips: [
                "Đèn LED thế hệ mới có tuổi thọ trên 30,000 giờ, tuy nhiên nếu bóng đèn báo pha nào tắt ngóm, phải dùng đồng hồ đo điện áp ngay để phân biệt: cháy bóng đèn hay thực sự bị mất pha lưới điện!"
            ]
        }
    ],

    circuits: [
        {
            id: "circuit-dol",
            name: "Mạch khởi động trực tiếp động cơ 3 pha (DOL Starter)",
            englishName: "Direct-On-Line (DOL) 3-Phase Motor Starter",
            level: "Cơ bản - Bắt buộc phải nắm vững",
            category: "Động lực & Điều khiển",
            bom: [
                { item: "Aptomat 3 pha (MCCB hoặc MCB 3P)", qty: 1, code: "QF1", note: "Bảo vệ ngắn mạch cho mạch động lực" },
                { item: "Aptomat 1 pha (MCB 1P) hoặc Cầu chì", qty: 1, code: "FU / QF2", note: "Bảo vệ cho nhánh mạch điều khiển" },
                { item: "Contactor 3 pha (Khởi động từ)", qty: 1, code: "KM", note: "Cuộn hút 220VAC, kèm 1 tiếp điểm phụ NO (13-14)" },
                { item: "Rơ le nhiệt (Thermal Relay)", qty: 1, code: "FR", note: "Cài dòng đúng theo thông số động cơ" },
                { item: "Nút nhấn mở máy (Start button)", qty: 1, code: "SB2 (ON)", note: "Màu xanh lá, tiếp điểm thường mở NO (3-4)" },
                { item: "Nút nhấn dừng máy (Stop button)", qty: 1, code: "SB1 (OFF)", note: "Màu đỏ, tiếp điểm thường đóng NC (1-2)" },
                { item: "Đèn báo trạng thái", qty: 3, code: "HL1, HL2, HL3", note: "Đỏ (Báo chạy), Xanh (Báo dừng), Vàng (Báo lỗi Trip)" }
            ],
            powerDiagramSvg: `<svg viewBox="0 0 340 380" class="w-full h-auto">
                <!-- Nguồn 3 pha L1, L2, L3, PE -->
                <text x="30" y="25" font-size="11" font-weight="bold" fill="currentColor">L1</text>
                <text x="70" y="25" font-size="11" font-weight="bold" fill="currentColor">L2</text>
                <text x="110" y="25" font-size="11" font-weight="bold" fill="currentColor">L3</text>
                <text x="160" y="25" font-size="11" font-weight="bold" fill="#10b981">PE (Đất)</text>
                <!-- Dây dẫn -->
                <line x1="30" y1="35" x2="30" y2="70" class="sim-wire-p1" stroke="currentColor" stroke-width="2"/>
                <line x1="70" y1="35" x2="70" y2="70" class="sim-wire-p2" stroke="currentColor" stroke-width="2"/>
                <line x1="110" y1="35" x2="110" y2="70" class="sim-wire-p3" stroke="currentColor" stroke-width="2"/>
                <!-- Aptomat QF1 -->
                <rect x="15" y="70" width="110" height="40" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="135" y="95" font-size="11" font-weight="bold" fill="currentColor">QF1 (CB 3P)</text>
                <line x1="30" y1="110" x2="30" y2="150" class="sim-wire-p1" stroke="currentColor" stroke-width="2"/>
                <line x1="70" y1="110" x2="70" y2="150" class="sim-wire-p2" stroke="currentColor" stroke-width="2"/>
                <line x1="110" y1="110" x2="110" y2="150" class="sim-wire-p3" stroke="currentColor" stroke-width="2"/>
                <!-- Tiếp điểm chính KM -->
                <rect x="15" y="150" width="110" height="40" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="135" y="175" font-size="11" font-weight="bold" fill="currentColor">KM (Tiếp điểm chính)</text>
                <line x1="30" y1="190" x2="30" y2="230" class="sim-wire-m1" stroke="currentColor" stroke-width="2"/>
                <line x1="70" y1="190" x2="70" y2="230" class="sim-wire-m2" stroke="currentColor" stroke-width="2"/>
                <line x1="110" y1="190" x2="110" y2="230" class="sim-wire-m3" stroke="currentColor" stroke-width="2"/>
                <!-- Rơ le nhiệt FR -->
                <rect x="15" y="230" width="110" height="40" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="135" y="255" font-size="11" font-weight="bold" fill="currentColor">FR (Phần tử nhiệt)</text>
                <line x1="30" y1="270" x2="50" y2="310" class="sim-wire-m1" stroke="currentColor" stroke-width="2"/>
                <line x1="70" y1="270" x2="70" y2="310" class="sim-wire-m2" stroke="currentColor" stroke-width="2"/>
                <line x1="110" y1="270" x2="90" y2="310" class="sim-wire-m3" stroke="currentColor" stroke-width="2"/>
                <!-- Động cơ 3 pha M -->
                <circle cx="70" cy="335" r="25" fill="none" stroke="currentColor" stroke-width="2.5" id="sim-motor-circle"/>
                <text x="70" y="340" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor" id="sim-motor-text">M 3~</text>
            </svg>`,
            controlDiagramSvg: `<svg viewBox="0 0 380 380" class="w-full h-auto">
                <!-- Dây pha L và dây nguội N -->
                <line x1="20" y1="30" x2="350" y2="30" stroke="currentColor" stroke-width="2"/>
                <text x="355" y="34" font-size="11" font-weight="bold" fill="currentColor">L (220V)</text>
                <line x1="20" y1="350" x2="350" y2="350" stroke="currentColor" stroke-width="2"/>
                <text x="355" y="354" font-size="11" font-weight="bold" fill="currentColor">N (Trung tính)</text>
                <!-- Nhánh 1: Mạch điều khiển cuộn hút -->
                <line x1="60" y1="30" x2="60" y2="60" stroke="currentColor" stroke-width="2"/>
                <!-- Cầu chì FU -->
                <rect x="52" y="60" width="16" height="26" fill="none" stroke="currentColor" stroke-width="1.5"/>
                <text x="75" y="77" font-size="9" fill="currentColor">FU (2A)</text>
                <line x1="60" y1="86" x2="60" y2="115" stroke="currentColor" stroke-width="2"/>
                <!-- Tiếp điểm NC 95-96 của FR -->
                <line x1="60" y1="115" x2="72" y2="135" stroke="currentColor" stroke-width="2" id="sim-fr-nc"/>
                <text x="80" y="128" font-size="9" fill="currentColor">FR (95-96 NC)</text>
                <line x1="60" y1="140" x2="60" y2="165" stroke="currentColor" stroke-width="2"/>
                <!-- Nút Stop SB1 (NC) -->
                <line x1="60" y1="165" x2="72" y2="182" stroke="currentColor" stroke-width="2" id="sim-btn-stop"/>
                <text x="80" y="175" font-size="9" fill="#ef4444" font-weight="bold">SB1 (STOP)</text>
                <line x1="60" y1="188" x2="60" y2="215" stroke="currentColor" stroke-width="2"/>
                <!-- Nút Start SB2 (NO) song song tiếp điểm duy trì KM (13-14) -->
                <line x1="60" y1="215" x2="110" y2="215" stroke="currentColor" stroke-width="1.5"/>
                <!-- Nhánh Start -->
                <line x1="60" y1="215" x2="60" y2="225" stroke="currentColor" stroke-width="2"/>
                <line x1="60" y1="225" x2="72" y2="245" stroke="currentColor" stroke-width="2" id="sim-btn-start"/>
                <line x1="60" y1="252" x2="60" y2="265" stroke="currentColor" stroke-width="2"/>
                <text x="10" y="240" font-size="9" fill="#10b981" font-weight="bold">SB2 (START)</text>
                <!-- Nhánh Duy trì KM (13-14) -->
                <line x1="110" y1="215" x2="110" y2="225" stroke="currentColor" stroke-width="1.5"/>
                <line x1="110" y1="225" x2="122" y2="245" stroke="currentColor" stroke-width="2" id="sim-km-holding"/>
                <line x1="110" y1="252" x2="110" y2="265" stroke="currentColor" stroke-width="1.5"/>
                <text x="125" y="240" font-size="9" fill="currentColor">KM (13-14)</text>
                <line x1="60" y1="265" x2="110" y2="265" stroke="currentColor" stroke-width="1.5"/>
                <!-- Đến Cuộn hút Contactor KM -->
                <line x1="60" y1="265" x2="60" y2="290" stroke="currentColor" stroke-width="2"/>
                <rect x="42" y="290" width="36" height="24" fill="none" stroke="currentColor" stroke-width="2" id="sim-km-coil"/>
                <text x="60" y="306" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">KM</text>
                <line x1="60" y1="314" x2="60" y2="350" stroke="currentColor" stroke-width="2"/>
                <!-- Nhánh Đèn báo chạy HL1 (Đỏ) -->
                <line x1="180" y1="265" x2="180" y2="295" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="180" cy="305" r="10" fill="none" stroke="currentColor" stroke-width="1.5" id="sim-lamp-run"/>
                <text x="180" y="309" text-anchor="middle" font-size="8" fill="currentColor">RUN</text>
                <line x1="180" y1="315" x2="180" y2="350" stroke="currentColor" stroke-width="1.5"/>
                <!-- Nhánh Đèn báo dừng HL2 (Xanh) qua tiếp điểm NC KM (21-22) -->
                <line x1="240" y1="188" x2="240" y2="230" stroke="currentColor" stroke-width="1.5"/>
                <line x1="240" y1="230" x2="252" y2="250" stroke="currentColor" stroke-width="1.5" id="sim-km-nc-lamp"/>
                <text x="255" y="240" font-size="8" fill="currentColor">KM (21-22)</text>
                <line x1="240" y1="255" x2="240" y2="295" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="240" cy="305" r="10" fill="none" stroke="currentColor" stroke-width="1.5" id="sim-lamp-stop"/>
                <text x="240" y="309" text-anchor="middle" font-size="8" fill="currentColor">STOP</text>
                <line x1="240" y1="315" x2="240" y2="350" stroke="currentColor" stroke-width="1.5"/>
                <!-- Nhánh Đèn báo Trip HL3 (Vàng) qua tiếp điểm NO 97-98 của FR -->
                <line x1="310" y1="86" x2="310" y2="230" stroke="currentColor" stroke-width="1.5"/>
                <line x1="310" y1="230" x2="322" y2="250" stroke="currentColor" stroke-width="1.5" id="sim-fr-no"/>
                <text x="280" y="240" font-size="8" fill="currentColor">FR (97-98)</text>
                <line x1="310" y1="255" x2="310" y2="295" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="310" cy="305" r="10" fill="none" stroke="currentColor" stroke-width="1.5" id="sim-lamp-trip"/>
                <text x="310" y="309" text-anchor="middle" font-size="8" fill="currentColor">TRIP</text>
                <line x1="310" y1="315" x2="310" y2="350" stroke="currentColor" stroke-width="1.5"/>
            </svg>`,
            operationSteps: [
                {
                    step: 1,
                    title: "Đóng Aptomat cấp nguồn",
                    desc: "Đóng CB QF1 cấp nguồn 3 pha chờ sẵn trên các cực tiếp điểm chính của Contactor KM. Đóng cầu chì FU cấp nguồn cho mạch điều khiển. Khi này tiếp điểm KM (21-22 NC) đang kín mạch -> Đèn Xanh (STOP) sáng báo động cơ đang ở trạng thái dừng an toàn."
                },
                {
                    step: 2,
                    title: "Bấm nút mở máy SB2 (START)",
                    desc: "Dòng điện chạy từ Pha L -> Cầu chì FU -> Tiếp điểm 95-96 (FR) -> Nút Stop SB1 -> Nút Start SB2 -> Cuộn hút KM -> Dây nguội N tạo thành mạch kín. Cuộn dây KM sinh từ trường: Hút đóng 3 cặp tiếp điểm chính cấp điện cho động cơ M quay. Đồng thời đóng tiếp điểm phụ NO 13-14 (tiếp điểm duy trì). Khi thả tay khỏi nút Start, dòng điện vẫn tiếp tục chạy qua nhánh 13-14 nuôi cuộn coil KM -> Động cơ duy trì hoạt động liên tục. Tiếp điểm 21-22 mở ra làm tắt đèn Xanh (STOP), đèn Đỏ (RUN) sáng rực."
                },
                {
                    step: 3,
                    title: "Bấm nút dừng máy SB1 (STOP)",
                    desc: "Ấn nút SB1 -> Mạch cấp điện cho cuộn hút KM bị ngắt hở hoàn toàn. Lò xo phản hồi trong Contactor lập tức đẩy bung các tiếp điểm: Tiếp điểm chính mở ra cắt điện động cơ M dừng quay; tiếp điểm tự giữ 13-14 mở ra; tiếp điểm 21-22 đóng lại làm tắt đèn Đỏ (RUN) và bật sáng đèn Xanh (STOP)."
                },
                {
                    step: 4,
                    title: "Bảo vệ khi xảy ra quá tải (TRIP)",
                    desc: "Nếu động cơ bị kẹt tải hoặc dòng quá mức, phần tử nhiệt trong rơ le nhiệt FR nóng lên làm bung mở tiếp điểm NC 95-96 -> Ngắt toàn bộ dòng qua cuộn hút KM làm động cơ dừng khẩn cấp. Đồng thời tiếp điểm NO 97-98 đóng lại cấp điện cho đèn Vàng (TRIP) nhấp nháy hoặc còi hú báo sự cố cho kỹ sư vận hành."
                }
            ],
            applicableRange: "Động cơ công suất nhỏ dưới 5.5kW (hoặc dưới 7.5kW nếu mạng lưới điện nhà xưởng có trạm biến áp đủ lớn), vì dòng khởi động trực tiếp vọt lên 5 - 7 lần dòng định mức."
        },

        {
            id: "circuit-reversing",
            name: "Mạch đảo chiều quay động cơ 3 pha có khóa liên động",
            englishName: "Forward / Reverse Motor Control with Interlocking",
            level: "Trung cấp - Rất phổ biến",
            category: "Động lực & Điều khiển",
            bom: [
                { item: "Aptomat 3 pha (MCCB)", qty: 1, code: "QF1", note: "Bảo vệ tổng" },
                { item: "Contactor chạy Thuận", qty: 1, code: "KM1 (Forward)", note: "Kèm 1 NO tự giữ + 1 NC khóa chéo" },
                { item: "Contactor chạy Nghịch", qty: 1, code: "KM2 (Reverse)", note: "Kèm 1 NO tự giữ + 1 NC khóa chéo" },
                { item: "Rơ le nhiệt", qty: 1, code: "FR", note: "Bảo vệ quá tải chung" },
                { item: "Nút bấm Chạy Thuận (Forward)", qty: 1, code: "SB2 (FWD)", note: "Nút nhấn kép (1 NO + 1 NC liên động cơ)" },
                { item: "Nút bấm Chạy Nghịch (Reverse)", qty: 1, code: "SB3 (REV)", note: "Nút nhấn kép (1 NO + 1 NC liên động cơ)" },
                { item: "Nút bấm Dừng máy (Stop)", qty: 1, code: "SB1 (OFF)", note: "Tiếp điểm thường đóng NC" }
            ],
            powerDiagramSvg: `<svg viewBox="0 0 360 380" class="w-full h-auto">
                <!-- 3 Pha -->
                <text x="40" y="25" font-size="11" font-weight="bold" fill="currentColor">L1</text>
                <text x="80" y="25" font-size="11" font-weight="bold" fill="currentColor">L2</text>
                <text x="120" y="25" font-size="11" font-weight="bold" fill="currentColor">L3</text>
                <!-- Dây dẫn qua QF1 -->
                <line x1="40" y1="35" x2="40" y2="90" stroke="currentColor" stroke-width="2"/>
                <line x1="80" y1="35" x2="80" y2="90" stroke="currentColor" stroke-width="2"/>
                <line x1="120" y1="35" x2="120" y2="90" stroke="currentColor" stroke-width="2"/>
                <rect x="25" y="50" width="110" height="30" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="145" y="70" font-size="10" fill="currentColor">QF1 (Aptomat 3P)</text>
                <!-- Tách ra 2 nhánh Contactor: KM1 (Thuận) & KM2 (Nghịch) -->
                <!-- Nhánh KM1 -->
                <line x1="40" y1="90" x2="40" y2="130" stroke="currentColor" stroke-width="2"/>
                <line x1="80" y1="90" x2="80" y2="130" stroke="currentColor" stroke-width="2"/>
                <line x1="120" y1="90" x2="120" y2="130" stroke="currentColor" stroke-width="2"/>
                <rect x="25" y="130" width="110" height="40" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="45" y="155" font-size="10" font-weight="bold" fill="currentColor">KM1 (Thuận)</text>
                <!-- Nhánh KM2 (Đảo pha L1 và L3) -->
                <line x1="40" y1="105" x2="220" y2="105" stroke="currentColor" stroke-width="1.5"/>
                <line x1="220" y1="105" x2="220" y2="130" stroke="currentColor" stroke-width="1.5"/>
                <line x1="80" y1="115" x2="260" y2="115" stroke="currentColor" stroke-width="1.5"/>
                <line x1="260" y1="115" x2="260" y2="130" stroke="currentColor" stroke-width="1.5"/>
                <line x1="120" y1="125" x2="300" y2="125" stroke="currentColor" stroke-width="1.5"/>
                <line x1="300" y1="125" x2="300" y2="130" stroke="currentColor" stroke-width="1.5"/>
                <rect x="205" y="130" width="110" height="40" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="225" y="155" font-size="10" font-weight="bold" fill="currentColor">KM2 (Nghịch)</text>
                <!-- Ngõ ra KM2 đảo 2 pha 1 và 3 ghép lại trước rơ le nhiệt -->
                <line x1="220" y1="170" x2="220" y2="200" stroke="currentColor" stroke-width="1.5"/>
                <line x1="220" y1="200" x2="120" y2="200" stroke="currentColor" stroke-width="1.5"/> <!-- Đảo sang L3 -->
                <line x1="260" y1="170" x2="260" y2="210" stroke="currentColor" stroke-width="1.5"/>
                <line x1="260" y1="210" x2="80" y2="210" stroke="currentColor" stroke-width="1.5"/> <!-- Giữ nguyên L2 -->
                <line x1="300" y1="170" x2="300" y2="190" stroke="currentColor" stroke-width="1.5"/>
                <line x1="300" y1="190" x2="40" y2="190" stroke="currentColor" stroke-width="1.5"/> <!-- Đảo sang L1 -->
                <!-- Qua Rơ le nhiệt FR và động cơ -->
                <line x1="40" y1="170" x2="40" y2="230" stroke="currentColor" stroke-width="2"/>
                <line x1="80" y1="170" x2="80" y2="230" stroke="currentColor" stroke-width="2"/>
                <line x1="120" y1="170" x2="120" y2="230" stroke="currentColor" stroke-width="2"/>
                <rect x="25" y="230" width="110" height="40" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="145" y="255" font-size="10" fill="currentColor">FR (Rơ le nhiệt)</text>
                <line x1="40" y1="270" x2="60" y2="310" stroke="currentColor" stroke-width="2"/>
                <line x1="80" y1="270" x2="80" y2="310" stroke="currentColor" stroke-width="2"/>
                <line x1="120" y1="270" x2="100" y2="310" stroke="currentColor" stroke-width="2"/>
                <circle cx="80" cy="335" r="25" fill="none" stroke="currentColor" stroke-width="2.5"/>
                <text x="80" y="340" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">M 3~ (±)</text>
            </svg>`,
            controlDiagramSvg: `<svg viewBox="0 0 420 380" class="w-full h-auto">
                <line x1="20" y1="30" x2="400" y2="30" stroke="currentColor" stroke-width="2"/>
                <text x="405" y="34" font-size="10" font-weight="bold" fill="currentColor">L</text>
                <line x1="20" y1="350" x2="400" y2="350" stroke="currentColor" stroke-width="2"/>
                <text x="405" y="354" font-size="10" font-weight="bold" fill="currentColor">N</text>
                <!-- Trục bảo vệ chung -->
                <line x1="60" y1="30" x2="60" y2="60" stroke="currentColor" stroke-width="2"/>
                <text x="75" y="70" font-size="8" fill="currentColor">95-96 FR</text>
                <line x1="60" y1="80" x2="60" y2="110" stroke="currentColor" stroke-width="2"/>
                <text x="75" y="100" font-size="8" fill="#ef4444" font-weight="bold">SB1 (STOP)</text>
                <line x1="60" y1="110" x2="60" y2="135" stroke="currentColor" stroke-width="2"/>
                <circle cx="60" cy="135" r="2.5" fill="currentColor"/>
                <!-- Tách 2 nhánh Thuận (trái) và Nghịch (phải) -->
                <line x1="60" y1="135" x2="120" y2="135" stroke="currentColor" stroke-width="1.5"/>
                <line x1="60" y1="135" x2="280" y2="135" stroke="currentColor" stroke-width="1.5"/>
                <!-- Nhánh Thuận KM1 -->
                <line x1="120" y1="135" x2="120" y2="160" stroke="currentColor" stroke-width="1.5"/>
                <text x="65" y="175" font-size="8" fill="#10b981" font-weight="bold">SB2 (FWD-NO)</text>
                <line x1="120" y1="185" x2="120" y2="215" stroke="currentColor" stroke-width="1.5"/>
                <!-- Khóa chéo điện học: Tiếp điểm NC của KM2 -->
                <line x1="120" y1="215" x2="132" y2="235" stroke="currentColor" stroke-width="2"/>
                <text x="140" y="225" font-size="8" fill="#f59e0b" font-weight="bold">KM2 (NC khóa chéo)</text>
                <line x1="120" y1="240" x2="120" y2="280" stroke="currentColor" stroke-width="1.5"/>
                <rect x="105" y="280" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="120" y="295" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">KM1</text>
                <line x1="120" y1="302" x2="120" y2="350" stroke="currentColor" stroke-width="1.5"/>
                <!-- Nhánh Nghịch KM2 -->
                <line x1="280" y1="135" x2="280" y2="160" stroke="currentColor" stroke-width="1.5"/>
                <text x="225" y="175" font-size="8" fill="#3b82f6" font-weight="bold">SB3 (REV-NO)</text>
                <line x1="280" y1="185" x2="280" y2="215" stroke="currentColor" stroke-width="1.5"/>
                <!-- Khóa chéo điện học: Tiếp điểm NC của KM1 -->
                <line x1="280" y1="215" x2="292" y2="235" stroke="currentColor" stroke-width="2"/>
                <text x="300" y="225" font-size="8" fill="#f59e0b" font-weight="bold">KM1 (NC khóa chéo)</text>
                <line x1="280" y1="240" x2="280" y2="280" stroke="currentColor" stroke-width="1.5"/>
                <rect x="265" y="280" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="280" y="295" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">KM2</text>
                <line x1="280" y1="302" x2="280" y2="350" stroke="currentColor" stroke-width="1.5"/>
            </svg>`,
            operationSteps: [
                {
                    step: 1,
                    title: "Nguyên lý đảo chiều",
                    desc: "Để đảo chiều quay động cơ không đồng bộ 3 pha, ta chỉ cần đảo thứ tự 2 trong 3 pha nguồn cấp cho động cơ (ở đây đảo pha L1 và L3 qua tiếp điểm của Contactor KM2)."
                },
                {
                    step: 2,
                    title: "Tầm quan trọng của Khóa liên động (Interlocking)",
                    desc: "Nếu vô tình cả KM1 và KM2 cùng đóng một lúc, pha L1 và pha L3 sẽ bị chập thẳng vào nhau gây ngắn mạch pha-pha cực kỳ dữ dội nổ tung tủ điện! Vì vậy bắt buộc phải dùng KHÓA LIÊN ĐỘNG KÉP: Khóa chéo điện học (dùng tiếp điểm phụ NC của KM1 mắc nối tiếp trước cuộn KM2 và ngược lại) + Khóa liên động cơ học (bộ ngàm cơ giữa 2 contactor ngăn không cho 2 lõi thép cùng bị hút)."
                },
                {
                    step: 3,
                    title: "Quy trình vận hành an toàn",
                    desc: "Khi đang chạy Thuận (KM1 hút), tiếp điểm phụ NC KM1 mở toang đường cấp điện của KM2. Lúc này dù người dùng có lỡ tay bấm nút chạy Nghịch SB3 thì cuộn KM2 vẫn tuyệt đối không thể có điện. Muốn đảo chiều, bắt buộc phải nhấn STOP trước để động cơ dừng hẳn rồi mới bấm chạy Nghịch."
                }
            ],
            applicableRange: "Cầu trục nâng hạ (nâng hàng - hạ hàng), tời kéo, cổng trượt tự động đóng/mở, máy tiện, máy cán ren."
        },

        {
            id: "circuit-star-delta",
            name: "Mạch khởi động Sao - Tam giác tự động (Star-Delta Starter)",
            englishName: "Automatic Star-Delta (Y-Δ) Motor Starter",
            level: "Nâng cao - Tiêu chuẩn công nghiệp",
            category: "Động lực & Tự động",
            bom: [
                { item: "Aptomat 3 pha tổng", qty: 1, code: "QF1", note: "Chọn theo dòng khởi động và ngắn mạch" },
                { item: "Contactor Chính (Main)", qty: 1, code: "KM_Main (K1)", note: "Cấp nguồn cho đầu cuộn dây U1, V1, W1" },
                { item: "Contactor Tam giác (Delta)", qty: 1, code: "KM_Delta (K2)", note: "Nối U1-W2, V1-U2, W1-V2 (Chịu dòng pha I_pha = I_đm / √3)" },
                { item: "Contactor Sao (Star)", qty: 1, code: "KM_Star (K3)", note: "Nối chập 3 đầu U2-V2-W2 thành điểm trung tính (Chịu dòng nhỏ)" },
                { item: "Rơ le thời gian On-Delay (Timer)", qty: 1, code: "KT", note: "Cài đặt thời gian chuyển đổi từ 3s - 8s" },
                { item: "Rơ le nhiệt", qty: 1, code: "FR", note: "Bảo vệ quá tải (lắp dưới KM_Main hoặc trước ngã ba)" },
                { item: "Nút bấm Start / Stop", qty: 2, code: "SB1, SB2", note: "Điều khiển vận hành" }
            ],
            powerDiagramSvg: `<svg viewBox="0 0 380 390" class="w-full h-auto">
                <text x="30" y="25" font-size="11" font-weight="bold" fill="currentColor">L1</text>
                <text x="65" y="25" font-size="11" font-weight="bold" fill="currentColor">L2</text>
                <text x="100" y="25" font-size="11" font-weight="bold" fill="currentColor">L3</text>
                <line x1="30" y1="35" x2="30" y2="80" stroke="currentColor" stroke-width="2"/>
                <line x1="65" y1="35" x2="65" y2="80" stroke="currentColor" stroke-width="2"/>
                <line x1="100" y1="35" x2="100" y2="80" stroke="currentColor" stroke-width="2"/>
                <rect x="20" y="80" width="95" height="35" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="125" y="100" font-size="10" fill="currentColor">KM_M (Contactor Chính)</text>
                <!-- Dưới KM_Main qua Rơ le nhiệt đến động cơ -->
                <line x1="30" y1="115" x2="30" y2="155" stroke="currentColor" stroke-width="2"/>
                <line x1="65" y1="115" x2="65" y2="155" stroke="currentColor" stroke-width="2"/>
                <line x1="100" y1="115" x2="100" y2="155" stroke="currentColor" stroke-width="2"/>
                <rect x="20" y="155" width="95" height="30" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="125" y="175" font-size="10" fill="currentColor">FR (Rơ le nhiệt)</text>
                <!-- 6 Đầu cực động cơ U1-V1-W1 và U2-V2-W2 -->
                <circle cx="65" cy="245" r="28" fill="none" stroke="currentColor" stroke-width="2.5"/>
                <text x="65" y="250" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">Động cơ 6 đầu</text>
                <text x="35" y="210" font-size="8" fill="currentColor">U1 V1 W1</text>
                <text x="35" y="295" font-size="8" fill="currentColor">W2 U2 V2</text>
                <!-- Nhánh sang KM_Delta và KM_Star -->
                <line x1="30" y1="60" x2="230" y2="60" stroke="currentColor" stroke-width="1.5"/>
                <line x1="65" y1="50" x2="265" y2="50" stroke="currentColor" stroke-width="1.5"/>
                <line x1="100" y1="40" x2="300" y2="40" stroke="currentColor" stroke-width="1.5"/>
                <!-- Contactor KM_Delta -->
                <rect x="215" y="120" width="100" height="35" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="235" y="142" font-size="10" font-weight="bold" fill="currentColor">KM_Δ (Tam giác)</text>
                <!-- Dưới KM_Delta qua KM_Star nối chụm 3 đầu -->
                <rect x="215" y="230" width="100" height="35" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="240" y="252" font-size="10" font-weight="bold" fill="currentColor">KM_Y (Sao)</text>
                <line x1="230" y1="280" x2="300" y2="280" stroke="currentColor" stroke-width="3"/>
                <text x="245" y="300" font-size="9" fill="currentColor">Chụm điểm Y</text>
            </svg>`,
            controlDiagramSvg: `<svg viewBox="0 0 420 380" class="w-full h-auto">
                <line x1="20" y1="25" x2="400" y2="25" stroke="currentColor" stroke-width="2"/>
                <text x="405" y="29" font-size="10" font-weight="bold" fill="currentColor">L</text>
                <line x1="20" y1="355" x2="400" y2="355" stroke="currentColor" stroke-width="2"/>
                <text x="405" y="359" font-size="10" font-weight="bold" fill="currentColor">N</text>
                <!-- Nút Start SB2 -->
                <text x="30" y="70" font-size="8" fill="currentColor">95-96 FR & SB1 Stop</text>
                <line x1="60" y1="25" x2="60" y2="100" stroke="currentColor" stroke-width="1.5"/>
                <!-- Tách các nhánh: KM_Main, Timer KT, KM_Star, KM_Delta -->
                <!-- Nhánh 1: KM_Main -->
                <rect x="45" y="270" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="60" y="285" text-anchor="middle" font-size="8" font-weight="bold" fill="currentColor">KM_M</text>
                <!-- Nhánh 2: Timer KT -->
                <rect x="145" y="270" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="160" y="285" text-anchor="middle" font-size="8" font-weight="bold" fill="currentColor">KT</text>
                <!-- Nhánh 3: KM_Star có khóa chéo NC của KM_Delta và tiếp điểm NC mở chậm của KT -->
                <rect x="245" y="270" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="260" y="285" text-anchor="middle" font-size="8" font-weight="bold" fill="currentColor">KM_Y</text>
                <text x="235" y="200" font-size="7" fill="currentColor">KT (NC mở chậm)</text>
                <text x="235" y="235" font-size="7" fill="#f59e0b" font-weight="bold">KM_Δ (NC khóa)</text>
                <!-- Nhánh 4: KM_Delta có khóa chéo NC của KM_Star và tiếp điểm NO đóng chậm của KT -->
                <rect x="345" y="270" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="360" y="285" text-anchor="middle" font-size="8" font-weight="bold" fill="currentColor">KM_Δ</text>
                <text x="335" y="200" font-size="7" fill="currentColor">KT (NO đóng chậm)</text>
                <text x="335" y="235" font-size="7" fill="#f59e0b" font-weight="bold">KM_Y (NC khóa)</text>
            </svg>`,
            operationSteps: [
                {
                    step: 1,
                    title: "Mục đích khởi động Sao - Tam giác",
                    desc: "Giảm dòng khởi động xuống còn 1/3 (33%) so với khởi động trực tiếp DOL (I_khởi_động_Y = 1/3 I_khởi_động_Δ), đồng thời mô-men khởi động cũng giảm còn 1/3 (M_Y = 1/3 M_Δ). Thích hợp cho động cơ chạy không tải hoặc non tải lúc ban đầu."
                },
                {
                    step: 2,
                    title: "Giai đoạn 1: Chạy Sao (Y)",
                    desc: "Khi nhấn Start: Contactor KM_Star (K3) hút trước đóng chụm 3 đầu dây U2-V2-W2 thành điểm trung tính. Sau đó lập tức Contactor KM_Main (K1) hút cấp điện 3 pha vào 3 đầu U1-V1-W1. Đồng thời Timer KT bắt đầu đếm thời gian. Động cơ khởi động êm ở chế độ Sao với điện áp mỗi pha chỉ là 220V (U_pha = 380V / √3)."
                },
                {
                    step: 3,
                    title: "Giai đoạn 2: Chuyển sang Tam giác (Δ)",
                    desc: "Sau thời gian cài đặt trên Timer KT (thường từ 3 đến 6 giây khi tốc độ động cơ đã đạt khoảng 75-85% định mức): Tiếp điểm NC ngắt chậm của KT mở ra làm ngắt cuộn KM_Star. Ngay sau khi KM_Star bung ra, tiếp điểm NO đóng chậm của KT đóng cấp điện cho cuộn KM_Delta (K2). Động cơ chuyển sang chế độ Tam giác chạy đầy tải với điện áp đặt trên mỗi cuộn dây đủ 380V định mức."
                }
            ],
            applicableRange: "Bắt buộc chỉ áp dụng cho động cơ 3 pha có cuộn dây đấu nối 380V/660V (trên nhãn ghi Δ/Y - 380/660V) và có đủ 6 đầu dây dẫn ra hộp cực đấu dây."
        },

        {
            id: "circuit-dual-pump",
            name: "Mạch điều khiển 2 máy bơm luân phiên & tự động theo phao",
            englishName: "Dual Alternating Pump Control with Float Switch",
            level: "Ứng dụng thực tế cao",
            category: "Tự động hóa tòa nhà / Cấp thoát nước",
            bom: [
                { item: "Contactor điều khiển Bơm 1 & Bơm 2", qty: 2, code: "KM1, KM2", note: "Cuộn hút 220VAC" },
                { item: "Rơ le nhiệt bảo vệ 2 bơm", qty: 2, code: "FR1, FR2", note: "Bảo vệ riêng biệt cho từng động cơ bơm" },
                { item: "Rơ le trung gian chốt luân phiên (Latching/Alternating)", qty: 1, code: "KA_Alt", note: "Đảo thứ tự ưu tiên sau mỗi lần bơm" },
                { item: "Công tắc chuyển mạch 3 vị trí", qty: 1, code: "SA (Cam switch)", note: "Chế độ: MANUAL (Tay) - OFF - AUTO (Tự động)" },
                { item: "Phao điện báo mức nước bể ngầm & bể tràn", qty: 2, code: "Float SW", note: "Phao chống cạn và Phao chống tràn" }
            ],
            powerDiagramSvg: `<svg viewBox="0 0 360 360" class="w-full h-auto">
                <text x="30" y="25" font-size="11" font-weight="bold" fill="currentColor">L1 L2 L3</text>
                <line x1="30" y1="35" x2="30" y2="70" stroke="currentColor" stroke-width="2"/>
                <!-- Tách sang Bơm 1 (KM1 + FR1 -> Motor 1) -->
                <rect x="20" y="90" width="85" height="35" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="28" y="112" font-size="10" font-weight="bold" fill="currentColor">KM1 (Bơm 1)</text>
                <rect x="20" y="160" width="85" height="30" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="45" y="180" font-size="10" fill="currentColor">FR1</text>
                <circle cx="62" cy="250" r="24" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="62" y="254" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">BƠM 1</text>
                <!-- Tách sang Bơm 2 (KM2 + FR2 -> Motor 2) -->
                <rect x="180" y="90" width="85" height="35" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="188" y="112" font-size="10" font-weight="bold" fill="currentColor">KM2 (Bơm 2)</text>
                <rect x="180" y="160" width="85" height="30" fill="none" stroke="currentColor" stroke-dasharray="3,2"/>
                <text x="205" y="180" font-size="10" fill="currentColor">FR2</text>
                <circle cx="222" cy="250" r="24" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="222" y="254" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">BƠM 2</text>
            </svg>`,
            controlDiagramSvg: `<svg viewBox="0 0 400 360" class="w-full h-auto">
                <line x1="20" y1="25" x2="380" y2="25" stroke="currentColor" stroke-width="2"/>
                <text x="385" y="29" font-size="10" font-weight="bold" fill="currentColor">L</text>
                <line x1="20" y1="335" x2="380" y2="335" stroke="currentColor" stroke-width="2"/>
                <text x="385" y="339" font-size="10" font-weight="bold" fill="currentColor">N</text>
                <!-- Khóa chuyển mạch MAN - AUTO -->
                <text x="40" y="60" font-size="9" font-weight="bold" fill="#3b82f6">SA (Chuyển mạch MAN - 0 - AUTO)</text>
                <!-- Tín hiệu Phao điện chống cạn & chống tràn -->
                <text x="40" y="110" font-size="8" fill="#10b981">Phao cạn (NC) nối tiếp Phao tràn (NO)</text>
                <!-- Rơ le luân phiên đảo tiếp điểm -->
                <rect x="50" y="240" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="65" y="255" text-anchor="middle" font-size="8" font-weight="bold" fill="currentColor">KM1</text>
                <rect x="150" y="240" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="165" y="255" text-anchor="middle" font-size="8" font-weight="bold" fill="currentColor">KM2</text>
                <rect x="250" y="240" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2"/>
                <text x="265" y="255" text-anchor="middle" font-size="8" font-weight="bold" fill="currentColor">KA_Alt</text>
            </svg>`,
            operationSteps: [
                {
                    step: 1,
                    title: "Chế độ AUTO (Tự động theo phao)",
                    desc: "Khi nước ở bể mái cạn đến mức Min (tiếp điểm phao đóng lại): Mạch tự động kích chạy Bơm 1. Khi nước dâng đầy mức Max: Phao ngắt, Bơm 1 dừng. Sau lần chạy này, Rơ le luân phiên đảo trạng thái. Lần cạn tiếp theo, hệ thống sẽ tự động kích chạy Bơm 2. Điều này giúp hai máy bơm mòn đều, không bị kẹt bi do để lâu không chạy."
                },
                {
                    step: 2,
                    title: "Chế độ dự phòng khi có 1 bơm hỏng",
                    desc: "Nếu Bơm 1 đang chạy mà bị quá tải (FR1 nhảy Trip), tiếp điểm phụ của FR1 lập tức cắt Bơm 1 và tự động kích chuyển mạch ép Bơm 2 chạy thế chỗ ngay lập tức, đảm bảo tòa nhà không bao giờ bị mất nước sinh hoạt."
                }
            ],
            applicableRange: "Hệ thống cấp nước sinh hoạt chung cư cao tầng, trạm bơm thoát nước chống ngập tầng hầm, hệ thống làm mát Chiller."
        }
    ],

    quizzes: [
        {
            id: 1,
            question: "Ký hiệu chữ viết tắt quy chuẩn của Contactor (Khởi động từ) trên bản vẽ sơ đồ điện theo tiêu chuẩn IEC là gì?",
            options: [
                "QF",
                "KM (hoặc K)",
                "FR",
                "KT"
            ],
            correct: 1,
            explanation: "Theo IEC 60617, Contactor điều khiển động cơ ký hiệu là KM (K: Thiết bị chuyển mạch cơ khí bằng điện từ, M: Motor)."
        },
        {
            id: 2,
            question: "Cơ cấu bảo vệ Quá tải trong Aptomat (MCB, MCCB) hoạt động dựa trên nguyên lý nào?",
            options: [
                "Lực hút điện từ của cuộn dây nam châm",
                "Sự giãn nở nhiệt làm cong thanh kim loại kép (Lưỡng kim)",
                "Cảm ứng dòng điện xoay chiều biến thiên",
                "Hiệu ứng phát quang của chất bán dẫn"
            ],
            correct: 1,
            explanation: "Bảo vệ quá tải hoạt động dựa trên nhiệt lượng dòng điện nung nóng phiến kim loại kép (Bimetal strip) làm thanh cong lại đẩy then cơ khí ngắt mạch. Cuộn dây điện từ dùng cho bảo vệ ngắn mạch."
        },
        {
            id: 3,
            question: "Tại sao trong mạch điều khiển đảo chiều quay động cơ 3 pha, bắt buộc phải có KHÓA LIÊN ĐỘNG (Interlocking) giữa 2 Contactor?",
            options: [
                "Để tiết kiệm điện năng tiêu thụ",
                "Để ngăn chặn nguy cơ hai Contactor cùng đóng làm ngắn mạch pha-pha gây nổ tủ điện",
                "Để tăng tốc độ quay của động cơ lên gấp đôi",
                "Để rơ le nhiệt không bị nhảy nhầm"
            ],
            correct: 1,
            explanation: "Mạch đảo chiều đổi 2 trong 3 pha. Nếu cả 2 Contactor cùng đóng một lúc sẽ gây chập trực tiếp 2 dây pha với nhau (Short-circuit) tạo tia lửa hồ quang cực mạnh nổ phá hủy tủ điện."
        },
        {
            id: 4,
            question: "Trên rơ le nhiệt (Thermal Relay), cặp tiếp điểm nào là tiếp điểm thường đóng (NC) dùng để ngắt cuộn hút Contactor khi bị quá tải?",
            options: [
                "13 - 14",
                "95 - 96",
                "97 - 98",
                "A1 - A2"
            ],
            correct: 1,
            explanation: "Chân 95 - 96 là tiếp điểm thường đóng (NC) luôn mắc nối tiếp vào mạch cuộn hút. Chân 97 - 98 là tiếp điểm thường mở (NO) dùng kích đèn vàng hoặc còi báo lỗi Trip."
        },
        {
            id: 5,
            question: "Hành động nào sau đây bị NGHIÊM CẤM TUYỆT ĐỐI vì gây nguy hiểm chết người khi vận hành Biến dòng đo lường (CT)?",
            options: [
                "Nối đất một đầu thứ cấp S2",
                "Đấu nối thứ cấp vào đồng hồ Ampe kế",
                "Để hở mạch cuộn thứ cấp khi sơ cấp đang có dòng điện chạy qua",
                "Dùng kẹp đo dòng vòng ngoài"
            ],
            correct: 2,
            explanation: "Khi thứ cấp CT bị hở mạch, từ thông trong lõi thép tăng vọt gây bão hòa, tạo điện áp cảm ứng lên tới hàng ngàn Volt tại đầu cực thứ cấp, gây phóng điện giật chết người và phá hủy thiết bị."
        },
        {
            id: 6,
            question: "Dòng rò định mức tác động (IΔn) của Aptomat chống giật dùng để bảo vệ an toàn tính mạng con người trong dân dụng thường là bao nhiêu?",
            options: [
                "10A",
                "300mA",
                "30mA",
                "500mA"
            ],
            correct: 2,
            explanation: "Ngưỡng 30mA (0.03A) là giới hạn dòng điện rò an toàn sinh lý cho cơ thể người. Dòng rò 100mA - 300mA thường chỉ dùng chống hỏa hoạn nhà xưởng."
        },
        {
            id: 7,
            question: "Mạch khởi động Sao - Tam giác (Star-Delta) giúp giảm dòng khởi động của động cơ xuống bao nhiêu lần so với khởi động trực tiếp?",
            options: [
                "Giảm 2 lần",
                "Giảm √3 lần (khoảng 1.73 lần)",
                "Giảm 3 lần (còn khoảng 33%)",
                "Giảm 5 lần"
            ],
            correct: 2,
            explanation: "Ở chế độ Sao, điện áp pha giảm √3 lần, do đó dòng điện dây khởi động giảm đi 3 lần so với khi khởi động ở chế độ Tam giác trực tiếp."
        },
        {
            id: 8,
            question: "Trong quy chuẩn an toàn IEC, nút nhấn dừng khẩn cấp (Emergency Stop) bắt buộc phải có hình dáng và màu sắc như thế nào?",
            options: [
                "Đầu nấm màu đỏ, có cơ cấu tự khóa khi ấn, nền màu vàng",
                "Nút phẳng màu xanh lá cây",
                "Công tắc xoay màu đen 2 vị trí",
                "Nút bấm lò xo màu trắng"
            ],
            correct: 0,
            explanation: "Nút E-Stop bắt buộc là dạng đầu nấm (Mushroom head) màu đỏ nổi bật trên nền vàng, tự khóa chốt cơ học khi đập vào và phải xoay hoặc kéo mới nhả được."
        },
        {
            id: 9,
            question: "Theo TCVN 9207:2012 và IEC 60364, độ sụt áp (ΔU%) cho phép lớn nhất đối với mạch chiếu sáng và mạch động lực thông thường là bao nhiêu?",
            options: [
                "Chiếu sáng ≤ 1%, Động lực ≤ 2%",
                "Chiếu sáng ≤ 3%, Động lực ≤ 5%",
                "Chiếu sáng ≤ 5%, Động lực ≤ 10%",
                "Không giới hạn độ sụt áp nếu cáp đủ dòng"
            ],
            correct: 1,
            explanation: "Theo TCVN 9207 và IEC 60364-5-52, độ sụt áp tính từ điểm đấu nối hạ áp đến tải không vượt quá 3% cho chiếu sáng và 5% cho tải động lực/khác."
        },
        {
            id: 10,
            question: "Khi thiết kế tủ tụ bù cho nhà máy có nhiều Biến tần (VFD) và UPS gây sóng hài bậc 5, 7 cao, giải pháp bắt buộc nào giúp tránh nổ tụ bù?",
            options: [
                "Lắp tụ bù thường có điện áp 380V đấu trực tiếp",
                "Tăng dòng cắt Icu của Aptomat tổng",
                "Lắp thêm cuộn kháng lọc sóng hài (Detuned Reactor 7% hoặc 14%) nối tiếp với tụ bù 440V/480V",
                "Giảm tiết diện dây nối đất PE"
            ],
            correct: 2,
            explanation: "Biến tần sinh sóng hài bậc 5, 7 dễ gây cộng hưởng với tụ bù làm quá dòng, quá nhiệt và nổ tụ. Cuộn kháng 7% (hoặc 14%) kết hợp tụ điện áp cao 440V/480V sẽ dịch tần số cộng hưởng xuống dưới bậc 5, bảo vệ an toàn dàn tụ."
        },
        {
            id: 11,
            question: "Trong hệ thống nối đất nào dây trung tính (N) và dây bảo vệ (PE) được tách riêng hoàn toàn từ trạm biến áp đến thiết bị tiêu thụ?",
            options: [
                "Sơ đồ TT",
                "Sơ đồ TN-C",
                "Sơ đồ TN-S",
                "Sơ đồ IT"
            ],
            correct: 2,
            explanation: "TN-S (Terre-Neutre-Séparé) tách riêng hoàn toàn dây N và dây PE từ điểm trung tính nối đất của MBA đến tận tải, giúp an toàn cao và giảm nhiễu điện từ."
        },
        {
            id: 12,
            question: "Theo tiêu chuẩn tủ điện IEC 61439-2, dạng phân khoang nào (Form) ngăn cách hoàn toàn thanh cái chính, từng ngăn thiết bị chức năng VÀ cả đầu đấu nối cáp ra của từng lộ?",
            options: [
                "Form 1",
                "Form 2a",
                "Form 3a",
                "Form 4b"
            ],
            correct: 3,
            explanation: "Form 4 (đặc biệt Form 4b) có mức độ phân khoang cao nhất, tách biệt cả thanh cái, khối thiết bị đóng cắt và khoang đấu nối cáp ra của từng lộ, cho phép bảo trì an toàn một lộ khi tủ vẫn đang mang điện."
        }
    ]
};
