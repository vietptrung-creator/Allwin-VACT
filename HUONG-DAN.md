# ALLWIN_V-ACT – Hướng dẫn

## Địa chỉ

- Trang học sinh (đang xây): `https://vietptrung-creator.github.io/web-ngu-phap/`
- Trang nhập bài tập của giáo viên: `https://vietptrung-creator.github.io/web-ngu-phap/quan-tri.html`
- Dữ liệu: Google Sheet **Web ngu phap – Du lieu** trong Drive của Lu (Apps Script: *Web ngu phap API*)

## Các file

| File | Vai trò |
|---|---|
| `quan-tri.html` | Trang nhập bài tập |
| `js/cau-hinh.js` | Link Apps Script (đã điền sẵn) |
| `js/bai-hoc.js` | Khung 3 phần, 42 bài (kèm bài học trước) và các phần nhập bài tập |
| `js/doc-bai-tap.js` | Bộ đọc file Word / nội dung dán |
| `js/api.js`, `js/quan-tri.js`, `css/quan-tri.css` | Bộ máy của trang |
| `apps-script/Code.gs` | Bản sao mã Apps Script (bản đang chạy nằm trong Google Sheet) |
| `mau/mau-bai-tap-bai-1.docx` | File Word mẫu đúng định dạng |

## Tài khoản

Tài khoản nằm ở trang `TaiKhoan` của Google Sheet (chỉ Lu mở được). Mật khẩu không ghi trong repo này vì repo công khai.
Cột `VaiTro`: `gv` = giáo viên, `hs` = học sinh. Gõ chữ bất kỳ vào cột `TamKhoa` để khóa tài khoản.

## Nhập bài tập

1. Mở trang nhập bài tập, đăng nhập.
2. Chọn **Bài** và **Phần** (Khởi động / Luyện tập / Dạng đề THPT / Kho ôn thêm).
3. Tải file Word **hoặc** dán nội dung → **Đọc bài tập**.
4. Xem trước: bấm phương án để đổi đáp án, sửa đề và giải thích, chọn **Ôn lại khi sai**.
5. Chọn *Thêm vào* hoặc *Thay toàn bộ phần này* → **Lưu lên web**.

## Định dạng bài tập (giống file OLM)

```
[DIV]Mark the letter A, B, C or D to indicate the correct answer.
Question 1: [TH] My mother looks ____ today.
A. happily	B. happiness	C. happy	D. happen
Hướng dẫn giải: Sau look/feel/seem dùng tính từ.
Ôn lại: bài 2
```

- Câu bắt đầu bằng `Question 1:` hoặc `Câu 1:`. Mức độ `[NB] [TH] [VD] [VDC]` ngay sau.
- Đáp án, chọn **một** cách: gạch chân chữ cái (file Word) · `*C.` · dòng `Đáp án: C` · bảng `ĐÁP ÁN` cuối file (`1A 2-C 3.B`).
- Bài đọc: `[DIV][FIX]` + lời chỉ dẫn, các dòng tiếp theo là bài đọc, rồi đến câu hỏi.
- Phương án đặt trong bảng 4 cột của Word cũng đọc được.
- Chưa hỗ trợ: câu Đúng/Sai `[TF]`, câu trả lời ngắn, hình ảnh.

## Khi sửa mã Apps Script

Sửa xong phải vào **Triển khai → Quản lý các tùy chọn triển khai → ✏ → Phiên bản: Phiên bản mới → Triển khai** thì mới có hiệu lực (link giữ nguyên).
