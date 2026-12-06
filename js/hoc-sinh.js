/* =========================================================
   TRANG HỌC SINH – ALLWIN_V-ACT
   Lộ trình theo cấp độ · bài học 7 bước · luyện tập có truy gốc lỗi · XP · xếp hạng
   ========================================================= */
const app = document.getElementById("app");
/* Danh hiệu theo trình độ: [XP tối thiểu, tên, mã trình độ] */
const MOC_DANH_HIEU = [
  [0, "Starter", "Pre-A1"], [600, "Elementary", "A1"], [1500, "Pre-Intermediate", "A2"],
  [3000, "Intermediate", "B1"], [5000, "Upper-Intermediate", "B2"], [8000, "Advanced", "C1"]
];

let phienHS = null;     // { token, nguoiDung }
let tienDo = null;      // { tongXP, xpTuan, chuoiNgay, danhHieu, buoc, diem }
const khoBaiTap = {};   // bài → { nhom, cau }
let moLienQuan = null;
const moPhan = {};      // phần nào đang mở danh sách bài

/* ---------- Tiện ích ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const thongTinBai = so => DANH_SACH_BAI.find(b => b.so === so);
const noiDung = so => (window.NOI_DUNG || {})[so];

function luuPhien(p) { try { p ? localStorage.setItem("phienHS", JSON.stringify(p)) : localStorage.removeItem("phienHS"); } catch (e) { /* bỏ qua */ } }
function docPhien() { try { return JSON.parse(localStorage.getItem("phienHS")); } catch (e) { return null; } }

let hetToast = null;
function toast(chu, xp) {
  const t = document.getElementById("toast");
  t.textContent = chu; t.className = "toast" + (xp ? " xp" : "");
  clearTimeout(hetToast); hetToast = setTimeout(() => t.classList.add("hidden"), 2200);
}

function danhHieu(xp) {
  let cur = MOC_DANH_HIEU[0], ke = null;
  MOC_DANH_HIEU.forEach((m, i) => { if (xp >= m[0]) { cur = m; ke = MOC_DANH_HIEU[i + 1] || null; } });
  return { ten: cur[1], ma: cur[2], tu: cur[0], den: ke ? ke[0] : null, keTiep: ke ? ke[1] : null };
}

