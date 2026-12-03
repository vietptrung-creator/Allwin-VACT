/* =========================================================
   MÁY CHỦ DỮ LIỆU – ALLWIN_V-ACT (Google Apps Script)
   Bản này nằm trong Google Sheet "Web ngu phap – Du lieu".
   Sửa xong: Triển khai → Quản lý các tùy chọn triển khai → ✏ → Phiên bản mới.
   ========================================================= */

const COT = {
  TaiKhoan: ['TenDangNhap', 'MatKhau', 'HoTen', 'TenHienThi', 'Khoa', 'VaiTro', 'TamKhoa', 'NgayTao'],
  BaiTap:   ['Ma', 'Bai', 'Phan', 'ThuTu', 'Nhom', 'MucDo', 'CauHoi', 'A', 'B', 'C', 'D', 'DapAn', 'GiaiThich', 'OnLai', 'NgayNhap'],
  DoanVan:  ['MaNhom', 'Bai', 'Phan', 'ChiDan', 'DoanVan'],
  KetQua:   ['ThoiGian', 'TenDangNhap', 'Bai', 'Phan', 'SoDung', 'TongCau', 'XP']
};

const DANH_HIEU = [[8000, 'Advanced'], [5000, 'Upper-Intermediate'], [3000, 'Intermediate'], [1500, 'Pre-Intermediate'], [600, 'Elementary'], [0, 'Starter']];
const MUI_GIO = 7 * 3600 * 1000;          // giờ Việt Nam (UTC+7)
const NGAY = 24 * 3600 * 1000;
const HAN_DANG_NHAP = 30 * NGAY;          // đăng nhập một lần dùng được 30 ngày

/* Chạy 1 lần nếu Sheet chưa có đủ các trang */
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
  ss.getSheetByName('TaiKhoan').getRange('A:B').setNumberFormat('@');
  // Tài khoản giáo viên: tự gõ vào trang TaiKhoan (cột VaiTro = gv), mật khẩu do Lu tự đặt.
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

/* ---------- Tiện ích bảng tính ---------- */
function sheet(ten) { return SpreadsheetApp.getActive().getSheetByName(ten); }

function docBang(ten) {
  const v = sheet(ten).getDataRange().getValues();
  const dau = v.shift();
  return v.filter(r => r.some(x => x !== '')).map(r => { const o = {}; dau.forEach((c, k) => o[c] = r[k]); return o; });
}

function ghiBang(ten, ds) {
  const sh = sheet(ten), cot = COT[ten];
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, cot.length).clearContent();
  if (ds.length) sh.getRange(2, 1, ds.length, cot.length).setValues(ds.map(o => cot.map(c => an(o[c]))));
}

function themDong(ten, ds) {
  if (!ds.length) return;
  const sh = sheet(ten), cot = COT[ten];
  sh.getRange(sh.getLastRow() + 1, 1, ds.length, cot.length).setValues(ds.map(o => cot.map(c => an(o[c]))));
}

function an(v) {
  if (v === undefined || v === null) return '';
  if (typeof v === 'string' && /^[=+@]/.test(v)) return "'" + v;
  return v;
}

function cungPhan(r, bai, phan) { return String(r.Bai) === String(bai) && String(r.Phan) === String(phan); }

/* ---------- Đăng nhập bằng mã có chữ ký (không hết hạn khi máy chủ khởi động lại) ---------- */
function biMat() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty('BI_MAT');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('BI_MAT', s); }
  return s;
}
function kyTen(s) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s, biMat())); }

function taoToken(u) {
  const than = Utilities.base64EncodeWebSafe(JSON.stringify(Object.assign({}, u, { het: Date.now() + HAN_DANG_NHAP })), Utilities.Charset.UTF_8);
  return than + '.' + kyTen(than);
}

function phien(token, canGV) {
  const loi = new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
  if (!token || String(token).indexOf('.') < 0) throw loi;
  const [than, ky] = String(token).split('.');
  if (kyTen(than) !== ky) throw loi;
  const u = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(than)).getDataAsString('UTF-8'));
  if (!u.het || u.het < Date.now()) throw loi;
  if (canGV && u.vaiTro !== 'gv') throw new Error('Chỉ giáo viên mới dùng được chức năng này.');
  return u;
}

