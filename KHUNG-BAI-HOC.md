# ALLWIN_V-ACT – Khung chung cho mọi bài học

Bản chốt ngày 03/12/2026. Áp dụng cho cả 42 bài, chia 3 phần (danh sách bài nằm trong `js/bai-hoc.js`).
File mẫu để soạn bài mới: `js/noi-dung/_mau-bai.js`.

## 1. Bảy bước của một bài (khoảng 30–40 phút)

| Bước | Nội dung | Định lượng |
|---|---|---|
| Thẻ bài (trang lộ trình) | Học trước · Dễ nhầm · Gặp lại ở | 1 dòng mỗi mục |
| 1. Khởi động | Mục tiêu bài học + câu gọi lại bài nền (sai từ 2 câu → gợi ý ôn bài nền) | 3 mục tiêu · 3 câu |
| 2. Khám phá | Đoạn mẫu có nút 🔊, cấu trúc in đậm + 1 câu hỏi để học sinh tự phát hiện quy tắc (gợi ý giấu sẵn) | Theo phần (bảng 2) |
| 3. Lý thuyết | 2–4 mục nhỏ. Mỗi mục: **Quy tắc → Ví dụ mẫu → Ví dụ song sinh** | 2–4 mục |
| 4. Phân biệt | Bảng 2 cột so với bài dễ nhầm + hộp "Bẫy hay gặp" | 3–4 dòng · 2–3 bẫy |
| 5. Luyện tập | Câu tăng dần độ khó; mỗi câu có hướng dẫn giải 1 dòng, thêm "Ôn lại: bài X" khi lỗi thuộc bài nền | **15 câu**, cần đạt 70% |
| 6. Dạng đề THPT | Câu đúng dạng đề thi | 3–5 câu theo phần |
| 7. Tổng kết | Ghi nhớ + bài tiếp theo + nơi gặp lại cấu trúc | 3–4 dòng |
| Kho ôn thêm | Làm sau khi học xong | Khoảng 10 câu, bài nào cũng có |
| Ôn nhanh | Bảng tóm tắt hiện ra khi truy gốc lỗi | 2 dòng |

**Ví dụ song sinh:** câu cùng cấu trúc với ví dụ mẫu, chỉ thay từ. Học sinh tự chọn đáp án (2–4 phương án), web báo đúng/sai và giải thích ngay. Trả lời xong (đúng hay sai) thì mục sau mới hiện. Làm hết các mục mới bấm "Tiếp" được. Bước đã học xong thì mở sẵn mọi mục.

## 2. Định lượng theo phần

| | Phần 1 · Nền tảng | Phần 2 · Trung cấp | Phần 3 · Nâng cao |
|---|---|---|---|
| Đoạn khám phá | Hội thoại ngắn, 4 câu | Đoạn văn đời sống, 5–6 câu | Đoạn văn học thuật, 6–8 câu |
| Độ dài câu ví dụ | 6–10 từ | 10–15 từ | 15–25 từ |
| Luyện tập 15 câu (NB–TH–VD) | 6–6–3 | 4–6–5 | 3–6–6 (có VDC) |
| Dạng đề THPT | 3 câu + 1 đoạn điền từ ngắn | 4 câu: điền từ, viết lại câu | 5 câu, có 2 câu dạng V-ACT |

## 3. Quy ước trình bày

- Giải thích bằng tiếng Việt, ví dụ bằng tiếng Anh, chủ đề đời sống học sinh. Font Arial.
- Màu từ loại: `tl-n` danh từ, `tl-v` động từ, `tl-adj` tính từ, `tl-adv` trạng từ. Các bài về thì thêm màu cho trợ động từ (*do/does/did, have, be, will*).
- Mức độ câu hỏi theo OLM: `[NB] [TH] [VD] [VDC]`.
- Không dùng nhân vật dẫn truyện, không trang trí bằng biểu tượng.

## 4. Quy trình mỗi bài

1. Claude soạn đủ 7 bước trong chat.
2. Lu duyệt, sửa, chốt.
3. Claude đưa phần giảng bài lên web (`js/noi-dung/bai-XX.js` + 1 dòng `<script>` trong `index.html`).
4. Bài tập (Khởi động, Luyện tập, Dạng đề THPT, Kho ôn thêm) nhập qua trang quản trị vào Google Sheet: Lu tự nhập, hoặc gửi Claude nhập giúp.
