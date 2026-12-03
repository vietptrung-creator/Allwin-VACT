/* =========================================================
   TRANG QUẢN TRỊ – NHẬP BÀI TẬP
   ========================================================= */
const $ = id => document.getElementById(id);
let token = null;
let banDoc = null;          // kết quả đọc đang xem trước
let fileChon = null;
let tabHienTai = "word";

/* ---------- Đăng nhập ---------- */
function layPhien() { try { return JSON.parse(sessionStorage.getItem("phienGV")); } catch (e) { return null; } }
function luuPhien(p) { try { p ? sessionStorage.setItem("phienGV", JSON.stringify(p)) : sessionStorage.removeItem("phienGV"); } catch (e) { /* bỏ qua */ } }

async function dangNhap() {
  $("loiDN").textContent = "";
  const ten = $("tenDN").value.trim(), mk = $("matKhau").value.trim();
  if (!ten || !mk) { $("loiDN").textContent = "Nhập tên đăng nhập và mật khẩu."; return; }
  $("btnDangNhap").disabled = true;
  try {
    const kq = await goiAPI("dangNhap", { tenDangNhap: ten, matKhau: mk });
    if (kq.nguoiDung.vaiTro !== "gv") throw new Error("Tài khoản này không phải tài khoản giáo viên.");
    luuPhien({ token: kq.token, ten: kq.nguoiDung.tenHienThi });
    vaoTrangChinh();
  } catch (e) { $("loiDN").textContent = e.message; }
  $("btnDangNhap").disabled = false;
}

function vaoTrangChinh() {
  const p = layPhien();
  token = p.token;
  $("userName").textContent = p.ten;
  $("userBox").classList.remove("hidden");
  $("khungDangNhap").classList.add("hidden");
  $("khungChinh").classList.remove("hidden");
  taiDaCo(); taiTongQuan();
}

function xuLyLoiPhien(e) {
  if (/hết hạn|đăng nhập lại/i.test(e.message)) { luuPhien(null); location.reload(); }
}

/* ---------- Chọn bài, phần ---------- */
function dienChon() {
  $("chonBai").innerHTML = DANH_SACH_BAI.map(b => `<option value="${b.so}">Bài ${b.so} – ${b.ten} (${b.chang})</option>`).join("");
  $("chonPhan").innerHTML = CAC_PHAN.map(p => `<option value="${p.ma}">${p.ten}</option>`).join("");
  const onLai = '<option value="">—</option>' + DANH_SACH_BAI.map(b => `<option value="${b.so}">Bài ${b.so}</option>`).join("");
  window.LUA_CHON_ON_LAI = onLai;
}
const baiChon = () => Number($("chonBai").value);
const phanChon = () => $("chonPhan").value;
const tenPhan = ma => (CAC_PHAN.find(p => p.ma === ma) || {}).ten || ma;

/* ---------- Đọc bài tập ---------- */
async function docNguon() {
  $("loiDoc").textContent = "";
  $("thongBaoLuu").textContent = "";
  try {
    let lines;
    if (tabHienTai === "word") {
      if (!fileChon) throw new Error("Chọn một file .docx trước.");
      lines = await dongTuWord(fileChon);
    } else {
      const s = $("oDan").value;
      if (!s.trim()) throw new Error("Dán nội dung bài tập vào ô trước.");
      lines = dongTuVanBan(s);
    }
    banDoc = docBaiTap(lines);
    if (!banDoc.cau.length) throw new Error("Không tìm thấy câu hỏi nào. Mỗi câu cần bắt đầu bằng \"Question 1:\" hoặc \"Câu 1:\".");
    veXemTruoc();
  } catch (e) {
    $("loiDoc").textContent = e.message;
    $("khungXemTruoc").classList.add("hidden");
  }
}

function veXemTruoc() {
  const { nhom, cau, canhBao } = banDoc;
  $("khungXemTruoc").classList.remove("hidden");
  $("tomTat").textContent = `Đọc được ${cau.length} câu` + (nhom.some(n => n.doanVan.length) ? `, ${nhom.filter(n => n.doanVan.length).length} bài đọc` : "") +
    ` → sẽ lưu vào Bài ${baiChon()} · ${tenPhan(phanChon())}.`;
  $("dsCanhBao").innerHTML = canhBao.map(c => `<li>${escHtml(c)}</li>`).join("");

  const ds = $("dsXemTruoc");
  ds.innerHTML = "";
  let nhomTruoc = null;
  cau.forEach((c, i) => {
    if (c.nhom && c.nhom !== nhomTruoc) {
      const n = nhom.find(x => x.ma === c.nhom);
      if (n) ds.insertAdjacentHTML("beforeend",
        `<div class="group"><div class="chidan">${n.chiDan}</div>${n.doanVan.length ? `<div class="passage">${n.doanVan.map(p => `<p>${p}</p>`).join("")}</div>` : ""}</div>`);
    }
    nhomTruoc = c.nhom;
    ds.appendChild(theCau(c, i));
  });
}

