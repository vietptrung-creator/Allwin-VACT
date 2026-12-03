/* =========================================================
   BỘ ĐỌC BÀI TẬP
   Nhận: file Word (.docx) định dạng OLM, hoặc văn bản dán vào.
   Trả về: { nhom: [...], cau: [...], canhBao: [...], boQua: [...] }
   ========================================================= */

const W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

/* ---------- 1. Đọc nguồn thành các dòng ----------
   Mỗi dòng: { text: "chuỗi", fmt: [ {u,b,i} cho từng ký tự ] hoặc null } */

function dongTuVanBan(str) {
  return String(str || "").split(/\r?\n/).map(t => ({ text: t, fmt: null }));
}

async function dongTuWord(file) {
  if (typeof JSZip === "undefined") throw new Error("Chưa tải được thư viện đọc Word. Kiểm tra kết nối mạng rồi thử lại.");
  const zip = await JSZip.loadAsync(file);
  const f = zip.file("word/document.xml");
  if (!f) throw new Error("File này không phải file Word (.docx) hợp lệ.");
  const xml = new DOMParser().parseFromString(await f.async("string"), "application/xml");

  const lines = [];
  const paras = xml.getElementsByTagNameNS(W_NS, "p");
  for (const p of paras) {
    let cur = { text: "", fmt: [] };
    const runs = p.getElementsByTagNameNS(W_NS, "r");
    for (const r of runs) {
      const flag = dinhDangRun(r);
      for (const c of r.childNodes) {
        if (c.namespaceURI !== W_NS) continue;
        if (c.localName === "t") themChu(cur, c.textContent, flag);
        else if (c.localName === "tab") themChu(cur, "\t", flag);
        else if (c.localName === "br" || c.localName === "cr") { lines.push(cur); cur = { text: "", fmt: [] }; }
      }
    }
    lines.push(cur);
  }
  return lines;
}

function dinhDangRun(r) {
  const rPr = Array.from(r.childNodes).find(n => n.localName === "rPr");
  const bat = ten => {
    if (!rPr) return false;
    const n = Array.from(rPr.childNodes).find(x => x.localName === ten);
    if (!n) return false;
    const v = n.getAttributeNS(W_NS, "val") || n.getAttribute("w:val");
    if (ten === "u") return v !== "none" && v !== "0";
    return !(v === "0" || v === "false");
  };
  return { u: bat("u"), b: bat("b"), i: bat("i") };
}

function themChu(line, s, flag) {
  line.text += s;
  for (let k = 0; k < s.length; k++) line.fmt.push(flag);
}

/* ---------- 2. Tiện ích chuỗi ---------- */

function escHtml(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

/* Lấy HTML của đoạn [a, b) trong dòng, giữ in đậm / nghiêng / gạch chân, tự bỏ khoảng trắng 2 đầu */
function htmlDoan(line, a, b) {
  const t = line.text;
  if (b === undefined) b = t.length;
  while (a < b && /\s/.test(t[a])) a++;
  while (b > a && /\s/.test(t[b - 1])) b--;
  if (!line.fmt) return escHtml(t.slice(a, b).replace(/\t+/g, " "));
  let html = "", open = { b: false, i: false, u: false };
  const dong = () => { if (open.u) html += "</u>"; if (open.i) html += "</i>"; if (open.b) html += "</b>"; open = { b: false, i: false, u: false }; };
  for (let k = a; k < b; k++) {
    const f = line.fmt[k] || {};
    const ch = t[k] === "\t" ? " " : t[k];
    const can = { b: !!f.b, i: !!f.i, u: !!f.u };
    if (can.b !== open.b || can.i !== open.i || can.u !== open.u) {
      dong();
      if (can.b) html += "<b>"; if (can.i) html += "<i>"; if (can.u) html += "<u>";
      open = can;
    }
    html += escHtml(ch);
  }
  dong();
  return html.replace(/<(b|i|u)><\/\1>/g, "");
}

const RE_CAU     = /^\s*(?:Câu|Cau|Question|Q)\s*(\d+)\s*[:.)]\s*/i;
const RE_DIV     = /^\s*\[DIV\]\s*(\[FIX\])?\s*/i;
const RE_CHIDAN  = /^\s*(Read the following|Read the passage|Mark the letter|Choose the (best|correct)|Circle the)/i;
const RE_DAPAN   = /^\s*(?:Đáp án|Dap an|Answer|ĐA|Key)\s*[:.]?\s*\*?([A-D])\b/i;
const RE_GIAI    = /^\s*(?:Hướng dẫn giải|Lời giải|Giải thích|Explanation|\[HDG\])\s*[:.]?\s*/i;
const RE_ONLAI   = /^\s*(?:Ôn lại|Truy gốc|Review)\s*[:.]?\s*(?:bài|lesson)?\s*(\d+)/i;
const RE_BANG_DA = /^\s*(?:BẢNG\s+)?(?:ĐÁP ÁN|DAP AN|ANSWER KEY|KEYS?)\s*:?\s*$/i;
const RE_MUC_DO  = /^\s*[\[(](NB|TH|VD|VDC|TF)[\])]\s*/i;

