/* Khung nội dung ALLWIN_V-ACT: 3 phần, 42 bài.
   - hocTruoc: các bài nền (dùng cho "Học trước" và truy gốc lỗi).
   - Bài nào có file js/noi-dung/bai-XX.js thì mở; chưa có thì hiện "Sắp mở". */
const CAP_DO = [
  { so: 1, ten: "Nền tảng",  trinhDo: "A1 – A2",                tu: 1,  den: 12 },
  { so: 2, ten: "Trung cấp", trinhDo: "B1 · thông hiểu đề THPT", tu: 13, den: 26 },
  { so: 3, ten: "Nâng cao",  trinhDo: "B2 – C1 · 8+ và V-ACT",   tu: 27, den: 42 },
  /* Chuyên đề bổ trợ: mã bài từ 101 trở đi, nằm ngoài lộ trình 42 bài */
  { so: 4, ten: "Chuyên đề bổ trợ", trinhDo: "từ vựng · THPT và V-ACT", tu: 101, den: 199, nhanPhan: "Chuyên đề" }
];

const DANH_SACH_BAI = [
  /* ---------- Phần 1 – Nền tảng ---------- */
  { so: 1,  ten: "Từ loại và vị trí từ",                        hocTruoc: [] },
  { so: 2,  ten: "Cấu trúc câu S–V–O, động từ to be",           hocTruoc: [1] },
  { so: 3,  ten: "Danh từ đếm được, không đếm được",            hocTruoc: [1] },
  { so: 4,  ten: "Mạo từ a / an / the",                         hocTruoc: [3] },
  { so: 5,  ten: "Đại từ và tính từ sở hữu",                    hocTruoc: [1, 2] },
  { so: 6,  ten: "Hiện tại đơn",                                hocTruoc: [2] },
  { so: 7,  ten: "Hiện tại tiếp diễn",                          hocTruoc: [2, 6] },
  { so: 8,  ten: "Quá khứ đơn",                                 hocTruoc: [6] },
  { so: 9,  ten: "Tương lai: will / be going to",               hocTruoc: [7] },
  { so: 10, ten: "Câu hỏi và phủ định",                         hocTruoc: [6, 8] },
  { so: 11, ten: "Giới từ thời gian, nơi chốn",                 hocTruoc: [1] },
  { so: 12, ten: "So sánh hơn, so sánh nhất",                   hocTruoc: [1] },

  /* ---------- Phần 2 – Trung cấp ---------- */
  { so: 13, ten: "Hiện tại hoàn thành",                         hocTruoc: [8] },
  { so: 14, ten: "Quá khứ tiếp diễn",                           hocTruoc: [7, 8] },
  { so: 15, ten: "Quá khứ hoàn thành",                          hocTruoc: [8, 13] },
  { so: 16, ten: "Phối hợp thì và mệnh đề thời gian",           hocTruoc: [9, 14, 15] },
  { so: 17, ten: "Động từ khuyết thiếu",                        hocTruoc: [6, 10] },
  { so: 18, ten: "To V và V-ing",                               hocTruoc: [1, 17] },
  { so: 19, ten: "Bị động (các thì cơ bản)",                    hocTruoc: [6, 8, 13] },
  { so: 20, ten: "Mệnh đề quan hệ",                             hocTruoc: [5] },
  { so: 21, ten: "Câu điều kiện loại 0, 1, 2",                  hocTruoc: [6, 8, 9] },
  { so: 22, ten: "Lượng từ",                                    hocTruoc: [3] },
  { so: 23, ten: "Liên từ",                                     hocTruoc: [2] },
  { so: 24, ten: "Mệnh đề trạng ngữ (because, although, so that)", hocTruoc: [23] },
  { so: 25, ten: "Câu gián tiếp dạng kể",                       hocTruoc: [8, 15] },
  { so: 26, ten: "Hòa hợp chủ ngữ – động từ",                   hocTruoc: [3, 6] },

  /* ---------- Phần 3 – Nâng cao ---------- */
  { so: 27, ten: "Điều kiện loại 3 và hỗn hợp",                 hocTruoc: [15, 21] },
  { so: 28, ten: "Wish / as if",                                hocTruoc: [15, 21] },
  { so: 29, ten: "Gián tiếp: câu hỏi, mệnh lệnh, động từ tường thuật", hocTruoc: [18, 25] },
  { so: 30, ten: "Rút gọn mệnh đề quan hệ",                     hocTruoc: [19, 20] },
  { so: 31, ten: "Rút gọn mệnh đề trạng ngữ bằng phân từ",      hocTruoc: [24, 30] },
  { so: 32, ten: "Modal perfect",                               hocTruoc: [13, 17] },
  { so: 33, ten: "Bị động nâng cao (It is said that…, have sth done)", hocTruoc: [19] },
  { so: 34, ten: "To V và V-ing nâng cao",                      hocTruoc: [18] },
  { so: 35, ten: "Mệnh đề danh từ",                             hocTruoc: [20, 29] },
  { so: 36, ten: "Từ nối nâng cao",                             hocTruoc: [23, 24] },
  { so: 37, ten: "So sánh nâng cao",                            hocTruoc: [12] },
  { so: 38, ten: "Đảo ngữ",                                     hocTruoc: [10, 27] },
  { so: 39, ten: "Câu chẻ",                                     hocTruoc: [20] },
  { so: 40, ten: "Giả định",                                    hocTruoc: [28] },
  { so: 41, ten: "Phân từ hoàn thành, cấu trúc tuyệt đối",      hocTruoc: [15, 31] },
  { so: 42, ten: "Danh hóa, tỉnh lược và văn phong học thuật",  hocTruoc: [1, 35] },

  /* ---------- Chuyên đề bổ trợ ---------- */
  { so: 101, nhan: "Chuyên đề 1", ten: "Từ dễ nhầm lẫn (Technology & Digital Life)", hocTruoc: [] }
];

/* Nhãn hiển thị: "Bài 5" hoặc "Chuyên đề 1" */
function nhanBai(b) { return b.nhan || "Bài " + b.so; }

const CAC_PHAN = [
  { ma: "khoi-dong", ten: "Bước 1 – Khởi động (câu gọi lại bài nền)" },
  { ma: "luyen-tap", ten: "Bước 5 – Luyện tập" },
  { ma: "de-thpt",   ten: "Bước 6 – Dạng đề THPT" },
  { ma: "on-them",   ten: "Kho ôn thêm" }
];
