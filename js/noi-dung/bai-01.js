/* =========================================================
   BÀI 1 – TỪ LOẠI VÀ VỊ TRÍ TỪ
   Bước 1, 5, 6 lấy câu hỏi từ Google Sheet (phần khoi-dong, luyen-tap, de-thpt).
   Sửa chữ: chỉ sửa phần nằm giữa dấu " " hoặc ` `.
   ========================================================= */
window.NOI_DUNG = window.NOI_DUNG || {};
window.NOI_DUNG[1] = {
  lienQuan: {
    hocTruoc: "Không có – đây là bài mở đầu.",
    deNham: "Tính từ và trạng từ (careful / carefully).",
    gapLai: "Bài 2 (cấu trúc câu), bài 3 (danh từ), bài 12 (so sánh), câu điền từ loại trong đề THPT."
  },

  buoc: [
    /* ---------- Bước 1 ---------- */
    {
      ten: "Khởi động",
      loai: "bai-tap", phan: "khoi-dong",
      moDau: `
        <div class="muc-tieu">
          <div class="nhan">Mục tiêu bài học</div>
          <ul>
            <li>Nhận biết 4 từ loại: <span class="tl tl-n">danh từ</span> <span class="tl tl-v">động từ</span> <span class="tl tl-adj">tính từ</span> <span class="tl tl-adv">trạng từ</span></li>
            <li>Biết mỗi từ loại đứng ở đâu trong câu</li>
            <li>Phân biệt tính từ và trạng từ</li>
          </ul>
        </div>
        <p>Tiếng Việt cũng có từ loại. Đọc câu <b>“Con mèo nhỏ ngủ say.”</b> rồi trả lời 3 câu hỏi.</p>`
    },

    /* ---------- Bước 2 ---------- */
    {
      ten: "Khám phá",
      loai: "noi-dung",
      html: `
        <p class="dan">Bấm 🔊 để nghe từng câu.</p>
        <div class="doan-mau">
          <p><button class="noi" data-noi="My brother is a careful driver.">🔊</button> My brother is a <b>careful</b> driver.</p>
          <p><button class="noi" data-noi="He drives carefully.">🔊</button> He drives <b>carefully</b>.</p>
          <p><button class="noi" data-noi="He has a new car.">🔊</button> He has a <b>new</b> car.</p>
          <p><button class="noi" data-noi="Every morning he quickly drives to work.">🔊</button> Every morning he <b>quickly</b> drives to work.</p>
        </div>
        <div class="hop-hoi">
          <div class="nhan">Câu hỏi</div>
          <p><b>careful</b> và <b>carefully</b> khác nhau ở chỗ nào? Mỗi từ đứng cạnh từ nào?</p>
          <details class="goi-y"><summary>Xem gợi ý</summary>
            <p><b>careful</b> đứng trước danh từ <i>driver</i> → mô tả <b>người lái</b>.<br>
            <b>carefully</b> đứng sau động từ <i>drives</i> → mô tả <b>cách lái</b>.</p>
          </details>
        </div>`
    },

    /* ---------- Bước 3: Lý thuyết – mỗi mục: Quy tắc → Ví dụ mẫu → Ví dụ song sinh ----------
       songSinh.da: đáp án đúng, đếm từ 0 (0 = A, 1 = B, 2 = C, 3 = D). */
    {
      ten: "Lý thuyết",
      loai: "ly-thuyet",
      moDau: `<p class="dan">Bài có 4 mục. Mỗi mục: đọc quy tắc, xem ví dụ mẫu, rồi tự làm <b>ví dụ song sinh</b>. Làm xong mục này, mục sau mới hiện ra.</p>`,
      muc: [
        {
          ten: `<span class="tl tl-n">Danh từ (N)</span> – Ai? Cái gì?`,
          quyTac: `
            <p><b>Đuôi thường gặp:</b> -tion, -ment, -ness, -er/-or, -ity</p>
            <p><b>Vị trí:</b> sau <i>a/an/the</i>; sau <i>my/his/her</i>; sau tính từ; làm chủ ngữ đầu câu.</p>
            <div class="cong-thuc"><div class="ct">(a/the/my) + <span class="tl tl-adj">Adj</span> + <span class="tl tl-n">N</span></div></div>`,
          vdMau: `
            <p><button class="noi" data-noi="She gave me some useful advice.">🔊</button> She gave me some useful <b>advice</b>.</p>
            <p>Sau tính từ <i>useful</i> cần danh từ → <b>advice</b> (không dùng động từ <i>advise</i>).</p>`,
          songSinh: {
            cau: "He made a quick ____.",
            lc: ["decide", "decision"], da: 1,
            giai: "Sau <i>a quick</i> (mạo từ + tính từ) cần danh từ. <i>decision</i> có đuôi <b>-tion</b>."
          }
        },
        {
          ten: `<span class="tl tl-v">Động từ (V)</span> – Làm gì?`,
          quyTac: `
            <p><b>Đuôi thường gặp:</b> -ize, -ify, -en</p>
            <p><b>Vị trí:</b> sau chủ ngữ; sau <i>can/will/should</i>; sau <i>to</i>.</p>
            <div class="cong-thuc"><div class="ct">S + <span class="tl tl-v">V</span></div></div>`,
          vdMau: `
            <p><button class="noi" data-noi="They discuss the problem every day.">🔊</button> They <b>discuss</b> the problem every day.</p>
            <p>Sau chủ ngữ <i>They</i> cần động từ → <b>discuss</b> (không dùng danh từ <i>discussion</i>).</p>`,
          songSinh: {
            cau: "We ____ English at school.",
            lc: ["study", "student"], da: 0,
            giai: "Sau chủ ngữ <i>We</i> cần động từ → <b>study</b>. <i>student</i> là danh từ (học sinh)."
          }
        },
        {
          ten: `<span class="tl tl-adj">Tính từ (Adj)</span> – Người/vật thế nào?`,
          quyTac: `
            <p><b>Đuôi thường gặp:</b> -ful, -less, -ous, -able, -al, -ive, -ing/-ed</p>
            <p><b>Vị trí:</b> <b>trước danh từ</b>; <b>sau be/look/feel/become</b>.</p>
            <div class="cong-thuc"><div class="ct">a/the + <span class="tl tl-adj">Adj</span> + <span class="tl tl-n">N</span></div></div>
            <div class="cong-thuc"><div class="ct"><b>be</b> + <span class="tl tl-adj">Adj</span></div></div>`,
          vdMau: `
            <p><button class="noi" data-noi="It is a beautiful day.">🔊</button> It is a <b>beautiful</b> day.</p>
            <p>Đứng trước danh từ <i>day</i> cần tính từ → <b>beautiful</b> (không dùng danh từ <i>beauty</i>).</p>`,
          songSinh: {
            cau: "It was a ____ trip.",
            lc: ["wonder", "wonderful"], da: 1,
            giai: "Đứng trước danh từ <i>trip</i> cần tính từ → <b>wonderful</b> (đuôi <b>-ful</b>)."
          }
        },
        {
          ten: `<span class="tl tl-adv">Trạng từ (Adv)</span> – Làm việc đó thế nào?`,
          quyTac: `
            <p><b>Đuôi thường gặp:</b> tính từ + <b>-ly</b></p>
            <p><b>Vị trí:</b> <b>sau động từ</b>; trước tính từ (<i>very happy</i>); đầu câu.</p>
            <div class="cong-thuc"><div class="ct">S + <span class="tl tl-v">V</span> + <span class="tl tl-adv">Adv</span></div></div>`,
          vdMau: `
            <p><button class="noi" data-noi="He drives carefully.">🔊</button> He drives <b>carefully</b>.</p>
            <p>Từ này mô tả cách lái (động từ <i>drives</i>) → trạng từ <b>carefully</b>.</p>`,
          songSinh: {
            cau: "She sings ____.",
            lc: ["beautifully", "beautiful"], da: 0,
            giai: "Mô tả cách hát (động từ <i>sings</i>) → trạng từ <b>beautifully</b> = beautiful + <b>-ly</b>."
          }
        }
      ]
    },

    /* ---------- Bước 4 ---------- */
    {
      ten: "Phân biệt",
      loai: "noi-dung",
      html: `
        <div class="hop-hoi">
          <div class="nhan">Tính từ hay trạng từ?</div>
          <p>Hỏi: <b>từ đó mô tả cái gì?</b> Mô tả <span class="tl tl-n">danh từ</span> → tính từ. Mô tả <span class="tl tl-v">động từ</span> → trạng từ.</p>
        </div>
        <table class="bang-2">
          <tr><th><span class="tl tl-adj">Tính từ</span></th><th><span class="tl tl-adv">Trạng từ</span></th></tr>
          <tr><td>a <b>careful</b> driver</td><td>drive <b>carefully</b></td></tr>
          <tr><td>a <b>good</b> singer</td><td>sing <b>well</b> ⚠️</td></tr>
          <tr><td>a <b>fast</b> car</td><td>run <b>fast</b> ⚠️</td></tr>
          <tr><td>a <b>hard</b> worker</td><td>work <b>hard</b> ⚠️</td></tr>
        </table>
        <p class="chu-thich">⚠️ Không thêm -ly theo quy tắc. <i>hardly</i> nghĩa là “hầu như không”, không phải “chăm chỉ”.</p>
        <div class="bay">
          <div class="nhan">Bẫy hay gặp</div>
          <ul>
            <li><i>friendly, lovely, lonely</i> có đuôi -ly nhưng là <b>tính từ</b>.</li>
            <li>Sau <i>look, feel, seem, become</i> dùng <b>tính từ</b>: <i>She looks happy</i> (không viết <i>happily</i>).</li>
          </ul>
        </div>`
    },

    /* ---------- Bước 5, 6 ---------- */
    { ten: "Luyện tập",    loai: "bai-tap", phan: "luyen-tap" },
    { ten: "Dạng đề THPT", loai: "bai-tap", phan: "de-thpt" },

    /* ---------- Bước 7 ---------- */
    {
      ten: "Tổng kết",
      loai: "noi-dung",
      html: `
        <div class="muc-tieu">
          <div class="nhan">Ghi nhớ</div>
          <ul>
            <li><span class="tl tl-n">Danh từ</span> đứng sau <i>a/an/the</i>, <i>my/his/her</i>, sau tính từ.</li>
            <li><span class="tl tl-v">Động từ</span> đứng sau chủ ngữ.</li>
            <li><span class="tl tl-adj">Tính từ</span> đứng trước danh từ, hoặc sau <i>be/look/feel</i>.</li>
            <li><span class="tl tl-adv">Trạng từ</span> đứng sau động từ, hoặc trước tính từ.</li>
          </ul>
        </div>
        <div class="bai-sau">
          <div class="nhan">Bài tiếp theo</div>
          <p><b>Bài 2 – Cấu trúc câu S–V–O, động từ to be:</b> xếp các từ loại thành một câu hoàn chỉnh.</p>
          <p class="chu-thich">Tính từ còn gặp lại ở <b>bài 12</b> khi học so sánh hơn, so sánh nhất.</p>
        </div>`
    }
  ],

  /* Bản tóm tắt hiện ra khi bài khác gợi ý "ôn lại bài 1" */
  onNhanh: `
    <p><span class="tl tl-n">Danh từ</span> sau <i>a/the/my</i> · <span class="tl tl-v">Động từ</span> sau chủ ngữ ·
       <span class="tl tl-adj">Tính từ</span> trước danh từ, sau <i>be/look/feel</i> · <span class="tl tl-adv">Trạng từ</span> sau động từ, trước tính từ.</p>
    <p>Mô tả <b>danh từ</b> → tính từ (<i>a careful driver</i>). Mô tả <b>động từ</b> → trạng từ (<i>drive carefully</i>).</p>`
};