function theCau(c, i) {
  const loi = c.lc.length !== 4 || c.da === null || c.da < 0;
  const el = document.createElement("div");
  el.className = "qcard" + (loi ? " loi" : "");
  el.innerHTML = `
    <div class="qhead"><span class="qnum">Câu ${i + 1}</span>${c.so !== i + 1 ? `<span class="tag">số gốc ${c.so}</span>` : ""}
      <button class="btn btn-sm btn-danger" data-x>Bỏ câu này</button></div>
    <div class="edit qstem" contenteditable="true" data-goi-y="(không có đề bài – câu chỉ có phương án)">${c.hoi}</div>
    <div class="qopts">${c.lc.map((o, j) => `<button class="opt ${j === c.da ? "dung" : ""}" data-j="${j}"><b>${"ABCD"[j]}.</b>${o}</button>`).join("")}</div>
    <div class="qmeta">
      <label>Mức độ <select data-md>${["", "NB", "TH", "VD", "VDC"].map(m => `<option ${m === c.mucDo ? "selected" : ""} value="${m}">${m || "—"}</option>`).join("")}</select></label>
      <label>Ôn lại khi sai <select data-on>${window.LUA_CHON_ON_LAI}</select></label>
      <div class="edit" contenteditable="true" data-gt data-goi-y="Giải thích (không bắt buộc)">${c.gt}</div>
    </div>`;
  el.querySelector("[data-on]").value = c.onLai || "";
  el.querySelector("[data-x]").onclick = () => { banDoc.cau.splice(i, 1); veXemTruoc(); };
  el.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    c.da = Number(b.dataset.j);
    el.querySelectorAll(".opt").forEach(x => x.classList.toggle("dung", x === b));
    el.classList.toggle("loi", c.lc.length !== 4);
  });
  el.querySelector(".qstem").oninput = e => c.hoi = e.target.innerHTML;
  el.querySelector("[data-gt]").oninput = e => c.gt = e.target.innerHTML;
  el.querySelector("[data-md]").onchange = e => c.mucDo = e.target.value;
  el.querySelector("[data-on]").onchange = e => c.onLai = e.target.value;
  return el;
}

/* ---------- Lưu ---------- */
async function luu() {
  $("thongBaoLuu").textContent = "";
  const thieu = banDoc.cau.findIndex(c => c.lc.length !== 4 || c.da === null || c.da < 0);
  if (thieu >= 0) { $("thongBaoLuu").innerHTML = `<span class="err">Câu ${thieu + 1} chưa đủ 4 phương án hoặc chưa có đáp án. Sửa hoặc bỏ câu đó rồi lưu lại.</span>`; return; }
  const cheDo = document.querySelector("input[name=cheDo]:checked").value;
  const can = new Set(banDoc.cau.map(c => c.nhom));
  $("btnLuu").disabled = true;
  try {
    const kq = await goiAPI("luuBaiTap", {
      token, bai: baiChon(), phan: phanChon(), cheDo,
      nhom: banDoc.nhom.filter(n => can.has(n.ma)),
      cau: banDoc.cau.map(c => ({ nhom: c.nhom, mucDo: c.mucDo, hoi: c.hoi, lc: c.lc, da: c.da, gt: c.gt, onLai: c.onLai }))
    });
    $("thongBaoLuu").textContent = `Đã lưu ${kq.soCau} câu vào Bài ${baiChon()} · ${tenPhan(phanChon())}.`;
    banDoc = null;
    setTimeout(() => $("khungXemTruoc").classList.add("hidden"), 1500);
    fileChon = null; $("fileWord").value = ""; $("tenFile").textContent = "Bấm để chọn file .docx (định dạng OLM) hoặc kéo thả file vào đây";
    $("oDan").value = "";
    taiDaCo(); taiTongQuan();
  } catch (e) { $("thongBaoLuu").innerHTML = `<span class="err">${escHtml(e.message)}</span>`; xuLyLoiPhien(e); }
  $("btnLuu").disabled = false;
}

