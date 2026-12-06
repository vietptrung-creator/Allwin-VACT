/* =========================================================
   BÀI 4 – MẠO TỪ A / AN / THE
   Bước 1, 5, 6 và Kho ôn thêm lấy câu hỏi từ Google Sheet.
   Sửa chữ: chỉ sửa phần nằm giữa dấu " " hoặc ` `.
   ========================================================= */
window.NOI_DUNG = window.NOI_DUNG || {};
window.NOI_DUNG[4] = {
  lienQuan: {
    hocTruoc: "Bài 3 (danh từ đếm được, không đếm được).",
    deNham: "Chọn a hay an theo âm đầu chứ không theo chữ cái (an hour, a university).",
    gapLai: "Bài 12 (the + so sánh nhất), bài 22 (lượng từ), câu điền mạo từ trong đề THPT."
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
            <li>Chọn <b>a</b> hay <b>an</b> theo âm đầu</li>
            <li>Biết khi nào dùng <b>the</b></li>
            <li>Biết khi nào <b>không dùng</b> mạo từ</li>
          </ul>
        </div>
        <p>Làm 3 câu để ôn lại bài 3.</p>`
    },

    /* ---------- Bước 2: Khám phá ---------- */
    {
      ten: "Khám phá",
      loai: "noi-dung",
      html: `
        <p class="dan">Bấm 🔊 để nghe từng câu.</p>
        <div class="doan-mau">
          <p><button class="noi" data-noi="I have a dog and a cat.">🔊</button> <b>Nam:</b> I have <b>a</b> dog and <b>a</b> cat.</p>
          <p><button class="noi" data-noi="Is the dog big?">🔊</button> <b>Lan:</b> Is <b>the</b> dog big?</p>
          <p><button class="noi" data-noi="Yes, the dog is big, but the cat is very small.">🔊</button> <b>Nam:</b> Yes, <b>the</b> dog is big, but <b>the</b> cat is very small.</p>
          <p><button class="noi" data-noi="I want an animal too. Maybe a rabbit!">🔊</button> <b>Lan:</b> I want <b>an</b> animal too. Maybe <b>a</b> rabbit!</p>
        </div>
        <div class="hop-hoi">
          <div class="nhan">Câu hỏi</div>
          <p>Vì sao lần đầu nói <i>a dog</i>, lần sau lại nói <i>the dog</i>? Vì sao là <i>an animal</i>?</p>
          <details class="goi-y"><summary>Xem gợi ý</summary>
            <p>Lần đầu nhắc đến → <b>a / an</b>. Người nghe đã biết con nào → <b>the</b>.<br>
            <i>animal</i> bắt đầu bằng âm nguyên âm → <b>an</b>.</p>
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
          ten: `a hay an`,
          quyTac: `
            <p><i>a / an</i> chỉ đi với danh từ <b>đếm được số ít</b>.</p>
            <ul>
              <li><b>an</b> + <b>âm</b> nguyên âm: <i>an apple, an egg, an hour</i> (h câm).</li>
              <li><b>a</b> + <b>âm</b> phụ âm: <i>a book, a university</i> (/juː/), <i>a uniform</i>.</li>
            </ul>
            <p class="chu-thich">Xét <b>âm đọc</b>, không xét chữ cái viết.</p>`,
          vdMau: `
            <p><button class="noi" data-noi="She waited for an hour.">🔊</button> She waited for <b>an hour</b>.</p>
            <p><i>hour</i> có h câm, đọc bắt đầu bằng âm nguyên âm → <b>an</b>.</p>`,
          songSinh: {
            cau: "He is ____ honest boy.",
            lc: ["a", "an"], da: 1,
            giai: "<i>honest</i> có h câm → <b>an</b>."
          }
        },
        {
          ten: `Khi dùng a / an`,
          quyTac: `
            <ul>
              <li>Lần đầu nhắc đến: <i>I see a bird.</i></li>
              <li>Một cái bất kỳ: <i>I need a pen.</i></li>
              <li>Nghề nghiệp: <i>She is a nurse.</i></li>
            </ul>`,
          vdMau: `
            <p><button class="noi" data-noi="My father is an engineer.">🔊</button> My father is <b>an engineer</b>.</p>
            <p>Nói về nghề nghiệp; <i>engineer</i> bắt đầu bằng âm nguyên âm → <b>an</b>.</p>`,
          songSinh: {
            cau: "My aunt is ____ teacher.",
            lc: ["a", "an"], da: 0,
            giai: "Nghề nghiệp; <i>teacher</i> bắt đầu bằng âm phụ âm → <b>a</b>."
          }
        },
        {
          ten: `Khi dùng the`,
          quyTac: `
            <ul>
              <li>Người nghe đã biết (đã nhắc trước đó).</li>
              <li>Vật duy nhất: <i>the sun, the moon, the earth</i>.</li>
              <li>Có cụm xác định: <i>the book on the table</i>.</li>
              <li>Nhạc cụ: <i>play the guitar</i>; so sánh nhất, số thứ tự: <i>the best, the first</i>.</li>
            </ul>`,
          vdMau: `
            <p><button class="noi" data-noi="I bought a book. The book is very interesting.">🔊</button> I bought a book. <b>The</b> book is very interesting.</p>
            <p>Nhắc lần thứ hai, người nghe đã biết cuốn nào → <b>the</b>.</p>`,
          songSinh: {
            cau: "I have a cat. ____ cat is black.",
            lc: ["A", "The"], da: 1,
            giai: "Con mèo đã được nhắc đến → <b>The</b>."
          }
        },
        {
          ten: `Không dùng mạo từ (Ø)`,
          quyTac: `
            <ul>
              <li>Danh từ số nhiều hoặc không đếm được nói chung: <i>Cats are cute. Milk is good for you.</i></li>
              <li>Bữa ăn: <i>have breakfast</i>.</li>
              <li>Thể thao, môn học: <i>play football, study English</i>.</li>
              <li><i>go to school, go to bed, go home</i>.</li>
            </ul>`,
          vdMau: `
            <p><button class="noi" data-noi="We play football after school.">🔊</button> We play <b>football</b> after school.</p>
            <p>Môn thể thao → không dùng mạo từ (so sánh: <i>play <b>the</b> guitar</i>).</p>`,
          songSinh: {
            cau: "My brother plays ____ badminton every day.",
            lc: ["Ø (không dùng mạo từ)", "the"], da: 0,
            giai: "Môn thể thao → <b>không dùng mạo từ</b>."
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
          <tr><th>a / an</th><th>the</th></tr>
          <tr><td>Lần đầu nhắc: I see <b>a</b> bird.</td><td>Đã biết: <b>The</b> bird is very small.</td></tr>
          <tr><td>Nghề nghiệp: She is <b>a</b> doctor.</td><td>Vật duy nhất: <b>the</b> sun, <b>the</b> moon</td></tr>
          <tr><td><b>an</b> hour, <b>an</b> umbrella</td><td><b>the</b> first day, <b>the</b> best student</td></tr>
        </table>
        <div class="bay">
          <div class="nhan">Bẫy hay gặp</div>
          <ul>
            <li><i>a university, a uniform</i> (âm /juː/) · <i>an hour, an honest man</i> (h câm).</li>
            <li><i>play football</i> không có <i>the</i>, nhưng <i>play <b>the</b> piano</i> thì có.</li>
            <li><i>have breakfast</i> không có <i>a</i>.</li>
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
            <li><b>a / an</b> + danh từ đếm được số ít, chọn theo <b>âm đầu</b>.</li>
            <li><b>the</b>: đã biết, duy nhất, có cụm xác định, nhạc cụ.</li>
            <li><b>Không dùng mạo từ</b>: danh từ nói chung, bữa ăn, thể thao, môn học.</li>
          </ul>
        </div>
        <div class="bai-sau">
          <div class="nhan">Bài tiếp theo</div>
          <p><b>Bài 5 – Đại từ và tính từ sở hữu.</b></p>
          <p class="chu-thich"><i>the</i> + so sánh nhất gặp lại ở <b>bài 12</b>.</p>
        </div>`
    }
  ],

  onNhanh: `
    <p><b>a / an</b> + danh từ đếm được số ít, chọn theo âm (<i>an hour, a university</i>).</p>
    <p><b>the</b>: đã biết, duy nhất (<i>the sun</i>), nhạc cụ. Không mạo từ: nói chung, bữa ăn, thể thao, môn học.</p>`
};