/* ---------- XP, chuỗi ngày, danh hiệu ---------- */
function ngayVN(t) { return new Date(new Date(t).getTime() + MUI_GIO).toISOString().slice(0, 10); }

function dauTuan() {                         // 0 giờ thứ Hai tuần này (giờ VN)
  const d = new Date(Date.now() + MUI_GIO);
  const lui = (d.getUTCDay() + 6) % 7;
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - lui) - MUI_GIO;
}

function danhHieu(xp) { return DANH_HIEU.find(d => xp >= d[0])[1]; }

function tinhTienDo(dong) {
  const tong = dong.reduce((s, r) => s + (Number(r.XP) || 0), 0);
  const ngay = Array.from(new Set(dong.map(r => ngayVN(r.ThoiGian)))).sort();
  let chuoi = 0, maxChuoi = 0, truoc = null;
  ngay.forEach(d => {
    const t = Date.parse(d + 'T00:00:00Z');
    chuoi = (truoc !== null && t - truoc === NGAY) ? chuoi + 1 : 1;
    truoc = t; maxChuoi = Math.max(maxChuoi, chuoi);
  });
  const cuoi = ngay[ngay.length - 1];
  const chuoiHienTai = (cuoi === ngayVN(Date.now()) || cuoi === ngayVN(Date.now() - NGAY)) ? chuoi : 0;
  const thuong = (maxChuoi >= 3 ? 30 : 0) + (maxChuoi >= 7 ? 100 : 0);
  const moc = dauTuan();
  const xpTuan = dong.filter(r => new Date(r.ThoiGian).getTime() >= moc).reduce((s, r) => s + (Number(r.XP) || 0), 0);

  const buoc = {}, diem = {};
  dong.forEach(r => {
    const b = String(r.Bai), p = String(r.Phan);
    if (/^buoc-\d+$/.test(p)) {
      buoc[b] = buoc[b] || [];
      const n = Number(p.slice(5));
      if (buoc[b].indexOf(n) < 0) buoc[b].push(n);
    } else if (Number(r.TongCau) > 0) {
      diem[b] = diem[b] || {};
      diem[b][p] = Math.max(diem[b][p] || 0, Math.round(100 * Number(r.SoDung) / Number(r.TongCau)));
    }
  });
  const tongXP = tong + thuong;
  return { tongXP, xpTuan, chuoiNgay: chuoiHienTai, danhHieu: danhHieu(tongXP), buoc, diem };
}

