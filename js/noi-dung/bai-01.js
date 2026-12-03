/* =========================================================
   BÀI 1 – TỪ LOẠI VÀ VỊ TRÍ TỪ · Chặng Ba Chúc
   Bước 1, 5, 6 lấy câu hỏi từ Google Sheet (phần khoi-dong, luyen-tap, de-thpt).
   ========================================================= */
window.NOI_DUNG = window.NOI_DUNG || {};
window.NOI_DUNG[1] = {
  lienQuan: {
    hocTruoc: "Không có – đây là bài mở đầu.",
    deNham: "Tính từ và trạng từ (careful / carefully).",
    gapLai: "Bài 2 (cấu trúc câu), bài 3 (danh từ), bài 12 (so sánh), câu điền từ loại trong đề THPT."
  },

  buoc: [
    {
      ten: "Khởi động",
      loai: "bai-tap", phan: "khoi-dong",
      ongHo: "Chào em đến chặng <b>Ba Chúc</b>! Trước khi leo núi phải biết mình mang gì trong ba lô. Câu tiếng Anh có 4 loại “hành lý” chính, mình cùng mở ra xem nhé.",
      moDau: "<p><b>Tiếng Việt cũng có từ loại.</b> Đọc câu: <b>“Con mèo nhỏ ngủ say.”</b> rồi trả lời 3 câu hỏi.</p>",
      ketThuc: "👉 Tiếng Anh cũng phân loại từ y như vậy."
    },
    {
      ten: "Khám phá",
      loai: "noi-dung",
      html: `
        <p>Bấm 🔊 để nghe từng câu.</p>
        <div class="doan-mau">
          <p><button class="noi" data-noi="My brother is a careful driver.">🔊</button> My brother is a <b>careful</b> driver.</p>
          <p><button class="noi" data-noi="He drives carefully.">🔊</button> He drives <b>carefully</b>.</p>
          <p><button class="noi" data-noi="He has a new car.">🔊</button> He has a <b>new</b> car.</p>
          <p><button class="noi" data-noi="Every morning he quickly drives to work.">🔊</button> Every morning he <b>quickly</b> drives to work.</p>
        </div>
        <p class="hoi-mo"><b>Câu hỏi:</b> <b>careful</b> và <b>carefully</b> khác nhau ở chỗ nào? Mỗi từ đứng cạnh từ nào?</p>
        <details class="goi-y"><summary>Xem gợi ý</summary>
          <p><b>careful</b> đứng trước danh từ <i>driver</i> → mô tả <b>người lái</b>.<br>
          <b>carefully</b> đứng sau động từ <i>drives</i> → mô tả <b>cách lái</b>.</p>
        </details>`
    },
    {
      ten: "Quy tắc",
      loai: "noi-dung",
      html: `
        <div class="bang-cuon"><table class="bang">
          <tr><th>Từ loại</th><th>Trả lời câu hỏi</th><th>Đuôi hay gặp</th><th>Vị trí</th></tr>
          <tr><td><span class="tl tl-n">Danh từ (N)</span></td><td>Ai? Cái gì?</td><td>-tion, -ment, -ness, -er/-or, -ity</td><td>Sau <i>a/an/the</i>, sau <i>my/his/her</i>, sau tính từ; làm chủ ngữ đầu câu</td></tr>
          <tr><td><span class="tl tl-v">Động từ (V)</span></td><td>Làm gì?</td><td>-ize, -ify, -en</td><td>Sau chủ ngữ; sau <i>can/will/should</i>; sau <i>to</i></td></tr>
          <tr><td><span class="tl tl-adj">Tính từ (Adj)</span></td><td>Người/vật <b>thế nào</b>?</td><td>-ful, -less, -ous, -able, -al, -ive, -ing/-ed</td><td><b>Trước danh từ</b>; <b>sau be/look/feel/become</b></td></tr>
          <tr><td><span class="tl tl-adv">Trạng từ (Adv)</span></td><td>Làm việc đó <b>thế nào</b>?</td><td>Tính từ + <b>-ly</b></td><td><b>Sau động từ</b>; trước tính từ (<i>very happy</i>); đầu câu</td></tr>
        </table></div>
        <h3>Ba công thức cần nhớ</h3>
        <div class="cong-thuc"><span>(a/the/my) + <span class="tl tl-adj">Adj</span> + <span class="tl tl-n">N</span></span>
          <span class="vd"><button class="noi" data-noi="a careful driver">🔊</button> a careful driver</span></div>
        <div class="cong-thuc"><span>S + <span class="tl tl-v">V</span> + <span class="tl tl-adv">Adv</span></span>
          <span class="vd"><button class="noi" data-noi="He drives carefully.">🔊</button> He drives carefully.</span></div>
        <div class="cong-thuc"><span><b>be</b> + <span class="tl tl-adj">Adj</span></span>
          <span class="vd"><button class="noi" data-noi="She is happy.">🔊</button> She is happy.</span></div>`
    },
    {
      ten: "Phân biệt",
      loai: "noi-dung",
      html: `
        <p>Tính từ hay trạng từ? Hỏi: <b>từ đó mô tả cái gì?</b></p>
        <div class="bang-cuon"><table class="bang">
          <tr><th>Mô tả <span class="tl tl-n">danh từ</span> → Tính từ</th><th>Mô tả <span class="tl tl-v">động từ</span> → Trạng từ</th></tr>
          <tr><td>a <b>careful</b> driver</td><td>drive <b>carefully</b></td></tr>
          <tr><td>a <b>good</b> singer</td><td>sing <b>well</b> ⚠️</td></tr>
          <tr><td>a <b>fast</b> car</td><td>run <b>fast</b> ⚠️</td></tr>
          <tr><td>a <b>hard</b> worker</td><td>work <b>hard</b> ⚠️ (<i>hardly</i> = hầu như không)</td></tr>
        </table></div>
        <div class="bay">
          <b>⚠️ Bẫy hay gặp</b>
          <ul>
            <li><i>friendly, lovely, lonely</i> có đuôi -ly nhưng là <b>tính từ</b>.</li>
            <li>Sau <i>look, feel, seem, become</i> dùng <b>tính từ</b>: <i>She looks happy</i> (không viết <i>happily</i>).</li>
          </ul>
        </div>`
    },
    { ten: "Luyện tập",     loai: "bai-tap", phan: "luyen-tap" },
    { ten: "Dạng đề THPT",  loai: "bai-tap", phan: "de-thpt" },
    {
      ten: "Cầu nối",
      loai: "noi-dung",
      ongHo: "Em đã biết 4 loại hành lý. Ở chặng <b>Trà Sư</b> (bài 2), mình học cách xếp chúng thành một câu hoàn chỉnh: <b>S + V + O</b>. Còn tính từ sẽ gặp lại ở bài 12, khi mình so sánh “cao hơn, cao nhất”.",
      html: ``
    }
  ],

  /* Bản tóm tắt hiện ra khi bài khác gợi ý "ôn lại bài 1" */
  onNhanh: `
    <p><span class="tl tl-n">Danh từ</span> sau <i>a/the/my</i> · <span class="tl tl-v">Động từ</span> sau chủ ngữ ·
       <span class="tl tl-adj">Tính từ</span> trước danh từ, sau <i>be/look/feel</i> · <span class="tl tl-adv">Trạng từ</span> sau động từ, trước tính từ.</p>
    <p>Mô tả <b>danh từ</b> → tính từ (<i>a careful driver</i>). Mô tả <b>động từ</b> → trạng từ (<i>drive carefully</i>).</p>`
};
