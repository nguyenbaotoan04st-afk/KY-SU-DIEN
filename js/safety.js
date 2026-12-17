// =============================================================================
// MODULE AN TOÀN ĐIỆN & TRÌNH PHÁT VIDEO MÔ PHỎNG TOÀN BỘ CÁC TRƯỜNG HỢP (60FPS)
// Đầy đủ 10 mục quy định & toàn bộ các trường hợp con (cấp điện áp, dây bọc/trần...)
// =============================================================================

const SAFETY_REGULATIONS_DATA = {
    concept: "Khoảng cách an toàn phóng điện theo cấp điện áp là khoảng cách tối thiểu từ phần tử mang điện đến điểm gần nhất của thiết bị, dụng cụ, phương tiện, công trình, cây xanh hoặc vật thể bay nhằm đảm bảo không xảy ra sự cố phóng điện.",

    // Danh mục 10 nhóm quy định và toàn bộ các trường hợp con chi tiết
    categories: [
        {
            id: "2a",
            shortTitle: "2a. Nhà ở trong hành lang",
            title: "2a. Khoảng cách an toàn đối với nhà ở, công trình được phép tồn tại trong hành lang đường dây trên không",
            sceneType: "house",
            cases: [
                { id: "2a-22-boc", label: "01 – 22 kV | Dây bọc", voltage: "01 – 22 kV", wire: "Dây bọc", min: 1.0, unit: "m", desc: "Nhà ở/công trình gần dây bọc 01–22 kV: Tối thiểu 1,0 m." },
                { id: "2a-22-tran", label: "01 – 22 kV | Dây trần", voltage: "01 – 22 kV", wire: "Dây trần", min: 2.0, unit: "m", desc: "Nhà ở/công trình gần dây trần 01–22 kV: Tối thiểu 2,0 m." },
                { id: "2a-35-boc", label: "35 kV | Dây bọc", voltage: "35 kV", wire: "Dây bọc", min: 1.5, unit: "m", desc: "Nhà ở/công trình gần dây bọc 35 kV: Tối thiểu 1,5 m." },
                { id: "2a-35-tran", label: "35 kV | Dây trần", voltage: "35 kV", wire: "Dây trần", min: 3.0, unit: "m", desc: "Nhà ở/công trình gần dây trần 35 kV: Tối thiểu 3,0 m." },
                { id: "2a-110-tran", label: "110 kV | Dây trần", voltage: "110 kV", wire: "Dây trần", min: 4.0, unit: "m", desc: "Nhà ở/công trình gần dây trần 110 kV (không dùng dây bọc): Tối thiểu 4,0 m." },
                { id: "2a-220-tran", label: "220 kV | Dây trần", voltage: "220 kV", wire: "Dây trần", min: 6.0, unit: "m", desc: "Nhà ở/công trình gần dây trần 220 kV (không dùng dây bọc): Tối thiểu 6,0 m." }
            ]
        },
        {
            id: "2b",
            shortTitle: "2b. Thi công gần đường dây",
            title: "2b. Khoảng cách an toàn khi thi công, làm việc gần hoặc trong hành lang bảo vệ (người, phương tiện, dụng cụ)",
            sceneType: "construction",
            cases: [
                { id: "2b-35", label: "01 – 35 kV (2,0 m)", voltage: "01 – 35 kV", wire: "Đường dây trên không", min: 2.0, unit: "m", desc: "Thi công gần đường dây 01–35 kV: Khoảng cách tối thiểu 2,0 m." },
                { id: "2b-110", label: "110 kV (3,0 m)", voltage: "110 kV", wire: "Đường dây trên không", min: 3.0, unit: "m", desc: "Thi công gần đường dây 110 kV: Khoảng cách tối thiểu 3,0 m." },
                { id: "2b-220", label: "220 kV (4,0 m)", voltage: "220 kV", wire: "Đường dây trên không", min: 4.0, unit: "m", desc: "Thi công gần đường dây 220 kV: Khoảng cách tối thiểu 4,0 m." },
                { id: "2b-500", label: "500 kV (6,0 m)", voltage: "500 kV", wire: "Đường dây trên không", min: 6.0, unit: "m", desc: "Thi công gần đường dây siêu cao áp 500 kV: Khoảng cách tối thiểu 6,0 m." }
            ]
        },
        {
            id: "2c",
            shortTitle: "2c. Võng cực đại khu dân cư",
            title: "2c. Khoảng cách chiều cao tối thiểu từ điểm thấp nhất dây dẫn (võng cực đại) đến mặt đất khu đông dân cư",
            sceneType: "ground_sag",
            cases: [
                { id: "2c-35", label: "01 – 35 kV (14 m)", voltage: "01 – 35 kV", wire: "Vượt khu dân cư", min: 14.0, unit: "m", desc: "Qua nhà ở, chợ, trường học, bệnh viện (01–35 kV): Tối thiểu 14 m." },
                { id: "2c-110", label: "110 kV (15 m)", voltage: "110 kV", wire: "Vượt khu dân cư", min: 15.0, unit: "m", desc: "Qua khu đông dân cư (110 kV): Tối thiểu 15 m." },
                { id: "2c-220", label: "220 kV (18 m)", voltage: "220 kV", wire: "Vượt khu dân cư", min: 18.0, unit: "m", desc: "Qua khu đông dân cư (220 kV): Tối thiểu 18 m." }
            ]
        },
        {
            id: "3a",
            shortTitle: "3a. Hành lang dây trên không",
            title: "3a. Hành lang bảo vệ đường dây dẫn điện trên không (Chiều rộng hai phía & Chiều cao cộng thêm)",
            sceneType: "corridor_overhead",
            cases: [
                { id: "3a-w-22-boc", label: "Rộng: 01–22 kV Dây bọc (1,0 m)", voltage: "01 – 22 kV", wire: "Dây bọc (Chiều rộng)", mode: "width", min: 1.0, unit: "m", desc: "Chiều rộng hành lang tính từ dây ngoài cùng trạng thái tĩnh: 1,0 m." },
                { id: "3a-w-22-tran", label: "Rộng: 01–22 kV Dây trần (2,0 m)", voltage: "01 – 22 kV", wire: "Dây trần (Chiều rộng)", mode: "width", min: 2.0, unit: "m", desc: "Chiều rộng hành lang tính từ dây ngoài cùng trạng thái tĩnh: 2,0 m." },
                { id: "3a-w-35-boc", label: "Rộng: 35 kV Dây bọc (1,5 m)", voltage: "35 kV", wire: "Dây bọc (Chiều rộng)", mode: "width", min: 1.5, unit: "m", desc: "Chiều rộng hành lang dây bọc 35 kV: 1,5 m." },
                { id: "3a-w-35-tran", label: "Rộng: 35 kV Dây trần (3,0 m)", voltage: "35 kV", wire: "Dây trần (Chiều rộng)", mode: "width", min: 3.0, unit: "m", desc: "Chiều rộng hành lang dây trần 35 kV: 3,0 m." },
                { id: "3a-w-110", label: "Rộng: 110 kV Dây trần (4,0 m)", voltage: "110 kV", wire: "Dây trần (Chiều rộng)", mode: "width", min: 4.0, unit: "m", desc: "Chiều rộng hành lang dây trần 110 kV: 4,0 m." },
                { id: "3a-w-220", label: "Rộng: 220 kV Dây trần (6,0 m)", voltage: "220 kV", wire: "Dây trần (Chiều rộng)", mode: "width", min: 6.0, unit: "m", desc: "Chiều rộng hành lang dây trần 220 kV: 6,0 m." },
                { id: "3a-w-500", label: "Rộng: 500 kV Dây trần (7,0 m)", voltage: "500 kV", wire: "Dây trần (Chiều rộng)", mode: "width", min: 7.0, unit: "m", desc: "Chiều rộng hành lang dây trần 500 kV: 7,0 m." },
                { id: "3a-h-35", label: "Cao cộng thêm: ≤ 35 kV (2,0 m)", voltage: "≤ 35 kV", wire: "Chiều cao thẳng đứng", mode: "height", min: 2.0, unit: "m", desc: "Chiều cao hành lang: Đỉnh công trình + khoảng cách thẳng đứng 2,0 m." },
                { id: "3a-h-110", label: "Cao cộng thêm: 110 kV (3,0 m)", voltage: "110 kV", wire: "Chiều cao thẳng đứng", mode: "height", min: 3.0, unit: "m", desc: "Chiều cao hành lang: Đỉnh công trình + khoảng cách thẳng đứng 3,0 m." },
                { id: "3a-h-220", label: "Cao cộng thêm: 220 kV (4,0 m)", voltage: "220 kV", wire: "Chiều cao thẳng đứng", mode: "height", min: 4.0, unit: "m", desc: "Chiều cao hành lang: Đỉnh công trình + khoảng cách thẳng đứng 4,0 m." },
                { id: "3a-h-500", label: "Cao cộng thêm: 500 kV (6,0 m)", voltage: "500 kV", wire: "Chiều cao thẳng đứng", mode: "height", min: 6.0, unit: "m", desc: "Chiều cao hành lang: Đỉnh công trình + khoảng cách thẳng đứng 6,0 m." }
            ]
        },
        {
            id: "3b",
            shortTitle: "3b. Cáp điện ngầm",
            title: "3b. Hành lang bảo vệ đường cáp điện ngầm (Đất liền, Mương cáp, Sông hồ, Biển)",
            sceneType: "underground_cable",
            cases: [
                { id: "3b-air", label: "Trên mặt đất / trên không (0,5 m)", voltage: "Cáp ngầm", wire: "Trên mặt đất", mode: "land", min: 0.5, unit: "m", desc: "Giới hạn 0,5 m về các phía tính từ mặt ngoài sợi cáp ngoài cùng." },
                { id: "3b-stable", label: "Đất ổn định (1,0 m)", voltage: "Cáp ngầm", wire: "Đặt trong đất ổn định", mode: "land", min: 1.0, unit: "m", desc: "Đặt trực tiếp trong đất ổn định: Giới hạn hành lang 1,0 m." },
                { id: "3b-unstable", label: "Đất không ổn định (1,5 m)", voltage: "Cáp ngầm", wire: "Đặt trong đất yếu", mode: "land", min: 1.5, unit: "m", desc: "Đặt trực tiếp trong đất không ổn định: Giới hạn hành lang 1,5 m." },
                { id: "3b-river-no", label: "Sông, hồ không tàu thuyền (20 m)", voltage: "Cáp ngầm", wire: "Dưới lòng sông/hồ", mode: "water", min: 20.0, unit: "m", desc: "Vùng nước sông, hồ nơi không có tàu thuyền qua lại: 20 m." },
                { id: "3b-river-ship", label: "Sông, hồ có tàu thuyền (100 m)", voltage: "Cáp ngầm", wire: "Luồng tàu thuyền", mode: "water", min: 100.0, unit: "m", desc: "Vùng nước sông, hồ nơi có tàu thuyền qua lại (tránh neo đậu): 100 m." },
                { id: "3b-sea", label: "Vùng biển (100 m)", voltage: "Cáp ngầm", wire: "Cáp ngầm biển", mode: "water", min: 100.0, unit: "m", desc: "Trong vùng biển: 100 m tính từ mép ngoài cùng của cáp." }
            ]
        },
        {
            id: "3c",
            shortTitle: "3c. Trạm điện",
            title: "3c. Hành lang bảo vệ trạm điện (Không tường rào & Có tường rào cố định)",
            sceneType: "substation",
            cases: [
                { id: "3c-nofence-22", label: "Không rào | ≤ 22 kV (2,0 m)", voltage: "≤ 22 kV", wire: "Không tường/rào", mode: "nofence", min: 2.0, unit: "m", desc: "Trạm không tường/rào (≤ 22 kV): Từ bộ phận mang điện đến ranh giới 2,0 m." },
                { id: "3c-nofence-35", label: "Không rào | 35 kV (3,0 m)", voltage: "35 kV", wire: "Không tường/rào", mode: "nofence", min: 3.0, unit: "m", desc: "Trạm không tường/rào (35 kV): Từ bộ phận mang điện đến ranh giới 3,0 m." },
                { id: "3c-fence-35", label: "Có rào | 35 kV cao thêm (2,0 m)", voltage: "35 kV", wire: "Có tường/rào cố định", mode: "fence", min: 2.0, unit: "m", desc: "Trạm có tường/rào (35 kV): Chiều cao cộng thêm khoảng cách phóng điện 2,0 m." },
                { id: "3c-fence-110", label: "Có rào | 110–220 kV cao thêm (3–4 m)", voltage: "110–220 kV", wire: "Có tường/rào cố định", mode: "fence", min: 3.5, unit: "m", desc: "Trạm có tường/rào (110–220 kV): Chiều cao cộng thêm 3,0 m – 4,0 m." },
                { id: "3c-fence-500", label: "Có rào | 500 kV cao thêm (6,0 m)", voltage: "500 kV", wire: "Có tường/rào cố định", mode: "fence", min: 6.0, unit: "m", desc: "Trạm có tường/rào (500 kV): Chiều cao cộng thêm khoảng cách phóng điện 6,0 m." }
            ]
        },
        {
            id: "4",
            shortTitle: "4. Giao chéo giao thông",
            title: "4. Khoảng cách an toàn phóng điện thẳng đứng tại điểm giao chéo với đường giao thông (Đủ 12 trường hợp)",
            sceneType: "crossing",
            cases: [
                { id: "4-35-rail", label: "01–35 kV | Đường sắt (3,0 m)", voltage: "01 – 35 kV", wire: "Đường sắt / ĐS đô thị", mode: "railway", min: 3.0, unit: "m", desc: "Giao đường sắt / đường sắt đô thị (01–35 kV): Tối thiểu 3,0 m." },
                { id: "4-35-road", label: "01–35 kV | Đường bộ (2,5 m)", voltage: "01 – 35 kV", wire: "Đường bộ", mode: "road", min: 2.5, unit: "m", desc: "Giao đường bộ (01–35 kV): Tối thiểu 2,5 m." },
                { id: "4-35-water", label: "01–35 kV | Đường thủy (1,5 m)", voltage: "01 – 35 kV", wire: "Đường thủy nội địa", mode: "waterway", min: 1.5, unit: "m", desc: "Giao đường thủy nội địa (01–35 kV): Tối thiểu 1,5 m." },

                { id: "4-110-rail", label: "110 kV | Đường sắt (3,0 m)", voltage: "110 kV", wire: "Đường sắt / ĐS đô thị", mode: "railway", min: 3.0, unit: "m", desc: "Giao đường sắt / đường sắt đô thị (110 kV): Tối thiểu 3,0 m." },
                { id: "4-110-road", label: "110 kV | Đường bộ (2,5 m)", voltage: "110 kV", wire: "Đường bộ", mode: "road", min: 2.5, unit: "m", desc: "Giao đường bộ (110 kV): Tối thiểu 2,5 m." },
                { id: "4-110-water", label: "110 kV | Đường thủy (2,0 m)", voltage: "110 kV", wire: "Đường thủy nội địa", mode: "waterway", min: 2.0, unit: "m", desc: "Giao đường thủy nội địa (110 kV): Tối thiểu 2,0 m." },

                { id: "4-220-rail", label: "220 kV | Đường sắt (4,0 m)", voltage: "220 kV", wire: "Đường sắt / ĐS đô thị", mode: "railway", min: 4.0, unit: "m", desc: "Giao đường sắt / đường sắt đô thị (220 kV): Tối thiểu 4,0 m." },
                { id: "4-220-road", label: "220 kV | Đường bộ (3,5 m)", voltage: "220 kV", wire: "Đường bộ", mode: "road", min: 3.5, unit: "m", desc: "Giao đường bộ (220 kV): Tối thiểu 3,5 m." },
                { id: "4-220-water", label: "220 kV | Đường thủy (3,0 m)", voltage: "220 kV", wire: "Đường thủy nội địa", mode: "waterway", min: 3.0, unit: "m", desc: "Giao đường thủy nội địa (220 kV): Tối thiểu 3,0 m." },

                { id: "4-500-rail", label: "500 kV | Đường sắt (7,5 m)", voltage: "500 kV", wire: "Đường sắt / ĐS đô thị", mode: "railway", min: 7.5, unit: "m", desc: "Giao đường sắt / đường sắt đô thị (500 kV): Tối thiểu 7,5 m." },
                { id: "4-500-road", label: "500 kV | Đường bộ (5,5 m)", voltage: "500 kV", wire: "Đường bộ", mode: "road", min: 5.5, unit: "m", desc: "Giao đường bộ (500 kV): Tối thiểu 5,5 m." },
                { id: "4-500-water", label: "500 kV | Đường thủy (4,5 m)", voltage: "500 kV", wire: "Đường thủy nội địa", mode: "waterway", min: 4.5, unit: "m", desc: "Giao đường thủy nội địa (500 kV): Tối thiểu 4,5 m." }
            ]
        },
        {
            id: "5a",
            shortTitle: "5a. Cây xanh & Hoa màu",
            title: "5a. Khoảng cách an toàn đối với cây xanh (Trong đô thị, Ngoài đô thị, Cây đổ ngoài hành lang & Lúa/hoa màu)",
            sceneType: "tree",
            cases: [
                { id: "5a-in-u-35b", label: "Đô thị | ≤ 35 kV Dây bọc (0,7 m)", voltage: "≤ 35 kV", wire: "Trong hành lang đô thị (Dây bọc)", mode: "standing", min: 0.7, unit: "m", desc: "Cây trong hành lang đô thị (đến 35 kV dây bọc): Tối thiểu 0,7 m." },
                { id: "5a-in-u-35t", label: "Đô thị | ≤ 35 kV Dây trần (1,5 m)", voltage: "≤ 35 kV", wire: "Trong hành lang đô thị (Dây trần)", mode: "standing", min: 1.5, unit: "m", desc: "Cây trong hành lang đô thị (đến 35 kV dây trần): Tối thiểu 1,5 m." },
                { id: "5a-in-u-110", label: "Đô thị | 110 kV (2,0 m)", voltage: "110 kV", wire: "Trong hành lang đô thị", mode: "standing", min: 2.0, unit: "m", desc: "Cây trong hành lang đô thị (110 kV): Tối thiểu 2,0 m." },
                { id: "5a-in-u-220", label: "Đô thị | 220 kV (3,0 m)", voltage: "220 kV", wire: "Trong hành lang đô thị", mode: "standing", min: 3.0, unit: "m", desc: "Cây trong hành lang đô thị (220 kV): Tối thiểu 3,0 m." },
                { id: "5a-in-u-500", label: "Đô thị | 500 kV (4,5 m)", voltage: "500 kV", wire: "Trong hành lang đô thị", mode: "standing", min: 4.5, unit: "m", desc: "Cây trong hành lang đô thị (500 kV): Tối thiểu 4,5 m." },

                { id: "5a-in-r-35b", label: "Ngoài ĐT | ≤ 35 kV Dây bọc (0,7 m)", voltage: "≤ 35 kV", wire: "Ngoài đô thị (Dây bọc)", mode: "standing", min: 0.7, unit: "m", desc: "Cây ngoài đô thị (đến 35 kV dây bọc): Tối thiểu 0,7 m." },
                { id: "5a-in-r-35t", label: "Ngoài ĐT | ≤ 35 kV Dây trần (2,0 m)", voltage: "≤ 35 kV", wire: "Ngoài đô thị (Dây trần)", mode: "standing", min: 2.0, unit: "m", desc: "Cây ngoài đô thị (đến 35 kV dây trần): Tối thiểu 2,0 m." },
                { id: "5a-in-r-110", label: "Ngoài ĐT | 110 kV (3,0 m)", voltage: "110 kV", wire: "Ngoài đô thị", mode: "standing", min: 3.0, unit: "m", desc: "Cây ngoài đô thị (110 kV): Tối thiểu 3,0 m." },
                { id: "5a-in-r-220", label: "Ngoài ĐT | 220 kV (4,0 m)", voltage: "220 kV", wire: "Ngoài đô thị", mode: "standing", min: 4.0, unit: "m", desc: "Cây ngoài đô thị (220 kV): Tối thiểu 4,0 m." },
                { id: "5a-in-r-500", label: "Ngoài ĐT | 500 kV (6,0 m)", voltage: "500 kV", wire: "Ngoài đô thị", mode: "standing", min: 6.0, unit: "m", desc: "Cây ngoài đô thị (500 kV): Tối thiểu 6,0 m." },

                { id: "5a-out-35", label: "Cây ngoài HL đổ | ≤ 35 kV (0,7 m)", voltage: "≤ 35 kV", wire: "Cây ngoài hành lang khi đổ", mode: "falling", min: 0.7, unit: "m", desc: "Khi cây ngoài hành lang bị đổ đến đường dây (≤ 35 kV): Không nhỏ hơn 0,7 m." },
                { id: "5a-out-220", label: "Cây ngoài HL đổ | 110–220 kV (1,0 m)", voltage: "110 & 220 kV", wire: "Cây ngoài hành lang khi đổ", mode: "falling", min: 1.0, unit: "m", desc: "Khi cây ngoài hành lang bị đổ đến đường dây (110 & 220 kV): Không nhỏ hơn 1,0 m." },
                { id: "5a-out-500", label: "Cây ngoài HL đổ | 500 kV (2,0 m)", voltage: "500 kV", wire: "Cây ngoài hành lang khi đổ", mode: "falling", min: 2.0, unit: "m", desc: "Khi cây ngoài hành lang bị đổ đến đường dây (500 kV): Không nhỏ hơn 2,0 m." },

                { id: "5a-crop", label: "Lúa & Hoa màu cách móng cột (0,5 m)", voltage: "Móng cột/móng kéo", wire: "Lúa và hoa màu", mode: "crop", min: 0.5, unit: "m", desc: "Lúa và hoa màu chỉ được trồng cách mép móng cột điện, móng kéo ít nhất 0,5 m." }
            ]
        },
        {
            id: "5b",
            shortTitle: "5b. Nhà ở đến dây võng",
            title: "5b. Khoảng cách từ bất kỳ bộ phận nào của nhà ở, công trình đến dây dẫn gần nhất khi võng cực đại",
            sceneType: "house",
            cases: [
                { id: "5b-35", label: "01 – 35 kV (3,0 m)", voltage: "01 – 35 kV", wire: "Dây võng cực đại", min: 3.0, unit: "m", desc: "Từ nhà ở/công trình đến dây dẫn võng cực đại (01–35 kV): Tối thiểu 3,0 m." },
                { id: "5b-110", label: "110 kV (4,0 m)", voltage: "110 kV", wire: "Dây võng cực đại", min: 4.0, unit: "m", desc: "Từ nhà ở/công trình đến dây dẫn võng cực đại (110 kV): Tối thiểu 4,0 m." },
                { id: "5b-220", label: "220 kV (6,0 m)", voltage: "220 kV", wire: "Dây võng cực đại", min: 6.0, unit: "m", desc: "Từ nhà ở/công trình đến dây dẫn võng cực đại (220 kV): Tối thiểu 6,0 m." }
            ]
        },
        {
            id: "6",
            shortTitle: "6. Phương tiện bay",
            title: "6. Khoảng cách cấm bay đối với phương tiện bay (Flycam / Drone / Tàu bay không người lái)",
            sceneType: "drone",
            cases: [
                { id: "6-mv", label: "Lưới Trung áp (100 m)", voltage: "Trung áp (≤ 35 kV)", wire: "Phương tiện bay", min: 100.0, unit: "m", desc: "Cấm bay vào phạm vi 100 m tính từ mép ngoài công trình lưới điện trung áp." },
                { id: "6-hv", label: "Lưới Cao áp / Siêu cao áp (500 m)", voltage: "110 – 500 kV", wire: "Phương tiện bay", min: 500.0, unit: "m", desc: "Cấm bay vào phạm vi 500 m tính từ mép ngoài công trình lưới điện cao áp, siêu cao áp." }
            ]
        }
    ]
};

