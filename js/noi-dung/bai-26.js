/* =========================================================
   BÀI 26 – HÒA HỢP CHỦ NGỮ – ĐỘNG TỪ (Phần 2 · Trung cấp, có mục nâng cao)
   Bước 1, 5, 6 và Kho ôn thêm lấy câu hỏi từ Google Sheet
   (phần khoi-dong, luyen-tap, de-thpt, on-them).
   Sửa chữ: chỉ sửa phần nằm giữa dấu " " hoặc ` `.
   ========================================================= */
window.NOI_DUNG = window.NOI_DUNG || {};
window.NOI_DUNG[26] = {
  lienQuan: {
    hocTruoc: "Bài 3 (danh từ đếm được, không đếm được), bài 6 (hiện tại đơn).",
    deNham: "Chia động từ theo danh từ đứng gần nhất thay vì danh từ chính (The price of these phones <s>are</s> → is).",
    gapLai: "Bài 30 (rút gọn mệnh đề quan hệ), bài 38 (đảo ngữ), câu tìm lỗi sai trong đề thi, Chuyên đề 1."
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
            <li>Tìm đúng <b>danh từ chính</b> của chủ ngữ</li>
            <li>Chia động từ khi có hai chủ ngữ hoặc chủ ngữ là đại từ bất định</li>
            <li>Nhận ra danh từ đặc biệt (<i>news, maths, people, police</i>) và các cụm đi kèm chủ ngữ (<i>as well as, along with…</i>)</li>
          </ul>
        </div>
        <p>Làm 3 câu để ôn lại bài nền.</p>`
    },

    /* ---------- Bước 2: Khám phá ---------- */
    {
      ten: "Khám phá",
      loai: "noi-dung",
      html: `
        <p class="dan">Bấm 🔊 để nghe từng câu.</p>
        <div class="doan-mau">
          <p><button class="noi" data-noi="My class has forty students.">🔊</button> My class <b>has</b> forty students.</p>
          <p><button class="noi" data-noi="Everyone loves our English teacher.">🔊</button> Everyone <b>loves</b> our English teacher.</p>
          <p><button class="noi" data-noi="The books on her desk are very old, but the news in her stories is always interesting.">🔊</button> The books on her desk <b>are</b> very old, but the news in her stories <b>is</b> always interesting.</p>
          <p><button class="noi" data-noi="Reading English stories helps us learn new words.">🔊</button> Reading English stories <b>helps</b> us learn new words.</p>
          <p><button class="noi" data-noi="Neither Nam nor his friends want to miss her lessons.">🔊</button> Neither Nam nor his friends <b>want</b> to miss her lessons.</p>
        </div>
        <div class="hop-hoi">
          <div class="nhan">Câu hỏi</div>
          <p>Vì sao viết <i>The books on her desk <b>are</b></i>, mà lại viết <i>the news <b>is</b></i>? Vì sao <i>Everyone</i> đi với <i>loves</i>?</p>
          <details class="goi-y"><summary>Xem gợi ý</summary>
            <p>Động từ chia theo <b>danh từ chính</b> (<i>books</i>), không theo <i>desk</i>.<br>
            <i>news</i> có -s nhưng là danh từ <b>số ít</b>. <i>Everyone</i> cũng là <b>số ít</b>.</p>
          </details>
        </div>`
    },

    /* ---------- Bước 3: Lý thuyết – mỗi mục: Quy tắc → Ví dụ mẫu → Ví dụ song sinh ----------
       songSinh.da: đáp án đúng, đếm từ 0 (0 = A, 1 = B, 2 = C, 3 = D). */
    {
      ten: "Lý thuyết",
      loai: "ly-thuyet",
      moDau: `<p class="dan">Bài có 5 mục, mục 5 là phần nâng cao. Mỗi mục: đọc quy tắc, xem ví dụ mẫu, rồi tự làm <b>ví dụ song sinh</b>.</p>`,
      muc: [
        {
          ten: `Chia theo danh từ chính`,
          quyTac: `
            <p>Bỏ qua cụm giới từ hoặc mệnh đề đứng giữa chủ ngữ và động từ. Động từ chia theo <b>danh từ chính</b>.</p>
            <div class="cong-thuc"><div class="ct">The <b>box</b> <s>of old phones</s> → <b>is</b></div></div>`,
          vdMau: `
            <p><button class="noi" data-noi="The price of these headphones is too high.">🔊</button> The <b>price</b> of these headphones <b>is</b> too high.</p>
            <p>Danh từ chính là <i>price</i> (số ít) → <b>is</b>. <i>headphones</i> chỉ nằm trong cụm bổ nghĩa.</p>`,
          songSinh: {
            cau: "The list of new words ____ on the board.",
            lc: ["is", "are"], da: 0,
            giai: "Danh từ chính là <i>list</i> (số ít) → <b>is</b>."
          }
        },
        {
          ten: `Hai chủ ngữ`,
          quyTac: `
            <ul>
              <li><b>A and B</b> → số nhiều.</li>
              <li><b>A</b> with / as well as / together with B → chia theo <b>A</b>.</li>
              <li>A or B, either… or, neither… nor, not only… but also → chia theo chủ ngữ <b>gần động từ</b>.</li>
            </ul>`,
          vdMau: `
            <p><button class="noi" data-noi="Neither my brother nor my parents like spicy food.">🔊</button> Neither my brother nor my <b>parents like</b> spicy food.</p>
            <p>Chủ ngữ gần động từ là <i>parents</i> (số nhiều) → <b>like</b>.</p>`,
          songSinh: {
            cau: "Either my parents or my sister ____ at home now.",
            lc: ["are", "is"], da: 1,
            giai: "Chủ ngữ gần động từ là <i>my sister</i> (số ít) → <b>is</b>."
          }
        },
        {
          ten: `Đại từ bất định, lượng từ`,
          quyTac: `
            <ul>
              <li><i>everyone, someone, nobody, each, every</i> + N → <b>số ít</b>.</li>
              <li><i>each of</i> + N số nhiều → <b>số ít</b>.</li>
              <li><i>both, many, a few</i> → <b>số nhiều</b>.</li>
              <li><i>a number of</i> + N → <b>số nhiều</b>; <i>the number of</i> + N → <b>số ít</b>.</li>
              <li><i>most / all / some / half of</i> + N → chia theo <b>N</b>.</li>
            </ul>`,
          vdMau: `
            <p><button class="noi" data-noi="Everyone in my family likes music.">🔊</button> <b>Everyone</b> in my family <b>likes</b> music.</p>
            <p><i>Everyone</i> là số ít → <b>likes</b>.</p>`,
          songSinh: {
            cau: "Each of the students ____ a laptop.",
            lc: ["has", "have"], da: 0,
            giai: "<i>Each of</i> + danh từ số nhiều vẫn là <b>số ít</b> → <b>has</b>."
          }
        },
        {
          ten: `Chủ ngữ đặc biệt`,
          quyTac: `
            <ul>
              <li><i>news, maths, physics, economics</i> → <b>số ít</b>.</li>
              <li>Khoảng thời gian, tiền, quãng đường xem như một khối → <b>số ít</b> (<i>Ten dollars is…</i>).</li>
              <li>Chủ ngữ là <i>V-ing</i> hoặc <i>To V</i> → <b>số ít</b>.</li>
              <li><i>people, police, cattle</i> → <b>số nhiều</b>.</li>
            </ul>`,
          vdMau: `
            <p><button class="noi" data-noi="Learning English takes time.">🔊</button> <b>Learning</b> English <b>takes</b> time.</p>
            <p>Chủ ngữ là cụm V-ing → số ít → <b>takes</b>.</p>`,
          songSinh: {
            cau: "Ten kilometres ____ a long way to walk.",
            lc: ["are", "is"], da: 1,
            giai: "Quãng đường xem như một khối → <b>is</b>."
          }
        },
        {
          ten: `Nâng cao: cụm đi kèm chủ ngữ`,
          quyTac: `
            <p>Tìm chủ ngữ thật, rồi xem nó thuộc nhóm nào:</p>
            <table class="bang-lt">
              <tr><th>Cấu trúc</th><th>Chia theo</th></tr>
              <tr><td><b>A</b> + as well as / together with / along with / with / accompanied by / in addition to / besides / including / like / unlike / coupled with / followed by / no less than / not to mention + B</td><td><b>A</b> (chủ ngữ đầu)</td></tr>
              <tr><td><b>A</b>, not B, …</td><td><b>A</b></td></tr>
              <tr><td>not B but <b>A</b> · A or <b>B</b> · either A or <b>B</b> · neither A nor <b>B</b> · not only A but also <b>B</b></td><td>Chủ ngữ <b>gần động từ</b></td></tr>
              <tr><td>A and B · both A and B</td><td><b>Số nhiều</b></td></tr>
            </table>
            <p><b>Hai ngoại lệ của <i>and</i>:</b></p>
            <ul>
              <li>A và B cùng chỉ một người, một vật → số ít: <i>The singer and songwriter <b>is</b> coming.</i> · <i>Bread and butter <b>is</b> my breakfast.</i></li>
              <li><i>Each / Every</i> + A and B → số ít: <i>Every teacher and student <b>has</b> a name card.</i></li>
            </ul>
            <p class="chu-thich">Mẹo: cụm nằm giữa hai dấu phẩy không làm thay đổi chủ ngữ. Che cụm đó đi rồi đọc lại câu.</p>`,
          vdMau: `
            <p><button class="noi" data-noi="The headmaster, accompanied by two teachers, is visiting our class.">🔊</button> The <b>headmaster</b>, accompanied by two teachers, <b>is</b> visiting our class.</p>
            <p>Chủ ngữ thật là <i>headmaster</i> (số ít) → <b>is</b>.</p>`,
          songSinh: {
            cau: "The students, along with their teacher, ____ going on a field trip.",
            lc: ["is", "are"], da: 1,
            giai: "Chủ ngữ thật là <i>The students</i> (số nhiều) → <b>are</b>. Cụm <i>along with their teacher</i> không làm thay đổi chủ ngữ."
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
          <tr><th>Số nhiều</th><th>Số ít</th></tr>
          <tr><td><b>A number of</b> students <b>are</b> absent.</td><td><b>The number of</b> students <b>is</b> 40.</td></tr>
          <tr><td>Lan <b>and</b> Mai <b>are</b> here.</td><td>Lan, <b>with</b> Mai, <b>is</b> here.</td></tr>
          <tr><td>Nam <b>and</b> his friends <b>are</b> here.</td><td>Nam, <b>accompanied by</b> his friends, <b>is</b> here.</td></tr>
          <tr><td><b>All</b> students <b>have</b> phones.</td><td><b>Every</b> student <b>has</b> a phone.</td></tr>
          <tr><td><b>Both</b> of them <b>are</b> late.</td><td><b>Each</b> of them <b>is</b> late.</td></tr>
        </table>
        <div class="bay">
          <div class="nhan">Bẫy hay gặp</div>
          <ul>
            <li>Chia theo danh từ gần nhất: <i>The quality of the phones <s>are</s></i> → <b>is</b>.</li>
            <li><i>news / maths</i> đi với <b>is</b>; <i>people / police</i> đi với <b>are</b>.</li>
            <li>Khoảng tiền, thời gian đi với <b>is</b>: <i>Two hours <b>is</b> enough.</i></li>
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
            <li>Chia động từ theo <b>danh từ chính</b>, bỏ qua cụm đứng giữa.</li>
            <li><i>and</i> → số nhiều. <i>or / nor</i> → chia theo chủ ngữ gần động từ.</li>
            <li><i>A + as well as / along with / accompanied by / in addition to … + B</i> → chia theo <b>A</b>. <i>not B but A</i> → chia theo <b>A</b>. <i>Every A and B</i> → số ít.</li>
            <li><i>everyone, each, every</i> → số ít. <i>a number of</i> → số nhiều; <i>the number of</i> → số ít.</li>
            <li><i>news, maths</i>, V-ing, khoảng tiền và thời gian → số ít. <i>people, police</i> → số nhiều.</li>
          </ul>
        </div>
        <div class="bai-sau">
          <div class="nhan">Bài tiếp theo</div>
          <p><b>Bài 27 – Điều kiện loại 3 và hỗn hợp</b> (mở đầu Phần 3).</p>
        </div>`
    }
  ],

  /* Bản tóm tắt hiện ra khi bài khác gợi ý "ôn lại bài 26" */
  onNhanh: `
    <p>Chia theo <b>danh từ chính</b>. <i>and</i> → số nhiều; <i>or / nor</i> → theo chủ ngữ gần; <i>A as well as / along with B</i> → theo A.</p>
    <p><i>everyone, each, the number of</i>, <i>news</i>, V-ing → số ít; <i>a number of, people, police</i> → số nhiều.</p>`
};