/* ---------- Các chức năng ---------- */
const API = {

  dangNhap(req) {
    const ten = String(req.tenDangNhap || '').trim().toLowerCase();
    const mk = String(req.matKhau || '').trim();
    const tk = docBang('TaiKhoan').find(r => String(r.TenDangNhap).trim().toLowerCase() === ten);
    if (!tk || !mk || String(tk.MatKhau).trim() !== mk) throw new Error('Sai tên đăng nhập hoặc mật khẩu.');
    if (tk.TamKhoa) throw new Error('Tài khoản đang tạm khóa. Em liên hệ thầy nhé.');
    const u = {
      tenDangNhap: String(tk.TenDangNhap).trim(), tenHienThi: String(tk.TenHienThi || tk.HoTen || tk.TenDangNhap),
      vaiTro: String(tk.VaiTro || 'hs'), khoa: String(tk.Khoa || '')
    };
    return { token: taoToken(u), nguoiDung: u };
  },

  /* ----- Học sinh ----- */
  tienDo(req) {
    const u = phien(req.token);
    const dong = docBang('KetQua').filter(r => String(r.TenDangNhap) === u.tenDangNhap);
    return Object.assign({ nguoiDung: u }, tinhTienDo(dong));
  },

  luuKetQua(req) {
    const u = phien(req.token);
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const cua = docBang('KetQua').filter(r => String(r.TenDangNhap) === u.tenDangNhap);
      const bai = Number(req.bai);
      const da = p => cua.some(r => String(r.Bai) === String(bai) && String(r.Phan) === p);
      let phan, soDung = '', tongCau = '', xp = 0;

      if (req.loai === 'buoc') {
        phan = 'buoc-' + Number(req.buoc);
        if (da(phan)) return Object.assign({ xpThem: 0 }, tinhTienDo(cua));
        xp = 10;
      } else if (req.loai === 'bai-tap') {
        phan = String(req.phan);
        soDung = Number(req.soDung) || 0; tongCau = Number(req.tongCau) || 0;
        const qua = phan === 'luyen-tap' && tongCau > 0 && soDung / tongCau >= 0.7;
        const daQua = cua.some(r => String(r.Bai) === String(bai) && String(r.Phan) === 'luyen-tap' && Number(r.TongCau) > 0 && Number(r.SoDung) / Number(r.TongCau) >= 0.7);
        if (!da(phan)) xp = 5 * soDung + (qua ? 50 : 0);
        else if (qua && !daQua) xp = 50;
      } else if (req.loai === 'on-goc') {
        phan = 'on-goc';
        xp = da(phan) ? 0 : 20;
      } else throw new Error('Loại kết quả không hợp lệ.');

      const moi = { ThoiGian: new Date(), TenDangNhap: u.tenDangNhap, Bai: bai, Phan: phan, SoDung: soDung, TongCau: tongCau, XP: xp };
      themDong('KetQua', [moi]);
      cua.push(moi);
      return Object.assign({ xpThem: xp }, tinhTienDo(cua));
    } finally { lock.releaseLock(); }
  },

  bangXepHang(req) {
    const u = phien(req.token);
    const kq = docBang('KetQua');
    const theoNguoi = {};
    kq.forEach(r => { const t = String(r.TenDangNhap); (theoNguoi[t] = theoNguoi[t] || []).push(r); });
    let ds = docBang('TaiKhoan')
      .filter(t => String(t.VaiTro || 'hs') !== 'gv' && !t.TamKhoa)
      .map(t => {
        const ten = String(t.TenDangNhap).trim();
        const td = tinhTienDo(theoNguoi[ten] || []);
        return { tenDangNhap: ten, ten: String(t.TenHienThi || t.HoTen || ten), khoa: String(t.Khoa || ''), tong: td.tongXP, tuan: td.xpTuan, danhHieu: td.danhHieu };
      });
    if (req.pham === 'khoa') ds = ds.filter(x => x.khoa === u.khoa);
    const kieu = req.kieu === 'tuan' ? 'tuan' : 'tong';
    ds.sort((a, b) => b[kieu] - a[kieu] || a.ten.localeCompare(b.ten));
    ds.forEach((x, i) => { x.hang = i + 1; x.xp = x[kieu]; x.laToi = x.tenDangNhap === u.tenDangNhap; });
    const toi = ds.find(x => x.laToi) || null;
    const gon = x => ({ hang: x.hang, ten: x.ten, khoa: x.khoa, xp: x.xp, danhHieu: x.danhHieu, laToi: x.laToi });
    return { ds: ds.slice(0, 10).map(gon), toi: toi ? gon(toi) : null, tongNguoi: ds.length };
  },

  layBaiTap(req) {
    const bai = Number(req.bai);
    const cau = docBang('BaiTap')
      .filter(r => String(r.Bai) === String(bai) && (!req.phan || String(r.Phan) === String(req.phan)))
      .sort((a, b) => (Number(a.ThuTu) || 0) - (Number(b.ThuTu) || 0))
      .map(r => ({
        ma: r.Ma, phan: r.Phan, nhom: r.Nhom, mucDo: r.MucDo, hoi: String(r.CauHoi),
        lc: [r.A, r.B, r.C, r.D].map(String), da: 'ABCD'.indexOf(String(r.DapAn).trim()), gt: String(r.GiaiThich), onLai: String(r.OnLai)
      }));
    const can = new Set(cau.map(c => c.nhom).filter(Boolean));
    const nhom = docBang('DoanVan').filter(r => can.has(r.MaNhom))
      .map(r => ({ ma: r.MaNhom, chiDan: String(r.ChiDan), doanVan: String(r.DoanVan).split('\n').filter(Boolean) }));
    return { nhom, cau };
  },

  /* ----- Giáo viên ----- */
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