const SafetyModule = {
    state: {
        categoryId: "2a",
        caseId: "2a-22-boc",
        isPlaying: false,
        progress: 0,
        duration: 12.0,
        speed: 1.0,
        lastTimestamp: null,
        rafId: null
    },

    init() {
        const container = document.getElementById("panel-safety");
        if (!container) return;

        container.innerHTML = this.buildLayout();
        this.renderCategoryTabs();
        this.renderSubCaseButtons();
        this.bindEvents();
        this.renderFrame();
    },

    getActiveCategory() {
        return SAFETY_REGULATIONS_DATA.categories.find(c => c.id === this.state.categoryId) || SAFETY_REGULATIONS_DATA.categories[0];
    },

    getActiveCase() {
        const cat = this.getActiveCategory();
        return cat.cases.find(cs => cs.id === this.state.caseId) || cat.cases[0];
    },

    buildLayout() {
        return `
            <!-- HEADER BANNER -->
            <div class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-red-50 dark:from-slate-800 dark:to-slate-800/80 border border-amber-200 dark:border-slate-700 mb-6">
                <div class="flex items-start sm:items-center gap-3.5">
                    <div class="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-2xl shadow-md flex-shrink-0">🦺</div>
                    <div>
                        <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                            An Toàn Điện & Video Mô Phỏng Toàn Bộ Trường Hợp Khoảng Cách An Toàn
                        </h3>
                        <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                            <strong>Khái niệm:</strong> ${SAFETY_REGULATIONS_DATA.concept}
                        </p>
                    </div>
                </div>
            </div>

            <!-- STEP 1: SELECT REGULATION SECTION (10 CATEGORIES) -->
            <div class="mb-4">
                <span class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                    Bước 1: Chọn Nhóm Quy Định (Đủ 10 mục 2a – 6)
                </span>
                <div class="flex flex-wrap gap-2" id="safety-cat-tabs">
                    <!-- Rendered by JS -->
                </div>
            </div>

            <!-- STEP 2: SELECT EXACT SUB-CASE (ALL VOLTAGE LEVELS & WIRE TYPES) -->
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm mb-6">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-100 dark:border-slate-700">
                    <div>
                        <span class="text-[11px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">Bước 2: Chọn chính xác trường hợp cần mô phỏng</span>
                        <h4 id="safety-cat-title" class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5"></h4>
                    </div>
                    <span id="safety-case-count" class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-xs font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap self-start"></span>
                </div>
                <div class="flex flex-wrap gap-2" id="safety-subcase-list">
                    <!-- Rendered by JS -->
                </div>
            </div>

            <!-- VIDEO PLAYER SIMULATOR -->
            <div class="rounded-3xl bg-slate-900 border-2 border-slate-700 shadow-2xl overflow-hidden mb-8 text-white">
                <!-- Video Header Bar -->
                <div class="px-4 py-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 text-xs sm:text-sm font-bold">
                        <span class="px-2.5 py-0.5 rounded-md bg-blue-600 text-white font-mono" id="safety-video-tag">2a</span>
                        <span id="safety-video-title" class="text-slate-100">01 – 22 kV | Dây bọc</span>
                    </div>
                    <div class="text-xs font-mono font-bold text-amber-300" id="safety-video-req">
                        Khoảng cách quy định: = 1.0 m
                    </div>
                </div>

                <!-- Video Viewport -->
                <div class="relative bg-gradient-to-b from-slate-900 to-slate-950">
                    <!-- Top-left Live Telemetry Overlay -->
                    <div class="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2 pointer-events-none">
                        <span id="safety-badge-live" class="px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white shadow-md">
                            ✓ AN TOÀN
                        </span>
                        <span id="safety-telemetry-dist" class="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-950/85 border border-slate-700 text-sky-300">
                            d = -- m | Quy định = -- m
                        </span>
                    </div>

                    <!-- Center Big Play Overlay -->
                    <button id="safety-center-play" class="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/35 hover:bg-slate-950/20 transition-all group">
                        <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-600/95 group-hover:scale-110 transition-transform flex items-center justify-center shadow-2xl shadow-blue-500/40 border-2 border-white/40">
                            <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        </div>
                    </button>

                    <!-- Animated SVG Stage -->
                    <div id="safety-svg-stage" class="w-full h-[330px] sm:h-[390px] flex items-center justify-center p-2">
                        <!-- 60fps SVG Scene -->
                    </div>

                    <!-- Live Subtitle Bar -->
                    <div id="safety-subtitle-bar" class="px-4 py-2.5 bg-black/80 border-t border-slate-800 text-center text-xs sm:text-sm font-semibold text-amber-200 min-h-[46px] flex items-center justify-center">
                        Nhấn nút Play (▶) để xem video mô phỏng.
                    </div>
                </div>

                <!-- Video Control Bar -->
                <div class="p-3 sm:p-4 bg-slate-950 border-t border-slate-800 space-y-2.5">
                    <div class="flex items-center gap-3">
                        <span id="safety-time-cur" class="text-xs font-mono text-slate-300 w-11 text-right">00:00</span>
                        <input type="range" id="safety-timeline" min="0" max="1000" value="0" class="flex-grow accent-blue-500 cursor-pointer h-2 rounded-lg">
                        <span id="safety-time-dur" class="text-xs font-mono text-slate-400 w-11">00:12</span>
                    </div>

                    <div class="flex items-center justify-between flex-wrap gap-2">
                        <div class="flex items-center gap-2">
                            <button id="safety-btn-play" class="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-bold flex items-center gap-1.5 transition-colors">
                                ▶ Phát Video
                            </button>
                            <button id="safety-btn-replay" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition-colors">
                                ↺ Phát lại
                            </button>
                        </div>

                        <div class="flex items-center gap-1.5 text-xs">
                            <span class="text-slate-400 font-semibold mr-1">Tốc độ:</span>
                            <button class="sv-speed px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold hover:bg-slate-700" data-spd="0.5">0.5x</button>
                            <button class="sv-speed px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold" data-spd="1">1x</button>
                            <button class="sv-speed px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold hover:bg-slate-700" data-spd="1.5">1.5x</button>
                            <button class="sv-speed px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold hover:bg-slate-700" data-spd="2">2x</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- FULL SUMMARY REFERENCE TABLE FOR CURRENT CATEGORY -->
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                <h4 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mb-3">
                    📋 Bảng Tổng Hợp Tất Cả Trường Hợp Thuộc Mục Đang Chọn (Nhấn vào từng dòng để phát Video)
                </h4>
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs sm:text-sm">
                        <thead>
                            <tr class="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-700">
                                <th class="py-2.5 px-3 font-extrabold">Cấp điện áp / Phạm vi</th>
                                <th class="py-2.5 px-3 font-extrabold">Loại dây / Điều kiện</th>
                                <th class="py-2.5 px-3 font-extrabold">Khoảng cách tối thiểu</th>
                                <th class="py-2.5 px-3 font-extrabold">Mô tả quy định</th>
                            </tr>
                        </thead>
                        <tbody id="safety-ref-tbody" class="divide-y divide-slate-200 dark:divide-slate-700">
                            <!-- Rendered by JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderCategoryTabs() {
        const wrap = document.getElementById("safety-cat-tabs");
        if (!wrap) return;

        wrap.innerHTML = SAFETY_REGULATIONS_DATA.categories.map(cat => {
            const active = cat.id === this.state.categoryId;
            return `
                <button class="sc-cat-btn px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                    active
                        ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20"
                        : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-500"
                }" data-cat-id="${cat.id}">
                    ${cat.shortTitle}
                </button>
            `;
        }).join("");

        wrap.querySelectorAll(".sc-cat-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const catId = btn.getAttribute("data-cat-id");
                const cat = SAFETY_REGULATIONS_DATA.categories.find(c => c.id === catId);
                if (!cat) return;
                this.state.categoryId = catId;
                this.state.caseId = cat.cases[0].id;
                this.renderCategoryTabs();
                this.renderSubCaseButtons();
                this.restartVideo();
            });
        });
    },

    renderSubCaseButtons() {
        const cat = this.getActiveCategory();
        const titleEl = document.getElementById("safety-cat-title");
        const countEl = document.getElementById("safety-case-count");
        const listEl = document.getElementById("safety-subcase-list");
        const tbodyEl = document.getElementById("safety-ref-tbody");

        if (titleEl) titleEl.textContent = cat.title;
        if (countEl) countEl.textContent = `${cat.cases.length} trường hợp`;

        if (listEl) {
            listEl.innerHTML = cat.cases.map(cs => {
                const active = cs.id === this.state.caseId;
                return `
                    <button class="sc-case-btn px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                        active
                            ? "bg-amber-500 text-slate-950 border-amber-500 shadow-md"
                            : "bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-500"
                    }" data-case-id="${cs.id}">
                        🎬 ${cs.label}
                    </button>
                `;
            }).join("");

            listEl.querySelectorAll(".sc-case-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    this.state.caseId = btn.getAttribute("data-case-id");
                    this.renderSubCaseButtons();
                    this.restartVideo();
                });
            });
        }

        if (tbodyEl) {
            tbodyEl.innerHTML = cat.cases.map(cs => {
                const active = cs.id === this.state.caseId;
                return `
                    <tr class="cursor-pointer transition-colors ${active ? 'bg-amber-50 dark:bg-amber-950/30' : 'hover:bg-slate-50 dark:hover:bg-slate-700/30'}" data-row-case="${cs.id}">
                        <td class="py-2.5 px-3 font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">${cs.voltage}</td>
                        <td class="py-2.5 px-3 font-semibold">${cs.wire}</td>
                        <td class="py-2.5 px-3 font-mono font-black text-red-600 dark:text-red-400 whitespace-nowrap">${cs.min} ${cs.unit}</td>
                        <td class="py-2.5 px-3 text-slate-700 dark:text-slate-300">${cs.desc}</td>
                    </tr>
                `;
            }).join("");

            tbodyEl.querySelectorAll("tr[data-row-case]").forEach(row => {
                row.addEventListener("click", () => {
                    this.state.caseId = row.getAttribute("data-row-case");
                    this.renderSubCaseButtons();
                    this.restartVideo();
                });
            });
        }
    },

    bindEvents() {
        document.getElementById("safety-btn-play").addEventListener("click", () => this.togglePlay());
        document.getElementById("safety-center-play").addEventListener("click", () => this.togglePlay());
        document.getElementById("safety-btn-replay").addEventListener("click", () => this.restartVideo());

        document.getElementById("safety-timeline").addEventListener("input", (e) => {
            this.pauseVideo();
            this.state.progress = parseInt(e.target.value, 10) / 1000;
            this.renderFrame();
        });

        document.querySelectorAll(".sv-speed").forEach(btn => {
            btn.addEventListener("click", () => {
                this.state.speed = parseFloat(btn.getAttribute("data-spd"));
                document.querySelectorAll(".sv-speed").forEach(b => {
                    b.className = "sv-speed px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-bold hover:bg-slate-700";
                });
                btn.className = "sv-speed px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold";
            });
        });
    },

    togglePlay() {
        if (this.state.isPlaying) {
            this.pauseVideo();
        } else {
            if (this.state.progress >= 0.999) this.state.progress = 0;
            this.state.isPlaying = true;
            this.state.lastTimestamp = null;
            this.updatePlayButtons();
            this.loop(performance.now());
        }
    },

    pauseVideo() {
        this.state.isPlaying = false;
        if (this.state.rafId) cancelAnimationFrame(this.state.rafId);
        this.updatePlayButtons();
    },

    restartVideo() {
        this.pauseVideo();
        this.state.progress = 0;
        this.togglePlay();
    },

    updatePlayButtons() {
        const btnPlay = document.getElementById("safety-btn-play");
        const centerPlay = document.getElementById("safety-center-play");
        if (btnPlay) btnPlay.textContent = this.state.isPlaying ? "⏸ Tạm dừng" : "▶ Phát Video";
        if (centerPlay) centerPlay.classList.toggle("hidden", this.state.isPlaying || this.state.progress > 0);
    },

    loop(timestamp) {
        if (!this.state.isPlaying) return;
        if (!this.state.lastTimestamp) this.state.lastTimestamp = timestamp;
        const dt = (timestamp - this.state.lastTimestamp) / 1000;
        this.state.lastTimestamp = timestamp;

        this.state.progress += (dt * this.state.speed) / this.state.duration;
        if (this.state.progress >= 1.0) {
            this.state.progress = 1.0;
            this.renderFrame();
            this.pauseVideo();
            return;
        }

        this.renderFrame();
        this.state.rafId = requestAnimationFrame((ts) => this.loop(ts));
    },

    renderFrame() {
        const cat = this.getActiveCategory();
        const cs = this.getActiveCase();
        const minSafe = cs.min;
        const p = this.state.progress;

        // Cập nhật tiêu đề video
        const tagEl = document.getElementById("safety-video-tag");
        const titleEl = document.getElementById("safety-video-title");
        const reqEl = document.getElementById("safety-video-req");
        if (tagEl) tagEl.textContent = cat.id.toUpperCase();
        if (titleEl) titleEl.textContent = `${cs.voltage} • ${cs.wire}`;
        if (reqEl) reqEl.textContent = `Khoảng cách quy định: = ${minSafe} ${cs.unit}`;

        // Đường cong khoảng cách theo thời gian video: từ an toàn (1.7x) -> vi phạm -> vùng phóng điện (0.35x)
        const startDist = minSafe * 1.75;
        const endDist = minSafe * 0.30;
        const moveT = Math.min(1, Math.max(0, (p - 0.05) / 0.60));
        const d = startDist - (startDist - endDist) * moveT;

        const arcThreshold = minSafe * 0.65;
        let status = "safe";
        if (d < arcThreshold) status = "danger";
        else if (d < minSafe) status = "warning";

        // Update timeline & clocks
        const timeline = document.getElementById("safety-timeline");
        const curTime = document.getElementById("safety-time-cur");
        if (timeline) timeline.value = Math.round(p * 1000);
        if (curTime) {
            const sec = Math.floor(p * this.state.duration);
            curTime.textContent = `00:${sec < 10 ? "0" + sec : sec}`;
        }

        const badge = document.getElementById("safety-badge-live");
        const telem = document.getElementById("safety-telemetry-dist");
        const subBar = document.getElementById("safety-subtitle-bar");
        const dFmt = minSafe >= 10 ? d.toFixed(1) : d.toFixed(2);

        if (telem) telem.textContent = `d = ${dFmt} m | Quy định = ${minSafe} m`;

        if (badge) {
            if (status === "safe") {
                badge.className = "px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white";
                badge.textContent = "✓ AN TOÀN";
            } else if (status === "warning") {
                badge.className = "px-3 py-1 rounded-full text-xs font-black bg-amber-500 text-slate-950 animate-pulse";
                badge.textContent = "⚠ VI PHẠM HÀNH LANG";
            } else {
                badge.className = "px-3 py-1 rounded-full text-xs font-black bg-red-600 text-white animate-pulse shadow-lg shadow-red-600/50";
                badge.textContent = cat.sceneType === "underground_cable" ? "💥 CHẠM CHẬP / ĐỨT CÁP NGẦM!" : "⚡ PHÓNG ĐIỆN HỒ QUANG!";
            }
        }

        if (subBar) {
            if (status === "safe") {
                subBar.className = "px-4 py-2.5 bg-black/80 border-t border-slate-800 text-center text-xs sm:text-sm font-semibold text-emerald-300 min-h-[46px] flex items-center justify-center";
                subBar.textContent = `[An toàn] ${cs.voltage} (${cs.wire}): Khoảng cách d = ${dFmt} m (Quy định = ${minSafe} m) — Đảm bảo an toàn điện.`;
            } else if (status === "warning") {
                subBar.className = "px-4 py-2.5 bg-amber-950/90 border-t border-amber-700 text-center text-xs sm:text-sm font-bold text-amber-200 min-h-[46px] flex items-center justify-center";
                subBar.textContent = `[CẢNH BÁO] Đã vi phạm giới hạn ${minSafe} m (d = ${dFmt} m)! Mất hành lang bảo vệ, nguy cơ sự cố cực cao.`;
            } else {
                subBar.className = "px-4 py-2.5 bg-red-950/95 border-t border-red-600 text-center text-xs sm:text-sm font-extrabold text-red-200 min-h-[46px] flex items-center justify-center";
                subBar.textContent = cat.sceneType === "underground_cable"
                    ? `[SỰ CỐ NGHIÊM TRỌNG] Xâm phạm sâu hành lang cáp ngầm (${dFmt} m < ${minSafe} m) gây phá hủy vỏ cách điện, ngắn mạch nổ cáp!`
                    : `[PHÓNG ĐIỆN HỒ QUANG] Ở ${dFmt} m (< ${minSafe} m), điện trường đánh thủng không khí! Hồ quang phóng thẳng gây giật điện & cháy nổ!`;
            }
        }

        const stage = document.getElementById("safety-svg-stage");
        if (stage) {
            stage.innerHTML = this.renderSceneSvg(cat, cs, status, d, p);
        }
    },

    renderSceneSvg(cat, cs, status, d, p) {
        const minSafe = cs.min;
        const sc = cat.sceneType;
        const flicker = Math.sin(p * 180) > 0;
        const a1 = Math.round(Math.sin(p * 240) * 10);
        const a2 = Math.round(Math.cos(p * 310) * 12);
        const ratio = Math.min(1.8, Math.max(0.2, d / minSafe)); // 1.0 = exactly at safe boundary

        // 1. CÁP ĐIỆN NGẦM (MỤC 3b)
        if (sc === "underground_cable") {
            const cableX = 270;
            const cableY = cs.mode === "water" ? 275 : 245;
            const safeHalfPx = 95;
            const curPx = Math.round(ratio * safeHalfPx);
            const toolX = cableX - curPx;

            const arc = status === "danger" ? `
                <g class="arc-flash-anim">
                    <circle cx="${cableX - 15}" cy="${cableY}" r="${flicker ? 26 : 16}" fill="#ef4444" opacity="0.75"/>
                    <circle cx="${cableX - 15}" cy="${cableY}" r="10" fill="#fef08a"/>
                    <path d="M ${cableX} ${cableY} L ${toolX + 10} ${cableY - 25} L ${toolX} ${cableY - 5}" stroke="#facc15" stroke-width="5" fill="none"/>
                </g>
            ` : "";

            if (cs.mode === "water") {
                return `
                    <svg viewBox="0 0 540 330" class="w-full h-full">
                        <rect x="0" y="95" width="540" height="190" fill="#0369a1" opacity="0.55"/>
                        <rect x="0" y="285" width="540" height="45" fill="#475569"/>
                        <!-- Cable on riverbed/seabed -->
                        <line x1="20" y1="${cableY}" x2="520" y2="${cableY}" stroke="#f59e0b" stroke-width="7"/>
                        <circle cx="${cableX}" cy="${cableY}" r="9" fill="#ef4444"/>
                        <text x="${cableX}" y="${cableY + 26}" text-anchor="middle" font-size="11" fill="#fde047">⚡ Tuyến cáp ngầm dưới nước</text>
                        <!-- Safe Zone -->
                        <line x1="${cableX - safeHalfPx}" y1="60" x2="${cableX - safeHalfPx}" y2="290" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
                        <text x="${cableX - safeHalfPx}" y="50" text-anchor="middle" font-size="11" fill="#fbbf24">Hành lang (${minSafe} m)</text>
                        <!-- Ship & Anchor -->
                        <polygon points="${toolX - 45},80 ${toolX + 45},80 ${toolX + 32},105 ${toolX - 32},105" fill="#e2e8f0"/>
                        <rect x="${toolX - 15}" y="60" width="30" height="20" fill="#ef4444"/>
                        <line x1="${toolX}" y1="105" x2="${toolX}" y2="${cableY - 12}" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="4 3"/>
                        <text x="${toolX}" y="${cableY - 18}" text-anchor="middle" font-size="11" fill="#bae6fd">⚓ Mỏ neo tàu</text>
                        ${arc}
                    </svg>
                `;
            }

            return `
                <svg viewBox="0 0 540 330" class="w-full h-full">
                    <rect x="0" y="130" width="540" height="200" fill="#451a03" opacity="0.65"/>
                    <line x1="0" y1="130" x2="540" y2="130" stroke="#78350f" stroke-width="3"/>
                    <!-- Underground Cable -->
                    <circle cx="${cableX}" cy="${cableY}" r="14" fill="#dc2626" stroke="#fde047" stroke-width="3"/>
                    <text x="${cableX}" y="${cableY + 34}" text-anchor="middle" font-size="11" fill="#fde047">⚡ Cáp điện ngầm</text>
                    <!-- Safe Boundary -->
                    <line x1="${cableX - safeHalfPx}" y1="45" x2="${cableX - safeHalfPx}" y2="295" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
                    <text x="${cableX - safeHalfPx}" y="35" text-anchor="middle" font-size="11" fill="#fbbf24">Ranh giới (${minSafe} m)</text>
                    <!-- Excavator Bucket -->
                    <line x1="${toolX - 60}" y1="70" x2="${toolX}" y2="${cableY - 10}" stroke="#eab308" stroke-width="10" stroke-linecap="round"/>
                    <polygon points="${toolX - 10},${cableY - 15} ${toolX + 18},${cableY - 5} ${toolX + 6},${cableY + 18}" fill="#ca8a04"/>
                    <text x="${toolX - 35}" y="58" text-anchor="middle" font-size="11" fill="#fde047">🚜 Máy đào đất</text>
                    ${arc}
                </svg>
            `;
        }

        // 2. DÂY VÕNG CỰC ĐẠI KHU DÂN CƯ (MỤC 2c) hoặc GIAO CHÉO (MỤC 4) hoặc THI CÔNG (MỤC 2b) hoặc CHIỀU CAO HÀNH LANG (3a height)
        if (sc === "ground_sag" || sc === "crossing" || sc === "construction" || (sc === "corridor_overhead" && cs.mode === "height")) {
            const wireY = 72;
            const safeGapPx = 115;
            const gapPx = Math.min(205, Math.max(22, ratio * safeGapPx));
            const objTopY = wireY + gapPx;
            const safeY = wireY + safeGapPx;
            const targetX = sc === "crossing" ? (70 + Math.min(200, p * 300)) : 270;

            const arcSvg = status === "danger" ? `
                <g class="arc-flash-anim">
                    <path d="M ${targetX} ${wireY + 3} L ${targetX + a1} ${wireY + gapPx * 0.32} L ${targetX - a2} ${wireY + gapPx * 0.64} L ${targetX} ${objTopY}"
                          stroke="#facc15" stroke-width="${flicker ? 6 : 4}" fill="none" stroke-linecap="round"/>
                    <path d="M ${targetX} ${wireY + 3} L ${targetX + a1} ${wireY + gapPx * 0.32} L ${targetX - a2} ${wireY + gapPx * 0.64} L ${targetX} ${objTopY}"
                          stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>
                    <circle cx="${targetX}" cy="${objTopY}" r="${flicker ? 14 : 9}" fill="#ef4444" opacity="0.8"/>
                </g>
            ` : "";

            let objSvg = "";
            if (sc === "construction") {
                objSvg = `
                    <line x1="135" y1="295" x2="270" y2="${objTopY}" stroke="#eab308" stroke-width="11" stroke-linecap="round"/>
                    <rect x="95" y="262" width="60" height="33" rx="5" fill="#ca8a04"/>
                    <circle cx="108" cy="298" r="8" fill="#0f172a"/>
                    <circle cx="140" cy="298" r="8" fill="#0f172a"/>
                    <text x="270" y="${objTopY - 10}" text-anchor="middle" font-size="11" fill="#fde047">🏗️ Cần cẩu / Thiết bị thi công</text>
                `;
            } else if (sc === "ground_sag" || (sc === "corridor_overhead" && cs.mode === "height")) {
                objSvg = `
                    <polygon points="210,${objTopY + 35} 270,${objTopY} 330,${objTopY + 35}" fill="#dc2626"/>
                    <rect x="220" y="${objTopY + 35}" width="100" height="${Math.max(20, 295 - (objTopY + 35))}" fill="#e2e8f0"/>
                    <text x="270" y="${objTopY - 8}" text-anchor="middle" font-size="11" fill="#fde047">${sc === 'ground_sag' ? '🏫 Công trình khu dân cư' : '🏢 Đỉnh công trình'}</text>
                `;
            } else if (cs.mode === "railway") {
                objSvg = `
                    <rect x="${targetX - 65}" y="${objTopY}" width="130" height="${Math.max(26, 295 - objTopY)}" rx="5" fill="#e11d48"/>
                    <rect x="${targetX - 50}" y="${objTopY + 8}" width="25" height="14" fill="#bae6fd"/>
                    <rect x="${targetX - 15}" y="${objTopY + 8}" width="25" height="14" fill="#bae6fd"/>
                    <rect x="${targetX + 20}" y="${objTopY + 8}" width="25" height="14" fill="#bae6fd"/>
                    <text x="${targetX}" y="${objTopY - 8}" text-anchor="middle" font-size="11" fill="#fda4af">🚆 Tàu hỏa / Đường sắt</text>
                `;
            } else if (cs.mode === "waterway") {
                objSvg = `
                    <rect x="0" y="275" width="540" height="55" fill="#0284c7" opacity="0.5"/>
                    <polygon points="${targetX - 55},278 ${targetX + 55},278 ${targetX + 42},295 ${targetX - 42},295" fill="#f8fafc"/>
                    <line x1="${targetX}" y1="278" x2="${targetX}" y2="${objTopY}" stroke="#eab308" stroke-width="5"/>
                    <text x="${targetX}" y="${objTopY - 8}" text-anchor="middle" font-size="11" fill="#7dd3fc">🚢 Cột buồm / Xà lan</text>
                `;
            } else {
                objSvg = `
                    <rect x="${targetX - 50}" y="${objTopY}" width="100" height="${Math.max(24, 295 - objTopY)}" rx="6" fill="#2563eb"/>
                    <rect x="${targetX - 40}" y="${objTopY + 6}" width="32" height="16" rx="3" fill="#bae6fd"/>
                    <circle cx="${targetX - 30}" cy="296" r="8" fill="#0f172a"/>
                    <circle cx="${targetX + 30}" cy="296" r="8" fill="#0f172a"/>
                    <text x="${targetX}" y="${objTopY - 8}" text-anchor="middle" font-size="11" fill="#93c5fd">🚛 Xe tải đường bộ</text>
                `;
            }

            return `
                <svg viewBox="0 0 540 330" class="w-full h-full">
                    <rect x="0" y="295" width="540" height="35" fill="#334155"/>
                    <path d="M 40 295 L 55 40 L 70 295" stroke="#64748b" stroke-width="3" fill="none"/>
                    <path d="M 470 295 L 485 40 L 500 295" stroke="#64748b" stroke-width="3" fill="none"/>
                    <path d="M 55 72 Q 270 80 485 72" stroke="${status === 'danger' ? '#ef4444' : '#f87171'}" stroke-width="4" fill="none"/>
                    <text x="270" y="46" text-anchor="middle" font-size="13" fill="#fca5a5">⚡ Dây ${cs.voltage} (${cs.wire})</text>
                    <line x1="80" y1="${safeY}" x2="460" y2="${safeY}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
                    <text x="455" y="${safeY - 6}" text-anchor="end" font-size="11" fill="#fbbf24">Chuẩn tối thiểu: ${minSafe} m</text>
                    ${objSvg}
                    ${arcSvg}
                </svg>
            `;
        }

        // 3. FLYCAM / DRONE (MỤC 6)
        if (sc === "drone") {
            const poleX = 110;
            const safePx = 220;
            const droneX = poleX + Math.min(390, Math.max(36, ratio * safePx));
            const droneY = 125 + Math.sin(p * 25) * 6;
            const safeX = poleX + safePx;

            const arcSvg = status === "danger" ? `
                <g class="arc-flash-anim">
                    <path d="M ${poleX + 12} 112 L ${(poleX + droneX) / 2} ${112 + a1} L ${droneX - 16} ${droneY}" stroke="#facc15" stroke-width="4" fill="none"/>
                    <circle cx="${droneX}" cy="${droneY}" r="14" fill="#ef4444" opacity="0.7"/>
                </g>
            ` : "";

            return `
                <svg viewBox="0 0 540 330" class="w-full h-full">
                    <rect x="0" y="295" width="540" height="35" fill="#334155"/>
                    <rect x="${poleX - 8}" y="70" width="16" height="225" fill="#64748b"/>
                    <line x1="${poleX - 35}" y1="112" x2="${poleX + 35}" y2="112" stroke="#94a3b8" stroke-width="5"/>
                    <circle cx="${poleX + 12}" cy="112" r="6" fill="#ef4444"/>
                    <text x="${poleX}" y="52" text-anchor="middle" font-size="12" fill="#fca5a5">⚡ ${cs.voltage}</text>
                    <rect x="${poleX}" y="30" width="${safePx}" height="265" fill="#ef4444" opacity="0.12"/>
                    <line x1="${safeX}" y1="30" x2="${safeX}" y2="295" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
                    <text x="${safeX}" y="22" text-anchor="middle" font-size="11" fill="#fbbf24">Vùng cấm bay (${minSafe} m)</text>
                    <g transform="translate(${droneX}, ${droneY})">
                        <line x1="-22" y1="-6" x2="22" y2="-6" stroke="#cbd5e1" stroke-width="3"/>
                        <rect x="-12" y="-4" width="24" height="10" rx="4" fill="#38bdf8"/>
                        <text x="0" y="24" text-anchor="middle" font-size="11" fill="#7dd3fc">🛸 Flycam / Drone</text>
                    </g>
                    ${arcSvg}
                </svg>
            `;
        }

        // 4. NHÀ Ở (2a, 5b), CÂY XANH / HOA MÀU (5a), HÀNH LANG RỘNG (3a width), TRẠM ĐIỆN (3c)
        const wireX = 120;
        const wireY = 105;
        const safePx = 155;
        const gapPx = Math.min(285, Math.max(24, ratio * safePx));
        const objLeftX = wireX + gapPx;
        const safeLineX = wireX + safePx;
        const isInsulated = cs.wire.toLowerCase().includes("bọc");

        const arcSvg = status === "danger" ? `
            <g class="arc-flash-anim">
                <path d="M ${wireX + 5} ${wireY + 10} L ${wireX + gapPx * 0.35} ${wireY + a1} L ${wireX + gapPx * 0.68} ${wireY + 18 + a2} L ${objLeftX} ${wireY + 16}"
                      stroke="#facc15" stroke-width="${flicker ? 6 : 4}" fill="none" stroke-linecap="round"/>
                <path d="M ${wireX + 5} ${wireY + 10} L ${wireX + gapPx * 0.35} ${wireY + a1} L ${wireX + gapPx * 0.68} ${wireY + 18 + a2} L ${objLeftX} ${wireY + 16}"
                      stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>
                <circle cx="${objLeftX}" cy="${wireY + 16}" r="${flicker ? 13 : 8}" fill="#ef4444" opacity="0.8"/>
            </g>
        ` : "";

        let objSvg = "";
        if (sc === "tree" && cs.mode === "crop") {
            objSvg = `
                <rect x="${objLeftX}" y="255" width="90" height="35" rx="4" fill="#15803d"/>
                <text x="${objLeftX + 45}" y="245" text-anchor="middle" font-size="11" fill="#86efac">🌾 Lúa & Hoa màu</text>
            `;
        } else if (sc === "tree" && cs.mode === "falling") {
            const angle = -Math.min(55, (1 - ratio / 1.8) * 65);
            objSvg = `
                <g transform="rotate(${angle} ${objLeftX + 45} 290)">
                    <rect x="${objLeftX + 38}" y="160" width="14" height="130" fill="#78350f"/>
                    <circle cx="${objLeftX + 45}" cy="130" r="42" fill="#16a34a"/>
                </g>
                <text x="${objLeftX + 45}" y="312" text-anchor="middle" font-size="11" fill="#86efac">🌳 Cây ngoài HL ngã đổ</text>
            `;
        } else if (sc === "tree") {
            objSvg = `
                <rect x="${objLeftX + 38}" y="175" width="16" height="115" fill="#78350f"/>
                <circle cx="${objLeftX + 46}" cy="135" r="46" fill="#16a34a"/>
                <circle cx="${objLeftX + 22}" cy="150" r="28" fill="#22c55e"/>
                <circle cx="${objLeftX + 70}" cy="150" r="28" fill="#15803d"/>
                <text x="${objLeftX + 46}" y="310" text-anchor="middle" font-size="11" fill="#86efac">🌳 Cây xanh</text>
            `;
        } else if (sc === "substation") {
            objSvg = `
                <rect x="${objLeftX}" y="175" width="22" height="115" fill="#fbbf24"/>
                <circle cx="${objLeftX + 11}" cy="160" r="10" fill="#fbbf24"/>
                <text x="${objLeftX + 15}" y="310" text-anchor="middle" font-size="11" fill="#fde047">👷 Người / Thiết bị</text>
            `;
        } else {
            objSvg = `
                <polygon points="${objLeftX},135 ${objLeftX + 55},88 ${objLeftX + 110},135" fill="#dc2626"/>
                <rect x="${objLeftX + 10}" y="135" width="90" height="155" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
                <rect x="${objLeftX + 24}" y="158" width="24" height="24" fill="#38bdf8"/>
                <rect x="${objLeftX + 62}" y="158" width="24" height="24" fill="#38bdf8"/>
                <text x="${objLeftX + 55}" y="310" text-anchor="middle" font-size="11" fill="#e2e8f0">🏠 Nhà ở / Công trình</text>
            `;
        }

        const sourceSvg = sc === "substation"
            ? `
                <rect x="40" y="120" width="80" height="170" rx="6" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
                <text x="80" y="108" text-anchor="middle" font-size="12" fill="#fca5a5">⚡ Trạm ${cs.voltage}</text>
                ${cs.mode === "fence" ? `<line x1="130" y1="160" x2="130" y2="290" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="8 4"/>` : ""}
            `
            : `
                <rect x="65" y="60" width="14" height="230" fill="#64748b"/>
                <line x1="40" y1="105" x2="120" y2="105" stroke="#94a3b8" stroke-width="5"/>
                <circle cx="${wireX}" cy="${wireY + 10}" r="7" fill="${isInsulated ? '#10b981' : '#ef4444'}" stroke="#ffffff" stroke-width="${isInsulated ? 2.5 : 0}"/>
                <text x="80" y="45" text-anchor="middle" font-size="12" fill="#fca5a5">⚡ ${cs.voltage} (${isInsulated ? 'Dây bọc' : 'Dây trần'})</text>
            `;

        return `
            <svg viewBox="0 0 540 330" class="w-full h-full">
                <rect x="0" y="290" width="540" height="40" fill="#334155"/>
                ${sourceSvg}
                <line x1="${safeLineX}" y1="32" x2="${safeLineX}" y2="290" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
                <text x="${safeLineX}" y="22" text-anchor="middle" font-size="11" fill="#fbbf24">Tối thiểu: ${minSafe} m</text>
                ${objSvg}
                ${arcSvg}
            </svg>
        `;
    }
};
