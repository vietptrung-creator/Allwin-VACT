/* =========================================================
   MÁY CHỦ DỮ LIỆU – WEB NGỮ PHÁP (Google Apps Script)
   Dán toàn bộ file này vào Apps Script của Google Sheet,
   chạy hàm caiDat() một lần, rồi Triển khai thành Ứng dụng web.
   ========================================================= */

const COT = {
  TaiKhoan: ['TenDangNhap', 'MatKhau', 'HoTen', 'TenHienThi', 'Khoa', 'VaiTro', 'TamKhoa', 'NgayTao'],
  BaiTap:   ['Ma', 'Bai', 'Phan', 'ThuTu', 'Nhom', 'MucDo', 'CauHoi', 'A', 'B', 'C', 'D', 'DapAn', 'GiaiThich', 'OnLai', 'NgayNhap'],
  DoanVan:  ['MaNhom', 'Bai', 'Phan', 'ChiDan', 'DoanVan'],
  KetQua:   ['ThoiGian', 'TenDangNhap', 'Bai', 'Phan', 'SoDung', 'TongCau', 'XP']
};

/* Chạy 1 lần: tạo các trang tính và tài khoản giáo viên đầu tiên */
function caiDat() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(COT).forEach(ten => {
    const sh = ss.getSheetByName(ten) || ss.insertSheet(ten);
    if (sh.getLastRow() === 0) {
      sh.appendRow(COT[ten]);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, COT[ten].length).setFontWeight('bold').setBackground('#e8f0fc');
    }
  });
  const tk = ss.getSheetByName('TaiKhoan');
  tk.getRange('A:B').setNumberFormat('@');          // giữ nguyên mật khẩu dạng chữ (vd 0123)
  // Tài khoản giáo viên: tự gõ vào trang TaiKhoan (cột VaiTro = gv), mật khẩu do Lu tự đặt.
  const mac = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1');
  if (mac && mac.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(mac);
}

/* ---------- Cổng nhận yêu cầu từ web ---------- */
function doGet() {
  return traVe({ ok: true, thongBao: 'Máy chủ web ngữ pháp đang chạy.' });
}

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    const ham = API[req.action];
    if (!ham) throw new Error('Không có chức năng: ' + req.action);
    return traVe(Object.assign({ ok: true }, ham(req)));
  } catch (err) {
    return traVe({ ok: false, loi: err.message });
  }
}

function traVe(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- Tiện ích ---------- */
function sheet(ten) { return SpreadsheetApp.getActive().getSheetByName(ten); }

function docBang(ten) {
  const v = sheet(ten).getDataRange().getValues();
  const dau = v.shift();
  return v.map(r => { const o = {}; dau.forEach((c, k) => o[c] = r[k]); return o; });
}

function ghiBang(ten, ds) {                     // ghi lại toàn bộ dữ liệu (giữ dòng tiêu đề)
  const sh = sheet(ten), cot = COT[ten];
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, cot.length).clearContent();
  if (ds.length) sh.getRange(2, 1, ds.length, cot.length).setValues(ds.map(o => cot.map(c => an(o[c]))));
}

function themDong(ten, ds) {
  if (!ds.length) return;
  const sh = sheet(ten), cot = COT[ten];
  sh.getRange(sh.getLastRow() + 1, 1, ds.length, cot.length).setValues(ds.map(o => cot.map(c => an(o[c]))));
}

function an(v) {                                // chặn Sheet hiểu nhầm chữ thành công thức
  if (v === undefined || v === null) return '';
  if (typeof v === 'string' && /^[=+@]/.test(v)) return "'" + v;
  return v;
}

function phien(token, canGV) {
  const s = token && CacheService.getScriptCache().get('tk_' + token);
  if (!s) throw new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
  const u = JSON.parse(s);
  if (canGV && u.vaiTro !== 'gv') throw new Error('Chỉ giáo viên mới dùng được chức năng này.');
  return u;
}

function cungPhan(r, bai, phan) { return String(r.Bai) === String(bai) && String(r.Phan) === String(phan); }

