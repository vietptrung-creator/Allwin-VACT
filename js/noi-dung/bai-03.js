/* =========================================================
   BÀI 3 – DANH TỪ ĐẾM ĐƯỢC, KHÔNG ĐẾM ĐƯỢC
   Bước 1, 5, 6 và Kho ôn thêm lấy câu hỏi từ Google Sheet.
   Sửa chữ: chỉ sửa phần nằm giữa dấu " " hoặc ` `.
   ========================================================= */
window.NOI_DUNG = window.NOI_DUNG || {};
window.NOI_DUNG[3] = {
  lienQuan: {
    hocTruoc: "Bài 1 (danh từ đứng ở đâu).",
    deNham: "Số nhiều bất quy tắc (child → children); danh từ không đếm được không thêm -s (<s>informations</s>).",
    gapLai: "Bài 4 (mạo từ a/an), bài 22 (lượng từ much/many), bài 26 (hòa hợp chủ ngữ – động từ)."
  },

  buoc: [
    /* ---------- Bước 1: Khởi động ---------- */
    {
      ten: "Khởi động",
      loai: "bai-tap", phan: "khoi-dong",
      moDau: `
        <div class="muc-tieu">
          <div class="nhan">Mục tiêu bài học</div>
          <ul>
            <li>Phân biệt danh từ <b>đếm được</b> và <b>không đếm được</b></li>
            <li>Viết đúng số nhiều (-s, -es, bất quy tắc)</li>
            <li>Dùng đúng <i>is / are</i> và <i>a / an</i> với từng loại danh từ</li>
          </ul>
        </div>
        <p>Làm 3 câu để ôn lại bài 1 và bài 2.</p>`
    },

    /* ---------- Bước 2: Khám phá ---------- */
    {
      ten: "Khám phá",
      loai: "noi-dung",
      html: `
        <p class="dan">Bấm 🔊 để nghe từng câu.</p>
        <div class="doan-mau">
          <p><button class="noi" data-noi="We need some eggs, two apples and some milk.">🔊</button> <b>Mom:</b> We need some <b>eggs</b>, two <b>apples</b> and some <b>milk</b>.</p>
          <p><button class="noi" data-noi="How about bread?">🔊</button> <b>Son:</b> How about <b>bread</b>?</p>
          <p><button class="noi" data-noi="Yes, buy a loaf of bread, please.">🔊</button> <b>Mom:</b> Yes, buy a loaf of bread, please.</p>
          <p><button class="noi" data-noi="OK. And three bananas for me!">🔊</button> <b>Son:</b> OK. And three <b>bananas</b> for me!</p>
        </div>
        <div class="hop-hoi">
          <div class="nhan">Câu hỏi</div>
          <p>Vì sao <i>eggs, apples, bananas</i> có -s mà <i>milk, bread</i> thì không?</p>
          <details class="goi-y"><summary>Xem gợi ý</summary>
            <p>Trứng, táo, chuối <b>đếm được</b> từng cái. Sữa, bánh mì <b>không đếm được</b>; muốn đếm phải dùng đơn vị: <i>a loaf of bread</i>.</p>
          </details>
        </div>`
    },

    /* ---------- Bước 3: Lý thuyết ----------
       songSinh.da: đáp án đúng, đếm từ 0 (0 = A, 1 = B). */
    {
      ten: "Lý thuyết",
      loai: "ly-thuyet",
      moDau: `<p class="dan">Bài có 4 mục. Mỗi mục: đọc quy tắc, xem ví dụ mẫu, rồi tự làm <b>ví dụ song sinh</b>.</p>`,
      muc: [
        {
          ten: `Danh từ đếm được`,
          quyTac: `
            <p>Đếm được từng cái: <i>one book, two books</i>.</p>
            <ul>
              <li>Số ít: dùng <b>a / an</b>.</li>
              <li>Số nhiều: thêm <b>-s / -es</b>.</li>
            </ul>
            <div class="cong-thuc"><div class="ct">a / an + N số ít · số + N-s</div></div>`,
          vdMau: `
            <p><button class="noi" data-noi="I have two brothers and a sister.">🔊</button> I have two <b>brothers</b> and a <b>sister</b>.</p>
            <p><i>brother, sister</i> đếm được: <i>a sister</i>, <i>two brothers</i>.</p>`,
          songSinh: {
            cau: "There are three ____ in my bag.",
            lc: ["pen", "pens"], da: 1,
            giai: "Sau số đếm <i>three</i> dùng danh từ số nhiều → <b>pens</b>."
          }
        },
        {
          ten: `Cách viết số nhiều`,
          quyTac: `
            <table class="bang-lt">
              <tr><th>Tận cùng</th><th>Cách thêm</th><th>Ví dụ</th></tr>
              <tr><td>thường gặp</td><td>+ s</td><td>book → books</td></tr>
              <tr><td>s, ss, sh, ch, x, o</td><td>+ es</td><td>box → boxes, tomato → tomatoes (riêng <i>photos, pianos</i> chỉ + s)</td></tr>
              <tr><td>phụ âm + y</td><td>y → ies</td><td>city → cities</td></tr>
              <tr><td>-f / -fe</td><td>→ ves</td><td>knife → knives</td></tr>
            </table>
            <p><b>Bất quy tắc:</b> man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice.</p>`,
          vdMau: `
            <p><button class="noi" data-noi="The children have two boxes of toys.">🔊</button> The <b>children</b> have two <b>boxes</b> of toys.</p>
            <p>child → <b>children</b> (bất quy tắc); box → <b>boxes</b> (tận cùng x).</p>`,
          songSinh: {
            cau: "My aunt has three ____.",
            lc: ["babys", "babies"], da: 1,
            giai: "Phụ âm + y → <b>ies</b>: baby → <b>babies</b>."
          }
        },
        {
          ten: `Danh từ không đếm được`,
          quyTac: `
            <ul>
              <li>Chất lỏng: <i>water, milk, juice</i>. Thức ăn, vật liệu: <i>bread, rice, sugar, meat</i>.</li>
              <li>Khái niệm: <i>information, advice, homework, news, money, time</i>.</li>
            </ul>
            <p><b>Không</b> thêm -s, <b>không</b> dùng <i>a / an</i>, động từ dùng <b>is</b>.</p>`,
          vdMau: `
            <p><button class="noi" data-noi="There is some milk in the fridge.">🔊</button> There <b>is</b> some <b>milk</b> in the fridge.</p>
            <p><i>milk</i> không đếm được: không -s, dùng <i>is</i> và <i>some</i>.</p>`,
          songSinh: {
            cau: "Can you give me some ____?",
            lc: ["information", "informations"], da: 0,
            giai: "<i>information</i> không đếm được, không thêm -s."
          }
        },
        {
          ten: `Đếm bằng đơn vị`,
          quyTac: `
            <div class="cong-thuc"><div class="ct">số + đơn vị + <b>of</b> + N không đếm được</div></div>
            <p><i>a glass of water, a bottle of milk, a loaf of bread, a piece of paper, a bowl of rice, a cup of tea</i></p>
            <p>Số nhiều thêm vào <b>đơn vị</b>: <i>two cups of tea</i> (không viết <s>two cups of teas</s>).</p>`,
          vdMau: `
            <p><button class="noi" data-noi="I drink two glasses of water every morning.">🔊</button> I drink two <b>glasses</b> of water every morning.</p>
            <p><i>glass</i> thêm -es, <i>water</i> giữ nguyên.</p>`,
          songSinh: {
            cau: "She bought three ____ of bread.",
            lc: ["loaves", "loafs"], da: 0,
            giai: "<i>loaf</i> tận cùng -f → <b>loaves</b>."
          }
        }
      ]
    },

    /* ---------- Bước 4: Phân biệt ---------- */
    {
      ten: "Phân biệt",
      loai: "noi-dung",
      html: `
        <table class="bang-2">
          <tr><th>Đếm được</th><th>Không đếm được</th></tr>
          <tr><td>a book / two books</td><td>water (không <i>a</i>, không -s)</td></tr>
          <tr><td>There <b>are</b> some apples.</td><td>There <b>is</b> some milk.</td></tr>
          <tr><td>a job</td><td>work</td></tr>
          <tr><td>a suggestion</td><td>advice</td></tr>
        </table>
        <div class="bay">
          <div class="nhan">Bẫy hay gặp</div>
          <ul>
            <li><i>information, advice, homework, furniture, luggage</i> không thêm -s.</li>
            <li><i>news</i> có -s nhưng đi với <b>is</b>.</li>
            <li><i>people</i> là số nhiều → <b>are</b>; <i>hair</i> (tóc nói chung) → <b>is</b>.</li>
          </ul>
        </div>`
    },

    /* ---------- Bước 5, 6 ---------- */
    { ten: "Luyện tập",    loai: "bai-tap", phan: "luyen-tap" },
    { ten: "Dạng đề THPT", loai: "bai-tap", phan: "de-thpt" },

    /* ---------- Bước 7: Tổng kết ---------- */
    {
      ten: "Tổng kết",
      loai: "noi-dung",
      html: `
        <div class="muc-tieu">
          <div class="nhan">Ghi nhớ</div>
          <ul>
            <li>Đếm được: <i>a / an</i> + số ít; số + N-s / -es.</li>
            <li>Bất quy tắc: <i>children, men, women, people, feet, teeth</i>.</li>
            <li>Không đếm được: không -s, không <i>a / an</i>, dùng <b>is</b>.</li>
            <li>Muốn đếm: <i>a glass of water</i>, <i>two loaves of bread</i>.</li>
          </ul>
        </div>
        <div class="bai-sau">
          <div class="nhan">Bài tiếp theo</div>
          <p><b>Bài 4 – Mạo từ a / an / the.</b></p>
          <p class="chu-thich">Gặp lại ở <b>bài 22</b> (lượng từ much / many).</p>
        </div>`
    }
  ],

  onNhanh: `
    <p>Đếm được: <i>a/an</i> + số ít; số + N-s/-es (<i>children, people</i>).</p>
    <p>Không đếm được (<i>water, bread, advice, information</i>): không -s, không <i>a/an</i>, dùng <b>is</b>; muốn đếm dùng <i>a glass of…</i></p>`
};