/* Tìm các phương án A. B. C. D. trong dòng, theo đúng thứ tự, bắt đầu từ chữ cái `batDau` */
function timPhuongAn(line, batDau) {
  const t = line.text;
  const re = /(^|[\s\t])(\*?)([A-D])\s*[.)]\s/g;
  const ds = [];
  let doi = "ABCD".indexOf(batDau);
  let m;
  while ((m = re.exec(t + " ")) && doi < 4) {
    if (m[3] !== "ABCD"[doi]) continue;
    const viTriChu = m.index + m[1].length + m[2].length;
    if (ds.length === 0 && t.slice(0, m.index + m[1].length).trim() !== "") return [];   // dòng không bắt đầu bằng phương án
    ds.push({ chu: m[3], sao: m[2] === "*", viTriChu, batDauNoiDung: m.index + m[0].length });
    doi++;
  }
  return ds.map((x, k) => {
    const het = k + 1 < ds.length ? ds[k + 1].viTriChu - (ds[k + 1].sao ? 1 : 0) : t.length;
    const gachChan = !!(line.fmt && line.fmt[x.viTriChu] && line.fmt[x.viTriChu].u);
    return { chu: x.chu, dung: x.sao || gachChan, html: htmlDoan(line, Math.min(x.batDauNoiDung, het), het) };
  });
}

/* ---------- 3. Đọc bài tập ---------- */

