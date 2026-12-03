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

    /* ---------- Bước 3 ---------- */
    {
      ten: "Quy tắc",
      loai: "noi-dung",
      html: `
        <div class="the-luoi">
          <div class="the-tl the-n">
            <div class="the-dau"><span class="tl tl-n">Danh từ (N)</span><span class="the-hoi">Ai? Cái gì?</span></div>
            <p><b>Đuôi:</b> -tion, -ment, -ness, -er/-or, -ity</p>
            <p><b>Vị trí:</b> sau <i>a/an/the</i>, sau <i>my/his/her</i>, sau tính từ; làm chủ ngữ đầu câu</p>
          </div>
          <div class="the-tl the-v">
            <div class="the-dau"><span class="tl tl-v">Động từ (V)</span><span class="the-hoi">Làm gì?</span></div>
            <p><b>Đuôi:</b> -ize, -ify, -en</p>
            <p><b>Vị trí:</b> sau chủ ngữ; sau <i>can/will/should</i>; sau <i>to</i></p>
          </div>
          <div class="the-tl the-adj">
            <div class="the-dau"><span class="tl tl-adj">Tính từ (Adj)</span><span class="the-hoi">Người/vật thế nào?</span></div>
            <p><b>Đuôi:</b> -ful, -less, -ous, -able, -al, -ive, -ing/-ed</p>
            <p><b>Vị trí:</b> <b>trước danh từ</b>; <b>sau be/look/feel/become</b></p>
          </div>
          <div class="the-tl the-adv">
            <div class="the-dau"><span class="tl tl-adv">Trạng từ (Adv)</span><span class="the-hoi">Làm việc đó thế nào?</span></div>
            <p><b>Đuôi:</b> tính từ + <b>-ly</b></p>
            <p><b>Vị trí:</b> <b>sau động từ</b>; trước tính từ (<i>very happy</i>); đầu câu</p>
          </div>
        </div>

        <h3>Ba công thức cần nhớ</h3>
        <div class="cong-thuc">
          <div class="ct">(a/the/my) + <span class="tl tl-adj">Adj</span> + <span class="tl tl-n">N</span></div>
          <div class="vd"><button class="noi" data-noi="a careful driver">🔊</button> a careful driver</div>
        </div>
        <div class="cong-thuc">
          <div class="ct">S + <span class="tl tl-v">V</span> + <span class="tl tl-adv">Adv</span></div>
          <div class="vd"><button class="noi" data-noi="He drives carefully.">🔊</button> He drives carefully.</div>
        </div>
        <div class="cong-thuc">
          <div class="ct"><b>be</b> + <span class="tl tl-adj">Adj</span></div>
          <div class="vd"><button class="noi" data-noi="She is happy.">🔊</button> She is happy.</div>
        </div>`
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
