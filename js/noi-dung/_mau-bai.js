/* =========================================================
   FILE MẪU – sao chép thành bai-XX.js rồi điền nội dung.
   Khung chung: xem KHUNG-BAI-HOC.md.
   Bước 1, 5, 6 lấy câu hỏi từ Google Sheet (phần khoi-dong, luyen-tap, de-thpt).
   Sửa chữ: chỉ sửa phần nằm giữa dấu " " hoặc ` `.
   File này KHÔNG được nạp vào web (không có trong index.html).
   ========================================================= */
window.NOI_DUNG = window.NOI_DUNG || {};
window.NOI_DUNG[0 /* ← số bài */] = {
  lienQuan: {
    hocTruoc: "Bài …",
    deNham: "…",
    gapLai: "Bài …"
  },

  buoc: [
    /* ---------- Bước 1: Khởi động (3 mục tiêu + 3 câu gọi lại bài nền) ---------- */
    {
      ten: "Khởi động",
      loai: "bai-tap", phan: "khoi-dong",
      moDau: `
        <div class="muc-tieu">
          <div class="nhan">Mục tiêu bài học</div>
          <ul>
            <li>…</li>
            <li>…</li>
            <li>…</li>
          </ul>
        </div>
        <p>Làm 3 câu để ôn lại bài nền.</p>`
    },

    /* ---------- Bước 2: Khám phá (đoạn mẫu + 1 câu hỏi phát hiện) ---------- */
    {
      ten: "Khám phá",
      loai: "noi-dung",
      html: `
        <p class="dan">Bấm 🔊 để nghe từng câu.</p>
        <div class="doan-mau">
          <p><button class="noi" data-noi="Câu tiếng Anh.">🔊</button> Câu tiếng Anh có <b>cấu trúc</b> in đậm.</p>
        </div>
        <div class="hop-hoi">
          <div class="nhan">Câu hỏi</div>
          <p>…?</p>
          <details class="goi-y"><summary>Xem gợi ý</summary><p>…</p></details>
        </div>`
    },

    /* ---------- Bước 3: Lý thuyết (2–4 mục: Quy tắc → Ví dụ mẫu → Ví dụ song sinh) ----------
       songSinh.da: đáp án đúng, đếm từ 0 (0 = A, 1 = B, 2 = C, 3 = D). */
    {
      ten: "Lý thuyết",
      loai: "ly-thuyet",
      moDau: `<p class="dan">Mỗi mục: đọc quy tắc, xem ví dụ mẫu, rồi tự làm <b>ví dụ song sinh</b>.</p>`,
      muc: [
        {
          ten: `Tên mục 1`,
          quyTac: `
            <p>Quy tắc …</p>
            <div class="cong-thuc"><div class="ct">Công thức</div></div>`,
          vdMau: `
            <p><button class="noi" data-noi="Example sentence.">🔊</button> Example <b>sentence</b>.</p>
            <p>Giải thích vì sao …</p>`,
          songSinh: {
            cau: "Câu song sinh có ____.",
            lc: ["phương án A", "phương án B"], da: 1,
            giai: "Giải thích ngắn."
          }
        }
      ]
    },

    /* ---------- Bước 4: Phân biệt (bảng 2 cột + bẫy hay gặp) ---------- */
    {
      ten: "Phân biệt",
      loai: "noi-dung",
      html: `
        <table class="bang-2">
          <tr><th>…</th><th>…</th></tr>
          <tr><td>…</td><td>…</td></tr>
        </table>
        <div class="bay">
          <div class="nhan">Bẫy hay gặp</div>
          <ul><li>…</li></ul>
        </div>`
    },

    /* ---------- Bước 5, 6: câu hỏi nhập ở trang quản trị ---------- */
    { ten: "Luyện tập",    loai: "bai-tap", phan: "luyen-tap" },
    { ten: "Dạng đề THPT", loai: "bai-tap", phan: "de-thpt" },

    /* ---------- Bước 7: Tổng kết ---------- */
    {
      ten: "Tổng kết",
      loai: "noi-dung",
      html: `
        <div class="muc-tieu">
          <div class="nhan">Ghi nhớ</div>
          <ul><li>…</li></ul>
        </div>
        <div class="bai-sau">
          <div class="nhan">Bài tiếp theo</div>
          <p><b>Bài … – …:</b> …</p>
        </div>`
    }
  ],

  /* Bản tóm tắt 2 dòng, hiện ra khi bài khác gợi ý "ôn lại bài này" */
  onNhanh: `<p>…</p>`
};
