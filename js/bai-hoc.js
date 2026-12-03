/* Danh sách bài học và các phần có thể nhập bài tập.
   Thêm cấp độ 2 sau này: thêm bài 13, 14... vào DANH_SACH_BAI. */
const CAP_DO = [
  { so: 1, ten: "Nền tảng",   trinhDo: "A1 – A2", tu: 1,  den: 12 },
  { so: 2, ten: "Trung cấp",  trinhDo: "B1",      tu: 13, den: 24 },
  { so: 3, ten: "Nâng cao",   trinhDo: "B2",      tu: 25, den: 36 },
  { so: 4, ten: "Chuyên sâu", trinhDo: "C1",      tu: 37, den: 42 }
];

const DANH_SACH_BAI = [
  { so: 1,  ten: "Từ loại và vị trí từ" },
  { so: 2,  ten: "Cấu trúc câu S–V–O, động từ to be" },
  { so: 3,  ten: "Danh từ đếm được, không đếm được" },
  { so: 4,  ten: "Mạo từ a / an / the" },
  { so: 5,  ten: "Đại từ và tính từ sở hữu" },
  { so: 6,  ten: "Hiện tại đơn" },
  { so: 7,  ten: "Hiện tại tiếp diễn" },
  { so: 8,  ten: "Quá khứ đơn" },
  { so: 9,  ten: "Tương lai: will / be going to" },
  { so: 10, ten: "Câu hỏi và phủ định" },
  { so: 11, ten: "Giới từ thời gian, nơi chốn" },
  { so: 12, ten: "So sánh hơn, so sánh nhất" }
];

const CAC_PHAN = [
  { ma: "khoi-dong", ten: "Bước 1 – Khởi động (câu gọi lại bài nền)" },
  { ma: "luyen-tap", ten: "Bước 5 – Luyện tập" },
  { ma: "de-thpt",   ten: "Bước 6 – Dạng đề THPT" },
  { ma: "on-them",   ten: "Kho ôn thêm" }
];
