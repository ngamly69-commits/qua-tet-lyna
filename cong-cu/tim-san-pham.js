// Gom sản phẩm từ trang tìm kiếm Shopee (đã đăng nhập Shopee trong Chrome).
// Mở: https://shopee.vn/search?keyword=<từ khoá>&sortBy=sales   (xếp theo Bán chạy)
// Dán cả file này vào trang (công cụ chạy JavaScript của Chrome). Nó cuộn hết trang rồi lưu từng món vào localStorage.tk:
//   "shopid/itemid": {kw, t: tên, p: giá, r: sao, s: chữ "đã bán", img: mã ảnh}
// Xem lại: chạy  window.TK_XUAT()  để in toàn bộ ra khung <pre id="tk"> cuối trang rồi đọc bằng get_page_text.
// Đừng gọi API của Shopee trực tiếp: Shopee sẽ chặn ("traffic error"). Chỉ đọc trang như người xem.
(async function () {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  for (const f of [1 / 3, 2 / 3, 1]) { window.scrollTo(0, document.body.scrollHeight * f); await sleep(1500); }
  const kw = new URLSearchParams(location.search).get('keyword');
  const D = JSON.parse(localStorage.tk || '{}'); let n = 0;
  for (const a of document.querySelectorAll('li.shopee-search-item-result__item a, a[href*="-i."]')) {
    const h = a.getAttribute('href') || ''; const m = h.match(/-i\.(\d+)\.(\d+)/); if (!m) continue;
    const L = a.innerText.split('\n').map(s => s.trim()).filter(Boolean); if (!L.length) continue;
    const pi = L.findIndex(s => /^[\d.]+$/.test(s));
    const r = L.find(s => /^[1-5][.,]\d$/.test(s));
    const s = L.find(s => /sold|đã bán/i.test(s));
    const img = ((a.querySelector('img[src*="susercontent"]') || {}).src || '').split('/file/')[1] || '';
    D[m[1] + '/' + m[2]] = { kw, t: L[0], p: pi >= 0 ? +L[pi].replace(/\./g, '') : 0, r: (r || '').replace(',', '.'), s: s || '', img: img.split('_')[0].split('@')[0], k: Date.now() };
    n++;
  }
  localStorage.tk = JSON.stringify(D);
  window.TK_XUAT = () => {
    let p = document.getElementById('tk');
    if (!p) { const a = document.createElement('article'); p = document.createElement('pre'); p.id = 'tk'; a.appendChild(p); document.body.appendChild(a); }
    p.textContent = JSON.stringify(JSON.parse(localStorage.tk || '{}')); return Object.keys(D).length;
  };
  return { kw, n, tong: Object.keys(D).length };
})();