/* ---------- Các chức năng ---------- */
const API = {

  dangNhap(req) {
    const ten = String(req.tenDangNhap || '').trim().toLowerCase();
    const tk = docBang('TaiKhoan').find(r => String(r.TenDangNhap).trim().toLowerCase() === ten);
    const mk = String(req.matKhau || '').trim();
    if (!tk || !mk || String(tk.MatKhau).trim() !== mk) throw new Error('Sai tên đăng nhập hoặc mật khẩu.');
    if (tk.TamKhoa) throw new Error('Tài khoản đang tạm khóa. Em liên hệ thầy nhé.');
    const token = Utilities.getUuid();
    const u = { tenDangNhap: String(tk.TenDangNhap), tenHienThi: String(tk.TenHienThi || tk.HoTen), vaiTro: String(tk.VaiTro || 'hs'), khoa: String(tk.Khoa || '') };
    CacheService.getScriptCache().put('tk_' + token, JSON.stringify(u), 21600);   // 6 giờ
    return { token, nguoiDung: u };
  },

  luuBaiTap(req) {
    phien(req.token, true);
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const bai = Number(req.bai), phan = String(req.phan);
      let bt = docBang('BaiTap'), dv = docBang('DoanVan');
      if (req.cheDo === 'thay') {
        bt = bt.filter(r => !cungPhan(r, bai, phan));
        dv = dv.filter(r => !cungPhan(r, bai, phan));
        ghiBang('BaiTap', bt); ghiBang('DoanVan', dv);
      }
      const goc = Date.now();
      const doiMa = {};
      const nhomMoi = (req.nhom || []).map((n, k) => {
        doiMa[n.ma] = 'N' + goc + '_' + k;
        return { MaNhom: doiMa[n.ma], Bai: bai, Phan: phan, ChiDan: n.chiDan || '', DoanVan: (n.doanVan || []).join('\n') };
      });
      let thuTu = bt.filter(r => cungPhan(r, bai, phan)).reduce((m, r) => Math.max(m, Number(r.ThuTu) || 0), 0);
      const cauMoi = (req.cau || []).map((c, k) => ({
        Ma: 'C' + goc + '_' + k, Bai: bai, Phan: phan, ThuTu: ++thuTu, Nhom: doiMa[c.nhom] || '',
        MucDo: c.mucDo || '', CauHoi: c.hoi || '', A: c.lc[0] || '', B: c.lc[1] || '', C: c.lc[2] || '', D: c.lc[3] || '',
        DapAn: 'ABCD'.charAt(c.da), GiaiThich: c.gt || '', OnLai: c.onLai || '', NgayNhap: new Date()
      }));
      themDong('DoanVan', nhomMoi);
      themDong('BaiTap', cauMoi);
      return { soCau: cauMoi.length };
    } finally { lock.releaseLock(); }
  },

  layBaiTap(req) {
    const bai = Number(req.bai);
    const cau = docBang('BaiTap')
      .filter(r => String(r.Bai) === String(bai) && (!req.phan || String(r.Phan) === String(req.phan)))
      .sort((a, b) => (Number(a.ThuTu) || 0) - (Number(b.ThuTu) || 0))
      .map(r => ({
        ma: r.Ma, phan: r.Phan, nhom: r.Nhom, mucDo: r.MucDo, hoi: String(r.CauHoi),
        lc: [r.A, r.B, r.C, r.D].map(String), da: 'ABCD'.indexOf(String(r.DapAn)), gt: String(r.GiaiThich), onLai: String(r.OnLai)
      }));
    const can = new Set(cau.map(c => c.nhom).filter(Boolean));
    const nhom = docBang('DoanVan').filter(r => can.has(r.MaNhom))
      .map(r => ({ ma: r.MaNhom, chiDan: String(r.ChiDan), doanVan: String(r.DoanVan).split('\n').filter(Boolean) }));
    return { nhom, cau };
  },

  xoaCau(req) {
    phien(req.token, true);
    const bt = docBang('BaiTap');
    const con = bt.filter(r => r.Ma !== req.ma);
    ghiBang('BaiTap', con);
    return { daXoa: bt.length - con.length };
  },

  xoaPhan(req) {
    phien(req.token, true);
    const bt = docBang('BaiTap');
    const con = bt.filter(r => !cungPhan(r, req.bai, req.phan));
    ghiBang('BaiTap', con);
    ghiBang('DoanVan', docBang('DoanVan').filter(r => !cungPhan(r, req.bai, req.phan)));
    return { daXoa: bt.length - con.length };
  },

  thongKe(req) {
    phien(req.token, true);
    const bang = {};
    docBang('BaiTap').forEach(r => {
      bang[r.Bai] = bang[r.Bai] || {};
      bang[r.Bai][r.Phan] = (bang[r.Bai][r.Phan] || 0) + 1;
    });
    return { bang };
  }
};