/* ---------- Bài tập đã có ---------- */
async function taiDaCo() {
  $("tieuDeDaCo").textContent = `4. Đã có trong Bài ${baiChon()} · ${tenPhan(phanChon())}`;
  $("dsDaCo").innerHTML = '<p class="hint">Đang tải…</p>';
  try {
    const kq = await goiAPI("layBaiTap", { bai: baiChon(), phan: phanChon() });
    if (!kq.cau.length) { $("dsDaCo").innerHTML = '<p class="hint">Chưa có câu nào.</p>'; return; }
    $("dsDaCo").innerHTML = "";
    kq.cau.forEach((c, i) => {
      const d = document.createElement("div");
      d.className = "mini";
      const deBai = c.hoi ? c.hoi : c.lc.map((o, j) => `${"ABCD"[j]}. ${o}`).join(" · ");
      d.innerHTML = `<span class="n">${i + 1}.</span><div class="body">${deBai}<br><span class="da">Đáp án ${"ABCD"[c.da]}</span>${c.mucDo ? ` · ${c.mucDo}` : ""}${c.onLai ? ` · ôn lại bài ${c.onLai}` : ""}</div><button class="btn btn-sm btn-danger">Xóa</button>`;
      nutHaiLan(d.querySelector("button"), "Xóa", "Chắc chắn?", async () => { await goiAPI("xoaCau", { token, ma: c.ma }); taiDaCo(); taiTongQuan(); });
      $("dsDaCo").appendChild(d);
    });
  } catch (e) { $("dsDaCo").innerHTML = `<p class="err">${escHtml(e.message)}</p>`; xuLyLoiPhien(e); }
}

/* Nút cần bấm 2 lần mới chạy (thay cho hộp thoại xác nhận) */
function nutHaiLan(btn, chu1, chu2, viec) {
  btn.textContent = chu1;
  btn.onclick = async () => {
    if (!btn.classList.contains("armed")) {
      btn.classList.add("armed"); btn.textContent = chu2;
      setTimeout(() => { btn.classList.remove("armed"); btn.textContent = chu1; }, 3000);
      return;
    }
    btn.disabled = true;
    try { await viec(); } catch (e) { alertLoi(e); }
    btn.disabled = false;
  };
}
function alertLoi(e) { $("dsDaCo").insertAdjacentHTML("afterbegin", `<p class="err">${escHtml(e.message)}</p>`); xuLyLoiPhien(e); }

/* ---------- Tổng quan ---------- */
async function taiTongQuan() {
  try {
    const { bang } = await goiAPI("thongKe", { token });
    const dau = `<tr><th>Bài</th>${CAC_PHAN.map(p => `<th>${p.ten.replace(/ \(.*\)/, "")}</th>`).join("")}</tr>`;
    const dong = DANH_SACH_BAI.map(b => `<tr><td>${b.so}. ${b.ten}</td>${CAC_PHAN.map(p => {
      const n = (bang[b.so] || {})[p.ma] || 0;
      return `<td class="${n ? "co" : ""}">${n || "–"}</td>`;
    }).join("")}</tr>`).join("");
    $("bangTongQuan").innerHTML = `<table class="tq">${dau}${dong}</table>`;
  } catch (e) { $("bangTongQuan").innerHTML = `<p class="err">${escHtml(e.message)}</p>`; }
}

/* ---------- Gắn sự kiện ---------- */
dienChon();
$("btnDangNhap").onclick = dangNhap;
$("matKhau").onkeydown = e => { if (e.key === "Enter") dangNhap(); };
$("btnDangXuat").onclick = () => { luuPhien(null); location.reload(); };
$("chonBai").onchange = $("chonPhan").onchange = () => { taiDaCo(); if (banDoc) veXemTruoc(); };
$("btnDoc").onclick = docNguon;
$("btnLuu").onclick = luu;
nutHaiLan($("btnXoaPhan"), "Xóa hết phần này", "Bấm lần nữa để xóa hết", async () => {
  await goiAPI("xoaPhan", { token, bai: baiChon(), phan: phanChon() }); taiDaCo(); taiTongQuan();
});

document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
  tabHienTai = t.dataset.tab;
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === t));
  $("tabWord").classList.toggle("hidden", tabHienTai !== "word");
  $("tabDan").classList.toggle("hidden", tabHienTai !== "dan");
});

function chonFile(f) {
  if (!f) return;
  if (!/\.docx$/i.test(f.name)) { $("loiDoc").textContent = "Chỉ nhận file .docx. File .doc cũ hãy mở bằng Word rồi Lưu thành .docx."; return; }
  fileChon = f; $("loiDoc").textContent = "";
  $("tenFile").textContent = "Đã chọn: " + f.name;
}
$("fileWord").onchange = e => chonFile(e.target.files[0]);
const vung = $("vungTha");
vung.ondragover = e => { e.preventDefault(); vung.classList.add("over"); };
vung.ondragleave = () => vung.classList.remove("over");
vung.ondrop = e => { e.preventDefault(); vung.classList.remove("over"); chonFile(e.dataTransfer.files[0]); };

if (CHE_DO_THU) { $("bannerThu").classList.remove("hidden"); luuPhien({ token: "thu", ten: "Lu (thử)" }); }
if (layPhien()) vaoTrangChinh(); else $("khungDangNhap").classList.remove("hidden");
