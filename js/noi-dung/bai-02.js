/* =========================================================
   BÀI 2 – CẤU TRÚC CÂU S–V–O, ĐỘNG TỪ TO BE
   Bước 1, 5, 6 và Kho ôn thêm lấy câu hỏi từ Google Sheet.
   Sửa chữ: chỉ sửa phần nằm giữa dấu " " hoặc ` `.
   ========================================================= */
window.NOI_DUNG = window.NOI_DUNG || {};
window.NOI_DUNG[2] = {
  lienQuan: {
    hocTruoc: "Bài 1 (từ loại và vị trí từ).",
    deNham: "Câu dùng be và câu dùng động từ thường (She is happy / She likes music).",
    gapLai: "Bài 6 (hiện tại đơn), bài 7 (be + V-ing), bài 10 (câu hỏi, phủ định), bài 19 (bị động)."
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
            <li>Nhận ra 3 thành phần chính của câu: <b>S – V – O</b></li>
            <li>Chia đúng <b>am / is / are</b></li>
            <li>Không viết hai động từ chính liền nhau (<i>I am go</i>)</li>
          </ul>
        </div>
        <p>Làm 3 câu để ôn lại bài 1.</p>`
    },

    /* ---------- Bước 2: Khám phá ---------- */
    {
      ten: "Khám phá",
      loai: "noi-dung",
      html: `
        <p class="dan">Bấm 🔊 để nghe từng câu.</p>
        <div class="doan-mau">
          <p><button class="noi" data-noi="This is my friend, Minh. He is a new student.">🔊</button> <b>A:</b> This <b>is</b> my friend, Minh. He <b>is</b> a new student.</p>
          <p><button class="noi" data-noi="Hi, Minh. You are in my class!">🔊</button> <b>B:</b> Hi, Minh. You <b>are</b> in my class!</p>
          <p><button class="noi" data-noi="Minh plays the guitar.">🔊</button> <b>A:</b> Minh <b>plays</b> the guitar.</p>
          <p><button class="noi" data-noi="Great! I love music.">🔊</button> <b>B:</b> Great! I <b>love</b> music.</p>
        </div>
        <div class="hop-hoi">
          <div class="nhan">Câu hỏi</div>
          <p>Câu nào dùng <i>is / are</i>, câu nào dùng động từ khác? Có thể nói <i>“Minh <b>is plays</b> the guitar”</i> không?</p>
          <details class="goi-y"><summary>Xem gợi ý</summary>
            <p>Mỗi câu chỉ có <b>một động từ chính</b>: hoặc là <i>be</i> (<i>is, are</i>), hoặc là động từ thường (<i>plays, love</i>).</p>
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
          ten: `Cấu trúc S + V + O`,
          quyTac: `
            <p><b>Chủ ngữ (S)</b>: ai, cái gì làm → <b>Động từ (V)</b>: làm gì → <b>Tân ngữ (O)</b>: nhận hành động.</p>
            <p>Chủ ngữ luôn đứng <b>trước</b> động từ.</p>
            <div class="cong-thuc"><div class="ct">S + <span class="tl tl-v">V</span> + O</div></div>`,
          vdMau: `
            <p><button class="noi" data-noi="Lan reads books.">🔊</button> Lan <b>reads</b> books.</p>
            <p><i>Lan</i> (S) → <i>reads</i> (V) → <i>books</i> (O).</p>`,
          songSinh: {
            cau: "Chọn câu đúng thứ tự:",
            lc: ["Books Tom likes.", "Tom likes books."], da: 1,
            giai: "S (<i>Tom</i>) → V (<i>likes</i>) → O (<i>books</i>)."
          }
        },
        {
          ten: `Động từ to be: am / is / are`,
          quyTac: `
            <table class="bang-lt">
              <tr><th>Chủ ngữ</th><th>to be</th></tr>
              <tr><td>I</td><td><b>am</b> (I'm)</td></tr>
              <tr><td>he / she / it, danh từ số ít</td><td><b>is</b> (he's)</td></tr>
              <tr><td>you / we / they, danh từ số nhiều</td><td><b>are</b> (they're)</td></tr>
            </table>`,
          vdMau: `
            <p><button class="noi" data-noi="My parents are teachers.">🔊</button> My parents <b>are</b> teachers.</p>
            <p><i>My parents</i> là số nhiều → <b>are</b>.</p>`,
          songSinh: {
            cau: "My sister ____ a nurse.",
            lc: ["is", "are"], da: 0,
            giai: "<i>My sister</i> là số ít → <b>is</b>."
          }
        },
        {
          ten: `Sau to be là gì?`,
          quyTac: `
            <ul>
              <li>be + <span class="tl tl-adj">tính từ</span>: <i>She is happy.</i></li>
              <li>be + <span class="tl tl-n">danh từ</span>: <i>He is a doctor.</i></li>
              <li>be + nơi chốn: <i>They are at school.</i></li>
            </ul>`,
          vdMau: `
            <p><button class="noi" data-noi="The room is clean.">🔊</button> The room is <b>clean</b>.</p>
            <p>Sau <i>is</i> là tính từ <b>clean</b>.</p>`,
          songSinh: {
            cau: "The weather is ____ today.",
            lc: ["nicely", "nice"], da: 1,
            giai: "Sau <i>is</i> dùng tính từ → <b>nice</b> (ôn bài 1)."
          }
        },
        {
          ten: `Một câu – một động từ chính`,
          quyTac: `
            <ul>
              <li>Không ghép <i>be</i> với động từ thường: <s>I am go</s> → <b>I go</b>.</li>
              <li>Không bỏ <i>be</i> trước tính từ, danh từ: <s>She very beautiful</s> → <b>She is very beautiful</b>.</li>
            </ul>`,
          vdMau: `
            <p><button class="noi" data-noi="We go to school by bike.">🔊</button> We <b>go</b> to school by bike.</p>
            <p><i>go</i> là động từ chính, không thêm <i>are</i>.</p>`,
          songSinh: {
            cau: "Chọn câu đúng:",
            lc: ["She likes music.", "She is like music."], da: 0,
            giai: "<i>likes</i> là động từ chính, không thêm <i>is</i>."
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
          <tr><th>Câu với be</th><th>Câu với động từ thường</th></tr>
          <tr><td>She <b>is</b> a singer.</td><td>She <b>sings</b> well.</td></tr>
          <tr><td>They <b>are</b> happy.</td><td>They <b>play</b> games.</td></tr>
          <tr><td>I <b>am</b> at home.</td><td>I <b>stay</b> at home.</td></tr>
        </table>
        <div class="bay">
          <div class="nhan">Bẫy hay gặp</div>
          <ul>
            <li><s>I am go</s> → <b>I go</b>.</li>
            <li><s>My friends is</s> → <b>My friends are</b> (chủ ngữ số nhiều).</li>
            <li>Bỏ mất <i>is</i> trước tính từ: <s>She very tired</s> → <b>She is very tired</b>.</li>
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
            <li>Câu cơ bản: <b>S + V (+ O)</b>.</li>
            <li>I <b>am</b> · he / she / it <b>is</b> · you / we / they <b>are</b>.</li>
            <li>Sau <i>be</i>: tính từ, danh từ hoặc nơi chốn.</li>
            <li>Mỗi câu <b>một động từ chính</b>.</li>
          </ul>
        </div>
        <div class="bai-sau">
          <div class="nhan">Bài tiếp theo</div>
          <p><b>Bài 3 – Danh từ đếm được, không đếm được.</b></p>
          <p class="chu-thich"><i>be</i> còn gặp lại ở <b>bài 7</b> (be + V-ing) và <b>bài 19</b> (bị động).</p>
        </div>`
    }
  ],

  onNhanh: `
    <p>Câu cơ bản: <b>S + V (+ O)</b>. I <b>am</b> · he/she/it <b>is</b> · you/we/they <b>are</b>.</p>
    <p>Sau <i>be</i>: tính từ, danh từ, nơi chốn. Mỗi câu một động từ chính: <b>I go</b> (không viết <s>I am go</s>).</p>`
};
