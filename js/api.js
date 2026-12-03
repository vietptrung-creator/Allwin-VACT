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
  }
};
