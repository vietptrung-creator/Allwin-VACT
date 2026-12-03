/* =========================================================
   KẾT NỐI MÁY CHỦ (Google Sheet qua Apps Script)
   Khi CAU_HINH.API_URL để trống → chạy CHẾ ĐỘ THỬ trên máy này.
   ========================================================= */

const CHE_DO_THU = !CAU_HINH.API_URL;

async function goiAPI(action, duLieu = {}) {
  if (CHE_DO_THU) return API_THU[action](duLieu);
  let res;
  try {
    res = await fetch(CAU_HINH.API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({ action }, duLieu))
    });
  } catch (e) {
    throw new Error("Không kết nối được máy chủ. Kiểm tra mạng hoặc link Apps Script trong js/cau-hinh.js.");
  }
  const kq = await res.json();
  if (!kq.ok) throw new Error(kq.loi || "Có lỗi xảy ra.");
  return kq;
}

/* ---------- Chế độ thử: giả lập máy chủ bằng bộ nhớ trình duyệt ---------- */
const KHO_THU = "nguphap_thu";
function khoThu() {
  try { return JSON.parse(localStorage.getItem(KHO_THU)) || { nhom: [], cau: [] }; }
  catch (e) { return { nhom: [], cau: [] }; }
}
function luuKhoThu(k) { try { localStorage.setItem(KHO_THU, JSON.stringify(k)); } catch (e) { /* bỏ qua */ } }

const API_THU = {
  dangNhap: () => ({ ok: true, token: "thu", nguoiDung: { tenDangNhap: "thu", tenHienThi: "Lu", vaiTro: "gv" } }),

  luuBaiTap({ bai, phan, cheDo, nhom, cau }) {
    const k = khoThu();
    if (cheDo === "thay") {
      k.cau = k.cau.filter(c => !(c.bai == bai && c.phan === phan));
      k.nhom = k.nhom.filter(n => !(n.bai == bai && n.phan === phan));
    }
    const goc = Date.now(), doiMa = {};
    nhom.forEach((n, i) => { doiMa[n.ma] = "N" + goc + "_" + i; k.nhom.push(Object.assign({}, n, { ma: doiMa[n.ma], bai, phan })); });
    let thuTu = k.cau.filter(c => c.bai == bai && c.phan === phan).reduce((m, c) => Math.max(m, c.thuTu), 0);
    cau.forEach((c, i) => k.cau.push(Object.assign({}, c, { ma: "C" + goc + "_" + i, bai, phan, thuTu: ++thuTu, nhom: doiMa[c.nhom] || "" })));
    luuKhoThu(k);
    return { ok: true, soCau: cau.length };
  },

  layBaiTap({ bai, phan }) {
    const k = khoThu();
    const cau = k.cau.filter(c => c.bai == bai && (!phan || c.phan === phan)).sort((a, b) => a.thuTu - b.thuTu);
    const can = new Set(cau.map(c => c.nhom));
    return { ok: true, cau, nhom: k.nhom.filter(n => can.has(n.ma)) };
  },

  xoaCau({ ma }) {
    const k = khoThu(); const n = k.cau.length;
    k.cau = k.cau.filter(c => c.ma !== ma); luuKhoThu(k);
    return { ok: true, daXoa: n - k.cau.length };
  },

  xoaPhan({ bai, phan }) {
    const k = khoThu(); const n = k.cau.length;
    k.cau = k.cau.filter(c => !(c.bai == bai && c.phan === phan));
    k.nhom = k.nhom.filter(x => !(x.bai == bai && x.phan === phan));
    luuKhoThu(k);
    return { ok: true, daXoa: n - k.cau.length };
  },

  thongKe() {
    const bang = {};
    khoThu().cau.forEach(c => { bang[c.bai] = bang[c.bai] || {}; bang[c.bai][c.phan] = (bang[c.bai][c.phan] || 0) + 1; });
    return { ok: true, bang };
  },

  /* ----- Học sinh (giả lập) ----- */
  tienDo() { return Object.assign({ ok: true, nguoiDung: NGUOI_THU }, tienDoThu(ketQuaThu())); },

  luuKetQua({ loai, bai, buoc, phan, soDung, tongCau }) {
    const ds = ketQuaThu();
    const da = p => ds.some(r => r.bai == bai && r.phan === p);
    let xp = 0, p;
    if (loai === "buoc") { p = "buoc-" + buoc; if (da(p)) return Object.assign({ ok: true, xpThem: 0 }, tienDoThu(ds)); xp = 10; }
    else if (loai === "bai-tap") {
      p = phan;
      const qua = p === "luyen-tap" && tongCau > 0 && soDung / tongCau >= 0.7;
      const daQua = ds.some(r => r.bai == bai && r.phan === "luyen-tap" && r.tong > 0 && r.dung / r.tong >= 0.7);
      if (!da(p)) xp = 5 * soDung + (qua ? 50 : 0); else if (qua && !daQua) xp = 50;
    } else { p = "on-goc"; xp = da(p) ? 0 : 20; }
    ds.push({ t: Date.now(), bai, phan: p, dung: soDung || 0, tong: tongCau || 0, xp });
    try { localStorage.setItem("nguphap_thu_kq", JSON.stringify(ds)); } catch (e) { /* bỏ qua */ }
    return Object.assign({ ok: true, xpThem: xp }, tienDoThu(ds));
  },

  bangXepHang() {
    const td = tienDoThu(ketQuaThu());
    const ds = [{ hang: 1, ten: NGUOI_THU.tenHienThi, khoa: NGUOI_THU.khoa, xp: td.tongXP, danhHieu: td.danhHieu, laToi: true }];
    return { ok: true, ds, toi: ds[0], tongNguoi: 1 };
  }
};

const NGUOI_THU = { tenDangNhap: "thu", tenHienThi: "Thử", vaiTro: "gv", khoa: "2k9" };
function ketQuaThu() { try { return JSON.parse(localStorage.getItem("nguphap_thu_kq")) || []; } catch (e) { return []; } }
function tienDoThu(ds) {
  const tong = ds.reduce((s, r) => s + r.xp, 0), buoc = {}, diem = {};
  ds.forEach(r => {
    if (/^buoc-/.test(r.phan)) { (buoc[r.bai] = buoc[r.bai] || []); const n = +r.phan.slice(5); if (!buoc[r.bai].includes(n)) buoc[r.bai].push(n); }
    else if (r.tong) { diem[r.bai] = diem[r.bai] || {}; diem[r.bai][r.phan] = Math.max(diem[r.bai][r.phan] || 0, Math.round(100 * r.dung / r.tong)); }
  });
  const danhHieu = [[8000, "Advanced"], [5000, "Upper-Intermediate"], [3000, "Intermediate"], [1500, "Pre-Intermediate"], [600, "Elementary"], [0, "Starter"]].find(m => tong >= m[0])[1];
  return { tongXP: tong, xpTuan: tong, chuoiNgay: ds.length ? 1 : 0, danhHieu, buoc, diem };
}