function docBaiTap(lines) {
  const kq = { nhom: [], cau: [], canhBao: [], boQua: [] };
  let nhom = null, cau = null, trangThai = "ngoai", demNhom = 0;
  const bangDapAn = [];

  const ketThucCau = () => { if (cau) kq.cau.push(cau); cau = null; };

  for (const line of lines) {
    line.text = line.text.replace(/ /g, " ");
    const t = line.text.trim();
    if (!t) continue;

    // Bảng đáp án cuối đề: 1A 2-B 3.C, Câu 4: D ...
    if (trangThai === "bangDapAn" || RE_BANG_DA.test(t)) {
      if (trangThai !== "bangDapAn") { ketThucCau(); trangThai = "bangDapAn"; if (RE_BANG_DA.test(t)) continue; }
      const re = /(?:Câu\s*)?(\d+)\s*[-.:)]?\s*([A-D])\b/gi; let m;
      while ((m = re.exec(t))) bangDapAn.push({ so: +m[1], chu: m[2].toUpperCase() });
      continue;
    }

    // Lời chỉ dẫn nhóm câu: [DIV] ... hoặc "Read the following..."
    const mDiv = t.match(RE_DIV);
    if (mDiv || (RE_CHIDAN.test(t) && !(cau && trangThai === "giaiThich"))) {
      ketThucCau();
      const lech = line.text.indexOf(t) + (mDiv ? mDiv[0].length : 0);
      nhom = { ma: "n" + (++demNhom), chiDan: htmlDoan(line, lech), doanVan: [] };
      kq.nhom.push(nhom);
      trangThai = "doanVan";
      continue;
    }

    // Bắt đầu câu hỏi
    const mCau = t.match(RE_CAU);
    if (mCau) {
      ketThucCau();
      let lech = line.text.indexOf(t) + mCau[0].length;
      const mucDo = [];
      let mm;
      while ((mm = line.text.slice(lech).match(RE_MUC_DO))) { mucDo.push(mm[1].toUpperCase()); lech += mm[0].length; }
      cau = { so: +mCau[1], nhom: nhom ? nhom.ma : "", mucDo: mucDo.filter(x => x !== "TF")[0] || "", hoi: "", lc: [], da: null, gt: "", onLai: "", loai: mucDo.includes("TF") ? "tf" : "mcq" };
      // Câu kiểu "Question 1: A. fold  B. score ..." (đề bài trống, phương án nằm luôn trên dòng)
      const phanSau = { text: line.text.slice(lech), fmt: line.fmt ? line.fmt.slice(lech) : null };
      const pa = timPhuongAn(phanSau, "A");
      if (pa.length) themPhuongAn(cau, pa);
      else cau.hoi = htmlDoan(line, lech);
      trangThai = "cau";
      continue;
    }

    // Đoạn văn của nhóm (trước câu hỏi đầu tiên)
    if (trangThai === "doanVan" && nhom && !cau) { nhom.doanVan.push(htmlDoan(line, 0)); continue; }

    if (!cau) { kq.boQua.push(t); continue; }

    const mDa = t.match(RE_DAPAN);
    if (mDa) { cau.da = "ABCD".indexOf(mDa[1].toUpperCase()); trangThai = "cau"; continue; }

    const mOn = t.match(RE_ONLAI);
    if (mOn) { cau.onLai = mOn[1]; continue; }

    const mGiai = t.match(RE_GIAI);
    if (mGiai) {
      cau.gt = htmlDoan(line, line.text.indexOf(t) + mGiai[0].length);
      trangThai = "giaiThich";
      continue;
    }

    if (trangThai === "giaiThich") { cau.gt += (cau.gt ? "<br>" : "") + htmlDoan(line, 0); continue; }

    if (cau.lc.length < 4) {
      const pa = timPhuongAn(line, "ABCD"[cau.lc.length]);
      if (pa.length) { themPhuongAn(cau, pa); continue; }
    }

    if (cau.lc.length === 0) { cau.hoi += (cau.hoi ? "<br>" : "") + htmlDoan(line, 0); continue; }

    kq.canhBao.push(`Câu ${cau.so}: bỏ qua dòng không rõ "${t.slice(0, 60)}"`);
  }
  ketThucCau();

  // Ghép bảng đáp án cuối đề
  bangDapAn.forEach(({ so, chu }) => {
    const c = kq.cau.find(x => x.so === so);
    if (!c) return;
    const idx = "ABCD".indexOf(chu);
    if (c.da !== null && c.da !== idx) kq.canhBao.push(`Câu ${so}: đáp án trong câu (${"ABCD"[c.da]}) khác bảng đáp án (${chu}). Đang dùng bảng đáp án.`);
    c.da = idx;
  });

  // Kiểm tra từng câu
  kq.cau = kq.cau.filter(c => {
    if (c.loai === "tf") { kq.canhBao.push(`Câu ${c.so}: dạng Đúng/Sai [TF] chưa hỗ trợ, đã bỏ qua.`); return false; }
    return true;
  });
  kq.cau.forEach(c => {
    if (c.lc.length !== 4) kq.canhBao.push(`Câu ${c.so}: tìm thấy ${c.lc.length} phương án (cần đủ A, B, C, D).`);
    if (c.da === null) kq.canhBao.push(`Câu ${c.so}: chưa có đáp án. Bấm vào phương án đúng ở phần xem trước để chọn.`);
  });

  // Bỏ nhóm không có câu nào
  const dung = new Set(kq.cau.map(c => c.nhom));
  kq.nhom = kq.nhom.filter(n => dung.has(n.ma));
  return kq;
}

function themPhuongAn(cau, ds) {
  ds.forEach(p => {
    if (p.dung) {
      if (cau.da !== null && cau.da !== cau.lc.length) cau.nhieuDapAn = true;
      cau.da = cau.lc.length;
    }
    cau.lc.push(p.html);
  });
}

/* Cho phép chạy thử bằng Node khi cần */
if (typeof module !== "undefined") module.exports = { docBaiTap, dongTuVanBan, timPhuongAn, htmlDoan };
