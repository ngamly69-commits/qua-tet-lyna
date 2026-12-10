// Tạo link hoa hồng hàng loạt trên trang Shopee Affiliate > Custom Link (Link tuỳ chỉnh)
// https://affiliate.shopee.vn/offer/custom_link  (chủ web phải đăng nhập tài khoản Affiliate của họ)
// Cách dùng (Claude chạy bằng công cụ chạy JavaScript trong Chrome):
//   1) dán cả file này vào trang một lần (định nghĩa window.TLHH)
//   2) TLHH.nap(<nội dung du-lieu/can-tao-link.json>, '<subId>')
//   3) await TLHH.chay(20)   -> mỗi lượt 5 link, 20 lượt = 100 link. Lặp tới khi con = 0
//   4) TLHH.xuat()          -> in kết quả JSON vào khung <pre id="tlhh"> cuối trang để đọc bằng get_page_text
// Kết quả cũng được giữ trong localStorage.tlhh nên tải lại trang không mất.
(function () {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const T = window.TLHH = window.TLHH || {};
  T.KQ = JSON.parse(localStorage.tlhh || '{}');
  T.DS = T.DS || []; T.sub = T.sub || '';
  const luu = () => localStorage.tlhh = JSON.stringify(T.KQ);
  // Bắt phản hồi API batchCustomLink để lấy đúng link theo thứ tự đã gửi
  const sv = (u, t) => {
    try {
      if (!/batchCustomLink/.test(u)) return;
      const d = JSON.parse(t).data.batchCustomLink;
      (T.cur || []).forEach((m, i) => { if (d[i] && !d[i].failCode && d[i].shortLink) T.KQ[m] = d[i].shortLink; });
      luu();
    } catch (e) {}
  };
  if (!window.__tlhhHook) {
    window.__tlhhHook = 1;
    const of = window.fetch;
    window.fetch = async (...a) => { const r = await of(...a); try { const u = String(a[0] && a[0].url || a[0]); if (/batchCustomLink/.test(u)) r.clone().text().then(t => sv(u, t)); } catch (e) {} return r; };
    const oo = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (m, u) { this.addEventListener('load', () => sv(String(u), this.responseText)); return oo.apply(this, arguments); };
  }
  const set = (el, v) => { const p = Object.getPrototypeOf(el); Object.getOwnPropertyDescriptor(p, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); };
  T.nap = (ds, sub) => { T.DS = ds; T.sub = sub; return { tong: ds.length, daCo: ds.filter(x => T.KQ[x[0]]).length }; };
  T.chay = async (n) => {
    const con = T.DS.filter(x => !T.KQ[x[0]]);
    for (let k = 0; k < n && con.length; k++) {
      const b = con.splice(0, 5); T.cur = b.map(x => x[0]);
      document.querySelectorAll('.ant-modal-close').forEach(e => e.click()); await sleep(700);
      const ta = document.querySelector('textarea');
      if (!ta) return { loi: 'Không thấy ô dán link. Hãy mở đúng trang affiliate.shopee.vn/offer/custom_link' };
      set(ta, b.map(x => x[1]).join('\n'));
      const s1 = document.querySelector('input[placeholder="Ví dụ: SportShoes"],input[placeholder="Example: SportShoes"]');
      if (s1 && T.sub && s1.value !== T.sub) set(s1, T.sub);
      await sleep(500);
      const bt = [...document.querySelectorAll('button')].find(e => /^(Lấy link|Get Link)$/i.test(e.innerText.trim()));
      if (!bt) return { loi: 'Không thấy nút "Lấy link"' };
      bt.click();
      for (let i = 0; i < 24 && b.some(x => !T.KQ[x[0]]); i++) await sleep(500);
      await sleep(1200);
    }
    return { xong: T.DS.filter(x => T.KQ[x[0]]).length, con: T.DS.filter(x => !T.KQ[x[0]]).length };
  };
  T.xuat = () => {
    let p = document.getElementById('tlhh');
    if (!p) { const a = document.createElement('article'); p = document.createElement('pre'); p.id = 'tlhh'; a.appendChild(p); document.body.appendChild(a); }
    const ma = new Set(T.DS.map(x => x[0])); const o = {};
    Object.keys(T.KQ).filter(k => !ma.size || ma.has(k)).forEach(k => o[k] = T.KQ[k]);
    p.textContent = JSON.stringify(o); return Object.keys(o).length;
  };
  T.xoa = () => { T.KQ = {}; luu(); };
})();