/* Đọc câu tiếng Anh bằng giọng máy */
function noi(chu) {
  if (!("speechSynthesis" in window)) { toast("Máy này chưa hỗ trợ đọc âm thanh"); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(chu);
  u.lang = "en-US"; u.rate = 0.85;
  const giong = speechSynthesis.getVoices().find(v => /^en(-|_)US/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
  if (giong) u.voice = giong;
  speechSynthesis.speak(u);
}
document.addEventListener("click", e => { const b = e.target.closest(".noi"); if (b) noi(b.dataset.noi); });

/* Gọi máy chủ; hết phiên thì quay về đăng nhập */
async function api(action, duLieu = {}) {
  try {
    return await goiAPI(action, Object.assign({ token: phienHS && phienHS.token }, duLieu));
  } catch (e) {
    if (/hết hạn|đăng nhập lại/i.test(e.message)) { luuPhien(null); phienHS = null; manDangNhap("Phiên đăng nhập đã hết hạn, em đăng nhập lại nhé."); }
    throw e;
  }
}

function capNhatTienDo(td) {
  if (!td) return;
  tienDo = Object.assign({}, tienDo || {}, {
    tongXP: td.tongXP, xpTuan: td.xpTuan, chuoiNgay: td.chuoiNgay, danhHieu: td.danhHieu, buoc: td.buoc || {}, diem: td.diem || {}
  });
  const dh = danhHieu(tienDo.tongXP || 0);
  document.getElementById("chipXP").textContent = `${dh.ten} · ${tienDo.tongXP || 0} XP`;
}

/* Ghi kết quả (không chặn giao diện) */
async function ghi(loai, duLieu) {
  if (loai === "buoc" && tienDo) {               // cập nhật thanh bước ngay, không chờ máy chủ
    const b = tienDo.buoc[duLieu.bai] = tienDo.buoc[duLieu.bai] || [];
    if (!b.includes(duLieu.buoc)) b.push(duLieu.buoc);
  }
  try {
    const kq = await api("luuKetQua", Object.assign({ loai }, duLieu));
    const truoc = danhHieu((tienDo && tienDo.tongXP) || 0).ten;
    capNhatTienDo(kq);
    if (kq.xpThem > 0) toast(`+${kq.xpThem} XP`, true);
    const sau = danhHieu(kq.tongXP || 0).ten;
    if (sau !== truoc) setTimeout(() => toast(`Em đã lên trình độ ${sau}!`, true), 2300);
    return kq;
  } catch (e) { toast("Chưa lưu được kết quả: " + e.message); return null; }
}

/* =========================================================
   ĐĂNG NHẬP
   ========================================================= */
function manDangNhap(thongBao) {
  document.getElementById("thanhTren").classList.add("hidden");
  app.innerHTML = `
    <div class="card login">
      <div class="logo">AW</div>
      <h1>ALLWIN_V-ACT</h1>
      <p class="hint">Ngữ pháp tiếng Anh liên thông · từ cơ bản đến nâng cao</p>
      <input id="tenDN" placeholder="Tên đăng nhập (vd 2k9_annv)" autocomplete="username" autocapitalize="none">
      <input id="matKhau" type="password" placeholder="Mật khẩu" autocomplete="current-password">
      <p class="err" id="loiDN">${thongBao ? esc(thongBao) : ""}</p>
      <button class="btn btn-primary" id="btnDN">Vào học</button>
      <p class="hint">Tài khoản do thầy cấp. Quên mật khẩu thì báo thầy nhé.</p>
    </div>`;
  const vao = async () => {
    const ten = document.getElementById("tenDN").value.trim(), mk = document.getElementById("matKhau").value.trim();
    if (!ten || !mk) { document.getElementById("loiDN").textContent = "Em nhập đủ tên đăng nhập và mật khẩu nhé."; return; }
    const nut = document.getElementById("btnDN"); nut.disabled = true; nut.textContent = "Đang vào…";
    try {
      const kq = await goiAPI("dangNhap", { tenDangNhap: ten, matKhau: mk });
      phienHS = { token: kq.token, nguoiDung: kq.nguoiDung };
      luuPhien(phienHS);
      await batDau();
    } catch (e) {
      document.getElementById("loiDN").textContent = e.message;
      nut.disabled = false; nut.textContent = "Vào học";
    }
  };
  document.getElementById("btnDN").onclick = vao;
  document.getElementById("matKhau").onkeydown = e => { if (e.key === "Enter") vao(); };
}

async function batDau() {
  document.getElementById("thanhTren").classList.remove("hidden");
  app.innerHTML = '<p class="hint">Đang tải tiến độ…</p>';
  try { capNhatTienDo(await api("tienDo")); }
  catch (e) { if (!phienHS) return; capNhatTienDo({ tongXP: 0, xpTuan: 0, chuoiNgay: 0, buoc: {}, diem: {} }); toast("Chưa tải được tiến độ: " + e.message); }
  manBanDo();
}

/* =========================================================
   LỘ TRÌNH THEO CẤP ĐỘ
   ========================================================= */
function trangThaiBai(so) {
  if (!noiDung(so)) return "sap-mo";
  const buoc = (tienDo.buoc || {})[so] || [];
  const diemLT = ((tienDo.diem || {})[so] || {})["luyen-tap"] || 0;
  if (buoc.includes(noiDung(so).buoc.length) && diemLT >= 70) return "xong";
  if (buoc.length) return "dang-hoc";
  return "mo";
}

function buocTiepTheo(so) {
  const xong = (tienDo.buoc || {})[so] || [];
  for (let i = 1; i <= noiDung(so).buoc.length; i++) if (!xong.includes(i)) return i;
  return 1;
}

function manBanDo() {
  window.scrollTo(0, 0);
  const u = phienHS.nguoiDung, xp = tienDo.tongXP || 0, dh = danhHieu(xp);
  const pt = dh.den ? Math.round(100 * (xp - dh.tu) / (dh.den - dh.tu)) : 100;

  app.innerHTML = `
    <section class="card">
      <div class="chao">
        <div class="huy-hieu">${dh.ma}</div>
        <div style="flex:1">
          <div class="ten">${esc(u.tenHienThi)}${u.khoa ? ` <span class="khoa">${esc(u.khoa)}</span>` : ""}</div>
          <div class="dong-dh"><b>${dh.ten}</b> · ${xp} XP</div>
          <div class="thanh-xp"><div style="width:${pt}%"></div></div>
          <div class="so-lieu">
            <span>${dh.den ? `Còn ${dh.den - xp} XP lên ${dh.keTiep}` : "Trình độ cao nhất"}</span>
            <span>Chuỗi: ${tienDo.chuoiNgay || 0} ngày</span>
            <span>Tuần này: ${tienDo.xpTuan || 0} XP</span>
          </div>
        </div>
      </div>
    </section>
    <div id="lotrinh"></div>`;

  const lt = document.getElementById("lotrinh");
  CAP_DO.forEach(cd => {
    const ds = DANH_SACH_BAI.filter(b => b.so >= cd.tu && b.so <= cd.den);
    const daXong = ds.filter(b => trangThaiBai(b.so) === "xong").length;
    const soMo = ds.filter(b => noiDung(b.so)).length;
    const moCapDo = soMo > 0;
    if (!(cd.so in moPhan)) moPhan[cd.so] = moCapDo;   // phần đã có bài thì mở sẵn
    const khoi = document.createElement("section");
    khoi.className = "cap-do" + (moCapDo ? "" : " khoa-cd") + (moPhan[cd.so] ? " dang-mo" : "");
    khoi.innerHTML = `<button class="cap-do-dau" aria-expanded="${moPhan[cd.so]}">
        <div><div class="nhan">${cd.nhanPhan || `Phần ${cd.so} · Bài ${cd.tu}–${cd.den}`}</div><div class="cap-do-ten">${cd.ten} <span>(${cd.trinhDo})</span></div></div>
        <div class="cap-do-so">${moCapDo ? `${daXong}/${ds.length} ${cd.nhanPhan ? "chuyên đề" : "bài"}` : "Sắp mở"}<span class="mui">${moPhan[cd.so] ? "▲" : "▼"}</span></div>
      </button>`;
    khoi.querySelector(".cap-do-dau").onclick = () => { moPhan[cd.so] = !moPhan[cd.so]; manBanDo(); };
    if (moPhan[cd.so]) {
      const duong = document.createElement("div");
      duong.className = "duong";
      ds.forEach(b => duong.appendChild(theBai(b)));
      khoi.appendChild(duong);
    }
    lt.appendChild(khoi);
  });
}


function theBai(b) {
  const tt = trangThaiBai(b.so), nd = noiDung(b.so);
  const soBuoc = ((tienDo.buoc || {})[b.so] || []).length;
  const nhan = { "sap-mo": "Sắp mở", "xong": "Hoàn thành", "dang-hoc": `Đang học · ${soBuoc}/${nd ? nd.buoc.length : 7}`, "mo": "Chưa học" }[tt];
  const el = document.createElement("div");
  el.className = "chang " + tt;
  el.innerHTML = `
    <div class="so">${tt === "xong" ? "✓" : b.so}</div>
    <div class="noi-dung-chang">
      <div class="ten-bai">${nhanBai(b)}. ${esc(b.ten)}</div>
      <div class="dong-tt"><span class="pill pill-${tt}">${nhan}</span>
        ${nd ? `<button class="lien-quan-btn">Liên quan</button>` : ""}</div>
      ${!nd && b.hocTruoc && b.hocTruoc.length ? `<div class="phu">Học trước: Bài ${b.hocTruoc.join(", ")}</div>` : ""}
      ${nd && moLienQuan === b.so ? `<div class="lien-quan">
        <p><b>Học trước:</b> ${nd.lienQuan.hocTruoc}</p>
        <p><b>Dễ nhầm:</b> ${nd.lienQuan.deNham}</p>
        <p><b>Gặp lại ở:</b> ${nd.lienQuan.gapLai}</p></div>` : ""}
    </div>`;
  if (nd) {
    el.onclick = e => {
      if (e.target.closest(".lien-quan-btn")) { moLienQuan = moLienQuan === b.so ? null : b.so; manBanDo(); return; }
      if (e.target.closest(".lien-quan")) return;
      manBaiHoc(b.so, buocTiepTheo(b.so));
    };
  }
  return el;
}

function capDoCua(so) { return CAP_DO.find(c => so >= c.tu && so <= c.den) || CAP_DO[0]; }

/* =========================================================
   BÀI HỌC 7 BƯỚC
   ========================================================= */
async function layBaiTap(so) {
  if (!khoBaiTap[so]) {
    const kq = await api("layBaiTap", { bai: so });
    khoBaiTap[so] = { nhom: kq.nhom || [], cau: kq.cau || [] };
  }
  return khoBaiTap[so];
}

async function manBaiHoc(so, buoc) {
  window.scrollTo(0, 0);
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  const b = thongTinBai(so), nd = noiDung(so), bc = nd.buoc[buoc - 1];
  const xong = (tienDo.buoc || {})[so] || [];
  const tong = nd.buoc.length;

  app.innerHTML = `
    <div class="bai-dau">
      <button class="quay" title="Về lộ trình">←</button>
      <div><div class="ten-bai">${nhanBai(b)}. ${esc(b.ten)}</div><div class="phu">${capDoCua(so).nhanPhan ? capDoCua(so).ten : `Phần ${capDoCua(so).so} · ${capDoCua(so).ten}`}</div></div>
    </div>
    <div class="thanh-buoc">${nd.buoc.map((x, i) => `<button title="Bước ${i + 1}: ${esc(x.ten)}" class="${i + 1 === buoc ? "dang" : xong.includes(i + 1) ? "xong" : ""}" data-b="${i + 1}"></button>`).join("")}</div>
    <div class="ten-buoc">Bước ${buoc}/${tong} · ${esc(bc.ten)}</div>
    <section class="card" id="noiDungBuoc"></section>`;
  app.querySelector(".quay").onclick = manBanDo;
  app.querySelectorAll(".thanh-buoc button").forEach(x => x.onclick = () => manBaiHoc(so, Number(x.dataset.b)));

  const khung = document.getElementById("noiDungBuoc");
  const sang = () => buoc < tong ? manBaiHoc(so, buoc + 1) : manBanDo();

  if (bc.loai === "noi-dung" || bc.loai === "ly-thuyet") {
    const laLT = bc.loai === "ly-thuyet";
    khung.innerHTML = (laLT ? (bc.moDau || "") + '<div id="cacMuc"></div>' : bc.html) + `
      <div class="nut-duoi">
        <button class="btn" id="lui" ${buoc === 1 ? "disabled" : ""}>Quay lại</button>
        <button class="btn btn-primary" id="toi">${buoc === tong ? "Hoàn thành bài" : "Tiếp"}</button>
      </div>`;
    if (laLT) veLyThuyet(bc, xong.includes(buoc));
    if (buoc === tong) {
      const hop = document.createElement("div");
      hop.className = "kho-on";
      hop.innerHTML = `<div class="nhan">Kho ôn thêm</div><p>Làm thêm câu hỏi để nhớ lâu hơn. Phần này không tính vào việc hoàn thành bài.</p>
        <button class="btn" id="moKho">Làm Kho ôn thêm</button>`;
      khung.insertBefore(hop, khung.querySelector(".nut-duoi"));
      document.getElementById("moKho").onclick = () => manKhoOnThem(so);
    }
    document.getElementById("lui").onclick = () => manBaiHoc(so, buoc - 1);
    document.getElementById("toi").onclick = async () => {
      const luu = ghi("buoc", { bai: so, buoc });
      if (buoc === tong) {
        document.getElementById("toi").disabled = true;
        await luu;
        const diemLT = ((tienDo.diem || {})[so] || {})["luyen-tap"] || 0;
        if (diemLT < 70) toast("Em cần đạt từ 70% ở bước Luyện tập để hoàn thành bài.");
      }
      sang();
    };
    return;
  }

  // Bước có bài tập
  khung.innerHTML = (bc.moDau || "") + '<p class="hint">Đang tải câu hỏi…</p>';
  let bt;
  try { bt = await layBaiTap(so); }
  catch (e) { khung.innerHTML = `<p class="err">Không tải được câu hỏi: ${esc(e.message)}</p>`; return; }
  const ds = bt.cau.filter(c => c.phan === bc.phan && c.lc.length === 4 && c.da >= 0);
  if (!ds.length) {
    khung.innerHTML = `<p>Thầy chưa đưa câu hỏi cho phần này.</p>
      <div class="nut-duoi"><button class="btn" id="lui">Quay lại</button><button class="btn btn-primary" id="toi">Tiếp</button></div>`;
    document.getElementById("lui").onclick = () => manBaiHoc(so, Math.max(1, buoc - 1));
    document.getElementById("toi").onclick = sang;
    return;
  }
  chayBaiTap(khung, so, buoc, bc, ds, bt.nhom, sang);
}

/* ---------- Kho ôn thêm: câu hỏi phần "on-them", làm sau khi học xong ---------- */
async function manKhoOnThem(so) {
  window.scrollTo(0, 0);
  const b = thongTinBai(so), tong = noiDung(so).buoc.length;
  app.innerHTML = `
    <div class="bai-dau">
      <button class="quay" title="Về bài học">←</button>
      <div><div class="ten-bai">${nhanBai(b)}. ${esc(b.ten)}</div><div class="phu">Kho ôn thêm</div></div>
    </div>
    <section class="card" id="noiDungBuoc"><p class="hint">Đang tải câu hỏi…</p></section>`;
  const veBai = () => manBaiHoc(so, tong);
  app.querySelector(".quay").onclick = veBai;
  const khung = document.getElementById("noiDungBuoc");
  let bt;
  try { bt = await layBaiTap(so); }
  catch (e) { khung.innerHTML = `<p class="err">Không tải được câu hỏi: ${esc(e.message)}</p>`; return; }
  const ds = bt.cau.filter(c => c.phan === "on-them" && c.lc.length === 4 && c.da >= 0);
  if (!ds.length) {
    khung.innerHTML = `<p>Thầy chưa đưa câu hỏi vào Kho ôn thêm của bài này.</p>
      <div class="nut-duoi"><button class="btn btn-primary" id="toi">Về bài học</button></div>`;
    document.getElementById("toi").onclick = veBai;
    return;
  }
  chayBaiTap(khung, so, tong, { ten: "Kho ôn thêm", phan: "on-them" }, ds, bt.nhom, veBai);
}

/* ---------- Bước Lý thuyết: Quy tắc → Ví dụ mẫu → Ví dụ song sinh ----------
   Mục sau chỉ hiện khi em đã trả lời câu song sinh của mục trước.
   Bước đã học xong thì mở sẵn tất cả các mục. */
function veLyThuyet(bc, daHoc) {
  const vung = document.getElementById("cacMuc"), toi = document.getElementById("toi");
  let soDaLam = 0;
  const capNhatNut = () => {
    toi.disabled = !daHoc && soDaLam < bc.muc.length;
    toi.title = toi.disabled ? "Làm xong các ví dụ song sinh để đi tiếp" : "";
  };

  function taoMuc(k) {
    const m = bc.muc[k], ss = m.songSinh;
    const el = document.createElement("div");
    el.className = "muc-lt";
    el.innerHTML = `
      <div class="muc-dau"><span class="muc-so">Mục ${k + 1}</span>${m.ten}</div>
      <div class="quy-tac">${m.quyTac}</div>
      <div class="vd-mau"><div class="nhan">Ví dụ mẫu</div>${m.vdMau}</div>
      <div class="song-sinh"><div class="nhan">Ví dụ song sinh · Em tự làm</div>
        <p class="ss-cau">${ss.cau}</p>
        <div class="ss-lc">${ss.lc.map((o, j) => `<button data-j="${j}"><b>${"ABCD"[j]}.</b> ${o}</button>`).join("")}</div>
        <div class="ss-giai hidden"></div>
      </div>`;
    const cacNut = el.querySelectorAll(".ss-lc button");
    cacNut.forEach(nut => nut.onclick = () => {
      const j = Number(nut.dataset.j), dung = j === ss.da;
      cacNut.forEach((x, t) => {
        x.disabled = true;
        if (t === ss.da) x.classList.add("dung"); else if (t === j) x.classList.add("sai");
      });
      const g = el.querySelector(".ss-giai");
      g.className = "ss-giai " + (dung ? "ok" : "chua");
      g.innerHTML = `<b>${dung ? "Chính xác." : "Chưa đúng. Đáp án: " + "ABCD"[ss.da] + "."}</b> ${ss.giai}`;
      soDaLam++;
      capNhatNut();
      if (!daHoc && k + 1 < bc.muc.length) {
        const moi = taoMuc(k + 1);
        vung.appendChild(moi);
        setTimeout(() => moi.scrollIntoView({ behavior: "smooth", block: "start" }), 600);
      }
    });
    return el;
  }

  const soHien = daHoc ? bc.muc.length : 1;
  for (let k = 0; k < soHien; k++) vung.appendChild(taoMuc(k));
  capNhatNut();
}

/* ---------- Làm bài tập: từng câu một, phản hồi ngay ---------- */
function chayBaiTap(khung, so, buoc, bc, ds, nhom, sang) {
  let i = 0, dung = 0;
  const dauBuoc = bc.moDau ? `<div class="mo-dau">${bc.moDau}</div>` : "";

  function veCau() {
    const c = ds[i];
    const n = c.nhom ? nhom.find(x => x.ma === c.nhom) : null;
    khung.innerHTML = (i === 0 ? dauBuoc : "") + `
      <div class="tien-do-cau">Câu ${i + 1}/${ds.length}</div>
      ${n ? `<div class="chi-dan">${n.chiDan}</div>` : ""}
      ${n && n.doanVan.length ? `<div class="doan-van">${n.doanVan.map(p => `<p>${p}</p>`).join("")}</div>` : ""}
      ${c.hoi ? `<div class="de-bai">${c.hoi}</div>` : ""}
      <div class="lua-chon">${c.lc.map((o, j) => `<button data-j="${j}"><b>${"ABCD"[j]}.</b>${o}</button>`).join("")}</div>
      <div id="phanHoi"></div>`;
    khung.querySelectorAll(".lua-chon button").forEach(nut => nut.onclick = () => chon(Number(nut.dataset.j)));
  }

  function chon(j) {
    const c = ds[i], dungKhong = j === c.da;
    if (dungKhong) dung++;
    khung.querySelectorAll(".lua-chon button").forEach((nut, k) => {
      nut.disabled = true;
      if (k === c.da) nut.classList.add("dung");
      else if (k === j) nut.classList.add("sai");
    });
    let html = `<div class="phan-hoi ${dungKhong ? "dung" : "sai"}">
      <b>${dungKhong ? "Chính xác." : `Chưa đúng. Đáp án: ${"ABCD"[c.da]}.`}</b> ${c.gt || ""}</div>`;
    if (!dungKhong && c.onLai) {
      const goc = thongTinBai(Number(c.onLai));
      if (goc) {
        html += noiDung(goc.so)
          ? `<div class="truy-goc"><b>Truy gốc lỗi:</b> câu này dựa trên <b>Bài ${goc.so}. ${esc(goc.ten)}</b>.<br>
               <button class="btn" id="onGoc">Ôn nhanh bài ${goc.so}</button></div>`
          : `<div class="truy-goc"><b>Truy gốc lỗi:</b> câu này liên quan đến <b>Bài ${goc.so}. ${esc(goc.ten)}</b>. Bài này sắp mở, em ghi nhớ để học kỹ nhé.</div>`;
      }
    }
    html += `<div class="nut-duoi"><span></span><button class="btn btn-primary" id="tiepCau">${i + 1 < ds.length ? "Câu tiếp" : "Xem kết quả"}</button></div>`;
    document.getElementById("phanHoi").innerHTML = html;
    const nutOn = document.getElementById("onGoc");
    if (nutOn) nutOn.onclick = () => moOnNhanh(Number(c.onLai));
    document.getElementById("tiepCau").onclick = () => { i++; i < ds.length ? veCau() : ketQua(); };
    document.getElementById("phanHoi").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  async function ketQua() {
    const pt = Math.round(100 * dung / ds.length);
    const laLuyenTap = bc.phan === "luyen-tap", laKho = bc.phan === "on-them";
    khung.innerHTML = `
      <div class="ket-qua">
        <div>${esc(bc.ten)}</div>
        <div class="diem">${dung}/${ds.length}</div>
        <p>${laLuyenTap ? (pt >= 70 ? "Đạt yêu cầu (từ 70% trở lên)." : "Chưa đạt. Cần từ 70% để qua bài, em làm lại nhé.") : (pt >= 70 ? "Làm tốt lắm!" : "Ôn lại phần Lý thuyết rồi thử lần nữa nhé.")}</p>
        <p class="hint" id="xpNhan">Đang lưu kết quả…</p>
        <div class="nut-duoi">
          <button class="btn" id="lamLai">Làm lại</button>
          <button class="btn btn-primary" id="tiepTuc">${laKho ? "Về bài học" : buoc < noiDung(so).buoc.length ? "Tiếp tục" : "Về lộ trình"}</button>
        </div>
      </div>`;
    document.getElementById("lamLai").onclick = () => { i = 0; dung = 0; veCau(); };
    document.getElementById("tiepTuc").onclick = sang;
    const kq = await ghi("bai-tap", { bai: so, phan: bc.phan, soDung: dung, tongCau: ds.length });
    if (!laKho) await ghi("buoc", { bai: so, buoc });
    const o = document.getElementById("xpNhan");
    if (o) o.textContent = kq ? (kq.xpThem > 0 ? `Em nhận được ${kq.xpThem} XP.` : "Làm lại không cộng thêm XP, nhưng kết quả vẫn được ghi.") : "";
  }

  veCau();
}

/* ---------- Ôn nhanh bài gốc (truy gốc lỗi) ---------- */
function moOnNhanh(so) {
  const b = thongTinBai(so), nd = noiDung(so);
  const box = document.getElementById("overlayBox");
  box.innerHTML = `<h2>Ôn nhanh · ${nhanBai(b)} – ${esc(b.ten)}</h2>${nd.onNhanh}
    <div class="nut-duoi"><button class="btn" id="hocLai">Học lại cả bài</button><button class="btn btn-primary" id="dong">Đã hiểu, làm tiếp</button></div>`;
  document.getElementById("overlay").classList.remove("hidden");
  ghi("on-goc", { bai: so });
  document.getElementById("dong").onclick = () => document.getElementById("overlay").classList.add("hidden");
  document.getElementById("hocLai").onclick = () => { document.getElementById("overlay").classList.add("hidden"); manBaiHoc(so, 3); };
}

/* =========================================================
   BẢNG XẾP HẠNG
   ========================================================= */
let xhPham = "khoa", xhKieu = "tuan";
async function manXepHang() {
  window.scrollTo(0, 0);
  const khoa = phienHS.nguoiDung.khoa;
  app.innerHTML = `
    <div class="bai-dau"><button class="quay">←</button><div class="ten-bai">Bảng xếp hạng</div></div>
    <section class="card">
      <div class="chon-nhom">
        ${khoa ? `<button data-p="khoa" class="${xhPham === "khoa" ? "chon" : ""}">Khóa ${esc(khoa)}</button>` : ""}
        <button data-p="tat-ca" class="${xhPham === "tat-ca" || !khoa ? "chon" : ""}">Tất cả</button>
      </div>
      <div class="chon-nhom">
        <button data-k="tuan" class="${xhKieu === "tuan" ? "chon" : ""}">Tuần này</button>
        <button data-k="tong" class="${xhKieu === "tong" ? "chon" : ""}">Tổng</button>
      </div>
      <div id="dsXH"><p class="hint">Đang tải…</p></div>
      <p class="hint">Bảng tuần làm mới vào 0 giờ thứ Hai.</p>
    </section>`;
  app.querySelector(".quay").onclick = manBanDo;
  app.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { xhPham = b.dataset.p; manXepHang(); });
  app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { xhKieu = b.dataset.k; manXepHang(); });
  try {
    const kq = await api("bangXepHang", { pham: khoa ? xhPham : "tat-ca", kieu: xhKieu });
    const dong = x => `<div class="hang ${x.laToi ? "toi" : ""}"><span class="vt ${x.hang <= 3 ? "top top" + x.hang : ""}">${x.hang}</span>
      <span class="ten">${esc(x.ten)} <small>${esc(x.khoa)} · ${esc(x.danhHieu)}</small></span><span class="xp">${x.xp} XP</span></div>`;
    let html = kq.ds.map(dong).join("") || '<p class="hint">Chưa có ai.</p>';
    if (kq.toi && kq.toi.hang > kq.ds.length) html += `<p class="hint" style="text-align:center">…</p>` + dong(kq.toi);
    document.getElementById("dsXH").innerHTML = html;
  } catch (e) {
    const o = document.getElementById("dsXH"); if (o) o.innerHTML = `<p class="err">${esc(e.message)}</p>`;
  }
}

/* =========================================================
   KHỞI ĐỘNG
   ========================================================= */
document.getElementById("veBanDo").onclick = () => phienHS && manBanDo();
document.getElementById("moXepHang").onclick = () => phienHS && manXepHang();
document.getElementById("dangXuat").onclick = () => { luuPhien(null); phienHS = null; tienDo = null; manDangNhap(); };
document.getElementById("overlay").onclick = e => { if (e.target.id === "overlay") e.currentTarget.classList.add("hidden"); };
if ("speechSynthesis" in window) speechSynthesis.getVoices();

phienHS = docPhien();
if (phienHS && phienHS.token) batDau(); else manDangNhap();
